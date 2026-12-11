// 0x7a58f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 54a110=0t, 7a79c0=2c, 7a8510=1tc, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7a58f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7a58f0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7a58f0:
        R.push(0xffffffff); // 7a58f0: push -1
        R.push(0x95f188); // 7a58f2: push 0x95f188
        R.eax = (0) | 0; // 7a58f7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 7a58fd: push eax
        /* fs */ // 7a58fe: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x28, 32)) | 0; // 7a5905: sub esp, 0x28
        R.push((R.ebp >>> 0)); // 7a5908: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 7a5909: mov ebp, ecx
        R.push((R.esi >>> 0)); // 7a590b: push esi
        R.push((R.edi >>> 0)); // 7a590c: push edi
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 7a590d: lea ecx, [esp + 0x20]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 7a5911: call 0x54a110
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7a5916: xor edi, edi
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 7a5918: lea ecx, [esp + 0x28]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edi >>> 0)); // 7a591c: mov dword ptr [esp + 0x3c], edi
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 7a5920: call 0x54a110
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 7a5925: lea ecx, [esp + 0x10]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, 0x1); // 7a5929: mov dword ptr [esp + 0x3c], 1
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 7a5931: call 0x54a110
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 7a5936: mov ecx, dword ptr [0xae2364]
        R.esi = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 7a593c: mov esi, dword ptr [0xae23bc]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 7a5942: cmp ecx, edi
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, 0x2); // 7a5944: mov byte ptr [esp + 0x3c], 2
        if (R.cLE) { pc = 0x7a59ab; continue; } // 7a5949: jle 0x7a59ab
        pc = 0x7a594b; continue;
      case 0x7a594b:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7a594b: mov eax, dword ptr [esi]
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffff0, 32)) | 0; // 7a594d: add ecx, -0x10
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 7a5950: cmp eax, ecx
        if (!R.cL) { pc = 0x7a599d; continue; } // 7a5952: jge 0x7a599d
        pc = 0x7a5954; continue;
      case 0x7a5954:
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 7a5954: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7a595a: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 7a595d: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7a5960: sub ecx, eax
        R.logic(R.m.u8(((R.ecx + R.edx + 0xb) | 0) >>> 0) & 0x30, 8); // 7a5962: test byte ptr [ecx + edx + 0xb], 0x30
        if (!R.zf) { pc = 0x7a599d; continue; } // 7a5967: jne 0x7a599d
        pc = 0x7a5969; continue;
      case 0x7a5969:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 7a5969: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 7a596f: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 7a5970: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a5975: test eax, eax
        if (R.zf) { pc = 0x7a5980; continue; } // 7a5977: je 0x7a5980
        pc = 0x7a5979; continue;
      case 0x7a5979:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x49) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a5979: mov cl, byte ptr [eax + 0x49]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7a597c: test cl, cl
        if (!R.zf) { pc = 0x7a599d; continue; } // 7a597e: jne 0x7a599d
        pc = 0x7a5980; continue;
      case 0x7a5980:
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 7a5980: lea eax, [esp + 0x18]
        R.ecx = ((R.ebp >>> 0)) | 0; // 7a5984: mov ecx, ebp
        R.push((R.eax >>> 0)); // 7a5986: push eax
        R.push((R.esi >>> 0)); // 7a5987: push esi
        R.call(0x7a79c0, { n: 2, thisEcx: false, calleeClean: true }); // 7a5988: call 0x7a79c0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7a598d: test al, al
        if (R.zf) { pc = 0x7a599d; continue; } // 7a598f: je 0x7a599d
        pc = 0x7a5991; continue;
      case 0x7a5991:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 7a5991: lea ecx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 7a5995: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 7a5996: mov ecx, ebp
        R.call(0x7a8510, { n: 1, thisEcx: true, calleeClean: true }); // 7a5998: call 0x7a8510
        pc = 0x7a599d; continue;
      case 0x7a599d:
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 7a599d: mov ecx, dword ptr [0xae2364]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 7a59a3: inc edi
        R.esi = (R.add((R.esi >>> 0), 0x6e, 32)) | 0; // 7a59a4: add esi, 0x6e
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 7a59a7: cmp edi, ecx
        if (R.cL) { pc = 0x7a594b; continue; } // 7a59a9: jl 0x7a594b
        pc = 0x7a59ab; continue;
      case 0x7a59ab:
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 7a59ab: mov edx, dword ptr [ebp + 8]
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 7a59ae: mov eax, dword ptr [ebp + 4]
        R.push(0x7ae2a0); // 7a59b1: push 0x7ae2a0
        R.push(0x1a); // 7a59b6: push 0x1a
        R.push((R.edx >>> 0)); // 7a59b8: push edx
        R.push((R.eax >>> 0)); // 7a59b9: push eax
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 7a59ba: call 0x945333
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 7a59bf: mov ecx, dword ptr [esp + 0x44]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7a59c3: add esp, 0x10
        /* fs */ // 7a59c6: mov dword ptr fs:[0], ecx
        R.edi = (R.pop()) | 0; // 7a59cd: pop edi
        R.esi = (R.pop()) | 0; // 7a59ce: pop esi
        R.ebp = (R.pop()) | 0; // 7a59cf: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x34, 32)) | 0; // 7a59d0: add esp, 0x34
        return R.ret(0); // 7a59d3: ret 
      default: throw new Error(`f_7a58f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
