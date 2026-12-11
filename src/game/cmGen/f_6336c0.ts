// 0x6336c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 9452ca=5t, 945333=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6336c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6336c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6336c0:
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 6336c0: sub esp, 0x204
        R.push((R.ebx >>> 0)); // 6336c6: push ebx
        R.push((R.ebp >>> 0)); // 6336c7: push ebp
        R.push((R.esi >>> 0)); // 6336c8: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6336c9: mov esi, ecx
        R.push((R.edi >>> 0)); // 6336cb: push edi
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 6336cc: xor ebx, ebx
        R.push(0xf0); // 6336ce: push 0xf0
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 6336d3: mov dword ptr [esp + 0x14], ebx
        R.m.w16(((R.esi + 0x3e) | 0) >>> 0, 0x3c); // 6336d7: mov word ptr [esi + 0x3e], 0x3c
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 6336dd: call 0x944e46
        R.edi = ((R.eax >>> 0)) | 0; // 6336e2: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6336e4: add esp, 4
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 6336e7: cmp edi, ebx
        if (!R.zf) { pc = 0x633754; continue; } // 6336e9: jne 0x633754
        pc = 0x6336eb; continue;
      case 0x6336eb:
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 6336eb: lea eax, [esp + 0x14]
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 6336ef: lea ecx, [esp + 0x114]
        R.push((R.eax >>> 0)); // 6336f6: push eax
        R.push((R.ecx >>> 0)); // 6336f7: push ecx
        R.push((R.ebx >>> 0)); // 6336f8: push ebx
        R.push((R.ebx >>> 0)); // 6336f9: push ebx
        R.push(0x9e9e14); // 6336fa: push 0x9e9e14
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6336ff: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 633704: add esp, 0x14
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 633707: lea edx, [esp + 0x14]
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 63370b: lea eax, [esp + 0x114]
        R.push(0x161); // 633712: push 0x161
        R.push((R.edx >>> 0)); // 633717: push edx
        R.push((R.eax >>> 0)); // 633718: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 633719: call 0x90d130
        R.push((R.eax >>> 0)); // 63371e: push eax
        R.push(0x9870e8); // 63371f: push 0x9870e8
        R.push(0xae24d0); // 633724: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 633729: call 0x944c9f
        R.push((R.ebx >>> 0)); // 63372e: push ebx
        R.push(0xae24d0); // 63372f: push 0xae24d0
        R.push(0x9870e0); // 633734: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 633739: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 63373e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 633741: mov dword ptr [0xb67a34], ebx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 633747: xor eax, eax
        R.edi = (R.pop()) | 0; // 633749: pop edi
        R.esi = (R.pop()) | 0; // 63374a: pop esi
        R.ebp = (R.pop()) | 0; // 63374b: pop ebp
        R.ebx = (R.pop()) | 0; // 63374c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 63374d: add esp, 0x204
        return R.ret(0); // 633753: ret 
      case 0x633754:
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 633754: mov ecx, dword ptr [0xae235c]
        R.eax = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 63375a: mov eax, dword ptr [0xae23b4]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 63375f: xor edx, edx
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 633761: cmp ecx, ebx
        if (R.cLE) { pc = 0x633798; continue; } // 633763: jle 0x633798
        pc = 0x633765; continue;
      case 0x633765:
        R.ecx = ((R.edi >>> 0)) | 0; // 633765: mov ecx, edi
        pc = 0x633767; continue;
      case 0x633767:
        R.ebp = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 633767: movsx ebp, word ptr [esi + 0x3e]
        R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32); // 63376b: cmp ebx, ebp
        if (!R.cL) { pc = 0x633794; continue; } // 63376d: jge 0x633794
        pc = 0x63376f; continue;
      case 0x63376f:
        R.ebp = (R.m.u32(((R.eax + 0x1db) | 0) >>> 0)) | 0; // 63376f: mov ebp, dword ptr [eax + 0x1db]
        R.sub((R.ebp >>> 0), R.m.u32(((0x9cf6f8) | 0) >>> 0), 32); // 633775: cmp ebp, dword ptr [0x9cf6f8]
        if (!R.zf) { pc = 0x633783; continue; } // 63377b: jne 0x633783
        pc = 0x63377d; continue;
      case 0x63377d:
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 63377d: mov dword ptr [ecx], eax
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 63377f: inc ebx
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 633780: add ecx, 4
        pc = 0x633783; continue;
      case 0x633783:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 633783: inc edx
        R.eax = (R.add((R.eax >>> 0), 0x245, 32)) | 0; // 633784: add eax, 0x245
        R.ebp = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 633789: movsx ebp, dx
        R.sub((R.ebp >>> 0), R.m.u32(((0xae235c) | 0) >>> 0), 32); // 63378c: cmp ebp, dword ptr [0xae235c]
        if (R.cL) { pc = 0x633767; continue; } // 633792: jl 0x633767
        pc = 0x633794; continue;
      case 0x633794:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 633794: mov dword ptr [esp + 0x10], ebx
        pc = 0x633798; continue;
      case 0x633798:
        R.eax = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 633798: movsx eax, word ptr [esi + 0x3e]
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 63379c: cmp ebx, eax
        if (!R.cL) { pc = 0x633810; continue; } // 63379e: jge 0x633810
        pc = 0x6337a0; continue;
      case 0x6337a0:
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 6337a0: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 6337a7: lea edx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 6337ab: push ecx
        R.push((R.edx >>> 0)); // 6337ac: push edx
        R.push(0x0); // 6337ad: push 0
        R.push(0x0); // 6337af: push 0
        R.push(0x9e9e14); // 6337b1: push 0x9e9e14
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6337b6: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6337bb: add esp, 0x14
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 6337be: lea eax, [esp + 0x114]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 6337c5: lea ecx, [esp + 0x14]
        R.push(0x172); // 6337c9: push 0x172
        R.push((R.eax >>> 0)); // 6337ce: push eax
        R.push((R.ecx >>> 0)); // 6337cf: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6337d0: call 0x90d130
        R.push((R.eax >>> 0)); // 6337d5: push eax
        R.push(0x9870e8); // 6337d6: push 0x9870e8
        R.push(0xae24d0); // 6337db: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6337e0: call 0x944c9f
        R.push(0x0); // 6337e5: push 0
        R.push(0xae24d0); // 6337e7: push 0xae24d0
        R.push(0x9870e0); // 6337ec: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6337f1: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6337f6: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 6337f9: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 633803: xor eax, eax
        R.edi = (R.pop()) | 0; // 633805: pop edi
        R.esi = (R.pop()) | 0; // 633806: pop esi
        R.ebp = (R.pop()) | 0; // 633807: pop ebp
        R.ebx = (R.pop()) | 0; // 633808: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 633809: add esp, 0x204
        return R.ret(0); // 63380f: ret 
      case 0x633810:
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 633810: lea edx, [eax + eax*2]
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 633813: shl edx, 1
        R.push((R.edx >>> 0)); // 633815: push edx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 633816: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 63381b: add esp, 4
        R.m.w32(((R.esi + 0xa7) | 0) >>> 0, (R.eax >>> 0)); // 63381e: mov dword ptr [esi + 0xa7], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 633824: test eax, eax
        if (!R.zf) { pc = 0x633899; continue; } // 633826: jne 0x633899
        pc = 0x633828; continue;
      case 0x633828:
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 633828: lea eax, [esp + 0x114]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 63382f: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 633833: push eax
        R.push((R.ecx >>> 0)); // 633834: push ecx
        R.push(0x0); // 633835: push 0
        R.push(0x0); // 633837: push 0
        R.push(0x9e9e14); // 633839: push 0x9e9e14
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 63383e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 633843: add esp, 0x14
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 633846: lea edx, [esp + 0x114]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 63384d: lea eax, [esp + 0x14]
        R.push(0x17c); // 633851: push 0x17c
        R.push((R.edx >>> 0)); // 633856: push edx
        R.push((R.eax >>> 0)); // 633857: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 633858: call 0x90d130
        R.push((R.eax >>> 0)); // 63385d: push eax
        R.push(0x9870e8); // 63385e: push 0x9870e8
        R.push(0xae24d0); // 633863: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 633868: call 0x944c9f
        R.push(0x0); // 63386d: push 0
        R.push(0xae24d0); // 63386f: push 0xae24d0
        R.push(0x9870e0); // 633874: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 633879: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 63387e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 633881: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 63388b: or eax, 0xffffffff
        R.edi = (R.pop()) | 0; // 63388e: pop edi
        R.esi = (R.pop()) | 0; // 63388f: pop esi
        R.ebp = (R.pop()) | 0; // 633890: pop ebp
        R.ebx = (R.pop()) | 0; // 633891: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 633892: add esp, 0x204
        return R.ret(0); // 633898: ret 
      case 0x633899:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 633899: xor edx, edx
        R.sub(R.m.u16(((R.esi + 0x3e) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16); // 63389b: cmp word ptr [esi + 0x3e], dx
        if (R.cLE) { pc = 0x6338de; continue; } // 63389f: jle 0x6338de
        pc = 0x6338a1; continue;
      case 0x6338a1:
        R.ebx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 6338a1: mov ebx, dword ptr [esi + 0xa7]
        R.ecx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6338a7: movsx ecx, dx
        R.ebp = (R.m.u32(((R.edi + R.ecx * 4) | 0) >>> 0)) | 0; // 6338aa: mov ebp, dword ptr [edi + ecx*4]
        R.eax = (((R.ecx + R.ecx * 2) | 0)) | 0; // 6338ad: lea eax, [ecx + ecx*2]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 6338b0: shl eax, 1
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 6338b2: inc edx
        R.m.w32(((R.eax + R.ebx) | 0) >>> 0, (R.ebp >>> 0)); // 6338b3: mov dword ptr [eax + ebx], ebp
        R.ecx = (R.m.u32(((R.edi + R.ecx * 4) | 0) >>> 0)) | 0; // 6338b6: mov ecx, dword ptr [edi + ecx*4]
        R.ebx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 6338b9: mov ebx, dword ptr [esi + 0xa7]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x1df) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6338bf: mov cl, byte ptr [ecx + 0x1df]
        R.m.w8(((R.eax + R.ebx + 0x4) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6338c5: mov byte ptr [eax + ebx + 4], cl
        R.ecx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 6338c9: mov ecx, dword ptr [esi + 0xa7]
        R.m.w8(((R.eax + R.ecx + 0x5) | 0) >>> 0, 0x0); // 6338cf: mov byte ptr [eax + ecx + 5], 0
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 16); // 6338d4: cmp dx, word ptr [esi + 0x3e]
        if (R.cL) { pc = 0x6338a1; continue; } // 6338d8: jl 0x6338a1
        pc = 0x6338da; continue;
      case 0x6338da:
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6338da: mov ebx, dword ptr [esp + 0x10]
        pc = 0x6338de; continue;
      case 0x6338de:
        R.edx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 6338de: movsx edx, word ptr [esi + 0x3e]
        R.eax = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 6338e2: mov eax, dword ptr [esi + 0xa7]
        R.push(0x522190); // 6338e8: push 0x522190
        R.push(0x6); // 6338ed: push 6
        R.push((R.edx >>> 0)); // 6338ef: push edx
        R.push((R.eax >>> 0)); // 6338f0: push eax
        R.call(0x945333, { n: 0, thisEcx: false, calleeClean: false }); // 6338f1: call 0x945333
        R.push((R.edi >>> 0)); // 6338f6: push edi
        R.call(0x9452ca, { n: 5, thisEcx: true, calleeClean: false }); // 6338f7: call 0x9452ca
        R.ecx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 6338fc: movsx ecx, word ptr [esi + 0x3e]
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 633900: add esp, 0x14
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 633903: xor eax, eax
        R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32); // 633905: cmp ebx, ecx
        R.edi = (R.pop()) | 0; // 633907: pop edi
        R.esi = (R.pop()) | 0; // 633908: pop esi
        R.ebp = (R.pop()) | 0; // 633909: pop ebp
        R.ebx = (R.pop()) | 0; // 63390a: pop ebx
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 63390b: sete al
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 63390e: add esp, 0x204
        return R.ret(0); // 633914: ret 
      default: throw new Error(`f_6336c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
