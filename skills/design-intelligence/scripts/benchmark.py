"""Aggregate paired, human-reviewed baseline/skill evaluations; no model calls."""
import json, statistics, sys
def summarize(rows):
    if not isinstance(rows,list) or not rows:
        raise ValueError("Provide nonempty trial list")
    pairs={}
    for row in rows:
        if not isinstance(row,dict): raise ValueError("Invalid trial")
        keys=("case","trial","model","settings","reviewer")
        if any(not isinstance(row.get(k),str) or not row[k].strip() for k in keys):
            raise ValueError("Missing case/trial/model/settings/reviewer")
        key=tuple(row[k] for k in keys)
        mode=row.get("mode"); score=row.get("score")
        if mode not in ("baseline","skill") or type(score) not in (int,float) or not 0<=score<=100:
            raise ValueError("Invalid mode or score")
        if not isinstance(row.get("evidence"),str) or not row["evidence"].strip() or type(row.get("gates_passed")) is not bool:
            raise ValueError("Evidence and gate status required")
        p=pairs.setdefault(key,{})
        if mode in p: raise ValueError("Duplicate paired trial")
        p[mode]=row
    deltas=[]; by_case={}; failures={"baseline":0,"skill":0}; incomplete=[]
    for key,p in pairs.items():
        if set(p)!={"baseline","skill"}:
            incomplete.append(list(key)); continue
        d=p["skill"]["score"]-p["baseline"]["score"];deltas.append(d);by_case.setdefault(key[0],[]).append(d)
        for mode in failures: failures[mode]+=not p[mode]["gates_passed"]
    return {"paired_trials":len(deltas),"incomplete":incomplete,"mean_delta":statistics.mean(deltas) if deltas else None,"sample_stdev":statistics.stdev(deltas) if len(deltas)>1 else None,"gate_failures":failures,"cases":{k:{"n":len(v),"mean_delta":statistics.mean(v)} for k,v in sorted(by_case.items())},"notes":"Descriptive statistics only; independent reviewers and comparable trial conditions required."}
if __name__=="__main__":
    try:
        if len(sys.argv)!=2: raise ValueError("Usage: benchmark.py trials.json")
        with open(sys.argv[1],encoding="utf-8") as f: print(json.dumps(summarize(json.load(f)),ensure_ascii=False,indent=2))
    except (ValueError,OSError) as exc: sys.exit(str(exc))
