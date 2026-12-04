"""Replace the options array of given question ids in a question file.
Usage: python3 set_options.py FILE JSON  (JSON: {"id": [opt0, opt1, ...]})"""
import json, re, sys
path, spec = sys.argv[1], json.load(open(sys.argv[2]))
s = open(path, encoding="utf-8").read()
for qid, opts in spec.items():
    pat = re.compile(r"(\{\s*id:\s*" + qid + r",.*?options:\s*\[)(.*?)(\],)", re.S)
    m = pat.search(s)
    assert m, qid
    old = re.findall(r'"((?:[^"\\]|\\.)*)"', m.group(2))
    assert len(old) == len(opts), (qid, len(old), len(opts))
    body = "\n" + "".join("      " + json.dumps(o, ensure_ascii=False) + ",\n" for o in opts) + "    "
    s = s[: m.start(2)] + body + s[m.end(2):]
open(path, "w", encoding="utf-8").write(s)
