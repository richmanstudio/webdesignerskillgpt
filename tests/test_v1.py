import importlib.util
import json
from pathlib import Path
import unittest
BASE=Path(__file__).resolve().parents[1]
SKILL=BASE/"skills"/"design-intelligence"
spec=importlib.util.spec_from_file_location("benchmark",SKILL/"scripts"/"benchmark.py")
benchmark=importlib.util.module_from_spec(spec);spec.loader.exec_module(benchmark)
def trial(mode,score,passed=True):
    return dict(case="sample",trial="1",model="test-model",settings="same",reviewer="fixture",mode=mode,score=score,evidence="synthetic test data",gates_passed=passed)
class V1Tests(unittest.TestCase):
    def test_version(self):
        self.assertIn('version: "1.0.0"',(SKILL/"SKILL.md").read_text())
    def test_examples(self):
        for name in ("gallery.html","gallery.css","gallery.js","README.md"):
            self.assertTrue((SKILL/"examples"/name).is_file())
    def test_cases(self):
        cases=json.loads((BASE/"evals"/"cases.json").read_text())
        self.assertGreaterEqual(len(cases),17)
        self.assertEqual(len({c["id"] for c in cases}),len(cases))
        self.assertTrue(all(c["prompt"] and c["expect"] for c in cases))
    def test_paired(self):
        r=benchmark.summarize([trial("baseline",50,False),trial("skill",80)])
        self.assertEqual(r["mean_delta"],30)
        self.assertEqual(r["gate_failures"],{"baseline":1,"skill":0})
    def test_unpaired(self):
        r=benchmark.summarize([trial("skill",70)])
        self.assertIsNone(r["mean_delta"]);self.assertEqual(len(r["incomplete"]),1)
    def test_duplicate(self):
        with self.assertRaises(ValueError):benchmark.summarize([trial("skill",70),trial("skill",80)])
    def test_invalid(self):
        with self.assertRaises(ValueError):benchmark.summarize([trial("skill",101)])
    def test_evidence(self):
        row=trial("skill",70);row["evidence"]=""
        with self.assertRaises(ValueError):benchmark.summarize([row])
