// 0x717470 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54c8e0=2tc, 54cdb0=2tc, 6c38c0=1tc, 735780=1tc, 757da0=5tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';
import { ROT } from './x86';

const RO_717c4c_1u = [0x0, 0x1, 0x2, 0x3, 0x4, 0xe, 0xe, 0xe, 0xe, 0xe, 0xe, 0xe, 0xe, 0xe, 0xe, 0xe, 0xe, 0xe, 0x5, 0x6, 0x7, 0x8, 0x9, 0xa, 0xb, 0xc, 0xd, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x56, 0x8b, 0xf1, 0x8b, 0x8e, 0x9e, 0x1, 0x0, 0x0, 0x85, 0xc9, 0x74, 0x8, 0x56, 0xe8, 0x3d, 0xbc, 0xfa, 0xff, 0xeb, 0x2, 0x33, 0xc0, 0x25, 0x80, 0x8, 0x0, 0x0, 0x66, 0x85, 0xc0, 0x74, 0x22, 0x8b, 0x8e, 0x9e, 0x1, 0x0, 0x0, 0x85, 0xc9, 0x74, 0x8, 0x56, 0xe8, 0x4f, 0xbc, 0xfa, 0xff, 0xeb, 0x2, 0x33, 0xc0, 0x25, 0x80, 0x8, 0x0, 0x0, 0x66, 0x85, 0xc0, 0x74, 0x4, 0xb0, 0x1, 0x5e, 0xc3, 0x32, 0xc0, 0x5e, 0xc3, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x81, 0xec, 0x0, 0x2, 0x0, 0x0, 0x56, 0x57, 0x8b, 0xbc, 0x24, 0x10, 0x2, 0x0, 0x0, 0x85, 0xff, 0x75, 0x65, 0x8d, 0x44, 0x24, 0x8, 0x8d, 0x8c, 0x24, 0x8, 0x1, 0x0, 0x0, 0x50, 0x51, 0x57, 0x57, 0x68, 0xd4, 0x61, 0xa1, 0x0, 0xe8, 0x13, 0xd0, 0x22, 0x0, 0x83, 0xc4, 0x14, 0x8d, 0x54, 0x24, 0x8, 0x8d, 0x84, 0x24, 0x8, 0x1, 0x0, 0x0, 0x68, 0xce, 0x0, 0x0, 0x0, 0x52, 0x50, 0xe8, 0x2a, 0x54, 0x1f, 0x0, 0x50, 0x68, 0xe8, 0x70, 0x98, 0x0, 0x68, 0xd0, 0x24, 0xae, 0x0, 0xe8, 0x89, 0xcf, 0x22, 0x0, 0x57, 0x68, 0xd0, 0x24, 0xae, 0x0, 0x68, 0xe0, 0x70, 0x98, 0x0, 0xe8, 0x6a, 0x5, 0xed, 0xff, 0x83, 0xc4, 0x24, 0x89, 0x3d, 0x34, 0x7a, 0xb6, 0x0, 0x5f, 0x5e, 0x81, 0xc4, 0x0, 0x2, 0x0, 0x0, 0xc3, 0x8b, 0xb4, 0x24, 0xc, 0x2, 0x0, 0x0, 0x6a, 0x0, 0x6a, 0x0, 0x6a, 0x0, 0x68, 0x30, 0x89, 0x71, 0x0, 0x68, 0xb0];

