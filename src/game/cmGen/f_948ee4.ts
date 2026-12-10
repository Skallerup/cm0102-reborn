// 0x948ee4 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9491ed=0, 94929e=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_948ee4(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x948ee4;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x948ee4:
        R.push((R.ebp >>> 0)); // 948ee4: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 948ee5: mov ebp, esp
        R.esp = (R.sub((R.esp >>> 0), 0x14, 32)) | 0; // 948ee7: sub esp, 0x14
        R.eax = (R.m.u32(((0xde43f4) | 0) >>> 0)) | 0; // 948eea: mov eax, dword ptr [0xde43f4]
        R.edx = (R.m.u32(((0xde43f8) | 0) >>> 0)) | 0; // 948eef: mov edx, dword ptr [0xde43f8]
        R.push((R.ebx >>> 0)); // 948ef5: push ebx
        R.push((R.esi >>> 0)); // 948ef6: push esi
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 948ef7: lea eax, [eax + eax*4]
        R.push((R.edi >>> 0)); // 948efa: push edi
        R.edi = (((R.edx + R.eax * 4) | 0)) | 0; // 948efb: lea edi, [edx + eax*4]
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 948efe: mov eax, dword ptr [ebp + 8]
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, (R.edi >>> 0)); // 948f01: mov dword ptr [ebp - 4], edi
        R.ecx = (((R.eax + 0x17) | 0)) | 0; // 948f04: lea ecx, [eax + 0x17]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xfffffff0, 32)) | 0; // 948f07: and ecx, 0xfffffff0
        R.m.w32(((R.ebp + -0x10) | 0) >>> 0, (R.ecx >>> 0)); // 948f0a: mov dword ptr [ebp - 0x10], ecx
        R.ecx = (R.sar((R.ecx >>> 0), 0x4, 32)) | 0; // 948f0d: sar ecx, 4
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 948f10: dec ecx
        R.sub((R.ecx >>> 0), 0x20, 32); // 948f11: cmp ecx, 0x20
        if (!R.cL) { pc = 0x948f24; continue; } // 948f14: jge 0x948f24
        pc = 0x948f16; continue;
      case 0x948f16:
        R.esi = (R.logic((R.esi >>> 0) | 0xffffffff, 32)) | 0; // 948f16: or esi, 0xffffffff
        R.esi = (R.shr((R.esi >>> 0), ((R.ecx >>> 0) & 0xff), 32)) | 0; // 948f19: shr esi, cl
        R.m.w32(((R.ebp + -0x8) | 0) >>> 0, R.logic(R.m.u32(((R.ebp + -0x8) | 0) >>> 0) | 0xffffffff, 32)); // 948f1b: or dword ptr [ebp - 8], 0xffffffff
        R.m.w32(((R.ebp + -0xc) | 0) >>> 0, (R.esi >>> 0)); // 948f1f: mov dword ptr [ebp - 0xc], esi
        pc = 0x948f34; continue; // 948f22: jmp 0x948f34
      case 0x948f24:
        R.ecx = (R.add((R.ecx >>> 0), 0xffffffe0, 32)) | 0; // 948f24: add ecx, -0x20
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 948f27: or eax, 0xffffffff
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 948f2a: xor esi, esi
        R.eax = (R.shr((R.eax >>> 0), ((R.ecx >>> 0) & 0xff), 32)) | 0; // 948f2c: shr eax, cl
        R.m.w32(((R.ebp + -0xc) | 0) >>> 0, (R.esi >>> 0)); // 948f2e: mov dword ptr [ebp - 0xc], esi
        R.m.w32(((R.ebp + -0x8) | 0) >>> 0, (R.eax >>> 0)); // 948f31: mov dword ptr [ebp - 8], eax
        pc = 0x948f34; continue;
      case 0x948f34:
        R.eax = (R.m.u32(((0xde43ec) | 0) >>> 0)) | 0; // 948f34: mov eax, dword ptr [0xde43ec]
        R.ebx = ((R.eax >>> 0)) | 0; // 948f39: mov ebx, eax
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 948f3b: cmp ebx, edi
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.ebx >>> 0)); // 948f3d: mov dword ptr [ebp + 8], ebx
        if (!R.cf) { pc = 0x948f5b; continue; } // 948f40: jae 0x948f5b
        pc = 0x948f42; continue;
      case 0x948f42:
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 948f42: mov ecx, dword ptr [ebx + 4]
        R.edi = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 948f45: mov edi, dword ptr [ebx]
        R.ecx = (R.logic((R.ecx >>> 0) & R.m.u32(((R.ebp + -0x8) | 0) >>> 0), 32)) | 0; // 948f47: and ecx, dword ptr [ebp - 8]
        R.edi = (R.logic((R.edi >>> 0) & (R.esi >>> 0), 32)) | 0; // 948f4a: and edi, esi
        R.ecx = (R.logic((R.ecx >>> 0) | (R.edi >>> 0), 32)) | 0; // 948f4c: or ecx, edi
        if (!R.zf) { pc = 0x948f5b; continue; } // 948f4e: jne 0x948f5b
        pc = 0x948f50; continue;
      case 0x948f50:
        R.ebx = (R.add((R.ebx >>> 0), 0x14, 32)) | 0; // 948f50: add ebx, 0x14
        R.sub((R.ebx >>> 0), R.m.u32(((R.ebp + -0x4) | 0) >>> 0), 32); // 948f53: cmp ebx, dword ptr [ebp - 4]
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.ebx >>> 0)); // 948f56: mov dword ptr [ebp + 8], ebx
        if (R.cf) { pc = 0x948f42; continue; } // 948f59: jb 0x948f42
        pc = 0x948f5b; continue;
      case 0x948f5b:
        R.sub((R.ebx >>> 0), R.m.u32(((R.ebp + -0x4) | 0) >>> 0), 32); // 948f5b: cmp ebx, dword ptr [ebp - 4]
        if (!R.zf) { pc = 0x948fd9; continue; } // 948f5e: jne 0x948fd9
        pc = 0x948f60; continue;
      case 0x948f60:
        R.ebx = ((R.edx >>> 0)) | 0; // 948f60: mov ebx, edx
        pc = 0x948f62; continue;
      case 0x948f62:
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 948f62: cmp ebx, eax
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.ebx >>> 0)); // 948f64: mov dword ptr [ebp + 8], ebx
        if (!R.cf) { pc = 0x948f7e; continue; } // 948f67: jae 0x948f7e
        pc = 0x948f69; continue;
      case 0x948f69:
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 948f69: mov ecx, dword ptr [ebx + 4]
        R.edi = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 948f6c: mov edi, dword ptr [ebx]
        R.ecx = (R.logic((R.ecx >>> 0) & R.m.u32(((R.ebp + -0x8) | 0) >>> 0), 32)) | 0; // 948f6e: and ecx, dword ptr [ebp - 8]
        R.edi = (R.logic((R.edi >>> 0) & (R.esi >>> 0), 32)) | 0; // 948f71: and edi, esi
        R.ecx = (R.logic((R.ecx >>> 0) | (R.edi >>> 0), 32)) | 0; // 948f73: or ecx, edi
        if (!R.zf) { pc = 0x948f7c; continue; } // 948f75: jne 0x948f7c
        pc = 0x948f77; continue;
      case 0x948f77:
        R.ebx = (R.add((R.ebx >>> 0), 0x14, 32)) | 0; // 948f77: add ebx, 0x14
        pc = 0x948f62; continue; // 948f7a: jmp 0x948f62
      case 0x948f7c:
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 948f7c: cmp ebx, eax
        pc = 0x948f7e; continue;
      case 0x948f7e:
        if (!R.zf) { pc = 0x948fd9; continue; } // 948f7e: jne 0x948fd9
        pc = 0x948f80; continue;
      case 0x948f80:
        R.sub((R.ebx >>> 0), R.m.u32(((R.ebp + -0x4) | 0) >>> 0), 32); // 948f80: cmp ebx, dword ptr [ebp - 4]
        if (!R.cf) { pc = 0x948f96; continue; } // 948f83: jae 0x948f96
        pc = 0x948f85; continue;
      case 0x948f85:
        R.sub(R.m.u32(((R.ebx + 0x8) | 0) >>> 0), 0x0, 32); // 948f85: cmp dword ptr [ebx + 8], 0
        if (!R.zf) { pc = 0x948f93; continue; } // 948f89: jne 0x948f93
        pc = 0x948f8b; continue;
      case 0x948f8b:
        R.ebx = (R.add((R.ebx >>> 0), 0x14, 32)) | 0; // 948f8b: add ebx, 0x14
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.ebx >>> 0)); // 948f8e: mov dword ptr [ebp + 8], ebx
        pc = 0x948f80; continue; // 948f91: jmp 0x948f80
      case 0x948f93:
        R.sub((R.ebx >>> 0), R.m.u32(((R.ebp + -0x4) | 0) >>> 0), 32); // 948f93: cmp ebx, dword ptr [ebp - 4]
        pc = 0x948f96; continue;
      case 0x948f96:
        if (!R.zf) { pc = 0x948fbe; continue; } // 948f96: jne 0x948fbe
        pc = 0x948f98; continue;
      case 0x948f98:
        R.ebx = ((R.edx >>> 0)) | 0; // 948f98: mov ebx, edx
        pc = 0x948f9a; continue;
      case 0x948f9a:
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 948f9a: cmp ebx, eax
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.ebx >>> 0)); // 948f9c: mov dword ptr [ebp + 8], ebx
        if (!R.cf) { pc = 0x948fae; continue; } // 948f9f: jae 0x948fae
        pc = 0x948fa1; continue;
      case 0x948fa1:
        R.sub(R.m.u32(((R.ebx + 0x8) | 0) >>> 0), 0x0, 32); // 948fa1: cmp dword ptr [ebx + 8], 0
        if (!R.zf) { pc = 0x948fac; continue; } // 948fa5: jne 0x948fac
        pc = 0x948fa7; continue;
      case 0x948fa7:
        R.ebx = (R.add((R.ebx >>> 0), 0x14, 32)) | 0; // 948fa7: add ebx, 0x14
        pc = 0x948f9a; continue; // 948faa: jmp 0x948f9a
      case 0x948fac:
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 948fac: cmp ebx, eax
        pc = 0x948fae; continue;
      case 0x948fae:
        if (!R.zf) { pc = 0x948fbe; continue; } // 948fae: jne 0x948fbe
        pc = 0x948fb0; continue;
      case 0x948fb0:
        R.call(0x9491ed, { n: 0, thisEcx: false, calleeClean: false }); // 948fb0: call 0x9491ed
        R.ebx = ((R.eax >>> 0)) | 0; // 948fb5: mov ebx, eax
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 948fb7: test ebx, ebx
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.ebx >>> 0)); // 948fb9: mov dword ptr [ebp + 8], ebx
        if (R.zf) { pc = 0x948fd2; continue; } // 948fbc: je 0x948fd2
        pc = 0x948fbe; continue;
      case 0x948fbe:
        R.push((R.ebx >>> 0)); // 948fbe: push ebx
        R.call(0x94929e, { n: 0, thisEcx: true, calleeClean: false }); // 948fbf: call 0x94929e
        R.ecx = (R.pop()) | 0; // 948fc4: pop ecx
        R.ecx = (R.m.u32(((R.ebx + 0x10) | 0) >>> 0)) | 0; // 948fc5: mov ecx, dword ptr [ebx + 0x10]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 948fc8: mov dword ptr [ecx], eax
        R.eax = (R.m.u32(((R.ebx + 0x10) | 0) >>> 0)) | 0; // 948fca: mov eax, dword ptr [ebx + 0x10]
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), 0xffffffff, 32); // 948fcd: cmp dword ptr [eax], -1
        if (!R.zf) { pc = 0x948fd9; continue; } // 948fd0: jne 0x948fd9
        pc = 0x948fd2; continue;
      case 0x948fd2:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 948fd2: xor eax, eax
        pc = 0x9491e8; continue; // 948fd4: jmp 0x9491e8
      case 0x948fd9:
        R.m.w32(((0xde43ec) | 0) >>> 0, (R.ebx >>> 0)); // 948fd9: mov dword ptr [0xde43ec], ebx
        R.eax = (R.m.u32(((R.ebx + 0x10) | 0) >>> 0)) | 0; // 948fdf: mov eax, dword ptr [ebx + 0x10]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 948fe2: mov edx, dword ptr [eax]
        R.sub((R.edx >>> 0), 0xffffffff, 32); // 948fe4: cmp edx, -1
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, (R.edx >>> 0)); // 948fe7: mov dword ptr [ebp - 4], edx
        if (R.zf) { pc = 0x949000; continue; } // 948fea: je 0x949000
        pc = 0x948fec; continue;
      case 0x948fec:
        R.ecx = (R.m.u32(((R.eax + R.edx * 4 + 0xc4) | 0) >>> 0)) | 0; // 948fec: mov ecx, dword ptr [eax + edx*4 + 0xc4]
        R.edi = (R.m.u32(((R.eax + R.edx * 4 + 0x44) | 0) >>> 0)) | 0; // 948ff3: mov edi, dword ptr [eax + edx*4 + 0x44]
        R.ecx = (R.logic((R.ecx >>> 0) & R.m.u32(((R.ebp + -0x8) | 0) >>> 0), 32)) | 0; // 948ff7: and ecx, dword ptr [ebp - 8]
        R.edi = (R.logic((R.edi >>> 0) & (R.esi >>> 0), 32)) | 0; // 948ffa: and edi, esi
        R.ecx = (R.logic((R.ecx >>> 0) | (R.edi >>> 0), 32)) | 0; // 948ffc: or ecx, edi
        if (!R.zf) { pc = 0x949037; continue; } // 948ffe: jne 0x949037
        pc = 0x949000; continue;
      case 0x949000:
        R.edx = (R.m.u32(((R.eax + 0xc4) | 0) >>> 0)) | 0; // 949000: mov edx, dword ptr [eax + 0xc4]
        R.esi = (R.m.u32(((R.eax + 0x44) | 0) >>> 0)) | 0; // 949006: mov esi, dword ptr [eax + 0x44]
        R.edx = (R.logic((R.edx >>> 0) & R.m.u32(((R.ebp + -0x8) | 0) >>> 0), 32)) | 0; // 949009: and edx, dword ptr [ebp - 8]
        R.esi = (R.logic((R.esi >>> 0) & R.m.u32(((R.ebp + -0xc) | 0) >>> 0), 32)) | 0; // 94900c: and esi, dword ptr [ebp - 0xc]
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, R.logic(R.m.u32(((R.ebp + -0x4) | 0) >>> 0) & 0x0, 32)); // 94900f: and dword ptr [ebp - 4], 0
        R.ecx = (((R.eax + 0x44) | 0)) | 0; // 949013: lea ecx, [eax + 0x44]
        R.edx = (R.logic((R.edx >>> 0) | (R.esi >>> 0), 32)) | 0; // 949016: or edx, esi
        R.esi = (R.m.u32(((R.ebp + -0xc) | 0) >>> 0)) | 0; // 949018: mov esi, dword ptr [ebp - 0xc]
        if (!R.zf) { pc = 0x949034; continue; } // 94901b: jne 0x949034
        pc = 0x94901d; continue;
      case 0x94901d:
        R.edx = (R.m.u32(((R.ecx + 0x84) | 0) >>> 0)) | 0; // 94901d: mov edx, dword ptr [ecx + 0x84]
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, R.incdec(R.m.u32(((R.ebp + -0x4) | 0) >>> 0), 1, 32)); // 949023: inc dword ptr [ebp - 4]
        R.edx = (R.logic((R.edx >>> 0) & R.m.u32(((R.ebp + -0x8) | 0) >>> 0), 32)) | 0; // 949026: and edx, dword ptr [ebp - 8]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 949029: add ecx, 4
        R.edi = ((R.esi >>> 0)) | 0; // 94902c: mov edi, esi
        R.edi = (R.logic((R.edi >>> 0) & R.m.u32(((R.ecx) | 0) >>> 0), 32)) | 0; // 94902e: and edi, dword ptr [ecx]
        R.edx = (R.logic((R.edx >>> 0) | (R.edi >>> 0), 32)) | 0; // 949030: or edx, edi
        if (R.zf) { pc = 0x94901d; continue; } // 949032: je 0x94901d
        pc = 0x949034; continue;
      case 0x949034:
        R.edx = (R.m.u32(((R.ebp + -0x4) | 0) >>> 0)) | 0; // 949034: mov edx, dword ptr [ebp - 4]
        pc = 0x949037; continue;
      case 0x949037:
        R.ecx = ((R.edx >>> 0)) | 0; // 949037: mov ecx, edx
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 949039: xor edi, edi
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt(516); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 94903b: imul ecx, ecx, 0x204
        R.ecx = (((R.ecx + R.eax + 0x144) | 0)) | 0; // 949041: lea ecx, [ecx + eax + 0x144]
        R.m.w32(((R.ebp + -0xc) | 0) >>> 0, (R.ecx >>> 0)); // 949048: mov dword ptr [ebp - 0xc], ecx
        R.ecx = (R.m.u32(((R.eax + R.edx * 4 + 0x44) | 0) >>> 0)) | 0; // 94904b: mov ecx, dword ptr [eax + edx*4 + 0x44]
        R.ecx = (R.logic((R.ecx >>> 0) & (R.esi >>> 0), 32)) | 0; // 94904f: and ecx, esi
        if (!R.zf) { pc = 0x949060; continue; } // 949051: jne 0x949060
        pc = 0x949053; continue;
      case 0x949053:
        R.ecx = (R.m.u32(((R.eax + R.edx * 4 + 0xc4) | 0) >>> 0)) | 0; // 949053: mov ecx, dword ptr [eax + edx*4 + 0xc4]
        R.push(0x20); // 94905a: push 0x20
        R.ecx = (R.logic((R.ecx >>> 0) & R.m.u32(((R.ebp + -0x8) | 0) >>> 0), 32)) | 0; // 94905c: and ecx, dword ptr [ebp - 8]
        R.edi = (R.pop()) | 0; // 94905f: pop edi
        pc = 0x949060; continue;
      case 0x949060:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 949060: test ecx, ecx
        if (R.cL) { pc = 0x949069; continue; } // 949062: jl 0x949069
        pc = 0x949064; continue;
      case 0x949064:
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 949064: shl ecx, 1
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 949066: inc edi
        pc = 0x949060; continue; // 949067: jmp 0x949060
      case 0x949069:
        R.ecx = (R.m.u32(((R.ebp + -0xc) | 0) >>> 0)) | 0; // 949069: mov ecx, dword ptr [ebp - 0xc]
        R.edx = (R.m.u32(((R.ecx + R.edi * 8 + 0x4) | 0) >>> 0)) | 0; // 94906c: mov edx, dword ptr [ecx + edi*8 + 4]
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 949070: mov ecx, dword ptr [edx]
        R.ecx = (R.sub((R.ecx >>> 0), R.m.u32(((R.ebp + -0x10) | 0) >>> 0), 32)) | 0; // 949072: sub ecx, dword ptr [ebp - 0x10]
        R.esi = ((R.ecx >>> 0)) | 0; // 949075: mov esi, ecx
        R.m.w32(((R.ebp + -0x8) | 0) >>> 0, (R.ecx >>> 0)); // 949077: mov dword ptr [ebp - 8], ecx
        R.esi = (R.sar((R.esi >>> 0), 0x4, 32)) | 0; // 94907a: sar esi, 4
        R.esi = (R.incdec((R.esi >>> 0), -1, 32)) | 0; // 94907d: dec esi
        R.sub((R.esi >>> 0), 0x3f, 32); // 94907e: cmp esi, 0x3f
        if (R.cLE) { pc = 0x949086; continue; } // 949081: jle 0x949086
        pc = 0x949083; continue;
      case 0x949083:
        R.push(0x3f); // 949083: push 0x3f
        R.esi = (R.pop()) | 0; // 949085: pop esi
        pc = 0x949086; continue;
      case 0x949086:
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 949086: cmp esi, edi
        if (R.zf) { pc = 0x94919b; continue; } // 949088: je 0x94919b
        pc = 0x94908e; continue;
      case 0x94908e:
        R.ecx = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 94908e: mov ecx, dword ptr [edx + 4]
        R.sub((R.ecx >>> 0), R.m.u32(((R.edx + 0x8) | 0) >>> 0), 32); // 949091: cmp ecx, dword ptr [edx + 8]
        if (!R.zf) { pc = 0x9490f7; continue; } // 949094: jne 0x9490f7
        pc = 0x949096; continue;
      case 0x949096:
        R.sub((R.edi >>> 0), 0x20, 32); // 949096: cmp edi, 0x20
        if (!R.cL) { pc = 0x9490c6; continue; } // 949099: jge 0x9490c6
        pc = 0x94909b; continue;
      case 0x94909b:
        R.ebx = (0x80000000) | 0; // 94909b: mov ebx, 0x80000000
        R.ecx = ((R.edi >>> 0)) | 0; // 9490a0: mov ecx, edi
        R.ebx = (R.shr((R.ebx >>> 0), ((R.ecx >>> 0) & 0xff), 32)) | 0; // 9490a2: shr ebx, cl
        R.ecx = (R.m.u32(((R.ebp + -0x4) | 0) >>> 0)) | 0; // 9490a4: mov ecx, dword ptr [ebp - 4]
        R.edi = (((R.eax + R.edi + 0x4) | 0)) | 0; // 9490a7: lea edi, [eax + edi + 4]
        R.ebx = (~(R.ebx >>> 0)) | 0; // 9490ab: not ebx
        R.m.w32(((R.ebp + -0x14) | 0) >>> 0, (R.ebx >>> 0)); // 9490ad: mov dword ptr [ebp - 0x14], ebx
        R.ebx = (R.logic((R.ebx >>> 0) & R.m.u32(((R.eax + R.ecx * 4 + 0x44) | 0) >>> 0), 32)) | 0; // 9490b0: and ebx, dword ptr [eax + ecx*4 + 0x44]
        R.m.w32(((R.eax + R.ecx * 4 + 0x44) | 0) >>> 0, (R.ebx >>> 0)); // 9490b4: mov dword ptr [eax + ecx*4 + 0x44], ebx
        R.m.w8(((R.edi) | 0) >>> 0, R.incdec(R.m.u8(((R.edi) | 0) >>> 0), -1, 8)); // 9490b8: dec byte ptr [edi]
        if (!R.zf) { pc = 0x9490f4; continue; } // 9490ba: jne 0x9490f4
        pc = 0x9490bc; continue;
      case 0x9490bc:
        R.ebx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 9490bc: mov ebx, dword ptr [ebp + 8]
        R.ecx = (R.m.u32(((R.ebp + -0x14) | 0) >>> 0)) | 0; // 9490bf: mov ecx, dword ptr [ebp - 0x14]
        R.m.w32(((R.ebx) | 0) >>> 0, R.logic(R.m.u32(((R.ebx) | 0) >>> 0) & (R.ecx >>> 0), 32)); // 9490c2: and dword ptr [ebx], ecx
        pc = 0x9490f7; continue; // 9490c4: jmp 0x9490f7
      case 0x9490c6:
        R.ecx = (((R.edi + -0x20) | 0)) | 0; // 9490c6: lea ecx, [edi - 0x20]
        R.ebx = (0x80000000) | 0; // 9490c9: mov ebx, 0x80000000
        R.ebx = (R.shr((R.ebx >>> 0), ((R.ecx >>> 0) & 0xff), 32)) | 0; // 9490ce: shr ebx, cl
        R.ecx = (R.m.u32(((R.ebp + -0x4) | 0) >>> 0)) | 0; // 9490d0: mov ecx, dword ptr [ebp - 4]
        R.edi = (((R.eax + R.edi + 0x4) | 0)) | 0; // 9490d3: lea edi, [eax + edi + 4]
        R.ecx = (((R.eax + R.ecx * 4 + 0xc4) | 0)) | 0; // 9490d7: lea ecx, [eax + ecx*4 + 0xc4]
        R.ebx = (~(R.ebx >>> 0)) | 0; // 9490de: not ebx
        R.m.w32(((R.ecx) | 0) >>> 0, R.logic(R.m.u32(((R.ecx) | 0) >>> 0) & (R.ebx >>> 0), 32)); // 9490e0: and dword ptr [ecx], ebx
        R.m.w8(((R.edi) | 0) >>> 0, R.incdec(R.m.u8(((R.edi) | 0) >>> 0), -1, 8)); // 9490e2: dec byte ptr [edi]
        R.m.w32(((R.ebp + -0x14) | 0) >>> 0, (R.ebx >>> 0)); // 9490e4: mov dword ptr [ebp - 0x14], ebx
        if (!R.zf) { pc = 0x9490f4; continue; } // 9490e7: jne 0x9490f4
        pc = 0x9490e9; continue;
      case 0x9490e9:
        R.ebx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 9490e9: mov ebx, dword ptr [ebp + 8]
        R.ecx = (R.m.u32(((R.ebp + -0x14) | 0) >>> 0)) | 0; // 9490ec: mov ecx, dword ptr [ebp - 0x14]
        R.m.w32(((R.ebx + 0x4) | 0) >>> 0, R.logic(R.m.u32(((R.ebx + 0x4) | 0) >>> 0) & (R.ecx >>> 0), 32)); // 9490ef: and dword ptr [ebx + 4], ecx
        pc = 0x9490f7; continue; // 9490f2: jmp 0x9490f7
      case 0x9490f4:
        R.ebx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 9490f4: mov ebx, dword ptr [ebp + 8]
        pc = 0x9490f7; continue;
      case 0x9490f7:
        R.ecx = (R.m.u32(((R.edx + 0x8) | 0) >>> 0)) | 0; // 9490f7: mov ecx, dword ptr [edx + 8]
        R.edi = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 9490fa: mov edi, dword ptr [edx + 4]
        R.sub(R.m.u32(((R.ebp + -0x8) | 0) >>> 0), 0x0, 32); // 9490fd: cmp dword ptr [ebp - 8], 0
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.edi >>> 0)); // 949101: mov dword ptr [ecx + 4], edi
        R.ecx = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 949104: mov ecx, dword ptr [edx + 4]
        R.edi = (R.m.u32(((R.edx + 0x8) | 0) >>> 0)) | 0; // 949107: mov edi, dword ptr [edx + 8]
        R.m.w32(((R.ecx + 0x8) | 0) >>> 0, (R.edi >>> 0)); // 94910a: mov dword ptr [ecx + 8], edi
        if (R.zf) { pc = 0x9491a7; continue; } // 94910d: je 0x9491a7
        pc = 0x949113; continue;
      case 0x949113:
        R.ecx = (R.m.u32(((R.ebp + -0xc) | 0) >>> 0)) | 0; // 949113: mov ecx, dword ptr [ebp - 0xc]
        R.edi = (R.m.u32(((R.ecx + R.esi * 8 + 0x4) | 0) >>> 0)) | 0; // 949116: mov edi, dword ptr [ecx + esi*8 + 4]
        R.ecx = (((R.ecx + R.esi * 8) | 0)) | 0; // 94911a: lea ecx, [ecx + esi*8]
        R.m.w32(((R.edx + 0x4) | 0) >>> 0, (R.edi >>> 0)); // 94911d: mov dword ptr [edx + 4], edi
        R.m.w32(((R.edx + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 949120: mov dword ptr [edx + 8], ecx
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 949123: mov dword ptr [ecx + 4], edx
        R.ecx = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 949126: mov ecx, dword ptr [edx + 4]
        R.m.w32(((R.ecx + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 949129: mov dword ptr [ecx + 8], edx
        R.ecx = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 94912c: mov ecx, dword ptr [edx + 4]
        R.sub((R.ecx >>> 0), R.m.u32(((R.edx + 0x8) | 0) >>> 0), 32); // 94912f: cmp ecx, dword ptr [edx + 8]
        if (!R.zf) { pc = 0x949198; continue; } // 949132: jne 0x949198
        pc = 0x949134; continue;
      case 0x949134:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.eax + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 949134: mov cl, byte ptr [esi + eax + 4]
        R.sub((R.esi >>> 0), 0x20, 32); // 949138: cmp esi, 0x20
        R.m.w8(((R.ebp + 0xb) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 94913b: mov byte ptr [ebp + 0xb], cl
        if (!R.cL) { pc = 0x949169; continue; } // 94913e: jge 0x949169
        pc = 0x949140; continue;
      case 0x949140:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 949140: inc cl
        R.sub(R.m.u8(((R.ebp + 0xb) | 0) >>> 0), 0x0, 8); // 949142: cmp byte ptr [ebp + 0xb], 0
        R.m.w8(((R.esi + R.eax + 0x4) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 949146: mov byte ptr [esi + eax + 4], cl
        if (!R.zf) { pc = 0x949157; continue; } // 94914a: jne 0x949157
        pc = 0x94914c; continue;
      case 0x94914c:
        R.edi = (0x80000000) | 0; // 94914c: mov edi, 0x80000000
        R.ecx = ((R.esi >>> 0)) | 0; // 949151: mov ecx, esi
        R.edi = (R.shr((R.edi >>> 0), ((R.ecx >>> 0) & 0xff), 32)) | 0; // 949153: shr edi, cl
        R.m.w32(((R.ebx) | 0) >>> 0, R.logic(R.m.u32(((R.ebx) | 0) >>> 0) | (R.edi >>> 0), 32)); // 949155: or dword ptr [ebx], edi
        pc = 0x949157; continue;
      case 0x949157:
        R.edi = (0x80000000) | 0; // 949157: mov edi, 0x80000000
        R.ecx = ((R.esi >>> 0)) | 0; // 94915c: mov ecx, esi
        R.edi = (R.shr((R.edi >>> 0), ((R.ecx >>> 0) & 0xff), 32)) | 0; // 94915e: shr edi, cl
        R.ecx = (R.m.u32(((R.ebp + -0x4) | 0) >>> 0)) | 0; // 949160: mov ecx, dword ptr [ebp - 4]
        R.m.w32(((R.eax + R.ecx * 4 + 0x44) | 0) >>> 0, R.logic(R.m.u32(((R.eax + R.ecx * 4 + 0x44) | 0) >>> 0) | (R.edi >>> 0), 32)); // 949163: or dword ptr [eax + ecx*4 + 0x44], edi
        pc = 0x949198; continue; // 949167: jmp 0x949198
      case 0x949169:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 949169: inc cl
        R.sub(R.m.u8(((R.ebp + 0xb) | 0) >>> 0), 0x0, 8); // 94916b: cmp byte ptr [ebp + 0xb], 0
        R.m.w8(((R.esi + R.eax + 0x4) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 94916f: mov byte ptr [esi + eax + 4], cl
        if (!R.zf) { pc = 0x949182; continue; } // 949173: jne 0x949182
        pc = 0x949175; continue;
      case 0x949175:
        R.ecx = (((R.esi + -0x20) | 0)) | 0; // 949175: lea ecx, [esi - 0x20]
        R.edi = (0x80000000) | 0; // 949178: mov edi, 0x80000000
        R.edi = (R.shr((R.edi >>> 0), ((R.ecx >>> 0) & 0xff), 32)) | 0; // 94917d: shr edi, cl
        R.m.w32(((R.ebx + 0x4) | 0) >>> 0, R.logic(R.m.u32(((R.ebx + 0x4) | 0) >>> 0) | (R.edi >>> 0), 32)); // 94917f: or dword ptr [ebx + 4], edi
        pc = 0x949182; continue;
      case 0x949182:
        R.ecx = (R.m.u32(((R.ebp + -0x4) | 0) >>> 0)) | 0; // 949182: mov ecx, dword ptr [ebp - 4]
        R.edi = (((R.eax + R.ecx * 4 + 0xc4) | 0)) | 0; // 949185: lea edi, [eax + ecx*4 + 0xc4]
        R.ecx = (((R.esi + -0x20) | 0)) | 0; // 94918c: lea ecx, [esi - 0x20]
        R.esi = (0x80000000) | 0; // 94918f: mov esi, 0x80000000
        R.esi = (R.shr((R.esi >>> 0), ((R.ecx >>> 0) & 0xff), 32)) | 0; // 949194: shr esi, cl
        R.m.w32(((R.edi) | 0) >>> 0, R.logic(R.m.u32(((R.edi) | 0) >>> 0) | (R.esi >>> 0), 32)); // 949196: or dword ptr [edi], esi
        pc = 0x949198; continue;
      case 0x949198:
        R.ecx = (R.m.u32(((R.ebp + -0x8) | 0) >>> 0)) | 0; // 949198: mov ecx, dword ptr [ebp - 8]
        pc = 0x94919b; continue;
      case 0x94919b:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 94919b: test ecx, ecx
        if (R.zf) { pc = 0x9491aa; continue; } // 94919d: je 0x9491aa
        pc = 0x94919f; continue;
      case 0x94919f:
        R.m.w32(((R.edx) | 0) >>> 0, (R.ecx >>> 0)); // 94919f: mov dword ptr [edx], ecx
        R.m.w32(((R.ecx + R.edx + -0x4) | 0) >>> 0, (R.ecx >>> 0)); // 9491a1: mov dword ptr [ecx + edx - 4], ecx
        pc = 0x9491aa; continue; // 9491a5: jmp 0x9491aa
      case 0x9491a7:
        R.ecx = (R.m.u32(((R.ebp + -0x8) | 0) >>> 0)) | 0; // 9491a7: mov ecx, dword ptr [ebp - 8]
        pc = 0x9491aa; continue;
      case 0x9491aa:
        R.esi = (R.m.u32(((R.ebp + -0x10) | 0) >>> 0)) | 0; // 9491aa: mov esi, dword ptr [ebp - 0x10]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 9491ad: add edx, ecx
        R.ecx = (((R.esi + 0x1) | 0)) | 0; // 9491af: lea ecx, [esi + 1]
        R.m.w32(((R.edx) | 0) >>> 0, (R.ecx >>> 0)); // 9491b2: mov dword ptr [edx], ecx
        R.m.w32(((R.edx + R.esi + -0x4) | 0) >>> 0, (R.ecx >>> 0)); // 9491b4: mov dword ptr [edx + esi - 4], ecx
        R.esi = (R.m.u32(((R.ebp + -0xc) | 0) >>> 0)) | 0; // 9491b8: mov esi, dword ptr [ebp - 0xc]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 9491bb: mov ecx, dword ptr [esi]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 9491bd: test ecx, ecx
        R.edi = (((R.ecx + 0x1) | 0)) | 0; // 9491bf: lea edi, [ecx + 1]
        R.m.w32(((R.esi) | 0) >>> 0, (R.edi >>> 0)); // 9491c2: mov dword ptr [esi], edi
        if (!R.zf) { pc = 0x9491e0; continue; } // 9491c4: jne 0x9491e0
        pc = 0x9491c6; continue;
      case 0x9491c6:
        R.sub((R.ebx >>> 0), R.m.u32(((0xde43f0) | 0) >>> 0), 32); // 9491c6: cmp ebx, dword ptr [0xde43f0]
        if (!R.zf) { pc = 0x9491e0; continue; } // 9491cc: jne 0x9491e0
        pc = 0x9491ce; continue;
      case 0x9491ce:
        R.ecx = (R.m.u32(((R.ebp + -0x4) | 0) >>> 0)) | 0; // 9491ce: mov ecx, dword ptr [ebp - 4]
        R.sub((R.ecx >>> 0), R.m.u32(((0xde43e8) | 0) >>> 0), 32); // 9491d1: cmp ecx, dword ptr [0xde43e8]
        if (!R.zf) { pc = 0x9491e0; continue; } // 9491d7: jne 0x9491e0
        pc = 0x9491d9; continue;
      case 0x9491d9:
        R.m.w32(((0xde43f0) | 0) >>> 0, R.logic(R.m.u32(((0xde43f0) | 0) >>> 0) & 0x0, 32)); // 9491d9: and dword ptr [0xde43f0], 0
        pc = 0x9491e0; continue;
      case 0x9491e0:
        R.ecx = (R.m.u32(((R.ebp + -0x4) | 0) >>> 0)) | 0; // 9491e0: mov ecx, dword ptr [ebp - 4]
        R.m.w32(((R.eax) | 0) >>> 0, (R.ecx >>> 0)); // 9491e3: mov dword ptr [eax], ecx
        R.eax = (((R.edx + 0x4) | 0)) | 0; // 9491e5: lea eax, [edx + 4]
        pc = 0x9491e8; continue;
      case 0x9491e8:
        R.edi = (R.pop()) | 0; // 9491e8: pop edi
        R.esi = (R.pop()) | 0; // 9491e9: pop esi
        R.ebx = (R.pop()) | 0; // 9491ea: pop ebx
        R.esp = R.ebp; R.ebp = R.pop(); // 9491eb: leave 
        return R.ret(0); // 9491ec: ret 
      default: throw new Error(`f_948ee4: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
