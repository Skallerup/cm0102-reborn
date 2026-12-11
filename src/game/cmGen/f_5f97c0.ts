// 0x5f97c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4c0aa0=16, 4c0c10=1, 5e8290=9, 5f9970=0t, 5fb160=0t, 66f4e0=0, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5f97c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5f97c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5f97c0:
        R.esp = (R.sub((R.esp >>> 0), 0x4e0, 32)) | 0; // 5f97c0: sub esp, 0x4e0
        R.push((R.ebx >>> 0)); // 5f97c6: push ebx
        R.push((R.ebp >>> 0)); // 5f97c7: push ebp
        R.push((R.esi >>> 0)); // 5f97c8: push esi
        R.push((R.edi >>> 0)); // 5f97c9: push edi
        R.edi = (0x5858e8) | 0; // 5f97ca: mov edi, dword ptr [0x967100]
        R.ebp = ((R.ecx >>> 0)) | 0; // 5f97d0: mov ebp, ecx
        pc = 0x5f97d2; continue;
      case 0x5f97d2:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 5f97d2: lea eax, [esp + 0x10]
        R.push((R.eax >>> 0)); // 5f97d6: push eax
        R.push(0xc8); // 5f97d7: push 0xc8
        R.api('kernel32.dll!GetLogicalDriveStringsA'); // 5f97dc: call dword ptr [0x9670f8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5f97e2: test eax, eax
        if (R.zf) { pc = 0x5f9863; continue; } // 5f97e4: je 0x5f9863
        pc = 0x5f97e6; continue;
      case 0x5f97e6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5f97e6: mov al, byte ptr [esp + 0x10]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5f97ea: xor bl, bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5f97ec: test al, al
        if (R.zf) { pc = 0x5f9863; continue; } // 5f97ee: je 0x5f9863
        pc = 0x5f97f0; continue;
      case 0x5f97f0:
        R.esi = (((R.esp + 0x10) | 0)) | 0; // 5f97f0: lea esi, [esp + 0x10]
        pc = 0x5f97f4; continue;
      case 0x5f97f4:
        R.push((R.esi >>> 0)); // 5f97f4: push esi
        R.callInd((R.edi >>> 0)); // 5f97f5: call edi
        R.sub((R.eax >>> 0), 0x5, 32); // 5f97f7: cmp eax, 5
        if (!R.zf) { pc = 0x5f9851; continue; } // 5f97fa: jne 0x5f9851
        pc = 0x5f97fc; continue;
      case 0x5f97fc:
        R.push(0x65); // 5f97fc: push 0x65
        R.push(0x78); // 5f97fe: push 0x78
        R.push(0x65); // 5f9800: push 0x65
        R.push(0x2e); // 5f9802: push 0x2e
        R.push(0x32); // 5f9804: push 0x32
        R.push(0x30); // 5f9806: push 0x30
        R.push(0x31); // 5f9808: push 0x31
        R.push(0x30); // 5f980a: push 0x30
        R.push(0x6d); // 5f980c: push 0x6d
        R.push(0x63); // 5f980e: push 0x63
        R.push((R.esi >>> 0)); // 5f9810: push esi
        R.ecx = (((R.esp + 0x304) | 0)) | 0; // 5f9811: lea ecx, [esp + 0x304]
        R.push(0x987e00); // 5f9818: push 0x987e00
        R.push((R.ecx >>> 0)); // 5f981d: push ecx
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5f981e: call 0x944c9f
        R.edx = (((R.esp + 0x410) | 0)) | 0; // 5f9823: lea edx, [esp + 0x410]
        R.push(0x0); // 5f982a: push 0
        R.eax = (((R.esp + 0x310) | 0)) | 0; // 5f982c: lea eax, [esp + 0x310]
        R.push((R.edx >>> 0)); // 5f9833: push edx
        R.push((R.eax >>> 0)); // 5f9834: push eax
        R.call(0x4c0aa0, { n: 16, thisEcx: false, calleeClean: false }); // 5f9835: call 0x4c0aa0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5f983a: add esp, 0x40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5f983d: test eax, eax
        if (R.zf) { pc = 0x5f98a9; continue; } // 5f983f: je 0x5f98a9
        pc = 0x5f9841; continue;
      case 0x5f9841:
        R.ecx = (((R.esp + 0x3dc) | 0)) | 0; // 5f9841: lea ecx, [esp + 0x3dc]
        R.push((R.ecx >>> 0)); // 5f9848: push ecx
        R.call(0x4c0c10, { n: 1, thisEcx: false, calleeClean: false }); // 5f9849: call 0x4c0c10
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5f984e: add esp, 4
        pc = 0x5f9851; continue;
      case 0x5f9851:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 5f9851: add bl, 4
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5f9854: movsx edx, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.edx + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5f9857: mov al, byte ptr [esp + edx + 0x10]
        R.esi = (((R.esp + R.edx + 0x10) | 0)) | 0; // 5f985b: lea esi, [esp + edx + 0x10]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5f985f: test al, al
        if (!R.zf) { pc = 0x5f97f4; continue; } // 5f9861: jne 0x5f97f4
        pc = 0x5f9863; continue;
      case 0x5f9863:
        R.eax = (((R.esp + 0xd8) | 0)) | 0; // 5f9863: lea eax, [esp + 0xd8]
        R.push(0x987df4); // 5f986a: push 0x987df4
        R.push((R.eax >>> 0)); // 5f986f: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 5f9870: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5f9875: add esp, 8
        R.ecx = (((R.esp + 0x1d8) | 0)) | 0; // 5f9878: lea ecx, [esp + 0x1d8]
        R.push(0x987dc4); // 5f987f: push 0x987dc4
        R.push((R.ecx >>> 0)); // 5f9884: push ecx
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 5f9885: call 0x66f4e0
        R.edx = (((R.esp + 0x1e0) | 0)) | 0; // 5f988a: lea edx, [esp + 0x1e0]
        R.push(0x1); // 5f9891: push 1
        R.eax = (((R.esp + 0xe4) | 0)) | 0; // 5f9893: lea eax, [esp + 0xe4]
        R.push((R.edx >>> 0)); // 5f989a: push edx
        R.push((R.eax >>> 0)); // 5f989b: push eax
        R.call(0x5e8290, { n: 5, thisEcx: false, calleeClean: false }); // 5f989c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5f98a1: add esp, 0x14
        pc = 0x5f97d2; continue; // 5f98a4: jmp 0x5f97d2
      case 0x5f98a9:
        R.ecx = ((R.ebp >>> 0)) | 0; // 5f98a9: mov ecx, ebp
        R.call(0x5fb160, { n: 0, thisEcx: true, calleeClean: false }); // 5f98ab: call 0x5fb160
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5f98b0: test eax, eax
        if (!R.zf) { pc = 0x5f9962; continue; } // 5f98b2: jne 0x5f9962
        pc = 0x5f98b8; continue;
      case 0x5f98b8:
        R.push(0x792); // 5f98b8: push 0x792
        R.m.w16(((R.ebp + 0x4) | 0) >>> 0, 0x39); // 5f98bd: mov word ptr [ebp + 4], 0x39
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 5f98c3: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5f98c8: add esp, 4
        R.m.w32(((R.ebp) | 0) >>> 0, (R.eax >>> 0)); // 5f98cb: mov dword ptr [ebp], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5f98ce: test eax, eax
        if (!R.zf) { pc = 0x5f9943; continue; } // 5f98d0: jne 0x5f9943
        pc = 0x5f98d2; continue;
      case 0x5f98d2:
        R.ecx = (((R.esp + 0xd8) | 0)) | 0; // 5f98d2: lea ecx, [esp + 0xd8]
        R.edx = (((R.esp + 0x1d8) | 0)) | 0; // 5f98d9: lea edx, [esp + 0x1d8]
        R.push((R.ecx >>> 0)); // 5f98e0: push ecx
        R.push((R.edx >>> 0)); // 5f98e1: push edx
        R.push((R.eax >>> 0)); // 5f98e2: push eax
        R.push((R.eax >>> 0)); // 5f98e3: push eax
        R.push(0x9cf0d8); // 5f98e4: push 0x9cf0d8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5f98e9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5f98ee: add esp, 0x14
        R.eax = (((R.esp + 0xd8) | 0)) | 0; // 5f98f1: lea eax, [esp + 0xd8]
        R.ecx = (((R.esp + 0x1d8) | 0)) | 0; // 5f98f8: lea ecx, [esp + 0x1d8]
        R.push(0x50); // 5f98ff: push 0x50
        R.push((R.eax >>> 0)); // 5f9901: push eax
        R.push((R.ecx >>> 0)); // 5f9902: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5f9903: call 0x90d130
        R.push((R.eax >>> 0)); // 5f9908: push eax
        R.push(0x9870e8); // 5f9909: push 0x9870e8
        R.push(0xae24d0); // 5f990e: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5f9913: call 0x944c9f
        R.push(0x0); // 5f9918: push 0
        R.push(0xae24d0); // 5f991a: push 0xae24d0
        R.push(0x9870e0); // 5f991f: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5f9924: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5f9929: add esp, 0x24
        R.eax = ((R.ebp >>> 0)) | 0; // 5f992c: mov eax, ebp
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5f992e: mov dword ptr [0xb67a34], 0
        R.edi = (R.pop()) | 0; // 5f9938: pop edi
        R.esi = (R.pop()) | 0; // 5f9939: pop esi
        R.ebp = (R.pop()) | 0; // 5f993a: pop ebp
        R.ebx = (R.pop()) | 0; // 5f993b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x4e0, 32)) | 0; // 5f993c: add esp, 0x4e0
        return R.ret(0); // 5f9942: ret 
      case 0x5f9943:
        R.ecx = ((R.ebp >>> 0)) | 0; // 5f9943: mov ecx, ebp
        R.call(0x5f9970, { n: 0, thisEcx: true, calleeClean: false }); // 5f9945: call 0x5f9970
        R.edx = (((R.m.u16(((R.ebp + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 5f994a: movsx edx, word ptr [ebp + 4]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5f994e: mov eax, dword ptr [ebp]
        R.push(0x5fb3f0); // 5f9951: push 0x5fb3f0
        R.push(0x22); // 5f9956: push 0x22
        R.push((R.edx >>> 0)); // 5f9958: push edx
        R.push((R.eax >>> 0)); // 5f9959: push eax
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 5f995a: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5f995f: add esp, 0x10
        pc = 0x5f9962; continue;
      case 0x5f9962:
        R.edi = (R.pop()) | 0; // 5f9962: pop edi
        R.eax = ((R.ebp >>> 0)) | 0; // 5f9963: mov eax, ebp
        R.esi = (R.pop()) | 0; // 5f9965: pop esi
        R.ebp = (R.pop()) | 0; // 5f9966: pop ebp
        R.ebx = (R.pop()) | 0; // 5f9967: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x4e0, 32)) | 0; // 5f9968: add esp, 0x4e0
        return R.ret(0); // 5f996e: ret 
      default: throw new Error(`f_5f97c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
