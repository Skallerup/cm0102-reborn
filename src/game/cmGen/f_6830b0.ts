// 0x6830b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cd120=2tc, 599e00=4tc, 5a0590=1tc, 69ba50=2tc, 85add0=2c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6830b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6830b0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6830b0:
        R.ecx = (R.m.u32(((0xdd7ef0) | 0) >>> 0)) | 0; // 6830b0: mov ecx, dword ptr [0xdd7ef0]
        R.push((R.ebp >>> 0)); // 6830b6: push ebp
        R.push((R.esi >>> 0)); // 6830b7: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 6830b8: mov esi, dword ptr [esp + 0xc]
        R.push(0x0); // 6830bc: push 0
        R.push((R.esi >>> 0)); // 6830be: push esi
        R.call(0x85add0, { n: 2, thisEcx: false, calleeClean: true }); // 6830bf: call 0x85add0
        R.ecx = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 6830c4: mov ecx, dword ptr [esi + 0x57]
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6830c7: mov ebp, dword ptr [esp + 0x10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6830cb: test eax, eax
        R.m.w32(((R.esi + 0x5b) | 0) >>> 0, (R.ecx >>> 0)); // 6830cd: mov dword ptr [esi + 0x5b], ecx
        R.m.w32(((R.esi + 0x57) | 0) >>> 0, (R.ebp >>> 0)); // 6830d0: mov dword ptr [esi + 0x57], ebp
        if (!R.zf) { pc = 0x6830ed; continue; } // 6830d3: jne 0x6830ed
        pc = 0x6830d5; continue;
      case 0x6830d5:
        R.ecx = (R.m.u32(((0xdd7ef0) | 0) >>> 0)) | 0; // 6830d5: mov ecx, dword ptr [0xdd7ef0]
        R.push((R.eax >>> 0)); // 6830db: push eax
        R.push((R.esi >>> 0)); // 6830dc: push esi
        R.call(0x85add0, { n: 2, thisEcx: false, calleeClean: true }); // 6830dd: call 0x85add0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6830e2: test eax, eax
        if (R.zf) { pc = 0x6830ed; continue; } // 6830e4: je 0x6830ed
        pc = 0x6830e6; continue;
      case 0x6830e6:
        R.eax = (0x1) | 0; // 6830e6: mov eax, 1
        pc = 0x6830ef; continue; // 6830eb: jmp 0x6830ef
      case 0x6830ed:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6830ed: xor eax, eax
        pc = 0x6830ef; continue;
      case 0x6830ef:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 6830ef: mov ecx, dword ptr [0xae1050]
        R.push((R.eax >>> 0)); // 6830f5: push eax
        R.push((R.esi >>> 0)); // 6830f6: push esi
        R.call(0x4cd120, { n: 2, thisEcx: true, calleeClean: true }); // 6830f7: call 0x4cd120
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6830fc: mov eax, dword ptr [esp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 683100: test eax, eax
        if (R.zf) { pc = 0x68311c; continue; } // 683102: je 0x68311c
        pc = 0x683104; continue;
      case 0x683104:
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 683104: mov eax, dword ptr [esi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68310a: test eax, eax
        if (!R.zf) { pc = 0x68311c; continue; } // 68310c: jne 0x68311c
        pc = 0x68310e; continue;
      case 0x68310e:
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 68310e: mov ecx, dword ptr [0xb67a44]
        R.push(0x0); // 683114: push 0
        R.push((R.esi >>> 0)); // 683116: push esi
        R.call(0x69ba50, { n: 2, thisEcx: true, calleeClean: true }); // 683117: call 0x69ba50
        pc = 0x68311c; continue;
      case 0x68311c:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 68311c: test ebp, ebp
        if (R.zf) { pc = 0x68318c; continue; } // 68311e: je 0x68318c
        pc = 0x683120; continue;
      case 0x683120:
        R.push((R.edi >>> 0)); // 683120: push edi
        R.edi = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 683121: mov edi, dword ptr [0xadadfc]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 683127: test edi, edi
        if (R.zf) { pc = 0x683177; continue; } // 683129: je 0x683177
        pc = 0x68312b; continue;
      case 0x68312b:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 68312b: mov ecx, dword ptr [ebp]
        R.eax = (R.m.u32(((R.edi + R.ecx * 4) | 0) >>> 0)) | 0; // 68312e: mov eax, dword ptr [edi + ecx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 683131: test eax, eax
        if (R.zf) { pc = 0x683177; continue; } // 683133: je 0x683177
        pc = 0x683135; continue;
      case 0x683135:
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 683135: mov edx, dword ptr [esi + 0x69]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 683138: test edx, edx
        if (R.zf) { pc = 0x683177; continue; } // 68313a: je 0x683177
        pc = 0x68313c; continue;
      case 0x68313c:
        R.sub(R.m.u8(((R.eax + 0x43) | 0) >>> 0), 0x2, 8); // 68313c: cmp byte ptr [eax + 0x43], 2
        if (!R.zf) { pc = 0x683177; continue; } // 683140: jne 0x683177
        pc = 0x683142; continue;
      case 0x683142:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0xe2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 683142: mov dx, word ptr [eax + 0xe2]
        R.sub(((R.edx >>> 0) & 0xffff), 0xffff, 16); // 683149: cmp dx, -1
        if (R.zf) { pc = 0x683177; continue; } // 68314d: je 0x683177
        pc = 0x68314f; continue;
      case 0x68314f:
        R.eax = (((R.m.u16(((R.eax + 0xe4) | 0) >>> 0)) << 16 >> 16)) | 0; // 68314f: movsx eax, word ptr [eax + 0xe4]
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 683156: movsx edx, dx
        R.push(0x0); // 683159: push 0
        R.push((R.ecx >>> 0)); // 68315b: push ecx
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 68315c: mov ecx, dword ptr [0xae2a38]
        R.push((R.edx >>> 0)); // 683162: push edx
        R.push((R.eax >>> 0)); // 683163: push eax
        R.push((R.esi >>> 0)); // 683164: push esi
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 683165: call 0x5a0590
        R.ecx = ((R.eax >>> 0)) | 0; // 68316a: mov ecx, eax
        R.call(0x599e00, { n: 4, thisEcx: true, calleeClean: true }); // 68316c: call 0x599e00
        R.edi = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 683171: mov edi, dword ptr [0xadadfc]
        pc = 0x683177; continue;
      case 0x683177:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 683177: mov ecx, dword ptr [ebp]
        R.eax = (R.m.u32(((R.edi + R.ecx * 4) | 0) >>> 0)) | 0; // 68317a: mov eax, dword ptr [edi + ecx*4]
        R.edi = (R.pop()) | 0; // 68317d: pop edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68317e: test eax, eax
        if (R.zf) { pc = 0x68318c; continue; } // 683180: je 0x68318c
        pc = 0x683182; continue;
      case 0x683182:
        R.sub(R.m.u8(((R.esi + 0x64) | 0) >>> 0), 0x3, 8); // 683182: cmp byte ptr [esi + 0x64], 3
        if (!R.zf) { pc = 0x68318c; continue; } // 683186: jne 0x68318c
        pc = 0x683188; continue;
      case 0x683188:
        R.m.w8(((R.esi + 0x64) | 0) >>> 0, 0x2); // 683188: mov byte ptr [esi + 0x64], 2
        pc = 0x68318c; continue;
      case 0x68318c:
        R.esi = (R.pop()) | 0; // 68318c: pop esi
        R.ebp = (R.pop()) | 0; // 68318d: pop ebp
        return R.ret(3); // 68318e: ret 0xc
      default: throw new Error(`f_6830b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
