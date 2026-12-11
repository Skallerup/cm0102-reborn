// 0x870220 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 86f5b0=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_870220(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x870220;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x870220:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 870220: mov eax, dword ptr [esp + 4]
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 870224: mov ecx, dword ptr [esp + 8]
        R.push((R.ebx >>> 0)); // 870228: push ebx
        R.push((R.esi >>> 0)); // 870229: push esi
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 87022a: mov eax, dword ptr [eax]
        R.ebx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 87022c: mov ebx, dword ptr [ecx]
        R.push((R.edi >>> 0)); // 87022e: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 87022f: xor edi, edi
        R.eax = (R.m.u32(((R.eax + 0xcf) | 0) >>> 0)) | 0; // 870231: mov eax, dword ptr [eax + 0xcf]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 870237: xor esi, esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 870239: test eax, eax
        if (R.zf) { pc = 0x87024d; continue; } // 87023b: je 0x87024d
        pc = 0x87023d; continue;
      case 0x87023d:
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 87023d: mov ecx, dword ptr [0xdd7f00]
        R.push(0x1); // 870243: push 1
        R.push((R.eax >>> 0)); // 870245: push eax
        R.call(0x86f5b0, { n: 2, thisEcx: true, calleeClean: true }); // 870246: call 0x86f5b0
        R.edi = ((R.eax >>> 0)) | 0; // 87024b: mov edi, eax
        pc = 0x87024d; continue;
      case 0x87024d:
        R.eax = (R.m.u32(((R.ebx + 0xcf) | 0) >>> 0)) | 0; // 87024d: mov eax, dword ptr [ebx + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 870253: test eax, eax
        if (R.zf) { pc = 0x870267; continue; } // 870255: je 0x870267
        pc = 0x870257; continue;
      case 0x870257:
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 870257: mov ecx, dword ptr [0xdd7f00]
        R.push(0x1); // 87025d: push 1
        R.push((R.eax >>> 0)); // 87025f: push eax
        R.call(0x86f5b0, { n: 2, thisEcx: true, calleeClean: true }); // 870260: call 0x86f5b0
        R.esi = ((R.eax >>> 0)) | 0; // 870265: mov esi, eax
        pc = 0x870267; continue;
      case 0x870267:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 870267: test edi, edi
        if (!R.zf) { pc = 0x870275; continue; } // 870269: jne 0x870275
        pc = 0x87026b; continue;
      case 0x87026b:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 87026b: test esi, esi
        if (!R.zf) { pc = 0x870280; continue; } // 87026d: jne 0x870280
        pc = 0x87026f; continue;
      case 0x87026f:
        R.edi = (R.pop()) | 0; // 87026f: pop edi
        R.esi = (R.pop()) | 0; // 870270: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 870271: xor eax, eax
        R.ebx = (R.pop()) | 0; // 870273: pop ebx
        return R.ret(0); // 870274: ret 
      case 0x870275:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 870275: test esi, esi
        if (!R.zf) { pc = 0x870289; continue; } // 870277: jne 0x870289
        pc = 0x870279; continue;
      case 0x870279:
        R.edi = (R.pop()) | 0; // 870279: pop edi
        R.esi = (R.pop()) | 0; // 87027a: pop esi
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 87027b: or eax, 0xffffffff
        R.ebx = (R.pop()) | 0; // 87027e: pop ebx
        return R.ret(0); // 87027f: ret 
      case 0x870280:
        R.edi = (R.pop()) | 0; // 870280: pop edi
        R.esi = (R.pop()) | 0; // 870281: pop esi
        R.eax = (0x1) | 0; // 870282: mov eax, 1
        R.ebx = (R.pop()) | 0; // 870287: pop ebx
        return R.ret(0); // 870288: ret 
      case 0x870289:
        R.ecx = (R.m.u32(((R.edi + 0xba) | 0) >>> 0)) | 0; // 870289: mov ecx, dword ptr [edi + 0xba]
        R.eax = (R.m.u32(((R.esi + 0xba) | 0) >>> 0)) | 0; // 87028f: mov eax, dword ptr [esi + 0xba]
        R.edi = (R.pop()) | 0; // 870295: pop edi
        R.esi = (R.pop()) | 0; // 870296: pop esi
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 870297: sub eax, ecx
        R.ebx = (R.pop()) | 0; // 870299: pop ebx
        return R.ret(0); // 87029a: ret 
      default: throw new Error(`f_870220: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
