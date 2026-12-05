# tr-loan r5 (5/12): opgørelse pr. division af 0x83f3a0-kald (JSONL fra k7-loan-fill.ts ALL=1 / k7-loan-fill-ours.ts ALL=1):
# planlægninger, købskald pr. plan, lejefald (indlejret lejekald), lejefyld, ægte købsfyld.  python3 -I scripts/k7-loan-fillsum.py <jsonl>...
import json,sys,collections as C
# kolonner: dato, klub, div, plads, +0x24, +3, +7, +0xb, før, efter, rands, dybde, ex
for f in sys.argv[1:]:
  rows=[json.loads(l) for l in open(f) if l.startswith('[')]
  rows=[r for r in rows if r[0]]
  out=[]
  for dv in ('NL','D3','D2','D1','PL'):
    R=[r for r in rows if r[2]==dv]
    md=min((r[11] for r in R),default=1)
    plans=len(set((r[0],r[1]) for r in R))
    buy=[r for r in R if not r[4]&1 and r[11]==md]
    nest=[r for r in R if r[4]&1 and r[11]>md]
    top=[r for r in R if r[4]&1 and r[11]==md]
    ch=lambda r: r[9]>=0 and r[9]!=r[8]
    # købskald uden indlejret lejekald på samme (dato,klub,plads)
    nk=set((r[0],r[1],r[3]) for r in nest)
    realbuy=[r for r in buy if (r[0],r[1],r[3]) not in nk]
    out.append(f"{dv}: plan {plans} køb {len(buy)} (/plan {len(buy)/max(1,plans):.1f}) lejefald {len(nest)} ({100*len(nest)/max(1,len(buy)):.0f}%) lejefyld {sum(map(ch,nest))} ({100*sum(map(ch,nest))/max(1,len(nest)):.0f}%) købsfyld {sum(map(ch,realbuy))}/{len(realbuy)} top-leje {len(top)} fyld {sum(map(ch,top))}")
  print(f.split('/')[-1]); print('  '+'\n  '.join(out))
