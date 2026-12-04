"""Guessability lint for AvBuddy question files.

Flags questions where the correct option is the longest by a clear margin,
reports how often the correct answer is the longest overall, and the
distribution of answer positions. Usage: python3 lint_questions.py FILE...
"""
import json
import re
import sys
from collections import Counter

BLOCK = re.compile(r"\{\s*id:\s*(\d+),(.*?)\n  \},", re.S)
OPTS = re.compile(r"options:\s*\[(.*?)\],", re.S)
ANS = re.compile(r"answer:\s*(\d+)")
STR = re.compile(r'"((?:[^"\\]|\\.)*)"')

for path in sys.argv[1:]:
    text = open(path, encoding="utf-8").read()
    blocks = BLOCK.findall(text)
    longest = 0
    strict = 0
    shortest = 0
    short_ids = []
    strict_ids = []
    flagged = []
    positions = Counter()
    for qid, body in blocks:
        opts = [json.loads('"' + s + '"') for s in STR.findall(OPTS.search(body).group(1))]
        ans = int(ANS.search(body).group(1))
        positions[ans] += 1
        lens = [len(o) for o in opts]
        if lens[ans] < min(l for i, l in enumerate(lens) if i != ans):
            shortest += 1
            short_ids.append(qid)
        if lens[ans] == max(lens):
            longest += 1
            others = sorted((l for i, l in enumerate(lens) if i != ans), reverse=True)
            if lens[ans] > others[0]:
                strict += 1
                strict_ids.append(qid)
            if lens[ans] > others[0] * 1.15 + 3:
                flagged.append((qid, lens[ans], others[0]))
        if not (0 <= ans < len(opts)):
            print(f"  !! {path} q{qid}: answer index {ans} out of range")
    n = len(blocks)
    print(f"{path}: {n} questions")
    print(f"  correct answer is (joint) longest: {longest}/{n} = {longest / max(n, 1):.0%}")
    print(f"  correct answer is strictly longest: {strict}/{n} = {strict / max(n, 1):.0%}")
    print(f"  correct answer is strictly shortest: {shortest}/{n} = {shortest / max(n, 1):.0%}")
    print(f"  strict ids: {strict_ids}")
    print(f"  shortest ids: {short_ids}")
    print(f"  answer positions: {dict(sorted(positions.items()))}")
    for qid, a, o in flagged:
        print(f"  FLAG q{qid}: correct {a} chars vs next-longest {o}")
