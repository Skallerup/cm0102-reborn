// 0x4c7040 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 4c0aa0=16, 4c0c10=1, 4db5c0=1tc, 54c5b0=2tc, 5e8290=5, 66f4e0=0, 944c9f=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4c7040(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4c7040;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4c7040:
        R.eax = (0) | 0; // 4c7040: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 4c7046: push -1
        R.push(0x956c40); // 4c7048: push 0x956c40
        R.push((R.eax >>> 0)); // 4c704d: push eax
        /* fs */ // 4c704e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x494, 32)) | 0; // 4c7055: sub esp, 0x494
        R.push((R.ebx >>> 0)); // 4c705b: push ebx
        R.push((R.ebp >>> 0)); // 4c705c: push ebp
        R.ebp = (0x5858e8) | 0; // 4c705d: mov ebp, dword ptr [0x967100]
        R.push((R.esi >>> 0)); // 4c7063: push esi
        R.push((R.edi >>> 0)); // 4c7064: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 4c7065: mov esi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 4c7067: xor ebx, ebx
        pc = 0x4c7069; continue;
      case 0x4c7069:
        R.eax = (((R.esp + 0x34) | 0)) | 0; // 4c7069: lea eax, [esp + 0x34]
        R.push((R.eax >>> 0)); // 4c706d: push eax
        R.push(0xc8); // 4c706e: push 0xc8
        R.api('kernel32.dll!GetLogicalDriveStringsA'); // 4c7073: call dword ptr [0x9670f8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c7079: test eax, eax
        if (R.zf) { pc = 0x4c7106; continue; } // 4c707b: je 0x4c7106
        pc = 0x4c7081; continue;
      case 0x4c7081:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c7081: mov al, byte ptr [esp + 0x34]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 4c7085: mov byte ptr [esp + 0x13], bl
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 4c7089: cmp al, bl
        if (R.zf) { pc = 0x4c7106; continue; } // 4c708b: je 0x4c7106
        pc = 0x4c708d; continue;
      case 0x4c708d:
        R.edi = (((R.esp + 0x34) | 0)) | 0; // 4c708d: lea edi, [esp + 0x34]
        pc = 0x4c7091; continue;
      case 0x4c7091:
        R.push((R.edi >>> 0)); // 4c7091: push edi
        R.callInd((R.ebp >>> 0)); // 4c7092: call ebp
        R.sub((R.eax >>> 0), 0x5, 32); // 4c7094: cmp eax, 5
        if (!R.zf) { pc = 0x4c70ed; continue; } // 4c7097: jne 0x4c70ed
        pc = 0x4c7099; continue;
      case 0x4c7099:
        R.push(0x65); // 4c7099: push 0x65
        R.push(0x78); // 4c709b: push 0x78
        R.push(0x65); // 4c709d: push 0x65
        R.push(0x2e); // 4c709f: push 0x2e
        R.push(0x32); // 4c70a1: push 0x32
        R.push(0x30); // 4c70a3: push 0x30
        R.push(0x31); // 4c70a5: push 0x31
        R.push(0x30); // 4c70a7: push 0x30
        R.push(0x6d); // 4c70a9: push 0x6d
        R.push(0x63); // 4c70ab: push 0x63
        R.push((R.edi >>> 0)); // 4c70ad: push edi
        R.ecx = (((R.esp + 0x2b8) | 0)) | 0; // 4c70ae: lea ecx, [esp + 0x2b8]
        R.push(0x987e00); // 4c70b5: push 0x987e00
        R.push((R.ecx >>> 0)); // 4c70ba: push ecx
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4c70bb: call 0x944c9f
        R.edx = (((R.esp + 0x3c4) | 0)) | 0; // 4c70c0: lea edx, [esp + 0x3c4]
        R.push((R.ebx >>> 0)); // 4c70c7: push ebx
        R.eax = (((R.esp + 0x2c4) | 0)) | 0; // 4c70c8: lea eax, [esp + 0x2c4]
        R.push((R.edx >>> 0)); // 4c70cf: push edx
        R.push((R.eax >>> 0)); // 4c70d0: push eax
        R.call(0x4c0aa0, { n: 16, thisEcx: false, calleeClean: false }); // 4c70d1: call 0x4c0aa0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 4c70d6: add esp, 0x40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c70d9: test eax, eax
        if (R.zf) { pc = 0x4c714c; continue; } // 4c70db: je 0x4c714c
        pc = 0x4c70dd; continue;
      case 0x4c70dd:
        R.ecx = (((R.esp + 0x390) | 0)) | 0; // 4c70dd: lea ecx, [esp + 0x390]
        R.push((R.ecx >>> 0)); // 4c70e4: push ecx
        R.call(0x4c0c10, { n: 1, thisEcx: false, calleeClean: false }); // 4c70e5: call 0x4c0c10
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4c70ea: add esp, 4
        pc = 0x4c70ed; continue;
      case 0x4c70ed:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c70ed: mov al, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 4c70f1: add al, 4
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4c70f3: movsx edx, al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4c70f6: mov byte ptr [esp + 0x13], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.edx + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c70fa: mov al, byte ptr [esp + edx + 0x34]
        R.edi = (((R.esp + R.edx + 0x34) | 0)) | 0; // 4c70fe: lea edi, [esp + edx + 0x34]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 4c7102: cmp al, bl
        if (!R.zf) { pc = 0x4c7091; continue; } // 4c7104: jne 0x4c7091
        pc = 0x4c7106; continue;
      case 0x4c7106:
        R.eax = (((R.esp + 0x1c4) | 0)) | 0; // 4c7106: lea eax, [esp + 0x1c4]
        R.push(0x987df4); // 4c710d: push 0x987df4
        R.push((R.eax >>> 0)); // 4c7112: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4c7113: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4c7118: add esp, 8
        R.ecx = (((R.esp + 0xfc) | 0)) | 0; // 4c711b: lea ecx, [esp + 0xfc]
        R.push(0x987dc4); // 4c7122: push 0x987dc4
        R.push((R.ecx >>> 0)); // 4c7127: push ecx
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 4c7128: call 0x66f4e0
        R.edx = (((R.esp + 0x104) | 0)) | 0; // 4c712d: lea edx, [esp + 0x104]
        R.push(0x1); // 4c7134: push 1
        R.eax = (((R.esp + 0x1d0) | 0)) | 0; // 4c7136: lea eax, [esp + 0x1d0]
        R.push((R.edx >>> 0)); // 4c713d: push edx
        R.push((R.eax >>> 0)); // 4c713e: push eax
        R.call(0x5e8290, { n: 5, thisEcx: false, calleeClean: false }); // 4c713f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4c7144: add esp, 0x14
        pc = 0x4c7069; continue; // 4c7147: jmp 0x4c7069
      case 0x4c714c:
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 4c714c: lea ecx, [esp + 0x14]
        R.push(0x7); // 4c7150: push 7
        R.push((R.ecx >>> 0)); // 4c7152: push ecx
        R.ecx = (0xae2c90) | 0; // 4c7153: mov ecx, 0xae2c90
        R.m.w32(((R.esi) | 0) >>> 0, (R.ebx >>> 0)); // 4c7158: mov dword ptr [esi], ebx
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.ebx >>> 0)); // 4c715a: mov dword ptr [esi + 8], ebx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ebx >>> 0)); // 4c715d: mov dword ptr [esi + 4], ebx
        R.m.w32(((R.esi + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 4c7160: mov dword ptr [esi + 0x20], ebx
        R.m.w32(((R.esi + 0x24) | 0) >>> 0, (R.ebx >>> 0)); // 4c7163: mov dword ptr [esi + 0x24], ebx
        R.m.w32(((R.esi + 0x28) | 0) >>> 0, (R.ebx >>> 0)); // 4c7166: mov dword ptr [esi + 0x28], ebx
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, (R.ebx >>> 0)); // 4c7169: mov dword ptr [esi + 0x2c], ebx
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, (R.ebx >>> 0)); // 4c716c: mov dword ptr [esi + 0x30], ebx
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.ebx >>> 0)); // 4c716f: mov dword ptr [esi + 0xc], ebx
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 4c7172: mov dword ptr [esi + 0x14], ebx
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 4c7175: mov dword ptr [esi + 0x10], ebx
        R.m.w32(((R.esi + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 4c7178: mov dword ptr [esi + 0x18], ebx
        R.m.w32(((R.esi + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 4c717b: mov dword ptr [esi + 0x1c], ebx
        R.m.w32(((R.esi + 0x34) | 0) >>> 0, (R.ebx >>> 0)); // 4c717e: mov dword ptr [esi + 0x34], ebx
        R.m.w32(((R.esi + 0x38) | 0) >>> 0, (R.ebx >>> 0)); // 4c7181: mov dword ptr [esi + 0x38], ebx
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4c7184: call 0x54c5b0
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 4c7189: lea edx, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 4c718d: push eax
        R.push((R.edx >>> 0)); // 4c718e: push edx
        R.ecx = (0xae1048) | 0; // 4c718f: mov ecx, 0xae1048
        R.m.w32(((R.esp + 0x4b4) | 0) >>> 0, (R.ebx >>> 0)); // 4c7194: mov dword ptr [esp + 0x4b4], ebx
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4c719b: call 0x417c10
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 4c71a0: lea eax, [esp + 0x1c]
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 4c71a4: or edi, 0xffffffff
        R.push(0x1e); // 4c71a7: push 0x1e
        R.push((R.eax >>> 0)); // 4c71a9: push eax
        R.ecx = (0xae2c90) | 0; // 4c71aa: mov ecx, 0xae2c90
        R.m.w32(((R.esp + 0x4b4) | 0) >>> 0, (R.edi >>> 0)); // 4c71af: mov dword ptr [esp + 0x4b4], edi
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4c71b6: call 0x54c5b0
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 4c71bb: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 4c71bf: push eax
        R.push((R.ecx >>> 0)); // 4c71c0: push ecx
        R.ecx = (0xae1030) | 0; // 4c71c1: mov ecx, 0xae1030
        R.m.w32(((R.esp + 0x4b4) | 0) >>> 0, 0x1); // 4c71c6: mov dword ptr [esp + 0x4b4], 1
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4c71d1: call 0x417c10
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 4c71d6: lea edx, [esp + 0x1c]
        R.push(0x3c); // 4c71da: push 0x3c
        R.push((R.edx >>> 0)); // 4c71dc: push edx
        R.ecx = (0xae2c90) | 0; // 4c71dd: mov ecx, 0xae2c90
        R.m.w32(((R.esp + 0x4b4) | 0) >>> 0, (R.edi >>> 0)); // 4c71e2: mov dword ptr [esp + 0x4b4], edi
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4c71e9: call 0x54c5b0
        R.push((R.eax >>> 0)); // 4c71ee: push eax
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 4c71ef: lea eax, [esp + 0x18]
        R.push((R.eax >>> 0)); // 4c71f3: push eax
        R.ecx = (0xae1058) | 0; // 4c71f4: mov ecx, 0xae1058
        R.m.w32(((R.esp + 0x4b4) | 0) >>> 0, 0x2); // 4c71f9: mov dword ptr [esp + 0x4b4], 2
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4c7204: call 0x417c10
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 4c7209: lea ecx, [esp + 0x1c]
        R.push(0x5b); // 4c720d: push 0x5b
        R.push((R.ecx >>> 0)); // 4c720f: push ecx
        R.ecx = (0xae2c90) | 0; // 4c7210: mov ecx, 0xae2c90
        R.m.w32(((R.esp + 0x4b4) | 0) >>> 0, (R.edi >>> 0)); // 4c7215: mov dword ptr [esp + 0x4b4], edi
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4c721c: call 0x54c5b0
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 4c7221: lea edx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 4c7225: push eax
        R.push((R.edx >>> 0)); // 4c7226: push edx
        R.ecx = (0xae1010) | 0; // 4c7227: mov ecx, 0xae1010
        R.m.w32(((R.esp + 0x4b4) | 0) >>> 0, 0x3); // 4c722c: mov dword ptr [esp + 0x4b4], 3
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4c7237: call 0x417c10
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 4c723c: lea eax, [esp + 0x1c]
        R.push(0x79); // 4c7240: push 0x79
        R.push((R.eax >>> 0)); // 4c7242: push eax
        R.ecx = (0xae2c90) | 0; // 4c7243: mov ecx, 0xae2c90
        R.m.w32(((R.esp + 0x4b4) | 0) >>> 0, (R.edi >>> 0)); // 4c7248: mov dword ptr [esp + 0x4b4], edi
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4c724f: call 0x54c5b0
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 4c7254: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 4c7258: push eax
        R.push((R.ecx >>> 0)); // 4c7259: push ecx
        R.ecx = (0xae1060) | 0; // 4c725a: mov ecx, 0xae1060
        R.m.w32(((R.esp + 0x4b4) | 0) >>> 0, 0x4); // 4c725f: mov dword ptr [esp + 0x4b4], 4
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4c726a: call 0x417c10
        R.m.w32(((R.esp + 0x4ac) | 0) >>> 0, (R.edi >>> 0)); // 4c726f: mov dword ptr [esp + 0x4ac], edi
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 4c7276: lea edx, [esp + 0x1c]
        R.push(0x98); // 4c727a: push 0x98
        R.push((R.edx >>> 0)); // 4c727f: push edx
        R.ecx = (0xae2c90) | 0; // 4c7280: mov ecx, 0xae2c90
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4c7285: call 0x54c5b0
        R.push((R.eax >>> 0)); // 4c728a: push eax
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 4c728b: lea eax, [esp + 0x18]
        R.push((R.eax >>> 0)); // 4c728f: push eax
        R.ecx = (0xae1040) | 0; // 4c7290: mov ecx, 0xae1040
        R.m.w32(((R.esp + 0x4b4) | 0) >>> 0, 0x5); // 4c7295: mov dword ptr [esp + 0x4b4], 5
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4c72a0: call 0x417c10
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 4c72a5: lea ecx, [esp + 0x1c]
        R.push(0xb6); // 4c72a9: push 0xb6
        R.push((R.ecx >>> 0)); // 4c72ae: push ecx
        R.ecx = (0xae2c90) | 0; // 4c72af: mov ecx, 0xae2c90
        R.m.w32(((R.esp + 0x4b4) | 0) >>> 0, (R.edi >>> 0)); // 4c72b4: mov dword ptr [esp + 0x4b4], edi
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4c72bb: call 0x54c5b0
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 4c72c0: lea edx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 4c72c4: push eax
        R.push((R.edx >>> 0)); // 4c72c5: push edx
        R.ecx = (0xae1090) | 0; // 4c72c6: mov ecx, 0xae1090
        R.m.w32(((R.esp + 0x4b4) | 0) >>> 0, 0x6); // 4c72cb: mov dword ptr [esp + 0x4b4], 6
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4c72d6: call 0x417c10
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 4c72db: lea eax, [esp + 0x1c]
        R.push(0x16d); // 4c72df: push 0x16d
        R.push((R.eax >>> 0)); // 4c72e4: push eax
        R.ecx = (0xae2c90) | 0; // 4c72e5: mov ecx, 0xae2c90
        R.m.w32(((R.esp + 0x4b4) | 0) >>> 0, (R.edi >>> 0)); // 4c72ea: mov dword ptr [esp + 0x4b4], edi
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4c72f1: call 0x54c5b0
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 4c72f6: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 4c72fa: push eax
        R.push((R.ecx >>> 0)); // 4c72fb: push ecx
        R.ecx = (0xae1068) | 0; // 4c72fc: mov ecx, 0xae1068
        R.m.w32(((R.esp + 0x4b4) | 0) >>> 0, 0x7); // 4c7301: mov dword ptr [esp + 0x4b4], 7
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4c730c: call 0x417c10
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 4c7311: lea edx, [esp + 0x1c]
        R.push(0x226); // 4c7315: push 0x226
        R.push((R.edx >>> 0)); // 4c731a: push edx
        R.ecx = (0xae2c90) | 0; // 4c731b: mov ecx, 0xae2c90
        R.m.w32(((R.esp + 0x4b4) | 0) >>> 0, (R.edi >>> 0)); // 4c7320: mov dword ptr [esp + 0x4b4], edi
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4c7327: call 0x54c5b0
        R.push((R.eax >>> 0)); // 4c732c: push eax
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 4c732d: lea eax, [esp + 0x18]
        R.push((R.eax >>> 0)); // 4c7331: push eax
        R.ecx = (0xae1008) | 0; // 4c7332: mov ecx, 0xae1008
        R.m.w32(((R.esp + 0x4b4) | 0) >>> 0, 0x8); // 4c7337: mov dword ptr [esp + 0x4b4], 8
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4c7342: call 0x417c10
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 4c7347: lea ecx, [esp + 0x1c]
        R.push(0x447); // 4c734b: push 0x447
        R.push((R.ecx >>> 0)); // 4c7350: push ecx
        R.ecx = (0xae2c90) | 0; // 4c7351: mov ecx, 0xae2c90
        R.m.w32(((R.esp + 0x4b4) | 0) >>> 0, (R.edi >>> 0)); // 4c7356: mov dword ptr [esp + 0x4b4], edi
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4c735d: call 0x54c5b0
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 4c7362: lea edx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 4c7366: push eax
        R.push((R.edx >>> 0)); // 4c7367: push edx
        R.ecx = (0xae1020) | 0; // 4c7368: mov ecx, 0xae1020
        R.m.w32(((R.esp + 0x4b4) | 0) >>> 0, 0x9); // 4c736d: mov dword ptr [esp + 0x4b4], 9
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4c7378: call 0x417c10
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 4c737d: lea eax, [esp + 0x1c]
        R.push(0x7); // 4c7381: push 7
        R.push((R.eax >>> 0)); // 4c7383: push eax
        R.ecx = (0xae2c90) | 0; // 4c7384: mov ecx, 0xae2c90
        R.m.w32(((R.esp + 0x4b4) | 0) >>> 0, (R.edi >>> 0)); // 4c7389: mov dword ptr [esp + 0x4b4], edi
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4c7390: call 0x54c5b0
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 4c7395: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 4c7399: push eax
        R.push((R.ecx >>> 0)); // 4c739a: push ecx
        R.ecx = (0xae1070) | 0; // 4c739b: mov ecx, 0xae1070
        R.m.w32(((R.esp + 0x4b4) | 0) >>> 0, 0xa); // 4c73a0: mov dword ptr [esp + 0x4b4], 0xa
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4c73ab: call 0x417c10
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 4c73b0: lea edx, [esp + 0x1c]
        R.push(0x1e); // 4c73b4: push 0x1e
        R.m.w32(((R.esp + 0x4b0) | 0) >>> 0, (R.edi >>> 0)); // 4c73b6: mov dword ptr [esp + 0x4b0], edi
        R.push((R.edx >>> 0)); // 4c73bd: push edx
        R.ecx = (0xae2c90) | 0; // 4c73be: mov ecx, 0xae2c90
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4c73c3: call 0x54c5b0
        R.push((R.eax >>> 0)); // 4c73c8: push eax
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 4c73c9: lea eax, [esp + 0x18]
        R.push((R.eax >>> 0)); // 4c73cd: push eax
        R.ecx = (0xae1018) | 0; // 4c73ce: mov ecx, 0xae1018
        R.m.w32(((R.esp + 0x4b4) | 0) >>> 0, 0xb); // 4c73d3: mov dword ptr [esp + 0x4b4], 0xb
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4c73de: call 0x417c10
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 4c73e3: lea ecx, [esp + 0x1c]
        R.push(0x2a); // 4c73e7: push 0x2a
        R.push((R.ecx >>> 0)); // 4c73e9: push ecx
        R.ecx = (0xae2c90) | 0; // 4c73ea: mov ecx, 0xae2c90
        R.m.w32(((R.esp + 0x4b4) | 0) >>> 0, (R.edi >>> 0)); // 4c73ef: mov dword ptr [esp + 0x4b4], edi
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4c73f6: call 0x54c5b0
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 4c73fb: lea edx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 4c73ff: push eax
        R.push((R.edx >>> 0)); // 4c7400: push edx
        R.ecx = (0xae1038) | 0; // 4c7401: mov ecx, 0xae1038
        R.m.w32(((R.esp + 0x4b4) | 0) >>> 0, 0xc); // 4c7406: mov dword ptr [esp + 0x4b4], 0xc
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4c7411: call 0x417c10
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 4c7416: lea eax, [esp + 0x1c]
        R.push(0x3c); // 4c741a: push 0x3c
        R.push((R.eax >>> 0)); // 4c741c: push eax
        R.ecx = (0xae2c90) | 0; // 4c741d: mov ecx, 0xae2c90
        R.m.w32(((R.esp + 0x4b4) | 0) >>> 0, (R.edi >>> 0)); // 4c7422: mov dword ptr [esp + 0x4b4], edi
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4c7429: call 0x54c5b0
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 4c742e: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 4c7432: push eax
        R.push((R.ecx >>> 0)); // 4c7433: push ecx
        R.ecx = (0xae1028) | 0; // 4c7434: mov ecx, 0xae1028
        R.m.w32(((R.esp + 0x4b4) | 0) >>> 0, 0xd); // 4c7439: mov dword ptr [esp + 0x4b4], 0xd
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4c7444: call 0x417c10
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 4c7449: lea edx, [esp + 0x1c]
        R.push(0x46); // 4c744d: push 0x46
        R.push((R.edx >>> 0)); // 4c744f: push edx
        R.ecx = (0xae2c90) | 0; // 4c7450: mov ecx, 0xae2c90
        R.m.w32(((R.esp + 0x4b4) | 0) >>> 0, (R.edi >>> 0)); // 4c7455: mov dword ptr [esp + 0x4b4], edi
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4c745c: call 0x54c5b0
        R.push((R.eax >>> 0)); // 4c7461: push eax
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 4c7462: lea eax, [esp + 0x18]
        R.push((R.eax >>> 0)); // 4c7466: push eax
        R.ecx = (0xae1078) | 0; // 4c7467: mov ecx, 0xae1078
        R.m.w32(((R.esp + 0x4b4) | 0) >>> 0, 0xe); // 4c746c: mov dword ptr [esp + 0x4b4], 0xe
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4c7477: call 0x417c10
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 4c747c: lea ecx, [esp + 0x2c]
        R.push(0x5b); // 4c7480: push 0x5b
        R.push((R.ecx >>> 0)); // 4c7482: push ecx
        R.ecx = (0xae2c90) | 0; // 4c7483: mov ecx, 0xae2c90
        R.m.w32(((R.esp + 0x4b4) | 0) >>> 0, (R.edi >>> 0)); // 4c7488: mov dword ptr [esp + 0x4b4], edi
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4c748f: call 0x54c5b0
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 4c7494: lea edx, [esp + 0x24]
        R.push((R.eax >>> 0)); // 4c7498: push eax
        R.push((R.edx >>> 0)); // 4c7499: push edx
        R.ecx = (0xae1088) | 0; // 4c749a: mov ecx, 0xae1088
        R.m.w32(((R.esp + 0x4b4) | 0) >>> 0, 0xf); // 4c749f: mov dword ptr [esp + 0x4b4], 0xf
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4c74aa: call 0x417c10
        R.eax = (R.m.u32(((R.esp + 0x4b4) | 0) >>> 0)) | 0; // 4c74af: mov eax, dword ptr [esp + 0x4b4]
        R.m.w32(((R.esp + 0x4ac) | 0) >>> 0, (R.edi >>> 0)); // 4c74b6: mov dword ptr [esp + 0x4ac], edi
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 4c74bd: cmp eax, ebx
        if (R.zf) { pc = 0x4c74c9; continue; } // 4c74bf: je 0x4c74c9
        pc = 0x4c74c1; continue;
      case 0x4c74c1:
        R.push((R.eax >>> 0)); // 4c74c1: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 4c74c2: mov ecx, esi
        R.call(0x4db5c0, { n: 1, thisEcx: true, calleeClean: true }); // 4c74c4: call 0x4db5c0
        pc = 0x4c74c9; continue;
      case 0x4c74c9:
        R.ecx = (R.m.u32(((R.esp + 0x4a4) | 0) >>> 0)) | 0; // 4c74c9: mov ecx, dword ptr [esp + 0x4a4]
        R.eax = ((R.esi >>> 0)) | 0; // 4c74d0: mov eax, esi
        R.edi = (R.pop()) | 0; // 4c74d2: pop edi
        R.esi = (R.pop()) | 0; // 4c74d3: pop esi
        R.ebp = (R.pop()) | 0; // 4c74d4: pop ebp
        R.ebx = (R.pop()) | 0; // 4c74d5: pop ebx
        /* fs */ // 4c74d6: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x4a0, 32)) | 0; // 4c74dd: add esp, 0x4a0
        return R.ret(1); // 4c74e3: ret 4
      default: throw new Error(`f_4c7040: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
