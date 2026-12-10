// 0x8cee70 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 4cf5a0=1tc, 54c5b0=2tc, 5e8290=9, 669bd0=3, 8cf0e0=2tc, 8d0bb0=2c, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8cee70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8cee70;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8cee70:
        R.esp = (R.sub((R.esp >>> 0), 0x210, 32)) | 0; // 8cee70: sub esp, 0x210
        R.push((R.ebx >>> 0)); // 8cee76: push ebx
        R.push((R.esi >>> 0)); // 8cee77: push esi
        R.push((R.edi >>> 0)); // 8cee78: push edi
        R.edi = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 8cee79: mov edi, dword ptr [esp + 0x220]
        R.ebx = ((R.ecx >>> 0)) | 0; // 8cee80: mov ebx, ecx
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 8cee82: mov eax, dword ptr [edi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8cee85: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8cee88: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8cee8b: mov ecx, dword ptr [0xae1050]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8cee91: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8cee94: mov eax, dword ptr [0xae23bc]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 8cee99: lea esi, [eax + edx*2]
        R.push((R.esi >>> 0)); // 8cee9c: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8cee9d: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8ceea2: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8ceea4: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8ceece; continue; } // 8ceea9: je 0x8ceece
        pc = 0x8ceeab; continue;
      case 0x8ceeab:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8ceeab: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8ceeae: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 8ceeb1: cmp cl, 5
        if (R.zf) { pc = 0x8ceece; continue; } // 8ceeb4: je 0x8ceece
        pc = 0x8ceeb6; continue;
      case 0x8ceeb6:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8ceeb6: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8ceeb9: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8ceebf: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8ceec2: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8ceec5: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8ceec7: add ecx, eax
        R.ecx = (((R.ecx + R.edx * 4) | 0)) | 0; // 8ceec9: lea ecx, [ecx + edx*4]
        pc = 0x8ceed0; continue; // 8ceecc: jmp 0x8ceed0
      case 0x8ceece:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 8ceece: xor ecx, ecx
        pc = 0x8ceed0; continue;
      case 0x8ceed0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8ceed0: mov al, byte ptr [edi + 0x30]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 8ceed3: and al, 0xf
        if (!R.zf) { pc = 0x8ceefc; continue; } // 8ceed5: jne 0x8ceefc
        pc = 0x8ceed7; continue;
      case 0x8ceed7:
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 8ceed7: mov ecx, dword ptr [esp + 0x224]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 8ceede: lea edx, [esp + 0xc]
        R.push(0xae2c90); // 8ceee2: push 0xae2c90
        R.push((R.edx >>> 0)); // 8ceee7: push edx
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 8ceee8: call 0x417c10
        R.edi = (R.pop()) | 0; // 8ceeed: pop edi
        R.esi = (R.pop()) | 0; // 8ceeee: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) ^ ((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 8ceeef: xor ax, ax
        R.ebx = (R.pop()) | 0; // 8ceef2: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 8ceef3: add esp, 0x210
        return R.ret(2); // 8ceef9: ret 8
      case 0x8ceefc:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 8ceefc: cmp al, 5
        if (!R.zf) { pc = 0x8cef20; continue; } // 8ceefe: jne 0x8cef20
        pc = 0x8cef00; continue;
      case 0x8cef00:
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 8cef00: mov eax, dword ptr [esp + 0x224]
        R.push(0x0); // 8cef07: push 0
        R.push((R.eax >>> 0)); // 8cef09: push eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 8cef0a: mov ecx, ebx
        R.call(0x8d0bb0, { n: 2, thisEcx: false, calleeClean: true }); // 8cef0c: call 0x8d0bb0
        R.edi = (R.pop()) | 0; // 8cef11: pop edi
        R.esi = (R.pop()) | 0; // 8cef12: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) ^ ((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 8cef13: xor ax, ax
        R.ebx = (R.pop()) | 0; // 8cef16: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 8cef17: add esp, 0x210
        return R.ret(2); // 8cef1d: ret 8
      case 0x8cef20:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 8cef20: cmp al, 1
        if (R.zf) { pc = 0x8cf0bf; continue; } // 8cef22: je 0x8cf0bf
        pc = 0x8cef28; continue;
      case 0x8cef28:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 8cef28: cmp al, 4
        if (R.zf) { pc = 0x8cf0bf; continue; } // 8cef2a: je 0x8cf0bf
        pc = 0x8cef30; continue;
      case 0x8cef30:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 8cef30: cmp al, 2
        if (!R.zf) { pc = 0x8cf00f; continue; } // 8cef32: jne 0x8cf00f
        pc = 0x8cef38; continue;
      case 0x8cef38:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8cef38: test ecx, ecx
        if (!R.zf) { pc = 0x8cefae; continue; } // 8cef3a: jne 0x8cefae
        pc = 0x8cef3c; continue;
      case 0x8cef3c:
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 8cef3c: lea ecx, [esp + 0x1c]
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 8cef40: lea edx, [esp + 0x11c]
        R.push((R.ecx >>> 0)); // 8cef47: push ecx
        R.push((R.edx >>> 0)); // 8cef48: push edx
        R.push(0x0); // 8cef49: push 0
        R.push(0x0); // 8cef4b: push 0
        R.push(0xa8d514); // 8cef4d: push 0xa8d514
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8cef52: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8cef57: add esp, 0x14
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 8cef5a: lea eax, [esp + 0x1c]
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 8cef5e: lea ecx, [esp + 0x11c]
        R.push(0x31da); // 8cef65: push 0x31da
        R.push((R.eax >>> 0)); // 8cef6a: push eax
        R.push((R.ecx >>> 0)); // 8cef6b: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8cef6c: call 0x90d130
        R.push((R.eax >>> 0)); // 8cef71: push eax
        R.push(0x9870e8); // 8cef72: push 0x9870e8
        R.push(0xae24d0); // 8cef77: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8cef7c: call 0x944c9f
        R.push(0x0); // 8cef81: push 0
        R.push(0xae24d0); // 8cef83: push 0xae24d0
        R.push(0x9870e0); // 8cef88: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8cef8d: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8cef92: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 8cef95: mov dword ptr [0xb67a34], 0
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) ^ ((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 8cef9f: xor ax, ax
        R.edi = (R.pop()) | 0; // 8cefa2: pop edi
        R.esi = (R.pop()) | 0; // 8cefa3: pop esi
        R.ebx = (R.pop()) | 0; // 8cefa4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 8cefa5: add esp, 0x210
        return R.ret(2); // 8cefab: ret 8
      case 0x8cefae:
        R.esi = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 8cefae: mov esi, dword ptr [esp + 0x224]
        R.push((R.esi >>> 0)); // 8cefb5: push esi
        R.push(0x0); // 8cefb6: push 0
        R.push((R.ecx >>> 0)); // 8cefb8: push ecx
        R.call(0x669bd0, { n: 3, thisEcx: false, calleeClean: false }); // 8cefb9: call 0x669bd0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8cefbe: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cefc1: test eax, eax
        if (R.zf) { pc = 0x8cefef; continue; } // 8cefc3: je 0x8cefef
        pc = 0x8cefc5; continue;
      case 0x8cefc5:
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 8cefc5: lea edx, [esp + 0xc]
        R.push(0x7); // 8cefc9: push 7
        R.push((R.edx >>> 0)); // 8cefcb: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 8cefcc: mov ecx, esi
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 8cefce: call 0x54c5b0
        R.push((R.eax >>> 0)); // 8cefd3: push eax
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 8cefd4: lea eax, [esp + 0x18]
        R.push((R.eax >>> 0)); // 8cefd8: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 8cefd9: mov ecx, esi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 8cefdb: call 0x417c10
        R.edi = (R.pop()) | 0; // 8cefe0: pop edi
        R.esi = (R.pop()) | 0; // 8cefe1: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) ^ ((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 8cefe2: xor ax, ax
        R.ebx = (R.pop()) | 0; // 8cefe5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 8cefe6: add esp, 0x210
        return R.ret(2); // 8cefec: ret 8
      case 0x8cefef:
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8cefef: lea ecx, [esp + 0x14]
        R.push(0xae2c90); // 8ceff3: push 0xae2c90
        R.push((R.ecx >>> 0)); // 8ceff8: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 8ceff9: mov ecx, esi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 8ceffb: call 0x417c10
        R.edi = (R.pop()) | 0; // 8cf000: pop edi
        R.esi = (R.pop()) | 0; // 8cf001: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) ^ ((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 8cf002: xor ax, ax
        R.ebx = (R.pop()) | 0; // 8cf005: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 8cf006: add esp, 0x210
        return R.ret(2); // 8cf00c: ret 8
      case 0x8cf00f:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 8cf00f: cmp al, 3
        if (!R.zf) { pc = 0x8cf0b0; continue; } // 8cf011: jne 0x8cf0b0
        pc = 0x8cf017; continue;
      case 0x8cf017:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8cf017: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8cf01d: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8cf01e: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cf023: test eax, eax
        if (R.zf) { pc = 0x8cf09a; continue; } // 8cf025: je 0x8cf09a
        pc = 0x8cf027; continue;
      case 0x8cf027:
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 8cf027: lea edx, [esp + 0x14]
        R.push(0x1); // 8cf02b: push 1
        R.push((R.edx >>> 0)); // 8cf02d: push edx
        R.ecx = (((R.eax + 0x2d) | 0)) | 0; // 8cf02e: lea ecx, [eax + 0x2d]
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 8cf031: call 0x54c5b0
        R.esi = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 8cf036: mov esi, dword ptr [esp + 0x224]
        R.push((R.eax >>> 0)); // 8cf03d: push eax
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 8cf03e: lea eax, [esp + 0x10]
        R.ecx = ((R.esi >>> 0)) | 0; // 8cf042: mov ecx, esi
        R.push((R.eax >>> 0)); // 8cf044: push eax
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 8cf045: call 0x417c10
        R.ecx = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 8cf04a: mov ecx, dword ptr [0xae2c90]
        R.edx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 8cf050: mov edx, dword ptr [0xae2c94]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8cf056: mov ax, word ptr [esi + 2]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 8cf05a: mov dword ptr [esp + 0xc], ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 8cf05e: mov dword ptr [esp + 0x10], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8cf062: mov dx, word ptr [esp + 0xe]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 8cf067: cmp dx, ax
        if (!R.cBE) { pc = 0x8cf07a; continue; } // 8cf06a: ja 0x8cf07a
        pc = 0x8cf06c; continue;
      case 0x8cf06c:
        if (R.cf) { pc = 0x8cf0b0; continue; } // 8cf06c: jb 0x8cf0b0
        pc = 0x8cf06e; continue;
      case 0x8cf06e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8cf06e: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi) | 0) >>> 0), 16); // 8cf070: cmp cx, word ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 8cf073: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cf076: test eax, eax
        if (R.zf) { pc = 0x8cf0b0; continue; } // 8cf078: je 0x8cf0b0
        pc = 0x8cf07a; continue;
      case 0x8cf07a:
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 8cf07a: lea eax, [esp + 0x14]
        R.push(0xae2c90); // 8cf07e: push 0xae2c90
        R.push((R.eax >>> 0)); // 8cf083: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 8cf084: mov ecx, esi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 8cf086: call 0x417c10
        R.edi = (R.pop()) | 0; // 8cf08b: pop edi
        R.esi = (R.pop()) | 0; // 8cf08c: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) ^ ((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 8cf08d: xor ax, ax
        R.ebx = (R.pop()) | 0; // 8cf090: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 8cf091: add esp, 0x210
        return R.ret(2); // 8cf097: ret 8
      case 0x8cf09a:
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8cf09a: lea ecx, [esp + 0x14]
        R.push(0xae2c90); // 8cf09e: push 0xae2c90
        R.push((R.ecx >>> 0)); // 8cf0a3: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 8cf0a4: mov ecx, dword ptr [esp + 0x22c]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 8cf0ab: call 0x417c10
        pc = 0x8cf0b0; continue;
      case 0x8cf0b0:
        R.edi = (R.pop()) | 0; // 8cf0b0: pop edi
        R.esi = (R.pop()) | 0; // 8cf0b1: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) ^ ((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 8cf0b2: xor ax, ax
        R.ebx = (R.pop()) | 0; // 8cf0b5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 8cf0b6: add esp, 0x210
        return R.ret(2); // 8cf0bc: ret 8
      case 0x8cf0bf:
        R.edx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 8cf0bf: mov edx, dword ptr [esp + 0x224]
        R.ecx = ((R.ebx >>> 0)) | 0; // 8cf0c6: mov ecx, ebx
        R.push((R.edx >>> 0)); // 8cf0c8: push edx
        R.push((R.edi >>> 0)); // 8cf0c9: push edi
        R.call(0x8cf0e0, { n: 2, thisEcx: true, calleeClean: true }); // 8cf0ca: call 0x8cf0e0
        R.edi = (R.pop()) | 0; // 8cf0cf: pop edi
        R.esi = (R.pop()) | 0; // 8cf0d0: pop esi
        R.ebx = (R.pop()) | 0; // 8cf0d1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 8cf0d2: add esp, 0x210
        return R.ret(2); // 8cf0d8: ret 8
      default: throw new Error(`f_8cee70: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
