import importlib.util
from pathlib import Path
import unittest
BASE=Path(__file__).resolve().parents[1]/"skills"/"design-intelligence"/"scripts"
def load(name):
    spec=importlib.util.spec_from_file_location(name,BASE/(name+".py"))
    mod=importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod
validator=load("validate")
rubric=load("score")
class Tests(unittest.TestCase):
    def test_structure(self):
        self.assertEqual(validator.validate(),[])
    def test_maximum(self):
        self.assertEqual(rubric.score({k:{"score":5,"evidence":"fixture"} for k in rubric.WEIGHTS})["score_out_of_100"],100)
    def test_unknown(self):
        data={k:{"score":None} for k in rubric.WEIGHTS}
        self.assertIsNone(rubric.score(data)["score_out_of_100"])
    def test_invalid(self):
        data={k:{"score":6,"evidence":"fixture"} for k in rubric.WEIGHTS}
        with self.assertRaises(ValueError): rubric.score(data)
    def test_missing_evidence(self):
        data={k:{"score":4} for k in rubric.WEIGHTS}
        with self.assertRaises(ValueError): rubric.score(data)
    def test_zero(self):
        data={k:{"score":0,"evidence":"fixture"} for k in rubric.WEIGHTS}
        self.assertEqual(rubric.score(data)["score_out_of_100"],0)
