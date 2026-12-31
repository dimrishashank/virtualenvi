"""Compare Chrome Performance trace exports for matched runs of the same interaction."""
import argparse
from collections import Counter
import gzip
import json
from math import isfinite
from pathlib import Path
from statistics import median


def layout_ms(path):
    opener = gzip.open if path.suffix.lower() == '.gz' else open
    with opener(path, 'rt', encoding='utf-8-sig') as f:
        doc = json.load(f)
    events = doc['traceEvents'] if isinstance(doc, dict) else doc
    threads = {(e.get('pid'),e.get('tid')) for e in events if e.get('name')=='thread_name'
               and e.get('args',{}).get('name') == 'CrRendererMain'}
    intervals = []
    for event in events:
        if event.get('name') != 'Layout' or event.get('ph') != 'X':
            continue
        thread = event.get('pid'),event.get('tid')
        if thread not in threads:
            continue
        start, duration = float(event['ts']), float(event['dur'])
        if not isfinite(start) or not isfinite(duration) or duration < 0:
            raise ValueError(f'Invalid Layout event in {path.name}')
        intervals.append((thread,start,start+duration))
    if not intervals or len({e[0] for e in intervals}) != 1:
        raise ValueError(f'{path.name}: need Layout events from exactly one renderer main thread')
    last = float('-inf')
    span = 0
    for _,start,end in sorted(intervals):
        span += max(0,end-max(start,last))
        last = max(last,end)
    return span / 1000


def traces(folder):
    files = [p for p in folder.iterdir() if p.is_file() and p.name.lower().endswith(('.json','.json.gz'))]
    pairs = [(p.name.split('.json')[0],p) for p in files]
    if any(n != 1 for n in Counter(k for k,_ in pairs).values()):
        raise ValueError('Route each trial to one unique filename')
    return dict(pairs)


def compare(before, after):
    if before.resolve() == after.resolve():
        raise ValueError('Choose two different trace folders')
    a,b = traces(before),traces(after)
    if len(a) < 3 or a.keys() != b.keys():
        raise ValueError('Supply at least three matching trial names in both folders')
    old,new = [],[]
    for key in sorted(a):
        old.append(layout_ms(a[key]))
        new.append(layout_ms(b[key]))
        print(f'{key}: {old[-1]:.3f} ms -> {new[-1]:.3f} ms')
    baseline,current = median(old),median(new)
    if baseline <= 0:
        raise ValueError('Zero baseline. A relative change is undefined.')
    print(f'Median cumulative Layout time, {len(a)} pairs: {baseline:.3f} -> {current:.3f} ms')
    print(f'Relative reduction: {(1-current/baseline):.2%} (negative means slower)')
    return baseline,current


if __name__=='__main__':
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('before',type=Path)
    p.add_argument('after',type=Path)
    args = p.parse_args()
    try:
        compare(args.before,args.after)
    except (ValueError, OSError, KeyError, TypeError) as exc:
        p.error(str(exc))
