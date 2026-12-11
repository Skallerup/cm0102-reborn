// 0x5c27a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b900=1, 5c2d40=2c, 5c3040=3tc, 5c4770=3tc, 5e8290=9, 68d040=0t, 90d130=0, 944c94=1, 944c9f=0, 944cff=5t, 944e46=5, 9452ca=2t, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5c27a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5c27a0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5c27a0:
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 5c27a0: sub esp, 0x208
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 5c27a6: mov eax, dword ptr [0xae235c]
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 5c27ab: mov dword ptr [esp + 4], ecx
        R.push((R.ebx >>> 0)); // 5c27af: push ebx
        R.push((R.ebp >>> 0)); // 5c27b0: push ebp
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 5c27b1: lea ecx, [eax + eax*4]
        R.push((R.edi >>> 0)); // 5c27b4: push edi
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5c27b5: xor ebx, ebx
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5c27b7: xor edi, edi
        R.edx = (((R.eax + R.ecx * 2) | 0)) | 0; // 5c27b9: lea edx, [eax + ecx*2]
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 5c27bc: shl edx, 1
        R.push((R.edx >>> 0)); // 5c27be: push edx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 5c27bf: call 0x944e46
        R.ebp = ((R.eax >>> 0)) | 0; // 5c27c4: mov ebp, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c27c6: add esp, 4
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 5c27c9: cmp ebp, ebx
        if (!R.zf) { pc = 0x5c2833; continue; } // 5c27cb: jne 0x5c2833
        pc = 0x5c27cd; continue;
      case 0x5c27cd:
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 5c27cd: lea eax, [esp + 0x14]
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 5c27d1: lea ecx, [esp + 0x114]
        R.push((R.eax >>> 0)); // 5c27d8: push eax
        R.push((R.ecx >>> 0)); // 5c27d9: push ecx
        R.push((R.ebx >>> 0)); // 5c27da: push ebx
        R.push((R.ebx >>> 0)); // 5c27db: push ebx
        R.push(0x9cd0a0); // 5c27dc: push 0x9cd0a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5c27e1: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5c27e6: add esp, 0x14
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 5c27e9: lea edx, [esp + 0x14]
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 5c27ed: lea eax, [esp + 0x114]
        R.push(0x18a); // 5c27f4: push 0x18a
        R.push((R.edx >>> 0)); // 5c27f9: push edx
        R.push((R.eax >>> 0)); // 5c27fa: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5c27fb: call 0x90d130
        R.push((R.eax >>> 0)); // 5c2800: push eax
        R.push(0x9870e8); // 5c2801: push 0x9870e8
        R.push(0xae24d0); // 5c2806: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5c280b: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5c2810: push ebx
        R.push(0xae24d0); // 5c2811: push 0xae24d0
        R.push(0x9870e0); // 5c2816: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5c281b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5c2820: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5c2823: mov dword ptr [0xb67a34], ebx
        R.edi = (R.pop()) | 0; // 5c2829: pop edi
        R.ebp = (R.pop()) | 0; // 5c282a: pop ebp
        R.ebx = (R.pop()) | 0; // 5c282b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 5c282c: add esp, 0x208
        return R.ret(0); // 5c2832: ret 
      case 0x5c2833:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 5c2833: mov eax, dword ptr [0xae235c]
        R.push((R.esi >>> 0)); // 5c2838: push esi
        R.esi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5c2839: mov esi, dword ptr [0xae23b4]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5c283f: cmp eax, ebx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 5c2841: mov dword ptr [esp + 0x10], ebx
        if (R.cLE) { pc = 0x5c28be; continue; } // 5c2845: jle 0x5c28be
        pc = 0x5c2847; continue;
      case 0x5c2847:
        R.push((R.esi >>> 0)); // 5c2847: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 5c2848: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c284d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c2850: test eax, eax
        if (!R.zf) { pc = 0x5c28a3; continue; } // 5c2852: jne 0x5c28a3
        pc = 0x5c2854; continue;
      case 0x5c2854:
        R.sub(R.m.u32(((R.esi + 0x53) | 0) >>> 0), (R.ebx >>> 0), 32); // 5c2854: cmp dword ptr [esi + 0x53], ebx
        if (R.zf) { pc = 0x5c28a3; continue; } // 5c2857: je 0x5c28a3
        pc = 0x5c2859; continue;
      case 0x5c2859:
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5c2859: movsx eax, di
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 5c285c: lea ecx, [eax + eax*4]
        R.edx = (((R.eax + R.ecx * 2) | 0)) | 0; // 5c285f: lea edx, [eax + ecx*2]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5c2862: mov eax, dword ptr [esi]
        R.ecx = (((R.ebp + R.edx * 2) | 0)) | 0; // 5c2864: lea ecx, [ebp + edx*2]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 5c2868: mov dword ptr [ecx], eax
        R.m.w8(((R.ecx + 0x4) | 0) >>> 0, 0x0); // 5c286a: mov byte ptr [ecx + 4], 0
        R.edx = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 5c286e: movsx edx, word ptr [esi + 0x80]
        R.eax = (0x10624dd3) | 0; // 5c2875: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5c287a: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 5c287c: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 5c287f: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5c2881: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c2884: add edx, eax
        R.m.w8(((R.ecx + 0x5) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5c2886: mov byte ptr [ecx + 5], dl
        R.edx = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 5c2889: mov edx, dword ptr [esi + 0x53]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5c288c: mov eax, dword ptr [edx]
        R.m.w32(((R.ecx + 0x6) | 0) >>> 0, (R.eax >>> 0)); // 5c288e: mov dword ptr [ecx + 6], eax
        R.m.w32(((R.ecx + 0xa) | 0) >>> 0, (R.ebx >>> 0)); // 5c2891: mov dword ptr [ecx + 0xa], ebx
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 5c2894: or eax, 0xffffffff
        R.m.w32(((R.ecx + 0x12) | 0) >>> 0, (R.ebx >>> 0)); // 5c2897: mov dword ptr [ecx + 0x12], ebx
        R.m.w16(((R.ecx + 0xe) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5c289a: mov word ptr [ecx + 0xe], ax
        R.m.w16(((R.ecx + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5c289e: mov word ptr [ecx + 0x10], ax
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 5c28a2: inc edi
        pc = 0x5c28a3; continue;
      case 0x5c28a3:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5c28a3: mov eax, dword ptr [esp + 0x10]
        R.esi = (R.add((R.esi >>> 0), 0x245, 32)) | 0; // 5c28a7: add esi, 0x245
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5c28ad: inc eax
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5c28ae: movsx ecx, ax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5c28b1: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 5c28b5: mov eax, dword ptr [0xae235c]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5c28ba: cmp ecx, eax
        if (R.cL) { pc = 0x5c2847; continue; } // 5c28bc: jl 0x5c2847
        pc = 0x5c28be; continue;
      case 0x5c28be:
        R.esi = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5c28be: movsx esi, di
        R.push(0x5c5270); // 5c28c1: push 0x5c5270
        R.push(0x16); // 5c28c6: push 0x16
        R.push((R.esi >>> 0)); // 5c28c8: push esi
        R.push((R.ebp >>> 0)); // 5c28c9: push ebp
        R.call(0x945333, { n: 0, thisEcx: false, calleeClean: false }); // 5c28ca: call 0x945333
        R.edx = (((R.esi * 4) | 0)) | 0; // 5c28cf: lea edx, [esi*4]
        R.push((R.edx >>> 0)); // 5c28d6: push edx
        R.call(0x944e46, { n: 5, thisEcx: false, calleeClean: false }); // 5c28d7: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5c28dc: add esp, 0x14
        R.ebx = ((R.eax >>> 0)) | 0; // 5c28df: mov ebx, eax
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 5c28e1: test di, di
        if (R.cLE) { pc = 0x5c28f7; continue; } // 5c28e4: jle 0x5c28f7
        pc = 0x5c28e6; continue;
      case 0x5c28e6:
        R.ecx = ((R.ebx >>> 0)) | 0; // 5c28e6: mov ecx, ebx
        R.eax = ((R.ebp >>> 0)) | 0; // 5c28e8: mov eax, ebp
        R.edx = ((R.esi >>> 0)) | 0; // 5c28ea: mov edx, esi
        pc = 0x5c28ec; continue;
      case 0x5c28ec:
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 5c28ec: mov dword ptr [ecx], eax
        R.eax = (R.add((R.eax >>> 0), 0x16, 32)) | 0; // 5c28ee: add eax, 0x16
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 5c28f1: add ecx, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5c28f4: dec edx
        if (!R.zf) { pc = 0x5c28ec; continue; } // 5c28f5: jne 0x5c28ec
        pc = 0x5c28f7; continue;
      case 0x5c28f7:
        R.push(0x5c5290); // 5c28f7: push 0x5c5290
        R.push(0x4); // 5c28fc: push 4
        R.push((R.esi >>> 0)); // 5c28fe: push esi
        R.push((R.ebx >>> 0)); // 5c28ff: push ebx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 5c2900: call 0x945333
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5c2905: mov ecx, dword ptr [esp + 0x24]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5c2909: add esp, 0x10
        R.push((R.esi >>> 0)); // 5c290c: push esi
        R.push((R.ebx >>> 0)); // 5c290d: push ebx
        R.call(0x5c2d40, { n: 2, thisEcx: false, calleeClean: true }); // 5c290e: call 0x5c2d40
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5c2913: mov ecx, dword ptr [esp + 0x14]
        R.push((R.esi >>> 0)); // 5c2917: push esi
        R.push((R.ebx >>> 0)); // 5c2918: push ebx
        R.push((R.ebp >>> 0)); // 5c2919: push ebp
        R.call(0x5c3040, { n: 3, thisEcx: true, calleeClean: true }); // 5c291a: call 0x5c3040
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5c291f: mov ecx, dword ptr [esp + 0x14]
        R.push((R.esi >>> 0)); // 5c2923: push esi
        R.push((R.ebx >>> 0)); // 5c2924: push ebx
        R.push((R.ebp >>> 0)); // 5c2925: push ebp
        R.call(0x5c4770, { n: 3, thisEcx: true, calleeClean: true }); // 5c2926: call 0x5c4770
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 5c292b: test di, di
        if (R.cLE) { pc = 0x5c2972; continue; } // 5c292e: jle 0x5c2972
        pc = 0x5c2930; continue;
      case 0x5c2930:
        R.edi = (((R.ebp + 0x12) | 0)) | 0; // 5c2930: lea edi, [ebp + 0x12]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 5c2933: mov dword ptr [esp + 0x10], esi
        pc = 0x5c2937; continue;
      case 0x5c2937:
        R.esi = (R.m.u32(((R.edi + -0x8) | 0) >>> 0)) | 0; // 5c2937: mov esi, dword ptr [edi - 8]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5c293a: test esi, esi
        if (R.zf) { pc = 0x5c294e; continue; } // 5c293c: je 0x5c294e
        pc = 0x5c293e; continue;
      case 0x5c293e:
        R.ecx = ((R.esi >>> 0)) | 0; // 5c293e: mov ecx, esi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5c2940: call 0x68d040
        R.push((R.esi >>> 0)); // 5c2945: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5c2946: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c294b: add esp, 4
        pc = 0x5c294e; continue;
      case 0x5c294e:
        R.esi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5c294e: mov esi, dword ptr [edi]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5c2950: test esi, esi
        if (R.zf) { pc = 0x5c2964; continue; } // 5c2952: je 0x5c2964
        pc = 0x5c2954; continue;
      case 0x5c2954:
        R.ecx = ((R.esi >>> 0)) | 0; // 5c2954: mov ecx, esi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5c2956: call 0x68d040
        R.push((R.esi >>> 0)); // 5c295b: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5c295c: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c2961: add esp, 4
        pc = 0x5c2964; continue;
      case 0x5c2964:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5c2964: mov eax, dword ptr [esp + 0x10]
        R.edi = (R.add((R.edi >>> 0), 0x16, 32)) | 0; // 5c2968: add edi, 0x16
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5c296b: dec eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5c296c: mov dword ptr [esp + 0x10], eax
        if (!R.zf) { pc = 0x5c2937; continue; } // 5c2970: jne 0x5c2937
        pc = 0x5c2972; continue;
      case 0x5c2972:
        R.push((R.ebp >>> 0)); // 5c2972: push ebp
        R.call(0x9452ca, { n: 0, thisEcx: true, calleeClean: false }); // 5c2973: call 0x9452ca
        R.push((R.ebx >>> 0)); // 5c2978: push ebx
        R.call(0x9452ca, { n: 2, thisEcx: true, calleeClean: false }); // 5c2979: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5c297e: add esp, 8
        R.esi = (R.pop()) | 0; // 5c2981: pop esi
        R.edi = (R.pop()) | 0; // 5c2982: pop edi
        R.ebp = (R.pop()) | 0; // 5c2983: pop ebp
        R.ebx = (R.pop()) | 0; // 5c2984: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 5c2985: add esp, 0x208
        return R.ret(0); // 5c298b: ret 
      default: throw new Error(`f_5c27a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
