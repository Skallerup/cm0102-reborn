// 0x93de70 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 93e5b0=1, 942200=6, 942330=0, 943d30=0, 943d70=3, 944180=2, 944350=1, 9443a0=2, 9446e0=4, 944840=8, 9448b0=0, 947998=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_93de70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x93de70;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x93de70:
        R.push((R.ebp >>> 0)); // 93de70: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 93de71: mov ebp, esp
        R.esp = (R.sub((R.esp >>> 0), 0x44, 32)) | 0; // 93de73: sub esp, 0x44
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 93de76: mov eax, dword ptr [ebp + 8]
        R.push((R.ebx >>> 0)); // 93de79: push ebx
        R.push((R.esi >>> 0)); // 93de7a: push esi
        R.push((R.edi >>> 0)); // 93de7b: push edi
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 93de7c: mov ecx, dword ptr [eax + 4]
        R.push(0x0); // 93de7f: push 0
        R.ecx = (R.add((R.ecx >>> 0), 0x10, 32)) | 0; // 93de81: add ecx, 0x10
        R.push((R.ecx >>> 0)); // 93de84: push ecx
        R.call(0x947998, { n: 2, thisEcx: false, calleeClean: false }); // 93de85: call 0x947998
        R.edx = (R.m.u32(((R.ebp + 0x20) | 0) >>> 0)) | 0; // 93de8a: mov edx, dword ptr [ebp + 0x20]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93de8d: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 93de90: test eax, eax
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 93de92: mov dword ptr [edx], eax
        if (!R.zf) { pc = 0x93e58e; continue; } // 93de94: jne 0x93e58e
        pc = 0x93de9a; continue;
      case 0x93de9a:
        R.edi = (R.m.u32(((R.ebp + 0x18) | 0) >>> 0)) | 0; // 93de9a: mov edi, dword ptr [ebp + 0x18]
        R.esi = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 93de9d: mov esi, dword ptr [ebp + 8]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 93dea0: test edi, edi
        if (!R.zf) { pc = 0x93deb5; continue; } // 93dea2: jne 0x93deb5
        pc = 0x93dea4; continue;
      case 0x93dea4:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 93dea4: mov eax, dword ptr [esi + 4]
        R.push(0x2711); // 93dea7: push 0x2711
        R.push((R.eax >>> 0)); // 93deac: push eax
        R.call(0x944180, { n: 2, thisEcx: false, calleeClean: false }); // 93dead: call 0x944180
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93deb2: add esp, 8
        pc = 0x93deb5; continue;
      case 0x93deb5:
        R.ebx = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 93deb5: mov ebx, dword ptr [ebp + 0x10]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 93deb8: test ebx, ebx
        if (R.cLE) { pc = 0x93dec3; continue; } // 93deba: jle 0x93dec3
        pc = 0x93debc; continue;
      case 0x93debc:
        R.eax = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 93debc: mov eax, dword ptr [ebp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 93debf: test eax, eax
        if (!R.cLE) { pc = 0x93ded4; continue; } // 93dec1: jg 0x93ded4
        pc = 0x93dec3; continue;
      case 0x93dec3:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 93dec3: mov ecx, dword ptr [esi + 4]
        R.push(0x2712); // 93dec6: push 0x2712
        R.push((R.ecx >>> 0)); // 93decb: push ecx
        R.call(0x944180, { n: 2, thisEcx: false, calleeClean: false }); // 93decc: call 0x944180
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93ded1: add esp, 8
        pc = 0x93ded4; continue;
      case 0x93ded4:
        R.edx = (R.m.u32(((R.esi + 0x139) | 0) >>> 0)) | 0; // 93ded4: mov edx, dword ptr [esi + 0x139]
        R.push((R.edx >>> 0)); // 93deda: push edx
        R.call(0x943d30, { n: 0, thisEcx: false, calleeClean: false }); // 93dedb: call 0x943d30
        R.m.w32(((R.ebp + -0x10) | 0) >>> 0, (R.eax >>> 0)); // 93dee0: mov dword ptr [ebp - 0x10], eax
        R.m.w16(((R.esi + 0x137) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93dee3: mov word ptr [esi + 0x137], ax
        R.eax = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 93deea: mov eax, dword ptr [edi + 8]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 93deed: mov ecx, dword ptr [edi]
        R.push((R.eax >>> 0)); // 93deef: push eax
        R.push((R.ecx >>> 0)); // 93def0: push ecx
        R.call(0x9448b0, { n: 0, thisEcx: false, calleeClean: false }); // 93def1: call 0x9448b0
        R.edx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 93def6: mov edx, dword ptr [edi + 0xc]
        R.m.w32(((R.ebp + -0x8) | 0) >>> 0, (R.eax >>> 0)); // 93def9: mov dword ptr [ebp - 8], eax
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 93defc: mov eax, dword ptr [edi + 4]
        R.push((R.edx >>> 0)); // 93deff: push edx
        R.push((R.eax >>> 0)); // 93df00: push eax
        R.call(0x9448b0, { n: 0, thisEcx: false, calleeClean: false }); // 93df01: call 0x9448b0
        R.m.w32(((R.ebp + -0xc) | 0) >>> 0, (R.eax >>> 0)); // 93df06: mov dword ptr [ebp - 0xc], eax
        R.eax = (0x38e38e39) | 0; // 93df09: mov eax, 0x38e38e39
        R.ebx = (R.shl((R.ebx >>> 0), 0x10, 32)) | 0; // 93df0e: shl ebx, 0x10
        { const p = BigInt(R.eax | 0) * BigInt((((R.ebx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 93df11: imul ebx
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 93df13: sar edx, 4
        R.ecx = ((R.edx >>> 0)) | 0; // 93df16: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 93df18: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 93df1b: add edx, ecx
        R.push((R.edx >>> 0)); // 93df1d: push edx
        R.edx = (R.m.u32(((R.ebp + -0x8) | 0) >>> 0)) | 0; // 93df1e: mov edx, dword ptr [ebp - 8]
        R.push((R.edx >>> 0)); // 93df21: push edx
        R.call(0x9446e0, { n: 0, thisEcx: false, calleeClean: false }); // 93df22: call 0x9446e0
        R.ebx = ((R.eax >>> 0)) | 0; // 93df27: mov ebx, eax
        R.eax = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 93df29: mov eax, dword ptr [ebp + 0x14]
        R.eax = (R.shl((R.eax >>> 0), 0x10, 32)) | 0; // 93df2c: shl eax, 0x10
        R.ecx = ((R.eax >>> 0)) | 0; // 93df2f: mov ecx, eax
        R.eax = (0x38e38e39) | 0; // 93df31: mov eax, 0x38e38e39
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 93df36: imul ecx
        R.ecx = (R.m.u32(((R.ebp + -0xc) | 0) >>> 0)) | 0; // 93df38: mov ecx, dword ptr [ebp - 0xc]
        R.m.w32(((R.ebp + -0x14) | 0) >>> 0, (R.ebx >>> 0)); // 93df3b: mov dword ptr [ebp - 0x14], ebx
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 93df3e: sar edx, 4
        R.eax = ((R.edx >>> 0)) | 0; // 93df41: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 93df43: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 93df46: add edx, eax
        R.push((R.edx >>> 0)); // 93df48: push edx
        R.push((R.ecx >>> 0)); // 93df49: push ecx
        R.call(0x9446e0, { n: 0, thisEcx: false, calleeClean: false }); // 93df4a: call 0x9446e0
        R.m.w32(((R.esi + 0xee) | 0) >>> 0, (R.ebx >>> 0)); // 93df4f: mov dword ptr [esi + 0xee], ebx
        R.ebx = (R.m.u32(((R.ebp + -0x10) | 0) >>> 0)) | 0; // 93df55: mov ebx, dword ptr [ebp - 0x10]
        R.ebx = (R.logic((R.ebx >>> 0) & 0xffff, 32)) | 0; // 93df58: and ebx, 0xffff
        R.m.w32(((R.esi + 0xf2) | 0) >>> 0, (R.eax >>> 0)); // 93df5e: mov dword ptr [esi + 0xf2], eax
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 93df64: mov edx, dword ptr [esi + 0xee]
        R.m.w32(((R.ebp + -0x10) | 0) >>> 0, (R.ebx >>> 0)); // 93df6a: mov dword ptr [ebp - 0x10], ebx
        R.ebx = (R.shl((R.ebx >>> 0), 0x10, 32)) | 0; // 93df6d: shl ebx, 0x10
        R.push((R.ebx >>> 0)); // 93df70: push ebx
        R.push((R.edx >>> 0)); // 93df71: push edx
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, (R.eax >>> 0)); // 93df72: mov dword ptr [ebp - 4], eax
        R.call(0x944840, { n: 0, thisEcx: false, calleeClean: false }); // 93df75: call 0x944840
        R.m.w32(((R.esi + 0xf6) | 0) >>> 0, (R.eax >>> 0)); // 93df7a: mov dword ptr [esi + 0xf6], eax
        R.eax = (R.m.u32(((R.esi + 0xf2) | 0) >>> 0)) | 0; // 93df80: mov eax, dword ptr [esi + 0xf2]
        R.push((R.ebx >>> 0)); // 93df86: push ebx
        R.push((R.eax >>> 0)); // 93df87: push eax
        R.call(0x944840, { n: 13, thisEcx: false, calleeClean: false }); // 93df88: call 0x944840
        R.ecx = (R.m.u32(((R.ebp + -0x14) | 0) >>> 0)) | 0; // 93df8d: mov ecx, dword ptr [ebp - 0x14]
        R.edx = (R.m.u32(((R.ebp + -0x4) | 0) >>> 0)) | 0; // 93df90: mov edx, dword ptr [ebp - 4]
        R.m.w32(((R.esi + 0xfa) | 0) >>> 0, (R.eax >>> 0)); // 93df93: mov dword ptr [esi + 0xfa], eax
        R.esp = (R.add((R.esp >>> 0), 0x34, 32)) | 0; // 93df99: add esp, 0x34
        R.ebx = (((R.ecx + 0x8000) | 0)) | 0; // 93df9c: lea ebx, [ecx + 0x8000]
        R.eax = (((R.edx + 0x8000) | 0)) | 0; // 93dfa2: lea eax, [edx + 0x8000]
        R.ebx = (R.sar((R.ebx >>> 0), 0x10, 32)) | 0; // 93dfa8: sar ebx, 0x10
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 93dfab: xor edx, edx
        R.eax = (R.sar((R.eax >>> 0), 0x10, 32)) | 0; // 93dfad: sar eax, 0x10
        R.sub((R.ebx >>> 0), (R.edx >>> 0), 32); // 93dfb0: cmp ebx, edx
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, (R.eax >>> 0)); // 93dfb2: mov dword ptr [ebp - 4], eax
        if (R.cLE) { pc = 0x93e003; continue; } // 93dfb5: jle 0x93e003
        pc = 0x93dfb7; continue;
      case 0x93dfb7:
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 93dfb7: cmp eax, edx
        if (R.cLE) { pc = 0x93e003; continue; } // 93dfb9: jle 0x93e003
        pc = 0x93dfbb; continue;
      case 0x93dfbb:
        R.eax = (R.m.u32(((R.ebp + -0x8) | 0) >>> 0)) | 0; // 93dfbb: mov eax, dword ptr [ebp - 8]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 93dfbe: mov ecx, dword ptr [edi]
        R.push((R.eax >>> 0)); // 93dfc0: push eax
        R.push((R.ecx >>> 0)); // 93dfc1: push ecx
        R.call(0x944840, { n: 0, thisEcx: false, calleeClean: false }); // 93dfc2: call 0x944840
        R.edx = (R.m.u32(((R.ebp + -0x8) | 0) >>> 0)) | 0; // 93dfc7: mov edx, dword ptr [ebp - 8]
        R.m.w32(((R.edi) | 0) >>> 0, (R.eax >>> 0)); // 93dfca: mov dword ptr [edi], eax
        R.eax = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 93dfcc: mov eax, dword ptr [edi + 8]
        R.push((R.edx >>> 0)); // 93dfcf: push edx
        R.push((R.eax >>> 0)); // 93dfd0: push eax
        R.call(0x944840, { n: 0, thisEcx: false, calleeClean: false }); // 93dfd1: call 0x944840
        R.ecx = (R.m.u32(((R.ebp + -0xc) | 0) >>> 0)) | 0; // 93dfd6: mov ecx, dword ptr [ebp - 0xc]
        R.edx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 93dfd9: mov edx, dword ptr [edi + 0xc]
        R.push((R.ecx >>> 0)); // 93dfdc: push ecx
        R.push((R.edx >>> 0)); // 93dfdd: push edx
        R.m.w32(((R.edi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 93dfde: mov dword ptr [edi + 8], eax
        R.call(0x944840, { n: 0, thisEcx: false, calleeClean: false }); // 93dfe1: call 0x944840
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 93dfe6: mov ecx, dword ptr [edi + 4]
        R.m.w32(((R.edi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 93dfe9: mov dword ptr [edi + 0xc], eax
        R.eax = (R.m.u32(((R.ebp + -0xc) | 0) >>> 0)) | 0; // 93dfec: mov eax, dword ptr [ebp - 0xc]
        R.push((R.eax >>> 0)); // 93dfef: push eax
        R.push((R.ecx >>> 0)); // 93dff0: push ecx
        R.call(0x944840, { n: 8, thisEcx: false, calleeClean: false }); // 93dff1: call 0x944840
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 93dff6: add esp, 0x20
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 93dff9: mov dword ptr [edi + 4], eax
        R.eax = (R.m.u32(((R.ebp + -0x4) | 0) >>> 0)) | 0; // 93dffc: mov eax, dword ptr [ebp - 4]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 93dfff: xor edx, edx
        pc = 0x93e00e; continue; // 93e001: jmp 0x93e00e
      case 0x93e003:
        R.m.w32(((R.edi) | 0) >>> 0, (R.edx >>> 0)); // 93e003: mov dword ptr [edi], edx
        R.m.w32(((R.edi + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 93e005: mov dword ptr [edi + 8], edx
        R.m.w32(((R.edi + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 93e008: mov dword ptr [edi + 0xc], edx
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 93e00b: mov dword ptr [edi + 4], edx
        pc = 0x93e00e; continue;
      case 0x93e00e:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 93e00e: mov ecx, dword ptr [edi]
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 93e010: mov dword ptr [esi + 8], ecx
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 93e013: mov ecx, dword ptr [edi + 4]
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 93e016: mov dword ptr [esi + 0xc], ecx
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 93e019: mov ecx, dword ptr [edi + 8]
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 93e01c: mov dword ptr [esi + 0x10], ecx
        R.edi = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 93e01f: mov edi, dword ptr [edi + 0xc]
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 93e022: mov dword ptr [esi + 0x14], edi
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 93e025: mov ecx, dword ptr [esi + 8]
        R.sub((R.ecx >>> 0), 0x10000, 32); // 93e028: cmp ecx, 0x10000
        if (!R.zf) { pc = 0x93e049; continue; } // 93e02e: jne 0x93e049
        pc = 0x93e030; continue;
      case 0x93e030:
        R.sub(R.m.u32(((R.esi + 0xc) | 0) >>> 0), (R.edx >>> 0), 32); // 93e030: cmp dword ptr [esi + 0xc], edx
        if (!R.zf) { pc = 0x93e049; continue; } // 93e033: jne 0x93e049
        pc = 0x93e035; continue;
      case 0x93e035:
        R.sub(R.m.u32(((R.esi + 0x10) | 0) >>> 0), (R.edx >>> 0), 32); // 93e035: cmp dword ptr [esi + 0x10], edx
        if (!R.zf) { pc = 0x93e049; continue; } // 93e038: jne 0x93e049
        pc = 0x93e03a; continue;
      case 0x93e03a:
        R.sub((R.edi >>> 0), 0x10000, 32); // 93e03a: cmp edi, 0x10000
        if (!R.zf) { pc = 0x93e049; continue; } // 93e040: jne 0x93e049
        pc = 0x93e042; continue;
      case 0x93e042:
        R.ecx = (0x1) | 0; // 93e042: mov ecx, 1
        pc = 0x93e04b; continue; // 93e047: jmp 0x93e04b
      case 0x93e049:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 93e049: xor ecx, ecx
        pc = 0x93e04b; continue;
      case 0x93e04b:
        R.m.w32(((R.esi + 0xea) | 0) >>> 0, (R.eax >>> 0)); // 93e04b: mov dword ptr [esi + 0xea], eax
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 93e051: mov eax, dword ptr [ebp + 0xc]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 93e054: cmp eax, edx
        R.m.w32(((R.esi + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 93e056: mov dword ptr [esi + 0x1c], ecx
        R.m.w32(((R.esi + 0xe6) | 0) >>> 0, (R.ebx >>> 0)); // 93e059: mov dword ptr [esi + 0xe6], ebx
        if (R.zf) { pc = 0x93e06a; continue; } // 93e05f: je 0x93e06a
        pc = 0x93e061; continue;
      case 0x93e061:
        R.push((R.esi >>> 0)); // 93e061: push esi
        R.call(0x93e5b0, { n: 1, thisEcx: false, calleeClean: false }); // 93e062: call 0x93e5b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 93e067: add esp, 4
        pc = 0x93e06a; continue;
      case 0x93e06a:
        R.edi = (R.m.u32(((R.ebp + -0x10) | 0) >>> 0)) | 0; // 93e06a: mov edi, dword ptr [ebp - 0x10]
        R.edx = (((R.esi + 0xfe) | 0)) | 0; // 93e06d: lea edx, [esi + 0xfe]
        R.push((R.edx >>> 0)); // 93e073: push edx
        R.push((R.edi >>> 0)); // 93e074: push edi
        R.push((R.ebx >>> 0)); // 93e075: push ebx
        R.call(0x942200, { n: 0, thisEcx: false, calleeClean: false }); // 93e076: call 0x942200
        R.ecx = (R.m.u32(((R.ebp + -0x4) | 0) >>> 0)) | 0; // 93e07b: mov ecx, dword ptr [ebp - 4]
        R.eax = (((R.esi + 0x110) | 0)) | 0; // 93e07e: lea eax, [esi + 0x110]
        R.push((R.eax >>> 0)); // 93e084: push eax
        R.push((R.edi >>> 0)); // 93e085: push edi
        R.push((R.ecx >>> 0)); // 93e086: push ecx
        R.call(0x942200, { n: 6, thisEcx: false, calleeClean: false }); // 93e087: call 0x942200
        R.eax = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 93e08c: mov eax, dword ptr [esi + 0x18]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 93e08f: xor edi, edi
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 93e091: add esp, 0x18
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 93e094: cmp eax, edi
        if (!R.zf) { pc = 0x93e101; continue; } // 93e096: jne 0x93e101
        pc = 0x93e098; continue;
      case 0x93e098:
        R.edx = (R.m.u32(((R.esi + 0x139) | 0) >>> 0)) | 0; // 93e098: mov edx, dword ptr [esi + 0x139]
        R.push((R.edx >>> 0)); // 93e09e: push edx
        R.call(0x942330, { n: 0, thisEcx: false, calleeClean: false }); // 93e09f: call 0x942330
        R.m.w32(((R.ebp + -0xc) | 0) >>> 0, (R.eax >>> 0)); // 93e0a4: mov dword ptr [ebp - 0xc], eax
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 93e0a7: mov eax, dword ptr [esi + 4]
        R.push(0x18); // 93e0aa: push 0x18
        R.push((R.eax >>> 0)); // 93e0ac: push eax
        R.m.w32(((R.ebp + -0x14) | 0) >>> 0, (R.eax >>> 0)); // 93e0ad: mov dword ptr [ebp - 0x14], eax
        R.call(0x9443a0, { n: 3, thisEcx: false, calleeClean: false }); // 93e0b0: call 0x9443a0
        R.edx = (R.m.u32(((R.ebp + -0xc) | 0) >>> 0)) | 0; // 93e0b5: mov edx, dword ptr [ebp - 0xc]
        R.ecx = (R.m.u32(((R.ebp + -0x14) | 0) >>> 0)) | 0; // 93e0b8: mov ecx, dword ptr [ebp - 0x14]
        R.edi = ((R.eax >>> 0)) | 0; // 93e0bb: mov edi, eax
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 93e0bd: or eax, 0xffffffff
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 93e0c0: add esp, 0xc
        R.m.w32(((R.edi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 93e0c3: mov dword ptr [edi + 8], eax
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 93e0c6: mov dword ptr [edi + 4], eax
        R.eax = (0x800) | 0; // 93e0c9: mov eax, 0x800
        R.m.w32(((R.edi) | 0) >>> 0, (R.ecx >>> 0)); // 93e0ce: mov dword ptr [edi], ecx
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 93e0d0: cmp edx, eax
        if (R.cLE) { pc = 0x93e0d7; continue; } // 93e0d2: jle 0x93e0d7
        pc = 0x93e0d4; continue;
      case 0x93e0d4:
        R.m.w32(((R.ebp + -0xc) | 0) >>> 0, (R.eax >>> 0)); // 93e0d4: mov dword ptr [ebp - 0xc], eax
        pc = 0x93e0d7; continue;
      case 0x93e0d7:
        R.eax = (R.m.u32(((R.ebp + -0xc) | 0) >>> 0)) | 0; // 93e0d7: mov eax, dword ptr [ebp - 0xc]
        R.eax = (R.add((R.eax >>> 0), 0x7, 32)) | 0; // 93e0da: add eax, 7
        R.eax = (R.sar((R.eax >>> 0), 0x3, 32)) | 0; // 93e0dd: sar eax, 3
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 93e0e0: shl eax, 1
        R.push((R.eax >>> 0)); // 93e0e2: push eax
        R.push((R.ecx >>> 0)); // 93e0e3: push ecx
        R.m.w32(((R.edi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 93e0e4: mov dword ptr [edi + 0xc], eax
        R.call(0x9443a0, { n: 2, thisEcx: false, calleeClean: false }); // 93e0e7: call 0x9443a0
        R.ecx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 93e0ec: mov ecx, dword ptr [edi + 0xc]
        R.m.w32(((R.edi + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 93e0ef: mov dword ptr [edi + 0x10], eax
        R.ecx = (R.sar((R.ecx >>> 0), 0x1, 32)) | 0; // 93e0f2: sar ecx, 1
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 93e0f4: add ecx, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93e0f6: add esp, 8
        R.m.w32(((R.edi + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 93e0f9: mov dword ptr [edi + 0x14], ecx
        R.m.w32(((R.esi + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 93e0fc: mov dword ptr [esi + 0x18], edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 93e0ff: xor edi, edi
        pc = 0x93e101; continue;
      case 0x93e101:
        R.eax = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 93e101: mov eax, dword ptr [esi + 0x18]
        R.sub(R.m.u32(((R.eax + 0x4) | 0) >>> 0), (R.ebx >>> 0), 32); // 93e104: cmp dword ptr [eax + 4], ebx
        if (!R.zf) { pc = 0x93e10e; continue; } // 93e107: jne 0x93e10e
        pc = 0x93e109; continue;
      case 0x93e109:
        R.sub(R.m.u32(((R.eax + 0x8) | 0) >>> 0), (R.ebx >>> 0), 32); // 93e109: cmp dword ptr [eax + 8], ebx
        if (R.zf) { pc = 0x93e132; continue; } // 93e10c: je 0x93e132
        pc = 0x93e10e; continue;
      case 0x93e10e:
        R.ecx = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 93e10e: mov ecx, dword ptr [eax + 0xc]
        R.edx = (R.m.u32(((R.eax + 0x10) | 0) >>> 0)) | 0; // 93e111: mov edx, dword ptr [eax + 0x10]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 93e114: cmp ecx, edi
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.ebx >>> 0)); // 93e116: mov dword ptr [eax + 4], ebx
        R.m.w32(((R.eax + 0x8) | 0) >>> 0, (R.ebx >>> 0)); // 93e119: mov dword ptr [eax + 8], ebx
        if (R.cLE) { pc = 0x93e132; continue; } // 93e11c: jle 0x93e132
        pc = 0x93e11e; continue;
      case 0x93e11e:
        R.edi = ((R.edx >>> 0)) | 0; // 93e11e: mov edi, edx
        R.edx = ((R.ecx >>> 0)) | 0; // 93e120: mov edx, ecx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 93e122: xor eax, eax
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 93e124: shr ecx, 2
        R.str('rep stosd'); // 93e127: rep stosd dword ptr es:[edi], eax
        R.ecx = ((R.edx >>> 0)) | 0; // 93e129: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 93e12b: and ecx, 3
        R.str('rep stosb'); // 93e12e: rep stosb byte ptr es:[edi], al
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 93e130: xor edi, edi
        pc = 0x93e132; continue;
      case 0x93e132:
        R.eax = (R.m.u32(((R.ebp + -0x4) | 0) >>> 0)) | 0; // 93e132: mov eax, dword ptr [ebp - 4]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 93e135: cmp eax, ebx
        if (!R.cL) { pc = 0x93e13b; continue; } // 93e137: jge 0x93e13b
        pc = 0x93e139; continue;
      case 0x93e139:
        R.ebx = ((R.eax >>> 0)) | 0; // 93e139: mov ebx, eax
        pc = 0x93e13b; continue;
      case 0x93e13b:
        R.eax = (R.m.u32(((R.ebp + -0x10) | 0) >>> 0)) | 0; // 93e13b: mov eax, dword ptr [ebp - 0x10]
        R.m.w32(((R.esi + 0x28) | 0) >>> 0, (R.edi >>> 0)); // 93e13e: mov dword ptr [esi + 0x28], edi
        R.m.w32(((R.esi + 0x64) | 0) >>> 0, (R.edi >>> 0)); // 93e141: mov dword ptr [esi + 0x64], edi
        R.m.w32(((R.esi + 0x133) | 0) >>> 0, (R.edi >>> 0)); // 93e144: mov dword ptr [esi + 0x133], edi
        R.ecx = (((R.eax + R.eax) | 0)) | 0; // 93e14a: lea ecx, [eax + eax]
        R.eax = ((R.ebx >>> 0)) | 0; // 93e14d: mov eax, ebx
        R.eax = (R.shl((R.eax >>> 0), 0x6, 32)) | 0; // 93e14f: shl eax, 6
        R.edx = R.eax < 0 ? -1 : 0; // 93e152: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 93e153: idiv ecx
        R.ecx = (R.m.u32(((R.esi + 0x139) | 0) >>> 0)) | 0; // 93e155: mov ecx, dword ptr [esi + 0x139]
        R.edx = (((R.ebp + -0x44) | 0)) | 0; // 93e15b: lea edx, [ebp - 0x44]
        R.push((R.edx >>> 0)); // 93e15e: push edx
        R.m.w32(((R.esi + 0x122) | 0) >>> 0, (R.eax >>> 0)); // 93e15f: mov dword ptr [esi + 0x122], eax
        R.eax = (((R.ebp + -0x2c) | 0)) | 0; // 93e165: lea eax, [ebp - 0x2c]
        R.push((R.eax >>> 0)); // 93e168: push eax
        R.push((R.ecx >>> 0)); // 93e169: push ecx
        R.call(0x943d70, { n: 3, thisEcx: false, calleeClean: false }); // 93e16a: call 0x943d70
        R.eax = (R.m.u32(((R.ebp + -0x2c) | 0) >>> 0)) | 0; // 93e16f: mov eax, dword ptr [ebp - 0x2c]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 93e172: add esp, 0xc
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 93e175: cmp eax, edi
        if (R.zf) { pc = 0x93e3b7; continue; } // 93e177: je 0x93e3b7
        pc = 0x93e17d; continue;
      case 0x93e17d:
        R.edx = (((R.m.u16(((R.ebp + -0x28) | 0) >>> 0)) << 16 >> 16)) | 0; // 93e17d: movsx edx, word ptr [ebp - 0x28]
        R.ecx = (((R.m.u16(((R.ebp + -0x24) | 0) >>> 0)) << 16 >> 16)) | 0; // 93e181: movsx ecx, word ptr [ebp - 0x24]
        R.eax = (((R.m.u16(((R.ebp + -0x26) | 0) >>> 0)) << 16 >> 16)) | 0; // 93e185: movsx eax, word ptr [ebp - 0x26]
        R.ebx = (R.m.u32(((R.ebp + -0x20) | 0) >>> 0)) | 0; // 93e189: mov ebx, dword ptr [ebp - 0x20]
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, (R.edi >>> 0)); // 93e18c: mov dword ptr [esi + 0x2c], edi
        R.edx = (R.shl((R.edx >>> 0), 0x10, 32)) | 0; // 93e18f: shl edx, 0x10
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 93e192: mov dword ptr [esi + 0x30], edx
        R.edx = (R.m.u32(((R.ebp + -0x22) | 0) >>> 0)) | 0; // 93e195: mov edx, dword ptr [ebp - 0x22]
        R.ecx = (R.shl((R.ecx >>> 0), 0x10, 32)) | 0; // 93e198: shl ecx, 0x10
        R.eax = (R.shl((R.eax >>> 0), 0x10, 32)) | 0; // 93e19b: shl eax, 0x10
        R.m.w32(((R.esi + 0x40) | 0) >>> 0, (R.ecx >>> 0)); // 93e19e: mov dword ptr [esi + 0x40], ecx
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 93e1a1: mov ecx, dword ptr [esi + 0x1c]
        R.edx = (R.logic((R.edx >>> 0) & 0xffff, 32)) | 0; // 93e1a4: and edx, 0xffff
        R.m.w32(((R.esi + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 93e1aa: mov dword ptr [esi + 0x38], eax
        R.eax = (R.m.u32(((R.ebp + -0x1c) | 0) >>> 0)) | 0; // 93e1ad: mov eax, dword ptr [ebp - 0x1c]
        R.m.w32(((R.esi + 0x34) | 0) >>> 0, (R.edi >>> 0)); // 93e1b0: mov dword ptr [esi + 0x34], edi
        R.edx = (R.shl((R.edx >>> 0), 0x10, 32)) | 0; // 93e1b3: shl edx, 0x10
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 93e1b6: cmp ecx, edi
        R.m.w32(((R.esi + 0x3c) | 0) >>> 0, (R.edi >>> 0)); // 93e1b8: mov dword ptr [esi + 0x3c], edi
        R.m.w32(((R.esi + 0x44) | 0) >>> 0, (R.edx >>> 0)); // 93e1bb: mov dword ptr [esi + 0x44], edx
        R.m.w32(((R.esi + 0x48) | 0) >>> 0, (R.edi >>> 0)); // 93e1be: mov dword ptr [esi + 0x48], edi
        R.m.w32(((R.esi + 0x4c) | 0) >>> 0, (R.ebx >>> 0)); // 93e1c1: mov dword ptr [esi + 0x4c], ebx
        R.m.w32(((R.esi + 0x50) | 0) >>> 0, (R.eax >>> 0)); // 93e1c4: mov dword ptr [esi + 0x50], eax
        R.m.w32(((R.esi + 0x28) | 0) >>> 0, 0x1); // 93e1c7: mov dword ptr [esi + 0x28], 1
        if (!R.zf) { pc = 0x93e214; continue; } // 93e1ce: jne 0x93e214
        pc = 0x93e1d0; continue;
      case 0x93e1d0:
        R.m.w32(((R.ebp + -0x14) | 0) >>> 0, (R.eax >>> 0)); // 93e1d0: mov dword ptr [ebp - 0x14], eax
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 93e1d3: mov eax, dword ptr [esi + 8]
        R.push((R.ebx >>> 0)); // 93e1d6: push ebx
        R.push((R.eax >>> 0)); // 93e1d7: push eax
        R.call(0x9446e0, { n: 0, thisEcx: false, calleeClean: false }); // 93e1d8: call 0x9446e0
        R.ecx = (R.m.u32(((R.ebp + -0x1c) | 0) >>> 0)) | 0; // 93e1dd: mov ecx, dword ptr [ebp - 0x1c]
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 93e1e0: mov edx, dword ptr [esi + 0xc]
        R.push((R.ecx >>> 0)); // 93e1e3: push ecx
        R.push((R.edx >>> 0)); // 93e1e4: push edx
        R.edi = ((R.eax >>> 0)) | 0; // 93e1e5: mov edi, eax
        R.call(0x9446e0, { n: 0, thisEcx: false, calleeClean: false }); // 93e1e7: call 0x9446e0
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 93e1ec: mov ecx, dword ptr [esi + 0x14]
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 93e1ef: add edi, eax
        R.eax = (R.m.u32(((R.ebp + -0x14) | 0) >>> 0)) | 0; // 93e1f1: mov eax, dword ptr [ebp - 0x14]
        R.m.w32(((R.esi + 0x4c) | 0) >>> 0, (R.edi >>> 0)); // 93e1f4: mov dword ptr [esi + 0x4c], edi
        R.push((R.eax >>> 0)); // 93e1f7: push eax
        R.push((R.ecx >>> 0)); // 93e1f8: push ecx
        R.call(0x9446e0, { n: 0, thisEcx: false, calleeClean: false }); // 93e1f9: call 0x9446e0
        R.edx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 93e1fe: mov edx, dword ptr [esi + 0x10]
        R.push((R.ebx >>> 0)); // 93e201: push ebx
        R.push((R.edx >>> 0)); // 93e202: push edx
        R.edi = ((R.eax >>> 0)) | 0; // 93e203: mov edi, eax
        R.call(0x9446e0, { n: 8, thisEcx: false, calleeClean: false }); // 93e205: call 0x9446e0
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 93e20a: add edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 93e20c: add esp, 0x20
        R.m.w32(((R.esi + 0x50) | 0) >>> 0, (R.edi >>> 0)); // 93e20f: mov dword ptr [esi + 0x50], edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 93e212: xor edi, edi
        pc = 0x93e214; continue;
      case 0x93e214:
        R.eax = (((R.m.u16(((R.ebp + -0x28) | 0) >>> 0)) << 16 >> 16)) | 0; // 93e214: movsx eax, word ptr [ebp - 0x28]
        R.ecx = (R.m.u32(((R.esi + 0xfa) | 0) >>> 0)) | 0; // 93e218: mov ecx, dword ptr [esi + 0xfa]
        R.m.w32(((R.ebp + -0x10) | 0) >>> 0, (R.edi >>> 0)); // 93e21e: mov dword ptr [ebp - 0x10], edi
        R.eax = (R.shl((R.eax >>> 0), 0x10, 32)) | 0; // 93e221: shl eax, 0x10
        R.push((R.ecx >>> 0)); // 93e224: push ecx
        R.push((R.eax >>> 0)); // 93e225: push eax
        R.call(0x9446e0, { n: 2, thisEcx: false, calleeClean: false }); // 93e226: call 0x9446e0
        R.ebx = ((R.eax >>> 0)) | 0; // 93e22b: mov ebx, eax
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 93e22d: mov eax, dword ptr [esi + 0x1c]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93e230: add esp, 8
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 93e233: cmp eax, edi
        if (!R.zf) { pc = 0x93e253; continue; } // 93e235: jne 0x93e253
        pc = 0x93e237; continue;
      case 0x93e237:
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 93e237: mov edx, dword ptr [esi + 0xc]
        R.push((R.ebx >>> 0)); // 93e23a: push ebx
        R.push((R.edx >>> 0)); // 93e23b: push edx
        R.call(0x9446e0, { n: 0, thisEcx: false, calleeClean: false }); // 93e23c: call 0x9446e0
        R.m.w32(((R.ebp + -0x10) | 0) >>> 0, (R.eax >>> 0)); // 93e241: mov dword ptr [ebp - 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 93e244: mov eax, dword ptr [esi + 0x14]
        R.push((R.ebx >>> 0)); // 93e247: push ebx
        R.push((R.eax >>> 0)); // 93e248: push eax
        R.call(0x9446e0, { n: 4, thisEcx: false, calleeClean: false }); // 93e249: call 0x9446e0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 93e24e: add esp, 0x10
        R.ebx = ((R.eax >>> 0)) | 0; // 93e251: mov ebx, eax
        pc = 0x93e253; continue;
      case 0x93e253:
        R.eax = (((R.m.u16(((R.ebp + -0x26) | 0) >>> 0)) << 16 >> 16)) | 0; // 93e253: movsx eax, word ptr [ebp - 0x26]
        R.edx = (R.m.u32(((R.esi + 0xfa) | 0) >>> 0)) | 0; // 93e257: mov edx, dword ptr [esi + 0xfa]
        R.ecx = (R.m.u32(((R.ebp + -0x10) | 0) >>> 0)) | 0; // 93e25d: mov ecx, dword ptr [ebp - 0x10]
        R.eax = (R.shl((R.eax >>> 0), 0x10, 32)) | 0; // 93e260: shl eax, 0x10
        R.push((R.edx >>> 0)); // 93e263: push edx
        R.push((R.eax >>> 0)); // 93e264: push eax
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 93e265: mov dword ptr [esi + 0x2c], ecx
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, (R.ebx >>> 0)); // 93e268: mov dword ptr [esi + 0x30], ebx
        R.m.w32(((R.ebp + -0x10) | 0) >>> 0, (R.edi >>> 0)); // 93e26b: mov dword ptr [ebp - 0x10], edi
        R.call(0x9446e0, { n: 2, thisEcx: false, calleeClean: false }); // 93e26e: call 0x9446e0
        R.ebx = ((R.eax >>> 0)) | 0; // 93e273: mov ebx, eax
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 93e275: mov eax, dword ptr [esi + 0x1c]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93e278: add esp, 8
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 93e27b: cmp eax, edi
        if (!R.zf) { pc = 0x93e29b; continue; } // 93e27d: jne 0x93e29b
        pc = 0x93e27f; continue;
      case 0x93e27f:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 93e27f: mov eax, dword ptr [esi + 0xc]
        R.push((R.ebx >>> 0)); // 93e282: push ebx
        R.push((R.eax >>> 0)); // 93e283: push eax
        R.call(0x9446e0, { n: 0, thisEcx: false, calleeClean: false }); // 93e284: call 0x9446e0
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 93e289: mov ecx, dword ptr [esi + 0x14]
        R.push((R.ebx >>> 0)); // 93e28c: push ebx
        R.push((R.ecx >>> 0)); // 93e28d: push ecx
        R.m.w32(((R.ebp + -0x10) | 0) >>> 0, (R.eax >>> 0)); // 93e28e: mov dword ptr [ebp - 0x10], eax
        R.call(0x9446e0, { n: 4, thisEcx: false, calleeClean: false }); // 93e291: call 0x9446e0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 93e296: add esp, 0x10
        R.ebx = ((R.eax >>> 0)) | 0; // 93e299: mov ebx, eax
        pc = 0x93e29b; continue;
      case 0x93e29b:
        R.eax = (((R.m.u16(((R.ebp + -0x24) | 0) >>> 0)) << 16 >> 16)) | 0; // 93e29b: movsx eax, word ptr [ebp - 0x24]
        R.ecx = (R.m.u32(((R.esi + 0xfa) | 0) >>> 0)) | 0; // 93e29f: mov ecx, dword ptr [esi + 0xfa]
        R.edx = (R.m.u32(((R.ebp + -0x10) | 0) >>> 0)) | 0; // 93e2a5: mov edx, dword ptr [ebp - 0x10]
        R.eax = (R.shl((R.eax >>> 0), 0x10, 32)) | 0; // 93e2a8: shl eax, 0x10
        R.push((R.ecx >>> 0)); // 93e2ab: push ecx
        R.push((R.eax >>> 0)); // 93e2ac: push eax
        R.m.w32(((R.esi + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 93e2ad: mov dword ptr [esi + 0x34], edx
        R.m.w32(((R.esi + 0x38) | 0) >>> 0, (R.ebx >>> 0)); // 93e2b0: mov dword ptr [esi + 0x38], ebx
        R.m.w32(((R.ebp + -0x10) | 0) >>> 0, (R.edi >>> 0)); // 93e2b3: mov dword ptr [ebp - 0x10], edi
        R.call(0x9446e0, { n: 2, thisEcx: false, calleeClean: false }); // 93e2b6: call 0x9446e0
        R.ebx = ((R.eax >>> 0)) | 0; // 93e2bb: mov ebx, eax
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 93e2bd: mov eax, dword ptr [esi + 0x1c]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93e2c0: add esp, 8
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 93e2c3: cmp eax, edi
        if (!R.zf) { pc = 0x93e2e3; continue; } // 93e2c5: jne 0x93e2e3
        pc = 0x93e2c7; continue;
      case 0x93e2c7:
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 93e2c7: mov edx, dword ptr [esi + 0xc]
        R.push((R.ebx >>> 0)); // 93e2ca: push ebx
        R.push((R.edx >>> 0)); // 93e2cb: push edx
        R.call(0x9446e0, { n: 0, thisEcx: false, calleeClean: false }); // 93e2cc: call 0x9446e0
        R.m.w32(((R.ebp + -0x10) | 0) >>> 0, (R.eax >>> 0)); // 93e2d1: mov dword ptr [ebp - 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 93e2d4: mov eax, dword ptr [esi + 0x14]
        R.push((R.ebx >>> 0)); // 93e2d7: push ebx
        R.push((R.eax >>> 0)); // 93e2d8: push eax
        R.call(0x9446e0, { n: 4, thisEcx: false, calleeClean: false }); // 93e2d9: call 0x9446e0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 93e2de: add esp, 0x10
        R.ebx = ((R.eax >>> 0)) | 0; // 93e2e1: mov ebx, eax
        pc = 0x93e2e3; continue;
      case 0x93e2e3:
        R.eax = (((R.m.u16(((R.ebp + -0x22) | 0) >>> 0)) << 16 >> 16)) | 0; // 93e2e3: movsx eax, word ptr [ebp - 0x22]
        R.edx = (R.m.u32(((R.esi + 0xf6) | 0) >>> 0)) | 0; // 93e2e7: mov edx, dword ptr [esi + 0xf6]
        R.ecx = (R.m.u32(((R.ebp + -0x10) | 0) >>> 0)) | 0; // 93e2ed: mov ecx, dword ptr [ebp - 0x10]
        R.eax = (R.shl((R.eax >>> 0), 0x10, 32)) | 0; // 93e2f0: shl eax, 0x10
        R.push((R.edx >>> 0)); // 93e2f3: push edx
        R.push((R.eax >>> 0)); // 93e2f4: push eax
        R.m.w32(((R.esi + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 93e2f5: mov dword ptr [esi + 0x3c], ecx
        R.m.w32(((R.esi + 0x40) | 0) >>> 0, (R.ebx >>> 0)); // 93e2f8: mov dword ptr [esi + 0x40], ebx
        R.call(0x9446e0, { n: 2, thisEcx: false, calleeClean: false }); // 93e2fb: call 0x9446e0
        R.ebx = ((R.eax >>> 0)) | 0; // 93e300: mov ebx, eax
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 93e302: mov eax, dword ptr [esi + 0x1c]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93e305: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 93e308: test eax, eax
        if (!R.zf) { pc = 0x93e329; continue; } // 93e30a: jne 0x93e329
        pc = 0x93e30c; continue;
      case 0x93e30c:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 93e30c: mov eax, dword ptr [esi + 8]
        R.push((R.ebx >>> 0)); // 93e30f: push ebx
        R.push((R.eax >>> 0)); // 93e310: push eax
        R.edi = ((R.ebx >>> 0)) | 0; // 93e311: mov edi, ebx
        R.call(0x9446e0, { n: 0, thisEcx: false, calleeClean: false }); // 93e313: call 0x9446e0
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 93e318: mov ecx, dword ptr [esi + 0x10]
        R.push((R.edi >>> 0)); // 93e31b: push edi
        R.push((R.ecx >>> 0)); // 93e31c: push ecx
        R.ebx = ((R.eax >>> 0)) | 0; // 93e31d: mov ebx, eax
        R.call(0x9446e0, { n: 4, thisEcx: false, calleeClean: false }); // 93e31f: call 0x9446e0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 93e324: add esp, 0x10
        R.edi = ((R.eax >>> 0)) | 0; // 93e327: mov edi, eax
        pc = 0x93e329; continue;
      case 0x93e329:
        R.eax = (((R.m.u16(((R.ebp + -0x18) | 0) >>> 0)) << 16 >> 16)) | 0; // 93e329: movsx eax, word ptr [ebp - 0x18]
        R.edx = (R.m.u32(((R.esi + 0xfa) | 0) >>> 0)) | 0; // 93e32d: mov edx, dword ptr [esi + 0xfa]
        R.m.w32(((R.esi + 0x48) | 0) >>> 0, (R.edi >>> 0)); // 93e333: mov dword ptr [esi + 0x48], edi
        R.eax = (R.shl((R.eax >>> 0), 0x10, 32)) | 0; // 93e336: shl eax, 0x10
        R.push((R.edx >>> 0)); // 93e339: push edx
        R.push((R.eax >>> 0)); // 93e33a: push eax
        R.m.w32(((R.esi + 0x44) | 0) >>> 0, (R.ebx >>> 0)); // 93e33b: mov dword ptr [esi + 0x44], ebx
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 93e33e: xor edi, edi
        R.call(0x9446e0, { n: 2, thisEcx: false, calleeClean: false }); // 93e340: call 0x9446e0
        R.ebx = ((R.eax >>> 0)) | 0; // 93e345: mov ebx, eax
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 93e347: mov eax, dword ptr [esi + 0x1c]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93e34a: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 93e34d: test eax, eax
        if (!R.zf) { pc = 0x93e36c; continue; } // 93e34f: jne 0x93e36c
        pc = 0x93e351; continue;
      case 0x93e351:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 93e351: mov eax, dword ptr [esi + 0xc]
        R.push((R.ebx >>> 0)); // 93e354: push ebx
        R.push((R.eax >>> 0)); // 93e355: push eax
        R.call(0x9446e0, { n: 0, thisEcx: false, calleeClean: false }); // 93e356: call 0x9446e0
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 93e35b: mov ecx, dword ptr [esi + 0x14]
        R.push((R.ebx >>> 0)); // 93e35e: push ebx
        R.push((R.ecx >>> 0)); // 93e35f: push ecx
        R.edi = ((R.eax >>> 0)) | 0; // 93e360: mov edi, eax
        R.call(0x9446e0, { n: 4, thisEcx: false, calleeClean: false }); // 93e362: call 0x9446e0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 93e367: add esp, 0x10
        R.ebx = ((R.eax >>> 0)) | 0; // 93e36a: mov ebx, eax
        pc = 0x93e36c; continue;
      case 0x93e36c:
        R.eax = (((R.m.u16(((R.ebp + -0x16) | 0) >>> 0)) << 16 >> 16)) | 0; // 93e36c: movsx eax, word ptr [ebp - 0x16]
        R.edx = (R.m.u32(((R.esi + 0xfa) | 0) >>> 0)) | 0; // 93e370: mov edx, dword ptr [esi + 0xfa]
        R.m.w32(((R.esi + 0x54) | 0) >>> 0, (R.edi >>> 0)); // 93e376: mov dword ptr [esi + 0x54], edi
        R.eax = (R.shl((R.eax >>> 0), 0x10, 32)) | 0; // 93e379: shl eax, 0x10
        R.push((R.edx >>> 0)); // 93e37c: push edx
        R.push((R.eax >>> 0)); // 93e37d: push eax
        R.m.w32(((R.esi + 0x58) | 0) >>> 0, (R.ebx >>> 0)); // 93e37e: mov dword ptr [esi + 0x58], ebx
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 93e381: xor edi, edi
        R.call(0x9446e0, { n: 2, thisEcx: false, calleeClean: false }); // 93e383: call 0x9446e0
        R.ebx = ((R.eax >>> 0)) | 0; // 93e388: mov ebx, eax
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 93e38a: mov eax, dword ptr [esi + 0x1c]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93e38d: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 93e390: test eax, eax
        if (!R.zf) { pc = 0x93e3af; continue; } // 93e392: jne 0x93e3af
        pc = 0x93e394; continue;
      case 0x93e394:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 93e394: mov eax, dword ptr [esi + 0xc]
        R.push((R.ebx >>> 0)); // 93e397: push ebx
        R.push((R.eax >>> 0)); // 93e398: push eax
        R.call(0x9446e0, { n: 0, thisEcx: false, calleeClean: false }); // 93e399: call 0x9446e0
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 93e39e: mov ecx, dword ptr [esi + 0x14]
        R.push((R.ebx >>> 0)); // 93e3a1: push ebx
        R.push((R.ecx >>> 0)); // 93e3a2: push ecx
        R.edi = ((R.eax >>> 0)) | 0; // 93e3a3: mov edi, eax
        R.call(0x9446e0, { n: 4, thisEcx: false, calleeClean: false }); // 93e3a5: call 0x9446e0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 93e3aa: add esp, 0x10
        R.ebx = ((R.eax >>> 0)) | 0; // 93e3ad: mov ebx, eax
        pc = 0x93e3af; continue;
      case 0x93e3af:
        R.m.w32(((R.esi + 0x5c) | 0) >>> 0, (R.edi >>> 0)); // 93e3af: mov dword ptr [esi + 0x5c], edi
        R.m.w32(((R.esi + 0x60) | 0) >>> 0, (R.ebx >>> 0)); // 93e3b2: mov dword ptr [esi + 0x60], ebx
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 93e3b5: xor edi, edi
        pc = 0x93e3b7; continue;
      case 0x93e3b7:
        R.sub(R.m.u32(((R.ebp + -0x44) | 0) >>> 0), (R.edi >>> 0), 32); // 93e3b7: cmp dword ptr [ebp - 0x44], edi
        if (R.zf) { pc = 0x93e59d; continue; } // 93e3ba: je 0x93e59d
        pc = 0x93e3c0; continue;
      case 0x93e3c0:
        R.edx = (((R.m.u16(((R.ebp + -0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 93e3c0: movsx edx, word ptr [ebp - 0x40]
        R.ecx = (((R.m.u16(((R.ebp + -0x3c) | 0) >>> 0)) << 16 >> 16)) | 0; // 93e3c4: movsx ecx, word ptr [ebp - 0x3c]
        R.eax = (((R.m.u16(((R.ebp + -0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 93e3c8: movsx eax, word ptr [ebp - 0x3e]
        R.ebx = (R.m.u32(((R.ebp + -0x38) | 0) >>> 0)) | 0; // 93e3cc: mov ebx, dword ptr [ebp - 0x38]
        R.m.w32(((R.esi + 0x6c) | 0) >>> 0, (R.edi >>> 0)); // 93e3cf: mov dword ptr [esi + 0x6c], edi
        R.edx = (R.shl((R.edx >>> 0), 0x10, 32)) | 0; // 93e3d2: shl edx, 0x10
        R.m.w32(((R.esi + 0x68) | 0) >>> 0, (R.edx >>> 0)); // 93e3d5: mov dword ptr [esi + 0x68], edx
        R.edx = (R.m.u32(((R.ebp + -0x3a) | 0) >>> 0)) | 0; // 93e3d8: mov edx, dword ptr [ebp - 0x3a]
        R.ecx = (R.shl((R.ecx >>> 0), 0x10, 32)) | 0; // 93e3db: shl ecx, 0x10
        R.eax = (R.shl((R.eax >>> 0), 0x10, 32)) | 0; // 93e3de: shl eax, 0x10
        R.m.w32(((R.esi + 0x78) | 0) >>> 0, (R.ecx >>> 0)); // 93e3e1: mov dword ptr [esi + 0x78], ecx
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 93e3e4: mov ecx, dword ptr [esi + 0x1c]
        R.edx = (R.logic((R.edx >>> 0) & 0xffff, 32)) | 0; // 93e3e7: and edx, 0xffff
        R.m.w32(((R.esi + 0x70) | 0) >>> 0, (R.eax >>> 0)); // 93e3ed: mov dword ptr [esi + 0x70], eax
        R.eax = (R.m.u32(((R.ebp + -0x34) | 0) >>> 0)) | 0; // 93e3f0: mov eax, dword ptr [ebp - 0x34]
        R.m.w32(((R.esi + 0x74) | 0) >>> 0, (R.edi >>> 0)); // 93e3f3: mov dword ptr [esi + 0x74], edi
        R.edx = (R.shl((R.edx >>> 0), 0x10, 32)) | 0; // 93e3f6: shl edx, 0x10
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 93e3f9: cmp ecx, edi
        R.m.w32(((R.esi + 0x7c) | 0) >>> 0, (R.edi >>> 0)); // 93e3fb: mov dword ptr [esi + 0x7c], edi
        R.m.w32(((R.esi + 0x84) | 0) >>> 0, (R.edx >>> 0)); // 93e3fe: mov dword ptr [esi + 0x84], edx
        R.m.w32(((R.esi + 0x80) | 0) >>> 0, (R.edi >>> 0)); // 93e404: mov dword ptr [esi + 0x80], edi
        R.m.w32(((R.esi + 0x88) | 0) >>> 0, (R.ebx >>> 0)); // 93e40a: mov dword ptr [esi + 0x88], ebx
        R.m.w32(((R.esi + 0x8c) | 0) >>> 0, (R.eax >>> 0)); // 93e410: mov dword ptr [esi + 0x8c], eax
        R.m.w32(((R.esi + 0x64) | 0) >>> 0, 0x1); // 93e416: mov dword ptr [esi + 0x64], 1
        if (!R.zf) { pc = 0x93e469; continue; } // 93e41d: jne 0x93e469
        pc = 0x93e41f; continue;
      case 0x93e41f:
        R.m.w32(((R.ebp + -0x14) | 0) >>> 0, (R.eax >>> 0)); // 93e41f: mov dword ptr [ebp - 0x14], eax
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 93e422: mov eax, dword ptr [esi + 8]
        R.push((R.ebx >>> 0)); // 93e425: push ebx
        R.push((R.eax >>> 0)); // 93e426: push eax
        R.call(0x9446e0, { n: 0, thisEcx: false, calleeClean: false }); // 93e427: call 0x9446e0
        R.ecx = (R.m.u32(((R.ebp + -0x34) | 0) >>> 0)) | 0; // 93e42c: mov ecx, dword ptr [ebp - 0x34]
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 93e42f: mov edx, dword ptr [esi + 0xc]
        R.push((R.ecx >>> 0)); // 93e432: push ecx
        R.push((R.edx >>> 0)); // 93e433: push edx
        R.edi = ((R.eax >>> 0)) | 0; // 93e434: mov edi, eax
        R.call(0x9446e0, { n: 0, thisEcx: false, calleeClean: false }); // 93e436: call 0x9446e0
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 93e43b: mov ecx, dword ptr [esi + 0x14]
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 93e43e: add edi, eax
        R.eax = (R.m.u32(((R.ebp + -0x14) | 0) >>> 0)) | 0; // 93e440: mov eax, dword ptr [ebp - 0x14]
        R.m.w32(((R.esi + 0x88) | 0) >>> 0, (R.edi >>> 0)); // 93e443: mov dword ptr [esi + 0x88], edi
        R.push((R.eax >>> 0)); // 93e449: push eax
        R.push((R.ecx >>> 0)); // 93e44a: push ecx
        R.call(0x9446e0, { n: 0, thisEcx: false, calleeClean: false }); // 93e44b: call 0x9446e0
        R.edx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 93e450: mov edx, dword ptr [esi + 0x10]
        R.push((R.ebx >>> 0)); // 93e453: push ebx
        R.push((R.edx >>> 0)); // 93e454: push edx
        R.edi = ((R.eax >>> 0)) | 0; // 93e455: mov edi, eax
        R.call(0x9446e0, { n: 8, thisEcx: false, calleeClean: false }); // 93e457: call 0x9446e0
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 93e45c: add edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 93e45e: add esp, 0x20
        R.m.w32(((R.esi + 0x8c) | 0) >>> 0, (R.edi >>> 0)); // 93e461: mov dword ptr [esi + 0x8c], edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 93e467: xor edi, edi
        pc = 0x93e469; continue;
      case 0x93e469:
        R.eax = (((R.m.u16(((R.ebp + -0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 93e469: movsx eax, word ptr [ebp - 0x40]
        R.ecx = (R.m.u32(((R.esi + 0xf6) | 0) >>> 0)) | 0; // 93e46d: mov ecx, dword ptr [esi + 0xf6]
        R.m.w32(((R.ebp + -0x14) | 0) >>> 0, (R.edi >>> 0)); // 93e473: mov dword ptr [ebp - 0x14], edi
        R.eax = (R.shl((R.eax >>> 0), 0x10, 32)) | 0; // 93e476: shl eax, 0x10
        R.push((R.ecx >>> 0)); // 93e479: push ecx
        R.push((R.eax >>> 0)); // 93e47a: push eax
        R.call(0x9446e0, { n: 2, thisEcx: false, calleeClean: false }); // 93e47b: call 0x9446e0
        R.ebx = ((R.eax >>> 0)) | 0; // 93e480: mov ebx, eax
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 93e482: mov eax, dword ptr [esi + 0x1c]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93e485: add esp, 8
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 93e488: cmp eax, edi
        if (!R.zf) { pc = 0x93e4ad; continue; } // 93e48a: jne 0x93e4ad
        pc = 0x93e48c; continue;
      case 0x93e48c:
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 93e48c: mov edx, dword ptr [esi + 8]
        R.push((R.ebx >>> 0)); // 93e48f: push ebx
        R.push((R.edx >>> 0)); // 93e490: push edx
        R.m.w32(((R.ebp + -0x14) | 0) >>> 0, (R.ebx >>> 0)); // 93e491: mov dword ptr [ebp - 0x14], ebx
        R.call(0x9446e0, { n: 0, thisEcx: false, calleeClean: false }); // 93e494: call 0x9446e0
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 93e499: mov ecx, dword ptr [esi + 0x10]
        R.ebx = ((R.eax >>> 0)) | 0; // 93e49c: mov ebx, eax
        R.eax = (R.m.u32(((R.ebp + -0x14) | 0) >>> 0)) | 0; // 93e49e: mov eax, dword ptr [ebp - 0x14]
        R.push((R.eax >>> 0)); // 93e4a1: push eax
        R.push((R.ecx >>> 0)); // 93e4a2: push ecx
        R.call(0x9446e0, { n: 4, thisEcx: false, calleeClean: false }); // 93e4a3: call 0x9446e0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 93e4a8: add esp, 0x10
        pc = 0x93e4b0; continue; // 93e4ab: jmp 0x93e4b0
      case 0x93e4ad:
        R.eax = (R.m.u32(((R.ebp + -0x14) | 0) >>> 0)) | 0; // 93e4ad: mov eax, dword ptr [ebp - 0x14]
        pc = 0x93e4b0; continue;
      case 0x93e4b0:
        R.edx = (R.m.u32(((R.esi + 0xf6) | 0) >>> 0)) | 0; // 93e4b0: mov edx, dword ptr [esi + 0xf6]
        R.m.w32(((R.esi + 0x6c) | 0) >>> 0, (R.eax >>> 0)); // 93e4b6: mov dword ptr [esi + 0x6c], eax
        R.eax = (((R.m.u16(((R.ebp + -0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 93e4b9: movsx eax, word ptr [ebp - 0x3e]
        R.eax = (R.shl((R.eax >>> 0), 0x10, 32)) | 0; // 93e4bd: shl eax, 0x10
        R.push((R.edx >>> 0)); // 93e4c0: push edx
        R.push((R.eax >>> 0)); // 93e4c1: push eax
        R.m.w32(((R.esi + 0x68) | 0) >>> 0, (R.ebx >>> 0)); // 93e4c2: mov dword ptr [esi + 0x68], ebx
        R.call(0x9446e0, { n: 2, thisEcx: false, calleeClean: false }); // 93e4c5: call 0x9446e0
        R.ebx = ((R.eax >>> 0)) | 0; // 93e4ca: mov ebx, eax
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 93e4cc: mov eax, dword ptr [esi + 0x1c]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93e4cf: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 93e4d2: test eax, eax
        if (!R.zf) { pc = 0x93e4f3; continue; } // 93e4d4: jne 0x93e4f3
        pc = 0x93e4d6; continue;
      case 0x93e4d6:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 93e4d6: mov eax, dword ptr [esi + 8]
        R.push((R.ebx >>> 0)); // 93e4d9: push ebx
        R.push((R.eax >>> 0)); // 93e4da: push eax
        R.edi = ((R.ebx >>> 0)) | 0; // 93e4db: mov edi, ebx
        R.call(0x9446e0, { n: 0, thisEcx: false, calleeClean: false }); // 93e4dd: call 0x9446e0
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 93e4e2: mov ecx, dword ptr [esi + 0x10]
        R.push((R.edi >>> 0)); // 93e4e5: push edi
        R.push((R.ecx >>> 0)); // 93e4e6: push ecx
        R.ebx = ((R.eax >>> 0)) | 0; // 93e4e7: mov ebx, eax
        R.call(0x9446e0, { n: 4, thisEcx: false, calleeClean: false }); // 93e4e9: call 0x9446e0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 93e4ee: add esp, 0x10
        R.edi = ((R.eax >>> 0)) | 0; // 93e4f1: mov edi, eax
        pc = 0x93e4f3; continue;
      case 0x93e4f3:
        R.eax = (((R.m.u16(((R.ebp + -0x3c) | 0) >>> 0)) << 16 >> 16)) | 0; // 93e4f3: movsx eax, word ptr [ebp - 0x3c]
        R.edx = (R.m.u32(((R.esi + 0xf6) | 0) >>> 0)) | 0; // 93e4f7: mov edx, dword ptr [esi + 0xf6]
        R.m.w32(((R.esi + 0x74) | 0) >>> 0, (R.edi >>> 0)); // 93e4fd: mov dword ptr [esi + 0x74], edi
        R.eax = (R.shl((R.eax >>> 0), 0x10, 32)) | 0; // 93e500: shl eax, 0x10
        R.push((R.edx >>> 0)); // 93e503: push edx
        R.push((R.eax >>> 0)); // 93e504: push eax
        R.m.w32(((R.esi + 0x70) | 0) >>> 0, (R.ebx >>> 0)); // 93e505: mov dword ptr [esi + 0x70], ebx
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 93e508: xor edi, edi
        R.call(0x9446e0, { n: 2, thisEcx: false, calleeClean: false }); // 93e50a: call 0x9446e0
        R.ebx = ((R.eax >>> 0)) | 0; // 93e50f: mov ebx, eax
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 93e511: mov eax, dword ptr [esi + 0x1c]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93e514: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 93e517: test eax, eax
        if (!R.zf) { pc = 0x93e538; continue; } // 93e519: jne 0x93e538
        pc = 0x93e51b; continue;
      case 0x93e51b:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 93e51b: mov eax, dword ptr [esi + 8]
        R.push((R.ebx >>> 0)); // 93e51e: push ebx
        R.push((R.eax >>> 0)); // 93e51f: push eax
        R.edi = ((R.ebx >>> 0)) | 0; // 93e520: mov edi, ebx
        R.call(0x9446e0, { n: 0, thisEcx: false, calleeClean: false }); // 93e522: call 0x9446e0
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 93e527: mov ecx, dword ptr [esi + 0x10]
        R.push((R.edi >>> 0)); // 93e52a: push edi
        R.push((R.ecx >>> 0)); // 93e52b: push ecx
        R.ebx = ((R.eax >>> 0)) | 0; // 93e52c: mov ebx, eax
        R.call(0x9446e0, { n: 4, thisEcx: false, calleeClean: false }); // 93e52e: call 0x9446e0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 93e533: add esp, 0x10
        R.edi = ((R.eax >>> 0)) | 0; // 93e536: mov edi, eax
        pc = 0x93e538; continue;
      case 0x93e538:
        R.eax = (((R.m.u16(((R.ebp + -0x3a) | 0) >>> 0)) << 16 >> 16)) | 0; // 93e538: movsx eax, word ptr [ebp - 0x3a]
        R.edx = (R.m.u32(((R.esi + 0xfa) | 0) >>> 0)) | 0; // 93e53c: mov edx, dword ptr [esi + 0xfa]
        R.m.w32(((R.esi + 0x7c) | 0) >>> 0, (R.edi >>> 0)); // 93e542: mov dword ptr [esi + 0x7c], edi
        R.eax = (R.shl((R.eax >>> 0), 0x10, 32)) | 0; // 93e545: shl eax, 0x10
        R.push((R.edx >>> 0)); // 93e548: push edx
        R.push((R.eax >>> 0)); // 93e549: push eax
        R.m.w32(((R.esi + 0x78) | 0) >>> 0, (R.ebx >>> 0)); // 93e54a: mov dword ptr [esi + 0x78], ebx
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 93e54d: xor edi, edi
        R.call(0x9446e0, { n: 2, thisEcx: false, calleeClean: false }); // 93e54f: call 0x9446e0
        R.ebx = ((R.eax >>> 0)) | 0; // 93e554: mov ebx, eax
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 93e556: mov eax, dword ptr [esi + 0x1c]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93e559: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 93e55c: test eax, eax
        if (!R.zf) { pc = 0x93e57b; continue; } // 93e55e: jne 0x93e57b
        pc = 0x93e560; continue;
      case 0x93e560:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 93e560: mov eax, dword ptr [esi + 0xc]
        R.push((R.ebx >>> 0)); // 93e563: push ebx
        R.push((R.eax >>> 0)); // 93e564: push eax
        R.call(0x9446e0, { n: 0, thisEcx: false, calleeClean: false }); // 93e565: call 0x9446e0
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 93e56a: mov ecx, dword ptr [esi + 0x14]
        R.push((R.ebx >>> 0)); // 93e56d: push ebx
        R.push((R.ecx >>> 0)); // 93e56e: push ecx
        R.edi = ((R.eax >>> 0)) | 0; // 93e56f: mov edi, eax
        R.call(0x9446e0, { n: 4, thisEcx: false, calleeClean: false }); // 93e571: call 0x9446e0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 93e576: add esp, 0x10
        R.ebx = ((R.eax >>> 0)) | 0; // 93e579: mov ebx, eax
        pc = 0x93e57b; continue;
      case 0x93e57b:
        R.m.w32(((R.esi + 0x80) | 0) >>> 0, (R.edi >>> 0)); // 93e57b: mov dword ptr [esi + 0x80], edi
        R.m.w32(((R.esi + 0x84) | 0) >>> 0, (R.ebx >>> 0)); // 93e581: mov dword ptr [esi + 0x84], ebx
        R.edi = (R.pop()) | 0; // 93e587: pop edi
        R.esi = (R.pop()) | 0; // 93e588: pop esi
        R.ebx = (R.pop()) | 0; // 93e589: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 93e58a: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 93e58c: pop ebp
        return R.ret(0); // 93e58d: ret 
      case 0x93e58e:
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 93e58e: mov edx, dword ptr [ebp + 8]
        R.eax = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 93e591: mov eax, dword ptr [edx + 4]
        R.push((R.eax >>> 0)); // 93e594: push eax
        R.call(0x944350, { n: 1, thisEcx: false, calleeClean: false }); // 93e595: call 0x944350
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 93e59a: add esp, 4
        pc = 0x93e59d; continue;
      case 0x93e59d:
        R.edi = (R.pop()) | 0; // 93e59d: pop edi
        R.esi = (R.pop()) | 0; // 93e59e: pop esi
        R.ebx = (R.pop()) | 0; // 93e59f: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 93e5a0: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 93e5a2: pop ebp
        return R.ret(0); // 93e5a3: ret 
      default: throw new Error(`f_93de70: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
