// 0x70a910 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5a8f60=0, 5cc7d0=0, 5e8290=9, 6bac40=0t, 6bb8d0=2tc, 6bb950=2tc, 6bba50=0t, 6c38c0=1tc, 6cbbb0=1tc, 6cd770=7tc, 6ce110=1tc, 6ce310=7tc, 6d4250=0t, 6d6f70=7tc, 6eecb0=1tc, 6f0630=133t, 700420=6tc, 716e10=1tc, 7172d0=1tc, 717470=1tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_70a910(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x70a910;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x70a910:
        R.esp = (R.sub((R.esp >>> 0), 0x214, 32)) | 0; // 70a910: sub esp, 0x214
        R.fpush(R.f32(((R.esp + 0x218) | 0))); // 70a916: fld dword ptr [esp + 0x218]
        R.fcom(R.st[0], 0.0); R.fpop(); // 70a91d: fcomp qword ptr [0x9689a0]
        R.push((R.ebx >>> 0)); // 70a923: push ebx
        R.push((R.ebp >>> 0)); // 70a924: push ebp
        R.push((R.esi >>> 0)); // 70a925: push esi
        R.push((R.edi >>> 0)); // 70a926: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 70a927: mov esi, ecx
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x0); // 70a929: mov byte ptr [esp + 0x18], 0
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 70a92e: fnstsw ax
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x0); // 70a930: mov byte ptr [esp + 0x12], 0
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x0); // 70a935: mov byte ptr [esp + 0x14], 0
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 70a93a: test ah, 0x40
        if (R.zf) { pc = 0x70a94a; continue; } // 70a93d: je 0x70a94a
        pc = 0x70a93f; continue;
      case 0x70a93f:
        R.m.w32(((R.esp + 0x228) | 0) >>> 0, 0x3f800000); // 70a93f: mov dword ptr [esp + 0x228], 0x3f800000
        pc = 0x70a94a; continue;
      case 0x70a94a:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70a94a: mov eax, dword ptr [esi + 0x19e]
        R.push(0x7d0); // 70a950: push 0x7d0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8eaa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a955: mov bl, byte ptr [eax + 0x8eaa]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70a95b: call 0x90cfc0
        R.push(0x3e8); // 70a960: push 0x3e8
        R.edi = ((R.eax >>> 0)) | 0; // 70a965: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70a967: call 0x90cfc0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70a96c: movsx ecx, bl
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 70a96f: add esp, 8
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 70a972: sub eax, edi
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 70a974: inc ecx
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 70a975: imul eax, ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 70a978: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 70a97c: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] / R.f32(((R.esp + 0x228) | 0)); // 70a980: fdiv dword ptr [esp + 0x228]
        R.ftol(); // 70a987: call 0x945640
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70a98c: mov dl, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70a98f: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 70a995: test dl, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70a997: sete dl
        R.push((R.edx >>> 0)); // 70a99a: push edx
        R.ebp = ((R.eax >>> 0)) | 0; // 70a99b: mov ebp, eax
        R.call(0x6ce110, { n: 1, thisEcx: true, calleeClean: true }); // 70a99d: call 0x6ce110
        R.edi = ((R.eax >>> 0)) | 0; // 70a9a2: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 70a9a4: test edi, edi
        if (!R.zf) { pc = 0x70aa15; continue; } // 70a9a6: jne 0x70aa15
        pc = 0x70a9a8; continue;
      case 0x70a9a8:
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 70a9a8: lea eax, [esp + 0x24]
        R.ecx = (((R.esp + 0x124) | 0)) | 0; // 70a9ac: lea ecx, [esp + 0x124]
        R.push((R.eax >>> 0)); // 70a9b3: push eax
        R.push((R.ecx >>> 0)); // 70a9b4: push ecx
        R.push((R.edi >>> 0)); // 70a9b5: push edi
        R.push((R.edi >>> 0)); // 70a9b6: push edi
        R.push(0xa16058); // 70a9b7: push 0xa16058
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 70a9bc: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 70a9c1: add esp, 0x14
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 70a9c4: lea edx, [esp + 0x24]
        R.eax = (((R.esp + 0x124) | 0)) | 0; // 70a9c8: lea eax, [esp + 0x124]
        R.push(0x3ef1); // 70a9cf: push 0x3ef1
        R.push((R.edx >>> 0)); // 70a9d4: push edx
        R.push((R.eax >>> 0)); // 70a9d5: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 70a9d6: call 0x90d130
        R.push((R.eax >>> 0)); // 70a9db: push eax
        R.push(0x9870e8); // 70a9dc: push 0x9870e8
        R.push(0xae24d0); // 70a9e1: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 70a9e6: call 0x944c9f
        R.push((R.edi >>> 0)); // 70a9eb: push edi
        R.push(0xae24d0); // 70a9ec: push 0xae24d0
        R.push(0x9870e0); // 70a9f1: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 70a9f6: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 70a9fb: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 70a9fe: mov dword ptr [0xb67a34], edi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 70aa04: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 70aa09: call 0x5a8f60
        R.push(0xffffffff); // 70aa0e: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 70aa10: call 0x945934
        pc = 0x70aa15; continue;
      case 0x70aa15:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70aa15: mov ecx, dword ptr [esi + 0x19e]
        R.sub(R.m.u8(((R.ecx + 0x8ea9) | 0) >>> 0), 0x3, 8); // 70aa1b: cmp byte ptr [ecx + 0x8ea9], 3
        if (R.cLE) { pc = 0x70aa2c; continue; } // 70aa22: jle 0x70aa2c
        pc = 0x70aa24; continue;
      case 0x70aa24:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 70aa24: mov bl, 1
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 70aa26: mov byte ptr [esp + 0x18], bl
        pc = 0x70aa30; continue; // 70aa2a: jmp 0x70aa30
      case 0x70aa2c:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70aa2c: mov bl, byte ptr [esp + 0x18]
        pc = 0x70aa30; continue;
      case 0x70aa30:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 70aa30: mov ecx, dword ptr [esp + 0x18]
        R.edx = (((R.esp + 0x13) | 0)) | 0; // 70aa34: lea edx, [esp + 0x13]
        R.eax = (((R.esp + 0x15) | 0)) | 0; // 70aa38: lea eax, [esp + 0x15]
        R.push((R.edx >>> 0)); // 70aa3c: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70aa3d: mov dl, byte ptr [esi + 0x103]
        R.push((R.eax >>> 0)); // 70aa43: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70aa44: mov al, byte ptr [esi + 0x102]
        R.push(0xffffffff); // 70aa4a: push -1
        R.push((R.ecx >>> 0)); // 70aa4c: push ecx
        R.push((R.edx >>> 0)); // 70aa4d: push edx
        R.push((R.eax >>> 0)); // 70aa4e: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 70aa4f: mov ecx, edi
        R.call(0x700420, { n: 6, thisEcx: true, calleeClean: true }); // 70aa51: call 0x700420
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 70aa56: mov dword ptr [esp + 0x18], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70aa5a: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70aa5e: test al, al
        if (!R.zf) { pc = 0x70aa7e; continue; } // 70aa60: jne 0x70aa7e
        pc = 0x70aa62; continue;
      case 0x70aa62:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 70aa62: mov eax, dword ptr [esp + 0x18]
        R.sub(((R.eax >>> 0) & 0xffff), 0x177, 16); // 70aa66: cmp ax, 0x177
        if (R.cLE) { pc = 0x70aa73; continue; } // 70aa6a: jle 0x70aa73
        pc = 0x70aa6c; continue;
      case 0x70aa6c:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x1); // 70aa6c: mov byte ptr [esp + 0x12], 1
        pc = 0x70aa7e; continue; // 70aa71: jmp 0x70aa7e
      case 0x70aa73:
        R.sub(((R.eax >>> 0) & 0xffff), 0x104, 16); // 70aa73: cmp ax, 0x104
        if (R.cLE) { pc = 0x70aa7e; continue; } // 70aa77: jle 0x70aa7e
        pc = 0x70aa79; continue;
      case 0x70aa79:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x1); // 70aa79: mov byte ptr [esp + 0x14], 1
        pc = 0x70aa7e; continue;
      case 0x70aa7e:
        R.sub(((R.ebp >>> 0) & 0xffff), 0xf0, 16); // 70aa7e: cmp bp, 0xf0
        if (R.cLE) { pc = 0x70aa89; continue; } // 70aa83: jle 0x70aa89
        pc = 0x70aa85; continue;
      case 0x70aa85:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 70aa85: mov bl, 1
        pc = 0x70aafe; continue; // 70aa87: jmp 0x70aafe
      case 0x70aa89:
        R.sub(((R.ebp >>> 0) & 0xffff), 0xa, 16); // 70aa89: cmp bp, 0xa
        if (!R.cL) { pc = 0x70aaac; continue; } // 70aa8d: jge 0x70aaac
        pc = 0x70aa8f; continue;
      case 0x70aa8f:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 70aa8f: test bl, bl
        if (R.zf) { pc = 0x70aaa8; continue; } // 70aa91: je 0x70aaa8
        pc = 0x70aa93; continue;
      case 0x70aa93:
        R.push(0x4); // 70aa93: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70aa95: call 0x90cfc0
        R.ebx = ((R.eax >>> 0)) | 0; // 70aa9a: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70aa9c: add esp, 4
        R.ebx = (R.neg((R.ebx >>> 0), 32)) | 0; // 70aa9f: neg ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 70aaa1: sbb bl, bl
        R.ebx = (R.add((R.ebx >>> 0), 0x4, 32)) | 0; // 70aaa3: add ebx, 4
        pc = 0x70aafe; continue; // 70aaa6: jmp 0x70aafe
      case 0x70aaa8:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 70aaa8: mov bl, 2
        pc = 0x70aafe; continue; // 70aaaa: jmp 0x70aafe
      case 0x70aaac:
        R.ecx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 70aaac: movsx ecx, bp
        R.eax = (0xf0) | 0; // 70aaaf: mov eax, 0xf0
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 70aab4: sub eax, ecx
        R.sub((R.eax >>> 0), 0x32, 32); // 70aab6: cmp eax, 0x32
        if (R.cLE) { pc = 0x70aad8; continue; } // 70aab9: jle 0x70aad8
        pc = 0x70aabb; continue;
      case 0x70aabb:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 70aabb: test bl, bl
        if (R.zf) { pc = 0x70aad4; continue; } // 70aabd: je 0x70aad4
        pc = 0x70aabf; continue;
      case 0x70aabf:
        R.push(0x4); // 70aabf: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70aac1: call 0x90cfc0
        R.ebx = ((R.eax >>> 0)) | 0; // 70aac6: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70aac8: add esp, 4
        R.ebx = (R.neg((R.ebx >>> 0), 32)) | 0; // 70aacb: neg ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 70aacd: sbb bl, bl
        R.ebx = (R.add((R.ebx >>> 0), 0x7, 32)) | 0; // 70aacf: add ebx, 7
        pc = 0x70aafe; continue; // 70aad2: jmp 0x70aafe
      case 0x70aad4:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 70aad4: mov bl, 5
        pc = 0x70aafe; continue; // 70aad6: jmp 0x70aafe
      case 0x70aad8:
        R.sub((R.eax >>> 0), 0xa, 32); // 70aad8: cmp eax, 0xa
        if (R.cLE) { pc = 0x70aae7; continue; } // 70aadb: jle 0x70aae7
        pc = 0x70aadd; continue;
      case 0x70aadd:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 70aadd: test bl, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70aadf: setne bl
        R.ebx = (R.add((R.ebx >>> 0), 0x8, 32)) | 0; // 70aae2: add ebx, 8
        pc = 0x70aafe; continue; // 70aae5: jmp 0x70aafe
      case 0x70aae7:
        R.sub((R.eax >>> 0), 0x6, 32); // 70aae7: cmp eax, 6
        if (R.cLE) { pc = 0x70aaf6; continue; } // 70aaea: jle 0x70aaf6
        pc = 0x70aaec; continue;
      case 0x70aaec:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 70aaec: test bl, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70aaee: setne bl
        R.ebx = (R.add((R.ebx >>> 0), 0xa, 32)) | 0; // 70aaf1: add ebx, 0xa
        pc = 0x70aafe; continue; // 70aaf4: jmp 0x70aafe
      case 0x70aaf6:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 70aaf6: test bl, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70aaf8: setne bl
        R.ebx = (R.add((R.ebx >>> 0), 0xc, 32)) | 0; // 70aafb: add ebx, 0xc
        pc = 0x70aafe; continue;
      case 0x70aafe:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70aafe: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6bba50, { n: 0, thisEcx: true, calleeClean: false }); // 70ab04: call 0x6bba50
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 70ab09: cmp al, 0xff
        if (!R.zf) { pc = 0x70ab1d; continue; } // 70ab0b: jne 0x70ab1d
        pc = 0x70ab0d; continue;
      case 0x70ab0d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ab0d: mov cl, byte ptr [esi + 0xa]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 70ab10: inc cl
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 70ab12: cmp bl, 1
        R.m.w8(((R.esi + 0xa) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 70ab15: mov byte ptr [esi + 0xa], cl
        if (!R.zf) { pc = 0x70ab1d; continue; } // 70ab18: jne 0x70ab1d
        pc = 0x70ab1a; continue;
      case 0x70ab1a:
        R.m.w8(((R.esi + 0xb) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0xb) | 0) >>> 0), 1, 8)); // 70ab1a: inc byte ptr [esi + 0xb]
        pc = 0x70ab1d; continue;
      case 0x70ab1d:
        R.edx = (((R.esp + 0x17) | 0)) | 0; // 70ab1d: lea edx, [esp + 0x17]
        R.push(0x1); // 70ab21: push 1
        R.eax = (((R.esp + 0x27) | 0)) | 0; // 70ab23: lea eax, [esp + 0x27]
        R.push((R.edx >>> 0)); // 70ab27: push edx
        R.ecx = (((R.esp + 0x1e) | 0)) | 0; // 70ab28: lea ecx, [esp + 0x1e]
        R.push((R.eax >>> 0)); // 70ab2c: push eax
        R.edx = (((R.esp + 0x1d) | 0)) | 0; // 70ab2d: lea edx, [esp + 0x1d]
        R.push((R.ecx >>> 0)); // 70ab31: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ab32: mov cl, byte ptr [esi + 0x27]
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 70ab35: lea eax, [esp + 0x20]
        R.push((R.edx >>> 0)); // 70ab39: push edx
        R.push((R.eax >>> 0)); // 70ab3a: push eax
        R.push((R.ecx >>> 0)); // 70ab3b: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70ab3c: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6ce310, { n: 7, thisEcx: true, calleeClean: true }); // 70ab42: call 0x6ce310
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 70ab47: cmp bl, 1
        if (R.zf) { pc = 0x70ad1e; continue; } // 70ab4a: je 0x70ad1e
        pc = 0x70ab50; continue;
      case 0x70ab50:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70ab50: movsx eax, bl
        R.eax = (R.add((R.eax >>> 0), 0xfffffff8, 32)) | 0; // 70ab53: add eax, -8
        R.sub((R.eax >>> 0), 0x5, 32); // 70ab56: cmp eax, 5
        if (!R.cBE) { pc = 0x70ac1a; continue; } // 70ab59: ja 0x70ac1a
        pc = 0x70ab5f; continue;
      case 0x70ab5f:
        pc = [0x70ab66, 0x70ab85, 0x70aba1, 0x70abbd, 0x70abd9, 0x70abf5][R.eax >>> 0]; continue; // 70ab5f: jmp dword ptr [eax*4 + 0x70c028]
      case 0x70ab66:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ab66: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ab69: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70ab6c: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70ab72: push 0
        R.push(0xffffffff); // 70ab74: push -1
        R.push(0xffffffff); // 70ab76: push -1
        R.push((R.edx >>> 0)); // 70ab78: push edx
        R.push((R.ecx >>> 0)); // 70ab79: push ecx
        R.push((R.eax >>> 0)); // 70ab7a: push eax
        R.push(0x1fc6); // 70ab7b: push 0x1fc6
        pc = 0x70ac0f; continue; // 70ab80: jmp 0x70ac0f
      case 0x70ab85:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ab85: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ab88: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70ab8b: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70ab91: push 0
        R.push(0xffffffff); // 70ab93: push -1
        R.push(0xffffffff); // 70ab95: push -1
        R.push((R.edx >>> 0)); // 70ab97: push edx
        R.push((R.ecx >>> 0)); // 70ab98: push ecx
        R.push((R.eax >>> 0)); // 70ab99: push eax
        R.push(0x1fc7); // 70ab9a: push 0x1fc7
        pc = 0x70ac0f; continue; // 70ab9f: jmp 0x70ac0f
      case 0x70aba1:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70aba1: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70aba4: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70aba7: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70abad: push 0
        R.push(0xffffffff); // 70abaf: push -1
        R.push(0xffffffff); // 70abb1: push -1
        R.push((R.edx >>> 0)); // 70abb3: push edx
        R.push((R.ecx >>> 0)); // 70abb4: push ecx
        R.push((R.eax >>> 0)); // 70abb5: push eax
        R.push(0x1fc8); // 70abb6: push 0x1fc8
        pc = 0x70ac0f; continue; // 70abbb: jmp 0x70ac0f
      case 0x70abbd:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70abbd: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70abc0: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70abc3: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70abc9: push 0
        R.push(0xffffffff); // 70abcb: push -1
        R.push(0xffffffff); // 70abcd: push -1
        R.push((R.edx >>> 0)); // 70abcf: push edx
        R.push((R.ecx >>> 0)); // 70abd0: push ecx
        R.push((R.eax >>> 0)); // 70abd1: push eax
        R.push(0x1fc9); // 70abd2: push 0x1fc9
        pc = 0x70ac0f; continue; // 70abd7: jmp 0x70ac0f
      case 0x70abd9:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70abd9: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70abdc: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70abdf: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70abe5: push 0
        R.push(0xffffffff); // 70abe7: push -1
        R.push(0xffffffff); // 70abe9: push -1
        R.push((R.edx >>> 0)); // 70abeb: push edx
        R.push((R.ecx >>> 0)); // 70abec: push ecx
        R.push((R.eax >>> 0)); // 70abed: push eax
        R.push(0x1fca); // 70abee: push 0x1fca
        pc = 0x70ac0f; continue; // 70abf3: jmp 0x70ac0f
      case 0x70abf5:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70abf5: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70abf8: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70abfb: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70ac01: push 0
        R.push(0xffffffff); // 70ac03: push -1
        R.push(0xffffffff); // 70ac05: push -1
        R.push((R.edx >>> 0)); // 70ac07: push edx
        R.push((R.ecx >>> 0)); // 70ac08: push ecx
        R.push((R.eax >>> 0)); // 70ac09: push eax
        R.push(0x1fcb); // 70ac0a: push 0x1fcb
        pc = 0x70ac0f; continue;
      case 0x70ac0f:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70ac0f: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70ac15: call 0x6d6f70
        pc = 0x70ac1a; continue;
      case 0x70ac1a:
        R.sub(((R.ebx >>> 0) & 0xff), 0xc, 8); // 70ac1a: cmp bl, 0xc
        if (R.cL) { pc = 0x70c01a; continue; } // 70ac1d: jl 0x70c01a
        pc = 0x70ac23; continue;
      case 0x70ac23:
        R.sub(((R.ebx >>> 0) & 0xff), 0xd, 8); // 70ac23: cmp bl, 0xd
        if (!R.cLE) { pc = 0x70c01a; continue; } // 70ac26: jg 0x70c01a
        pc = 0x70ac2c; continue;
      case 0x70ac2c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ac2c: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70ac30: test al, al
        if (R.zf) { pc = 0x70ac77; continue; } // 70ac32: je 0x70ac77
        pc = 0x70ac34; continue;
      case 0x70ac34:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ac34: mov al, byte ptr [esp + 0x15]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70ac38: test al, al
        if (!R.zf) { pc = 0x70ac77; continue; } // 70ac3a: jne 0x70ac77
        pc = 0x70ac3c; continue;
      case 0x70ac3c:
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 70ac3c: mov ecx, dword ptr [edi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 70ac42: test ecx, ecx
        if (R.zf) { pc = 0x70ac77; continue; } // 70ac44: je 0x70ac77
        pc = 0x70ac46; continue;
      case 0x70ac46:
        R.push((R.edi >>> 0)); // 70ac46: push edi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 70ac47: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 70ac4c: cmp ax, 1
        if (!R.zf) { pc = 0x70ac77; continue; } // 70ac50: jne 0x70ac77
        pc = 0x70ac52; continue;
      case 0x70ac52:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ac52: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ac55: mov cl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70ac58: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70ac5e: push 0
        R.push(0xffffffff); // 70ac60: push -1
        R.push(0xffffffff); // 70ac62: push -1
        R.push((R.edx >>> 0)); // 70ac64: push edx
        R.push((R.ecx >>> 0)); // 70ac65: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70ac66: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 70ac6c: push eax
        R.push(0x20d5); // 70ac6d: push 0x20d5
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70ac72: call 0x6d6f70
        pc = 0x70ac77; continue;
      case 0x70ac77:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ac77: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ac7a: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70ac7d: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70ac83: push 0
        R.push(0xffffffff); // 70ac85: push -1
        R.push(0xffffffff); // 70ac87: push -1
        R.push((R.edx >>> 0)); // 70ac89: push edx
        R.push((R.ecx >>> 0)); // 70ac8a: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70ac8b: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 70ac91: push eax
        R.push(0x211c); // 70ac92: push 0x211c
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70ac97: call 0x6d6f70
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70ac9c: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 70aca2: push 0
        R.sub(((R.ebx >>> 0) & 0xff), 0xc, 8); // 70aca4: cmp bl, 0xc
        R.push(0x1); // 70aca7: push 1
        R.push(0x1); // 70aca9: push 1
        if (!R.zf) { pc = 0x70acc3; continue; } // 70acab: jne 0x70acc3
        pc = 0x70acad; continue;
      case 0x70acad:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70acad: mov dl, byte ptr [esi + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70acb0: mov al, byte ptr [ecx + 0x8ea8]
        R.push((R.edx >>> 0)); // 70acb6: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70acb7: mov dl, byte ptr [ecx + 0x8ea7]
        R.push(0x2); // 70acbd: push 2
        R.push((R.eax >>> 0)); // 70acbf: push eax
        R.push((R.edx >>> 0)); // 70acc0: push edx
        pc = 0x70acd7; continue; // 70acc1: jmp 0x70acd7
      case 0x70acc3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70acc3: mov al, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70acc6: mov dl, byte ptr [ecx + 0x8ea8]
        R.push((R.eax >>> 0)); // 70accc: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70accd: mov al, byte ptr [ecx + 0x8ea7]
        R.push(0x2); // 70acd3: push 2
        R.push((R.edx >>> 0)); // 70acd5: push edx
        R.push((R.eax >>> 0)); // 70acd6: push eax
        pc = 0x70acd7; continue;
      case 0x70acd7:
        R.call(0x6cd770, { n: 7, thisEcx: true, calleeClean: true }); // 70acd7: call 0x6cd770
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 70acdc: mov ecx, dword ptr [edi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 70ace2: test ecx, ecx
        if (R.zf) { pc = 0x70ad04; continue; } // 70ace4: je 0x70ad04
        pc = 0x70ace6; continue;
      case 0x70ace6:
        R.push((R.edi >>> 0)); // 70ace6: push edi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 70ace7: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 70acec: cmp ax, 1
        if (!R.zf) { pc = 0x70ad04; continue; } // 70acf0: jne 0x70ad04
        pc = 0x70acf2; continue;
      case 0x70acf2:
        R.push(0x3); // 70acf2: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70acf4: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70acf9: mov cl, byte ptr [edi + 0x2b]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70acfc: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 70acff: add cl, al
        R.m.w8(((R.edi + 0x2b) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 70ad01: mov byte ptr [edi + 0x2b], cl
        pc = 0x70ad04; continue;
      case 0x70ad04:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70ad04: mov ecx, dword ptr [esi + 0x19e]
        R.edi = (R.pop()) | 0; // 70ad0a: pop edi
        R.esi = (R.pop()) | 0; // 70ad0b: pop esi
        R.ebp = (R.pop()) | 0; // 70ad0c: pop ebp
        R.m.w8(((R.ecx + 0x1cd) | 0) >>> 0, 0x1); // 70ad0d: mov byte ptr [ecx + 0x1cd], 1
        R.ebx = (R.pop()) | 0; // 70ad14: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 70ad15: add esp, 0x214
        return R.ret(1); // 70ad1b: ret 4
      case 0x70ad1e:
        R.edx = (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) << 16 >> 16)) | 0; // 70ad1e: movsx edx, word ptr [esp + 0x18]
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 70ad23: movsx eax, bp
        R.ecx = (((R.edx + R.eax) | 0)) | 0; // 70ad26: lea ecx, [edx + eax]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 70ad29: test ecx, ecx
        if (R.zf) { pc = 0x70ada9; continue; } // 70ad2b: je 0x70ada9
        pc = 0x70ad2d; continue;
      case 0x70ad2d:
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 70ad2d: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 70ad30: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 70ad33: shl eax, 2
        R.edx = R.eax < 0 ? -1 : 0; // 70ad36: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 70ad37: idiv ecx
        R.ebp = ((R.eax >>> 0)) | 0; // 70ad39: mov ebp, eax
        R.sub(((R.ebp >>> 0) & 0xffff), 0x47, 16); // 70ad3b: cmp bp, 0x47
        if (!R.cLE) { pc = 0x70ae18; continue; } // 70ad3f: jg 0x70ae18
        pc = 0x70ad45; continue;
      case 0x70ad45:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ad45: mov al, byte ptr [esp + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70ad49: test al, al
        if (R.zf) { pc = 0x70adad; continue; } // 70ad4b: je 0x70adad
        pc = 0x70ad4d; continue;
      case 0x70ad4d:
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 70ad4d: mov ecx, dword ptr [edi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 70ad53: test ecx, ecx
        if (R.zf) { pc = 0x70adad; continue; } // 70ad55: je 0x70adad
        pc = 0x70ad57; continue;
      case 0x70ad57:
        R.push((R.edi >>> 0)); // 70ad57: push edi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 70ad58: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 70ad5d: cmp ax, 1
        if (!R.zf) { pc = 0x70adad; continue; } // 70ad61: jne 0x70adad
        pc = 0x70ad63; continue;
      case 0x70ad63:
        R.eax = (((R.m.u8(((R.edi + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 70ad63: movsx eax, byte ptr [edi + 0x17]
        R.m.w16(((R.edi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x35) | 0) >>> 0), 0x15e, 16)); // 70ad67: add word ptr [edi + 0x35], 0x15e
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 70ad6d: lea eax, [eax + eax*4]
        R.ecx = (((R.eax * 4 + 0x32) | 0)) | 0; // 70ad70: lea ecx, [eax*4 + 0x32]
        R.push((R.ecx >>> 0)); // 70ad77: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70ad78: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70ad7d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70ad80: test eax, eax
        if (!R.zf) { pc = 0x70ae0a; continue; } // 70ad82: jne 0x70ae0a
        pc = 0x70ad88; continue;
      case 0x70ad88:
        R.push(0x4); // 70ad88: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70ad8a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70ad8f: add esp, 4
        R.ecx = ((R.edi >>> 0)) | 0; // 70ad92: mov ecx, edi
        R.push((R.eax >>> 0)); // 70ad94: push eax
        R.call(0x7172d0, { n: 1, thisEcx: true, calleeClean: true }); // 70ad95: call 0x7172d0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70ad9a: test al, al
        if (R.zf) { pc = 0x70ae0a; continue; } // 70ad9c: je 0x70ae0a
        pc = 0x70ad9e; continue;
      case 0x70ad9e:
        R.push(0x0); // 70ad9e: push 0
        R.ecx = ((R.edi >>> 0)) | 0; // 70ada0: mov ecx, edi
        R.call(0x6eecb0, { n: 1, thisEcx: true, calleeClean: true }); // 70ada2: call 0x6eecb0
        pc = 0x70ae0a; continue; // 70ada7: jmp 0x70ae0a
      case 0x70ada9:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 70ada9: xor ebp, ebp
        pc = 0x70ad45; continue; // 70adab: jmp 0x70ad45
      case 0x70adad:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70adad: mov bl, byte ptr [esp + 0x12]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 70adb1: test bl, bl
        if (R.zf) { pc = 0x70ae0e; continue; } // 70adb3: je 0x70ae0e
        pc = 0x70adb5; continue;
      case 0x70adb5:
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 70adb5: mov ecx, dword ptr [edi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 70adbb: test ecx, ecx
        if (R.zf) { pc = 0x70ae0e; continue; } // 70adbd: je 0x70ae0e
        pc = 0x70adbf; continue;
      case 0x70adbf:
        R.push((R.edi >>> 0)); // 70adbf: push edi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 70adc0: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 70adc5: cmp ax, 1
        if (!R.zf) { pc = 0x70ae0e; continue; } // 70adc9: jne 0x70ae0e
        pc = 0x70adcb; continue;
      case 0x70adcb:
        R.eax = (((R.m.u8(((R.edi + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 70adcb: movsx eax, byte ptr [edi + 0x17]
        R.m.w16(((R.edi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x35) | 0) >>> 0), 0x258, 16)); // 70adcf: add word ptr [edi + 0x35], 0x258
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 70add5: inc eax
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 70add6: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 70add9: shl edx, 2
        R.push((R.edx >>> 0)); // 70addc: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70addd: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70ade2: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70ade5: test eax, eax
        if (!R.zf) { pc = 0x70ae0e; continue; } // 70ade7: jne 0x70ae0e
        pc = 0x70ade9; continue;
      case 0x70ade9:
        R.push(0x7); // 70ade9: push 7
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70adeb: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70adf0: add esp, 4
        R.ecx = ((R.edi >>> 0)) | 0; // 70adf3: mov ecx, edi
        R.push((R.eax >>> 0)); // 70adf5: push eax
        R.call(0x7172d0, { n: 1, thisEcx: true, calleeClean: true }); // 70adf6: call 0x7172d0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70adfb: test al, al
        if (R.zf) { pc = 0x70ae0e; continue; } // 70adfd: je 0x70ae0e
        pc = 0x70adff; continue;
      case 0x70adff:
        R.push(0x0); // 70adff: push 0
        R.ecx = ((R.edi >>> 0)) | 0; // 70ae01: mov ecx, edi
        R.call(0x6eecb0, { n: 1, thisEcx: true, calleeClean: true }); // 70ae03: call 0x6eecb0
        pc = 0x70ae0e; continue; // 70ae08: jmp 0x70ae0e
      case 0x70ae0a:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ae0a: mov bl, byte ptr [esp + 0x12]
        pc = 0x70ae0e; continue;
      case 0x70ae0e:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x47, 16); // 70ae0e: cmp bp, 0x47
        if (R.cLE) { pc = 0x70ba38; continue; } // 70ae12: jle 0x70ba38
        pc = 0x70ae18; continue;
      case 0x70ae18:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70ae18: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6bba50, { n: 0, thisEcx: true, calleeClean: false }); // 70ae1e: call 0x6bba50
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 70ae23: cmp al, 0xff
        if (!R.zf) { pc = 0x70af12; continue; } // 70ae25: jne 0x70af12
        pc = 0x70ae2b; continue;
      case 0x70ae2b:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70ae2b: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6d4250, { n: 0, thisEcx: true, calleeClean: false }); // 70ae31: call 0x6d4250
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70ae36: test al, al
        if (R.zf) { pc = 0x70ae47; continue; } // 70ae38: je 0x70ae47
        pc = 0x70ae3a; continue;
      case 0x70ae3a:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70ae3a: mov eax, dword ptr [esi + 0x19e]
        R.m.w8(((R.eax + 0x1a8) | 0) >>> 0, 0x1); // 70ae40: mov byte ptr [eax + 0x1a8], 1
        pc = 0x70ae47; continue;
      case 0x70ae47:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ae47: mov dl, byte ptr [esi + 0xc]
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0x89, 16)); // 70ae4a: add word ptr [esi + 0x35], 0x89
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 70ae50: inc dl
        R.m.w16(((R.esi + 0x3d) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x3d) | 0) >>> 0), 1, 16)); // 70ae52: inc word ptr [esi + 0x3d]
        R.m.w16(((R.esi + 0x3f) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x3f) | 0) >>> 0), 1, 16)); // 70ae56: inc word ptr [esi + 0x3f]
        R.m.w16(((R.esi + 0x41) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x41) | 0) >>> 0), 1, 16)); // 70ae5a: inc word ptr [esi + 0x41]
        R.m.w16(((R.esi + 0x43) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x43) | 0) >>> 0), 1, 16)); // 70ae5e: inc word ptr [esi + 0x43]
        R.m.w16(((R.esi + 0x45) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x45) | 0) >>> 0), 1, 16)); // 70ae62: inc word ptr [esi + 0x45]
        R.m.w8(((R.esi + 0xc) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 70ae66: mov byte ptr [esi + 0xc], dl
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 70ae69: mov ecx, dword ptr [edi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 70ae6f: test ecx, ecx
        if (R.zf) { pc = 0x70af12; continue; } // 70ae71: je 0x70af12
        pc = 0x70ae77; continue;
      case 0x70ae77:
        R.push((R.edi >>> 0)); // 70ae77: push edi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 70ae78: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 70ae7d: cmp ax, 1
        if (!R.zf) { pc = 0x70af12; continue; } // 70ae81: jne 0x70af12
        pc = 0x70ae87; continue;
      case 0x70ae87:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ae87: mov al, byte ptr [edi + 0xf]
        R.ecx = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 70ae8a: mov ecx, dword ptr [edi + 0x69]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 70ae8d: inc al
        R.m.w8(((R.edi + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 70ae8f: mov byte ptr [edi + 0xf], al
        R.edx = (((R.m.u8(((R.ecx + 0x58) | 0) >>> 0)) << 24 >> 24)) | 0; // 70ae92: movsx edx, byte ptr [ecx + 0x58]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 70ae96: inc edx
        R.push((R.edx >>> 0)); // 70ae97: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70ae98: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70ae9d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70aea0: test eax, eax
        if (R.zf) { pc = 0x70aef7; continue; } // 70aea2: je 0x70aef7
        pc = 0x70aea4; continue;
      case 0x70aea4:
        R.eax = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 70aea4: mov eax, dword ptr [edi + 0x69]
        R.ecx = (((R.m.u8(((R.eax + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 70aea7: movsx ecx, byte ptr [eax + 0x5a]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 70aeab: inc ecx
        R.push((R.ecx >>> 0)); // 70aeac: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70aead: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70aeb2: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70aeb5: test eax, eax
        if (R.zf) { pc = 0x70aef7; continue; } // 70aeb7: je 0x70aef7
        pc = 0x70aeb9; continue;
      case 0x70aeb9:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 70aeb9: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70aebb: mov al, byte ptr [edi + 0xf]
        R.edx = ((R.eax >>> 0)) | 0; // 70aebe: mov edx, eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 70aec0: imul edx, eax
        R.push((R.edx >>> 0)); // 70aec3: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70aec4: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70aec9: mov cl, byte ptr [esi + 0xf]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70aecc: add esp, 4
        R.edx = ((R.ecx >>> 0)) | 0; // 70aecf: mov edx, ecx
        R.ebx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70aed1: movsx ebx, al
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 70aed4: and edx, 0xff
        R.sub((R.ebx >>> 0), (R.edx >>> 0), 32); // 70aeda: cmp ebx, edx
        if (!R.cL) { pc = 0x70aee0; continue; } // 70aedc: jge 0x70aee0
        pc = 0x70aede; continue;
      case 0x70aede:
        R.eax = ((R.eax & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 70aede: mov al, cl
        pc = 0x70aee0; continue;
      case 0x70aee0:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x100) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70aee0: mov cl, byte ptr [edi + 0x100]
        R.push(0x0); // 70aee6: push 0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 70aee8: add cl, al
        R.m.w8(((R.edi + 0x100) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 70aeea: mov byte ptr [edi + 0x100], cl
        R.ecx = ((R.edi >>> 0)) | 0; // 70aef0: mov ecx, edi
        R.call(0x6eecb0, { n: 1, thisEcx: true, calleeClean: true }); // 70aef2: call 0x6eecb0
        pc = 0x70aef7; continue;
      case 0x70aef7:
        R.m.w16(((R.edi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x35) | 0) >>> 0), 0xfe0c, 16)); // 70aef7: add word ptr [edi + 0x35], 0xfe0c
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70aefd: mov cl, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x35) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 70af01: mov ax, word ptr [edi + 0x35]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70af05: test cl, cl
        if (R.zf) { pc = 0x70af1a; continue; } // 70af07: je 0x70af1a
        pc = 0x70af09; continue;
      case 0x70af09:
        R.eax = (R.add((R.eax >>> 0), 0xfffffda8, 32)) | 0; // 70af09: add eax, 0xfffffda8
        R.m.w16(((R.edi + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 70af0e: mov word ptr [edi + 0x35], ax
        pc = 0x70af12; continue;
      case 0x70af12:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70af12: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70af16: test al, al
        if (!R.zf) { pc = 0x70af6b; continue; } // 70af18: jne 0x70af6b
        pc = 0x70af1a; continue;
      case 0x70af1a:
        R.push(0x32); // 70af1a: push 0x32
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70af1c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70af21: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70af24: test eax, eax
        if (!R.zf) { pc = 0x70af6b; continue; } // 70af26: jne 0x70af6b
        pc = 0x70af28; continue;
      case 0x70af28:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70af28: mov al, byte ptr [esp + 0x15]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70af2c: test al, al
        if (!R.zf) { pc = 0x70af6b; continue; } // 70af2e: jne 0x70af6b
        pc = 0x70af30; continue;
      case 0x70af30:
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 70af30: mov ecx, dword ptr [edi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 70af36: test ecx, ecx
        if (R.zf) { pc = 0x70af6b; continue; } // 70af38: je 0x70af6b
        pc = 0x70af3a; continue;
      case 0x70af3a:
        R.push((R.edi >>> 0)); // 70af3a: push edi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 70af3b: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 70af40: cmp ax, 1
        if (!R.zf) { pc = 0x70af6b; continue; } // 70af44: jne 0x70af6b
        pc = 0x70af46; continue;
      case 0x70af46:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70af46: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70af49: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70af4c: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70af52: push 0
        R.push(0xffffffff); // 70af54: push -1
        R.push(0xffffffff); // 70af56: push -1
        R.push((R.ecx >>> 0)); // 70af58: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70af59: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 70af5f: push edx
        R.push((R.eax >>> 0)); // 70af60: push eax
        R.push(0x20d6); // 70af61: push 0x20d6
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70af66: call 0x6d6f70
        pc = 0x70af6b; continue;
      case 0x70af6b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70af6b: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70af6e: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70af71: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70af77: push 0
        R.push(0xffffffff); // 70af79: push -1
        R.push(0xffffffff); // 70af7b: push -1
        R.push((R.ecx >>> 0)); // 70af7d: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70af7e: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 70af84: push edx
        R.push((R.eax >>> 0)); // 70af85: push eax
        R.push(0x1fff); // 70af86: push 0x1fff
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70af8b: call 0x6d6f70
        R.push(0x3); // 70af90: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70af92: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70af97: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70af9a: test eax, eax
        if (R.zf) { pc = 0x70b092; continue; } // 70af9c: je 0x70b092
        pc = 0x70afa2; continue;
      case 0x70afa2:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70afa2: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6bba50, { n: 0, thisEcx: true, calleeClean: false }); // 70afa8: call 0x6bba50
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 70afad: cmp al, 0xff
        if (R.cLE) { pc = 0x70b092; continue; } // 70afaf: jle 0x70b092
        pc = 0x70afb5; continue;
      case 0x70afb5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70afb5: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70afb8: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70afbe: push 0
        R.push(0xffffffff); // 70afc0: push -1
        R.push(0xffffffff); // 70afc2: push -1
        R.push((R.ecx >>> 0)); // 70afc4: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70afc5: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 70afcb: push -1
        R.push((R.eax >>> 0)); // 70afcd: push eax
        R.push(0x20ed); // 70afce: push 0x20ed
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70afd3: call 0x6d6f70
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70afd8: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6bba50, { n: 0, thisEcx: true, calleeClean: false }); // 70afde: call 0x6bba50
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70afe3: mov ecx, dword ptr [esi + 0x19e]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 70afe9: mov bl, al
        R.call(0x6bac40, { n: 0, thisEcx: true, calleeClean: false }); // 70afeb: call 0x6bac40
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70aff0: mov cl, byte ptr [esi + 0x27]
        R.sub(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 70aff3: cmp bl, cl
        if (!R.zf) { pc = 0x70b060; continue; } // 70aff5: jne 0x70b060
        pc = 0x70aff7; continue;
      case 0x70aff7:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70aff7: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70affd: push 0
        R.push(0xffffffff); // 70afff: push -1
        R.push(0xffffffff); // 70b001: push -1
        R.push((R.ecx >>> 0)); // 70b003: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70b004: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 70b00a: push -1
        R.push((R.eax >>> 0)); // 70b00c: push eax
        R.push(0x20df); // 70b00d: push 0x20df
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70b012: call 0x6d6f70
        R.edx = (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) << 24 >> 24)) | 0; // 70b017: movsx edx, byte ptr [esp + 0x10]
        R.eax = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 70b01c: movsx eax, byte ptr [esp + 0x11]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 70b021: sub eax, edx
        R.eax = (R.add((R.eax >>> 0), 0x3, 32)) | 0; // 70b023: add eax, 3
        R.push((R.eax >>> 0)); // 70b026: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70b027: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70b02c: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70b02f: test eax, eax
        if (R.cLE) { pc = 0x70b056; continue; } // 70b031: jle 0x70b056
        pc = 0x70b033; continue;
      case 0x70b033:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b033: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70b036: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70b03c: push 0
        R.push(0xffffffff); // 70b03e: push -1
        R.push(0xffffffff); // 70b040: push -1
        R.push((R.ecx >>> 0)); // 70b042: push ecx
        pc = 0x70b043; continue;
      case 0x70b043:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70b043: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 70b049: push -1
        R.push((R.eax >>> 0)); // 70b04b: push eax
        R.push(0x20d9); // 70b04c: push 0x20d9
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70b051: call 0x6d6f70
        pc = 0x70b056; continue;
      case 0x70b056:
        R.push(0x40400000); // 70b056: push 0x40400000
        pc = 0x70b2aa; continue; // 70b05b: jmp 0x70b2aa
      case 0x70b060:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b060: mov al, byte ptr [esp + 0x10]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b064: mov cl, byte ptr [esp + 0x11]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 70b068: cmp al, cl
        if (R.zf) { pc = 0x70b07b; continue; } // 70b06a: je 0x70b07b
        pc = 0x70b06c; continue;
      case 0x70b06c:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70b06c: movsx edx, al
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70b06f: movsx eax, cl
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 70b072: dec edx
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 70b073: cmp edx, eax
        if (!R.zf) { pc = 0x70b2a5; continue; } // 70b075: jne 0x70b2a5
        pc = 0x70b07b; continue;
      case 0x70b07b:
        R.push(0x28); // 70b07b: push 0x28
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70b07d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70b082: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70b085: test eax, eax
        if (!R.zf) { pc = 0x70b2a5; continue; } // 70b087: jne 0x70b2a5
        pc = 0x70b08d; continue;
      case 0x70b08d:
        pc = 0x70b282; continue; // 70b08d: jmp 0x70b282
      case 0x70b092:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70b092: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6bba50, { n: 0, thisEcx: true, calleeClean: false }); // 70b098: call 0x6bba50
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b09d: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b0a0: mov cl, byte ptr [esi + 0x2e]
        R.push(0x0); // 70b0a3: push 0
        R.push(0xffffffff); // 70b0a5: push -1
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 70b0a7: cmp al, 0xff
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70b0a9: mov eax, dword ptr [esi + 0x19e]
        R.push(0xffffffff); // 70b0af: push -1
        R.push((R.edx >>> 0)); // 70b0b1: push edx
        R.push((R.ecx >>> 0)); // 70b0b2: push ecx
        R.push((R.eax >>> 0)); // 70b0b3: push eax
        if (R.cLE) { pc = 0x70b0bd; continue; } // 70b0b4: jle 0x70b0bd
        pc = 0x70b0b6; continue;
      case 0x70b0b6:
        R.push(0x2115); // 70b0b6: push 0x2115
        pc = 0x70b0c2; continue; // 70b0bb: jmp 0x70b0c2
      case 0x70b0bd:
        R.push(0x2114); // 70b0bd: push 0x2114
        pc = 0x70b0c2; continue;
      case 0x70b0c2:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70b0c2: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70b0c8: call 0x6d6f70
        R.push(0x3); // 70b0cd: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70b0cf: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70b0d4: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70b0d7: test eax, eax
        if (R.zf) { pc = 0x70b1cb; continue; } // 70b0d9: je 0x70b1cb
        pc = 0x70b0df; continue;
      case 0x70b0df:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70b0df: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6bba50, { n: 0, thisEcx: true, calleeClean: false }); // 70b0e5: call 0x6bba50
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 70b0ea: cmp al, 0xff
        if (R.cLE) { pc = 0x70b1cb; continue; } // 70b0ec: jle 0x70b1cb
        pc = 0x70b0f2; continue;
      case 0x70b0f2:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b0f2: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70b0f5: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70b0fb: push 0
        R.push(0xffffffff); // 70b0fd: push -1
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70b0ff: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 70b105: push -1
        R.push((R.edx >>> 0)); // 70b107: push edx
        R.push(0xffffffff); // 70b108: push -1
        R.push((R.eax >>> 0)); // 70b10a: push eax
        R.push(0x20ed); // 70b10b: push 0x20ed
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70b110: call 0x6d6f70
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70b115: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6bba50, { n: 0, thisEcx: true, calleeClean: false }); // 70b11b: call 0x6bba50
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70b120: mov ecx, dword ptr [esi + 0x19e]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 70b126: mov bl, al
        R.call(0x6bac40, { n: 0, thisEcx: true, calleeClean: false }); // 70b128: call 0x6bac40
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b12d: mov cl, byte ptr [esi + 0x27]
        R.sub(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 70b130: cmp bl, cl
        if (!R.zf) { pc = 0x70b189; continue; } // 70b132: jne 0x70b189
        pc = 0x70b134; continue;
      case 0x70b134:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70b134: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70b13a: push 0
        R.push(0xffffffff); // 70b13c: push -1
        R.push(0xffffffff); // 70b13e: push -1
        R.push((R.ecx >>> 0)); // 70b140: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70b141: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 70b147: push -1
        R.push((R.eax >>> 0)); // 70b149: push eax
        R.push(0x20df); // 70b14a: push 0x20df
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70b14f: call 0x6d6f70
        R.eax = (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) << 24 >> 24)) | 0; // 70b154: movsx eax, byte ptr [esp + 0x10]
        R.ecx = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 70b159: movsx ecx, byte ptr [esp + 0x11]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 70b15e: sub ecx, eax
        R.ecx = (R.add((R.ecx >>> 0), 0x3, 32)) | 0; // 70b160: add ecx, 3
        R.push((R.ecx >>> 0)); // 70b163: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70b164: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70b169: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70b16c: test eax, eax
        if (R.cLE) { pc = 0x70b056; continue; } // 70b16e: jle 0x70b056
        pc = 0x70b174; continue;
      case 0x70b174:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b174: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70b177: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70b17d: push 0
        R.push(0xffffffff); // 70b17f: push -1
        R.push(0xffffffff); // 70b181: push -1
        R.push((R.edx >>> 0)); // 70b183: push edx
        pc = 0x70b043; continue; // 70b184: jmp 0x70b043
      case 0x70b189:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b189: mov al, byte ptr [esp + 0x10]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b18d: mov cl, byte ptr [esp + 0x11]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 70b191: cmp al, cl
        if (R.zf) { pc = 0x70b1a4; continue; } // 70b193: je 0x70b1a4
        pc = 0x70b195; continue;
      case 0x70b195:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70b195: movsx eax, al
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70b198: movsx ecx, cl
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 70b19b: dec eax
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 70b19c: cmp eax, ecx
        if (!R.zf) { pc = 0x70b2a5; continue; } // 70b19e: jne 0x70b2a5
        pc = 0x70b1a4; continue;
      case 0x70b1a4:
        R.push(0x28); // 70b1a4: push 0x28
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70b1a6: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70b1ab: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70b1ae: test eax, eax
        if (!R.zf) { pc = 0x70b2a5; continue; } // 70b1b0: jne 0x70b2a5
        pc = 0x70b1b6; continue;
      case 0x70b1b6:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b1b6: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70b1b9: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70b1bf: push 0
        R.push(0xffffffff); // 70b1c1: push -1
        R.push(0xffffffff); // 70b1c3: push -1
        R.push((R.edx >>> 0)); // 70b1c5: push edx
        pc = 0x70b292; continue; // 70b1c6: jmp 0x70b292
      case 0x70b1cb:
        R.sub(R.m.u8(((R.esi + 0xc) | 0) >>> 0), 0x3, 8); // 70b1cb: cmp byte ptr [esi + 0xc], 3
        if (!R.zf) { pc = 0x70b204; continue; } // 70b1cf: jne 0x70b204
        pc = 0x70b1d1; continue;
      case 0x70b1d1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b1d1: mov al, byte ptr [esi + 0x30]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b1d4: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b1d7: mov dl, byte ptr [esi + 0x2e]
        R.push(0x0); // 70b1da: push 0
        R.push(0xffffffff); // 70b1dc: push -1
        R.push(0xffffffff); // 70b1de: push -1
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70b1e0: test al, al
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70b1e2: mov eax, dword ptr [esi + 0x19e]
        R.push((R.ecx >>> 0)); // 70b1e8: push ecx
        R.push((R.edx >>> 0)); // 70b1e9: push edx
        R.push((R.eax >>> 0)); // 70b1ea: push eax
        if (R.zf) { pc = 0x70b1f4; continue; } // 70b1eb: je 0x70b1f4
        pc = 0x70b1ed; continue;
      case 0x70b1ed:
        R.push(0x2011); // 70b1ed: push 0x2011
        pc = 0x70b1f9; continue; // 70b1f2: jmp 0x70b1f9
      case 0x70b1f4:
        R.push(0x1fd5); // 70b1f4: push 0x1fd5
        pc = 0x70b1f9; continue;
      case 0x70b1f9:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70b1f9: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70b1ff: call 0x6d6f70
        pc = 0x70b204; continue;
      case 0x70b204:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70b204: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6bba50, { n: 0, thisEcx: true, calleeClean: false }); // 70b20a: call 0x6bba50
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 70b20f: cmp al, 0xff
        if (R.cLE) { pc = 0x70b2cc; continue; } // 70b211: jle 0x70b2cc
        pc = 0x70b217; continue;
      case 0x70b217:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b217: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70b21a: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70b220: push 0
        R.push(0xffffffff); // 70b222: push -1
        R.push(0xffffffff); // 70b224: push -1
        R.push((R.ecx >>> 0)); // 70b226: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70b227: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 70b22d: push -1
        R.push((R.eax >>> 0)); // 70b22f: push eax
        R.push(0x20ed); // 70b230: push 0x20ed
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70b235: call 0x6d6f70
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70b23a: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6bba50, { n: 0, thisEcx: true, calleeClean: false }); // 70b240: call 0x6bba50
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70b245: mov ecx, dword ptr [esi + 0x19e]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 70b24b: mov bl, al
        R.call(0x6bac40, { n: 0, thisEcx: true, calleeClean: false }); // 70b24d: call 0x6bac40
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b252: mov cl, byte ptr [esi + 0x27]
        R.sub(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 70b255: cmp bl, cl
        if (R.zf) { pc = 0x70aff7; continue; } // 70b257: je 0x70aff7
        pc = 0x70b25d; continue;
      case 0x70b25d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b25d: mov al, byte ptr [esp + 0x10]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b261: mov cl, byte ptr [esp + 0x11]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 70b265: cmp al, cl
        if (R.zf) { pc = 0x70b274; continue; } // 70b267: je 0x70b274
        pc = 0x70b269; continue;
      case 0x70b269:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70b269: movsx edx, al
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70b26c: movsx eax, cl
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 70b26f: dec edx
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 70b270: cmp edx, eax
        if (!R.zf) { pc = 0x70b2a5; continue; } // 70b272: jne 0x70b2a5
        pc = 0x70b274; continue;
      case 0x70b274:
        R.push(0x28); // 70b274: push 0x28
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70b276: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70b27b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70b27e: test eax, eax
        if (!R.zf) { pc = 0x70b2a5; continue; } // 70b280: jne 0x70b2a5
        pc = 0x70b282; continue;
      case 0x70b282:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b282: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70b285: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70b28b: push 0
        R.push(0xffffffff); // 70b28d: push -1
        R.push(0xffffffff); // 70b28f: push -1
        R.push((R.ecx >>> 0)); // 70b291: push ecx
        pc = 0x70b292; continue;
      case 0x70b292:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70b292: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 70b298: push -1
        R.push((R.eax >>> 0)); // 70b29a: push eax
        R.push(0x20d9); // 70b29b: push 0x20d9
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70b2a0: call 0x6d6f70
        pc = 0x70b2a5; continue;
      case 0x70b2a5:
        R.push(0x3fb9999a); // 70b2a5: push 0x3fb9999a
        pc = 0x70b2aa; continue;
      case 0x70b2aa:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70b2aa: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 70b2b0: push esi
        R.call(0x6bb8d0, { n: 2, thisEcx: true, calleeClean: true }); // 70b2b1: call 0x6bb8d0
        R.push(0x0); // 70b2b6: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 70b2b8: mov ecx, esi
        R.call(0x716e10, { n: 1, thisEcx: true, calleeClean: true }); // 70b2ba: call 0x716e10
        R.edi = (R.pop()) | 0; // 70b2bf: pop edi
        R.esi = (R.pop()) | 0; // 70b2c0: pop esi
        R.ebp = (R.pop()) | 0; // 70b2c1: pop ebp
        R.ebx = (R.pop()) | 0; // 70b2c2: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 70b2c3: add esp, 0x214
        return R.ret(1); // 70b2c9: ret 4
      case 0x70b2cc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b2cc: mov al, byte ptr [esi + 0x30]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70b2cf: test al, al
        if (R.zf) { pc = 0x70b327; continue; } // 70b2d1: je 0x70b327
        pc = 0x70b2d3; continue;
      case 0x70b2d3:
        R.sub(R.m.u8(((R.esi + 0xc) | 0) >>> 0), 0x1, 8); // 70b2d3: cmp byte ptr [esi + 0xc], 1
        if (!R.zf) { pc = 0x70b327; continue; } // 70b2d7: jne 0x70b327
        pc = 0x70b2d9; continue;
      case 0x70b2d9:
        R.push(0x21b6); // 70b2d9: push 0x21b6
        R.ecx = ((R.esi >>> 0)) | 0; // 70b2de: mov ecx, esi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70b2e0: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70b2e5: test eax, eax
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70b2e7: mov eax, dword ptr [esi + 0x19e]
        if (R.zf) { pc = 0x70b30b; continue; } // 70b2ed: je 0x70b30b
        pc = 0x70b2ef; continue;
      case 0x70b2ef:
        R.edx = (((R.m.u16(((R.esi + 0x3d) | 0) >>> 0)) << 16 >> 16)) | 0; // 70b2ef: movsx edx, word ptr [esi + 0x3d]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b2f3: mov cl, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 70b2f6: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b2f7: mov dl, byte ptr [esi + 0x2e]
        R.push(0xffffffff); // 70b2fa: push -1
        R.push(0xffffffff); // 70b2fc: push -1
        R.push((R.ecx >>> 0)); // 70b2fe: push ecx
        R.push((R.edx >>> 0)); // 70b2ff: push edx
        R.push((R.eax >>> 0)); // 70b300: push eax
        R.push(0x21b6); // 70b301: push 0x21b6
        pc = 0x70b4bb; continue; // 70b306: jmp 0x70b4bb
      case 0x70b30b:
        R.ecx = (((R.m.u16(((R.esi + 0x3d) | 0) >>> 0)) << 16 >> 16)) | 0; // 70b30b: movsx ecx, word ptr [esi + 0x3d]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b30f: mov dl, byte ptr [esi + 0x27]
        R.push((R.ecx >>> 0)); // 70b312: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b313: mov cl, byte ptr [esi + 0x2e]
        R.push(0xffffffff); // 70b316: push -1
        R.push(0xffffffff); // 70b318: push -1
        R.push((R.edx >>> 0)); // 70b31a: push edx
        R.push((R.ecx >>> 0)); // 70b31b: push ecx
        R.push((R.eax >>> 0)); // 70b31c: push eax
        R.push(0x2010); // 70b31d: push 0x2010
        pc = 0x70b4bb; continue; // 70b322: jmp 0x70b4bb
      case 0x70b327:
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.esi + 0x3d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 70b327: mov bx, word ptr [esi + 0x3d]
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1, 16); // 70b32b: cmp bx, 1
        if (!R.zf) { pc = 0x70b350; continue; } // 70b32f: jne 0x70b350
        pc = 0x70b331; continue;
      case 0x70b331:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b331: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b334: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70b337: mov eax, dword ptr [esi + 0x19e]
        R.push(0x1); // 70b33d: push 1
        R.push(0xffffffff); // 70b33f: push -1
        R.push(0xffffffff); // 70b341: push -1
        R.push((R.edx >>> 0)); // 70b343: push edx
        R.push((R.ecx >>> 0)); // 70b344: push ecx
        R.push((R.eax >>> 0)); // 70b345: push eax
        R.push(0x200f); // 70b346: push 0x200f
        pc = 0x70b4bb; continue; // 70b34b: jmp 0x70b4bb
      case 0x70b350:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x3f) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 70b350: mov ax, word ptr [esi + 0x3f]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 70b354: cmp ax, 1
        if (!R.zf) { pc = 0x70b364; continue; } // 70b358: jne 0x70b364
        pc = 0x70b35a; continue;
      case 0x70b35a:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70b35a: mov eax, dword ptr [esi + 0x19e]
        R.push(0x1); // 70b360: push 1
        pc = 0x70b3a8; continue; // 70b362: jmp 0x70b3a8
      case 0x70b364:
        R.sub(R.m.u16(((R.esi + 0x43) | 0) >>> 0), 0x1, 16); // 70b364: cmp word ptr [esi + 0x43], 1
        if (!R.zf) { pc = 0x70b38a; continue; } // 70b369: jne 0x70b38a
        pc = 0x70b36b; continue;
      case 0x70b36b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b36b: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b36e: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70b371: mov eax, dword ptr [esi + 0x19e]
        R.push(0x1); // 70b377: push 1
        R.push(0xffffffff); // 70b379: push -1
        R.push(0xffffffff); // 70b37b: push -1
        R.push((R.edx >>> 0)); // 70b37d: push edx
        R.push((R.ecx >>> 0)); // 70b37e: push ecx
        R.push((R.eax >>> 0)); // 70b37f: push eax
        R.push(0x2012); // 70b380: push 0x2012
        pc = 0x70b4bb; continue; // 70b385: jmp 0x70b4bb
      case 0x70b38a:
        R.sub(((R.eax >>> 0) & 0xffff), 0xa, 16); // 70b38a: cmp ax, 0xa
        if (R.cL) { pc = 0x70b3bf; continue; } // 70b38e: jl 0x70b3bf
        pc = 0x70b390; continue;
      case 0x70b390:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 70b390: movsx ecx, ax
        R.eax = ((R.ecx >>> 0)) | 0; // 70b393: mov eax, ecx
        R.ebp = (0xa) | 0; // 70b395: mov ebp, 0xa
        R.edx = R.eax < 0 ? -1 : 0; // 70b39a: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ebp >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 70b39b: idiv ebp
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 70b39d: test edx, edx
        if (!R.zf) { pc = 0x70b3bf; continue; } // 70b39f: jne 0x70b3bf
        pc = 0x70b3a1; continue;
      case 0x70b3a1:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70b3a1: mov eax, dword ptr [esi + 0x19e]
        R.push((R.ecx >>> 0)); // 70b3a7: push ecx
        pc = 0x70b3a8; continue;
      case 0x70b3a8:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b3a8: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b3ab: mov cl, byte ptr [esi + 0x2e]
        R.push(0xffffffff); // 70b3ae: push -1
        R.push(0xffffffff); // 70b3b0: push -1
        R.push((R.edx >>> 0)); // 70b3b2: push edx
        R.push((R.ecx >>> 0)); // 70b3b3: push ecx
        R.push((R.eax >>> 0)); // 70b3b4: push eax
        R.push(0x200b); // 70b3b5: push 0x200b
        pc = 0x70b4bb; continue; // 70b3ba: jmp 0x70b4bb
      case 0x70b3bf:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x32, 16); // 70b3bf: cmp bx, 0x32
        if (R.zf) { pc = 0x70b49f; continue; } // 70b3c3: je 0x70b49f
        pc = 0x70b3c9; continue;
      case 0x70b3c9:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x64, 16); // 70b3c9: cmp bx, 0x64
        if (R.cL) { pc = 0x70b3e2; continue; } // 70b3cd: jl 0x70b3e2
        pc = 0x70b3cf; continue;
      case 0x70b3cf:
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 70b3cf: movsx eax, bx
        R.edx = R.eax < 0 ? -1 : 0; // 70b3d2: cdq 
        R.ecx = (0x64) | 0; // 70b3d3: mov ecx, 0x64
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 70b3d8: idiv ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 70b3da: test edx, edx
        if (R.zf) { pc = 0x70b49f; continue; } // 70b3dc: je 0x70b49f
        pc = 0x70b3e2; continue;
      case 0x70b3e2:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x41) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 70b3e2: mov cx, word ptr [esi + 0x41]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 70b3e6: cmp cx, bx
        if (R.zf) { pc = 0x70b427; continue; } // 70b3e9: je 0x70b427
        pc = 0x70b3eb; continue;
      case 0x70b3eb:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x32, 16); // 70b3eb: cmp cx, 0x32
        if (R.zf) { pc = 0x70b406; continue; } // 70b3ef: je 0x70b406
        pc = 0x70b3f1; continue;
      case 0x70b3f1:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x64, 16); // 70b3f1: cmp cx, 0x64
        if (R.cL) { pc = 0x70b427; continue; } // 70b3f5: jl 0x70b427
        pc = 0x70b3f7; continue;
      case 0x70b3f7:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 70b3f7: movsx eax, cx
        R.edx = R.eax < 0 ? -1 : 0; // 70b3fa: cdq 
        R.ebx = (0x64) | 0; // 70b3fb: mov ebx, 0x64
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ebx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 70b400: idiv ebx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 70b402: test edx, edx
        if (!R.zf) { pc = 0x70b427; continue; } // 70b404: jne 0x70b427
        pc = 0x70b406; continue;
      case 0x70b406:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70b406: mov eax, dword ptr [esi + 0x19e]
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 70b40c: movsx edx, cx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b40f: mov cl, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 70b412: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b413: mov dl, byte ptr [esi + 0x2e]
        R.push(0xffffffff); // 70b416: push -1
        R.push(0xffffffff); // 70b418: push -1
        R.push((R.ecx >>> 0)); // 70b41a: push ecx
        R.push((R.edx >>> 0)); // 70b41b: push edx
        R.push((R.eax >>> 0)); // 70b41c: push eax
        R.push(0x200c); // 70b41d: push 0x200c
        pc = 0x70b4bb; continue; // 70b422: jmp 0x70b4bb
      case 0x70b427:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x43) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 70b427: mov ax, word ptr [esi + 0x43]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 70b42b: cmp ax, cx
        if (R.zf) { pc = 0x70b462; continue; } // 70b42e: je 0x70b462
        pc = 0x70b430; continue;
      case 0x70b430:
        R.sub(((R.eax >>> 0) & 0xffff), 0x64, 16); // 70b430: cmp ax, 0x64
        if (R.cL) { pc = 0x70b462; continue; } // 70b434: jl 0x70b462
        pc = 0x70b436; continue;
      case 0x70b436:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 70b436: movsx ecx, ax
        R.eax = ((R.ecx >>> 0)) | 0; // 70b439: mov eax, ecx
        R.ebx = (0x64) | 0; // 70b43b: mov ebx, 0x64
        R.edx = R.eax < 0 ? -1 : 0; // 70b440: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ebx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 70b441: idiv ebx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 70b443: test edx, edx
        if (!R.zf) { pc = 0x70b462; continue; } // 70b445: jne 0x70b462
        pc = 0x70b447; continue;
      case 0x70b447:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b447: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70b44a: mov eax, dword ptr [esi + 0x19e]
        R.push((R.ecx >>> 0)); // 70b450: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b451: mov cl, byte ptr [esi + 0x27]
        R.push(0xffffffff); // 70b454: push -1
        R.push(0xffffffff); // 70b456: push -1
        R.push((R.ecx >>> 0)); // 70b458: push ecx
        R.push((R.edx >>> 0)); // 70b459: push edx
        R.push((R.eax >>> 0)); // 70b45a: push eax
        R.push(0x200d); // 70b45b: push 0x200d
        pc = 0x70b4bb; continue; // 70b460: jmp 0x70b4bb
      case 0x70b462:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x45) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 70b462: mov cx, word ptr [esi + 0x45]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1, 16); // 70b466: cmp cx, 1
        if (R.zf) { pc = 0x70b481; continue; } // 70b46a: je 0x70b481
        pc = 0x70b46c; continue;
      case 0x70b46c:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x5, 16); // 70b46c: cmp cx, 5
        if (R.cL) { pc = 0x70b4c6; continue; } // 70b470: jl 0x70b4c6
        pc = 0x70b472; continue;
      case 0x70b472:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 70b472: movsx eax, cx
        R.edx = R.eax < 0 ? -1 : 0; // 70b475: cdq 
        R.ebx = (0x5) | 0; // 70b476: mov ebx, 5
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ebx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 70b47b: idiv ebx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 70b47d: test edx, edx
        if (!R.zf) { pc = 0x70b4c6; continue; } // 70b47f: jne 0x70b4c6
        pc = 0x70b481; continue;
      case 0x70b481:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b481: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70b484: mov eax, dword ptr [esi + 0x19e]
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 70b48a: movsx ecx, cx
        R.push((R.ecx >>> 0)); // 70b48d: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b48e: mov cl, byte ptr [esi + 0x2e]
        R.push(0xffffffff); // 70b491: push -1
        R.push(0xffffffff); // 70b493: push -1
        R.push((R.edx >>> 0)); // 70b495: push edx
        R.push((R.ecx >>> 0)); // 70b496: push ecx
        R.push((R.eax >>> 0)); // 70b497: push eax
        R.push(0x200e); // 70b498: push 0x200e
        pc = 0x70b4bb; continue; // 70b49d: jmp 0x70b4bb
      case 0x70b49f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b49f: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70b4a2: mov eax, dword ptr [esi + 0x19e]
        R.edx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 70b4a8: movsx edx, bx
        R.push((R.edx >>> 0)); // 70b4ab: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b4ac: mov dl, byte ptr [esi + 0x2e]
        R.push(0xffffffff); // 70b4af: push -1
        R.push(0xffffffff); // 70b4b1: push -1
        R.push((R.ecx >>> 0)); // 70b4b3: push ecx
        R.push((R.edx >>> 0)); // 70b4b4: push edx
        R.push((R.eax >>> 0)); // 70b4b5: push eax
        R.push(0x200a); // 70b4b6: push 0x200a
        pc = 0x70b4bb; continue;
      case 0x70b4bb:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70b4bb: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70b4c1: call 0x6d6f70
        pc = 0x70b4c6; continue;
      case 0x70b4c6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b4c6: mov al, byte ptr [esp + 0x15]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70b4ca: test al, al
        if (R.zf) { pc = 0x70b50d; continue; } // 70b4cc: je 0x70b50d
        pc = 0x70b4ce; continue;
      case 0x70b4ce:
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 70b4ce: mov ecx, dword ptr [edi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 70b4d4: test ecx, ecx
        if (R.zf) { pc = 0x70b50d; continue; } // 70b4d6: je 0x70b50d
        pc = 0x70b4d8; continue;
      case 0x70b4d8:
        R.push((R.edi >>> 0)); // 70b4d8: push edi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 70b4d9: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 70b4de: cmp ax, 1
        if (!R.zf) { pc = 0x70b50d; continue; } // 70b4e2: jne 0x70b50d
        pc = 0x70b4e4; continue;
      case 0x70b4e4:
        R.ecx = (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) << 24 >> 24)) | 0; // 70b4e4: movsx ecx, byte ptr [esp + 0x15]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b4e9: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70b4ec: mov eax, dword ptr [esi + 0x19e]
        R.push((R.ecx >>> 0)); // 70b4f2: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b4f3: mov cl, byte ptr [edi + 0x2e]
        R.push(0xffffffff); // 70b4f6: push -1
        R.push(0xffffffff); // 70b4f8: push -1
        R.push((R.edx >>> 0)); // 70b4fa: push edx
        R.push((R.ecx >>> 0)); // 70b4fb: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70b4fc: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 70b502: push eax
        R.push(0x1fe1); // 70b503: push 0x1fe1
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70b508: call 0x6d6f70
        pc = 0x70b50d; continue;
      case 0x70b50d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b50d: mov cl, byte ptr [esp + 0x10]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 70b511: inc cl
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 70b513: mov byte ptr [esp + 0x10], cl
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70b517: mov ecx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x1a8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b51d: mov al, byte ptr [ecx + 0x1a8]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70b523: test al, al
        if (R.zf) { pc = 0x70b549; continue; } // 70b525: je 0x70b549
        pc = 0x70b527; continue;
      case 0x70b527:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b527: mov dl, byte ptr [esi + 0x27]
        R.push(0x0); // 70b52a: push 0
        R.push(0xffffffff); // 70b52c: push -1
        R.push(0xffffffff); // 70b52e: push -1
        R.push((R.edx >>> 0)); // 70b530: push edx
        R.push(0xffffffff); // 70b531: push -1
        R.push((R.ecx >>> 0)); // 70b533: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 70b534: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x1fd2); // 70b53a: push 0x1fd2
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70b53f: call 0x6d6f70
        pc = 0x70b83e; continue; // 70b544: jmp 0x70b83e
      case 0x70b549:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b549: mov al, byte ptr [esp + 0x17]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70b54d: test al, al
        if (!R.zf) { pc = 0x70b7d4; continue; } // 70b54f: jne 0x70b7d4
        pc = 0x70b555; continue;
      case 0x70b555:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b555: mov bl, byte ptr [esp + 0x11]
        R.ebp = (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) << 24 >> 24)) | 0; // 70b559: movsx ebp, byte ptr [esp + 0x10]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70b55e: movsx eax, bl
        R.ebp = (R.sub((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 70b561: sub ebp, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 70b563: mov dword ptr [esp + 0x1c], eax
        R.sub((R.ebp >>> 0), 0x2, 32); // 70b567: cmp ebp, 2
        if (!R.zf) { pc = 0x70b5ce; continue; } // 70b56a: jne 0x70b5ce
        pc = 0x70b56c; continue;
      case 0x70b56c:
        R.edx = (((R.m.u16(((R.ecx + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 70b56c: movsx edx, word ptr [ecx + 0x8ed0]
        R.eax = (0x2e8ba2e9) | 0; // 70b573: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 70b578: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 70b57a: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 70b57c: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 70b57e: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 70b581: add edx, eax
        R.sub((R.edx >>> 0), 0x46, 32); // 70b583: cmp edx, 0x46
        if (R.cL) { pc = 0x70b593; continue; } // 70b586: jl 0x70b593
        pc = 0x70b588; continue;
      case 0x70b588:
        R.sub(R.m.u16(((R.ecx + 0x8ed4) | 0) >>> 0), 0x3de, 16); // 70b588: cmp word ptr [ecx + 0x8ed4], 0x3de
        if (R.zf) { pc = 0x70b598; continue; } // 70b591: je 0x70b598
        pc = 0x70b593; continue;
      case 0x70b593:
        R.sub((R.edx >>> 0), 0x6a, 32); // 70b593: cmp edx, 0x6a
        if (R.cL) { pc = 0x70b5ce; continue; } // 70b596: jl 0x70b5ce
        pc = 0x70b598; continue;
      case 0x70b598:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b598: mov dl, byte ptr [esi + 0x27]
        R.push(0x0); // 70b59b: push 0
        R.push(0xffffffff); // 70b59d: push -1
        R.push(0xffffffff); // 70b59f: push -1
        R.push((R.edx >>> 0)); // 70b5a1: push edx
        R.push(0xffffffff); // 70b5a2: push -1
        R.push((R.ecx >>> 0)); // 70b5a4: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 70b5a5: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x1fd0); // 70b5ab: push 0x1fd0
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70b5b0: call 0x6d6f70
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b5b5: mov dl, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70b5b8: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 70b5be: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70b5c0: sete al
        R.push(0x3fc66666); // 70b5c3: push 0x3fc66666
        R.push((R.eax >>> 0)); // 70b5c8: push eax
        pc = 0x70b839; continue; // 70b5c9: jmp 0x70b839
      case 0x70b5ce:
        R.sub((R.ebp >>> 0), 0x1, 32); // 70b5ce: cmp ebp, 1
        if (R.zf) { pc = 0x70b5db; continue; } // 70b5d1: je 0x70b5db
        pc = 0x70b5d3; continue;
      case 0x70b5d3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b5d3: mov al, byte ptr [esp + 0x16]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70b5d7: test al, al
        if (R.zf) { pc = 0x70b61e; continue; } // 70b5d9: je 0x70b61e
        pc = 0x70b5db; continue;
      case 0x70b5db:
        R.edx = (((R.m.u16(((R.ecx + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 70b5db: movsx edx, word ptr [ecx + 0x8ed0]
        R.eax = (0x2e8ba2e9) | 0; // 70b5e2: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 70b5e7: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 70b5e9: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 70b5eb: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 70b5ed: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 70b5f0: add edx, eax
        R.sub((R.edx >>> 0), 0x50, 32); // 70b5f2: cmp edx, 0x50
        if (R.cL) { pc = 0x70b602; continue; } // 70b5f5: jl 0x70b602
        pc = 0x70b5f7; continue;
      case 0x70b5f7:
        R.sub(R.m.u16(((R.ecx + 0x8ed4) | 0) >>> 0), 0x3de, 16); // 70b5f7: cmp word ptr [ecx + 0x8ed4], 0x3de
        if (R.zf) { pc = 0x70b607; continue; } // 70b600: je 0x70b607
        pc = 0x70b602; continue;
      case 0x70b602:
        R.sub((R.edx >>> 0), 0x6e, 32); // 70b602: cmp edx, 0x6e
        if (R.cL) { pc = 0x70b61e; continue; } // 70b605: jl 0x70b61e
        pc = 0x70b607; continue;
      case 0x70b607:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b607: mov dl, byte ptr [esi + 0x27]
        R.push(0x0); // 70b60a: push 0
        R.push(0xffffffff); // 70b60c: push -1
        R.push(0xffffffff); // 70b60e: push -1
        R.push((R.edx >>> 0)); // 70b610: push edx
        R.push(0xffffffff); // 70b611: push -1
        R.push((R.ecx >>> 0)); // 70b613: push ecx
        R.push(0x1fd1); // 70b614: push 0x1fd1
        pc = 0x70b80a; continue; // 70b619: jmp 0x70b80a
      case 0x70b61e:
        R.sub(R.m.u8(((R.esp + 0x10) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 70b61e: cmp byte ptr [esp + 0x10], bl
        if (!R.zf) { pc = 0x70b74a; continue; } // 70b622: jne 0x70b74a
        pc = 0x70b628; continue;
      case 0x70b628:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b628: mov al, byte ptr [esp + 0x16]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70b62c: test al, al
        if (!R.zf) { pc = 0x70b74a; continue; } // 70b62e: jne 0x70b74a
        pc = 0x70b634; continue;
      case 0x70b634:
        R.edx = (((R.m.u16(((R.ecx + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 70b634: movsx edx, word ptr [ecx + 0x8ed0]
        R.eax = (0x2e8ba2e9) | 0; // 70b63b: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 70b640: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 70b642: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 70b644: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 70b646: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 70b649: add edx, eax
        R.sub((R.edx >>> 0), 0x46, 32); // 70b64b: cmp edx, 0x46
        if (R.cL) { pc = 0x70b74a; continue; } // 70b64e: jl 0x70b74a
        pc = 0x70b654; continue;
      case 0x70b654:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b654: mov al, byte ptr [esi + 0x27]
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0xff); // 70b657: mov byte ptr [esp + 0x12], 0xff
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70b65c: test al, al
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70b65e: sete dl
        R.push((R.edx >>> 0)); // 70b661: push edx
        R.call(0x6cbbb0, { n: 1, thisEcx: true, calleeClean: true }); // 70b662: call 0x6cbbb0
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70b667: mov ecx, dword ptr [esi + 0x19e]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 70b66d: mov bl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b66f: mov al, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 70b672: push eax
        R.call(0x6cbbb0, { n: 1, thisEcx: true, calleeClean: true }); // 70b673: call 0x6cbbb0
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 70b678: cmp al, bl
        if (!R.cL) { pc = 0x70b68c; continue; } // 70b67a: jge 0x70b68c
        pc = 0x70b67c; continue;
      case 0x70b67c:
        R.ecx = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 70b67c: movsx ecx, byte ptr [esi + 0x27]
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70b680: mov edx, dword ptr [esi + 0x19e]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b686: mov bl, byte ptr [ecx + edx + 4]
        pc = 0x70b690; continue; // 70b68a: jmp 0x70b690
      case 0x70b68c:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b68c: mov bl, byte ptr [esp + 0x12]
        pc = 0x70b690; continue;
      case 0x70b690:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70b690: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (0x2e8ba2e9) | 0; // 70b696: mov eax, 0x2e8ba2e9
        R.edx = (((R.m.u16(((R.ecx + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 70b69b: movsx edx, word ptr [ecx + 0x8ed0]
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 70b6a2: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 70b6a4: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 70b6a6: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 70b6a8: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 70b6ab: add edx, eax
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 70b6ad: cmp bl, 0xff
        if (!R.zf) { pc = 0x70b6e5; continue; } // 70b6b0: jne 0x70b6e5
        pc = 0x70b6b2; continue;
      case 0x70b6b2:
        R.sub(((R.edx >>> 0) & 0xffff), 0x55, 16); // 70b6b2: cmp dx, 0x55
        if (R.cL) { pc = 0x70b6be; continue; } // 70b6b6: jl 0x70b6be
        pc = 0x70b6b8; continue;
      case 0x70b6b8:
        R.sub(((R.edx >>> 0) & 0xffff), 0x5a, 16); // 70b6b8: cmp dx, 0x5a
        if (R.cL) { pc = 0x70b6c4; continue; } // 70b6bc: jl 0x70b6c4
        pc = 0x70b6be; continue;
      case 0x70b6be:
        R.sub(((R.edx >>> 0) & 0xffff), 0x73, 16); // 70b6be: cmp dx, 0x73
        if (R.cL) { pc = 0x70b6d9; continue; } // 70b6c2: jl 0x70b6d9
        pc = 0x70b6c4; continue;
      case 0x70b6c4:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b6c4: mov dl, byte ptr [esi + 0x27]
        R.push(0x3fb9999a); // 70b6c7: push 0x3fb9999a
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 70b6cc: test dl, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70b6ce: sete dl
        R.ebp = (0x1fd8) | 0; // 70b6d1: mov ebp, 0x1fd8
        R.push((R.edx >>> 0)); // 70b6d6: push edx
        pc = 0x70b71f; continue; // 70b6d7: jmp 0x70b71f
      case 0x70b6d9:
        R.ebp = (0x1fd6) | 0; // 70b6d9: mov ebp, 0x1fd6
        R.push(0x3faccccd); // 70b6de: push 0x3faccccd
        pc = 0x70b716; continue; // 70b6e3: jmp 0x70b716
      case 0x70b6e5:
        R.sub(((R.edx >>> 0) & 0xffff), 0x55, 16); // 70b6e5: cmp dx, 0x55
        if (R.cL) { pc = 0x70b6f1; continue; } // 70b6e9: jl 0x70b6f1
        pc = 0x70b6eb; continue;
      case 0x70b6eb:
        R.sub(((R.edx >>> 0) & 0xffff), 0x5a, 16); // 70b6eb: cmp dx, 0x5a
        if (R.cL) { pc = 0x70b6f7; continue; } // 70b6ef: jl 0x70b6f7
        pc = 0x70b6f1; continue;
      case 0x70b6f1:
        R.sub(((R.edx >>> 0) & 0xffff), 0x73, 16); // 70b6f1: cmp dx, 0x73
        if (R.cL) { pc = 0x70b70c; continue; } // 70b6f5: jl 0x70b70c
        pc = 0x70b6f7; continue;
      case 0x70b6f7:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b6f7: mov dl, byte ptr [esi + 0x27]
        R.push(0x3fd33333); // 70b6fa: push 0x3fd33333
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 70b6ff: test dl, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70b701: sete dl
        R.ebp = (0x1fd9) | 0; // 70b704: mov ebp, 0x1fd9
        R.push((R.edx >>> 0)); // 70b709: push edx
        pc = 0x70b71f; continue; // 70b70a: jmp 0x70b71f
      case 0x70b70c:
        R.ebp = (0x1fd7) | 0; // 70b70c: mov ebp, 0x1fd7
        R.push(0x3fb33333); // 70b711: push 0x3fb33333
        pc = 0x70b716; continue;
      case 0x70b716:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b716: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70b719: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70b71b: sete al
        R.push((R.eax >>> 0)); // 70b71e: push eax
        pc = 0x70b71f; continue;
      case 0x70b71f:
        R.call(0x6bb950, { n: 2, thisEcx: true, calleeClean: true }); // 70b71f: call 0x6bb950
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b724: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70b727: mov eax, dword ptr [esi + 0x19e]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70b72d: movsx ecx, bl
        R.push((R.ecx >>> 0)); // 70b730: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70b731: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 70b737: push -1
        R.push(0xffffffff); // 70b739: push -1
        R.push((R.edx >>> 0)); // 70b73b: push edx
        R.push(0xffffffff); // 70b73c: push -1
        R.push((R.eax >>> 0)); // 70b73e: push eax
        R.push((R.ebp >>> 0)); // 70b73f: push ebp
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70b740: call 0x6d6f70
        pc = 0x70b83e; continue; // 70b745: jmp 0x70b83e
      case 0x70b74a:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 70b74a: test ebp, ebp
        if (!R.cL) { pc = 0x70b7d4; continue; } // 70b74c: jge 0x70b7d4
        pc = 0x70b752; continue;
      case 0x70b752:
        R.sub((R.ebp >>> 0), 0xfffffffd, 32); // 70b752: cmp ebp, -3
        if (R.cLE) { pc = 0x70b7d4; continue; } // 70b755: jle 0x70b7d4
        pc = 0x70b757; continue;
      case 0x70b757:
        R.edx = (((R.m.u16(((R.ecx + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 70b757: movsx edx, word ptr [ecx + 0x8ed0]
        R.eax = (0x2e8ba2e9) | 0; // 70b75e: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 70b763: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 70b765: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 70b767: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 70b769: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 70b76c: add edx, eax
        R.sub((R.edx >>> 0), 0x50, 32); // 70b76e: cmp edx, 0x50
        if (!R.cL) { pc = 0x70b79b; continue; } // 70b771: jge 0x70b79b
        pc = 0x70b773; continue;
      case 0x70b773:
        R.sub((R.edx >>> 0), 0x46, 32); // 70b773: cmp edx, 0x46
        if (R.cL) { pc = 0x70b77f; continue; } // 70b776: jl 0x70b77f
        pc = 0x70b778; continue;
      case 0x70b778:
        R.sub(R.m.u8(((R.esp + 0x10) | 0) >>> 0), 0x1, 8); // 70b778: cmp byte ptr [esp + 0x10], 1
        if (R.zf) { pc = 0x70b79b; continue; } // 70b77d: je 0x70b79b
        pc = 0x70b77f; continue;
      case 0x70b77f:
        R.sub((R.edx >>> 0), 0x3c, 32); // 70b77f: cmp edx, 0x3c
        if (R.cL) { pc = 0x70b7d4; continue; } // 70b782: jl 0x70b7d4
        pc = 0x70b784; continue;
      case 0x70b784:
        R.sub(R.m.u8(((R.esp + 0x10) | 0) >>> 0), 0x1, 8); // 70b784: cmp byte ptr [esp + 0x10], 1
        if (!R.zf) { pc = 0x70b7d4; continue; } // 70b789: jne 0x70b7d4
        pc = 0x70b78b; continue;
      case 0x70b78b:
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 70b78b: mov ebp, dword ptr [esp + 0x1c]
        R.eax = (0x1) | 0; // 70b78f: mov eax, 1
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 70b794: sub eax, ebp
        R.sub((R.eax >>> 0), 0xfffffffe, 32); // 70b796: cmp eax, -2
        if (!R.zf) { pc = 0x70b7d4; continue; } // 70b799: jne 0x70b7d4
        pc = 0x70b79b; continue;
      case 0x70b79b:
        R.sub(((R.edx >>> 0) & 0xffff), 0x55, 16); // 70b79b: cmp dx, 0x55
        if (R.cL) { pc = 0x70b7a7; continue; } // 70b79f: jl 0x70b7a7
        pc = 0x70b7a1; continue;
      case 0x70b7a1:
        R.sub(((R.edx >>> 0) & 0xffff), 0x5a, 16); // 70b7a1: cmp dx, 0x5a
        if (R.cL) { pc = 0x70b7ad; continue; } // 70b7a5: jl 0x70b7ad
        pc = 0x70b7a7; continue;
      case 0x70b7a7:
        R.sub(((R.edx >>> 0) & 0xffff), 0x73, 16); // 70b7a7: cmp dx, 0x73
        if (R.cL) { pc = 0x70b7b4; continue; } // 70b7ab: jl 0x70b7b4
        pc = 0x70b7ad; continue;
      case 0x70b7ad:
        R.eax = (0x1fdb) | 0; // 70b7ad: mov eax, 0x1fdb
        pc = 0x70b7b9; continue; // 70b7b2: jmp 0x70b7b9
      case 0x70b7b4:
        R.eax = (0x1fda) | 0; // 70b7b4: mov eax, 0x1fda
        pc = 0x70b7b9; continue;
      case 0x70b7b9:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b7b9: mov dl, byte ptr [esi + 0x27]
        R.push(0x0); // 70b7bc: push 0
        R.push(0xffffffff); // 70b7be: push -1
        R.push(0xffffffff); // 70b7c0: push -1
        R.push((R.edx >>> 0)); // 70b7c2: push edx
        R.push(0xffffffff); // 70b7c3: push -1
        R.push((R.ecx >>> 0)); // 70b7c5: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 70b7c6: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push((R.eax >>> 0)); // 70b7cc: push eax
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70b7cd: call 0x6d6f70
        pc = 0x70b83e; continue; // 70b7d2: jmp 0x70b83e
      case 0x70b7d4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b7d4: mov al, byte ptr [esp + 0x16]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70b7d8: test al, al
        if (R.zf) { pc = 0x70b82b; continue; } // 70b7da: je 0x70b82b
        pc = 0x70b7dc; continue;
      case 0x70b7dc:
        R.edx = (((R.m.u16(((R.ecx + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 70b7dc: movsx edx, word ptr [ecx + 0x8ed0]
        R.eax = (0x2e8ba2e9) | 0; // 70b7e3: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 70b7e8: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 70b7ea: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 70b7ec: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 70b7ee: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 70b7f1: add edx, eax
        R.sub((R.edx >>> 0), 0x50, 32); // 70b7f3: cmp edx, 0x50
        if (!R.cL) { pc = 0x70b82b; continue; } // 70b7f6: jge 0x70b82b
        pc = 0x70b7f8; continue;
      case 0x70b7f8:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b7f8: mov dl, byte ptr [esi + 0x27]
        R.push(0x0); // 70b7fb: push 0
        R.push(0xffffffff); // 70b7fd: push -1
        R.push(0xffffffff); // 70b7ff: push -1
        R.push((R.edx >>> 0)); // 70b801: push edx
        R.push(0xffffffff); // 70b802: push -1
        R.push((R.ecx >>> 0)); // 70b804: push ecx
        R.push(0x1fdc); // 70b805: push 0x1fdc
        pc = 0x70b80a; continue;
      case 0x70b80a:
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 70b80a: mov ecx, dword ptr [ecx + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70b810: call 0x6d6f70
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b815: mov dl, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70b818: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 70b81e: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70b820: sete al
        R.push(0x3fb9999a); // 70b823: push 0x3fb9999a
        R.push((R.eax >>> 0)); // 70b828: push eax
        pc = 0x70b839; continue; // 70b829: jmp 0x70b839
      case 0x70b82b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b82b: mov dl, byte ptr [esi + 0x27]
        R.push(0x3fa00000); // 70b82e: push 0x3fa00000
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 70b833: test dl, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70b835: sete dl
        R.push((R.edx >>> 0)); // 70b838: push edx
        pc = 0x70b839; continue;
      case 0x70b839:
        R.call(0x6bb950, { n: 2, thisEcx: true, calleeClean: true }); // 70b839: call 0x6bb950
        pc = 0x70b83e; continue;
      case 0x70b83e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b83e: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70b842: test al, al
        if (R.zf) { pc = 0x70b889; continue; } // 70b844: je 0x70b889
        pc = 0x70b846; continue;
      case 0x70b846:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b846: mov al, byte ptr [esp + 0x15]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70b84a: test al, al
        if (!R.zf) { pc = 0x70b889; continue; } // 70b84c: jne 0x70b889
        pc = 0x70b84e; continue;
      case 0x70b84e:
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 70b84e: mov ecx, dword ptr [edi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 70b854: test ecx, ecx
        if (R.zf) { pc = 0x70b889; continue; } // 70b856: je 0x70b889
        pc = 0x70b858; continue;
      case 0x70b858:
        R.push((R.edi >>> 0)); // 70b858: push edi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 70b859: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 70b85e: cmp ax, 1
        if (!R.zf) { pc = 0x70b889; continue; } // 70b862: jne 0x70b889
        pc = 0x70b864; continue;
      case 0x70b864:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b864: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b867: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70b86a: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70b870: push 0
        R.push(0xffffffff); // 70b872: push -1
        R.push(0xffffffff); // 70b874: push -1
        R.push((R.ecx >>> 0)); // 70b876: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70b877: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 70b87d: push edx
        R.push((R.eax >>> 0)); // 70b87e: push eax
        R.push(0x20d5); // 70b87f: push 0x20d5
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70b884: call 0x6d6f70
        pc = 0x70b889; continue;
      case 0x70b889:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70b889: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x3dcccccd); // 70b88f: push 0x3dcccccd
        R.push((R.esi >>> 0)); // 70b894: push esi
        R.call(0x6bb8d0, { n: 2, thisEcx: true, calleeClean: true }); // 70b895: call 0x6bb8d0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b89a: mov al, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70b89d: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70b8a3: movsx eax, al
        R.push(0x5); // 70b8a6: push 5
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 70b8a8: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 70b8ab: lea eax, [eax + eax*8]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax * 2 + 0xf5bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b8ae: mov bl, byte ptr [ecx + eax*2 + 0xf5bd]
        R.eax = (((R.ecx + R.eax * 2 + 0xf5bd) | 0)) | 0; // 70b8b5: lea eax, [ecx + eax*2 + 0xf5bd]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 70b8bc: inc bl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 70b8be: mov byte ptr [eax], bl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70b8c0: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b8c5: mov cl, byte ptr [esp + 0x14]
        R.edx = ((R.eax >>> 0)) | 0; // 70b8c9: mov edx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b8cb: mov al, byte ptr [esp + 0x15]
        R.edx = (R.add((R.edx >>> 0), 0x2, 32)) | 0; // 70b8cf: add edx, 2
        R.edi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70b8d2: movsx edi, cl
        R.ebx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70b8d5: movsx ebx, al
        R.edi = (R.sub((R.edi >>> 0), (R.ebx >>> 0), 32)) | 0; // 70b8d8: sub edi, ebx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70b8da: add esp, 4
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 70b8dd: cmp edi, edx
        if (R.cLE) { pc = 0x70b948; continue; } // 70b8df: jle 0x70b948
        pc = 0x70b8e1; continue;
      case 0x70b8e1:
        R.push(0x7); // 70b8e1: push 7
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70b8e3: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70b8e8: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70b8eb: test eax, eax
        if (!R.zf) { pc = 0x70b940; continue; } // 70b8ed: jne 0x70b940
        pc = 0x70b8ef; continue;
      case 0x70b8ef:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70b8ef: mov eax, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b8f5: mov cl, byte ptr [esi + 0x27]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70b8f8: test cl, cl
        R.edx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 70b8fa: mov edx, dword ptr [eax + 0x4792]
        if (R.zf) { pc = 0x70b907; continue; } // 70b900: je 0x70b907
        pc = 0x70b902; continue;
      case 0x70b902:
        R.edx = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 70b902: mov edx, dword ptr [edx + 0x20]
        pc = 0x70b90a; continue; // 70b905: jmp 0x70b90a
      case 0x70b907:
        R.edx = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 70b907: mov edx, dword ptr [edx + 0x1c]
        pc = 0x70b90a; continue;
      case 0x70b90a:
        R.edi = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 70b90a: mov edi, dword ptr [edx + 0x53]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 70b90d: test edi, edi
        if (R.zf) { pc = 0x70b940; continue; } // 70b90f: je 0x70b940
        pc = 0x70b911; continue;
      case 0x70b911:
        R.edx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 70b911: mov edx, dword ptr [eax + 0x4792]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70b917: test cl, cl
        if (R.zf) { pc = 0x70b920; continue; } // 70b919: je 0x70b920
        pc = 0x70b91b; continue;
      case 0x70b91b:
        R.edx = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 70b91b: mov edx, dword ptr [edx + 0x20]
        pc = 0x70b923; continue; // 70b91e: jmp 0x70b923
      case 0x70b920:
        R.edx = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 70b920: mov edx, dword ptr [edx + 0x1c]
        pc = 0x70b923; continue;
      case 0x70b923:
        R.edx = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 70b923: mov edx, dword ptr [edx + 0x53]
        R.sub(R.m.u8(((R.edx + 0x77) | 0) >>> 0), 0x8, 8); // 70b926: cmp byte ptr [edx + 0x77], 8
        if (!R.zf) { pc = 0x70b940; continue; } // 70b92a: jne 0x70b940
        pc = 0x70b92c; continue;
      case 0x70b92c:
        R.push(0x0); // 70b92c: push 0
        R.push(0xffffffff); // 70b92e: push -1
        R.push(0xffffffff); // 70b930: push -1
        R.push((R.ecx >>> 0)); // 70b932: push ecx
        R.push(0xffffffff); // 70b933: push -1
        R.push((R.eax >>> 0)); // 70b935: push eax
        R.push(0x2117); // 70b936: push 0x2117
        pc = 0x70b9e2; continue; // 70b93b: jmp 0x70b9e2
      case 0x70b940:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b940: mov al, byte ptr [esp + 0x11]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b944: mov cl, byte ptr [esp + 0x10]
        pc = 0x70b948; continue;
      case 0x70b948:
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 70b948: cmp cl, al
        if (R.zf) { pc = 0x70b963; continue; } // 70b94a: je 0x70b963
        pc = 0x70b94c; continue;
      case 0x70b94c:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70b94c: movsx ecx, cl
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70b94f: movsx edx, al
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 70b952: dec ecx
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 70b953: cmp ecx, edx
        if (R.zf) { pc = 0x70b963; continue; } // 70b955: je 0x70b963
        pc = 0x70b957; continue;
      case 0x70b957:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b957: mov al, byte ptr [esp + 0x16]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70b95b: test al, al
        if (R.zf) { pc = 0x70b9ed; continue; } // 70b95d: je 0x70b9ed
        pc = 0x70b963; continue;
      case 0x70b963:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70b963: mov eax, dword ptr [esi + 0x19e]
        R.ecx = (((R.m.u16(((R.eax + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 70b969: movsx ecx, word ptr [eax + 0x8ed0]
        R.eax = (0x2e8ba2e9) | 0; // 70b970: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 70b975: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 70b977: sar edx, 1
        R.ecx = ((R.edx >>> 0)) | 0; // 70b979: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 70b97b: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 70b97e: add edx, ecx
        R.push((R.edx >>> 0)); // 70b980: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70b981: call 0x90cfc0
        R.push(0x78); // 70b986: push 0x78
        R.edi = ((R.eax >>> 0)) | 0; // 70b988: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70b98a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 70b98f: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 70b992: cmp edi, eax
        if (R.cLE) { pc = 0x70b9ed; continue; } // 70b994: jle 0x70b9ed
        pc = 0x70b996; continue;
      case 0x70b996:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70b996: mov eax, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b99c: mov cl, byte ptr [esi + 0x27]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70b99f: test cl, cl
        R.edx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 70b9a1: mov edx, dword ptr [eax + 0x4792]
        if (R.zf) { pc = 0x70b9ae; continue; } // 70b9a7: je 0x70b9ae
        pc = 0x70b9a9; continue;
      case 0x70b9a9:
        R.edx = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 70b9a9: mov edx, dword ptr [edx + 0x20]
        pc = 0x70b9b1; continue; // 70b9ac: jmp 0x70b9b1
      case 0x70b9ae:
        R.edx = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 70b9ae: mov edx, dword ptr [edx + 0x1c]
        pc = 0x70b9b1; continue;
      case 0x70b9b1:
        R.edi = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 70b9b1: mov edi, dword ptr [edx + 0x53]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 70b9b4: test edi, edi
        if (R.zf) { pc = 0x70b9ed; continue; } // 70b9b6: je 0x70b9ed
        pc = 0x70b9b8; continue;
      case 0x70b9b8:
        R.edx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 70b9b8: mov edx, dword ptr [eax + 0x4792]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70b9be: test cl, cl
        if (R.zf) { pc = 0x70b9c7; continue; } // 70b9c0: je 0x70b9c7
        pc = 0x70b9c2; continue;
      case 0x70b9c2:
        R.edx = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 70b9c2: mov edx, dword ptr [edx + 0x20]
        pc = 0x70b9ca; continue; // 70b9c5: jmp 0x70b9ca
      case 0x70b9c7:
        R.edx = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 70b9c7: mov edx, dword ptr [edx + 0x1c]
        pc = 0x70b9ca; continue;
      case 0x70b9ca:
        R.edx = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 70b9ca: mov edx, dword ptr [edx + 0x53]
        R.sub(R.m.u8(((R.edx + 0x77) | 0) >>> 0), 0x8, 8); // 70b9cd: cmp byte ptr [edx + 0x77], 8
        if (!R.zf) { pc = 0x70b9ed; continue; } // 70b9d1: jne 0x70b9ed
        pc = 0x70b9d3; continue;
      case 0x70b9d3:
        R.push(0x0); // 70b9d3: push 0
        R.push(0xffffffff); // 70b9d5: push -1
        R.push(0xffffffff); // 70b9d7: push -1
        R.push((R.ecx >>> 0)); // 70b9d9: push ecx
        R.push(0xffffffff); // 70b9da: push -1
        R.push((R.eax >>> 0)); // 70b9dc: push eax
        R.push(0x2116); // 70b9dd: push 0x2116
        pc = 0x70b9e2; continue;
      case 0x70b9e2:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70b9e2: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70b9e8: call 0x6d6f70
        pc = 0x70b9ed; continue;
      case 0x70b9ed:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70b9ed: mov al, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70b9f0: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70b9f6: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70b9f8: sete al
        R.m.w8(((R.ecx + 0x8eae) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 70b9fb: mov byte ptr [ecx + 0x8eae], al
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70ba01: mov edx, dword ptr [esi + 0x19e]
        R.edi = (R.pop()) | 0; // 70ba07: pop edi
        R.m.w32(((R.edx + 0xf582) | 0) >>> 0, 0x0); // 70ba08: mov dword ptr [edx + 0xf582], 0
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70ba12: mov eax, dword ptr [esi + 0x19e]
        R.m.w8(((R.eax + 0x8eb2) | 0) >>> 0, 0x8); // 70ba18: mov byte ptr [eax + 0x8eb2], 8
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70ba1f: mov ecx, dword ptr [esi + 0x19e]
        R.esi = (R.pop()) | 0; // 70ba25: pop esi
        R.ebp = (R.pop()) | 0; // 70ba26: pop ebp
        R.m.w8(((R.ecx + 0x1ca) | 0) >>> 0, 0x0); // 70ba27: mov byte ptr [ecx + 0x1ca], 0
        R.ebx = (R.pop()) | 0; // 70ba2e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 70ba2f: add esp, 0x214
        return R.ret(1); // 70ba35: ret 4
      case 0x70ba38:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x3d, 16); // 70ba38: cmp bp, 0x3d
        if (R.cLE) { pc = 0x70bc3a; continue; } // 70ba3c: jle 0x70bc3a
        pc = 0x70ba42; continue;
      case 0x70ba42:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 70ba42: test bl, bl
        if (R.zf) { pc = 0x70bb83; continue; } // 70ba44: je 0x70bb83
        pc = 0x70ba4a; continue;
      case 0x70ba4a:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ba4a: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ba4d: mov cl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70ba50: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70ba56: push 0
        R.push(0xffffffff); // 70ba58: push -1
        R.push(0xffffffff); // 70ba5a: push -1
        R.push((R.edx >>> 0)); // 70ba5c: push edx
        R.push((R.ecx >>> 0)); // 70ba5d: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70ba5e: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 70ba64: push eax
        R.push(0x2111); // 70ba65: push 0x2111
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70ba6a: call 0x6d6f70
        R.push(0x219f); // 70ba6f: push 0x219f
        R.ecx = ((R.edi >>> 0)) | 0; // 70ba74: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70ba76: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70ba7b: test eax, eax
        if (R.zf) { pc = 0x70ba9e; continue; } // 70ba7d: je 0x70ba9e
        pc = 0x70ba7f; continue;
      case 0x70ba7f:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ba7f: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ba82: mov cl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70ba85: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70ba8b: push 0
        R.push(0xffffffff); // 70ba8d: push -1
        R.push(0xffffffff); // 70ba8f: push -1
        R.push((R.edx >>> 0)); // 70ba91: push edx
        R.push((R.ecx >>> 0)); // 70ba92: push ecx
        R.push((R.eax >>> 0)); // 70ba93: push eax
        R.push(0x219f); // 70ba94: push 0x219f
        pc = 0x70bbac; continue; // 70ba99: jmp 0x70bbac
      case 0x70ba9e:
        R.push(0x21a0); // 70ba9e: push 0x21a0
        R.ecx = ((R.edi >>> 0)) | 0; // 70baa3: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70baa5: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70baaa: test eax, eax
        if (R.zf) { pc = 0x70bacd; continue; } // 70baac: je 0x70bacd
        pc = 0x70baae; continue;
      case 0x70baae:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70baae: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bab1: mov cl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70bab4: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70baba: push 0
        R.push(0xffffffff); // 70babc: push -1
        R.push(0xffffffff); // 70babe: push -1
        R.push((R.edx >>> 0)); // 70bac0: push edx
        R.push((R.ecx >>> 0)); // 70bac1: push ecx
        R.push((R.eax >>> 0)); // 70bac2: push eax
        R.push(0x21a0); // 70bac3: push 0x21a0
        pc = 0x70bbac; continue; // 70bac8: jmp 0x70bbac
      case 0x70bacd:
        R.push(0x21b0); // 70bacd: push 0x21b0
        R.ecx = ((R.edi >>> 0)) | 0; // 70bad2: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70bad4: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70bad9: test eax, eax
        if (R.zf) { pc = 0x70bafc; continue; } // 70badb: je 0x70bafc
        pc = 0x70badd; continue;
      case 0x70badd:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70badd: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bae0: mov cl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70bae3: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70bae9: push 0
        R.push(0xffffffff); // 70baeb: push -1
        R.push(0xffffffff); // 70baed: push -1
        R.push((R.edx >>> 0)); // 70baef: push edx
        R.push((R.ecx >>> 0)); // 70baf0: push ecx
        R.push((R.eax >>> 0)); // 70baf1: push eax
        R.push(0x21b0); // 70baf2: push 0x21b0
        pc = 0x70bbac; continue; // 70baf7: jmp 0x70bbac
      case 0x70bafc:
        R.push(0x21b3); // 70bafc: push 0x21b3
        R.ecx = ((R.edi >>> 0)) | 0; // 70bb01: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70bb03: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70bb08: test eax, eax
        if (R.zf) { pc = 0x70bb2b; continue; } // 70bb0a: je 0x70bb2b
        pc = 0x70bb0c; continue;
      case 0x70bb0c:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bb0c: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bb0f: mov cl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70bb12: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70bb18: push 0
        R.push(0xffffffff); // 70bb1a: push -1
        R.push(0xffffffff); // 70bb1c: push -1
        R.push((R.edx >>> 0)); // 70bb1e: push edx
        R.push((R.ecx >>> 0)); // 70bb1f: push ecx
        R.push((R.eax >>> 0)); // 70bb20: push eax
        R.push(0x21b3); // 70bb21: push 0x21b3
        pc = 0x70bbac; continue; // 70bb26: jmp 0x70bbac
      case 0x70bb2b:
        R.push(0x21b4); // 70bb2b: push 0x21b4
        R.ecx = ((R.edi >>> 0)) | 0; // 70bb30: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70bb32: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70bb37: test eax, eax
        if (R.zf) { pc = 0x70bb57; continue; } // 70bb39: je 0x70bb57
        pc = 0x70bb3b; continue;
      case 0x70bb3b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bb3b: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bb3e: mov cl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70bb41: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70bb47: push 0
        R.push(0xffffffff); // 70bb49: push -1
        R.push(0xffffffff); // 70bb4b: push -1
        R.push((R.edx >>> 0)); // 70bb4d: push edx
        R.push((R.ecx >>> 0)); // 70bb4e: push ecx
        R.push((R.eax >>> 0)); // 70bb4f: push eax
        R.push(0x21b4); // 70bb50: push 0x21b4
        pc = 0x70bbac; continue; // 70bb55: jmp 0x70bbac
      case 0x70bb57:
        R.push(0x21b5); // 70bb57: push 0x21b5
        R.ecx = ((R.edi >>> 0)) | 0; // 70bb5c: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70bb5e: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70bb63: test eax, eax
        if (R.zf) { pc = 0x70bbb7; continue; } // 70bb65: je 0x70bbb7
        pc = 0x70bb67; continue;
      case 0x70bb67:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bb67: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bb6a: mov cl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70bb6d: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70bb73: push 0
        R.push(0xffffffff); // 70bb75: push -1
        R.push(0xffffffff); // 70bb77: push -1
        R.push((R.edx >>> 0)); // 70bb79: push edx
        R.push((R.ecx >>> 0)); // 70bb7a: push ecx
        R.push((R.eax >>> 0)); // 70bb7b: push eax
        R.push(0x21b5); // 70bb7c: push 0x21b5
        pc = 0x70bbac; continue; // 70bb81: jmp 0x70bbac
      case 0x70bb83:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bb83: mov al, byte ptr [esp + 0x14]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bb87: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bb8a: mov cl, byte ptr [edi + 0x2e]
        R.push(0x0); // 70bb8d: push 0
        R.push(0xffffffff); // 70bb8f: push -1
        R.push(0xffffffff); // 70bb91: push -1
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70bb93: test al, al
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70bb95: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 70bb9b: push edx
        R.push((R.ecx >>> 0)); // 70bb9c: push ecx
        R.push((R.eax >>> 0)); // 70bb9d: push eax
        if (R.zf) { pc = 0x70bba7; continue; } // 70bb9e: je 0x70bba7
        pc = 0x70bba0; continue;
      case 0x70bba0:
        R.push(0x210f); // 70bba0: push 0x210f
        pc = 0x70bbac; continue; // 70bba5: jmp 0x70bbac
      case 0x70bba7:
        R.push(0x1fe6); // 70bba7: push 0x1fe6
        pc = 0x70bbac; continue;
      case 0x70bbac:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70bbac: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70bbb2: call 0x6d6f70
        pc = 0x70bbb7; continue;
      case 0x70bbb7:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bbb7: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bbba: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70bbbd: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70bbc3: push 0
        R.push(0xffffffff); // 70bbc5: push -1
        R.push(0xffffffff); // 70bbc7: push -1
        R.push((R.edx >>> 0)); // 70bbc9: push edx
        R.push((R.ecx >>> 0)); // 70bbca: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70bbcb: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 70bbd1: push eax
        R.push(0x211c); // 70bbd2: push 0x211c
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70bbd7: call 0x6d6f70
        R.m.w16(((R.edi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x35) | 0) >>> 0), 0x8c, 16)); // 70bbdc: add word ptr [edi + 0x35], 0x8c
        R.push(0x3); // 70bbe2: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70bbe4: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bbe9: mov cl, byte ptr [edi + 0x2b]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70bbec: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 70bbef: inc al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 70bbf1: add cl, al
        R.push(0x0); // 70bbf3: push 0
        R.m.w8(((R.edi + 0x2b) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 70bbf5: mov byte ptr [edi + 0x2b], cl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bbf8: mov al, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70bbfb: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x1); // 70bc01: push 1
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70bc03: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bc05: mov al, byte ptr [ecx + 0x8ea8]
        R.push(0x0); // 70bc0b: push 0
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70bc0d: sete dl
        R.push((R.edx >>> 0)); // 70bc10: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bc11: mov dl, byte ptr [ecx + 0x8ea7]
        R.push(0x0); // 70bc17: push 0
        R.push((R.eax >>> 0)); // 70bc19: push eax
        R.push((R.edx >>> 0)); // 70bc1a: push edx
        R.call(0x6cd770, { n: 7, thisEcx: true, calleeClean: true }); // 70bc1b: call 0x6cd770
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70bc20: mov eax, dword ptr [esi + 0x19e]
        R.edi = (R.pop()) | 0; // 70bc26: pop edi
        R.esi = (R.pop()) | 0; // 70bc27: pop esi
        R.ebp = (R.pop()) | 0; // 70bc28: pop ebp
        R.m.w8(((R.eax + 0x1cd) | 0) >>> 0, 0x1); // 70bc29: mov byte ptr [eax + 0x1cd], 1
        R.ebx = (R.pop()) | 0; // 70bc30: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 70bc31: add esp, 0x214
        return R.ret(1); // 70bc37: ret 4
      case 0x70bc3a:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x33, 16); // 70bc3a: cmp bp, 0x33
        if (R.cLE) { pc = 0x70be61; continue; } // 70bc3e: jle 0x70be61
        pc = 0x70bc44; continue;
      case 0x70bc44:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 70bc44: test bl, bl
        if (R.zf) { pc = 0x70bd85; continue; } // 70bc46: je 0x70bd85
        pc = 0x70bc4c; continue;
      case 0x70bc4c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bc4c: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bc4f: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70bc52: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70bc58: push 0
        R.push(0xffffffff); // 70bc5a: push -1
        R.push(0xffffffff); // 70bc5c: push -1
        R.push((R.ecx >>> 0)); // 70bc5e: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70bc5f: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 70bc65: push edx
        R.push((R.eax >>> 0)); // 70bc66: push eax
        R.push(0x2111); // 70bc67: push 0x2111
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70bc6c: call 0x6d6f70
        R.push(0x219f); // 70bc71: push 0x219f
        R.ecx = ((R.edi >>> 0)) | 0; // 70bc76: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70bc78: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70bc7d: test eax, eax
        if (R.zf) { pc = 0x70bca0; continue; } // 70bc7f: je 0x70bca0
        pc = 0x70bc81; continue;
      case 0x70bc81:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bc81: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bc84: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70bc87: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70bc8d: push 0
        R.push(0xffffffff); // 70bc8f: push -1
        R.push(0xffffffff); // 70bc91: push -1
        R.push((R.ecx >>> 0)); // 70bc93: push ecx
        R.push((R.edx >>> 0)); // 70bc94: push edx
        R.push((R.eax >>> 0)); // 70bc95: push eax
        R.push(0x219f); // 70bc96: push 0x219f
        pc = 0x70bdae; continue; // 70bc9b: jmp 0x70bdae
      case 0x70bca0:
        R.push(0x21a0); // 70bca0: push 0x21a0
        R.ecx = ((R.edi >>> 0)) | 0; // 70bca5: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70bca7: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70bcac: test eax, eax
        if (R.zf) { pc = 0x70bccf; continue; } // 70bcae: je 0x70bccf
        pc = 0x70bcb0; continue;
      case 0x70bcb0:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bcb0: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bcb3: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70bcb6: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70bcbc: push 0
        R.push(0xffffffff); // 70bcbe: push -1
        R.push(0xffffffff); // 70bcc0: push -1
        R.push((R.ecx >>> 0)); // 70bcc2: push ecx
        R.push((R.edx >>> 0)); // 70bcc3: push edx
        R.push((R.eax >>> 0)); // 70bcc4: push eax
        R.push(0x21a0); // 70bcc5: push 0x21a0
        pc = 0x70bdae; continue; // 70bcca: jmp 0x70bdae
      case 0x70bccf:
        R.push(0x21b0); // 70bccf: push 0x21b0
        R.ecx = ((R.edi >>> 0)) | 0; // 70bcd4: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70bcd6: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70bcdb: test eax, eax
        if (R.zf) { pc = 0x70bcfe; continue; } // 70bcdd: je 0x70bcfe
        pc = 0x70bcdf; continue;
      case 0x70bcdf:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bcdf: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bce2: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70bce5: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70bceb: push 0
        R.push(0xffffffff); // 70bced: push -1
        R.push(0xffffffff); // 70bcef: push -1
        R.push((R.ecx >>> 0)); // 70bcf1: push ecx
        R.push((R.edx >>> 0)); // 70bcf2: push edx
        R.push((R.eax >>> 0)); // 70bcf3: push eax
        R.push(0x21b0); // 70bcf4: push 0x21b0
        pc = 0x70bdae; continue; // 70bcf9: jmp 0x70bdae
      case 0x70bcfe:
        R.push(0x21b3); // 70bcfe: push 0x21b3
        R.ecx = ((R.edi >>> 0)) | 0; // 70bd03: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70bd05: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70bd0a: test eax, eax
        if (R.zf) { pc = 0x70bd2d; continue; } // 70bd0c: je 0x70bd2d
        pc = 0x70bd0e; continue;
      case 0x70bd0e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bd0e: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bd11: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70bd14: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70bd1a: push 0
        R.push(0xffffffff); // 70bd1c: push -1
        R.push(0xffffffff); // 70bd1e: push -1
        R.push((R.ecx >>> 0)); // 70bd20: push ecx
        R.push((R.edx >>> 0)); // 70bd21: push edx
        R.push((R.eax >>> 0)); // 70bd22: push eax
        R.push(0x21b3); // 70bd23: push 0x21b3
        pc = 0x70bdae; continue; // 70bd28: jmp 0x70bdae
      case 0x70bd2d:
        R.push(0x21b4); // 70bd2d: push 0x21b4
        R.ecx = ((R.edi >>> 0)) | 0; // 70bd32: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70bd34: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70bd39: test eax, eax
        if (R.zf) { pc = 0x70bd59; continue; } // 70bd3b: je 0x70bd59
        pc = 0x70bd3d; continue;
      case 0x70bd3d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bd3d: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bd40: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70bd43: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70bd49: push 0
        R.push(0xffffffff); // 70bd4b: push -1
        R.push(0xffffffff); // 70bd4d: push -1
        R.push((R.ecx >>> 0)); // 70bd4f: push ecx
        R.push((R.edx >>> 0)); // 70bd50: push edx
        R.push((R.eax >>> 0)); // 70bd51: push eax
        R.push(0x21b4); // 70bd52: push 0x21b4
        pc = 0x70bdae; continue; // 70bd57: jmp 0x70bdae
      case 0x70bd59:
        R.push(0x21b5); // 70bd59: push 0x21b5
        R.ecx = ((R.edi >>> 0)) | 0; // 70bd5e: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70bd60: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70bd65: test eax, eax
        if (R.zf) { pc = 0x70bdb9; continue; } // 70bd67: je 0x70bdb9
        pc = 0x70bd69; continue;
      case 0x70bd69:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bd69: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bd6c: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70bd6f: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70bd75: push 0
        R.push(0xffffffff); // 70bd77: push -1
        R.push(0xffffffff); // 70bd79: push -1
        R.push((R.ecx >>> 0)); // 70bd7b: push ecx
        R.push((R.edx >>> 0)); // 70bd7c: push edx
        R.push((R.eax >>> 0)); // 70bd7d: push eax
        R.push(0x21b5); // 70bd7e: push 0x21b5
        pc = 0x70bdae; continue; // 70bd83: jmp 0x70bdae
      case 0x70bd85:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bd85: mov al, byte ptr [esp + 0x14]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bd89: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bd8c: mov dl, byte ptr [edi + 0x2e]
        R.push(0x0); // 70bd8f: push 0
        R.push(0xffffffff); // 70bd91: push -1
        R.push(0xffffffff); // 70bd93: push -1
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70bd95: test al, al
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70bd97: mov eax, dword ptr [esi + 0x19e]
        R.push((R.ecx >>> 0)); // 70bd9d: push ecx
        R.push((R.edx >>> 0)); // 70bd9e: push edx
        R.push((R.eax >>> 0)); // 70bd9f: push eax
        if (R.zf) { pc = 0x70bda9; continue; } // 70bda0: je 0x70bda9
        pc = 0x70bda2; continue;
      case 0x70bda2:
        R.push(0x210f); // 70bda2: push 0x210f
        pc = 0x70bdae; continue; // 70bda7: jmp 0x70bdae
      case 0x70bda9:
        R.push(0x1fe4); // 70bda9: push 0x1fe4
        pc = 0x70bdae; continue;
      case 0x70bdae:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70bdae: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70bdb4: call 0x6d6f70
        pc = 0x70bdb9; continue;
      case 0x70bdb9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bdb9: mov al, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 70bdbc: cmp al, 1
        if (!R.zf) { pc = 0x70bdcf; continue; } // 70bdbe: jne 0x70bdcf
        pc = 0x70bdc0; continue;
      case 0x70bdc0:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70bdc0: mov eax, dword ptr [esi + 0x19e]
        R.m.w8(((R.eax + 0x8ea8) | 0) >>> 0, 0xff); // 70bdc6: mov byte ptr [eax + 0x8ea8], 0xff
        pc = 0x70bde0; continue; // 70bdcd: jmp 0x70bde0
      case 0x70bdcf:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70bdcf: test al, al
        if (!R.zf) { pc = 0x70bde0; continue; } // 70bdd1: jne 0x70bde0
        pc = 0x70bdd3; continue;
      case 0x70bdd3:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70bdd3: mov ecx, dword ptr [esi + 0x19e]
        R.m.w8(((R.ecx + 0x8ea8) | 0) >>> 0, 0xc); // 70bdd9: mov byte ptr [ecx + 0x8ea8], 0xc
        pc = 0x70bde0; continue;
      case 0x70bde0:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70bde0: mov edx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bde6: mov al, byte ptr [esi + 0x27]
        R.push(0x0); // 70bde9: push 0
        R.push(0xffffffff); // 70bdeb: push -1
        R.m.w8(((R.edx + 0x8eae) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 70bded: mov byte ptr [edx + 0x8eae], al
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70bdf3: mov ecx, dword ptr [esi + 0x19e]
        R.push(0xffffffff); // 70bdf9: push -1
        R.m.w32(((R.ecx + 0xf582) | 0) >>> 0, 0x0); // 70bdfb: mov dword ptr [ecx + 0xf582], 0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70be05: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70be08: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70be0b: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 70be11: push edx
        R.push((R.ecx >>> 0)); // 70be12: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70be13: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 70be19: push eax
        R.push(0x211c); // 70be1a: push 0x211c
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70be1f: call 0x6d6f70
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70be24: mov edx, dword ptr [esi + 0x19e]
        R.push(0x0); // 70be2a: push 0
        R.push(0xffffffff); // 70be2c: push -1
        R.push(0xffffffff); // 70be2e: push -1
        R.m.w8(((R.edx + 0x8eb2) | 0) >>> 0, 0x3); // 70be30: mov byte ptr [edx + 0x8eb2], 3
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70be37: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70be3a: mov eax, dword ptr [esi + 0x19e]
        R.push((R.ecx >>> 0)); // 70be40: push ecx
        R.push(0xffffffff); // 70be41: push -1
        R.push((R.eax >>> 0)); // 70be43: push eax
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70be44: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0x1f75); // 70be4a: push 0x1f75
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70be4f: call 0x6d6f70
        R.edi = (R.pop()) | 0; // 70be54: pop edi
        R.esi = (R.pop()) | 0; // 70be55: pop esi
        R.ebp = (R.pop()) | 0; // 70be56: pop ebp
        R.ebx = (R.pop()) | 0; // 70be57: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 70be58: add esp, 0x214
        return R.ret(1); // 70be5e: ret 4
      case 0x70be61:
        R.push(0x3); // 70be61: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70be63: call 0x90cfc0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70be68: mov dl, byte ptr [edi + 0x2b]
        R.m.w16(((R.edi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x35) | 0) >>> 0), 0xc8, 16)); // 70be6b: add word ptr [edi + 0x35], 0xc8
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70be71: add esp, 4
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 70be74: add dl, al
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 70be76: test bl, bl
        R.m.w8(((R.edi + 0x2b) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 70be78: mov byte ptr [edi + 0x2b], dl
        if (R.zf) { pc = 0x70bfba; continue; } // 70be7b: je 0x70bfba
        pc = 0x70be81; continue;
      case 0x70be81:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70be81: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70be84: mov cl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70be87: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70be8d: push 0
        R.push(0xffffffff); // 70be8f: push -1
        R.push(0xffffffff); // 70be91: push -1
        R.push((R.edx >>> 0)); // 70be93: push edx
        R.push((R.ecx >>> 0)); // 70be94: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70be95: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 70be9b: push eax
        R.push(0x2112); // 70be9c: push 0x2112
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70bea1: call 0x6d6f70
        R.push(0x219f); // 70bea6: push 0x219f
        R.ecx = ((R.edi >>> 0)) | 0; // 70beab: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70bead: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70beb2: test eax, eax
        if (R.zf) { pc = 0x70bed5; continue; } // 70beb4: je 0x70bed5
        pc = 0x70beb6; continue;
      case 0x70beb6:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70beb6: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70beb9: mov cl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70bebc: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70bec2: push 0
        R.push(0xffffffff); // 70bec4: push -1
        R.push(0xffffffff); // 70bec6: push -1
        R.push((R.edx >>> 0)); // 70bec8: push edx
        R.push((R.ecx >>> 0)); // 70bec9: push ecx
        R.push((R.eax >>> 0)); // 70beca: push eax
        R.push(0x219f); // 70becb: push 0x219f
        pc = 0x70bfe3; continue; // 70bed0: jmp 0x70bfe3
      case 0x70bed5:
        R.push(0x21a0); // 70bed5: push 0x21a0
        R.ecx = ((R.edi >>> 0)) | 0; // 70beda: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70bedc: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70bee1: test eax, eax
        if (R.zf) { pc = 0x70bf04; continue; } // 70bee3: je 0x70bf04
        pc = 0x70bee5; continue;
      case 0x70bee5:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bee5: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bee8: mov cl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70beeb: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70bef1: push 0
        R.push(0xffffffff); // 70bef3: push -1
        R.push(0xffffffff); // 70bef5: push -1
        R.push((R.edx >>> 0)); // 70bef7: push edx
        R.push((R.ecx >>> 0)); // 70bef8: push ecx
        R.push((R.eax >>> 0)); // 70bef9: push eax
        R.push(0x21a0); // 70befa: push 0x21a0
        pc = 0x70bfe3; continue; // 70beff: jmp 0x70bfe3
      case 0x70bf04:
        R.push(0x21b0); // 70bf04: push 0x21b0
        R.ecx = ((R.edi >>> 0)) | 0; // 70bf09: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70bf0b: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70bf10: test eax, eax
        if (R.zf) { pc = 0x70bf33; continue; } // 70bf12: je 0x70bf33
        pc = 0x70bf14; continue;
      case 0x70bf14:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bf14: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bf17: mov cl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70bf1a: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70bf20: push 0
        R.push(0xffffffff); // 70bf22: push -1
        R.push(0xffffffff); // 70bf24: push -1
        R.push((R.edx >>> 0)); // 70bf26: push edx
        R.push((R.ecx >>> 0)); // 70bf27: push ecx
        R.push((R.eax >>> 0)); // 70bf28: push eax
        R.push(0x21b0); // 70bf29: push 0x21b0
        pc = 0x70bfe3; continue; // 70bf2e: jmp 0x70bfe3
      case 0x70bf33:
        R.push(0x21b3); // 70bf33: push 0x21b3
        R.ecx = ((R.edi >>> 0)) | 0; // 70bf38: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70bf3a: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70bf3f: test eax, eax
        if (R.zf) { pc = 0x70bf62; continue; } // 70bf41: je 0x70bf62
        pc = 0x70bf43; continue;
      case 0x70bf43:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bf43: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bf46: mov cl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70bf49: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70bf4f: push 0
        R.push(0xffffffff); // 70bf51: push -1
        R.push(0xffffffff); // 70bf53: push -1
        R.push((R.edx >>> 0)); // 70bf55: push edx
        R.push((R.ecx >>> 0)); // 70bf56: push ecx
        R.push((R.eax >>> 0)); // 70bf57: push eax
        R.push(0x21b3); // 70bf58: push 0x21b3
        pc = 0x70bfe3; continue; // 70bf5d: jmp 0x70bfe3
      case 0x70bf62:
        R.push(0x21b4); // 70bf62: push 0x21b4
        R.ecx = ((R.edi >>> 0)) | 0; // 70bf67: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70bf69: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70bf6e: test eax, eax
        if (R.zf) { pc = 0x70bf8e; continue; } // 70bf70: je 0x70bf8e
        pc = 0x70bf72; continue;
      case 0x70bf72:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bf72: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bf75: mov cl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70bf78: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70bf7e: push 0
        R.push(0xffffffff); // 70bf80: push -1
        R.push(0xffffffff); // 70bf82: push -1
        R.push((R.edx >>> 0)); // 70bf84: push edx
        R.push((R.ecx >>> 0)); // 70bf85: push ecx
        R.push((R.eax >>> 0)); // 70bf86: push eax
        R.push(0x21b4); // 70bf87: push 0x21b4
        pc = 0x70bfe3; continue; // 70bf8c: jmp 0x70bfe3
      case 0x70bf8e:
        R.push(0x21b5); // 70bf8e: push 0x21b5
        R.ecx = ((R.edi >>> 0)) | 0; // 70bf93: mov ecx, edi
        R.call(0x717470, { n: 1, thisEcx: true, calleeClean: true }); // 70bf95: call 0x717470
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70bf9a: test eax, eax
        if (R.zf) { pc = 0x70bfee; continue; } // 70bf9c: je 0x70bfee
        pc = 0x70bf9e; continue;
      case 0x70bf9e:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bf9e: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bfa1: mov cl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70bfa4: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70bfaa: push 0
        R.push(0xffffffff); // 70bfac: push -1
        R.push(0xffffffff); // 70bfae: push -1
        R.push((R.edx >>> 0)); // 70bfb0: push edx
        R.push((R.ecx >>> 0)); // 70bfb1: push ecx
        R.push((R.eax >>> 0)); // 70bfb2: push eax
        R.push(0x21b5); // 70bfb3: push 0x21b5
        pc = 0x70bfe3; continue; // 70bfb8: jmp 0x70bfe3
      case 0x70bfba:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bfba: mov al, byte ptr [esp + 0x14]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bfbe: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bfc1: mov cl, byte ptr [edi + 0x2e]
        R.push(0x0); // 70bfc4: push 0
        R.push(0xffffffff); // 70bfc6: push -1
        R.push(0xffffffff); // 70bfc8: push -1
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70bfca: test al, al
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70bfcc: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 70bfd2: push edx
        R.push((R.ecx >>> 0)); // 70bfd3: push ecx
        R.push((R.eax >>> 0)); // 70bfd4: push eax
        if (R.zf) { pc = 0x70bfde; continue; } // 70bfd5: je 0x70bfde
        pc = 0x70bfd7; continue;
      case 0x70bfd7:
        R.push(0x2110); // 70bfd7: push 0x2110
        pc = 0x70bfe3; continue; // 70bfdc: jmp 0x70bfe3
      case 0x70bfde:
        R.push(0x1fe5); // 70bfde: push 0x1fe5
        pc = 0x70bfe3; continue;
      case 0x70bfe3:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70bfe3: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70bfe9: call 0x6d6f70
        pc = 0x70bfee; continue;
      case 0x70bfee:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bfee: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70bff1: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70bff4: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70bffa: push 0
        R.push(0xffffffff); // 70bffc: push -1
        R.push(0xffffffff); // 70bffe: push -1
        R.push((R.edx >>> 0)); // 70c000: push edx
        R.push((R.ecx >>> 0)); // 70c001: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70c002: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 70c008: push eax
        R.push(0x211c); // 70c009: push 0x211c
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70c00e: call 0x6d6f70
        R.ecx = ((R.edi >>> 0)) | 0; // 70c013: mov ecx, edi
        R.call(0x6f0630, { n: 133, thisEcx: true, calleeClean: false }); // 70c015: call 0x6f0630
        pc = 0x70c01a; continue;
      case 0x70c01a:
        R.edi = (R.pop()) | 0; // 70c01a: pop edi
        R.esi = (R.pop()) | 0; // 70c01b: pop esi
        R.ebp = (R.pop()) | 0; // 70c01c: pop ebp
        R.ebx = (R.pop()) | 0; // 70c01d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 70c01e: add esp, 0x214
        return R.ret(1); // 70c024: ret 4
      default: throw new Error(`f_70a910: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
