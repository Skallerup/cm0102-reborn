// 0x8968f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b900=1, 5e8290=9, 8982b0=2c, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8968f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8968f0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8968f0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 8968f0: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 8968f4: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 8968fa: push ebx
        R.push((R.ebp >>> 0)); // 8968fb: push ebp
        R.push((R.esi >>> 0)); // 8968fc: push esi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 8968fd: xor esi, esi
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 8968ff: cmp eax, esi
        R.push((R.edi >>> 0)); // 896901: push edi
        R.ebx = ((R.ecx >>> 0)) | 0; // 896902: mov ebx, ecx
        if (!R.zf) { pc = 0x896939; continue; } // 896904: jne 0x896939
        pc = 0x896906; continue;
      case 0x896906:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 896906: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 89690a: lea ecx, [esp + 0x110]
        R.push((R.eax >>> 0)); // 896911: push eax
        R.push((R.ecx >>> 0)); // 896912: push ecx
        R.push((R.esi >>> 0)); // 896913: push esi
        R.push((R.esi >>> 0)); // 896914: push esi
        R.push(0xa8b908); // 896915: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 89691a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 89691f: add esp, 0x14
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 896922: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 896926: lea eax, [esp + 0x110]
        R.push(0x2d1); // 89692d: push 0x2d1
        R.push((R.edx >>> 0)); // 896932: push edx
        R.push((R.eax >>> 0)); // 896933: push eax
        pc = 0x896a51; continue; // 896934: jmp 0x896a51
      case 0x896939:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x218) | 0) >>> 0)) & 0xff) << 0)) | 0; // 896939: mov cl, byte ptr [esp + 0x218]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 896940: test cl, cl
        if (R.cL) { pc = 0x896a23; continue; } // 896942: jl 0x896a23
        pc = 0x896948; continue;
      case 0x896948:
        R.sub(((R.ecx >>> 0) & 0xff), 0x13, 8); // 896948: cmp cl, 0x13
        if (!R.cLE) { pc = 0x896a23; continue; } // 89694b: jg 0x896a23
        pc = 0x896951; continue;
      case 0x896951:
        R.ecx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 896951: mov ecx, dword ptr [esp + 0x21c]
        R.push((R.ecx >>> 0)); // 896958: push ecx
        R.push((R.eax >>> 0)); // 896959: push eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 89695a: mov ecx, ebx
        R.call(0x8982b0, { n: 2, thisEcx: false, calleeClean: true }); // 89695c: call 0x8982b0
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 896961: cmp eax, -1
        if (R.zf) { pc = 0x896a7f; continue; } // 896964: je 0x896a7f
        pc = 0x89696a; continue;
      case 0x89696a:
        R.edi = (((R.m.u8(((R.esp + 0x218) | 0) >>> 0)) << 24 >> 24)) | 0; // 89696a: movsx edi, byte ptr [esp + 0x218]
        R.edx = (R.m.u32(((R.ebx + 0x601) | 0) >>> 0)) | 0; // 896972: mov edx, dword ptr [ebx + 0x601]
        R.esi = (((R.eax + R.eax * 8) | 0)) | 0; // 896978: lea esi, [eax + eax*8]
        R.esi = (R.shl((R.esi >>> 0), 0x4, 32)) | 0; // 89697b: shl esi, 4
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 89697e: add esi, eax
        R.edi = (R.shl((R.edi >>> 0), 0x2, 32)) | 0; // 896980: shl edi, 2
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 896983: add edx, esi
        R.eax = (R.m.u32(((R.edx + R.edi + 0x2) | 0) >>> 0)) | 0; // 896985: mov eax, dword ptr [edx + edi + 2]
        R.ecx = (((R.edx + R.edi + 0x2) | 0)) | 0; // 896989: lea ecx, [edx + edi + 2]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 89698d: cmp eax, -1
        if (R.cLE) { pc = 0x896a7f; continue; } // 896990: jle 0x896a7f
        pc = 0x896996; continue;
      case 0x896996:
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 896996: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 896999: lea eax, [eax + edx*2]
        R.ebp = (((R.eax + R.eax * 4) | 0)) | 0; // 89699c: lea ebp, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 89699f: mov eax, dword ptr [0xae23bc]
        R.ebp = (R.shl((R.ebp >>> 0), 0x1, 32)) | 0; // 8969a4: shl ebp, 1
        R.edx = (R.m.u32(((R.eax + R.ebp + 0x61) | 0) >>> 0)) | 0; // 8969a6: mov edx, dword ptr [eax + ebp + 0x61]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 8969aa: test edx, edx
        if (!R.zf) { pc = 0x8969c3; continue; } // 8969ac: jne 0x8969c3
        pc = 0x8969ae; continue;
      case 0x8969ae:
        R.edi = (R.pop()) | 0; // 8969ae: pop edi
        R.esi = (R.pop()) | 0; // 8969af: pop esi
        R.ebp = (R.pop()) | 0; // 8969b0: pop ebp
        R.m.w32(((R.ecx) | 0) >>> 0, 0xffffffff); // 8969b1: mov dword ptr [ecx], 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8969b7: xor eax, eax
        R.ebx = (R.pop()) | 0; // 8969b9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8969ba: add esp, 0x200
        return R.ret(3); // 8969c0: ret 0xc
      case 0x8969c3:
        R.ecx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 8969c3: mov ecx, dword ptr [esp + 0x214]
        R.push((R.ecx >>> 0)); // 8969ca: push ecx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 8969cb: call 0x53b900
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8969d0: mov ecx, dword ptr [0xae23bc]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8969d6: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8969d9: test eax, eax
        if (R.zf) { pc = 0x896a13; continue; } // 8969db: je 0x896a13
        pc = 0x8969dd; continue;
      case 0x8969dd:
        R.eax = (R.m.u32(((R.ecx + R.ebp + 0x24) | 0) >>> 0)) | 0; // 8969dd: mov eax, dword ptr [ecx + ebp + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8969e1: test eax, eax
        if (R.zf) { pc = 0x8969f4; continue; } // 8969e3: je 0x8969f4
        pc = 0x8969e5; continue;
      case 0x8969e5:
        R.edx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 8969e5: mov edx, dword ptr [eax + 0x53]
        R.eax = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 8969e8: mov eax, dword ptr [esp + 0x214]
        R.sub((R.edx >>> 0), R.m.u32(((R.eax + 0x53) | 0) >>> 0), 32); // 8969ef: cmp edx, dword ptr [eax + 0x53]
        if (R.zf) { pc = 0x896a13; continue; } // 8969f2: je 0x896a13
        pc = 0x8969f4; continue;
      case 0x8969f4:
        R.ecx = (R.m.u32(((R.ebx + 0x601) | 0) >>> 0)) | 0; // 8969f4: mov ecx, dword ptr [ebx + 0x601]
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 8969fa: add ecx, esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8969fc: xor eax, eax
        R.m.w32(((R.ecx + R.edi + 0x2) | 0) >>> 0, 0xffffffff); // 8969fe: mov dword ptr [ecx + edi + 2], 0xffffffff
        R.edi = (R.pop()) | 0; // 896a06: pop edi
        R.esi = (R.pop()) | 0; // 896a07: pop esi
        R.ebp = (R.pop()) | 0; // 896a08: pop ebp
        R.ebx = (R.pop()) | 0; // 896a09: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 896a0a: add esp, 0x200
        return R.ret(3); // 896a10: ret 0xc
      case 0x896a13:
        R.edi = (R.pop()) | 0; // 896a13: pop edi
        R.eax = (((R.ecx + R.ebp) | 0)) | 0; // 896a14: lea eax, [ecx + ebp]
        R.esi = (R.pop()) | 0; // 896a17: pop esi
        R.ebp = (R.pop()) | 0; // 896a18: pop ebp
        R.ebx = (R.pop()) | 0; // 896a19: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 896a1a: add esp, 0x200
        return R.ret(3); // 896a20: ret 0xc
      case 0x896a23:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 896a23: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 896a2a: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 896a2e: push edx
        R.push((R.eax >>> 0)); // 896a2f: push eax
        R.push((R.esi >>> 0)); // 896a30: push esi
        R.push((R.esi >>> 0)); // 896a31: push esi
        R.push(0xa8b908); // 896a32: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 896a37: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 896a3c: add esp, 0x14
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 896a3f: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 896a46: lea edx, [esp + 0x10]
        R.push(0x2d9); // 896a4a: push 0x2d9
        R.push((R.ecx >>> 0)); // 896a4f: push ecx
        R.push((R.edx >>> 0)); // 896a50: push edx
        pc = 0x896a51; continue;
      case 0x896a51:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 896a51: call 0x90d130
        R.push((R.eax >>> 0)); // 896a56: push eax
        R.push(0x9870e8); // 896a57: push 0x9870e8
        R.push(0xae24d0); // 896a5c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 896a61: call 0x944c9f
        R.push((R.esi >>> 0)); // 896a66: push esi
        R.push(0xae24d0); // 896a67: push 0xae24d0
        R.push(0x9870e0); // 896a6c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 896a71: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 896a76: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 896a79: mov dword ptr [0xb67a34], esi
        pc = 0x896a7f; continue;
      case 0x896a7f:
        R.edi = (R.pop()) | 0; // 896a7f: pop edi
        R.esi = (R.pop()) | 0; // 896a80: pop esi
        R.ebp = (R.pop()) | 0; // 896a81: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 896a82: xor eax, eax
        R.ebx = (R.pop()) | 0; // 896a84: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 896a85: add esp, 0x200
        return R.ret(3); // 896a8b: ret 0xc
      default: throw new Error(`f_8968f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
