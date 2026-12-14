"""Offline structural validator for this skill."""
from pathlib import Path
import re
import sys
ROOT = Path(__file__).resolve().parents[1]
def validate(root=ROOT):
    errors=[]
    text=(root/"SKILL.md").read_text(encoding="utf-8")
    parts=text.split("---",2)
    if len(parts)!=3 or parts[0].strip():
        return ["Missing frontmatter"]
    name=re.search(r"^name: ([a-z0-9-]+)$",parts[1],re.M)
    desc=re.search(r"^description: (.+)$",parts[1],re.M)
    if not name or name[1]!=root.name or len(name[1])>64 or name[1].startswith("-") or name[1].endswith("-") or "--" in name[1]:
        errors.append("Invalid name")
    if not desc or len(desc[1])>1024:
        errors.append("Invalid description")
    if len(text.splitlines())>500:
        errors.append("Core exceeds 500 lines")
    for doc in root.rglob("*.md"):
        for target in re.findall(r"\]\(([^ )]+)\)",doc.read_text(encoding="utf-8")):
            if "://" in target or target.startswith("#"):
                continue
            path=(doc.parent/target.split("#")[0]).resolve()
            if not path.is_relative_to(root.resolve()) or not path.is_file():
                errors.append(f"{doc.name}: missing/unsafe link {target}")
    for directory in ("references","scripts","assets"):
        if not (root/directory).is_dir():
            errors.append(f"Missing {directory}")
    return errors
if __name__=="__main__":
    failures=validate()
    if failures:
        sys.exit("\n".join(failures))
    print("Skill structure OK")
