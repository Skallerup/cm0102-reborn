// 0x403760 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_403760(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x403760;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x403760:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x20e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 403760: mov ax, word ptr [ecx + 0x20e]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 403767: sub esp, 0x200
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 40376d: cmp ax, 0xffff
        R.push((R.ebx >>> 0)); // 403771: push ebx
        R.push((R.esi >>> 0)); // 403772: push esi
        R.push((R.edi >>> 0)); // 403773: push edi
        if (!R.zf) { pc = 0x4037e5; continue; } // 403774: jne 0x4037e5
        pc = 0x403776; continue;
      case 0x403776:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 403776: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 40377a: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 403781: push eax
        R.push((R.ecx >>> 0)); // 403782: push ecx
        R.push(0x0); // 403783: push 0
        R.push(0x0); // 403785: push 0
        R.push(0x9873c0); // 403787: push 0x9873c0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 40378c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 403791: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 403794: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 403798: lea eax, [esp + 0x10c]
        R.push(0x2ce); // 40379f: push 0x2ce
        R.push((R.edx >>> 0)); // 4037a4: push edx
        R.push((R.eax >>> 0)); // 4037a5: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4037a6: call 0x90d130
        R.push((R.eax >>> 0)); // 4037ab: push eax
        R.push(0x9870e8); // 4037ac: push 0x9870e8
        R.push(0xae24d0); // 4037b1: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4037b6: call 0x944c9f
        R.push(0x0); // 4037bb: push 0
        R.push(0xae24d0); // 4037bd: push 0xae24d0
        R.push(0x9870e0); // 4037c2: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4037c7: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4037cc: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 4037cf: mov dword ptr [0xb67a34], 0
        R.edi = (R.pop()) | 0; // 4037d9: pop edi
        R.esi = (R.pop()) | 0; // 4037da: pop esi
        R.ebx = (R.pop()) | 0; // 4037db: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4037dc: add esp, 0x200
        return R.ret(2); // 4037e2: ret 8
      case 0x4037e5:
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4037e5: movsx edx, ax
        R.eax = ((R.edx >>> 0)) | 0; // 4037e8: mov eax, edx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 4037ea: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 4037ed: add eax, edx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 4037ef: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((R.ecx + 0x208) | 0) >>> 0)) | 0; // 4037f2: mov eax, dword ptr [ecx + 0x208]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 4037f8: lea eax, [eax + edx*4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0x7a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4037fb: mov dx, word ptr [eax + 0x7a]
        R.sub(((R.edx >>> 0) & 0xffff), 0xffff, 16); // 4037ff: cmp dx, -1
        if (R.zf) { pc = 0x403905; continue; } // 403803: je 0x403905
        pc = 0x403809; continue;
      case 0x403809:
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 403809: movsx edx, dx
        R.esi = (((R.edx + R.edx * 2) | 0)) | 0; // 40380c: lea esi, [edx + edx*2]
        R.esi = (R.shl((R.esi >>> 0), 0x6, 32)) | 0; // 40380f: shl esi, 6
        R.esi = (R.sub((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 403812: sub esi, edx
        R.esi = (R.shl((R.esi >>> 0), 0x4, 32)) | 0; // 403814: shl esi, 4
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 403817: add esi, edx
        R.edx = (R.m.u32(((R.ecx + 0x204) | 0) >>> 0)) | 0; // 403819: mov edx, dword ptr [ecx + 0x204]
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 40381f: add edx, esi
        R.sub(R.m.u16(((R.edx + 0x20e) | 0) >>> 0), 0xffff, 16); // 403821: cmp word ptr [edx + 0x20e], -1
        if (R.zf) { pc = 0x403905; continue; } // 403829: je 0x403905
        pc = 0x40382f; continue;
      case 0x40382f:
        R.logic(R.m.u32(((R.edx + 0x18) | 0) >>> 0) & 0x100, 32); // 40382f: test dword ptr [edx + 0x18], 0x100
        if (!R.zf) { pc = 0x403905; continue; } // 403836: jne 0x403905
        pc = 0x40383c; continue;
      case 0x40383c:
        R.esi = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 40383c: mov esi, dword ptr [ecx + 0xc]
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 40383f: mov edx, dword ptr [ecx + 4]
        R.edi = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 403842: mov edi, dword ptr [eax + 0x14]
        R.ebx = ((R.esi >>> 0)) | 0; // 403845: mov ebx, esi
        R.ebx = (R.sub((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 403847: sub ebx, edx
        R.ebx = (R.add((R.ebx >>> 0), (R.edi >>> 0), 32)) | 0; // 403849: add ebx, edi
        R.sub((R.ebx >>> 0), 0x258, 32); // 40384b: cmp ebx, 0x258
        if (!R.cL) { pc = 0x40385e; continue; } // 403851: jge 0x40385e
        pc = 0x403853; continue;
      case 0x403853:
        R.eax = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 403853: mov eax, dword ptr [esp + 0x214]
        R.m.w32(((R.eax) | 0) >>> 0, (R.edi >>> 0)); // 40385a: mov dword ptr [eax], edi
        pc = 0x403878; continue; // 40385c: jmp 0x403878
      case 0x40385e:
        R.eax = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 40385e: mov eax, dword ptr [eax + 0x1c]
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 403861: sub eax, esi
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 403863: add eax, edx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 403865: xor edx, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 403867: test eax, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 403869: setle dl
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 40386c: dec edx
        R.eax = (R.logic((R.eax >>> 0) & (R.edx >>> 0), 32)) | 0; // 40386d: and eax, edx
        R.edx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 40386f: mov edx, dword ptr [esp + 0x214]
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 403876: mov dword ptr [edx], eax
        pc = 0x403878; continue;
      case 0x403878:
        R.esi = (((R.m.u16(((R.ecx + 0x20e) | 0) >>> 0)) << 16 >> 16)) | 0; // 403878: movsx esi, word ptr [ecx + 0x20e]
        R.edx = (R.m.u32(((R.ecx + 0x208) | 0) >>> 0)) | 0; // 40387f: mov edx, dword ptr [ecx + 0x208]
        R.eax = ((R.esi >>> 0)) | 0; // 403885: mov eax, esi
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 403887: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 40388a: add eax, esi
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 40388c: lea eax, [eax + eax*2]
        R.ebx = (((R.edx + R.eax * 4) | 0)) | 0; // 40388f: lea ebx, [edx + eax*4]
        R.eax = (((R.m.u16(((R.edx + R.eax * 4 + 0x7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 403892: movsx eax, word ptr [edx + eax*4 + 0x7a]
        R.esi = (((R.eax + R.eax * 2) | 0)) | 0; // 403897: lea esi, [eax + eax*2]
        R.esi = (R.shl((R.esi >>> 0), 0x6, 32)) | 0; // 40389a: shl esi, 6
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 40389d: sub esi, eax
        R.esi = (R.shl((R.esi >>> 0), 0x4, 32)) | 0; // 40389f: shl esi, 4
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 4038a2: add esi, eax
        R.eax = (R.m.u32(((R.ecx + 0x204) | 0) >>> 0)) | 0; // 4038a4: mov eax, dword ptr [ecx + 0x204]
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 4038aa: add esi, eax
        R.edi = (((R.m.u16(((R.esi + 0x20e) | 0) >>> 0)) << 16 >> 16)) | 0; // 4038ac: movsx edi, word ptr [esi + 0x20e]
        R.eax = ((R.edi >>> 0)) | 0; // 4038b3: mov eax, edi
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 4038b5: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 4038b8: add eax, edi
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 4038ba: lea eax, [eax + eax*2]
        R.edx = (R.m.u32(((R.edx + R.eax * 4 + 0x18) | 0) >>> 0)) | 0; // 4038bd: mov edx, dword ptr [edx + eax*4 + 0x18]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4038c1: mov eax, dword ptr [esi]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 4038c3: cmp edx, eax
        if (!R.cL) { pc = 0x4038e2; continue; } // 4038c5: jge 0x4038e2
        pc = 0x4038c7; continue;
      case 0x4038c7:
        R.eax = (R.m.u32(((R.ebx + 0x18) | 0) >>> 0)) | 0; // 4038c7: mov eax, dword ptr [ebx + 0x18]
        R.ecx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 4038ca: mov ecx, dword ptr [esp + 0x210]
        R.eax = (R.add((R.eax >>> 0), 0x3, 32)) | 0; // 4038d1: add eax, 3
        R.edi = (R.pop()) | 0; // 4038d4: pop edi
        R.esi = (R.pop()) | 0; // 4038d5: pop esi
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 4038d6: mov dword ptr [ecx], eax
        R.ebx = (R.pop()) | 0; // 4038d8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4038d9: add esp, 0x200
        return R.ret(2); // 4038df: ret 8
      case 0x4038e2:
        R.edx = (R.m.u32(((R.ebx + 0x10) | 0) >>> 0)) | 0; // 4038e2: mov edx, dword ptr [ebx + 0x10]
        R.eax = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 4038e5: mov eax, dword ptr [ecx + 8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4038e8: sub edx, eax
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 4038ea: mov eax, dword ptr [ecx]
        R.edi = (R.pop()) | 0; // 4038ec: pop edi
        R.esi = (R.pop()) | 0; // 4038ed: pop esi
        R.ecx = (((R.edx + R.eax + -0x3) | 0)) | 0; // 4038ee: lea ecx, [edx + eax - 3]
        R.edx = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 4038f2: mov edx, dword ptr [esp + 0x208]
        R.ebx = (R.pop()) | 0; // 4038f9: pop ebx
        R.m.w32(((R.edx) | 0) >>> 0, (R.ecx >>> 0)); // 4038fa: mov dword ptr [edx], ecx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4038fc: add esp, 0x200
        return R.ret(2); // 403902: ret 8
      case 0x403905:
        R.ebx = (R.m.u32(((R.ecx + 0x18) | 0) >>> 0)) | 0; // 403905: mov ebx, dword ptr [ecx + 0x18]
        R.logic(((R.ebx >>> 8) & 0xff) & 0x1, 8); // 403908: test bh, 1
        if (R.zf) { pc = 0x4039a5; continue; } // 40390b: je 0x4039a5
        pc = 0x403911; continue;
      case 0x403911:
        R.edi = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 403911: mov edi, dword ptr [eax + 0x1c]
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 403914: mov edx, dword ptr [ecx + 4]
        R.esi = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 403917: mov esi, dword ptr [ecx + 0xc]
        R.ebx = ((R.edi >>> 0)) | 0; // 40391a: mov ebx, edi
        R.ebx = (R.sub((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 40391c: sub ebx, edx
        R.ebx = (((R.ebx + R.esi + 0x3) | 0)) | 0; // 40391e: lea ebx, [ebx + esi + 3]
        R.sub((R.ebx >>> 0), 0x258, 32); // 403922: cmp ebx, 0x258
        if (!R.cL) { pc = 0x403938; continue; } // 403928: jge 0x403938
        pc = 0x40392a; continue;
      case 0x40392a:
        R.eax = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 40392a: mov eax, dword ptr [esp + 0x214]
        R.edi = (R.add((R.edi >>> 0), 0x3, 32)) | 0; // 403931: add edi, 3
        R.m.w32(((R.eax) | 0) >>> 0, (R.edi >>> 0)); // 403934: mov dword ptr [eax], edi
        pc = 0x40394a; continue; // 403936: jmp 0x40394a
      case 0x403938:
        R.eax = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 403938: mov eax, dword ptr [eax + 0x14]
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 40393b: sub eax, esi
        R.edx = (((R.eax + R.edx + -0x3) | 0)) | 0; // 40393d: lea edx, [eax + edx - 3]
        R.eax = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 403941: mov eax, dword ptr [esp + 0x214]
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 403948: mov dword ptr [eax], edx
        pc = 0x40394a; continue;
      case 0x40394a:
        R.edx = (((R.m.u16(((R.ecx + 0x20e) | 0) >>> 0)) << 16 >> 16)) | 0; // 40394a: movsx edx, word ptr [ecx + 0x20e]
        R.eax = ((R.edx >>> 0)) | 0; // 403951: mov eax, edx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 403953: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 403956: add eax, edx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 403958: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((R.ecx + 0x208) | 0) >>> 0)) | 0; // 40395b: mov eax, dword ptr [ecx + 0x208]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 403961: lea eax, [eax + edx*4]
        R.edx = (R.m.u32(((R.eax + 0x10) | 0) >>> 0)) | 0; // 403964: mov edx, dword ptr [eax + 0x10]
        R.sub((R.edx >>> 0), 0x190, 32); // 403967: cmp edx, 0x190
        if (!R.cLE) { pc = 0x403984; continue; } // 40396d: jg 0x403984
        pc = 0x40396f; continue;
      case 0x40396f:
        R.ecx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 40396f: mov ecx, dword ptr [esp + 0x210]
        R.edi = (R.pop()) | 0; // 403976: pop edi
        R.esi = (R.pop()) | 0; // 403977: pop esi
        R.ebx = (R.pop()) | 0; // 403978: pop ebx
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edx >>> 0)); // 403979: mov dword ptr [ecx], edx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 40397b: add esp, 0x200
        return R.ret(2); // 403981: ret 8
      case 0x403984:
        R.edx = (R.m.u32(((R.eax + 0x18) | 0) >>> 0)) | 0; // 403984: mov edx, dword ptr [eax + 0x18]
        R.esi = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 403987: mov esi, dword ptr [ecx + 8]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 40398a: mov eax, dword ptr [ecx]
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 40398c: sub edx, esi
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 40398e: add edx, eax
        R.eax = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 403990: mov eax, dword ptr [esp + 0x210]
        R.edi = (R.pop()) | 0; // 403997: pop edi
        R.esi = (R.pop()) | 0; // 403998: pop esi
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 403999: mov dword ptr [eax], edx
        R.ebx = (R.pop()) | 0; // 40399b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 40399c: add esp, 0x200
        return R.ret(2); // 4039a2: ret 8
      case 0x4039a5:
        R.esi = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 4039a5: mov esi, dword ptr [ecx + 0xc]
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 4039a8: mov edx, dword ptr [ecx + 4]
        R.edi = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 4039ab: mov edi, dword ptr [eax + 0x14]
        R.push((R.ebp >>> 0)); // 4039ae: push ebp
        R.ebp = ((R.esi >>> 0)) | 0; // 4039af: mov ebp, esi
        R.ebp = (R.sub((R.ebp >>> 0), (R.edx >>> 0), 32)) | 0; // 4039b1: sub ebp, edx
        R.ebp = (R.add((R.ebp >>> 0), (R.edi >>> 0), 32)) | 0; // 4039b3: add ebp, edi
        R.sub((R.ebp >>> 0), 0x258, 32); // 4039b5: cmp ebp, 0x258
        R.ebp = (R.pop()) | 0; // 4039bb: pop ebp
        if (R.cL) { pc = 0x4039c6; continue; } // 4039bc: jl 0x4039c6
        pc = 0x4039be; continue;
      case 0x4039be:
        R.logic((R.ebx >>> 0) & 0x800000, 32); // 4039be: test ebx, 0x800000
        if (R.zf) { pc = 0x4039d9; continue; } // 4039c4: je 0x4039d9
        pc = 0x4039c6; continue;
      case 0x4039c6:
        R.logic((R.ebx >>> 0) & 0x400000, 32); // 4039c6: test ebx, 0x400000
        if (!R.zf) { pc = 0x4039d9; continue; } // 4039cc: jne 0x4039d9
        pc = 0x4039ce; continue;
      case 0x4039ce:
        R.edx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 4039ce: mov edx, dword ptr [esp + 0x214]
        R.m.w32(((R.edx) | 0) >>> 0, (R.edi >>> 0)); // 4039d5: mov dword ptr [edx], edi
        pc = 0x4039f3; continue; // 4039d7: jmp 0x4039f3
      case 0x4039d9:
        R.eax = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 4039d9: mov eax, dword ptr [eax + 0x1c]
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 4039dc: sub eax, esi
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 4039de: add eax, edx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4039e0: xor edx, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4039e2: test eax, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 4039e4: setle dl
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 4039e7: dec edx
        R.eax = (R.logic((R.eax >>> 0) & (R.edx >>> 0), 32)) | 0; // 4039e8: and eax, edx
        R.edx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 4039ea: mov edx, dword ptr [esp + 0x214]
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 4039f1: mov dword ptr [edx], eax
        pc = 0x4039f3; continue;
      case 0x4039f3:
        R.edx = (((R.m.u16(((R.ecx + 0x20e) | 0) >>> 0)) << 16 >> 16)) | 0; // 4039f3: movsx edx, word ptr [ecx + 0x20e]
        R.eax = ((R.edx >>> 0)) | 0; // 4039fa: mov eax, edx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 4039fc: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 4039ff: add eax, edx
        R.edx = (R.m.u32(((R.ecx + 0x208) | 0) >>> 0)) | 0; // 403a01: mov edx, dword ptr [ecx + 0x208]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 403a07: lea eax, [eax + eax*2]
        R.edx = (((R.edx + R.eax * 4) | 0)) | 0; // 403a0a: lea edx, [edx + eax*4]
        R.eax = (R.m.u32(((R.edx + 0x10) | 0) >>> 0)) | 0; // 403a0d: mov eax, dword ptr [edx + 0x10]
        R.sub((R.eax >>> 0), 0x190, 32); // 403a10: cmp eax, 0x190
        if (R.cLE) { pc = 0x403a20; continue; } // 403a15: jle 0x403a20
        pc = 0x403a17; continue;
      case 0x403a17:
        R.logic(R.m.u32(((R.ecx + 0x18) | 0) >>> 0) & 0x200000, 32); // 403a17: test dword ptr [ecx + 0x18], 0x200000
        if (R.zf) { pc = 0x403a44; continue; } // 403a1e: je 0x403a44
        pc = 0x403a20; continue;
      case 0x403a20:
        R.logic(R.m.u32(((R.ecx + 0x18) | 0) >>> 0) & 0x100000, 32); // 403a20: test dword ptr [ecx + 0x18], 0x100000
        if (!R.zf) { pc = 0x403a44; continue; } // 403a27: jne 0x403a44
        pc = 0x403a29; continue;
      case 0x403a29:
        R.eax = (R.m.u32(((R.edx + 0x18) | 0) >>> 0)) | 0; // 403a29: mov eax, dword ptr [edx + 0x18]
        R.ecx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 403a2c: mov ecx, dword ptr [esp + 0x210]
        R.eax = (R.add((R.eax >>> 0), 0x3, 32)) | 0; // 403a33: add eax, 3
        R.edi = (R.pop()) | 0; // 403a36: pop edi
        R.esi = (R.pop()) | 0; // 403a37: pop esi
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 403a38: mov dword ptr [ecx], eax
        R.ebx = (R.pop()) | 0; // 403a3a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 403a3b: add esp, 0x200
        return R.ret(2); // 403a41: ret 8
      case 0x403a44:
        R.edx = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 403a44: mov edx, dword ptr [ecx + 8]
        R.edi = (R.pop()) | 0; // 403a47: pop edi
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 403a48: sub eax, edx
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 403a4a: mov edx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 403a4c: mov ecx, dword ptr [esp + 0x20c]
        R.esi = (R.pop()) | 0; // 403a53: pop esi
        R.eax = (((R.eax + R.edx + -0x3) | 0)) | 0; // 403a54: lea eax, [eax + edx - 3]
        R.ebx = (R.pop()) | 0; // 403a58: pop ebx
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 403a59: mov dword ptr [ecx], eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 403a5b: add esp, 0x200
        return R.ret(2); // 403a61: ret 8
      default: throw new Error(`f_403760: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
