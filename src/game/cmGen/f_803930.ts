// 0x803930 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 564080=3c, 5e8290=9, 77ac30=3tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_803930(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x803930;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x803930:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 803930: sub esp, 0x200
        R.push((R.esi >>> 0)); // 803936: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 803937: mov esi, ecx
        R.push((R.edi >>> 0)); // 803939: push edi
        R.edi = (((R.esi + 0x37fe) | 0)) | 0; // 80393a: lea edi, [esi + 0x37fe]
        R.m.w32(((R.esi + 0x3802) | 0) >>> 0, 0x0); // 803940: mov dword ptr [esi + 0x3802], 0
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 80394a: mov eax, dword ptr [edi + 4]
        R.edx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 80394d: mov edx, dword ptr [edi + 8]
        R.ecx = (((R.eax + 0x1) | 0)) | 0; // 803950: lea ecx, [eax + 1]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 803953: cmp ecx, edx
        if (R.cBE) { pc = 0x8039bc; continue; } // 803955: jbe 0x8039bc
        pc = 0x803957; continue;
      case 0x803957:
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 803957: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 80395b: lea eax, [esp + 0x108]
        R.push((R.edx >>> 0)); // 803962: push edx
        R.push((R.eax >>> 0)); // 803963: push eax
        R.push(0x0); // 803964: push 0
        R.push(0x0); // 803966: push 0
        R.push(0x9c3734); // 803968: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 80396d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 803972: add esp, 0x14
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 803975: lea ecx, [esp + 8]
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 803979: lea edx, [esp + 0x108]
        R.push(0x85); // 803980: push 0x85
        R.push((R.ecx >>> 0)); // 803985: push ecx
        R.push((R.edx >>> 0)); // 803986: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 803987: call 0x90d130
        R.push((R.eax >>> 0)); // 80398c: push eax
        R.push(0x9870e8); // 80398d: push 0x9870e8
        R.push(0xae24d0); // 803992: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 803997: call 0x944c9f
        R.push(0x0); // 80399c: push 0
        R.push(0xae24d0); // 80399e: push 0xae24d0
        R.push(0x9870e0); // 8039a3: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8039a8: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8039ad: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 8039b0: mov dword ptr [0xb67a34], 0
        pc = 0x8039c9; continue; // 8039ba: jmp 0x8039c9
      case 0x8039bc:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8039bc: mov ecx, dword ptr [edi]
        R.m.w8(((R.ecx + R.eax) | 0) >>> 0, 0x1a); // 8039be: mov byte ptr [ecx + eax], 0x1a
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8039c2: mov eax, dword ptr [edi + 4]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 8039c5: inc eax
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 8039c6: mov dword ptr [edi + 4], eax
        pc = 0x8039c9; continue;
      case 0x8039c9:
        R.eax = (((R.m.u16(((R.esi + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 8039c9: movsx eax, word ptr [esi + 0x382a]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 8039d0: lea edx, [eax + eax*2]
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 8039d3: shl edx, 8
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + R.esi + 0x7d4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8039d6: mov ax, word ptr [edx + esi + 0x7d4]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 8039de: test ax, ax
        if (!R.zf) { pc = 0x803a01; continue; } // 8039e1: jne 0x803a01
        pc = 0x8039e3; continue;
      case 0x8039e3:
        R.eax = (R.m.u32(((R.esi + 0x3840) | 0) >>> 0)) | 0; // 8039e3: mov eax, dword ptr [esi + 0x3840]
        R.push((R.edi >>> 0)); // 8039e9: push edi
        R.push(0x0); // 8039ea: push 0
        R.push((R.eax >>> 0)); // 8039ec: push eax
        R.ecx = (((R.esi + 0x3844) | 0)) | 0; // 8039ed: lea ecx, [esi + 0x3844]
        R.call(0x564080, { n: 3, thisEcx: false, calleeClean: true }); // 8039f3: call 0x564080
        R.edi = (R.pop()) | 0; // 8039f8: pop edi
        R.esi = (R.pop()) | 0; // 8039f9: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8039fa: add esp, 0x200
        return R.ret(0); // 803a00: ret 
      case 0x803a01:
        R.ecx = (R.m.u32(((R.esi + 0x3802) | 0) >>> 0)) | 0; // 803a01: mov ecx, dword ptr [esi + 0x3802]
        R.edi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 803a07: mov edi, dword ptr [edi]
        R.push((R.eax >>> 0)); // 803a09: push eax
        R.push((R.ecx >>> 0)); // 803a0a: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x3840) | 0) >>> 0)) | 0; // 803a0b: mov ecx, dword ptr [esi + 0x3840]
        R.push((R.edi >>> 0)); // 803a11: push edi
        R.call(0x77ac30, { n: 3, thisEcx: true, calleeClean: true }); // 803a12: call 0x77ac30
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 803a17: test eax, eax
        if (!R.zf) { pc = 0x803a7c; continue; } // 803a19: jne 0x803a7c
        pc = 0x803a1b; continue;
      case 0x803a1b:
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 803a1b: lea ecx, [esp + 0x108]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 803a22: lea edx, [esp + 8]
        R.push((R.ecx >>> 0)); // 803a26: push ecx
        R.push((R.edx >>> 0)); // 803a27: push edx
        R.push((R.eax >>> 0)); // 803a28: push eax
        R.push((R.eax >>> 0)); // 803a29: push eax
        R.push(0xa7ddbc); // 803a2a: push 0xa7ddbc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 803a2f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 803a34: add esp, 0x14
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 803a37: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 803a3e: lea ecx, [esp + 8]
        R.push(0xd19); // 803a42: push 0xd19
        R.push((R.eax >>> 0)); // 803a47: push eax
        R.push((R.ecx >>> 0)); // 803a48: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 803a49: call 0x90d130
        R.push((R.eax >>> 0)); // 803a4e: push eax
        R.push(0x9870e8); // 803a4f: push 0x9870e8
        R.push(0xae24d0); // 803a54: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 803a59: call 0x944c9f
        R.push(0x0); // 803a5e: push 0
        R.push(0xae24d0); // 803a60: push 0xae24d0
        R.push(0x9870e0); // 803a65: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 803a6a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 803a6f: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 803a72: mov dword ptr [0xb67a34], 0
        pc = 0x803a7c; continue;
      case 0x803a7c:
        R.edi = (R.pop()) | 0; // 803a7c: pop edi
        R.esi = (R.pop()) | 0; // 803a7d: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 803a7e: add esp, 0x200
        return R.ret(0); // 803a84: ret 
      default: throw new Error(`f_803930: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
