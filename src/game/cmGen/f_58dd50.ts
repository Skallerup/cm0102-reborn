// 0x58dd50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 58d610=1tc, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 9452ca=1t, 945501=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_58dd50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x58dd50;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x58dd50:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 58dd50: mov eax, dword ptr [0xae2350]
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 58dd55: sub esp, 0x204
        R.push((R.esi >>> 0)); // 58dd5b: push esi
        R.push((R.edi >>> 0)); // 58dd5c: push edi
        R.push(0x2c); // 58dd5d: push 0x2c
        R.esi = ((R.ecx >>> 0)) | 0; // 58dd5f: mov esi, ecx
        R.push((R.eax >>> 0)); // 58dd61: push eax
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 58dd62: call 0x945501
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 58dd67: xor edi, edi
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 58dd69: add esp, 8
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 58dd6c: cmp eax, edi
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 58dd6e: mov dword ptr [esi], eax
        if (!R.zf) { pc = 0x58ddd7; continue; } // 58dd70: jne 0x58ddd7
        pc = 0x58dd72; continue;
      case 0x58dd72:
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 58dd72: lea ecx, [esp + 0xc]
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 58dd76: lea edx, [esp + 0x10c]
        R.push((R.ecx >>> 0)); // 58dd7d: push ecx
        R.push((R.edx >>> 0)); // 58dd7e: push edx
        R.push((R.edi >>> 0)); // 58dd7f: push edi
        R.push((R.edi >>> 0)); // 58dd80: push edi
        R.push(0x9c74f4); // 58dd81: push 0x9c74f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58dd86: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58dd8b: add esp, 0x14
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 58dd8e: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 58dd92: lea ecx, [esp + 0x10c]
        R.push(0x2da); // 58dd99: push 0x2da
        R.push((R.eax >>> 0)); // 58dd9e: push eax
        R.push((R.ecx >>> 0)); // 58dd9f: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 58dda0: call 0x90d130
        R.push((R.eax >>> 0)); // 58dda5: push eax
        R.push(0x9870e8); // 58dda6: push 0x9870e8
        R.push(0xae24d0); // 58ddab: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 58ddb0: call 0x944c9f
        R.push((R.edi >>> 0)); // 58ddb5: push edi
        R.push(0xae24d0); // 58ddb6: push 0xae24d0
        R.push(0x9870e0); // 58ddbb: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 58ddc0: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 58ddc5: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 58ddc8: mov dword ptr [0xb67a34], edi
        R.edi = (R.pop()) | 0; // 58ddce: pop edi
        R.esi = (R.pop()) | 0; // 58ddcf: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 58ddd0: add esp, 0x204
        return R.ret(0); // 58ddd6: ret 
      case 0x58ddd7:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 58ddd7: mov eax, dword ptr [0xae2350]
        R.push((R.ebx >>> 0)); // 58dddc: push ebx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 58dddd: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 58dddf: cmp eax, edi
        if (R.cLE) { pc = 0x58de46; continue; } // 58dde1: jle 0x58de46
        pc = 0x58dde3; continue;
      case 0x58dde3:
        R.push((R.ebp >>> 0)); // 58dde3: push ebp
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 58dde4: mov dword ptr [esp + 0x10], edi
        pc = 0x58dde8; continue;
      case 0x58dde8:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 58dde8: mov edx, dword ptr [esi]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 58ddea: mov ecx, dword ptr [esp + 0x10]
        R.m.w32(((R.edi + R.edx) | 0) >>> 0, (R.ebx >>> 0)); // 58ddee: mov dword ptr [edi + edx], ebx
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 58ddf1: mov eax, dword ptr [0xae23a8]
        R.fpush(R.f64(((R.ecx + R.eax + 0xa8) | 0))); // 58ddf6: fld qword ptr [ecx + eax + 0xa8]
        R.st[0] = R.st[0] * 0.028571428571428574; // 58ddfd: fmul qword ptr [0x96a348]
        R.fpush(R.st[0]); // 58de03: fld st(0)
        R.st[0] = R.st[0] * 1000.0; // 58de05: fmul qword ptr [0x968908]
        R.ftol(); // 58de0b: call 0x945640
        R.ecx = (((R.edi + 0x14) | 0)) | 0; // 58de10: lea ecx, [edi + 0x14]
        R.edx = (0x6) | 0; // 58de13: mov edx, 6
        pc = 0x58de18; continue;
      case 0x58de18:
        R.ebp = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 58de18: mov ebp, dword ptr [esi]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 58de1a: add ecx, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 58de1d: dec edx
        R.m.w32(((R.ecx + R.ebp + -0x4) | 0) >>> 0, (R.eax >>> 0)); // 58de1e: mov dword ptr [ecx + ebp - 4], eax
        if (!R.zf) { pc = 0x58de18; continue; } // 58de22: jne 0x58de18
        pc = 0x58de24; continue;
      case 0x58de24:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 58de24: mov edx, dword ptr [esi]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 58de26: inc ebx
        R.m.wf32(((R.edi + R.edx + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 58de27: fstp dword ptr [edi + edx + 0xc]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 58de2b: mov edx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 58de2f: mov eax, dword ptr [0xae2350]
        R.edx = (R.add((R.edx >>> 0), 0x122, 32)) | 0; // 58de34: add edx, 0x122
        R.edi = (R.add((R.edi >>> 0), 0x2c, 32)) | 0; // 58de3a: add edi, 0x2c
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 58de3d: cmp ebx, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 58de3f: mov dword ptr [esp + 0x10], edx
        if (R.cL) { pc = 0x58dde8; continue; } // 58de43: jl 0x58dde8
        pc = 0x58de45; continue;
      case 0x58de45:
        R.ebp = (R.pop()) | 0; // 58de45: pop ebp
        pc = 0x58de46; continue;
      case 0x58de46:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 58de46: lea eax, [esp + 0xc]
        R.ecx = ((R.esi >>> 0)) | 0; // 58de4a: mov ecx, esi
        R.push((R.eax >>> 0)); // 58de4c: push eax
        R.call(0x58d610, { n: 1, thisEcx: true, calleeClean: true }); // 58de4d: call 0x58d610
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 58de52: mov edx, dword ptr [esp + 0xc]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 58de56: xor ecx, ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 58de58: test edx, edx
        R.ebx = (R.pop()) | 0; // 58de5a: pop ebx
        if (R.cLE) { pc = 0x58de7f; continue; } // 58de5b: jle 0x58de7f
        pc = 0x58de5d; continue;
      case 0x58de5d:
        R.edx = ((R.eax >>> 0)) | 0; // 58de5d: mov edx, eax
        pc = 0x58de5f; continue;
      case 0x58de5f:
        R.esi = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 58de5f: mov esi, dword ptr [edx]
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 58de61: add edx, 4
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esi + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 58de64: mov di, word ptr [esi + 0x10]
        R.m.w16(((R.esi + 0x12) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 58de68: mov word ptr [esi + 0x12], di
        R.edi = (R.m.u32(((R.edx + -0x4) | 0) >>> 0)) | 0; // 58de6c: mov edi, dword ptr [edx - 4]
        R.esi = (((R.ecx + 0x1) | 0)) | 0; // 58de6f: lea esi, [ecx + 1]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 58de72: inc ecx
        R.m.w16(((R.edi + 0x10) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 58de73: mov word ptr [edi + 0x10], si
        R.esi = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 58de77: mov esi, dword ptr [esp + 8]
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 58de7b: cmp ecx, esi
        if (R.cL) { pc = 0x58de5f; continue; } // 58de7d: jl 0x58de5f
        pc = 0x58de7f; continue;
      case 0x58de7f:
        R.push((R.eax >>> 0)); // 58de7f: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 58de80: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 58de85: add esp, 4
        R.edi = (R.pop()) | 0; // 58de88: pop edi
        R.esi = (R.pop()) | 0; // 58de89: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 58de8a: add esp, 0x204
        return R.ret(0); // 58de90: ret 
      default: throw new Error(`f_58dd50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
