// 0x7b5be0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 450d40=0t, 4cf5a0=1tc, 53e990=5, 5407e0=3, 54a110=0t, 54c5b0=2tc, 5afde0=1tc, 5b09d0=2tc, 5e8290=9, 68d020=0t, 68d040=0t, 68d0d0=2tc, 68d1b0=0t, 7b62a0=7tc, 7b7490=1tc, 7bd310=2tc, 7f8d70=3tc, 7f9690=2tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7b5be0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7b5be0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7b5be0:
        R.push(0xffffffff); // 7b5be0: push -1
        R.push(0x95f568); // 7b5be2: push 0x95f568
        R.eax = (0) | 0; // 7b5be7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 7b5bed: push eax
        /* fs */ // 7b5bee: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x300, 32)) | 0; // 7b5bf5: sub esp, 0x300
        R.push((R.ebx >>> 0)); // 7b5bfb: push ebx
        R.push((R.ebp >>> 0)); // 7b5bfc: push ebp
        R.push((R.esi >>> 0)); // 7b5bfd: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7b5bfe: mov esi, ecx
        R.push((R.edi >>> 0)); // 7b5c00: push edi
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 7b5c01: lea ecx, [esp + 0x40]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 7b5c05: mov dword ptr [esp + 0x10], esi
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 7b5c09: call 0x54a110
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7b5c0e: xor edi, edi
        R.ecx = (((R.esp + 0x5f) | 0)) | 0; // 7b5c10: lea ecx, [esp + 0x5f]
        R.m.w32(((R.esp + 0x318) | 0) >>> 0, (R.edi >>> 0)); // 7b5c14: mov dword ptr [esp + 0x318], edi
        R.call(0x450d40, { n: 0, thisEcx: true, calleeClean: false }); // 7b5c1b: call 0x450d40
        R.ecx = (((R.esp + 0x77) | 0)) | 0; // 7b5c20: lea ecx, [esp + 0x77]
        R.m.w8(((R.esp + 0x318) | 0) >>> 0, 0x1); // 7b5c24: mov byte ptr [esp + 0x318], 1
        R.call(0x450d40, { n: 0, thisEcx: true, calleeClean: false }); // 7b5c2c: call 0x450d40
        R.ecx = (((R.esp + 0xb8) | 0)) | 0; // 7b5c31: lea ecx, [esp + 0xb8]
        R.m.w32(((R.esp + 0x318) | 0) >>> 0, 0x2); // 7b5c38: mov dword ptr [esp + 0x318], 2
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 7b5c43: call 0x54a110
        R.ecx = (((R.esp + 0xc0) | 0)) | 0; // 7b5c48: lea ecx, [esp + 0xc0]
        R.m.w8(((R.esp + 0x318) | 0) >>> 0, 0x3); // 7b5c4f: mov byte ptr [esp + 0x318], 3
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 7b5c57: call 0x54a110
        R.ebx = ((R.ebx & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 7b5c5c: mov bl, 4
        R.ecx = (((R.esp + 0xe8) | 0)) | 0; // 7b5c5e: lea ecx, [esp + 0xe8]
        R.m.w8(((R.esp + 0x318) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7b5c65: mov byte ptr [esp + 0x318], bl
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 7b5c6c: call 0x54a110
        R.ecx = (((R.esp + 0xf0) | 0)) | 0; // 7b5c71: lea ecx, [esp + 0xf0]
        R.m.w8(((R.esp + 0x318) | 0) >>> 0, 0x5); // 7b5c78: mov byte ptr [esp + 0x318], 5
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 7b5c80: call 0x54a110
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 7b5c85: lea ecx, [esp + 0x24]
        R.m.w8(((R.esp + 0x318) | 0) >>> 0, 0x6); // 7b5c89: mov byte ptr [esp + 0x318], 6
        R.ebp = (0x1) | 0; // 7b5c91: mov ebp, 1
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 7b5c96: call 0x68d020
        R.edx = (R.m.u32(((R.esp + 0x320) | 0) >>> 0)) | 0; // 7b5c9b: mov edx, dword ptr [esp + 0x320]
        R.m.w8(((R.esp + 0x318) | 0) >>> 0, 0x7); // 7b5ca2: mov byte ptr [esp + 0x318], 7
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 7b5caa: cmp edx, edi
        if (R.zf) { pc = 0x7b6208; continue; } // 7b5cac: je 0x7b6208
        pc = 0x7b5cb2; continue;
      case 0x7b5cb2:
        R.sub(R.m.u32(((R.esp + 0x324) | 0) >>> 0), (R.edi >>> 0), 32); // 7b5cb2: cmp dword ptr [esp + 0x324], edi
        if (R.zf) { pc = 0x7b6208; continue; } // 7b5cb9: je 0x7b6208
        pc = 0x7b5cbf; continue;
      case 0x7b5cbf:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7b5cbf: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7b5cc1: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 7b5cc4: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 7b5cc7: mov ecx, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 7b5ccd: lea eax, [eax + eax*4]
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 7b5cd0: lea eax, [ecx + eax*2]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 7b5cd3: mov dword ptr [esp + 0x3c], eax
        R.eax = (R.m.u32(((R.edx + 0x18) | 0) >>> 0)) | 0; // 7b5cd7: mov eax, dword ptr [edx + 0x18]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 7b5cda: cmp eax, edi
        if (R.zf) { pc = 0x7b5cf0; continue; } // 7b5cdc: je 0x7b5cf0
        pc = 0x7b5cde; continue;
      case 0x7b5cde:
        R.eax = (R.m.u32(((R.eax + 0x38) | 0) >>> 0)) | 0; // 7b5cde: mov eax, dword ptr [eax + 0x38]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 7b5ce1: cmp eax, edi
        if (R.zf) { pc = 0x7b5cf0; continue; } // 7b5ce3: je 0x7b5cf0
        pc = 0x7b5ce5; continue;
      case 0x7b5ce5:
        R.eax = (R.m.u32(((R.eax + 0x1f) | 0) >>> 0)) | 0; // 7b5ce5: mov eax, dword ptr [eax + 0x1f]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 7b5ce8: cmp eax, edi
        if (R.zf) { pc = 0x7b5cf0; continue; } // 7b5cea: je 0x7b5cf0
        pc = 0x7b5cec; continue;
      case 0x7b5cec:
        R.edi = ((R.eax >>> 0)) | 0; // 7b5cec: mov edi, eax
        pc = 0x7b5cfd; continue; // 7b5cee: jmp 0x7b5cfd
      case 0x7b5cf0:
        R.edx = (R.m.u32(((R.esp + 0x320) | 0) >>> 0)) | 0; // 7b5cf0: mov edx, dword ptr [esp + 0x320]
        R.eax = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 7b5cf7: mov eax, dword ptr [edx + 0x1c]
        R.edi = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 7b5cfa: mov edi, dword ptr [eax + 0x53]
        pc = 0x7b5cfd; continue;
      case 0x7b5cfd:
        R.sub(R.m.u8(((R.esi + 0xa) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 7b5cfd: cmp byte ptr [esi + 0xa], bl
        if (!R.zf) { pc = 0x7b626a; continue; } // 7b5d00: jne 0x7b626a
        pc = 0x7b5d06; continue;
      case 0x7b5d06:
        R.eax = (R.m.u32(((R.esi + 0x180) | 0) >>> 0)) | 0; // 7b5d06: mov eax, dword ptr [esi + 0x180]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 7b5d0c: cmp eax, -1
        if (R.cLE) { pc = 0x7b626a; continue; } // 7b5d0f: jle 0x7b626a
        pc = 0x7b5d15; continue;
      case 0x7b5d15:
        R.edx = (((R.esi + 0x184) | 0)) | 0; // 7b5d15: lea edx, [esi + 0x184]
        R.push((R.edx >>> 0)); // 7b5d1b: push edx
        R.edx = (R.m.u32(((R.esi + 0x17c) | 0) >>> 0)) | 0; // 7b5d1c: mov edx, dword ptr [esi + 0x17c]
        R.push((R.edx >>> 0)); // 7b5d22: push edx
        R.edx = (R.m.u32(((R.esi + 0x178) | 0) >>> 0)) | 0; // 7b5d23: mov edx, dword ptr [esi + 0x178]
        R.push((R.edx >>> 0)); // 7b5d29: push edx
        R.edx = (R.m.u32(((R.esi + 0x174) | 0) >>> 0)) | 0; // 7b5d2a: mov edx, dword ptr [esi + 0x174]
        R.push((R.edx >>> 0)); // 7b5d30: push edx
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7b5d31: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 7b5d34: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 7b5d37: lea eax, [eax + eax*4]
        R.ecx = (((R.ecx + R.eax * 2) | 0)) | 0; // 7b5d3a: lea ecx, [ecx + eax*2]
        R.push((R.ecx >>> 0)); // 7b5d3d: push ecx
        R.call(0x53e990, { n: 5, thisEcx: false, calleeClean: false }); // 7b5d3e: call 0x53e990
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7b5d43: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7b5d46: test eax, eax
        if (R.zf) { pc = 0x7b626a; continue; } // 7b5d48: je 0x7b626a
        pc = 0x7b5d4e; continue;
      case 0x7b5d4e:
        R.eax = (R.m.u32(((R.esi + 0x180) | 0) >>> 0)) | 0; // 7b5d4e: mov eax, dword ptr [esi + 0x180]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 7b5d54: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7b5d5a: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 7b5d5d: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 7b5d60: lea eax, [eax + eax*4]
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 7b5d63: lea eax, [ecx + eax*2]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7b5d66: test eax, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 7b5d68: mov dword ptr [esp + 0x14], eax
        if (R.zf) { pc = 0x7b626a; continue; } // 7b5d6c: je 0x7b626a
        pc = 0x7b5d72; continue;
      case 0x7b5d72:
        R.ebx = (R.m.u32(((R.esp + 0x324) | 0) >>> 0)) | 0; // 7b5d72: mov ebx, dword ptr [esp + 0x324]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x4c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b5d79: mov al, byte ptr [ebx + 0x4c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7b5d7c: test al, al
        if (!R.zf) { pc = 0x7b626a; continue; } // 7b5d7e: jne 0x7b626a
        pc = 0x7b5d84; continue;
      case 0x7b5d84:
        R.eax = (R.m.u32(((R.esi + 0x190) | 0) >>> 0)) | 0; // 7b5d84: mov eax, dword ptr [esi + 0x190]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 7b5d8a: cmp eax, -1
        if (R.cLE) { pc = 0x7b5db1; continue; } // 7b5d8d: jle 0x7b5db1
        pc = 0x7b5d8f; continue;
      case 0x7b5d8f:
        R.ecx = (R.m.u32(((R.esi + 0x170) | 0) >>> 0)) | 0; // 7b5d8f: mov ecx, dword ptr [esi + 0x170]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7b5d95: test ecx, ecx
        if (R.zf) { pc = 0x7b5db1; continue; } // 7b5d97: je 0x7b5db1
        pc = 0x7b5d99; continue;
      case 0x7b5d99:
        R.edx = (R.m.u32(((R.esp + 0x320) | 0) >>> 0)) | 0; // 7b5d99: mov edx, dword ptr [esp + 0x320]
        R.sub(R.m.u32(((R.edx + 0xc) | 0) >>> 0), (R.eax >>> 0), 32); // 7b5da0: cmp dword ptr [edx + 0xc], eax
        if (R.zf) { pc = 0x7b5daa; continue; } // 7b5da3: je 0x7b5daa
        pc = 0x7b5da5; continue;
      case 0x7b5da5:
        R.sub(R.m.u32(((R.edx + 0x10) | 0) >>> 0), (R.eax >>> 0), 32); // 7b5da5: cmp dword ptr [edx + 0x10], eax
        if (!R.zf) { pc = 0x7b5db1; continue; } // 7b5da8: jne 0x7b5db1
        pc = 0x7b5daa; continue;
      case 0x7b5daa:
        R.push((R.ebx >>> 0)); // 7b5daa: push ebx
        R.push((R.edx >>> 0)); // 7b5dab: push edx
        R.call(0x7bd310, { n: 2, thisEcx: true, calleeClean: true }); // 7b5dac: call 0x7bd310
        pc = 0x7b5db1; continue;
      case 0x7b5db1:
        R.ecx = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 7b5db1: mov ecx, dword ptr [0xae2c90]
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7b5db7: mov ebx, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 7b5dbb: mov edx, dword ptr [0xae2c94]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 7b5dc1: mov dword ptr [esp + 0x1c], ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x1a7) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7b5dc5: mov ax, word ptr [ebx + 0x1a7]
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.esp + 0x1e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7b5dcc: mov si, word ptr [esp + 0x1e]
        R.sub(((R.esi >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 7b5dd1: cmp si, ax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 7b5dd4: mov dword ptr [esp + 0x20], edx
        if (R.cf) { pc = 0x7b626a; continue; } // 7b5dd8: jb 0x7b626a
        pc = 0x7b5dde; continue;
      case 0x7b5dde:
        if (!R.cBE) { pc = 0x7b5df4; continue; } // 7b5dde: ja 0x7b5df4
        pc = 0x7b5de0; continue;
      case 0x7b5de0:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7b5de0: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.ebx + 0x1a5) | 0) >>> 0), 16); // 7b5de2: cmp cx, word ptr [ebx + 0x1a5]
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 7b5de9: setl al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7b5dec: test eax, eax
        if (!R.zf) { pc = 0x7b626a; continue; } // 7b5dee: jne 0x7b626a
        pc = 0x7b5df4; continue;
      case 0x7b5df4:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x1af) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7b5df4: mov ax, word ptr [ebx + 0x1af]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 7b5dfb: mov dword ptr [esp + 0x1c], ecx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 7b5dff: mov dword ptr [esp + 0x20], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7b5e03: mov dx, word ptr [esp + 0x1e]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 7b5e08: cmp dx, ax
        if (R.cf) { pc = 0x7b5e1f; continue; } // 7b5e0b: jb 0x7b5e1f
        pc = 0x7b5e0d; continue;
      case 0x7b5e0d:
        if (!R.cBE) { pc = 0x7b5e2c; continue; } // 7b5e0d: ja 0x7b5e2c
        pc = 0x7b5e0f; continue;
      case 0x7b5e0f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7b5e0f: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.ebx + 0x1ad) | 0) >>> 0), 16); // 7b5e11: cmp cx, word ptr [ebx + 0x1ad]
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 7b5e18: setl al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7b5e1b: test eax, eax
        if (R.zf) { pc = 0x7b5e2c; continue; } // 7b5e1d: je 0x7b5e2c
        pc = 0x7b5e1f; continue;
      case 0x7b5e1f:
        R.sub(R.m.u32(((R.ebx + 0x195) | 0) >>> 0), 0xffffffff, 32); // 7b5e1f: cmp dword ptr [ebx + 0x195], -1
        if (R.zf) { pc = 0x7b626a; continue; } // 7b5e26: je 0x7b626a
        pc = 0x7b5e2c; continue;
      case 0x7b5e2c:
        R.eax = (R.m.u32(((R.ebx + 0x195) | 0) >>> 0)) | 0; // 7b5e2c: mov eax, dword ptr [ebx + 0x195]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 7b5e32: cmp eax, -1
        if (R.cLE) { pc = 0x7b5e46; continue; } // 7b5e35: jle 0x7b5e46
        pc = 0x7b5e37; continue;
      case 0x7b5e37:
        R.edx = (R.m.u32(((R.esp + 0x320) | 0) >>> 0)) | 0; // 7b5e37: mov edx, dword ptr [esp + 0x320]
        R.sub(R.m.u32(((R.edx) | 0) >>> 0), (R.eax >>> 0), 32); // 7b5e3e: cmp dword ptr [edx], eax
        if (R.zf) { pc = 0x7b5f56; continue; } // 7b5e40: je 0x7b5f56
        pc = 0x7b5e46; continue;
      case 0x7b5e46:
        R.push((R.edi >>> 0)); // 7b5e46: push edi
        R.ecx = ((R.ebx >>> 0)) | 0; // 7b5e47: mov ecx, ebx
        R.call(0x7b7490, { n: 1, thisEcx: true, calleeClean: true }); // 7b5e49: call 0x7b7490
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7b5e4e: test eax, eax
        if (R.zf) { pc = 0x7b626a; continue; } // 7b5e50: je 0x7b626a
        pc = 0x7b5e56; continue;
      case 0x7b5e56:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7b5e56: mov ecx, dword ptr [esp + 0x14]
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 7b5e5a: lea eax, [esp + 0x24]
        R.push((R.eax >>> 0)); // 7b5e5e: push eax
        R.edx = (R.m.u32(((R.ecx + 0x39) | 0) >>> 0)) | 0; // 7b5e5f: mov edx, dword ptr [ecx + 0x39]
        R.ecx = (R.m.u32(((0xb74448) | 0) >>> 0)) | 0; // 7b5e62: mov ecx, dword ptr [0xb74448]
        R.push((R.edx >>> 0)); // 7b5e68: push edx
        R.call(0x7f9690, { n: 2, thisEcx: true, calleeClean: true }); // 7b5e69: call 0x7f9690
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7b5e6e: mov eax, dword ptr [esp + 0x24]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 7b5e72: test ax, ax
        if (R.zf) { pc = 0x7b626a; continue; } // 7b5e75: je 0x7b626a
        pc = 0x7b5e7b; continue;
      case 0x7b5e7b:
        R.ecx = (R.m.u32(((R.esp + 0x26) | 0) >>> 0)) | 0; // 7b5e7b: mov ecx, dword ptr [esp + 0x26]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7b5e7f: xor edi, edi
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 7b5e81: test ax, ax
        R.m.w32(((R.esp + 0x2e) | 0) >>> 0, (R.ecx >>> 0)); // 7b5e84: mov dword ptr [esp + 0x2e], ecx
        if (R.cLE) { pc = 0x7b626a; continue; } // 7b5e88: jle 0x7b626a
        pc = 0x7b5e8e; continue;
      case 0x7b5e8e:
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 7b5e8e: lea ecx, [esp + 0x24]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 7b5e92: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7b5e97: test eax, eax
        if (R.zf) { pc = 0x7b5f3c; continue; } // 7b5e99: je 0x7b5f3c
        pc = 0x7b5e9f; continue;
      case 0x7b5e9f:
        R.esi = (R.m.u32(((R.esp + 0x320) | 0) >>> 0)) | 0; // 7b5e9f: mov esi, dword ptr [esp + 0x320]
        R.ecx = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 7b5ea6: mov ecx, dword ptr [eax + 0x39]
        R.edx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 7b5ea9: mov edx, dword ptr [esi + 0x1c]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 7b5eac: cmp ecx, edx
        if (R.zf) { pc = 0x7b5ec2; continue; } // 7b5eae: je 0x7b5ec2
        pc = 0x7b5eb0; continue;
      case 0x7b5eb0:
        R.esi = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 7b5eb0: mov esi, dword ptr [esi + 0x20]
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 7b5eb3: cmp ecx, esi
        if (R.zf) { pc = 0x7b5ec2; continue; } // 7b5eb5: je 0x7b5ec2
        pc = 0x7b5eb7; continue;
      case 0x7b5eb7:
        R.eax = (R.m.u32(((R.eax + 0x24) | 0) >>> 0)) | 0; // 7b5eb7: mov eax, dword ptr [eax + 0x24]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 7b5eba: cmp eax, edx
        if (R.zf) { pc = 0x7b5ec2; continue; } // 7b5ebc: je 0x7b5ec2
        pc = 0x7b5ebe; continue;
      case 0x7b5ebe:
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 7b5ebe: cmp eax, esi
        if (!R.zf) { pc = 0x7b5f3c; continue; } // 7b5ec0: jne 0x7b5f3c
        pc = 0x7b5ec2; continue;
      case 0x7b5ec2:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7b5ec2: xor bl, bl
        pc = 0x7b5ec4; continue;
      case 0x7b5ec4:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7b5ec4: test ebp, ebp
        if (R.zf) { pc = 0x7b5f3c; continue; } // 7b5ec6: je 0x7b5f3c
        pc = 0x7b5ec8; continue;
      case 0x7b5ec8:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7b5ec8: xor edi, edi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 7b5eca: xor esi, esi
        pc = 0x7b5ecc; continue;
      case 0x7b5ecc:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7b5ecc: test ebp, ebp
        if (R.zf) { pc = 0x7b5f35; continue; } // 7b5ece: je 0x7b5f35
        pc = 0x7b5ed0; continue;
      case 0x7b5ed0:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7b5ed0: movsx eax, bl
        R.edx = ((R.eax >>> 0)) | 0; // 7b5ed3: mov edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x6, 32)) | 0; // 7b5ed5: shl edx, 6
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7b5ed8: add edx, eax
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 7b5eda: lea ecx, [eax + edx*2]
        R.edx = (((R.esi + R.eax) | 0)) | 0; // 7b5edd: lea edx, [esi + eax]
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 7b5ee0: lea ecx, [ecx + ecx*2]
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 7b5ee3: lea eax, [edx + ecx*4]
        R.ecx = (R.m.u32(((R.esp + 0x324) | 0) >>> 0)) | 0; // 7b5ee6: mov ecx, dword ptr [esp + 0x324]
        R.eax = (((R.eax + R.ecx + 0x190) | 0)) | 0; // 7b5eed: lea eax, [eax + ecx + 0x190]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7b5ef4: mov eax, dword ptr [eax]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 7b5ef6: cmp eax, -1
        if (R.zf) { pc = 0x7b5f29; continue; } // 7b5ef9: je 0x7b5f29
        pc = 0x7b5efb; continue;
      case 0x7b5efb:
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 7b5efb: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7b5f01: lea edx, [eax + eax*4]
        R.push(0x1); // 7b5f04: push 1
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 7b5f06: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7b5f09: mov edx, dword ptr [esp + 0x18]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 7b5f0d: lea eax, [eax + eax*4]
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 7b5f10: lea eax, [ecx + eax*2]
        R.ecx = (R.m.u32(((R.edx + 0x39) | 0) >>> 0)) | 0; // 7b5f13: mov ecx, dword ptr [edx + 0x39]
        R.push((R.ecx >>> 0)); // 7b5f16: push ecx
        R.ecx = (R.m.u32(((0xb74448) | 0) >>> 0)) | 0; // 7b5f17: mov ecx, dword ptr [0xb74448]
        R.push((R.eax >>> 0)); // 7b5f1d: push eax
        R.call(0x7f8d70, { n: 3, thisEcx: true, calleeClean: true }); // 7b5f1e: call 0x7f8d70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7b5f23: test eax, eax
        if (R.zf) { pc = 0x7b5f29; continue; } // 7b5f25: je 0x7b5f29
        pc = 0x7b5f27; continue;
      case 0x7b5f27:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 7b5f27: xor ebp, ebp
        pc = 0x7b5f29; continue;
      case 0x7b5f29:
        R.esi = (R.add((R.esi >>> 0), 0x49, 32)) | 0; // 7b5f29: add esi, 0x49
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 7b5f2c: inc edi
        R.sub((R.esi >>> 0), 0x5b4, 32); // 7b5f2d: cmp esi, 0x5b4
        if (R.cL) { pc = 0x7b5ecc; continue; } // 7b5f33: jl 0x7b5ecc
        pc = 0x7b5f35; continue;
      case 0x7b5f35:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7b5f35: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 7b5f37: cmp bl, 2
        if (R.cL) { pc = 0x7b5ec4; continue; } // 7b5f3a: jl 0x7b5ec4
        pc = 0x7b5f3c; continue;
      case 0x7b5f3c:
        R.edx = (((R.m.u16(((R.esp + 0x24) | 0) >>> 0)) << 16 >> 16)) | 0; // 7b5f3c: movsx edx, word ptr [esp + 0x24]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 7b5f41: inc edi
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 7b5f42: cmp edi, edx
        if (R.cL) { pc = 0x7b5e8e; continue; } // 7b5f44: jl 0x7b5e8e
        pc = 0x7b5f4a; continue;
      case 0x7b5f4a:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7b5f4a: test ebp, ebp
        if (!R.zf) { pc = 0x7b626a; continue; } // 7b5f4c: jne 0x7b626a
        pc = 0x7b5f52; continue;
      case 0x7b5f52:
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7b5f52: mov ebx, dword ptr [esp + 0x10]
        pc = 0x7b5f56; continue;
      case 0x7b5f56:
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 7b5f56: lea eax, [esp + 0x1c]
        R.push(0x1); // 7b5f5a: push 1
        R.push((R.eax >>> 0)); // 7b5f5c: push eax
        R.ecx = (0xae2c90) | 0; // 7b5f5d: mov ecx, 0xae2c90
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 7b5f62: call 0x54c5b0
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 7b5f67: lea ecx, [esp + 0x34]
        R.push((R.eax >>> 0)); // 7b5f6b: push eax
        R.push((R.ecx >>> 0)); // 7b5f6c: push ecx
        R.ecx = (((R.ebx + 0x1a5) | 0)) | 0; // 7b5f6d: lea ecx, [ebx + 0x1a5]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 7b5f73: call 0x417c10
        R.edx = (R.m.u32(((R.esp + 0x324) | 0) >>> 0)) | 0; // 7b5f78: mov edx, dword ptr [esp + 0x324]
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, 0x0); // 7b5f7f: mov byte ptr [esp + 0x34], 0
        R.edx = (R.add((R.edx >>> 0), 0x1c0, 32)) | 0; // 7b5f84: add edx, 0x1c0
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 7b5f8a: mov dword ptr [esp + 0x1c], edx
        pc = 0x7b5f8e; continue;
      case 0x7b5f8e:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7b5f8e: mov edi, dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 7b5f92: mov dword ptr [esp + 0x18], 0
        pc = 0x7b5f9a; continue;
      case 0x7b5f9a:
        R.sub(R.m.u32(((R.esp + 0x18) | 0) >>> 0), 0xa, 32); // 7b5f9a: cmp dword ptr [esp + 0x18], 0xa
        if (R.cLE) { pc = 0x7b5fab; continue; } // 7b5f9f: jle 0x7b5fab
        pc = 0x7b5fa1; continue;
      case 0x7b5fa1:
        R.sub(R.m.u8(((R.edi + 0x2) | 0) >>> 0), 0xff, 8); // 7b5fa1: cmp byte ptr [edi + 2], 0xff
        if (R.zf) { pc = 0x7b61bb; continue; } // 7b5fa5: je 0x7b61bb
        pc = 0x7b5fab; continue;
      case 0x7b5fab:
        R.eax = (R.m.u32(((R.edi + -0x30) | 0) >>> 0)) | 0; // 7b5fab: mov eax, dword ptr [edi - 0x30]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 7b5fae: cmp eax, -1
        if (R.zf) { pc = 0x7b61bb; continue; } // 7b5fb1: je 0x7b61bb
        pc = 0x7b5fb7; continue;
      case 0x7b5fb7:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7b5fb7: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 7b5fba: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7b5fbd: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 7b5fc0: mov eax, dword ptr [0xae23bc]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 7b5fc5: lea esi, [eax + edx*2]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7b5fc8: test esi, esi
        if (R.zf) { pc = 0x7b5fdb; continue; } // 7b5fca: je 0x7b5fdb
        pc = 0x7b5fcc; continue;
      case 0x7b5fcc:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7b5fcc: mov ecx, dword ptr [esi]
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 7b5fce: mov eax, dword ptr [0xae2364]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 7b5fd3: cmp ecx, eax
        if (!R.cL) { pc = 0x7b61bb; continue; } // 7b5fd5: jge 0x7b61bb
        pc = 0x7b5fdb; continue;
      case 0x7b5fdb:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 7b5fdb: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 7b5fe1: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 7b5fe2: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7b5fe7: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 7b5fe9: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x7b6008; continue; } // 7b5fee: je 0x7b6008
        pc = 0x7b5ff0; continue;
      case 0x7b5ff0:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 7b5ff0: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 7b5ff3: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 7b5ff9: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 7b5ffc: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7b5fff: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7b6001: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 7b6003: lea eax, [ecx + edx*4]
        pc = 0x7b600a; continue; // 7b6006: jmp 0x7b600a
      case 0x7b6008:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7b6008: xor eax, eax
        pc = 0x7b600a; continue;
      case 0x7b600a:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7b600a: mov edx, dword ptr [esp + 0x14]
        R.sub((R.eax >>> 0), R.m.u32(((R.edx + 0x39) | 0) >>> 0), 32); // 7b600e: cmp eax, dword ptr [edx + 0x39]
        if (R.zf) { pc = 0x7b61bb; continue; } // 7b6011: je 0x7b61bb
        pc = 0x7b6017; continue;
      case 0x7b6017:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7b6017: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7b601a: test eax, eax
        if (R.zf) { pc = 0x7b61bb; continue; } // 7b601c: je 0x7b61bb
        pc = 0x7b6022; continue;
      case 0x7b6022:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0x9cc270) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b6022: mov al, byte ptr [0x9cc270]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7b6027: test al, al
        if (R.zf) { pc = 0x7b604c; continue; } // 7b6029: je 0x7b604c
        pc = 0x7b602b; continue;
      case 0x7b602b:
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 7b602b: mov eax, dword ptr [esp + 0x3c]
        R.ecx = (R.m.u32(((0xae2a60) | 0) >>> 0)) | 0; // 7b602f: mov ecx, dword ptr [0xae2a60]
        R.push((R.eax >>> 0)); // 7b6035: push eax
        R.call(0x5afde0, { n: 1, thisEcx: true, calleeClean: true }); // 7b6036: call 0x5afde0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7b603b: test eax, eax
        if (R.zf) { pc = 0x7b604c; continue; } // 7b603d: je 0x7b604c
        pc = 0x7b603f; continue;
      case 0x7b603f:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7b603f: mov ecx, dword ptr [esp + 0x14]
        R.push((R.ecx >>> 0)); // 7b6043: push ecx
        R.push((R.esi >>> 0)); // 7b6044: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 7b6045: mov ecx, eax
        R.call(0x5b09d0, { n: 2, thisEcx: true, calleeClean: true }); // 7b6047: call 0x5b09d0
        pc = 0x7b604c; continue;
      case 0x7b604c:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7b604c: mov edx, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((0xb74448) | 0) >>> 0)) | 0; // 7b6050: mov ecx, dword ptr [0xb74448]
        R.push(0x0); // 7b6056: push 0
        R.eax = (R.m.u32(((R.edx + 0x39) | 0) >>> 0)) | 0; // 7b6058: mov eax, dword ptr [edx + 0x39]
        R.push((R.eax >>> 0)); // 7b605b: push eax
        R.push((R.esi >>> 0)); // 7b605c: push esi
        R.call(0x7f8d70, { n: 3, thisEcx: true, calleeClean: true }); // 7b605d: call 0x7f8d70
        R.ebx = ((R.eax >>> 0)) | 0; // 7b6062: mov ebx, eax
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 7b6064: test ebx, ebx
        if (!R.zf) { pc = 0x7b609f; continue; } // 7b6066: jne 0x7b609f
        pc = 0x7b6068; continue;
      case 0x7b6068:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7b6068: mov ecx, dword ptr [esp + 0x10]
        R.ebp = (R.m.u32(((R.esp + 0x320) | 0) >>> 0)) | 0; // 7b606c: mov ebp, dword ptr [esp + 0x320]
        R.eax = (R.m.u32(((R.ecx + 0x195) | 0) >>> 0)) | 0; // 7b6073: mov eax, dword ptr [ecx + 0x195]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 7b6079: cmp eax, -1
        if (R.zf) { pc = 0x7b6083; continue; } // 7b607c: je 0x7b6083
        pc = 0x7b607e; continue;
      case 0x7b607e:
        R.sub(R.m.u32(((R.ebp) | 0) >>> 0), (R.eax >>> 0), 32); // 7b607e: cmp dword ptr [ebp], eax
        if (R.zf) { pc = 0x7b60a6; continue; } // 7b6081: je 0x7b60a6
        pc = 0x7b6083; continue;
      case 0x7b6083:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7b6083: mov edx, dword ptr [esp + 0x14]
        R.push(0x0); // 7b6087: push 0
        R.push((R.edx >>> 0)); // 7b6089: push edx
        R.push((R.esi >>> 0)); // 7b608a: push esi
        R.call(0x5407e0, { n: 3, thisEcx: false, calleeClean: false }); // 7b608b: call 0x5407e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7b6090: add esp, 0xc
        R.sub(((R.eax >>> 0) & 0xffff), 0xfa0, 16); // 7b6093: cmp ax, 0xfa0
        if (!R.cL) { pc = 0x7b61bb; continue; } // 7b6097: jge 0x7b61bb
        pc = 0x7b609d; continue;
      case 0x7b609d:
        pc = 0x7b60a6; continue; // 7b609d: jmp 0x7b60a6
      case 0x7b609f:
        R.ebp = (R.m.u32(((R.esp + 0x320) | 0) >>> 0)) | 0; // 7b609f: mov ebp, dword ptr [esp + 0x320]
        pc = 0x7b60a6; continue;
      case 0x7b60a6:
        R.edx = (R.m.u32(((R.esp + 0x324) | 0) >>> 0)) | 0; // 7b60a6: mov edx, dword ptr [esp + 0x324]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x4c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b60ad: mov al, byte ptr [edx + 0x4c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7b60b0: test al, al
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7b60b2: mov eax, dword ptr [esp + 0x18]
        if (R.zf) { pc = 0x7b60c1; continue; } // 7b60b6: je 0x7b60c1
        pc = 0x7b60b8; continue;
      case 0x7b60b8:
        R.sub((R.eax >>> 0), 0xb, 32); // 7b60b8: cmp eax, 0xb
        if (!R.cL) { pc = 0x7b60da; continue; } // 7b60bb: jge 0x7b60da
        pc = 0x7b60bd; continue;
      case 0x7b60bd:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x5a) & 0xff) << 0)) | 0; // 7b60bd: mov cl, 0x5a
        pc = 0x7b6102; continue; // 7b60bf: jmp 0x7b6102
      case 0x7b60c1:
        R.sub((R.eax >>> 0), 0xb, 32); // 7b60c1: cmp eax, 0xb
        if (!R.cL) { pc = 0x7b60da; continue; } // 7b60c4: jge 0x7b60da
        pc = 0x7b60c6; continue;
      case 0x7b60c6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b60c6: mov cl, byte ptr [edi + 4]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 7b60c9: cmp cl, 0xff
        if (!R.cLE) { pc = 0x7b60f9; continue; } // 7b60cc: jg 0x7b60f9
        pc = 0x7b60ce; continue;
      case 0x7b60ce:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b60ce: mov cl, byte ptr [edi]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 7b60d0: cmp cl, 0xff
        if (!R.cLE) { pc = 0x7b60f9; continue; } // 7b60d3: jg 0x7b60f9
        pc = 0x7b60d5; continue;
      case 0x7b60d5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + 0x4d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b60d5: mov cl, byte ptr [edx + 0x4d]
        pc = 0x7b60f9; continue; // 7b60d8: jmp 0x7b60f9
      case 0x7b60da:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b60da: mov al, byte ptr [edi + 2]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 7b60dd: cmp al, 0xff
        if (R.zf) { pc = 0x7b61bb; continue; } // 7b60df: je 0x7b61bb
        pc = 0x7b60e5; continue;
      case 0x7b60e5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b60e5: mov cl, byte ptr [edi + 4]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 7b60e8: cmp cl, 0xff
        if (!R.cLE) { pc = 0x7b60f7; continue; } // 7b60eb: jg 0x7b60f7
        pc = 0x7b60ed; continue;
      case 0x7b60ed:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b60ed: mov cl, byte ptr [edi]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 7b60ef: cmp cl, 0xff
        if (!R.cLE) { pc = 0x7b60f7; continue; } // 7b60f2: jg 0x7b60f7
        pc = 0x7b60f4; continue;
      case 0x7b60f4:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + 0x4d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b60f4: mov cl, byte ptr [edx + 0x4d]
        pc = 0x7b60f7; continue;
      case 0x7b60f7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7b60f7: sub cl, al
        pc = 0x7b60f9; continue;
      case 0x7b60f9:
        R.sub(((R.ecx >>> 0) & 0xff), 0xf, 8); // 7b60f9: cmp cl, 0xf
        if (R.cL) { pc = 0x7b61bb; continue; } // 7b60fc: jl 0x7b61bb
        pc = 0x7b6102; continue;
      case 0x7b6102:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7b6102: mov eax, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.eax + 0x195) | 0) >>> 0)) | 0; // 7b6106: mov eax, dword ptr [eax + 0x195]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 7b610c: cmp eax, -1
        if (R.cLE) { pc = 0x7b6121; continue; } // 7b610f: jle 0x7b6121
        pc = 0x7b6111; continue;
      case 0x7b6111:
        R.sub((R.eax >>> 0), R.m.u32(((R.ebp) | 0) >>> 0), 32); // 7b6111: cmp eax, dword ptr [ebp]
        if (!R.zf) { pc = 0x7b6121; continue; } // 7b6114: jne 0x7b6121
        pc = 0x7b6116; continue;
      case 0x7b6116:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 7b6116: mov eax, dword ptr [esp + 0x34]
        R.push((R.eax >>> 0)); // 7b611a: push eax
        R.push((R.edx >>> 0)); // 7b611b: push edx
        R.push((R.ebp >>> 0)); // 7b611c: push ebp
        R.push(0x0); // 7b611d: push 0
        pc = 0x7b612e; continue; // 7b611f: jmp 0x7b612e
      case 0x7b6121:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 7b6121: test ebx, ebx
        if (R.zf) { pc = 0x7b6164; continue; } // 7b6123: je 0x7b6164
        pc = 0x7b6125; continue;
      case 0x7b6125:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 7b6125: mov eax, dword ptr [esp + 0x34]
        R.push((R.eax >>> 0)); // 7b6129: push eax
        R.push((R.edx >>> 0)); // 7b612a: push edx
        R.push((R.ebp >>> 0)); // 7b612b: push ebp
        R.push(0x1); // 7b612c: push 1
        pc = 0x7b612e; continue;
      case 0x7b612e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7b612e: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b6130: mov al, byte ptr [edi + 5]
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7b6133: movsx ecx, cl
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7b6136: lea edx, [eax + eax*4]
        R.eax = (((R.edx * 8 + -0x104) | 0)) | 0; // 7b6139: lea eax, [edx*8 - 0x104]
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 7b6140: imul eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 7b6143: cdq 
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7b6144: mov ecx, dword ptr [esp + 0x20]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7b6148: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 7b614a: sar eax, 1
        R.edx = (((R.esp + 0x50) | 0)) | 0; // 7b614c: lea edx, [esp + 0x50]
        R.push((R.eax >>> 0)); // 7b6150: push eax
        R.push((R.edx >>> 0)); // 7b6151: push edx
        R.push((R.esi >>> 0)); // 7b6152: push esi
        R.call(0x7b62a0, { n: 7, thisEcx: true, calleeClean: true }); // 7b6153: call 0x7b62a0
        R.sub(R.m.u8(((R.esp + 0xa6) | 0) >>> 0), 0xff, 8); // 7b6158: cmp byte ptr [esp + 0xa6], 0xff
        if (R.cLE) { pc = 0x7b61bb; continue; } // 7b6160: jle 0x7b61bb
        pc = 0x7b6162; continue;
      case 0x7b6162:
        pc = 0x7b61a8; continue; // 7b6162: jmp 0x7b61a8
      case 0x7b6164:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b6164: mov al, byte ptr [edi + 5]
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 7b6167: cmp al, 8
        if (R.cf) { pc = 0x7b61bb; continue; } // 7b6169: jb 0x7b61bb
        pc = 0x7b616b; continue;
      case 0x7b616b:
        R.ebx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 7b616b: mov ebx, dword ptr [esp + 0x34]
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 7b616f: and eax, 0xff
        R.push((R.ebx >>> 0)); // 7b6174: push ebx
        R.push((R.edx >>> 0)); // 7b6175: push edx
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7b6176: lea edx, [eax + eax*4]
        R.push((R.ebp >>> 0)); // 7b6179: push ebp
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7b617a: movsx ecx, cl
        R.eax = (((R.edx * 8 + -0x104) | 0)) | 0; // 7b617d: lea eax, [edx*8 - 0x104]
        R.push(0x2); // 7b6184: push 2
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 7b6186: imul eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 7b6189: cdq 
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7b618a: mov ecx, dword ptr [esp + 0x20]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7b618e: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 7b6190: sar eax, 1
        R.edx = (((R.esp + 0x50) | 0)) | 0; // 7b6192: lea edx, [esp + 0x50]
        R.push((R.eax >>> 0)); // 7b6196: push eax
        R.push((R.edx >>> 0)); // 7b6197: push edx
        R.push((R.esi >>> 0)); // 7b6198: push esi
        R.call(0x7b62a0, { n: 7, thisEcx: true, calleeClean: true }); // 7b6199: call 0x7b62a0
        R.sub(R.m.u8(((R.esp + 0xa6) | 0) >>> 0), 0xff, 8); // 7b619e: cmp byte ptr [esp + 0xa6], 0xff
        if (R.cLE) { pc = 0x7b61bb; continue; } // 7b61a6: jle 0x7b61bb
        pc = 0x7b61a8; continue;
      case 0x7b61a8:
        R.ecx = (R.m.u32(((R.esp + 0x328) | 0) >>> 0)) | 0; // 7b61a8: mov ecx, dword ptr [esp + 0x328]
        R.eax = (((R.esp + 0x40) | 0)) | 0; // 7b61af: lea eax, [esp + 0x40]
        R.push(0x67); // 7b61b3: push 0x67
        R.push((R.eax >>> 0)); // 7b61b5: push eax
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 7b61b6: call 0x68d0d0
        pc = 0x7b61bb; continue;
      case 0x7b61bb:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7b61bb: mov eax, dword ptr [esp + 0x18]
        R.edi = (R.add((R.edi >>> 0), 0x49, 32)) | 0; // 7b61bf: add edi, 0x49
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7b61c2: inc eax
        R.sub((R.eax >>> 0), 0x14, 32); // 7b61c3: cmp eax, 0x14
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 7b61c6: mov dword ptr [esp + 0x18], eax
        if (R.cL) { pc = 0x7b5f9a; continue; } // 7b61ca: jl 0x7b5f9a
        pc = 0x7b61d0; continue;
      case 0x7b61d0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b61d0: mov al, byte ptr [esp + 0x34]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7b61d4: mov edx, dword ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7b61d8: inc al
        R.edx = (R.add((R.edx >>> 0), 0x625, 32)) | 0; // 7b61da: add edx, 0x625
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 7b61e0: cmp al, 2
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7b61e2: mov byte ptr [esp + 0x34], al
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 7b61e6: mov dword ptr [esp + 0x1c], edx
        if (R.cL) { pc = 0x7b5f8e; continue; } // 7b61ea: jl 0x7b5f8e
        pc = 0x7b61f0; continue;
      case 0x7b61f0:
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 7b61f0: lea ecx, [esp + 0x24]
        R.m.w8(((R.esp + 0x318) | 0) >>> 0, 0x6); // 7b61f4: mov byte ptr [esp + 0x318], 6
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 7b61fc: call 0x68d040
        R.eax = (0x1) | 0; // 7b6201: mov eax, 1
        pc = 0x7b627d; continue; // 7b6206: jmp 0x7b627d
      case 0x7b6208:
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 7b6208: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x210) | 0)) | 0; // 7b620f: lea edx, [esp + 0x210]
        R.push((R.ecx >>> 0)); // 7b6216: push ecx
        R.push((R.edx >>> 0)); // 7b6217: push edx
        R.push((R.edi >>> 0)); // 7b6218: push edi
        R.push((R.edi >>> 0)); // 7b6219: push edi
        R.push(0xa701b0); // 7b621a: push 0xa701b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7b621f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7b6224: add esp, 0x14
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 7b6227: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x210) | 0)) | 0; // 7b622e: lea ecx, [esp + 0x210]
        R.push(0xef1); // 7b6235: push 0xef1
        R.push((R.eax >>> 0)); // 7b623a: push eax
        R.push((R.ecx >>> 0)); // 7b623b: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7b623c: call 0x90d130
        R.push((R.eax >>> 0)); // 7b6241: push eax
        R.push(0x9870e8); // 7b6242: push 0x9870e8
        R.push(0xae24d0); // 7b6247: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7b624c: call 0x944c9f
        R.push((R.edi >>> 0)); // 7b6251: push edi
        R.push(0xae24d0); // 7b6252: push 0xae24d0
        R.push(0x9870e0); // 7b6257: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7b625c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7b6261: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 7b6264: mov dword ptr [0xb67a34], edi
        pc = 0x7b626a; continue;
      case 0x7b626a:
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 7b626a: lea ecx, [esp + 0x24]
        R.m.w8(((R.esp + 0x318) | 0) >>> 0, 0x6); // 7b626e: mov byte ptr [esp + 0x318], 6
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 7b6276: call 0x68d040
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7b627b: xor eax, eax
        pc = 0x7b627d; continue;
      case 0x7b627d:
        R.ecx = (R.m.u32(((R.esp + 0x310) | 0) >>> 0)) | 0; // 7b627d: mov ecx, dword ptr [esp + 0x310]
        R.edi = (R.pop()) | 0; // 7b6284: pop edi
        R.esi = (R.pop()) | 0; // 7b6285: pop esi
        R.ebp = (R.pop()) | 0; // 7b6286: pop ebp
        R.ebx = (R.pop()) | 0; // 7b6287: pop ebx
        /* fs */ // 7b6288: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x30c, 32)) | 0; // 7b628f: add esp, 0x30c
        return R.ret(3); // 7b6295: ret 0xc
      default: throw new Error(`f_7b5be0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