export function f_717470(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x717470;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x717470:
        R.push(0xffffffff); // 717470: push -1
        R.push(0x95d490); // 717472: push 0x95d490
        R.eax = (0) | 0; // 717477: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 71747d: push eax
        /* fs */ // 71747e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x10, 32)) | 0; // 717485: sub esp, 0x10
        R.push((R.ebx >>> 0)); // 717488: push ebx
        R.push((R.esi >>> 0)); // 717489: push esi
        R.push((R.edi >>> 0)); // 71748a: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 71748b: mov esi, ecx
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 71748d: lea eax, [esp + 0xc]
        R.push(0x7); // 717491: push 7
        R.push((R.eax >>> 0)); // 717493: push eax
        R.ecx = (0xae2c90) | 0; // 717494: mov ecx, 0xae2c90
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 717499: call 0x54c8e0
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 71749e: lea ecx, [esp + 0x14]
        R.push(0x1e); // 7174a2: push 0x1e
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 7174a4: xor ebx, ebx
        R.push((R.ecx >>> 0)); // 7174a6: push ecx
        R.ecx = (0xae2c90) | 0; // 7174a7: mov ecx, 0xae2c90
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ebx >>> 0)); // 7174ac: mov dword ptr [esp + 0x2c], ebx
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 7174b0: call 0x54c8e0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7174b5: mov ax, word ptr [esp + 0x2c]
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, 0x1); // 7174ba: mov byte ptr [esp + 0x24], 1
        R.sub(((R.eax >>> 0) & 0xffff), 0x1f40, 16); // 7174bf: cmp ax, 0x1f40
        if (R.cL) { pc = 0x7175f7; continue; } // 7174c3: jl 0x7175f7
        pc = 0x7174c9; continue;
      case 0x7174c9:
        R.sub(((R.eax >>> 0) & 0xffff), 0x21e4, 16); // 7174c9: cmp ax, 0x21e4
        if (!R.cLE) { pc = 0x7175f7; continue; } // 7174cd: jg 0x7175f7
        pc = 0x7174d3; continue;
      case 0x7174d3:
        R.ecx = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 7174d3: movsx ecx, byte ptr [esi + 0x27]
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7174d7: movsx edx, ax
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 7174da: lea ecx, [ecx + ecx*4]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7174dd: mov eax, dword ptr [esi + 0x19e]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 7174e3: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 7174e6: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.edx + R.ecx * 8) | 0)) | 0; // 7174e9: lea ecx, [edx + ecx*8]
        R.sub(R.m.u32(((R.eax + R.ecx * 4 + -0x7ae2) | 0) >>> 0), (R.ebx >>> 0), 32); // 7174ec: cmp dword ptr [eax + ecx*4 - 0x7ae2], ebx
        if (!R.zf) { pc = 0x7175f7; continue; } // 7174f3: jne 0x7175f7
        pc = 0x7174f9; continue;
      case 0x7174f9:
        R.edi = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 7174f9: mov edi, dword ptr [esi + 0x69]
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 7174fc: cmp edi, ebx
        if (R.zf) { pc = 0x717512; continue; } // 7174fe: je 0x717512
        pc = 0x717500; continue;
      case 0x717500:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 717500: mov ecx, dword ptr [edi]
        R.push((R.ebp >>> 0)); // 717502: push ebp
        R.ebp = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 717503: mov ebp, dword ptr [0xae2364]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 717509: cmp ecx, ebp
        R.ebp = (R.pop()) | 0; // 71750b: pop ebp
        if (!R.cL) { pc = 0x7175f7; continue; } // 71750c: jge 0x7175f7
        pc = 0x717512; continue;
      case 0x717512:
        R.edx = (R.add((R.edx >>> 0), 0xffffde62, 32)) | 0; // 717512: add edx, 0xffffde62
        R.sub((R.edx >>> 0), 0x1a, 32); // 717518: cmp edx, 0x1a
        if (!R.cBE) { pc = 0x717bf7; continue; } // 71751b: ja 0x717bf7
        pc = 0x717521; continue;
      case 0x717521:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 717521: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_717c4c_1u, 0x717c4c, 1, ((R.edx + 0x717c4c) | 0))) & 0xff) << 0)) | 0; // 717523: mov cl, byte ptr [edx + 0x717c4c]
        pc = [0x717530, 0x7177d3, 0x717827, 0x717874, 0x7178ef, 0x71798b, 0x71760d, 0x71769d, 0x7179bf, 0x717a1d, 0x717a73, 0x717ab3, 0x717741, 0x717b40, 0x717bf7][R.ecx >>> 0]; continue; // 717529: jmp dword ptr [ecx*4 + 0x717c10]
      case 0x717530:
        R.sub(R.m.u8(((R.esi + 0xc) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 717530: cmp byte ptr [esi + 0xc], bl
        if (!R.zf) { pc = 0x7175f7; continue; } // 717533: jne 0x7175f7
        pc = 0x717539; continue;
      case 0x717539:
        R.sub(R.m.u8(((R.esi + 0x10) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 717539: cmp byte ptr [esi + 0x10], bl
        if (!R.zf) { pc = 0x7175f7; continue; } // 71753c: jne 0x7175f7
        pc = 0x717542; continue;
      case 0x717542:
        R.sub(R.m.u8(((R.esi + 0x17) | 0) >>> 0), 0x8, 8); // 717542: cmp byte ptr [esi + 0x17], 8
        if (!R.cLE) { pc = 0x7175f7; continue; } // 717546: jg 0x7175f7
        pc = 0x71754c; continue;
      case 0x71754c:
        R.sub(R.m.u8(((R.esi + 0x3) | 0) >>> 0), 0x2, 8); // 71754c: cmp byte ptr [esi + 3], 2
        if (!R.cBE) { pc = 0x7175f7; continue; } // 717550: ja 0x7175f7
        pc = 0x717556; continue;
      case 0x717556:
        R.ecx = (((R.m.u16(((R.eax + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 717556: movsx ecx, word ptr [eax + 0x8ed0]
        R.eax = (0x2e8ba2e9) | 0; // 71755d: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 717562: imul ecx
        R.ecx = (((R.m.u8(((R.esi + 0x1f) | 0) >>> 0)) << 24 >> 24)) | 0; // 717564: movsx ecx, byte ptr [esi + 0x1f]
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 717568: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 71756a: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 71756c: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 71756f: add edx, eax
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 717571: sub edx, ecx
        R.eax = ((R.edx >>> 0)) | 0; // 717573: mov eax, edx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 717575: shl eax, 5
        R.eax = (((R.eax + R.edx + 0xfa0) | 0)) | 0; // 717578: lea eax, [eax + edx + 0xfa0]
        R.sub((R.eax >>> 0), 0x1964, 32); // 71757f: cmp eax, 0x1964
        if (R.cLE) { pc = 0x71758b; continue; } // 717584: jle 0x71758b
        pc = 0x717586; continue;
      case 0x717586:
        R.eax = (0x1964) | 0; // 717586: mov eax, 0x1964
        pc = 0x71758b; continue;
      case 0x71758b:
        R.ecx = (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) << 16 >> 16)) | 0; // 71758b: movsx ecx, word ptr [esi + 0x35]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 71758f: cmp ecx, eax
        if (!R.cLE) { pc = 0x7175f7; continue; } // 717591: jg 0x7175f7
        pc = 0x717593; continue;
      case 0x717593:
        R.ecx = (R.m.u32(((R.esi + 0xf9) | 0) >>> 0)) | 0; // 717593: mov ecx, dword ptr [esi + 0xf9]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 717599: lea edx, [esp + 0xc]
        R.eax = ((R.eax & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 71759d: movsx ax, bl
        R.push((R.edx >>> 0)); // 7175a1: push edx
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 7175a2: mov edx, dword ptr [esi + 0x69]
        R.push((R.eax >>> 0)); // 7175a5: push eax
        R.push(0xffffffff); // 7175a6: push -1
        R.push((R.ecx >>> 0)); // 7175a8: push ecx
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 7175a9: mov ecx, dword ptr [0xb6b7c8]
        R.push((R.edx >>> 0)); // 7175af: push edx
        R.call(0x757da0, { n: 5, thisEcx: true, calleeClean: true }); // 7175b0: call 0x757da0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7175b5: test eax, eax
        if (!R.zf) { pc = 0x717bf7; continue; } // 7175b7: jne 0x717bf7
        pc = 0x7175bd; continue;
      case 0x7175bd:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7175bd: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), 0x1d, 8); // 7175bf: cmp bl, 0x1d
        if (R.cLE) { pc = 0x717593; continue; } // 7175c2: jle 0x717593
        pc = 0x7175c4; continue;
      case 0x7175c4:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1e) & 0xff) << 0)) | 0; // 7175c4: mov bl, 0x1e
        pc = 0x7175c6; continue;
      case 0x7175c6:
        R.edx = (R.m.u32(((R.esi + 0xf9) | 0) >>> 0)) | 0; // 7175c6: mov edx, dword ptr [esi + 0xf9]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 7175cc: lea eax, [esp + 0xc]
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 7175d0: movsx cx, bl
        R.push((R.eax >>> 0)); // 7175d4: push eax
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 7175d5: mov eax, dword ptr [esi + 0x69]
        R.push((R.ecx >>> 0)); // 7175d8: push ecx
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 7175d9: mov ecx, dword ptr [0xb6b7c8]
        R.push(0xffffffff); // 7175df: push -1
        R.push((R.edx >>> 0)); // 7175e1: push edx
        R.push((R.eax >>> 0)); // 7175e2: push eax
        R.call(0x757da0, { n: 5, thisEcx: true, calleeClean: true }); // 7175e3: call 0x757da0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7175e8: test eax, eax
        if (!R.zf) { pc = 0x717bf7; continue; } // 7175ea: jne 0x717bf7
        pc = 0x7175f0; continue;
      case 0x7175f0:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7175f0: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), 0x27, 8); // 7175f2: cmp bl, 0x27
        if (R.cLE) { pc = 0x7175c6; continue; } // 7175f5: jle 0x7175c6
        pc = 0x7175f7; continue;
      case 0x7175f7:
        R.edi = (R.pop()) | 0; // 7175f7: pop edi
        R.esi = (R.pop()) | 0; // 7175f8: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7175f9: xor eax, eax
        R.ebx = (R.pop()) | 0; // 7175fb: pop ebx
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7175fc: mov ecx, dword ptr [esp + 0x10]
        /* fs */ // 717600: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 717607: add esp, 0x1c
        return R.ret(1); // 71760a: ret 4
      case 0x71760d:
        R.sub(R.m.u8(((R.esi + 0xc) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 71760d: cmp byte ptr [esi + 0xc], bl
        if (!R.zf) { pc = 0x7175f7; continue; } // 717610: jne 0x7175f7
        pc = 0x717612; continue;
      case 0x717612:
        R.sub(R.m.u8(((R.esi + 0x10) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 717612: cmp byte ptr [esi + 0x10], bl
        if (!R.zf) { pc = 0x7175f7; continue; } // 717615: jne 0x7175f7
        pc = 0x717617; continue;
      case 0x717617:
        R.sub(R.m.u8(((R.esi + 0x17) | 0) >>> 0), 0x8, 8); // 717617: cmp byte ptr [esi + 0x17], 8
        if (!R.cLE) { pc = 0x7175f7; continue; } // 71761b: jg 0x7175f7
        pc = 0x71761d; continue;
      case 0x71761d:
        R.sub(R.m.u8(((R.esi + 0x3) | 0) >>> 0), 0x2, 8); // 71761d: cmp byte ptr [esi + 3], 2
        if (!R.cBE) { pc = 0x7175f7; continue; } // 717621: ja 0x7175f7
        pc = 0x717623; continue;
      case 0x717623:
        R.ecx = (((R.m.u16(((R.eax + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 717623: movsx ecx, word ptr [eax + 0x8ed0]
        R.eax = (0x2e8ba2e9) | 0; // 71762a: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 71762f: imul ecx
        R.eax = (((R.m.u8(((R.esi + 0x1f) | 0) >>> 0)) << 24 >> 24)) | 0; // 717631: movsx eax, byte ptr [esi + 0x1f]
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 717635: sar edx, 1
        R.ecx = ((R.edx >>> 0)) | 0; // 717637: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 717639: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 71763c: add edx, ecx
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 71763e: sub edx, eax
        R.ecx = ((R.edx >>> 0)) | 0; // 717640: mov ecx, edx
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 717642: shl ecx, 5
        R.eax = (((R.ecx + R.edx + 0xfa0) | 0)) | 0; // 717645: lea eax, [ecx + edx + 0xfa0]
        R.sub((R.eax >>> 0), 0x1964, 32); // 71764c: cmp eax, 0x1964
        if (R.cLE) { pc = 0x717658; continue; } // 717651: jle 0x717658
        pc = 0x717653; continue;
      case 0x717653:
        R.eax = (0x1964) | 0; // 717653: mov eax, 0x1964
        pc = 0x717658; continue;
      case 0x717658:
        R.edx = (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) << 16 >> 16)) | 0; // 717658: movsx edx, word ptr [esi + 0x35]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 71765c: cmp edx, eax
        if (!R.cLE) { pc = 0x7175f7; continue; } // 71765e: jg 0x7175f7
        pc = 0x717660; continue;
      case 0x717660:
        R.ecx = (R.m.u32(((R.esi + 0xf9) | 0) >>> 0)) | 0; // 717660: mov ecx, dword ptr [esi + 0xf9]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 717666: lea eax, [esp + 0xc]
        R.push((R.eax >>> 0)); // 71766a: push eax
        R.push(0x34); // 71766b: push 0x34
        R.push(0xffffffff); // 71766d: push -1
        R.push((R.ecx >>> 0)); // 71766f: push ecx
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 717670: mov ecx, dword ptr [0xb6b7c8]
        R.push((R.edi >>> 0)); // 717676: push edi
        R.call(0x757da0, { n: 5, thisEcx: true, calleeClean: true }); // 717677: call 0x757da0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 71767c: test eax, eax
        if (R.zf) { pc = 0x7175f7; continue; } // 71767e: je 0x7175f7
        pc = 0x717684; continue;
      case 0x717684:
        R.edi = (R.pop()) | 0; // 717684: pop edi
        R.esi = (R.pop()) | 0; // 717685: pop esi
        R.eax = (0x1) | 0; // 717686: mov eax, 1
        R.ebx = (R.pop()) | 0; // 71768b: pop ebx
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 71768c: mov ecx, dword ptr [esp + 0x10]
        /* fs */ // 717690: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 717697: add esp, 0x1c
        return R.ret(1); // 71769a: ret 4
      case 0x71769d:
        R.sub(R.m.u8(((R.esi + 0xc) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 71769d: cmp byte ptr [esi + 0xc], bl
        if (!R.zf) { pc = 0x7175f7; continue; } // 7176a0: jne 0x7175f7
        pc = 0x7176a6; continue;
      case 0x7176a6:
        R.sub(R.m.u8(((R.esi + 0x10) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 7176a6: cmp byte ptr [esi + 0x10], bl
        if (!R.zf) { pc = 0x7175f7; continue; } // 7176a9: jne 0x7175f7
        pc = 0x7176af; continue;
      case 0x7176af:
        R.sub(R.m.u8(((R.esi + 0x17) | 0) >>> 0), 0x8, 8); // 7176af: cmp byte ptr [esi + 0x17], 8
        if (!R.cLE) { pc = 0x7175f7; continue; } // 7176b3: jg 0x7175f7
        pc = 0x7176b9; continue;
      case 0x7176b9:
        R.sub(R.m.u8(((R.esi + 0x3) | 0) >>> 0), 0x2, 8); // 7176b9: cmp byte ptr [esi + 3], 2
        if (!R.cBE) { pc = 0x7175f7; continue; } // 7176bd: ja 0x7175f7
        pc = 0x7176c3; continue;
      case 0x7176c3:
        R.ecx = (((R.m.u16(((R.eax + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 7176c3: movsx ecx, word ptr [eax + 0x8ed0]
        R.eax = (0x2e8ba2e9) | 0; // 7176ca: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 7176cf: imul ecx
        R.ecx = (((R.m.u8(((R.esi + 0x1f) | 0) >>> 0)) << 24 >> 24)) | 0; // 7176d1: movsx ecx, byte ptr [esi + 0x1f]
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 7176d5: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 7176d7: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 7176d9: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7176dc: add edx, eax
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 7176de: sub edx, ecx
        R.eax = ((R.edx >>> 0)) | 0; // 7176e0: mov eax, edx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 7176e2: shl eax, 5
        R.eax = (((R.eax + R.edx + 0xfa0) | 0)) | 0; // 7176e5: lea eax, [eax + edx + 0xfa0]
        R.sub((R.eax >>> 0), 0x1964, 32); // 7176ec: cmp eax, 0x1964
        if (R.cLE) { pc = 0x7176f8; continue; } // 7176f1: jle 0x7176f8
        pc = 0x7176f3; continue;
      case 0x7176f3:
        R.eax = (0x1964) | 0; // 7176f3: mov eax, 0x1964
        pc = 0x7176f8; continue;
      case 0x7176f8:
        R.ecx = (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) << 16 >> 16)) | 0; // 7176f8: movsx ecx, word ptr [esi + 0x35]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 7176fc: cmp ecx, eax
        if (!R.cLE) { pc = 0x7175f7; continue; } // 7176fe: jg 0x7175f7
        pc = 0x717704; continue;
      case 0x717704:
        R.eax = (R.m.u32(((R.esi + 0xf9) | 0) >>> 0)) | 0; // 717704: mov eax, dword ptr [esi + 0xf9]
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 71770a: mov ecx, dword ptr [0xb6b7c8]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 717710: lea edx, [esp + 0x14]
        R.push((R.edx >>> 0)); // 717714: push edx
        R.push(0x33); // 717715: push 0x33
        R.push(0xffffffff); // 717717: push -1
        R.push((R.eax >>> 0)); // 717719: push eax
        R.push((R.edi >>> 0)); // 71771a: push edi
        R.call(0x757da0, { n: 5, thisEcx: true, calleeClean: true }); // 71771b: call 0x757da0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 717720: test eax, eax
        if (R.zf) { pc = 0x7175f7; continue; } // 717722: je 0x7175f7
        pc = 0x717728; continue;
      case 0x717728:
        R.edi = (R.pop()) | 0; // 717728: pop edi
        R.esi = (R.pop()) | 0; // 717729: pop esi
        R.eax = (0x1) | 0; // 71772a: mov eax, 1
        R.ebx = (R.pop()) | 0; // 71772f: pop ebx
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 717730: mov ecx, dword ptr [esp + 0x10]
        /* fs */ // 717734: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 71773b: add esp, 0x1c
        return R.ret(1); // 71773e: ret 4
      case 0x717741:
        R.sub(R.m.u8(((R.esi + 0x30) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 717741: cmp byte ptr [esi + 0x30], bl
        if (R.zf) { pc = 0x7175f7; continue; } // 717744: je 0x7175f7
        pc = 0x71774a; continue;
      case 0x71774a:
        R.sub(R.m.u8(((R.esi + 0xc) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 71774a: cmp byte ptr [esi + 0xc], bl
        if (!R.zf) { pc = 0x7175f7; continue; } // 71774d: jne 0x7175f7
        pc = 0x717753; continue;
      case 0x717753:
        R.sub(R.m.u8(((R.esi + 0x10) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 717753: cmp byte ptr [esi + 0x10], bl
        if (!R.zf) { pc = 0x7175f7; continue; } // 717756: jne 0x7175f7
        pc = 0x71775c; continue;
      case 0x71775c:
        R.sub(R.m.u8(((R.esi + 0x17) | 0) >>> 0), 0x8, 8); // 71775c: cmp byte ptr [esi + 0x17], 8
        if (!R.cLE) { pc = 0x7175f7; continue; } // 717760: jg 0x7175f7
        pc = 0x717766; continue;
      case 0x717766:
        R.sub(R.m.u8(((R.esi + 0x3) | 0) >>> 0), 0x2, 8); // 717766: cmp byte ptr [esi + 3], 2
        if (!R.cBE) { pc = 0x7175f7; continue; } // 71776a: ja 0x7175f7
        pc = 0x717770; continue;
      case 0x717770:
        R.ecx = (((R.m.u16(((R.eax + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 717770: movsx ecx, word ptr [eax + 0x8ed0]
        R.eax = (0x2e8ba2e9) | 0; // 717777: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 71777c: imul ecx
        R.eax = (((R.m.u8(((R.esi + 0x1f) | 0) >>> 0)) << 24 >> 24)) | 0; // 71777e: movsx eax, byte ptr [esi + 0x1f]
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 717782: sar edx, 1
        R.ecx = ((R.edx >>> 0)) | 0; // 717784: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 717786: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 717789: add edx, ecx
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 71778b: sub edx, eax
        R.sub((R.edx >>> 0), 0x37, 32); // 71778d: cmp edx, 0x37
        if (R.cL) { pc = 0x7175f7; continue; } // 717790: jl 0x7175f7
        pc = 0x717796; continue;
      case 0x717796:
        R.ecx = ((R.edx >>> 0)) | 0; // 717796: mov ecx, edx
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 717798: shl ecx, 5
        R.eax = (((R.ecx + R.edx + 0xfa0) | 0)) | 0; // 71779b: lea eax, [ecx + edx + 0xfa0]
        R.sub((R.eax >>> 0), 0x1964, 32); // 7177a2: cmp eax, 0x1964
        if (R.cLE) { pc = 0x7177ae; continue; } // 7177a7: jle 0x7177ae
        pc = 0x7177a9; continue;
      case 0x7177a9:
        R.eax = (0x1964) | 0; // 7177a9: mov eax, 0x1964
        pc = 0x7177ae; continue;
      case 0x7177ae:
        R.edx = (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) << 16 >> 16)) | 0; // 7177ae: movsx edx, word ptr [esi + 0x35]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 7177b2: cmp edx, eax
        if (!R.cLE) { pc = 0x7175f7; continue; } // 7177b4: jg 0x7175f7
        pc = 0x7177ba; continue;
      case 0x7177ba:
        R.edi = (R.pop()) | 0; // 7177ba: pop edi
        R.esi = (R.pop()) | 0; // 7177bb: pop esi
        R.eax = (0x1) | 0; // 7177bc: mov eax, 1
        R.ebx = (R.pop()) | 0; // 7177c1: pop ebx
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7177c2: mov ecx, dword ptr [esp + 0x10]
        /* fs */ // 7177c6: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 7177cd: add esp, 0x1c
        return R.ret(1); // 7177d0: ret 4
      case 0x7177d3:
        R.push(0x7d0); // 7177d3: push 0x7d0
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7177d8: call 0x90cfc0
        R.ecx = (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) << 16 >> 16)) | 0; // 7177dd: movsx ecx, word ptr [esi + 0x35]
        R.eax = (R.add((R.eax >>> 0), 0x1b58, 32)) | 0; // 7177e1: add eax, 0x1b58
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7177e6: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 7177e9: cmp ecx, eax
        if (R.cL) { pc = 0x7175f7; continue; } // 7177eb: jl 0x7175f7
        pc = 0x7177f1; continue;
      case 0x7177f1:
        R.ecx = (R.m.u32(((R.esi + 0xf9) | 0) >>> 0)) | 0; // 7177f1: mov ecx, dword ptr [esi + 0xf9]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 7177f7: lea edx, [esp + 0xc]
        R.eax = ((R.eax & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 7177fb: movsx ax, bl
        R.push((R.edx >>> 0)); // 7177ff: push edx
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 717800: mov edx, dword ptr [esi + 0x69]
        R.push((R.eax >>> 0)); // 717803: push eax
        R.push(0xffffffff); // 717804: push -1
        R.push((R.ecx >>> 0)); // 717806: push ecx
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 717807: mov ecx, dword ptr [0xb6b7c8]
        R.push((R.edx >>> 0)); // 71780d: push edx
        R.call(0x757da0, { n: 5, thisEcx: true, calleeClean: true }); // 71780e: call 0x757da0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 717813: test eax, eax
        if (!R.zf) { pc = 0x717bf7; continue; } // 717815: jne 0x717bf7
        pc = 0x71781b; continue;
      case 0x71781b:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 71781b: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), 0x1d, 8); // 71781d: cmp bl, 0x1d
        if (R.cLE) { pc = 0x7177f1; continue; } // 717820: jle 0x7177f1
        pc = 0x717822; continue;
      case 0x717822:
        pc = 0x7175f7; continue; // 717822: jmp 0x7175f7
      case 0x717827:
        R.eax = (R.m.u32(((R.edi + 0x42) | 0) >>> 0)) | 0; // 717827: mov eax, dword ptr [edi + 0x42]
        R.ecx = (R.m.u32(((R.edi + 0x3e) | 0) >>> 0)) | 0; // 71782a: mov ecx, dword ptr [edi + 0x3e]
        R.push((R.eax >>> 0)); // 71782d: push eax
        R.push((R.ecx >>> 0)); // 71782e: push ecx
        R.ecx = (0xae2c90) | 0; // 71782f: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 717834: call 0x54cdb0
        R.sub((R.eax >>> 0), 0x5a, 32); // 717839: cmp eax, 0x5a
        if (R.cL) { pc = 0x7175f7; continue; } // 71783c: jl 0x7175f7
        pc = 0x717842; continue;
      case 0x717842:
        R.push(0x7d0); // 717842: push 0x7d0
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 717847: call 0x90cfc0
        R.edx = (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) << 16 >> 16)) | 0; // 71784c: movsx edx, word ptr [esi + 0x35]
        R.eax = (R.add((R.eax >>> 0), 0x1b58, 32)) | 0; // 717850: add eax, 0x1b58
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 717855: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 717858: cmp edx, eax
        if (R.cLE) { pc = 0x7175f7; continue; } // 71785a: jle 0x7175f7
        pc = 0x717860; continue;
      case 0x717860:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 717860: mov eax, dword ptr [esi + 0x69]
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 717863: mov ecx, dword ptr [0xb6b7c8]
        R.push((R.eax >>> 0)); // 717869: push eax
        R.call(0x735780, { n: 1, thisEcx: true, calleeClean: true }); // 71786a: call 0x735780
        pc = 0x7179fc; continue; // 71786f: jmp 0x7179fc
      case 0x717874:
        R.sub((R.esi >>> 0), R.m.u32(((R.eax + 0xf5aa) | 0) >>> 0), 32); // 717874: cmp esi, dword ptr [eax + 0xf5aa]
        if (!R.zf) { pc = 0x7175f7; continue; } // 71787a: jne 0x7175f7
        pc = 0x717880; continue;
      case 0x717880:
        R.sub(R.m.u32(((R.eax + 0xf5a6) | 0) >>> 0), (R.ebx >>> 0), 32); // 717880: cmp dword ptr [eax + 0xf5a6], ebx
        if (R.zf) { pc = 0x7175f7; continue; } // 717886: je 0x7175f7
        pc = 0x71788c; continue;
      case 0x71788c:
        R.sub(R.m.u8(((R.esi + 0xa) | 0) >>> 0), 0x4, 8); // 71788c: cmp byte ptr [esi + 0xa], 4
        if (R.cBE) { pc = 0x7175f7; continue; } // 717890: jbe 0x7175f7
        pc = 0x717896; continue;
      case 0x717896:
        R.sub(R.m.u16(((R.esi + 0x39) | 0) >>> 0), 0xfa, 16); // 717896: cmp word ptr [esi + 0x39], 0xfa
        if (R.cLE) { pc = 0x7175f7; continue; } // 71789c: jle 0x7175f7
        pc = 0x7178a2; continue;
      case 0x7178a2:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.eax + 0x8ed0) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7178a2: mov di, word ptr [eax + 0x8ed0]
        R.push(0x6); // 7178a9: push 6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7178ab: call 0x90cfc0
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7178b0: movsx ecx, di
        R.ebx = ((R.eax >>> 0)) | 0; // 7178b3: mov ebx, eax
        R.eax = (0x2e8ba2e9) | 0; // 7178b5: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 7178ba: imul ecx
        R.eax = ((R.edx >>> 0)) | 0; // 7178bc: mov eax, edx
        R.ebx = (R.add((R.ebx >>> 0), 0xc, 32)) | 0; // 7178be: add ebx, 0xc
        R.edx = (((R.m.u8(((R.esi + 0x1f) | 0) >>> 0)) << 24 >> 24)) | 0; // 7178c1: movsx edx, byte ptr [esi + 0x1f]
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 7178c5: sar eax, 1
        R.ecx = ((R.eax >>> 0)) | 0; // 7178c7: mov ecx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7178c9: add esp, 4
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 7178cc: shr ecx, 0x1f
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 7178cf: add eax, ecx
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7178d1: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7178d3: mov cl, byte ptr [esi + 0xa]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7178d6: sub eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 7178d8: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 7178d9: idiv ecx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7178db: cmp eax, ebx
        if (!R.cL) { pc = 0x7175f7; continue; } // 7178dd: jge 0x7175f7
        pc = 0x7178e3; continue;
      case 0x7178e3:
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 7178e3: lea edx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 7178e7: push edx
        R.push(0x52); // 7178e8: push 0x52
        pc = 0x7179e4; continue; // 7178ea: jmp 0x7179e4
      case 0x7178ef:
        R.sub((R.esi >>> 0), R.m.u32(((R.eax + 0xf5aa) | 0) >>> 0), 32); // 7178ef: cmp esi, dword ptr [eax + 0xf5aa]
        if (!R.zf) { pc = 0x7175f7; continue; } // 7178f5: jne 0x7175f7
        pc = 0x7178fb; continue;
      case 0x7178fb:
        R.sub(R.m.u32(((R.eax + 0xf5a6) | 0) >>> 0), (R.ebx >>> 0), 32); // 7178fb: cmp dword ptr [eax + 0xf5a6], ebx
        if (R.zf) { pc = 0x7175f7; continue; } // 717901: je 0x7175f7
        pc = 0x717907; continue;
      case 0x717907:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 717907: mov cl, byte ptr [esi + 0xa]
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 71790a: cmp cl, 3
        if (!R.cf) { pc = 0x7175f7; continue; } // 71790d: jae 0x7175f7
        pc = 0x717913; continue;
      case 0x717913:
        R.sub(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 717913: cmp cl, bl
        if (R.cBE) { pc = 0x7175f7; continue; } // 717915: jbe 0x7175f7
        pc = 0x71791b; continue;
      case 0x71791b:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.eax + 0x8ed0) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 71791b: mov di, word ptr [eax + 0x8ed0]
        R.push(0x19); // 717922: push 0x19
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 717924: call 0x90cfc0
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 717929: movsx ecx, di
        R.ebx = ((R.eax >>> 0)) | 0; // 71792c: mov ebx, eax
        R.eax = (0x2e8ba2e9) | 0; // 71792e: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 717933: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 717935: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 717937: mov eax, edx
        R.ebx = (R.add((R.ebx >>> 0), 0x32, 32)) | 0; // 717939: add ebx, 0x32
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 71793c: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 71793f: add edx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 717941: add esp, 4
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 717944: cmp edx, ebx
        if (R.cLE) { pc = 0x7175f7; continue; } // 717946: jle 0x7175f7
        pc = 0x71794c; continue;
      case 0x71794c:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 71794c: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (0x2e8ba2e9) | 0; // 717952: mov eax, 0x2e8ba2e9
        R.ecx = (((R.m.u16(((R.ecx + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 717957: movsx ecx, word ptr [ecx + 0x8ed0]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 71795e: imul ecx
        R.ecx = (((R.m.u8(((R.esi + 0x1f) | 0) >>> 0)) << 24 >> 24)) | 0; // 717960: movsx ecx, byte ptr [esi + 0x1f]
        R.eax = ((R.edx >>> 0)) | 0; // 717964: mov eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 717966: sar eax, 1
        R.edx = ((R.eax >>> 0)) | 0; // 717968: mov edx, eax
        R.edx = (R.shr((R.edx >>> 0), 0x1f, 32)) | 0; // 71796a: shr edx, 0x1f
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 71796d: add eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 71796f: sub eax, ecx
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 717971: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 717973: mov cl, byte ptr [esi + 0xa]
        R.edx = R.eax < 0 ? -1 : 0; // 717976: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 717977: idiv ecx
        R.sub((R.eax >>> 0), 0x1e, 32); // 717979: cmp eax, 0x1e
        if (R.cLE) { pc = 0x7175f7; continue; } // 71797c: jle 0x7175f7
        pc = 0x717982; continue;
      case 0x717982:
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 717982: lea edx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 717986: push edx
        R.push(0x52); // 717987: push 0x52
        pc = 0x7179e4; continue; // 717989: jmp 0x7179e4
      case 0x71798b:
        R.push(0x3e8); // 71798b: push 0x3e8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 717990: call 0x90cfc0
        R.edx = (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) << 16 >> 16)) | 0; // 717995: movsx edx, word ptr [esi + 0x35]
        R.eax = (R.add((R.eax >>> 0), 0x1f40, 32)) | 0; // 717999: add eax, 0x1f40
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 71799e: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 7179a1: cmp edx, eax
        if (R.cLE) { pc = 0x7175f7; continue; } // 7179a3: jle 0x7175f7
        pc = 0x7179a9; continue;
      case 0x7179a9:
        R.ecx = (R.m.u32(((R.esi + 0xf9) | 0) >>> 0)) | 0; // 7179a9: mov ecx, dword ptr [esi + 0xf9]
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 7179af: mov edx, dword ptr [esi + 0x69]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 7179b2: lea eax, [esp + 0xc]
        R.push((R.eax >>> 0)); // 7179b6: push eax
        R.push(0x34); // 7179b7: push 0x34
        R.push(0xffffffff); // 7179b9: push -1
        R.push((R.ecx >>> 0)); // 7179bb: push ecx
        R.push((R.edx >>> 0)); // 7179bc: push edx
        pc = 0x7179f1; continue; // 7179bd: jmp 0x7179f1
      case 0x7179bf:
        R.push(0x3e8); // 7179bf: push 0x3e8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7179c4: call 0x90cfc0
        R.ecx = (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) << 16 >> 16)) | 0; // 7179c9: movsx ecx, word ptr [esi + 0x35]
        R.eax = (R.add((R.eax >>> 0), 0x1f40, 32)) | 0; // 7179cd: add eax, 0x1f40
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7179d2: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 7179d5: cmp ecx, eax
        if (R.cLE) { pc = 0x7175f7; continue; } // 7179d7: jle 0x7175f7
        pc = 0x7179dd; continue;
      case 0x7179dd:
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 7179dd: lea edx, [esp + 0x14]
        R.push((R.edx >>> 0)); // 7179e1: push edx
        R.push(0x33); // 7179e2: push 0x33
        pc = 0x7179e4; continue;
      case 0x7179e4:
        R.eax = (R.m.u32(((R.esi + 0xf9) | 0) >>> 0)) | 0; // 7179e4: mov eax, dword ptr [esi + 0xf9]
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 7179ea: mov ecx, dword ptr [esi + 0x69]
        R.push(0xffffffff); // 7179ed: push -1
        R.push((R.eax >>> 0)); // 7179ef: push eax
        R.push((R.ecx >>> 0)); // 7179f0: push ecx
        pc = 0x7179f1; continue;
      case 0x7179f1:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 7179f1: mov ecx, dword ptr [0xb6b7c8]
        R.call(0x757da0, { n: 5, thisEcx: true, calleeClean: true }); // 7179f7: call 0x757da0
        pc = 0x7179fc; continue;
      case 0x7179fc:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7179fc: test eax, eax
        if (R.zf) { pc = 0x7175f7; continue; } // 7179fe: je 0x7175f7
        pc = 0x717a04; continue;
      case 0x717a04:
        R.edi = (R.pop()) | 0; // 717a04: pop edi
        R.esi = (R.pop()) | 0; // 717a05: pop esi
        R.eax = (0x1) | 0; // 717a06: mov eax, 1
        R.ebx = (R.pop()) | 0; // 717a0b: pop ebx
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 717a0c: mov ecx, dword ptr [esp + 0x10]
        /* fs */ // 717a10: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 717a17: add esp, 0x1c
        return R.ret(1); // 717a1a: ret 4
      case 0x717a1d:
        R.push(0x7d0); // 717a1d: push 0x7d0
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 717a22: call 0x90cfc0
        R.edx = (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) << 16 >> 16)) | 0; // 717a27: movsx edx, word ptr [esi + 0x35]
        R.eax = (R.add((R.eax >>> 0), 0x1b58, 32)) | 0; // 717a2b: add eax, 0x1b58
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 717a30: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 717a33: cmp edx, eax
        if (R.cL) { pc = 0x7175f7; continue; } // 717a35: jl 0x7175f7
        pc = 0x717a3b; continue;
      case 0x717a3b:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x28) & 0xff) << 0)) | 0; // 717a3b: mov bl, 0x28
        pc = 0x717a3d; continue;
      case 0x717a3d:
        R.edx = (R.m.u32(((R.esi + 0xf9) | 0) >>> 0)) | 0; // 717a3d: mov edx, dword ptr [esi + 0xf9]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 717a43: lea eax, [esp + 0xc]
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 717a47: movsx cx, bl
        R.push((R.eax >>> 0)); // 717a4b: push eax
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 717a4c: mov eax, dword ptr [esi + 0x69]
        R.push((R.ecx >>> 0)); // 717a4f: push ecx
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 717a50: mov ecx, dword ptr [0xb6b7c8]
        R.push(0xffffffff); // 717a56: push -1
        R.push((R.edx >>> 0)); // 717a58: push edx
        R.push((R.eax >>> 0)); // 717a59: push eax
        R.call(0x757da0, { n: 5, thisEcx: true, calleeClean: true }); // 717a5a: call 0x757da0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 717a5f: test eax, eax
        if (!R.zf) { pc = 0x717bf7; continue; } // 717a61: jne 0x717bf7
        pc = 0x717a67; continue;
      case 0x717a67:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 717a67: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), 0x3b, 8); // 717a69: cmp bl, 0x3b
        if (R.cLE) { pc = 0x717a3d; continue; } // 717a6c: jle 0x717a3d
        pc = 0x717a6e; continue;
      case 0x717a6e:
        pc = 0x7175f7; continue; // 717a6e: jmp 0x7175f7
      case 0x717a73:
        R.push(0x3e8); // 717a73: push 0x3e8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 717a78: call 0x90cfc0
        R.ecx = (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) << 16 >> 16)) | 0; // 717a7d: movsx ecx, word ptr [esi + 0x35]
        R.eax = (R.add((R.eax >>> 0), 0x1f40, 32)) | 0; // 717a81: add eax, 0x1f40
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 717a86: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 717a89: cmp ecx, eax
        if (R.cLE) { pc = 0x7175f7; continue; } // 717a8b: jle 0x7175f7
        pc = 0x717a91; continue;
      case 0x717a91:
        R.sub(R.m.u8(((R.esi + 0x30) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 717a91: cmp byte ptr [esi + 0x30], bl
        if (R.zf) { pc = 0x7175f7; continue; } // 717a94: je 0x7175f7
        pc = 0x717a9a; continue;
      case 0x717a9a:
        R.edi = (R.pop()) | 0; // 717a9a: pop edi
        R.esi = (R.pop()) | 0; // 717a9b: pop esi
        R.eax = (0x1) | 0; // 717a9c: mov eax, 1
        R.ebx = (R.pop()) | 0; // 717aa1: pop ebx
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 717aa2: mov ecx, dword ptr [esp + 0x10]
        /* fs */ // 717aa6: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 717aad: add esp, 0x1c
        return R.ret(1); // 717ab0: ret 4
      case 0x717ab3:
        R.push(0x7d0); // 717ab3: push 0x7d0
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 717ab8: call 0x90cfc0
        R.edx = (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) << 16 >> 16)) | 0; // 717abd: movsx edx, word ptr [esi + 0x35]
        R.eax = (R.add((R.eax >>> 0), 0x1c52, 32)) | 0; // 717ac1: add eax, 0x1c52
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 717ac6: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 717ac9: cmp edx, eax
        if (R.cLE) { pc = 0x7175f7; continue; } // 717acb: jle 0x7175f7
        pc = 0x717ad1; continue;
      case 0x717ad1:
        R.sub(R.m.u8(((R.esi + 0xc) | 0) >>> 0), 0x1, 8); // 717ad1: cmp byte ptr [esi + 0xc], 1
        if (!R.zf) { pc = 0x7175f7; continue; } // 717ad5: jne 0x7175f7
        pc = 0x717adb; continue;
      case 0x717adb:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 717adb: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (0x2e8ba2e9) | 0; // 717ae1: mov eax, 0x2e8ba2e9
        R.edx = (((R.m.u16(((R.ecx + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 717ae6: movsx edx, word ptr [ecx + 0x8ed0]
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 717aed: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 717aef: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 717af1: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 717af3: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 717af6: add edx, eax
        R.eax = (((R.m.u8(((R.esi + 0x1f) | 0) >>> 0)) << 24 >> 24)) | 0; // 717af8: movsx eax, byte ptr [esi + 0x1f]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 717afc: sub edx, eax
        R.sub((R.edx >>> 0), 0x41, 32); // 717afe: cmp edx, 0x41
        if (R.cLE) { pc = 0x7175f7; continue; } // 717b01: jle 0x7175f7
        pc = 0x717b07; continue;
      case 0x717b07:
        R.sub(R.m.u8(((R.esi + 0x30) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 717b07: cmp byte ptr [esi + 0x30], bl
        if (R.zf) { pc = 0x7175f7; continue; } // 717b0a: je 0x7175f7
        pc = 0x717b10; continue;
      case 0x717b10:
        R.eax = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 717b10: movsx eax, byte ptr [esi + 0x27]
        R.edi = (R.pop()) | 0; // 717b14: pop edi
        R.esi = (R.pop()) | 0; // 717b15: pop esi
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 717b16: lea eax, [eax + eax*4]
        R.ebx = (R.pop()) | 0; // 717b19: pop ebx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 717b1a: lea eax, [eax + eax*4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 717b1d: lea edx, [eax + eax*4]
        R.eax = (0x1) | 0; // 717b20: mov eax, 1
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 717b25: shl edx, 5
        R.m.w32(((R.edx + R.ecx + 0xbf2) | 0) >>> 0, (R.eax >>> 0)); // 717b28: mov dword ptr [edx + ecx + 0xbf2], eax
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 717b2f: mov ecx, dword ptr [esp + 0x10]
        /* fs */ // 717b33: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 717b3a: add esp, 0x1c
        return R.ret(1); // 717b3d: ret 4
      case 0x717b40:
        R.sub(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0x1964, 16); // 717b40: cmp word ptr [esi + 0x35], 0x1964
        if (!R.cL) { pc = 0x7175f7; continue; } // 717b46: jge 0x7175f7
        pc = 0x717b4c; continue;
      case 0x717b4c:
        R.push(0x3); // 717b4c: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 717b4e: call 0x90cfc0
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 717b53: xor ecx, ecx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 717b55: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 717b58: mov cl, byte ptr [esi + 0x14]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 717b5b: cmp ecx, eax
        if (R.cLE) { pc = 0x7175f7; continue; } // 717b5d: jle 0x7175f7
        pc = 0x717b63; continue;
      case 0x717b63:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 717b63: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 717b69: cmp ecx, ebx
        if (R.zf) { pc = 0x717b75; continue; } // 717b6b: je 0x717b75
        pc = 0x717b6d; continue;
      case 0x717b6d:
        R.push((R.esi >>> 0)); // 717b6d: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 717b6e: call 0x6c38c0
        pc = 0x717b77; continue; // 717b73: jmp 0x717b77
      case 0x717b75:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 717b75: xor eax, eax
        pc = 0x717b77; continue;
      case 0x717b77:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 717b77: test al, 4
        if (R.zf) { pc = 0x7175f7; continue; } // 717b79: je 0x7175f7
        pc = 0x717b7f; continue;
      case 0x717b7f:
        R.push(0x4); // 717b7f: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 717b81: call 0x90cfc0
        R.edx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 717b86: mov edx, dword ptr [esi + 0x6d]
        R.eax = (R.add((R.eax >>> 0), 0xf, 32)) | 0; // 717b89: add eax, 0xf
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 717b8c: add esp, 4
        R.ecx = (((R.m.u8(((R.edx + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 717b8f: movsx ecx, byte ptr [edx + 0x11]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 717b93: cmp ecx, eax
        if (R.cLE) { pc = 0x7175f7; continue; } // 717b95: jle 0x7175f7
        pc = 0x717b9b; continue;
      case 0x717b9b:
        R.sub(R.m.u8(((R.esi + 0xc) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 717b9b: cmp byte ptr [esi + 0xc], bl
        if (!R.zf) { pc = 0x7175f7; continue; } // 717b9e: jne 0x7175f7
        pc = 0x717ba4; continue;
      case 0x717ba4:
        R.push(0x6); // 717ba4: push 6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 717ba6: call 0x90cfc0
        R.edx = (((R.m.u8(((R.esi + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 717bab: movsx edx, byte ptr [esi + 0x17]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 717baf: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 717bb2: cmp edx, eax
        if (!R.cL) { pc = 0x7175f7; continue; } // 717bb4: jge 0x7175f7
        pc = 0x717bba; continue;
      case 0x717bba:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 717bba: mov eax, dword ptr [esi + 0x19e]
        R.push(0x32); // 717bc0: push 0x32
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.eax + 0x8ed0) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 717bc2: mov di, word ptr [eax + 0x8ed0]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 717bc9: call 0x90cfc0
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 717bce: movsx ecx, di
        R.ebx = ((R.eax >>> 0)) | 0; // 717bd1: mov ebx, eax
        R.eax = (0x2e8ba2e9) | 0; // 717bd3: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 717bd8: imul ecx
        R.eax = (((R.m.u8(((R.esi + 0x1f) | 0) >>> 0)) << 24 >> 24)) | 0; // 717bda: movsx eax, byte ptr [esi + 0x1f]
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 717bde: sar edx, 1
        R.ecx = ((R.edx >>> 0)) | 0; // 717be0: mov ecx, edx
        R.ebx = (R.add((R.ebx >>> 0), 0x1e, 32)) | 0; // 717be2: add ebx, 0x1e
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 717be5: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 717be8: add edx, ecx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 717bea: add esp, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 717bed: sub edx, eax
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 717bef: cmp edx, ebx
        if (R.cLE) { pc = 0x7175f7; continue; } // 717bf1: jle 0x7175f7
        pc = 0x717bf7; continue;
      case 0x717bf7:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 717bf7: mov ecx, dword ptr [esp + 0x1c]
        R.edi = (R.pop()) | 0; // 717bfb: pop edi
        R.esi = (R.pop()) | 0; // 717bfc: pop esi
        R.eax = (0x1) | 0; // 717bfd: mov eax, 1
        R.ebx = (R.pop()) | 0; // 717c02: pop ebx
        /* fs */ // 717c03: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 717c0a: add esp, 0x1c
        return R.ret(1); // 717c0d: ret 4
      default: throw new Error(`f_717470: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
