// 0x661520 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 8e8560=5tc, 8e8c40=2c, 8e8e50=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_661520(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x661520;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x661520:
        R.push((R.ecx >>> 0)); // 661520: push ecx
        R.push((R.ebx >>> 0)); // 661521: push ebx
        R.push((R.ebp >>> 0)); // 661522: push ebp
        R.push((R.esi >>> 0)); // 661523: push esi
        R.push((R.edi >>> 0)); // 661524: push edi
        R.edi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 661525: mov edi, dword ptr [esp + 0x24]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 661529: lea eax, [esp + 0x10]
        R.push((R.eax >>> 0)); // 66152d: push eax
        R.esi = ((R.ecx >>> 0)) | 0; // 66152e: mov esi, ecx
        R.push((R.edi >>> 0)); // 661530: push edi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 661531: mov dword ptr [esp + 0x18], 0
        R.call(0x8e8e50, { n: 2, thisEcx: true, calleeClean: true }); // 661539: call 0x8e8e50
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 66153e: test eax, eax
        if (R.zf) { pc = 0x66160a; continue; } // 661540: je 0x66160a
        pc = 0x661546; continue;
      case 0x661546:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 661546: mov ecx, dword ptr [esi + 4]
        R.push((R.ecx >>> 0)); // 661549: push ecx
        R.push((R.edi >>> 0)); // 66154a: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 66154b: mov ecx, esi
        R.call(0x8e8c40, { n: 2, thisEcx: false, calleeClean: true }); // 66154d: call 0x8e8c40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 661552: test eax, eax
        if (!R.zf) { pc = 0x6615e6; continue; } // 661554: jne 0x6615e6
        pc = 0x66155a; continue;
      case 0x66155a:
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 66155a: mov edx, dword ptr [esi + 4]
        R.ecx = ((R.esi >>> 0)) | 0; // 66155d: mov ecx, esi
        R.edx = (R.add((R.edx >>> 0), 0xc, 32)) | 0; // 66155f: add edx, 0xc
        R.push((R.edx >>> 0)); // 661562: push edx
        R.push((R.edi >>> 0)); // 661563: push edi
        R.call(0x8e8c40, { n: 2, thisEcx: false, calleeClean: true }); // 661564: call 0x8e8c40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 661569: test eax, eax
        if (!R.zf) { pc = 0x6615e6; continue; } // 66156b: jne 0x6615e6
        pc = 0x66156d; continue;
      case 0x66156d:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 66156d: mov eax, dword ptr [esi + 4]
        R.ecx = ((R.esi >>> 0)) | 0; // 661570: mov ecx, esi
        R.eax = (R.add((R.eax >>> 0), 0x18, 32)) | 0; // 661572: add eax, 0x18
        R.push((R.eax >>> 0)); // 661575: push eax
        R.push((R.edi >>> 0)); // 661576: push edi
        R.call(0x8e8c40, { n: 2, thisEcx: false, calleeClean: true }); // 661577: call 0x8e8c40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 66157c: test eax, eax
        if (R.zf) { pc = 0x66160a; continue; } // 66157e: je 0x66160a
        pc = 0x661584; continue;
      case 0x661584:
        R.ebp = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 661584: mov ebp, dword ptr [esp + 0x20]
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 661588: mov ebx, dword ptr [esp + 0x1c]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 66158c: test ebp, ebp
        if (R.zf) { pc = 0x6615ca; continue; } // 66158e: je 0x6615ca
        pc = 0x661590; continue;
      case 0x661590:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 661590: mov ecx, dword ptr [0xae1050]
        R.push((R.ebx >>> 0)); // 661596: push ebx
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 661597: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 66159c: test eax, eax
        if (R.zf) { pc = 0x6615b3; continue; } // 66159e: je 0x6615b3
        pc = 0x6615a0; continue;
      case 0x6615a0:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 6615a0: mov ecx, dword ptr [0xae1050]
        R.push((R.ebx >>> 0)); // 6615a6: push ebx
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 6615a7: call 0x4cf5a0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x49) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6615ac: mov cl, byte ptr [eax + 0x49]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6615af: test cl, cl
        if (!R.zf) { pc = 0x6615ca; continue; } // 6615b1: jne 0x6615ca
        pc = 0x6615b3; continue;
      case 0x6615b3:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6615b3: mov eax, dword ptr [esp + 0x28]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6615b7: test eax, eax
        if (R.zf) { pc = 0x661617; continue; } // 6615b9: je 0x661617
        pc = 0x6615bb; continue;
      case 0x6615bb:
        R.edi = (R.pop()) | 0; // 6615bb: pop edi
        R.esi = (R.pop()) | 0; // 6615bc: pop esi
        R.m.w16(((R.eax) | 0) >>> 0, 0x9); // 6615bd: mov word ptr [eax], 9
        R.ebp = (R.pop()) | 0; // 6615c2: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6615c3: xor eax, eax
        R.ebx = (R.pop()) | 0; // 6615c5: pop ebx
        R.ecx = (R.pop()) | 0; // 6615c6: pop ecx
        return R.ret(5); // 6615c7: ret 0x14
      case 0x6615ca:
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6615ca: mov ecx, dword ptr [esp + 0x28]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6615ce: mov edx, dword ptr [esp + 0x18]
        R.push((R.ecx >>> 0)); // 6615d2: push ecx
        R.push((R.edi >>> 0)); // 6615d3: push edi
        R.push((R.ebp >>> 0)); // 6615d4: push ebp
        R.push((R.ebx >>> 0)); // 6615d5: push ebx
        R.push((R.edx >>> 0)); // 6615d6: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 6615d7: mov ecx, esi
        R.call(0x8e8560, { n: 5, thisEcx: true, calleeClean: true }); // 6615d9: call 0x8e8560
        R.edi = (R.pop()) | 0; // 6615de: pop edi
        R.esi = (R.pop()) | 0; // 6615df: pop esi
        R.ebp = (R.pop()) | 0; // 6615e0: pop ebp
        R.ebx = (R.pop()) | 0; // 6615e1: pop ebx
        R.ecx = (R.pop()) | 0; // 6615e2: pop ecx
        return R.ret(5); // 6615e3: ret 0x14
      case 0x6615e6:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6615e6: mov eax, dword ptr [esp + 0x28]
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6615ea: mov ecx, dword ptr [esp + 0x20]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6615ee: mov edx, dword ptr [esp + 0x1c]
        R.push((R.eax >>> 0)); // 6615f2: push eax
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6615f3: mov eax, dword ptr [esp + 0x1c]
        R.push((R.edi >>> 0)); // 6615f7: push edi
        R.push((R.ecx >>> 0)); // 6615f8: push ecx
        R.push((R.edx >>> 0)); // 6615f9: push edx
        R.push((R.eax >>> 0)); // 6615fa: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 6615fb: mov ecx, esi
        R.call(0x8e8560, { n: 5, thisEcx: true, calleeClean: true }); // 6615fd: call 0x8e8560
        R.edi = (R.pop()) | 0; // 661602: pop edi
        R.esi = (R.pop()) | 0; // 661603: pop esi
        R.ebp = (R.pop()) | 0; // 661604: pop ebp
        R.ebx = (R.pop()) | 0; // 661605: pop ebx
        R.ecx = (R.pop()) | 0; // 661606: pop ecx
        return R.ret(5); // 661607: ret 0x14
      case 0x66160a:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 66160a: mov eax, dword ptr [esp + 0x28]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 66160e: test eax, eax
        if (R.zf) { pc = 0x661617; continue; } // 661610: je 0x661617
        pc = 0x661612; continue;
      case 0x661612:
        R.m.w16(((R.eax) | 0) >>> 0, 0x9); // 661612: mov word ptr [eax], 9
        pc = 0x661617; continue;
      case 0x661617:
        R.edi = (R.pop()) | 0; // 661617: pop edi
        R.esi = (R.pop()) | 0; // 661618: pop esi
        R.ebp = (R.pop()) | 0; // 661619: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 66161a: xor eax, eax
        R.ebx = (R.pop()) | 0; // 66161c: pop ebx
        R.ecx = (R.pop()) | 0; // 66161d: pop ecx
        return R.ret(5); // 66161e: ret 0x14
      default: throw new Error(`f_661520: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
