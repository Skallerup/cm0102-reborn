// 0x68d1f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d010=0t, 944c94=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_68d1f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x68d1f0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x68d1f0:
        R.eax = ((R.ecx >>> 0)) | 0; // 68d1f0: mov eax, ecx
        R.push((R.ebx >>> 0)); // 68d1f2: push ebx
        R.push((R.ebp >>> 0)); // 68d1f3: push ebp
        R.push((R.esi >>> 0)); // 68d1f4: push esi
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 68d1f5: mov edx, dword ptr [eax + 2]
        R.push((R.edi >>> 0)); // 68d1f8: push edi
        R.ebx = ((R.edx >>> 0)) | 0; // 68d1f9: mov ebx, edx
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 68d1fb: test ebx, ebx
        if (R.zf) { pc = 0x68d216; continue; } // 68d1fd: je 0x68d216
        pc = 0x68d1ff; continue;
      case 0x68d1ff:
        R.ecx = (((R.m.u16(((R.ebx + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 68d1ff: movsx ecx, word ptr [ebx + 4]
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 68d203: mov edi, dword ptr [esp + 0x14]
        R.esi = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 68d207: mov esi, dword ptr [ebx]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 68d209: xor ebp, ebp
        R.str('repe cmpsb'); // 68d20b: repe cmpsb byte ptr [esi], byte ptr es:[edi]
        if (R.zf) { pc = 0x68d21f; continue; } // 68d20d: je 0x68d21f
        pc = 0x68d20f; continue;
      case 0x68d20f:
        R.ebx = (R.m.u32(((R.ebx + 0x6) | 0) >>> 0)) | 0; // 68d20f: mov ebx, dword ptr [ebx + 6]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 68d212: test ebx, ebx
        if (!R.zf) { pc = 0x68d1ff; continue; } // 68d214: jne 0x68d1ff
        pc = 0x68d216; continue;
      case 0x68d216:
        R.edi = (R.pop()) | 0; // 68d216: pop edi
        R.esi = (R.pop()) | 0; // 68d217: pop esi
        R.ebp = (R.pop()) | 0; // 68d218: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 68d219: xor eax, eax
        R.ebx = (R.pop()) | 0; // 68d21b: pop ebx
        return R.ret(1); // 68d21c: ret 4
      case 0x68d21f:
        R.sub((R.ebx >>> 0), (R.edx >>> 0), 32); // 68d21f: cmp ebx, edx
        if (!R.zf) { pc = 0x68d22b; continue; } // 68d221: jne 0x68d22b
        pc = 0x68d223; continue;
      case 0x68d223:
        R.ecx = (R.m.u32(((R.ebx + 0x6) | 0) >>> 0)) | 0; // 68d223: mov ecx, dword ptr [ebx + 6]
        R.m.w32(((R.eax + 0x2) | 0) >>> 0, (R.ecx >>> 0)); // 68d226: mov dword ptr [eax + 2], ecx
        pc = 0x68d234; continue; // 68d229: jmp 0x68d234
      case 0x68d22b:
        R.edx = (R.m.u32(((R.ebx + 0xa) | 0) >>> 0)) | 0; // 68d22b: mov edx, dword ptr [ebx + 0xa]
        R.ecx = (R.m.u32(((R.ebx + 0x6) | 0) >>> 0)) | 0; // 68d22e: mov ecx, dword ptr [ebx + 6]
        R.m.w32(((R.edx + 0x6) | 0) >>> 0, (R.ecx >>> 0)); // 68d231: mov dword ptr [edx + 6], ecx
        pc = 0x68d234; continue;
      case 0x68d234:
        R.sub((R.ebx >>> 0), R.m.u32(((R.eax + 0x6) | 0) >>> 0), 32); // 68d234: cmp ebx, dword ptr [eax + 6]
        if (!R.zf) { pc = 0x68d241; continue; } // 68d237: jne 0x68d241
        pc = 0x68d239; continue;
      case 0x68d239:
        R.edx = (R.m.u32(((R.ebx + 0xa) | 0) >>> 0)) | 0; // 68d239: mov edx, dword ptr [ebx + 0xa]
        R.m.w32(((R.eax + 0x6) | 0) >>> 0, (R.edx >>> 0)); // 68d23c: mov dword ptr [eax + 6], edx
        pc = 0x68d24a; continue; // 68d23f: jmp 0x68d24a
      case 0x68d241:
        R.ecx = (R.m.u32(((R.ebx + 0x6) | 0) >>> 0)) | 0; // 68d241: mov ecx, dword ptr [ebx + 6]
        R.edx = (R.m.u32(((R.ebx + 0xa) | 0) >>> 0)) | 0; // 68d244: mov edx, dword ptr [ebx + 0xa]
        R.m.w32(((R.ecx + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 68d247: mov dword ptr [ecx + 0xa], edx
        pc = 0x68d24a; continue;
      case 0x68d24a:
        R.ecx = (R.m.u32(((R.eax + 0xa) | 0) >>> 0)) | 0; // 68d24a: mov ecx, dword ptr [eax + 0xa]
        R.m.w16(((R.eax) | 0) >>> 0, R.incdec(R.m.u16(((R.eax) | 0) >>> 0), -1, 16)); // 68d24d: dec word ptr [eax]
        R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32); // 68d250: cmp ebx, ecx
        if (!R.zf) { pc = 0x68d25a; continue; } // 68d252: jne 0x68d25a
        pc = 0x68d254; continue;
      case 0x68d254:
        R.ecx = (R.m.u32(((R.ecx + 0x6) | 0) >>> 0)) | 0; // 68d254: mov ecx, dword ptr [ecx + 6]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 68d257: mov dword ptr [eax + 0xa], ecx
        pc = 0x68d25a; continue;
      case 0x68d25a:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 68d25a: test ebx, ebx
        if (R.zf) { pc = 0x68d26e; continue; } // 68d25c: je 0x68d26e
        pc = 0x68d25e; continue;
      case 0x68d25e:
        R.ecx = ((R.ebx >>> 0)) | 0; // 68d25e: mov ecx, ebx
        R.call(0x68d010, { n: 0, thisEcx: true, calleeClean: false }); // 68d260: call 0x68d010
        R.push((R.ebx >>> 0)); // 68d265: push ebx
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 68d266: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68d26b: add esp, 4
        pc = 0x68d26e; continue;
      case 0x68d26e:
        R.edi = (R.pop()) | 0; // 68d26e: pop edi
        R.esi = (R.pop()) | 0; // 68d26f: pop esi
        R.ebp = (R.pop()) | 0; // 68d270: pop ebp
        R.eax = (0x1) | 0; // 68d271: mov eax, 1
        R.ebx = (R.pop()) | 0; // 68d276: pop ebx
        return R.ret(1); // 68d277: ret 4
      default: throw new Error(`f_68d1f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
