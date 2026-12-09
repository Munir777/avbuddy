import sys
n=sys.argv[1]; note=sys.argv[2]
p='src/data/subjects/canada-tc-cpl.ts'; s=open(p,encoding='utf-8').read()
names=[("AIR_LAW","air-law"),("NAVIGATION","navigation"),("METEOROLOGY","meteorology"),("AERONAUTICS","aeronautics-general-knowledge")]
imp="".join(f'import {{ CANADA_TC_CPL_{k}_{n}_QUESTIONS }} from "../categories/canada-tc-cpl/{f}-{n}";\n' for k,f in names)
last=[l for l in s.splitlines(True) if l.startswith("import {")][-1]
s=s.replace(last,last+imp,1)
spread="".join(f"  ...CANADA_TC_CPL_{k}_{n}_QUESTIONS,\n" for k,_ in names)
s=s.replace("  // New batches: APPEND below",f"  // Batch {n} ({note})\n"+spread+"  // New batches: APPEND below")
open(p,'w',encoding='utf-8').write(s)
