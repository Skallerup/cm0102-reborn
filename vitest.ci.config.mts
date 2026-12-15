import { relative } from 'node:path';
import { BaseSequencer, type TestSpecification } from 'vitest/node';
import { defineConfig, mergeConfig } from 'vitest/config';
import base from './vite.config.ts';
import timings from './scripts/data/ci-times.json' with { type: 'json' };

// De to længste forløb får egen maskine og kan genbruge fremspolingen. Resten
// fordeles fra længst til kortest til den letteste gruppe. Nye filer er altid med.
const long = ['tests/cmEurope.test.ts', 'tests/euroSquad.test.ts'];
const times: Record<string, number> = timings.seconds;

class TimedSequencer extends BaseSequencer {
  override async shard(files: TestSpecification[]) {
    const { index, count } = this.ctx.config.shard!;
    if (count <= long.length) return super.shard(files);
    const groups: TestSpecification[][] = Array.from({ length: count }, () => []);
    const loads = Array<number>(count).fill(0);
    const specs = files.map(spec => {
      const path = relative(this.ctx.config.root, spec.moduleId).replaceAll('\\', '/');
      return { spec, path, seconds: (times[path] ?? 30) + 3 }; // også importtid
    });
    specs.sort((a, b) => b.seconds - a.seconds || (a.path < b.path ? -1 : a.path > b.path ? 1 : 0));
    for (const { spec, path, seconds } of specs) {
      let slot = long.indexOf(path);
      if (slot < 0) {
        slot = long.length;
        for (let i = slot + 1; i < count; i++) if (loads[i] < loads[slot]) slot = i;
      }
      groups[slot].push(spec);
      loads[slot] += seconds;
    }
    return groups[index - 1];
  }

  // Start de længste filer først, så korte filer kan fylde resten af tiden ud.
  override async sort(files: TestSpecification[]) {
    return this.ctx.config.shard ? files : super.sort(files);
  }
}

export default mergeConfig(base, defineConfig({ test: { sequence: { sequencer: TimedSequencer } } }));
