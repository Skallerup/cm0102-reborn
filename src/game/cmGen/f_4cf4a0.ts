// 0x4cf4a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cc490=7tc, 68d1b0=0t, 68d1f0=1tc, 8c61e0=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4cf4a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4cf4a0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4cf4a0:
        R.push((R.ebp >>> 0)); // 4cf4a0: push ebp
        R.push((R.esi >>> 0)); // 4cf4a1: push esi
        R.push((R.edi >>> 0)); // 4cf4a2: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 4cf4a3: mov edi, ecx
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 4cf4a5: xor ebp, ebp
        R.eax = (R.m.u32(((R.edi + 0x38) | 0) >>> 0)) | 0; // 4cf4a7: mov eax, dword ptr [edi + 0x38]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cf4aa: test eax, eax
        if (R.zf) { pc = 0x4cf550; continue; } // 4cf4ac: je 0x4cf550
        pc = 0x4cf4b2; continue;
      case 0x4cf4b2:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 4cf4b2: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 4cf4b5: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.edi + 0x38) | 0) >>> 0)) | 0; // 4cf4b8: mov ecx, dword ptr [edi + 0x38]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 4cf4bb: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 4cf4c0: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4cf4c2: test esi, esi
        if (R.zf) { pc = 0x4cf550; continue; } // 4cf4c4: je 0x4cf550
        pc = 0x4cf4ca; continue;
      case 0x4cf4ca:
        R.push((R.ebx >>> 0)); // 4cf4ca: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4cf4cb: mov ebx, dword ptr [esp + 0x14]
        pc = 0x4cf4cf; continue;
      case 0x4cf4cf:
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), (R.ebx >>> 0), 32); // 4cf4cf: cmp dword ptr [esi], ebx
        if (!R.zf) { pc = 0x4cf539; continue; } // 4cf4d1: jne 0x4cf539
        pc = 0x4cf4d3; continue;
      case 0x4cf4d3:
        R.eax = (R.m.u32(((R.esi + 0x59) | 0) >>> 0)) | 0; // 4cf4d3: mov eax, dword ptr [esi + 0x59]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 4cf4d6: cmp eax, -1
        if (R.zf) { pc = 0x4cf519; continue; } // 4cf4d9: je 0x4cf519
        pc = 0x4cf4db; continue;
      case 0x4cf4db:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4cf4db: mov ecx, dword ptr [0xde1f54]
        R.push((R.eax >>> 0)); // 4cf4e1: push eax
        R.call(0x8c61e0, { n: 1, thisEcx: true, calleeClean: true }); // 4cf4e2: call 0x8c61e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cf4e7: test eax, eax
        if (R.zf) { pc = 0x4cf52f; continue; } // 4cf4e9: je 0x4cf52f
        pc = 0x4cf4eb; continue;
      case 0x4cf4eb:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4cf4eb: mov eax, dword ptr [eax]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cf4ed: test eax, eax
        if (R.zf) { pc = 0x4cf52f; continue; } // 4cf4ef: je 0x4cf52f
        pc = 0x4cf4f1; continue;
      case 0x4cf4f1:
        R.edx = (R.m.u32(((R.eax + 0x24) | 0) >>> 0)) | 0; // 4cf4f1: mov edx, dword ptr [eax + 0x24]
        R.ecx = (R.m.u32(((R.esi + 0x5d) | 0) >>> 0)) | 0; // 4cf4f4: mov ecx, dword ptr [esi + 0x5d]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 4cf4f7: cmp edx, ecx
        if (!R.zf) { pc = 0x4cf52f; continue; } // 4cf4f9: jne 0x4cf52f
        pc = 0x4cf4fb; continue;
      case 0x4cf4fb:
        R.sub(R.m.u8(((R.eax + 0x2c) | 0) >>> 0), 0xf, 8); // 4cf4fb: cmp byte ptr [eax + 0x2c], 0xf
        if (!R.zf) { pc = 0x4cf505; continue; } // 4cf4ff: jne 0x4cf505
        pc = 0x4cf501; continue;
      case 0x4cf501:
        R.m.w8(((R.eax + 0x2c) | 0) >>> 0, 0x8); // 4cf501: mov byte ptr [eax + 0x2c], 8
        pc = 0x4cf505; continue;
      case 0x4cf505:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x61) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cf505: mov al, byte ptr [esi + 0x61]
        R.ecx = (R.m.u32(((R.esi + 0x5d) | 0) >>> 0)) | 0; // 4cf508: mov ecx, dword ptr [esi + 0x5d]
        R.edx = (R.m.u32(((R.esi + 0x59) | 0) >>> 0)) | 0; // 4cf50b: mov edx, dword ptr [esi + 0x59]
        R.push(0x0); // 4cf50e: push 0
        R.push(0x1); // 4cf510: push 1
        R.push(0x1); // 4cf512: push 1
        R.push((R.eax >>> 0)); // 4cf514: push eax
        R.push((R.ecx >>> 0)); // 4cf515: push ecx
        R.push((R.edx >>> 0)); // 4cf516: push edx
        pc = 0x4cf527; continue; // 4cf517: jmp 0x4cf527
      case 0x4cf519:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x61) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cf519: mov al, byte ptr [esi + 0x61]
        R.push(0x0); // 4cf51c: push 0
        R.push(0x1); // 4cf51e: push 1
        R.push(0x1); // 4cf520: push 1
        R.push((R.eax >>> 0)); // 4cf522: push eax
        R.push(0xffffffff); // 4cf523: push -1
        R.push(0xffffffff); // 4cf525: push -1
        pc = 0x4cf527; continue;
      case 0x4cf527:
        R.push((R.esi >>> 0)); // 4cf527: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 4cf528: mov ecx, edi
        R.call(0x4cc490, { n: 7, thisEcx: true, calleeClean: true }); // 4cf52a: call 0x4cc490
        pc = 0x4cf52f; continue;
      case 0x4cf52f:
        R.ecx = (R.m.u32(((R.edi + 0x38) | 0) >>> 0)) | 0; // 4cf52f: mov ecx, dword ptr [edi + 0x38]
        R.push((R.esi >>> 0)); // 4cf532: push esi
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 4cf533: call 0x68d1f0
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 4cf538: inc ebp
        pc = 0x4cf539; continue;
      case 0x4cf539:
        R.ecx = (R.m.u32(((R.edi + 0x38) | 0) >>> 0)) | 0; // 4cf539: mov ecx, dword ptr [edi + 0x38]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 4cf53c: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 4cf541: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4cf543: test esi, esi
        if (!R.zf) { pc = 0x4cf4cf; continue; } // 4cf545: jne 0x4cf4cf
        pc = 0x4cf547; continue;
      case 0x4cf547:
        R.ebx = (R.pop()) | 0; // 4cf547: pop ebx
        R.edi = (R.pop()) | 0; // 4cf548: pop edi
        R.eax = ((R.ebp >>> 0)) | 0; // 4cf549: mov eax, ebp
        R.esi = (R.pop()) | 0; // 4cf54b: pop esi
        R.ebp = (R.pop()) | 0; // 4cf54c: pop ebp
        return R.ret(1); // 4cf54d: ret 4
      case 0x4cf550:
        R.edi = (R.pop()) | 0; // 4cf550: pop edi
        R.eax = ((R.ebp >>> 0)) | 0; // 4cf551: mov eax, ebp
        R.esi = (R.pop()) | 0; // 4cf553: pop esi
        R.ebp = (R.pop()) | 0; // 4cf554: pop ebp
        return R.ret(1); // 4cf555: ret 4
      default: throw new Error(`f_4cf4a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
