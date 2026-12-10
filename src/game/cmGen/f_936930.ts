// 0x936930 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9446e0=6, 944840=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_936930(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x936930;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x936930:
        R.esp = (R.sub((R.esp >>> 0), 0xc, 32)) | 0; // 936930: sub esp, 0xc
        R.push((R.ebx >>> 0)); // 936933: push ebx
        R.push((R.ebp >>> 0)); // 936934: push ebp
        R.push((R.esi >>> 0)); // 936935: push esi
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 936936: mov esi, dword ptr [esp + 0x1c]
        R.push((R.edi >>> 0)); // 93693a: push edi
        R.edx = (0x60) | 0; // 93693b: mov edx, 0x60
        R.eax = (R.m.u32(((R.esi + 0x29e) | 0) >>> 0)) | 0; // 936940: mov eax, dword ptr [esi + 0x29e]
        R.ebp = (R.m.u32(((R.esi + 0x2a2) | 0) >>> 0)) | 0; // 936946: mov ebp, dword ptr [esi + 0x2a2]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esi + 0x29c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93694c: mov di, word ptr [esi + 0x29c]
        R.ecx = (((R.esi + 0x5c) | 0)) | 0; // 936953: lea ecx, [esi + 0x5c]
        R.eax = (R.shl((R.eax >>> 0), 0x6, 32)) | 0; // 936956: shl eax, 6
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 936959: mov dword ptr [esp + 0x18], eax
        R.m.w8(((R.esi + 0x442) | 0) >>> 0, 0x1); // 93695d: mov byte ptr [esi + 0x442], 1
        R.ebp = (R.shl((R.ebp >>> 0), 0x6, 32)) | 0; // 936964: shl ebp, 6
        R.eax = (((R.esi + 0x1dc) | 0)) | 0; // 936967: lea eax, [esi + 0x1dc]
        pc = 0x93696d; continue;
      case 0x93696d:
        R.m.w32(((R.ecx) | 0) >>> 0, 0x0); // 93696d: mov dword ptr [ecx], 0
        R.m.w16(((R.eax) | 0) >>> 0, 0x0); // 936973: mov word ptr [eax], 0
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 936978: add eax, 2
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 93697b: add ecx, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 93697e: dec edx
        if (!R.zf) { pc = 0x93696d; continue; } // 93697f: jne 0x93696d
        pc = 0x936981; continue;
      case 0x936981:
        R.eax = (((R.m.u16(((R.esi + 0x360) | 0) >>> 0)) << 16 >> 16)) | 0; // 936981: movsx eax, word ptr [esi + 0x360]
        R.m.w16(((R.esi + 0x1e8) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 936988: mov word ptr [esi + 0x1e8], ax
        { const p = BigInt((((R.ebp >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 93698f: imul eax, ebp
        R.edi = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 936992: movsx edi, di
        R.ecx = ((R.edi >>> 0)) | 0; // 936995: mov ecx, edi
        R.ecx = (R.sar((R.ecx >>> 0), 0x1, 32)) | 0; // 936997: sar ecx, 1
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 936999: add eax, ecx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 93699b: mov dword ptr [esp + 0x20], ecx
        R.edx = R.eax < 0 ? -1 : 0; // 93699f: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.edi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 9369a0: idiv edi
        R.sub(R.m.u32(((R.esi + 0x2a6) | 0) >>> 0), 0x1, 32); // 9369a2: cmp dword ptr [esi + 0x2a6], 1
        R.ecx = ((R.eax >>> 0)) | 0; // 9369a9: mov ecx, eax
        if (!R.zf) { pc = 0x9369b0; continue; } // 9369ab: jne 0x9369b0
        pc = 0x9369ad; continue;
      case 0x9369ad:
        R.eax = (R.add((R.eax >>> 0), 0x9, 32)) | 0; // 9369ad: add eax, 9
        pc = 0x9369b0; continue;
      case 0x9369b0:
        R.eax = (R.add((R.eax >>> 0), 0x20, 32)) | 0; // 9369b0: add eax, 0x20
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xc0, 8)) & 0xff) << 0)) | 0; // 9369b3: and al, 0xc0
        R.m.w32(((R.esi + 0x74) | 0) >>> 0, (R.eax >>> 0)); // 9369b5: mov dword ptr [esi + 0x74], eax
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 9369b8: sub eax, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 9369ba: mov dword ptr [esp + 0x14], eax
        R.ecx = (0x9) | 0; // 9369be: mov ecx, 9
        pc = 0x9369c3; continue;
      case 0x9369c3:
        R.eax = (((R.ecx + R.ecx * 2 + 0x1a7) | 0)) | 0; // 9369c3: lea eax, [ecx + ecx*2 + 0x1a7]
        R.sub((R.ecx >>> 0), 0x2, 32); // 9369ca: cmp ecx, 2
        R.ebx = (((R.m.u16(((R.esi + R.eax * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 9369cd: movsx ebx, word ptr [esi + eax*2]
        if (!R.zf) { pc = 0x936a06; continue; } // 9369d1: jne 0x936a06
        pc = 0x9369d3; continue;
      case 0x9369d3:
        R.sub(R.m.u32(((R.esi + 0x2a6) | 0) >>> 0), 0x1, 32); // 9369d3: cmp dword ptr [esi + 0x2a6], 1
        if (!R.zf) { pc = 0x936a06; continue; } // 9369da: jne 0x936a06
        pc = 0x9369dc; continue;
      case 0x9369dc:
        R.eax = (((R.m.u16(((R.esi + 0x354) | 0) >>> 0)) << 16 >> 16)) | 0; // 9369dc: movsx eax, word ptr [esi + 0x354]
        R.edx = (((R.m.u16(((R.esi + 0x35a) | 0) >>> 0)) << 16 >> 16)) | 0; // 9369e3: movsx edx, word ptr [esi + 0x35a]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 9369ea: sub eax, edx
        if (!R.sf) { pc = 0x9369f0; continue; } // 9369ec: jns 0x9369f0
        pc = 0x9369ee; continue;
      case 0x9369ee:
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 9369ee: neg eax
        pc = 0x9369f0; continue;
      case 0x9369f0:
        { const p = BigInt((((R.ebp >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 9369f0: imul eax, ebp
        R.eax = (R.add((R.eax >>> 0), R.m.u32(((R.esp + 0x20) | 0) >>> 0), 32)) | 0; // 9369f3: add eax, dword ptr [esp + 0x20]
        R.edx = R.eax < 0 ? -1 : 0; // 9369f7: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.edi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 9369f8: idiv edi
        R.sub((R.eax >>> 0), 0x20, 32); // 9369fa: cmp eax, 0x20
        if (!R.cLE) { pc = 0x936a06; continue; } // 9369fd: jg 0x936a06
        pc = 0x9369ff; continue;
      case 0x9369ff:
        R.ebx = (((R.m.u16(((R.esi + 0x354) | 0) >>> 0)) << 16 >> 16)) | 0; // 9369ff: movsx ebx, word ptr [esi + 0x354]
        pc = 0x936a06; continue;
      case 0x936a06:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 936a06: mov eax, dword ptr [esp + 0x24]
        R.m.w16(((R.esi + R.ecx * 4 + 0x1dc) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 936a0a: mov word ptr [esi + ecx*4 + 0x1dc], bx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 936a12: test eax, eax
        if (R.zf) { pc = 0x936a4e; continue; } // 936a14: je 0x936a4e
        pc = 0x936a16; continue;
      case 0x936a16:
        R.eax = ((R.ebx >>> 0)) | 0; // 936a16: mov eax, ebx
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 936a18: mov ebx, dword ptr [esp + 0x20]
        { const p = BigInt((((R.ebp >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 936a1c: imul eax, ebp
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 936a1f: add eax, ebx
        R.edx = R.eax < 0 ? -1 : 0; // 936a21: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.edi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 936a22: idiv edi
        R.sub((R.ecx >>> 0), 0x3, 32); // 936a24: cmp ecx, 3
        if (!R.zf) { pc = 0x936a37; continue; } // 936a27: jne 0x936a37
        pc = 0x936a29; continue;
      case 0x936a29:
        R.sub(R.m.u32(((R.esi + 0x2a6) | 0) >>> 0), 0x1, 32); // 936a29: cmp dword ptr [esi + 0x2a6], 1
        if (!R.zf) { pc = 0x936a42; continue; } // 936a30: jne 0x936a42
        pc = 0x936a32; continue;
      case 0x936a32:
        R.eax = (R.add((R.eax >>> 0), 0x9, 32)) | 0; // 936a32: add eax, 9
        pc = 0x936a42; continue; // 936a35: jmp 0x936a42
      case 0x936a37:
        if (R.cL) { pc = 0x936a3e; continue; } // 936a37: jl 0x936a3e
        pc = 0x936a39; continue;
      case 0x936a39:
        R.sub((R.ecx >>> 0), 0x8, 32); // 936a39: cmp ecx, 8
        if (!R.zf) { pc = 0x936a42; continue; } // 936a3c: jne 0x936a42
        pc = 0x936a3e; continue;
      case 0x936a3e:
        R.eax = (R.add((R.eax >>> 0), R.m.u32(((R.esp + 0x14) | 0) >>> 0), 32)) | 0; // 936a3e: add eax, dword ptr [esp + 0x14]
        pc = 0x936a42; continue;
      case 0x936a42:
        R.edx = (((R.eax + 0x20) | 0)) | 0; // 936a42: lea edx, [eax + 0x20]
        R.eax = (((R.esi + 0x5c) | 0)) | 0; // 936a45: lea eax, [esi + 0x5c]
        R.edx = (R.logic((R.edx >>> 0) & 0xffffffc0, 32)) | 0; // 936a48: and edx, 0xffffffc0
        R.m.w32(((R.eax + R.ecx * 8) | 0) >>> 0, (R.edx >>> 0)); // 936a4b: mov dword ptr [eax + ecx*8], edx
        pc = 0x936a4e; continue;
      case 0x936a4e:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 936a4e: mov edx, dword ptr [esp + 0x24]
        R.eax = (((R.ecx + R.ecx * 2) | 0)) | 0; // 936a52: lea eax, [ecx + ecx*2]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 936a55: test edx, edx
        R.eax = (((R.m.u16(((R.esi + R.eax * 2 + 0x352) | 0) >>> 0)) << 16 >> 16)) | 0; // 936a57: movsx eax, word ptr [esi + eax*2 + 0x352]
        R.m.w16(((R.esi + R.ecx * 4 + 0x1de) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 936a5f: mov word ptr [esi + ecx*4 + 0x1de], ax
        if (R.zf) { pc = 0x936a96; continue; } // 936a67: je 0x936a96
        pc = 0x936a69; continue;
      case 0x936a69:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 936a69: test eax, eax
        R.ebx = (0x1) | 0; // 936a6b: mov ebx, 1
        if (!R.cL) { pc = 0x936a77; continue; } // 936a70: jge 0x936a77
        pc = 0x936a72; continue;
      case 0x936a72:
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 936a72: neg eax
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 936a74: or ebx, 0xffffffff
        pc = 0x936a77; continue;
      case 0x936a77:
        { const p = BigInt((((R.ebp >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 936a77: imul eax, ebp
        R.eax = (R.add((R.eax >>> 0), R.m.u32(((R.esp + 0x20) | 0) >>> 0), 32)) | 0; // 936a7a: add eax, dword ptr [esp + 0x20]
        R.edx = R.eax < 0 ? -1 : 0; // 936a7e: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.edi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 936a7f: idiv edi
        R.edx = ((R.eax >>> 0)) | 0; // 936a81: mov edx, eax
        R.eax = (((R.esi + 0x5c) | 0)) | 0; // 936a83: lea eax, [esi + 0x5c]
        R.edx = (R.add((R.edx >>> 0), 0x10, 32)) | 0; // 936a86: add edx, 0x10
        R.edx = (R.logic((R.edx >>> 0) & 0xffffffc0, 32)) | 0; // 936a89: and edx, 0xffffffc0
        { const p = BigInt((((R.ebx >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 936a8c: imul edx, ebx
        R.edx = (R.add((R.edx >>> 0), R.m.u32(((R.eax + R.ecx * 8) | 0) >>> 0), 32)) | 0; // 936a8f: add edx, dword ptr [eax + ecx*8]
        R.m.w32(((R.eax + R.ecx * 8 + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 936a92: mov dword ptr [eax + ecx*8 + 4], edx
        pc = 0x936a96; continue;
      case 0x936a96:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 936a96: dec ecx
        if (!R.sf) { pc = 0x9369c3; continue; } // 936a97: jns 0x9369c3
        pc = 0x936a9d; continue;
      case 0x936a9d:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x1e0) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 936a9d: mov ax, word ptr [esi + 0x1e0]
        R.ebx = (((R.esi + 0x2e2) | 0)) | 0; // 936aa4: lea ebx, [esi + 0x2e2]
        R.m.w16(((R.esi + 0x2da) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 936aaa: mov word ptr [esi + 0x2da], ax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x5); // 936ab1: mov dword ptr [esp + 0x10], 5
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 936ab9: movsx eax, ax
        { const p = BigInt((((R.ebp >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 936abc: imul eax, ebp
        R.edx = R.eax < 0 ? -1 : 0; // 936abf: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.edi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 936ac0: idiv edi
        R.m.w32(((R.esi + 0x2aa) | 0) >>> 0, (R.eax >>> 0)); // 936ac2: mov dword ptr [esi + 0x2aa], eax
        R.ecx = (R.m.u32(((R.esi + 0x64) | 0) >>> 0)) | 0; // 936ac8: mov ecx, dword ptr [esi + 0x64]
        R.m.w32(((R.esi + 0x2ae) | 0) >>> 0, (R.ecx >>> 0)); // 936acb: mov dword ptr [esi + 0x2ae], ecx
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 936ad1: sub ecx, eax
        R.m.w32(((R.esi + 0x2b2) | 0) >>> 0, (R.ecx >>> 0)); // 936ad3: mov dword ptr [esi + 0x2b2], ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x1e8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 936ad9: mov ax, word ptr [esi + 0x1e8]
        R.m.w16(((R.esi + 0x2dc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 936ae0: mov word ptr [esi + 0x2dc], ax
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 936ae7: movsx eax, ax
        { const p = BigInt((((R.ebp >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 936aea: imul eax, ebp
        R.edx = R.eax < 0 ? -1 : 0; // 936aed: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.edi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 936aee: idiv edi
        R.m.w32(((R.esi + 0x2b6) | 0) >>> 0, (R.eax >>> 0)); // 936af0: mov dword ptr [esi + 0x2b6], eax
        R.ecx = (R.m.u32(((R.esi + 0x74) | 0) >>> 0)) | 0; // 936af6: mov ecx, dword ptr [esi + 0x74]
        R.m.w32(((R.esi + 0x2ba) | 0) >>> 0, (R.ecx >>> 0)); // 936af9: mov dword ptr [esi + 0x2ba], ecx
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 936aff: sub ecx, eax
        R.m.w32(((R.esi + 0x2be) | 0) >>> 0, (R.ecx >>> 0)); // 936b01: mov dword ptr [esi + 0x2be], ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x1f0) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 936b07: mov ax, word ptr [esi + 0x1f0]
        R.m.w16(((R.esi + 0x2de) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 936b0e: mov word ptr [esi + 0x2de], ax
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 936b15: movsx eax, ax
        { const p = BigInt((((R.ebp >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 936b18: imul eax, ebp
        R.edx = R.eax < 0 ? -1 : 0; // 936b1b: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.edi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 936b1c: idiv edi
        R.m.w32(((R.esi + 0x2c2) | 0) >>> 0, (R.eax >>> 0)); // 936b1e: mov dword ptr [esi + 0x2c2], eax
        R.ecx = (R.m.u32(((R.esi + 0x84) | 0) >>> 0)) | 0; // 936b24: mov ecx, dword ptr [esi + 0x84]
        R.m.w32(((R.esi + 0x2c6) | 0) >>> 0, (R.ecx >>> 0)); // 936b2a: mov dword ptr [esi + 0x2c6], ecx
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 936b30: sub ecx, eax
        R.m.w32(((R.esi + 0x2ca) | 0) >>> 0, (R.ecx >>> 0)); // 936b32: mov dword ptr [esi + 0x2ca], ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x1f8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 936b38: mov ax, word ptr [esi + 0x1f8]
        R.m.w16(((R.esi + 0x2e0) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 936b3f: mov word ptr [esi + 0x2e0], ax
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 936b46: movsx eax, ax
        { const p = BigInt((((R.ebp >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 936b49: imul eax, ebp
        R.edx = R.eax < 0 ? -1 : 0; // 936b4c: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.edi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 936b4d: idiv edi
        R.m.w32(((R.esi + 0x2ce) | 0) >>> 0, (R.eax >>> 0)); // 936b4f: mov dword ptr [esi + 0x2ce], eax
        R.ecx = (R.m.u32(((R.esi + 0x94) | 0) >>> 0)) | 0; // 936b55: mov ecx, dword ptr [esi + 0x94]
        R.m.w32(((R.esi + 0x2d2) | 0) >>> 0, (R.ecx >>> 0)); // 936b5b: mov dword ptr [esi + 0x2d2], ecx
        R.edx = (R.m.u32(((R.esi + 0x2ae) | 0) >>> 0)) | 0; // 936b61: mov edx, dword ptr [esi + 0x2ae]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 936b67: sub ecx, eax
        R.m.w32(((R.esi + 0x2f6) | 0) >>> 0, (R.edi >>> 0)); // 936b69: mov dword ptr [esi + 0x2f6], edi
        R.m.w32(((R.esi + 0x2d6) | 0) >>> 0, (R.ecx >>> 0)); // 936b6f: mov dword ptr [esi + 0x2d6], ecx
        R.m.w32(((R.ebx) | 0) >>> 0, (R.ebp >>> 0)); // 936b75: mov dword ptr [ebx], ebp
        R.eax = (R.m.u32(((R.esi + 0x2b2) | 0) >>> 0)) | 0; // 936b77: mov eax, dword ptr [esi + 0x2b2]
        R.ecx = (R.m.u32(((R.esi + 0x2d6) | 0) >>> 0)) | 0; // 936b7d: mov ecx, dword ptr [esi + 0x2d6]
        R.m.w32(((R.esi + 0x30a) | 0) >>> 0, (R.eax >>> 0)); // 936b83: mov dword ptr [esi + 0x30a], eax
        R.eax = (R.m.u32(((R.esi + 0x2ba) | 0) >>> 0)) | 0; // 936b89: mov eax, dword ptr [esi + 0x2ba]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 936b8f: sub edx, eax
        R.m.w32(((R.esi + 0x31a) | 0) >>> 0, (R.ecx >>> 0)); // 936b91: mov dword ptr [esi + 0x31a], ecx
        R.ecx = (((R.m.u16(((R.esi + 0x2dc) | 0) >>> 0)) << 16 >> 16)) | 0; // 936b97: movsx ecx, word ptr [esi + 0x2dc]
        R.m.w32(((R.esi + 0x2e6) | 0) >>> 0, (R.edx >>> 0)); // 936b9e: mov dword ptr [esi + 0x2e6], edx
        R.m.w32(((R.esi + 0x2f2) | 0) >>> 0, (R.ebp >>> 0)); // 936ba4: mov dword ptr [esi + 0x2f2], ebp
        R.edx = (((R.m.u16(((R.esi + 0x2da) | 0) >>> 0)) << 16 >> 16)) | 0; // 936baa: movsx edx, word ptr [esi + 0x2da]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 936bb1: sub edx, ecx
        R.m.w32(((R.esi + 0x306) | 0) >>> 0, (R.edi >>> 0)); // 936bb3: mov dword ptr [esi + 0x306], edi
        R.m.w32(((R.esi + 0x2fa) | 0) >>> 0, (R.edx >>> 0)); // 936bb9: mov dword ptr [esi + 0x2fa], edx
        R.edx = (R.m.u32(((R.esi + 0x2c6) | 0) >>> 0)) | 0; // 936bbf: mov edx, dword ptr [esi + 0x2c6]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 936bc5: sub eax, edx
        R.m.w32(((R.esi + 0x2ea) | 0) >>> 0, (R.eax >>> 0)); // 936bc7: mov dword ptr [esi + 0x2ea], eax
        R.eax = (((R.m.u16(((R.esi + 0x2de) | 0) >>> 0)) << 16 >> 16)) | 0; // 936bcd: movsx eax, word ptr [esi + 0x2de]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 936bd4: sub ecx, eax
        R.m.w32(((R.esi + 0x2fe) | 0) >>> 0, (R.ecx >>> 0)); // 936bd6: mov dword ptr [esi + 0x2fe], ecx
        R.ecx = (R.m.u32(((R.esi + 0x2d2) | 0) >>> 0)) | 0; // 936bdc: mov ecx, dword ptr [esi + 0x2d2]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 936be2: sub edx, ecx
        R.ecx = (((R.m.u16(((R.esi + 0x2e0) | 0) >>> 0)) << 16 >> 16)) | 0; // 936be4: movsx ecx, word ptr [esi + 0x2e0]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 936beb: sub eax, ecx
        R.m.w32(((R.esi + 0x2ee) | 0) >>> 0, (R.edx >>> 0)); // 936bed: mov dword ptr [esi + 0x2ee], edx
        R.m.w32(((R.esi + 0x302) | 0) >>> 0, (R.eax >>> 0)); // 936bf3: mov dword ptr [esi + 0x302], eax
        pc = 0x936bf9; continue;
      case 0x936bf9:
        R.edx = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 936bf9: mov edx, dword ptr [ebx + 0x14]
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 936bfc: mov eax, dword ptr [ebx]
        R.push((R.edx >>> 0)); // 936bfe: push edx
        R.push((R.eax >>> 0)); // 936bff: push eax
        R.call(0x944840, { n: 2, thisEcx: false, calleeClean: false }); // 936c00: call 0x944840
        R.m.w32(((R.ebx + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 936c05: mov dword ptr [ebx + 0x3c], eax
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 936c08: mov eax, dword ptr [esp + 0x18]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 936c0c: add esp, 8
        R.ebx = (R.add((R.ebx >>> 0), 0x4, 32)) | 0; // 936c0f: add ebx, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 936c12: dec eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 936c13: mov dword ptr [esp + 0x10], eax
        if (!R.zf) { pc = 0x936bf9; continue; } // 936c17: jne 0x936bf9
        pc = 0x936c19; continue;
      case 0x936c19:
        R.ecx = (((R.m.u16(((R.esi + 0x2dc) | 0) >>> 0)) << 16 >> 16)) | 0; // 936c19: movsx ecx, word ptr [esi + 0x2dc]
        R.edx = (((R.m.u16(((R.esi + 0x2da) | 0) >>> 0)) << 16 >> 16)) | 0; // 936c20: movsx edx, word ptr [esi + 0x2da]
        R.eax = (R.m.u32(((R.esi + 0x322) | 0) >>> 0)) | 0; // 936c27: mov eax, dword ptr [esi + 0x322]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 936c2d: add ecx, edx
        R.push((R.ecx >>> 0)); // 936c2f: push ecx
        R.push((R.eax >>> 0)); // 936c30: push eax
        R.call(0x9446e0, { n: 0, thisEcx: false, calleeClean: false }); // 936c31: call 0x9446e0
        R.ecx = (R.m.u32(((R.esi + 0x2ba) | 0) >>> 0)) | 0; // 936c36: mov ecx, dword ptr [esi + 0x2ba]
        R.edx = (R.m.u32(((R.esi + 0x2ae) | 0) >>> 0)) | 0; // 936c3c: mov edx, dword ptr [esi + 0x2ae]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 936c42: sub ecx, eax
        R.eax = (((R.ecx + R.edx + 0x1) | 0)) | 0; // 936c44: lea eax, [ecx + edx + 1]
        R.ecx = (((R.m.u16(((R.esi + 0x2de) | 0) >>> 0)) << 16 >> 16)) | 0; // 936c48: movsx ecx, word ptr [esi + 0x2de]
        R.edx = (((R.m.u16(((R.esi + 0x2dc) | 0) >>> 0)) << 16 >> 16)) | 0; // 936c4f: movsx edx, word ptr [esi + 0x2dc]
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 936c56: sar eax, 1
        R.m.w32(((R.esi + 0x30e) | 0) >>> 0, (R.eax >>> 0)); // 936c58: mov dword ptr [esi + 0x30e], eax
        R.eax = (R.m.u32(((R.esi + 0x326) | 0) >>> 0)) | 0; // 936c5e: mov eax, dword ptr [esi + 0x326]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 936c64: add ecx, edx
        R.push((R.ecx >>> 0)); // 936c66: push ecx
        R.push((R.eax >>> 0)); // 936c67: push eax
        R.call(0x9446e0, { n: 0, thisEcx: false, calleeClean: false }); // 936c68: call 0x9446e0
        R.ecx = (R.m.u32(((R.esi + 0x2c6) | 0) >>> 0)) | 0; // 936c6d: mov ecx, dword ptr [esi + 0x2c6]
        R.edx = (R.m.u32(((R.esi + 0x2ba) | 0) >>> 0)) | 0; // 936c73: mov edx, dword ptr [esi + 0x2ba]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 936c79: sub ecx, eax
        R.eax = (((R.ecx + R.edx + 0x1) | 0)) | 0; // 936c7b: lea eax, [ecx + edx + 1]
        R.ecx = (((R.m.u16(((R.esi + 0x2de) | 0) >>> 0)) << 16 >> 16)) | 0; // 936c7f: movsx ecx, word ptr [esi + 0x2de]
        R.edx = (((R.m.u16(((R.esi + 0x2e0) | 0) >>> 0)) << 16 >> 16)) | 0; // 936c86: movsx edx, word ptr [esi + 0x2e0]
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 936c8d: sar eax, 1
        R.m.w32(((R.esi + 0x312) | 0) >>> 0, (R.eax >>> 0)); // 936c8f: mov dword ptr [esi + 0x312], eax
        R.eax = (R.m.u32(((R.esi + 0x32a) | 0) >>> 0)) | 0; // 936c95: mov eax, dword ptr [esi + 0x32a]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 936c9b: add ecx, edx
        R.push((R.ecx >>> 0)); // 936c9d: push ecx
        R.push((R.eax >>> 0)); // 936c9e: push eax
        R.call(0x9446e0, { n: 6, thisEcx: false, calleeClean: false }); // 936c9f: call 0x9446e0
        R.ecx = (R.m.u32(((R.esi + 0x2c6) | 0) >>> 0)) | 0; // 936ca4: mov ecx, dword ptr [esi + 0x2c6]
        R.edx = (R.m.u32(((R.esi + 0x2d2) | 0) >>> 0)) | 0; // 936caa: mov edx, dword ptr [esi + 0x2d2]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 936cb0: sub ecx, eax
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 936cb2: add esp, 0x18
        R.eax = (((R.ecx + R.edx + 0x1) | 0)) | 0; // 936cb5: lea eax, [ecx + edx + 1]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x2dc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 936cb9: mov dx, word ptr [esi + 0x2dc]
        R.ecx = (((R.m.u16(((R.esi + 0x2da) | 0) >>> 0)) << 16 >> 16)) | 0; // 936cc0: movsx ecx, word ptr [esi + 0x2da]
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 936cc7: sar eax, 1
        R.m.w32(((R.esi + 0x316) | 0) >>> 0, (R.eax >>> 0)); // 936cc9: mov dword ptr [esi + 0x316], eax
        R.m.w32(((R.esi + 0x336) | 0) >>> 0, (R.ecx >>> 0)); // 936ccf: mov dword ptr [esi + 0x336], ecx
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 936cd5: movsx eax, dx
        R.m.w32(((R.esi + 0x33a) | 0) >>> 0, (R.eax >>> 0)); // 936cd8: mov dword ptr [esi + 0x33a], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2de) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 936cde: mov ax, word ptr [esi + 0x2de]
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 936ce5: movsx ecx, ax
        R.m.w32(((R.esi + 0x33e) | 0) >>> 0, (R.ecx >>> 0)); // 936ce8: mov dword ptr [esi + 0x33e], ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x2e0) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 936cee: mov cx, word ptr [esi + 0x2e0]
        R.ebx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 936cf5: movsx ebx, cx
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 936cf8: cmp cx, ax
        R.m.w32(((R.esi + 0x342) | 0) >>> 0, (R.ebx >>> 0)); // 936cfb: mov dword ptr [esi + 0x342], ebx
        if (!R.cLE) { pc = 0x936d15; continue; } // 936d01: jg 0x936d15
        pc = 0x936d03; continue;
      case 0x936d03:
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 936d03: cmp ax, dx
        if (!R.cLE) { pc = 0x936d15; continue; } // 936d06: jg 0x936d15
        pc = 0x936d08; continue;
      case 0x936d08:
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x2da) | 0) >>> 0), 16); // 936d08: cmp dx, word ptr [esi + 0x2da]
        if (!R.cLE) { pc = 0x936d15; continue; } // 936d0f: jg 0x936d15
        pc = 0x936d11; continue;
      case 0x936d11:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 936d11: xor eax, eax
        pc = 0x936d1a; continue; // 936d13: jmp 0x936d1a
      case 0x936d15:
        R.eax = (0x1) | 0; // 936d15: mov eax, 1
        pc = 0x936d1a; continue;
      case 0x936d1a:
        R.edx = (((R.esi + 0x38a) | 0)) | 0; // 936d1a: lea edx, [esi + 0x38a]
        R.m.w32(((R.esi + 0x346) | 0) >>> 0, (R.eax >>> 0)); // 936d20: mov dword ptr [esi + 0x346], eax
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 936d26: xor ebx, ebx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 936d28: mov dword ptr [esp + 0x10], edx
        pc = 0x936d2c; continue;
      case 0x936d2c:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 936d2c: mov edx, dword ptr [esp + 0x10]
        R.eax = (((R.ebx + 0x48) | 0)) | 0; // 936d30: lea eax, [ebx + 0x48]
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 936d33: movsx ecx, ax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 936d36: mov ax, word ptr [edx]
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 936d39: mov edx, dword ptr [esp + 0x24]
        R.m.w16(((R.esi + R.ecx * 2 + 0x1dc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 936d3d: mov word ptr [esi + ecx*2 + 0x1dc], ax
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 936d45: test edx, edx
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 936d47: movsx eax, ax
        if (R.zf) { pc = 0x936d6c; continue; } // 936d4a: je 0x936d6c
        pc = 0x936d4c; continue;
      case 0x936d4c:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 936d4c: test eax, eax
        if (R.zf) { pc = 0x936d6c; continue; } // 936d4e: je 0x936d6c
        pc = 0x936d50; continue;
      case 0x936d50:
        { const p = BigInt(((R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 936d50: imul eax, dword ptr [esp + 0x18]
        R.eax = (R.add((R.eax >>> 0), R.m.u32(((R.esp + 0x20) | 0) >>> 0), 32)) | 0; // 936d55: add eax, dword ptr [esp + 0x20]
        R.edx = R.eax < 0 ? -1 : 0; // 936d59: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.edi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 936d5a: idiv edi
        R.sub((R.eax >>> 0), 0x21, 32); // 936d5c: cmp eax, 0x21
        if (!R.cL) { pc = 0x936d66; continue; } // 936d5f: jge 0x936d66
        pc = 0x936d61; continue;
      case 0x936d61:
        R.eax = (0x21) | 0; // 936d61: mov eax, 0x21
        pc = 0x936d66; continue;
      case 0x936d66:
        R.edx = (((R.esi + 0x5c) | 0)) | 0; // 936d66: lea edx, [esi + 0x5c]
        R.m.w32(((R.edx + R.ecx * 4) | 0) >>> 0, (R.eax >>> 0)); // 936d69: mov dword ptr [edx + ecx*4], eax
        pc = 0x936d6c; continue;
      case 0x936d6c:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 936d6c: mov ecx, dword ptr [esp + 0x10]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 936d70: inc ebx
        R.ecx = (R.add((R.ecx >>> 0), 0x2, 32)) | 0; // 936d71: add ecx, 2
        R.sub((R.ebx >>> 0), 0xc, 32); // 936d74: cmp ebx, 0xc
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 936d77: mov dword ptr [esp + 0x10], ecx
        if (R.cL) { pc = 0x936d2c; continue; } // 936d7b: jl 0x936d2c
        pc = 0x936d7d; continue;
      case 0x936d7d:
        R.eax = (R.m.u32(((R.esi + 0x17c) | 0) >>> 0)) | 0; // 936d7d: mov eax, dword ptr [esi + 0x17c]
        R.ebx = (((R.esi + 0x5c) | 0)) | 0; // 936d83: lea ebx, [esi + 0x5c]
        R.ecx = (0x1) | 0; // 936d86: mov ecx, 1
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 936d8b: mov dword ptr [esp + 0x10], eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 936d8f: mov dword ptr [esp + 0x14], ecx
        pc = 0x936d93; continue;
      case 0x936d93:
        R.edx = (((R.ecx + 0x48) | 0)) | 0; // 936d93: lea edx, [ecx + 0x48]
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 936d96: movsx edx, dx
        R.eax = (R.m.u32(((R.ebx + R.edx * 4) | 0) >>> 0)) | 0; // 936d99: mov eax, dword ptr [ebx + edx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 936d9c: test eax, eax
        if (R.zf) { pc = 0x936dbc; continue; } // 936d9e: je 0x936dbc
        pc = 0x936da0; continue;
      case 0x936da0:
        R.ecx = ((R.eax >>> 0)) | 0; // 936da0: mov ecx, eax
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 936da2: mov eax, dword ptr [esp + 0x10]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 936da6: sub eax, ecx
        if (!R.sf) { pc = 0x936dac; continue; } // 936da8: jns 0x936dac
        pc = 0x936daa; continue;
      case 0x936daa:
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 936daa: neg eax
        pc = 0x936dac; continue;
      case 0x936dac:
        R.sub((R.eax >>> 0), 0x20, 32); // 936dac: cmp eax, 0x20
        if (!R.cLE) { pc = 0x936db5; continue; } // 936daf: jg 0x936db5
        pc = 0x936db1; continue;
      case 0x936db1:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 936db1: mov ecx, dword ptr [esp + 0x10]
        pc = 0x936db5; continue;
      case 0x936db5:
        R.m.w32(((R.ebx + R.edx * 4) | 0) >>> 0, (R.ecx >>> 0)); // 936db5: mov dword ptr [ebx + edx*4], ecx
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 936db8: mov ecx, dword ptr [esp + 0x14]
        pc = 0x936dbc; continue;
      case 0x936dbc:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 936dbc: inc ecx
        R.sub((R.ecx >>> 0), 0xc, 32); // 936dbd: cmp ecx, 0xc
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 936dc0: mov dword ptr [esp + 0x14], ecx
        if (R.cL) { pc = 0x936d93; continue; } // 936dc4: jl 0x936d93
        pc = 0x936dc6; continue;
      case 0x936dc6:
        R.eax = (((R.esi + 0x3a2) | 0)) | 0; // 936dc6: lea eax, [esi + 0x3a2]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 936dcc: xor ebx, ebx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 936dce: mov dword ptr [esp + 0x10], eax
        pc = 0x936dd2; continue;
      case 0x936dd2:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 936dd2: mov edx, dword ptr [esp + 0x10]
        R.ecx = (((R.ebx + 0x54) | 0)) | 0; // 936dd6: lea ecx, [ebx + 0x54]
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 936dd9: movsx ecx, cx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 936ddc: mov ax, word ptr [edx]
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 936ddf: mov edx, dword ptr [esp + 0x24]
        R.m.w16(((R.esi + R.ecx * 2 + 0x1dc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 936de3: mov word ptr [esi + ecx*2 + 0x1dc], ax
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 936deb: test edx, edx
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 936ded: movsx eax, ax
        if (R.zf) { pc = 0x936e10; continue; } // 936df0: je 0x936e10
        pc = 0x936df2; continue;
      case 0x936df2:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 936df2: test eax, eax
        if (R.zf) { pc = 0x936e10; continue; } // 936df4: je 0x936e10
        pc = 0x936df6; continue;
      case 0x936df6:
        { const p = BigInt((((R.ebp >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 936df6: imul eax, ebp
        R.eax = (R.add((R.eax >>> 0), R.m.u32(((R.esp + 0x20) | 0) >>> 0), 32)) | 0; // 936df9: add eax, dword ptr [esp + 0x20]
        R.edx = R.eax < 0 ? -1 : 0; // 936dfd: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.edi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 936dfe: idiv edi
        R.sub((R.eax >>> 0), 0x21, 32); // 936e00: cmp eax, 0x21
        if (!R.cL) { pc = 0x936e0a; continue; } // 936e03: jge 0x936e0a
        pc = 0x936e05; continue;
      case 0x936e05:
        R.eax = (0x21) | 0; // 936e05: mov eax, 0x21
        pc = 0x936e0a; continue;
      case 0x936e0a:
        R.edx = (((R.esi + 0x5c) | 0)) | 0; // 936e0a: lea edx, [esi + 0x5c]
        R.m.w32(((R.edx + R.ecx * 4) | 0) >>> 0, (R.eax >>> 0)); // 936e0d: mov dword ptr [edx + ecx*4], eax
        pc = 0x936e10; continue;
      case 0x936e10:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 936e10: mov ecx, dword ptr [esp + 0x10]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 936e14: inc ebx
        R.ecx = (R.add((R.ecx >>> 0), 0x2, 32)) | 0; // 936e15: add ecx, 2
        R.sub((R.ebx >>> 0), 0xc, 32); // 936e18: cmp ebx, 0xc
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 936e1b: mov dword ptr [esp + 0x10], ecx
        if (R.cL) { pc = 0x936dd2; continue; } // 936e1f: jl 0x936dd2
        pc = 0x936e21; continue;
      case 0x936e21:
        R.ebp = (R.m.u32(((R.esi + 0x1ac) | 0) >>> 0)) | 0; // 936e21: mov ebp, dword ptr [esi + 0x1ac]
        R.edx = (((R.esi + 0x5c) | 0)) | 0; // 936e27: lea edx, [esi + 0x5c]
        R.ebx = (0x1) | 0; // 936e2a: mov ebx, 1
        pc = 0x936e2f; continue;
      case 0x936e2f:
        R.eax = (((R.ebx + 0x54) | 0)) | 0; // 936e2f: lea eax, [ebx + 0x54]
        R.edi = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 936e32: movsx edi, ax
        R.eax = (R.m.u32(((R.edx + R.edi * 4) | 0) >>> 0)) | 0; // 936e35: mov eax, dword ptr [edx + edi*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 936e38: test eax, eax
        if (R.zf) { pc = 0x936e50; continue; } // 936e3a: je 0x936e50
        pc = 0x936e3c; continue;
      case 0x936e3c:
        R.ecx = ((R.eax >>> 0)) | 0; // 936e3c: mov ecx, eax
        R.eax = ((R.ebp >>> 0)) | 0; // 936e3e: mov eax, ebp
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 936e40: sub eax, ecx
        if (!R.sf) { pc = 0x936e46; continue; } // 936e42: jns 0x936e46
        pc = 0x936e44; continue;
      case 0x936e44:
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 936e44: neg eax
        pc = 0x936e46; continue;
      case 0x936e46:
        R.sub((R.eax >>> 0), 0x20, 32); // 936e46: cmp eax, 0x20
        if (!R.cLE) { pc = 0x936e4d; continue; } // 936e49: jg 0x936e4d
        pc = 0x936e4b; continue;
      case 0x936e4b:
        R.ecx = ((R.ebp >>> 0)) | 0; // 936e4b: mov ecx, ebp
        pc = 0x936e4d; continue;
      case 0x936e4d:
        R.m.w32(((R.edx + R.edi * 4) | 0) >>> 0, (R.ecx >>> 0)); // 936e4d: mov dword ptr [edx + edi*4], ecx
        pc = 0x936e50; continue;
      case 0x936e50:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 936e50: inc ebx
        R.sub((R.ebx >>> 0), 0xc, 32); // 936e51: cmp ebx, 0xc
        if (R.cL) { pc = 0x936e2f; continue; } // 936e54: jl 0x936e2f
        pc = 0x936e56; continue;
      case 0x936e56:
        R.edi = (R.m.u32(((R.edx + 0x120) | 0) >>> 0)) | 0; // 936e56: mov edi, dword ptr [edx + 0x120]
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 936e5c: mov eax, dword ptr [esp + 0x28]
        R.sub((R.edi >>> 0), 0x60, 32); // 936e60: cmp edi, 0x60
        R.edi = (R.pop()) | 0; // 936e63: pop edi
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 936e64: setl cl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 936e67: mov byte ptr [eax], cl
        R.ecx = (R.m.u32(((R.esi + 0x448) | 0) >>> 0)) | 0; // 936e69: mov ecx, dword ptr [esi + 0x448]
        R.esi = (R.pop()) | 0; // 936e6f: pop esi
        R.ebp = (R.pop()) | 0; // 936e70: pop ebp
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 936e71: test ecx, ecx
        R.ebx = (R.pop()) | 0; // 936e73: pop ebx
        if (R.zf) { pc = 0x936e79; continue; } // 936e74: je 0x936e79
        pc = 0x936e76; continue;
      case 0x936e76:
        R.m.w8(((R.eax) | 0) >>> 0, 0x0); // 936e76: mov byte ptr [eax], 0
        pc = 0x936e79; continue;
      case 0x936e79:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 936e79: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 936e7b: add esp, 0xc
        return R.ret(0); // 936e7e: ret 
      default: throw new Error(`f_936930: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
