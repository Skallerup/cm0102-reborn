// 0x7e4750 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 4afa80=2, 549ef0=2tc, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE, type X86 } from './x86';

// (delt af scripts/split-cmgen.py)
const AD = new Int32Array([0x7e4750, 0x7e477c, 0x7e47a9, 0x7e47b4, 0x7e47e1, 0x7e47ec, 0x7e4817, 0x7e484c, 0x7e48b2, 0x7e48bf, 0x7e48c7, 0x7e48d5, 0x7e48e2, 0x7e48ed, 0x7e48f6, 0x7e48f9, 0x7e48fe]);
const CH = new Uint8Array([0, 0, 0, 0, 0, 1, 1, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3]);
function f_7e4750_0(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 0: // 7e4750
        R.eax = (0) | 0; // 7e4750: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 7e4756: push -1
        R.push(0x9606db); // 7e4758: push 0x9606db
        R.push((R.eax >>> 0)); // 7e475d: push eax
        /* fs */ // 7e475e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x210, 32)) | 0; // 7e4765: sub esp, 0x210
        R.push((R.ebx >>> 0)); // 7e476b: push ebx
        R.push((R.ebp >>> 0)); // 7e476c: push ebp
        R.push((R.esi >>> 0)); // 7e476d: push esi
        R.esi = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 7e476e: mov esi, dword ptr [esp + 0x22c]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 7e4775: xor ebp, ebp
        R.push((R.edi >>> 0)); // 7e4777: push edi
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 7e4778: cmp esi, ebp
        if (!R.zf) { pc = 2; continue; } // 7e477a: jne 0x7e47a9
        pc = 1; continue;
      case 1: // 7e477c
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 7e477c: lea eax, [esp + 0x20]
        R.ecx = (((R.esp + 0x120) | 0)) | 0; // 7e4780: lea ecx, [esp + 0x120]
        R.push((R.eax >>> 0)); // 7e4787: push eax
        R.push((R.ecx >>> 0)); // 7e4788: push ecx
        R.push((R.ebp >>> 0)); // 7e4789: push ebp
        R.push((R.ebp >>> 0)); // 7e478a: push ebp
        R.push(0xa7a088); // 7e478b: push 0xa7a088
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7e4790: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7e4795: add esp, 0x14
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 7e4798: lea edx, [esp + 0x20]
        R.eax = (((R.esp + 0x120) | 0)) | 0; // 7e479c: lea eax, [esp + 0x120]
        R.push(0x29); // 7e47a3: push 0x29
        R.push((R.edx >>> 0)); // 7e47a5: push edx
        R.push((R.eax >>> 0)); // 7e47a6: push eax
        pc = 6; continue; // 7e47a7: jmp 0x7e4817
      case 2: // 7e47a9
        R.ebx = (R.m.u32(((R.esp + 0x234) | 0) >>> 0)) | 0; // 7e47a9: mov ebx, dword ptr [esp + 0x234]
        R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32); // 7e47b0: cmp ebx, ebp
        if (!R.zf) { pc = 4; continue; } // 7e47b2: jne 0x7e47e1
        pc = 3; continue;
      case 3: // 7e47b4
        R.ecx = (((R.esp + 0x120) | 0)) | 0; // 7e47b4: lea ecx, [esp + 0x120]
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 7e47bb: lea edx, [esp + 0x20]
        R.push((R.ecx >>> 0)); // 7e47bf: push ecx
        R.push((R.edx >>> 0)); // 7e47c0: push edx
        R.push((R.ebp >>> 0)); // 7e47c1: push ebp
        R.push((R.ebp >>> 0)); // 7e47c2: push ebp
        R.push(0xa7a088); // 7e47c3: push 0xa7a088
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7e47c8: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7e47cd: add esp, 0x14
        R.eax = (((R.esp + 0x120) | 0)) | 0; // 7e47d0: lea eax, [esp + 0x120]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 7e47d7: lea ecx, [esp + 0x20]
        R.push(0x31); // 7e47db: push 0x31
        R.push((R.eax >>> 0)); // 7e47dd: push eax
        R.push((R.ecx >>> 0)); // 7e47de: push ecx
        pc = 6; continue; // 7e47df: jmp 0x7e4817
      case 4: // 7e47e1
        R.edi = (R.m.u32(((R.esp + 0x238) | 0) >>> 0)) | 0; // 7e47e1: mov edi, dword ptr [esp + 0x238]
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 7e47e8: cmp edi, ebp
        if (!R.zf) { pc = 7; continue; } // 7e47ea: jne 0x7e484c
        pc = 5; continue;
      default: return pc;
    }
  }
}
function f_7e4750_1(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 5: // 7e47ec
        R.edx = (((R.esp + 0x120) | 0)) | 0; // 7e47ec: lea edx, [esp + 0x120]
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 7e47f3: lea eax, [esp + 0x20]
        R.push((R.edx >>> 0)); // 7e47f7: push edx
        R.push((R.eax >>> 0)); // 7e47f8: push eax
        R.push((R.ebp >>> 0)); // 7e47f9: push ebp
        R.push((R.ebp >>> 0)); // 7e47fa: push ebp
        R.push(0xa7a088); // 7e47fb: push 0xa7a088
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7e4800: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7e4805: add esp, 0x14
        R.ecx = (((R.esp + 0x120) | 0)) | 0; // 7e4808: lea ecx, [esp + 0x120]
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 7e480f: lea edx, [esp + 0x20]
        R.push(0x39); // 7e4813: push 0x39
        R.push((R.ecx >>> 0)); // 7e4815: push ecx
        R.push((R.edx >>> 0)); // 7e4816: push edx
        pc = 6; continue;
      case 6: // 7e4817
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7e4817: call 0x90d130
        R.push((R.eax >>> 0)); // 7e481c: push eax
        R.push(0x9870e8); // 7e481d: push 0x9870e8
        R.push(0xae24d0); // 7e4822: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7e4827: call 0x944c9f
        R.push((R.ebp >>> 0)); // 7e482c: push ebp
        R.push(0xae24d0); // 7e482d: push 0xae24d0
        R.push(0x9870e0); // 7e4832: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7e4837: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7e483c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 7e483f: mov dword ptr [0xb67a34], ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7e4845: xor eax, eax
        pc = 16; continue; // 7e4847: jmp 0x7e48fe
      default: return pc;
    }
  }
}
function f_7e4750_2(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 7: // 7e484c
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7e484c: mov ax, word ptr [esi + 0x28]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7e4850: mov cx, word ptr [esi + 0x2a]
        R.push((R.eax >>> 0)); // 7e4854: push eax
        R.push((R.ecx >>> 0)); // 7e4855: push ecx
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 7e4856: lea ecx, [esp + 0x20]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 7e485a: call 0x549ef0
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 7e485f: lea edx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 7e4863: push eax
        R.push((R.edx >>> 0)); // 7e4864: push edx
        R.ecx = ((R.edi >>> 0)) | 0; // 7e4865: mov ecx, edi
        R.m.w32(((R.esp + 0x230) | 0) >>> 0, (R.ebp >>> 0)); // 7e4867: mov dword ptr [esp + 0x230], ebp
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 7e486e: call 0x417c10
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7e4873: mov eax, dword ptr [esi]
        R.push((R.esi >>> 0)); // 7e4875: push esi
        R.m.w32(((R.edi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 7e4876: mov dword ptr [edi + 8], eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x32) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7e4879: mov cx, word ptr [esi + 0x32]
        R.m.w16(((R.edi + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 7e487d: mov word ptr [edi + 0xc], cx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x30) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7e4881: mov dx, word ptr [esi + 0x30]
        R.push((R.ebx >>> 0)); // 7e4885: push ebx
        R.m.w32(((R.esp + 0x230) | 0) >>> 0, 0xffffffff); // 7e4886: mov dword ptr [esp + 0x230], 0xffffffff
        R.m.w16(((R.edi + 0xe) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 7e4891: mov word ptr [edi + 0xe], dx
        R.call(0x4afa80, { n: 2, thisEcx: false, calleeClean: false }); // 7e4895: call 0x4afa80
        R.m.w8(((R.edi + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7e489a: mov byte ptr [edi + 0x10], al
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 7e489d: mov eax, dword ptr [ebx]
        R.m.w32(((R.edi + 0x11) | 0) >>> 0, (R.eax >>> 0)); // 7e489f: mov dword ptr [edi + 0x11], eax
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 7e48a2: mov ecx, dword ptr [esi + 8]
        R.m.w32(((R.edi + 0x1b) | 0) >>> 0, (R.ecx >>> 0)); // 7e48a5: mov dword ptr [edi + 0x1b], ecx
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 7e48a8: mov eax, dword ptr [esi + 0x1c]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7e48ab: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 7e48ae: cmp ebx, eax
        if (!R.zf) { pc = 11; continue; } // 7e48b0: jne 0x7e48d5
        pc = 8; continue;
      case 8: // 7e48b2
        R.edx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 7e48b2: mov edx, dword ptr [esi + 0x10]
        R.m.w32(((R.edi + 0x15) | 0) >>> 0, (R.edx >>> 0)); // 7e48b5: mov dword ptr [edi + 0x15], edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x47) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e48b8: mov al, byte ptr [esi + 0x47]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 7e48bb: cmp al, 0xff
        if (R.cLE) { pc = 10; continue; } // 7e48bd: jle 0x7e48c7
        pc = 9; continue;
      case 9: // 7e48bf
        R.m.w8(((R.edi + 0x19) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7e48bf: mov byte ptr [edi + 0x19], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x48) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e48c2: mov al, byte ptr [esi + 0x48]
        pc = 14; continue; // 7e48c5: jmp 0x7e48f6
      case 10: // 7e48c7
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e48c7: mov cl, byte ptr [esi + 0x43]
        R.m.w8(((R.edi + 0x19) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7e48ca: mov byte ptr [edi + 0x19], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e48cd: mov dl, byte ptr [esi + 0x44]
        R.m.w8(((R.edi + 0x1a) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7e48d0: mov byte ptr [edi + 0x1a], dl
        pc = 15; continue; // 7e48d3: jmp 0x7e48f9
      case 11: // 7e48d5
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 7e48d5: mov eax, dword ptr [esi + 0xc]
        R.m.w32(((R.edi + 0x15) | 0) >>> 0, (R.eax >>> 0)); // 7e48d8: mov dword ptr [edi + 0x15], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x48) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e48db: mov al, byte ptr [esi + 0x48]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 7e48de: cmp al, 0xff
        if (R.cLE) { pc = 13; continue; } // 7e48e0: jle 0x7e48ed
        pc = 12; continue;
      default: return pc;
    }
  }
}
function f_7e4750_3(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 12: // 7e48e2
        R.m.w8(((R.edi + 0x19) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7e48e2: mov byte ptr [edi + 0x19], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x47) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e48e5: mov cl, byte ptr [esi + 0x47]
        R.m.w8(((R.edi + 0x1a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7e48e8: mov byte ptr [edi + 0x1a], cl
        pc = 15; continue; // 7e48eb: jmp 0x7e48f9
      case 13: // 7e48ed
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e48ed: mov dl, byte ptr [esi + 0x44]
        R.m.w8(((R.edi + 0x19) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7e48f0: mov byte ptr [edi + 0x19], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e48f3: mov al, byte ptr [esi + 0x43]
        pc = 14; continue;
      case 14: // 7e48f6
        R.m.w8(((R.edi + 0x1a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7e48f6: mov byte ptr [edi + 0x1a], al
        pc = 15; continue;
      case 15: // 7e48f9
        R.eax = (0x1) | 0; // 7e48f9: mov eax, 1
        pc = 16; continue;
      case 16: // 7e48fe
        R.ecx = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 7e48fe: mov ecx, dword ptr [esp + 0x220]
        R.edi = (R.pop()) | 0; // 7e4905: pop edi
        R.esi = (R.pop()) | 0; // 7e4906: pop esi
        R.ebp = (R.pop()) | 0; // 7e4907: pop ebp
        R.ebx = (R.pop()) | 0; // 7e4908: pop ebx
        /* fs */ // 7e4909: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x21c, 32)) | 0; // 7e4910: add esp, 0x21c
        R.rv = R.ret(0); return -1; // 7e4916: ret 
      default: return pc;
    }
  }
}
export function f_7e4750(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0;
  for (;;) {
    let np: number;
    if (pc < 0 || pc >= 17) throw new Error(`f_7e4750: ukendt adresse (spring nr. ${pc})`);
    switch (CH[pc]) {
      case 0: np = f_7e4750_0(R, pc); break;
      case 1: np = f_7e4750_1(R, pc); break;
      case 2: np = f_7e4750_2(R, pc); break;
      case 3: np = f_7e4750_3(R, pc); break;
      default: throw new Error(`f_7e4750: ukendt stykke`);
    }
    if (np === -1) return R.rv;
    if (CH[np] === CH[pc]) throw new Error(`f_7e4750: ukendt adresse ${AD[np].toString(16)}`);
    pc = np;
  }
}
f_7e4750.shared = true;
