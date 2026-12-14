"""Score evidence-backed rubric JSON; no dependencies."""
import json
import sys
WEIGHTS = {"ux":20,"composition":15,"typography":10,"identity":10,"system":10,"responsive":10,"accessibility":10,"performance":10,"engineering":5}

def score(data):
    if not isinstance(data, dict) or set(data) != set(WEIGHTS):
        raise ValueError("Provide exactly the rubric categories")
    earned, assessed, unknown = 0.0, 0, []
    for key, weight in WEIGHTS.items():
        item = data[key]
        if not isinstance(item, dict):
            raise ValueError(f"{key}: expected object")
        value = item.get("score")
        if value is None:
            unknown.append(key)
            continue
        if type(value) not in (int, float) or not 0 <= value <= 5 or not isinstance(item.get("evidence"), str) or not item["evidence"].strip():
            raise ValueError(f"{key}: score 0–5 and evidence required")
        earned += weight * value / 5
        assessed += weight
    return {"earned_points":round(earned,2),"assessed_weight":assessed,"unknown":unknown,"score_out_of_100":round(earned,2) if assessed==100 else None}

if __name__ == "__main__":
    try:
        if len(sys.argv) != 2:
            raise ValueError("Usage: score.py rubric.json")
        with open(sys.argv[1], encoding="utf-8") as f:
            print(json.dumps(score(json.load(f)), indent=2))
    except (ValueError, OSError) as exc:
        sys.exit(str(exc))
