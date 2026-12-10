// 0x68ac40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 944c94=1, 944cf1=1, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_68ac40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x68ac40;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x68ac40:
        R.esp = (R.sub((R.esp >>> 0), 0xc, 32)) | 0; // 68ac40: sub esp, 0xc
        R.push((R.ebx >>> 0)); // 68ac43: push ebx
        R.push((R.ebp >>> 0)); // 68ac44: push ebp
        R.push((R.esi >>> 0)); // 68ac45: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 68ac46: mov esi, ecx
        R.push((R.edi >>> 0)); // 68ac48: push edi
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 68ac49: xor ecx, ecx
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68ac4b: mov di, word ptr [esi + 0x3e]
        R.edx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 68ac4f: mov edx, dword ptr [esi + 0xb1]
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 68ac55: test di, di
        if (R.cLE) { pc = 0x68ac7a; continue; } // 68ac58: jle 0x68ac7a
        pc = 0x68ac5a; continue;
      case 0x68ac5a:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 68ac5a: movsx eax, cx
        R.ebp = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 68ac5d: mov ebp, dword ptr [esp + 0x20]
        R.ebx = (((R.eax * 8) | 0)) | 0; // 68ac61: lea ebx, [eax*8]
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 68ac68: sub ebx, eax
        R.ebx = (((R.eax + R.ebx * 4) | 0)) | 0; // 68ac6a: lea ebx, [eax + ebx*4]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 68ac6d: add eax, edx
        R.sub(R.m.u32(((R.eax + R.ebx * 2) | 0) >>> 0), (R.ebp >>> 0), 32); // 68ac6f: cmp dword ptr [eax + ebx*2], ebp
        if (R.zf) { pc = 0x68ac86; continue; } // 68ac72: je 0x68ac86
        pc = 0x68ac74; continue;
      case 0x68ac74:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 68ac74: inc ecx
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 68ac75: cmp cx, di
        if (R.cL) { pc = 0x68ac5a; continue; } // 68ac78: jl 0x68ac5a
        pc = 0x68ac7a; continue;
      case 0x68ac7a:
        R.edi = (R.pop()) | 0; // 68ac7a: pop edi
        R.esi = (R.pop()) | 0; // 68ac7b: pop esi
        R.ebp = (R.pop()) | 0; // 68ac7c: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 68ac7d: xor eax, eax
        R.ebx = (R.pop()) | 0; // 68ac7f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 68ac80: add esp, 0xc
        return R.ret(1); // 68ac83: ret 4
      case 0x68ac86:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 68ac86: movsx eax, cx
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 68ac89: add edx, eax
        R.ecx = (((R.eax * 8) | 0)) | 0; // 68ac8b: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 68ac92: sub ecx, eax
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 68ac94: lea ecx, [eax + ecx*4]
        R.ebp = (((R.edx + R.ecx * 2) | 0)) | 0; // 68ac97: lea ebp, [edx + ecx*2]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 68ac9a: test ebp, ebp
        if (R.zf) { pc = 0x68ac7a; continue; } // 68ac9c: je 0x68ac7a
        pc = 0x68ac9e; continue;
      case 0x68ac9e:
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 68ac9e: test di, di
        if (R.zf) { pc = 0x68ac7a; continue; } // 68aca1: je 0x68ac7a
        pc = 0x68aca3; continue;
      case 0x68aca3:
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 68aca3: movsx eax, di
        R.edx = (((R.eax * 8) | 0)) | 0; // 68aca6: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 68acad: sub edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 68acaf: shl edx, 1
        R.push((R.edx >>> 0)); // 68acb1: push edx
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 68acb2: call 0x944cf1
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 68acb7: xor ebx, ebx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68acb9: add esp, 4
        R.sub(R.m.u16(((R.esi + 0x3e) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 68acbc: cmp word ptr [esi + 0x3e], bx
        R.edi = ((R.eax >>> 0)) | 0; // 68acc0: mov edi, eax
        if (R.cLE) { pc = 0x68ad4d; continue; } // 68acc2: jle 0x68ad4d
        pc = 0x68acc8; continue;
      case 0x68acc8:
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 68acc8: movsx eax, bx
        R.ecx = (((R.eax * 8) | 0)) | 0; // 68accb: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 68acd2: sub ecx, eax
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 68acd4: lea edx, [eax + ecx*4]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 68acd7: lea ecx, [eax + edx*2]
        R.edx = (((R.eax * 8) | 0)) | 0; // 68acda: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 68ace1: sub edx, eax
        R.eax = (((R.edi + R.edx * 2) | 0)) | 0; // 68ace3: lea eax, [edi + edx*2]
        R.edx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 68ace6: mov edx, dword ptr [esi + 0xb1]
        R.edx = (R.m.u32(((R.ecx + R.edx) | 0) >>> 0)) | 0; // 68acec: mov edx, dword ptr [ecx + edx]
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 68acef: mov dword ptr [eax], edx
        R.edx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 68acf1: mov edx, dword ptr [esi + 0xb1]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + R.edx + 0x19) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68acf7: mov dx, word ptr [ecx + edx + 0x19]
        R.m.w16(((R.eax + 0x8) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 68acfc: mov word ptr [eax + 8], dx
        R.edx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 68ad00: mov edx, dword ptr [esi + 0xb1]
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.ecx + R.edx + 0x11) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 68ad06: movsx dx, byte ptr [ecx + edx + 0x11]
        R.m.w16(((R.eax + 0xc) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 68ad0c: mov word ptr [eax + 0xc], dx
        R.edx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 68ad10: mov edx, dword ptr [esi + 0xb1]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 68ad16: add ecx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68ad18: mov dl, byte ptr [ecx + 0x11]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 68ad1b: test dl, dl
        if (R.cLE) { pc = 0x68ad3b; continue; } // 68ad1d: jle 0x68ad3b
        pc = 0x68ad1f; continue;
      case 0x68ad1f:
        R.ecx = (((R.m.u16(((R.ecx + 0x19) | 0) >>> 0)) << 16 >> 16)) | 0; // 68ad1f: movsx ecx, word ptr [ecx + 0x19]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 68ad23: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 68ad27: fild dword ptr [esp + 0x10]
        R.edx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 68ad2b: movsx edx, dl
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 68ad2e: mov dword ptr [esp + 0x10], edx
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x10) | 0) >>> 0); // 68ad32: fidiv dword ptr [esp + 0x10]
        R.m.wf32(((R.eax + 0x4) | 0) >>> 0, R.st[0]); R.fpop(); // 68ad36: fstp dword ptr [eax + 4]
        pc = 0x68ad42; continue; // 68ad39: jmp 0x68ad42
      case 0x68ad3b:
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, 0x0); // 68ad3b: mov dword ptr [eax + 4], 0
        pc = 0x68ad42; continue;
      case 0x68ad42:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 68ad42: inc ebx
        R.sub(((R.ebx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 16); // 68ad43: cmp bx, word ptr [esi + 0x3e]
        if (R.cL) { pc = 0x68acc8; continue; } // 68ad47: jl 0x68acc8
        pc = 0x68ad4d; continue;
      case 0x68ad4d:
        R.eax = (((R.m.u8(((R.ebp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 68ad4d: movsx eax, byte ptr [ebp + 0x11]
        R.ecx = (((R.m.u16(((R.esi + 0xa7) | 0) >>> 0)) << 16 >> 16)) | 0; // 68ad51: movsx ecx, word ptr [esi + 0xa7]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 68ad58: lea eax, [eax + eax*2]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 68ad5b: cmp eax, ecx
        if (!R.cL) { pc = 0x68add9; continue; } // 68ad5d: jge 0x68add9
        pc = 0x68ad5f; continue;
      case 0x68ad5f:
        R.edx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 68ad5f: movsx edx, word ptr [esi + 0x3e]
        R.push(0x68afb0); // 68ad63: push 0x68afb0
        R.push(0xe); // 68ad68: push 0xe
        R.push((R.edx >>> 0)); // 68ad6a: push edx
        R.push((R.edi >>> 0)); // 68ad6b: push edi
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 68ad6c: call 0x945333
        R.eax = (((R.m.u8(((R.esi + 0xc2) | 0) >>> 0)) << 24 >> 24)) | 0; // 68ad71: movsx eax, byte ptr [esi + 0xc2]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 68ad78: mov dword ptr [esp + 0x20], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68ad7c: mov ax, word ptr [esi + 0x3e]
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 68ad80: fild dword ptr [esp + 0x20]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 68ad84: add esp, 0x10
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 68ad87: xor ecx, ecx
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 68ad89: test ax, ax
        R.fpush(R.st[0]); // 68ad8c: fld st(0)
        R.st[0] = R.st[0] * 0.83; // 68ad8e: fmul qword ptr [0x96d0e8]
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 68ad94: fstp dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.23; // 68ad98: fmul qword ptr [0x96d0e0]
        if (R.cLE) { pc = 0x68add7; continue; } // 68ad9e: jle 0x68add7
        pc = 0x68ada0; continue;
      case 0x68ada0:
        R.st[0] = R.f32(((R.esp + 0x10) | 0)) - R.st[0]; // 68ada0: fsubr dword ptr [esp + 0x10]
        pc = 0x68ada4; continue;
      case 0x68ada4:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 68ada4: movsx eax, ax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 68ada7: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 68adab: fild dword ptr [esp + 0x14]
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 68adaf: movsx edx, cx
        R.st[0] = R.st[1] / R.st[0]; // 68adb2: fdivr st(1)
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 68adb4: mov dword ptr [esp + 0x18], edx
        R.eax = (((R.edx * 8) | 0)) | 0; // 68adb8: lea eax, [edx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 68adbf: sub eax, edx
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 68adc1: inc ecx
        R.st[0] = R.st[0] * R.m.s32(((R.esp + 0x18) | 0) >>> 0); // 68adc2: fimul dword ptr [esp + 0x18]
        R.st[0] = R.f32(((R.esp + 0x10) | 0)) - R.st[0]; // 68adc6: fsubr dword ptr [esp + 0x10]
        R.m.wf32(((R.edi + R.eax * 2 + 0x4) | 0) >>> 0, R.st[0]); R.fpop(); // 68adca: fstp dword ptr [edi + eax*2 + 4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68adce: mov ax, word ptr [esi + 0x3e]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 68add2: cmp cx, ax
        if (R.cL) { pc = 0x68ada4; continue; } // 68add5: jl 0x68ada4
        pc = 0x68add7; continue;
      case 0x68add7:
        R.fpop(); // 68add7: fstp st(0)
        pc = 0x68add9; continue;
      case 0x68add9:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 68add9: xor ebx, ebx
        R.sub(R.m.u16(((R.esi + 0x3e) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 68addb: cmp word ptr [esi + 0x3e], bx
        if (R.cLE) { pc = 0x68ae1d; continue; } // 68addf: jle 0x68ae1d
        pc = 0x68ade1; continue;
      case 0x68ade1:
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 68ade1: movsx eax, bx
        R.ecx = (((R.eax * 8) | 0)) | 0; // 68ade4: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 68adeb: sub ecx, eax
        R.eax = (((R.m.u16(((R.esi + 0xa7) | 0) >>> 0)) << 16 >> 16)) | 0; // 68aded: movsx eax, word ptr [esi + 0xa7]
        R.edx = (((R.m.u16(((R.edi + R.ecx * 2 + 0xc) | 0) >>> 0)) << 16 >> 16)) | 0; // 68adf4: movsx edx, word ptr [edi + ecx*2 + 0xc]
        R.ebp = (((R.edi + R.ecx * 2) | 0)) | 0; // 68adf9: lea ebp, [edi + ecx*2]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 68adfc: sub eax, edx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 68adfe: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 68ae02: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * R.f32(((R.ebp + 0x4) | 0)); // 68ae06: fmul dword ptr [ebp + 4]
        R.ftol(); // 68ae09: call 0x945640
        R.eax = ((R.eax & 0xffff0000) | (((R.add(((R.eax >>> 0) & 0xffff), R.m.u16(((R.ebp + 0x8) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 68ae0e: add ax, word ptr [ebp + 8]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 68ae12: inc ebx
        R.m.w16(((R.ebp + 0xa) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 68ae13: mov word ptr [ebp + 0xa], ax
        R.sub(((R.ebx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 16); // 68ae17: cmp bx, word ptr [esi + 0x3e]
        if (R.cL) { pc = 0x68ade1; continue; } // 68ae1b: jl 0x68ade1
        pc = 0x68ae1d; continue;
      case 0x68ae1d:
        R.ecx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 68ae1d: movsx ecx, word ptr [esi + 0x3e]
        R.push(0x68afd0); // 68ae21: push 0x68afd0
        R.push(0xe); // 68ae26: push 0xe
        R.push((R.ecx >>> 0)); // 68ae28: push ecx
        R.push((R.edi >>> 0)); // 68ae29: push edi
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 68ae2a: call 0x945333
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68ae2f: mov dx, word ptr [esi + 0x3e]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 68ae33: add esp, 0x10
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 68ae36: xor eax, eax
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 68ae38: test dx, dx
        if (R.cLE) { pc = 0x68aea8; continue; } // 68ae3b: jle 0x68aea8
        pc = 0x68ae3d; continue;
      case 0x68ae3d:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 68ae3d: movsx ecx, ax
        R.ebp = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 68ae40: mov ebp, dword ptr [esp + 0x20]
        R.ebx = (((R.ecx * 8) | 0)) | 0; // 68ae44: lea ebx, [ecx*8]
        R.ebx = (R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 68ae4b: sub ebx, ecx
        R.sub(R.m.u32(((R.edi + R.ebx * 2) | 0) >>> 0), (R.ebp >>> 0), 32); // 68ae4d: cmp dword ptr [edi + ebx*2], ebp
        if (R.zf) { pc = 0x68ae5a; continue; } // 68ae50: je 0x68ae5a
        pc = 0x68ae52; continue;
      case 0x68ae52:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 68ae52: inc eax
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 68ae53: cmp ax, dx
        if (R.cL) { pc = 0x68ae3d; continue; } // 68ae56: jl 0x68ae3d
        pc = 0x68ae58; continue;
      case 0x68ae58:
        pc = 0x68aeac; continue; // 68ae58: jmp 0x68aeac
      case 0x68ae5a:
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 68ae5a: mov dl, al
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 68ae5c: movsx eax, ax
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 68ae5f: inc dl
        R.ecx = (((R.eax * 8) | 0)) | 0; // 68ae61: lea ecx, [eax*8]
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 68ae68: mov byte ptr [esp + 0x10], dl
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 68ae6c: sub ecx, eax
        R.fpush(R.f32(((R.edi + R.ecx * 2 + 0x4) | 0))); // 68ae6e: fld dword ptr [edi + ecx*2 + 4]
        R.st[0] = R.st[0] * 1.5; // 68ae72: fmul qword ptr [0x968940]
        R.m.wf32(((R.edi + R.ecx * 2 + 0x4) | 0) >>> 0, R.st[0]); // 68ae78: fst dword ptr [edi + ecx*2 + 4]
        R.edx = (((R.m.u16(((R.edi + R.ecx * 2 + 0xc) | 0) >>> 0)) << 16 >> 16)) | 0; // 68ae7c: movsx edx, word ptr [edi + ecx*2 + 0xc]
        R.eax = (((R.m.u16(((R.esi + 0xa7) | 0) >>> 0)) << 16 >> 16)) | 0; // 68ae81: movsx eax, word ptr [esi + 0xa7]
        R.ebx = (((R.edi + R.ecx * 2) | 0)) | 0; // 68ae88: lea ebx, [edi + ecx*2]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 68ae8b: sub eax, edx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 68ae8d: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 68ae91: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * R.st[1]; // 68ae95: fmul st(1)
        R.ftol(); // 68ae97: call 0x945640
        R.eax = ((R.eax & 0xffff0000) | (((R.add(((R.eax >>> 0) & 0xffff), R.m.u16(((R.ebx + 0x8) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 68ae9c: add ax, word ptr [ebx + 8]
        R.fpop(); // 68aea0: fstp st(0)
        R.m.w16(((R.ebx + 0xa) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 68aea2: mov word ptr [ebx + 0xa], ax
        pc = 0x68aeac; continue; // 68aea6: jmp 0x68aeac
      case 0x68aea8:
        R.ebp = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 68aea8: mov ebp, dword ptr [esp + 0x20]
        pc = 0x68aeac; continue;
      case 0x68aeac:
        R.ecx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 68aeac: movsx ecx, word ptr [esi + 0x3e]
        R.push(0x68afd0); // 68aeb0: push 0x68afd0
        R.push(0xe); // 68aeb5: push 0xe
        R.push((R.ecx >>> 0)); // 68aeb7: push ecx
        R.push((R.edi >>> 0)); // 68aeb8: push edi
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 68aeb9: call 0x945333
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68aebe: mov dx, word ptr [esi + 0x3e]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 68aec2: add esp, 0x10
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 68aec5: xor eax, eax
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 68aec7: test dx, dx
        if (R.cLE) { pc = 0x68af31; continue; } // 68aeca: jle 0x68af31
        pc = 0x68aecc; continue;
      case 0x68aecc:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 68aecc: movsx ecx, ax
        R.ebx = (((R.ecx * 8) | 0)) | 0; // 68aecf: lea ebx, [ecx*8]
        R.ebx = (R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 68aed6: sub ebx, ecx
        R.sub(R.m.u32(((R.edi + R.ebx * 2) | 0) >>> 0), (R.ebp >>> 0), 32); // 68aed8: cmp dword ptr [edi + ebx*2], ebp
        if (R.zf) { pc = 0x68aee5; continue; } // 68aedb: je 0x68aee5
        pc = 0x68aedd; continue;
      case 0x68aedd:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 68aedd: inc eax
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 68aede: cmp ax, dx
        if (R.cL) { pc = 0x68aecc; continue; } // 68aee1: jl 0x68aecc
        pc = 0x68aee3; continue;
      case 0x68aee3:
        pc = 0x68af31; continue; // 68aee3: jmp 0x68af31
      case 0x68aee5:
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 68aee5: mov dl, al
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 68aee7: movsx eax, ax
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 68aeea: inc dl
        R.ecx = (((R.eax * 8) | 0)) | 0; // 68aeec: lea ecx, [eax*8]
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 68aef3: mov byte ptr [esp + 0x14], dl
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 68aef7: sub ecx, eax
        R.fpush(R.f32(((R.edi + R.ecx * 2 + 0x4) | 0))); // 68aef9: fld dword ptr [edi + ecx*2 + 4]
        R.st[0] = R.st[0] * 0.4444444444444444; // 68aefd: fmul qword ptr [0x96d0d8]
        R.m.wf32(((R.edi + R.ecx * 2 + 0x4) | 0) >>> 0, R.st[0]); // 68af03: fst dword ptr [edi + ecx*2 + 4]
        R.edx = (((R.m.u16(((R.edi + R.ecx * 2 + 0xc) | 0) >>> 0)) << 16 >> 16)) | 0; // 68af07: movsx edx, word ptr [edi + ecx*2 + 0xc]
        R.eax = (((R.m.u16(((R.esi + 0xa7) | 0) >>> 0)) << 16 >> 16)) | 0; // 68af0c: movsx eax, word ptr [esi + 0xa7]
        R.ebx = (((R.edi + R.ecx * 2) | 0)) | 0; // 68af13: lea ebx, [edi + ecx*2]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 68af16: sub eax, edx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 68af18: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 68af1c: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * R.st[1]; // 68af20: fmul st(1)
        R.ftol(); // 68af22: call 0x945640
        R.eax = ((R.eax & 0xffff0000) | (((R.add(((R.eax >>> 0) & 0xffff), R.m.u16(((R.ebx + 0x8) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 68af27: add ax, word ptr [ebx + 8]
        R.fpop(); // 68af2b: fstp st(0)
        R.m.w16(((R.ebx + 0xa) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 68af2d: mov word ptr [ebx + 0xa], ax
        pc = 0x68af31; continue;
      case 0x68af31:
        R.ecx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 68af31: movsx ecx, word ptr [esi + 0x3e]
        R.push(0x68afd0); // 68af35: push 0x68afd0
        R.push(0xe); // 68af3a: push 0xe
        R.push((R.ecx >>> 0)); // 68af3c: push ecx
        R.push((R.edi >>> 0)); // 68af3d: push edi
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 68af3e: call 0x945333
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68af43: mov cx, word ptr [esi + 0x3e]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 68af47: add esp, 0x10
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 68af4a: xor eax, eax
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 68af4c: test cx, cx
        if (R.cLE) { pc = 0x68af73; continue; } // 68af4f: jle 0x68af73
        pc = 0x68af51; continue;
      case 0x68af51:
        R.ebp = ((R.edi >>> 0)) | 0; // 68af51: mov ebp, edi
        pc = 0x68af53; continue;
      case 0x68af53:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 68af53: mov edx, dword ptr [esp + 0x20]
        R.ebx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 68af57: mov ebx, dword ptr [ebp]
        R.sub((R.ebx >>> 0), (R.edx >>> 0), 32); // 68af5a: cmp ebx, edx
        if (!R.zf) { pc = 0x68af66; continue; } // 68af5c: jne 0x68af66
        pc = 0x68af5e; continue;
      case 0x68af5e:
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 68af5e: mov dl, al
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 68af60: inc dl
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 68af62: mov byte ptr [esp + 0x18], dl
        pc = 0x68af66; continue;
      case 0x68af66:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 68af66: inc eax
        R.ebp = (R.add((R.ebp >>> 0), 0xe, 32)) | 0; // 68af67: add ebp, 0xe
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 68af6a: cmp ax, cx
        if (R.cL) { pc = 0x68af53; continue; } // 68af6d: jl 0x68af53
        pc = 0x68af6f; continue;
      case 0x68af6f:
        R.ebp = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 68af6f: mov ebp, dword ptr [esp + 0x20]
        pc = 0x68af73; continue;
      case 0x68af73:
        R.push((R.edi >>> 0)); // 68af73: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 68af74: call 0x944c94
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 68af79: mov ecx, dword ptr [esp + 0x1c]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 68af7d: mov edx, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68af81: mov eax, dword ptr [esi]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68af83: add esp, 4
        R.push((R.ecx >>> 0)); // 68af86: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 68af87: mov ecx, dword ptr [esp + 0x14]
        R.push((R.edx >>> 0)); // 68af8b: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68af8c: mov dl, byte ptr [esi + 0x44]
        R.push((R.ecx >>> 0)); // 68af8f: push ecx
        R.push((R.edx >>> 0)); // 68af90: push edx
        R.push((R.ebp >>> 0)); // 68af91: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 68af92: mov ecx, esi
        R.callInd(R.m.u32(((R.eax + 0x68) | 0) >>> 0)); // 68af94: call dword ptr [eax + 0x68]
        R.edi = (R.pop()) | 0; // 68af97: pop edi
        R.esi = (R.pop()) | 0; // 68af98: pop esi
        R.ebp = (R.pop()) | 0; // 68af99: pop ebp
        R.eax = (0x1) | 0; // 68af9a: mov eax, 1
        R.ebx = (R.pop()) | 0; // 68af9f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 68afa0: add esp, 0xc
        return R.ret(1); // 68afa3: ret 4
      default: throw new Error(`f_68ac40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
