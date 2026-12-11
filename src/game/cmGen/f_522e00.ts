// 0x522e00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 518640=0t, 518790=0t, 5241e0=0t, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 945501=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_522e00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x522e00;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x522e00:
        R.push(0xffffffff); // 522e00: push -1
        R.push(0x95783b); // 522e02: push 0x95783b
        R.eax = (0) | 0; // 522e07: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 522e0d: push eax
        /* fs */ // 522e0e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x20c, 32)) | 0; // 522e15: sub esp, 0x20c
        R.push((R.ebx >>> 0)); // 522e1b: push ebx
        R.push((R.ebp >>> 0)); // 522e1c: push ebp
        R.push((R.esi >>> 0)); // 522e1d: push esi
        R.ebp = ((R.ecx >>> 0)) | 0; // 522e1e: mov ebp, ecx
        R.push((R.edi >>> 0)); // 522e20: push edi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 522e21: mov dword ptr [esp + 0x18], ebp
        R.call(0x518640, { n: 0, thisEcx: true, calleeClean: false }); // 522e25: call 0x518640
        R.ecx = (R.m.u32(((R.esp + 0x23c) | 0) >>> 0)) | 0; // 522e2a: mov ecx, dword ptr [esp + 0x23c]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x244) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 522e31: mov ax, word ptr [esp + 0x244]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x248) | 0) >>> 0)) & 0xff) << 0)) | 0; // 522e39: mov dl, byte ptr [esp + 0x248]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 522e40: mov dword ptr [ebp + 4], ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x24c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 522e43: mov cl, byte ptr [esp + 0x24c]
        R.m.w16(((R.ebp + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 522e4a: mov word ptr [ebp + 0x40], ax
        R.m.w8(((R.ebp + 0x42) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 522e4e: mov byte ptr [ebp + 0x42], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x254) | 0) >>> 0)) & 0xff) << 0)) | 0; // 522e51: mov cl, byte ptr [esp + 0x254]
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 522e58: or eax, 0xffffffff
        R.m.w8(((R.ebp + 0x44) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 522e5b: mov byte ptr [ebp + 0x44], dl
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x250) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 522e5e: mov dx, word ptr [esp + 0x250]
        R.m.w32(((R.ebp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 522e66: mov dword ptr [ebp + 0x30], eax
        R.m.w32(((R.ebp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 522e69: mov dword ptr [ebp + 0x2c], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x238) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 522e6c: mov ax, word ptr [esp + 0x238]
        R.m.w8(((R.ebp + 0x51) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 522e74: mov byte ptr [ebp + 0x51], cl
        R.ecx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 522e77: mov ecx, dword ptr [esp + 0x22c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 522e7e: xor ebx, ebx
        R.m.w32(((R.ebp) | 0) >>> 0, 0x969468); // 522e80: mov dword ptr [ebp], 0x969468
        R.m.w8(((R.ebp + 0x43) | 0) >>> 0, 0x1); // 522e87: mov byte ptr [ebp + 0x43], 1
        R.m.w8(((R.ebp + 0xb1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 522e8b: mov byte ptr [ebp + 0xb1], bl
        R.m.w8(((R.ebp + 0xab) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 522e91: mov byte ptr [ebp + 0xab], bl
        R.m.w8(((R.ebp + 0xac) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 522e97: mov byte ptr [ebp + 0xac], bl
        R.m.w16(((R.ebp + 0x3c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 522e9d: mov word ptr [ebp + 0x3c], ax
        R.m.w16(((R.ebp + 0x3a) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 522ea1: mov word ptr [ebp + 0x3a], dx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x49) | 0) >>> 0)) & 0xff) << 0)) | 0; // 522ea5: mov dl, byte ptr [ecx + 0x49]
        R.m.w32(((R.esp + 0x224) | 0) >>> 0, (R.ebx >>> 0)); // 522ea8: mov dword ptr [esp + 0x224], ebx
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 522eaf: movsx eax, ax
        R.m.w8(((R.ebp + 0x49) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 522eb2: mov byte ptr [ebp + 0x49], dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x4a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 522eb5: mov cl, byte ptr [ecx + 0x4a]
        R.edx = (R.m.u32(((R.esp + 0x260) | 0) >>> 0)) | 0; // 522eb8: mov edx, dword ptr [esp + 0x260]
        R.m.w8(((R.ebp + 0x4a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 522ebf: mov byte ptr [ebp + 0x4a], cl
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 522ec2: lea ecx, [eax + eax*2]
        R.m.w32(((R.ebp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 522ec5: mov dword ptr [ebp + 0x28], edx
        R.esi = (((R.eax + R.ecx * 4) | 0)) | 0; // 522ec8: lea esi, [eax + ecx*4]
        R.esi = (R.shl((R.esi >>> 0), 0x3, 32)) | 0; // 522ecb: shl esi, 3
        R.push((R.esi >>> 0)); // 522ece: push esi
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 522ecf: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 522ed4: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 522ed7: cmp eax, ebx
        R.m.w32(((R.ebp + 0xa3) | 0) >>> 0, (R.eax >>> 0)); // 522ed9: mov dword ptr [ebp + 0xa3], eax
        if (!R.zf) { pc = 0x522f11; continue; } // 522edf: jne 0x522f11
        pc = 0x522ee1; continue;
      case 0x522ee1:
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 522ee1: lea edx, [esp + 0x1c]
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 522ee5: lea eax, [esp + 0x11c]
        R.push((R.edx >>> 0)); // 522eec: push edx
        R.push((R.eax >>> 0)); // 522eed: push eax
        R.push((R.ebx >>> 0)); // 522eee: push ebx
        R.push((R.ebx >>> 0)); // 522eef: push ebx
        R.push(0x9b5944); // 522ef0: push 0x9b5944
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 522ef5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 522efa: add esp, 0x14
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 522efd: lea ecx, [esp + 0x1c]
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 522f01: lea edx, [esp + 0x11c]
        R.push(0x48); // 522f08: push 0x48
        R.push((R.ecx >>> 0)); // 522f0a: push ecx
        R.push((R.edx >>> 0)); // 522f0b: push edx
        pc = 0x523071; continue; // 522f0c: jmp 0x523071
      case 0x522f11:
        R.ecx = ((R.esi >>> 0)) | 0; // 522f11: mov ecx, esi
        R.esi = (R.m.u32(((R.esp + 0x240) | 0) >>> 0)) | 0; // 522f13: mov esi, dword ptr [esp + 0x240]
        R.edi = ((R.eax >>> 0)) | 0; // 522f1a: mov edi, eax
        R.eax = ((R.ecx >>> 0)) | 0; // 522f1c: mov eax, ecx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 522f1e: shr ecx, 2
        R.str('rep movsd'); // 522f21: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 522f23: mov ecx, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x230) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 522f25: mov ax, word ptr [esp + 0x230]
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 522f2d: and ecx, 3
        R.push(0x6); // 522f30: push 6
        R.str('rep movsb'); // 522f32: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 522f34: movsx ecx, ax
        R.push((R.ecx >>> 0)); // 522f37: push ecx
        R.m.w16(((R.ebp + 0x3e) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 522f38: mov word ptr [ebp + 0x3e], ax
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 522f3c: call 0x945501
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 522f41: add esp, 8
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 522f44: cmp eax, ebx
        R.m.w32(((R.ebp + 0xa7) | 0) >>> 0, (R.eax >>> 0)); // 522f46: mov dword ptr [ebp + 0xa7], eax
        if (!R.zf) { pc = 0x522f7e; continue; } // 522f4c: jne 0x522f7e
        pc = 0x522f4e; continue;
      case 0x522f4e:
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 522f4e: lea edx, [esp + 0x11c]
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 522f55: lea eax, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 522f59: push edx
        R.push((R.eax >>> 0)); // 522f5a: push eax
        R.push((R.ebx >>> 0)); // 522f5b: push ebx
        R.push((R.ebx >>> 0)); // 522f5c: push ebx
        R.push(0x9b5944); // 522f5d: push 0x9b5944
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 522f62: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 522f67: add esp, 0x14
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 522f6a: lea ecx, [esp + 0x11c]
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 522f71: lea edx, [esp + 0x1c]
        R.push(0x53); // 522f75: push 0x53
        R.push((R.ecx >>> 0)); // 522f77: push ecx
        R.push((R.edx >>> 0)); // 522f78: push edx
        pc = 0x523071; continue; // 522f79: jmp 0x523071
      case 0x522f7e:
        R.eax = (((R.m.u16(((R.ebp + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 522f7e: movsx eax, word ptr [ebp + 0x3e]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 522f82: xor ecx, ecx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 522f84: cmp eax, ebx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 522f86: mov dword ptr [esp + 0x14], eax
        if (R.cLE) { pc = 0x522ff6; continue; } // 522f8a: jle 0x522ff6
        pc = 0x522f8c; continue;
      case 0x522f8c:
        R.esi = (R.m.u32(((R.esp + 0x234) | 0) >>> 0)) | 0; // 522f8c: mov esi, dword ptr [esp + 0x234]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 522f93: xor eax, eax
        pc = 0x522f95; continue;
      case 0x522f95:
        R.edx = (R.m.u32(((R.ebp + 0xa7) | 0) >>> 0)) | 0; // 522f95: mov edx, dword ptr [ebp + 0xa7]
        R.edi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 522f9b: mov edi, dword ptr [esi]
        R.m.w32(((R.eax + R.edx) | 0) >>> 0, (R.edi >>> 0)); // 522f9d: mov dword ptr [eax + edx], edi
        R.edx = (R.m.u32(((R.ebp + 0xa7) | 0) >>> 0)) | 0; // 522fa0: mov edx, dword ptr [ebp + 0xa7]
        R.edi = (R.m.u32(((R.esp + 0x264) | 0) >>> 0)) | 0; // 522fa6: mov edi, dword ptr [esp + 0x264]
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 522fad: cmp edi, ebx
        R.m.w8(((R.eax + R.edx + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 522faf: mov byte ptr [eax + edx + 5], bl
        if (R.zf) { pc = 0x522fcc; continue; } // 522fb3: je 0x522fcc
        pc = 0x522fb5; continue;
      case 0x522fb5:
        R.edx = (R.m.u32(((R.ebp + 0xa7) | 0) >>> 0)) | 0; // 522fb5: mov edx, dword ptr [ebp + 0xa7]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 522fbb: mov dword ptr [esp + 0x10], edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 522fbf: mov dl, byte ptr [ecx + edi]
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 522fc2: mov edi, dword ptr [esp + 0x10]
        R.m.w8(((R.eax + R.edi + 0x4) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 522fc6: mov byte ptr [eax + edi + 4], dl
        pc = 0x522fe7; continue; // 522fca: jmp 0x522fe7
      case 0x522fcc:
        R.edx = (R.m.u32(((R.esp + 0x25c) | 0) >>> 0)) | 0; // 522fcc: mov edx, dword ptr [esp + 0x25c]
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 522fd3: cmp edx, ebx
        R.edx = (R.m.u32(((R.ebp + 0xa7) | 0) >>> 0)) | 0; // 522fd5: mov edx, dword ptr [ebp + 0xa7]
        if (R.zf) { pc = 0x522fe3; continue; } // 522fdb: je 0x522fe3
        pc = 0x522fdd; continue;
      case 0x522fdd:
        R.m.w8(((R.eax + R.edx + 0x4) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 522fdd: mov byte ptr [eax + edx + 4], cl
        pc = 0x522fe7; continue; // 522fe1: jmp 0x522fe7
      case 0x522fe3:
        R.m.w8(((R.eax + R.edx + 0x4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 522fe3: mov byte ptr [eax + edx + 4], bl
        pc = 0x522fe7; continue;
      case 0x522fe7:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 522fe7: mov edx, dword ptr [esp + 0x14]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 522feb: inc ecx
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 522fec: add esi, 4
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 522fef: add eax, 6
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 522ff2: cmp ecx, edx
        if (R.cL) { pc = 0x522f95; continue; } // 522ff4: jl 0x522f95
        pc = 0x522ff6; continue;
      case 0x522ff6:
        R.eax = (R.m.u32(((R.esp + 0x258) | 0) >>> 0)) | 0; // 522ff6: mov eax, dword ptr [esp + 0x258]
        R.ecx = ((R.ebp >>> 0)) | 0; // 522ffd: mov ecx, ebp
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 522fff: cmp eax, ebx
        if (R.zf) { pc = 0x52303d; continue; } // 523001: je 0x52303d
        pc = 0x523003; continue;
      case 0x523003:
        R.call(0x5241e0, { n: 0, thisEcx: true, calleeClean: false }); // 523003: call 0x5241e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 523008: test eax, eax
        if (!R.cL) { pc = 0x52309f; continue; } // 52300a: jge 0x52309f
        pc = 0x523010; continue;
      case 0x523010:
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 523010: lea eax, [esp + 0x11c]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 523017: lea ecx, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 52301b: push eax
        R.push((R.ecx >>> 0)); // 52301c: push ecx
        R.push((R.ebx >>> 0)); // 52301d: push ebx
        R.push((R.ebx >>> 0)); // 52301e: push ebx
        R.push(0x9b5944); // 52301f: push 0x9b5944
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 523024: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 523029: add esp, 0x14
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 52302c: lea edx, [esp + 0x11c]
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 523033: lea eax, [esp + 0x1c]
        R.push(0x62); // 523037: push 0x62
        R.push((R.edx >>> 0)); // 523039: push edx
        R.push((R.eax >>> 0)); // 52303a: push eax
        pc = 0x523071; continue; // 52303b: jmp 0x523071
      case 0x52303d:
        R.call(0x518790, { n: 0, thisEcx: true, calleeClean: false }); // 52303d: call 0x518790
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 523042: test eax, eax
        if (!R.cL) { pc = 0x52309f; continue; } // 523044: jge 0x52309f
        pc = 0x523046; continue;
      case 0x523046:
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 523046: lea ecx, [esp + 0x11c]
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 52304d: lea edx, [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 523051: push ecx
        R.push((R.edx >>> 0)); // 523052: push edx
        R.push((R.ebx >>> 0)); // 523053: push ebx
        R.push((R.ebx >>> 0)); // 523054: push ebx
        R.push(0x9b5944); // 523055: push 0x9b5944
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 52305a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 52305f: add esp, 0x14
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 523062: lea eax, [esp + 0x11c]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 523069: lea ecx, [esp + 0x1c]
        R.push(0x6a); // 52306d: push 0x6a
        R.push((R.eax >>> 0)); // 52306f: push eax
        R.push((R.ecx >>> 0)); // 523070: push ecx
        pc = 0x523071; continue;
      case 0x523071:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 523071: call 0x90d130
        R.push((R.eax >>> 0)); // 523076: push eax
        R.push(0x9870e8); // 523077: push 0x9870e8
        R.push(0xae24d0); // 52307c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 523081: call 0x944c9f
        R.push((R.ebx >>> 0)); // 523086: push ebx
        R.push(0xae24d0); // 523087: push 0xae24d0
        R.push(0x9870e0); // 52308c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 523091: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 523096: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 523099: mov dword ptr [0xb67a34], ebx
        pc = 0x52309f; continue;
      case 0x52309f:
        R.ecx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 52309f: mov ecx, dword ptr [esp + 0x21c]
        R.edi = (R.pop()) | 0; // 5230a6: pop edi
        R.eax = ((R.ebp >>> 0)) | 0; // 5230a7: mov eax, ebp
        R.esi = (R.pop()) | 0; // 5230a9: pop esi
        R.ebp = (R.pop()) | 0; // 5230aa: pop ebp
        R.ebx = (R.pop()) | 0; // 5230ab: pop ebx
        /* fs */ // 5230ac: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x218, 32)) | 0; // 5230b3: add esp, 0x218
        return R.ret(15); // 5230b9: ret 0x3c
      default: throw new Error(`f_522e00: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
