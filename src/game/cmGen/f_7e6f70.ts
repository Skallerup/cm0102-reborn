// 0x7e6f70 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b900=1, 540a50=3, 54a110=0t, 5fd480=1c, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 7875e0=1c, 7e4750=0, 7e4de0=6
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7e6f70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7e6f70;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7e6f70:
        R.push(0xffffffff); // 7e6f70: push -1
        R.push(0x960821); // 7e6f72: push 0x960821
        R.eax = (0) | 0; // 7e6f77: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 7e6f7d: push eax
        /* fs */ // 7e6f7e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x108, 32)) | 0; // 7e6f85: sub esp, 0x108
        R.push((R.ebx >>> 0)); // 7e6f8b: push ebx
        R.push((R.esi >>> 0)); // 7e6f8c: push esi
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 7e6f8d: lea ecx, [esp + 0x10]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 7e6f91: call 0x54a110
        R.esi = (R.m.u32(((R.esp + 0x120) | 0) >>> 0)) | 0; // 7e6f96: mov esi, dword ptr [esp + 0x120]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 7e6f9d: xor ebx, ebx
        R.m.w32(((R.esp + 0x118) | 0) >>> 0, (R.ebx >>> 0)); // 7e6f9f: mov dword ptr [esp + 0x118], ebx
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 7e6fa6: mov eax, dword ptr [esi + 0x1c]
        R.push((R.eax >>> 0)); // 7e6fa9: push eax
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 7e6faa: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7e6faf: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e6fb2: test eax, eax
        if (R.zf) { pc = 0x7e6fc0; continue; } // 7e6fb4: je 0x7e6fc0
        pc = 0x7e6fb6; continue;
      case 0x7e6fb6:
        R.eax = (0x1) | 0; // 7e6fb6: mov eax, 1
        pc = 0x7e725a; continue; // 7e6fbb: jmp 0x7e725a
      case 0x7e6fc0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e6fc0: mov al, byte ptr [esi + 0x40]
        R.push((R.edi >>> 0)); // 7e6fc3: push edi
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 7e6fc4: cmp al, bl
        if (R.zf) { pc = 0x7e6fed; continue; } // 7e6fc6: je 0x7e6fed
        pc = 0x7e6fc8; continue;
      case 0x7e6fc8:
        R.edx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 7e6fc8: mov edx, dword ptr [esi + 0x1c]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 7e6fcb: lea ecx, [esp + 0x10]
        R.push(0x1); // 7e6fcf: push 1
        R.push((R.ecx >>> 0)); // 7e6fd1: push ecx
        R.push((R.edx >>> 0)); // 7e6fd2: push edx
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 7e6fd3: call 0x540a50
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7e6fd8: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e6fdb: test eax, eax
        if (R.zf) { pc = 0x7e710f; continue; } // 7e6fdd: je 0x7e710f
        pc = 0x7e6fe3; continue;
      case 0x7e6fe3:
        R.sub(R.m.u32(((R.esp + 0x10) | 0) >>> 0), (R.ebx >>> 0), 32); // 7e6fe3: cmp dword ptr [esp + 0x10], ebx
        if (!R.zf) { pc = 0x7e710f; continue; } // 7e6fe7: jne 0x7e710f
        pc = 0x7e6fed; continue;
      case 0x7e6fed:
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 7e6fed: mov eax, dword ptr [esi + 0x1c]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 7e6ff0: mov ecx, dword ptr [0xb7431c]
        R.push((R.eax >>> 0)); // 7e6ff6: push eax
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 7e6ff7: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e6ffc: test eax, eax
        if (!R.zf) { pc = 0x7e7035; continue; } // 7e6ffe: jne 0x7e7035
        pc = 0x7e7000; continue;
      case 0x7e7000:
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 7e7000: mov ecx, dword ptr [esi + 0x1c]
        R.push(0x1); // 7e7003: push 1
        R.push((R.ebx >>> 0)); // 7e7005: push ebx
        R.push((R.ecx >>> 0)); // 7e7006: push ecx
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 7e7007: call 0x540a50
        R.edi = ((R.eax >>> 0)) | 0; // 7e700c: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7e700e: add esp, 0xc
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 7e7011: cmp edi, ebx
        if (R.zf) { pc = 0x7e710f; continue; } // 7e7013: je 0x7e710f
        pc = 0x7e7019; continue;
      case 0x7e7019:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 7e7019: mov ecx, dword ptr [0xb7431c]
        R.push((R.edi >>> 0)); // 7e701f: push edi
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 7e7020: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e7025: test eax, eax
        if (R.zf) { pc = 0x7e710f; continue; } // 7e7027: je 0x7e710f
        pc = 0x7e702d; continue;
      case 0x7e702d:
        R.edi = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 7e702d: mov edi, dword ptr [edi + 0xcf]
        pc = 0x7e703e; continue; // 7e7033: jmp 0x7e703e
      case 0x7e7035:
        R.edx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 7e7035: mov edx, dword ptr [esi + 0x1c]
        R.edi = (R.m.u32(((R.edx + 0xcf) | 0) >>> 0)) | 0; // 7e7038: mov edi, dword ptr [edx + 0xcf]
        pc = 0x7e703e; continue;
      case 0x7e703e:
        R.sub(R.m.u8(((R.esi + 0x40) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 7e703e: cmp byte ptr [esi + 0x40], bl
        if (R.zf) { pc = 0x7e7057; continue; } // 7e7041: je 0x7e7057
        pc = 0x7e7043; continue;
      case 0x7e7043:
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 7e7043: mov ecx, dword ptr [0xb63c98]
        R.push((R.edi >>> 0)); // 7e7049: push edi
        R.call(0x5fd480, { n: 1, thisEcx: false, calleeClean: true }); // 7e704a: call 0x5fd480
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e704f: test eax, eax
        if (!R.zf) { pc = 0x7e710f; continue; } // 7e7051: jne 0x7e710f
        pc = 0x7e7057; continue;
      case 0x7e7057:
        R.push((R.ebx >>> 0)); // 7e7057: push ebx
        R.push(0x25); // 7e7058: push 0x25
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 7e705a: lea ecx, [esp + 0x3c]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 7e705e: call 0x77bbe0
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 7e7063: mov ecx, dword ptr [esi + 0x1c]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 7e7066: lea eax, [esp + 0x14]
        R.push((R.eax >>> 0)); // 7e706a: push eax
        R.push((R.ecx >>> 0)); // 7e706b: push ecx
        R.push((R.esi >>> 0)); // 7e706c: push esi
        R.m.w8(((R.esp + 0x128) | 0) >>> 0, 0x1); // 7e706d: mov byte ptr [esp + 0x128], 1
        R.call(0x7e4750, { n: 0, thisEcx: false, calleeClean: false }); // 7e7075: call 0x7e4750
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 7e707a: lea edx, [esp + 0x18]
        R.eax = (((R.esp + 0x40) | 0)) | 0; // 7e707e: lea eax, [esp + 0x40]
        R.push((R.edx >>> 0)); // 7e7082: push edx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 7e7083: lea ecx, [esp + 0x24]
        R.push((R.eax >>> 0)); // 7e7087: push eax
        R.push((R.ecx >>> 0)); // 7e7088: push ecx
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7e7089: mov byte ptr [esp + 0x24], bl
        R.call(0x7e4de0, { n: 6, thisEcx: false, calleeClean: false }); // 7e708d: call 0x7e4de0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e7092: mov al, byte ptr [esp + 0x24]
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 7e7096: add esp, 0x18
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7e7099: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7e709b: inc al
        R.m.w8(((R.esp + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7e709d: mov byte ptr [esp + 0xc], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e70a1: mov al, byte ptr [esi + 0x40]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7e70a4: xor edx, edx
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 7e70a6: cmp al, bl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7e70a8: sete dl
        R.push((R.edx >>> 0)); // 7e70ab: push edx
        R.push((R.ecx >>> 0)); // 7e70ac: push ecx
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 7e70ad: lea ecx, [esp + 0x3c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7e70b1: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e70b6: mov al, byte ptr [esp + 0xc]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e70ba: mov dl, byte ptr [esi + 0x41]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7e70bd: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7e70bf: inc al
        R.m.w8(((R.esp + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7e70c1: mov byte ptr [esp + 0xc], al
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7e70c5: xor eax, eax
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 7e70c7: cmp dl, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7e70c9: sete al
        R.push((R.eax >>> 0)); // 7e70cc: push eax
        R.push((R.ecx >>> 0)); // 7e70cd: push ecx
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 7e70ce: lea ecx, [esp + 0x3c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7e70d2: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 7e70d7: mov eax, dword ptr [esi + 0x18]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7e70da: cmp eax, ebx
        if (R.zf) { pc = 0x7e70e2; continue; } // 7e70dc: je 0x7e70e2
        pc = 0x7e70de; continue;
      case 0x7e70de:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7e70de: mov eax, dword ptr [eax]
        pc = 0x7e70e5; continue; // 7e70e0: jmp 0x7e70e5
      case 0x7e70e2:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 7e70e2: or eax, 0xffffffff
        pc = 0x7e70e5; continue;
      case 0x7e70e5:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 7e70e5: mov ecx, dword ptr [esp + 0xc]
        R.push((R.eax >>> 0)); // 7e70e9: push eax
        R.push((R.ecx >>> 0)); // 7e70ea: push ecx
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 7e70eb: lea ecx, [esp + 0x3c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7e70ef: call 0x785790
        R.edx = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 7e70f4: mov edx, dword ptr [edi + 0x39]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 7e70f7: mov ecx, dword ptr [0xb7431c]
        R.eax = (((R.esp + 0x34) | 0)) | 0; // 7e70fd: lea eax, [esp + 0x34]
        R.push((R.edx >>> 0)); // 7e7101: push edx
        R.push((R.eax >>> 0)); // 7e7102: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 7e7103: call 0x7861e0
        R.m.w8(((R.esp + 0x11c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7e7108: mov byte ptr [esp + 0x11c], bl
        pc = 0x7e710f; continue;
      case 0x7e710f:
        R.sub(R.m.u8(((R.esi + 0x41) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 7e710f: cmp byte ptr [esi + 0x41], bl
        if (R.zf) { pc = 0x7e7139; continue; } // 7e7112: je 0x7e7139
        pc = 0x7e7114; continue;
      case 0x7e7114:
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 7e7114: mov edx, dword ptr [esi + 0x20]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 7e7117: lea ecx, [esp + 0x10]
        R.push(0x1); // 7e711b: push 1
        R.push((R.ecx >>> 0)); // 7e711d: push ecx
        R.push((R.edx >>> 0)); // 7e711e: push edx
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 7e711f: call 0x540a50
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7e7124: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e7127: test eax, eax
        if (R.zf) { pc = 0x7e7254; continue; } // 7e7129: je 0x7e7254
        pc = 0x7e712f; continue;
      case 0x7e712f:
        R.sub(R.m.u32(((R.esp + 0x10) | 0) >>> 0), (R.ebx >>> 0), 32); // 7e712f: cmp dword ptr [esp + 0x10], ebx
        if (!R.zf) { pc = 0x7e7254; continue; } // 7e7133: jne 0x7e7254
        pc = 0x7e7139; continue;
      case 0x7e7139:
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 7e7139: mov eax, dword ptr [esi + 0x20]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 7e713c: mov ecx, dword ptr [0xb7431c]
        R.push((R.eax >>> 0)); // 7e7142: push eax
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 7e7143: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e7148: test eax, eax
        if (!R.zf) { pc = 0x7e7181; continue; } // 7e714a: jne 0x7e7181
        pc = 0x7e714c; continue;
      case 0x7e714c:
        R.ecx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 7e714c: mov ecx, dword ptr [esi + 0x20]
        R.push(0x1); // 7e714f: push 1
        R.push((R.ebx >>> 0)); // 7e7151: push ebx
        R.push((R.ecx >>> 0)); // 7e7152: push ecx
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 7e7153: call 0x540a50
        R.edi = ((R.eax >>> 0)) | 0; // 7e7158: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7e715a: add esp, 0xc
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 7e715d: cmp edi, ebx
        if (R.zf) { pc = 0x7e7254; continue; } // 7e715f: je 0x7e7254
        pc = 0x7e7165; continue;
      case 0x7e7165:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 7e7165: mov ecx, dword ptr [0xb7431c]
        R.push((R.edi >>> 0)); // 7e716b: push edi
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 7e716c: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e7171: test eax, eax
        if (R.zf) { pc = 0x7e7254; continue; } // 7e7173: je 0x7e7254
        pc = 0x7e7179; continue;
      case 0x7e7179:
        R.edi = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 7e7179: mov edi, dword ptr [edi + 0xcf]
        pc = 0x7e718a; continue; // 7e717f: jmp 0x7e718a
      case 0x7e7181:
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 7e7181: mov edx, dword ptr [esi + 0x20]
        R.edi = (R.m.u32(((R.edx + 0xcf) | 0) >>> 0)) | 0; // 7e7184: mov edi, dword ptr [edx + 0xcf]
        pc = 0x7e718a; continue;
      case 0x7e718a:
        R.sub(R.m.u8(((R.esi + 0x41) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 7e718a: cmp byte ptr [esi + 0x41], bl
        if (R.zf) { pc = 0x7e71a3; continue; } // 7e718d: je 0x7e71a3
        pc = 0x7e718f; continue;
      case 0x7e718f:
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 7e718f: mov ecx, dword ptr [0xb63c98]
        R.push((R.edi >>> 0)); // 7e7195: push edi
        R.call(0x5fd480, { n: 1, thisEcx: false, calleeClean: true }); // 7e7196: call 0x5fd480
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e719b: test eax, eax
        if (!R.zf) { pc = 0x7e7254; continue; } // 7e719d: jne 0x7e7254
        pc = 0x7e71a3; continue;
      case 0x7e71a3:
        R.push((R.ebx >>> 0)); // 7e71a3: push ebx
        R.push(0x25); // 7e71a4: push 0x25
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 7e71a6: lea ecx, [esp + 0x3c]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 7e71aa: call 0x77bbe0
        R.ecx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 7e71af: mov ecx, dword ptr [esi + 0x20]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 7e71b2: lea eax, [esp + 0x14]
        R.push((R.eax >>> 0)); // 7e71b6: push eax
        R.push((R.ecx >>> 0)); // 7e71b7: push ecx
        R.push((R.esi >>> 0)); // 7e71b8: push esi
        R.m.w8(((R.esp + 0x128) | 0) >>> 0, 0x2); // 7e71b9: mov byte ptr [esp + 0x128], 2
        R.call(0x7e4750, { n: 0, thisEcx: false, calleeClean: false }); // 7e71c1: call 0x7e4750
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 7e71c6: lea edx, [esp + 0x18]
        R.eax = (((R.esp + 0x40) | 0)) | 0; // 7e71ca: lea eax, [esp + 0x40]
        R.push((R.edx >>> 0)); // 7e71ce: push edx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 7e71cf: lea ecx, [esp + 0x24]
        R.push((R.eax >>> 0)); // 7e71d3: push eax
        R.push((R.ecx >>> 0)); // 7e71d4: push ecx
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7e71d5: mov byte ptr [esp + 0x24], bl
        R.call(0x7e4de0, { n: 6, thisEcx: false, calleeClean: false }); // 7e71d9: call 0x7e4de0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e71de: mov al, byte ptr [esp + 0x24]
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 7e71e2: add esp, 0x18
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7e71e5: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7e71e7: inc al
        R.m.w8(((R.esp + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7e71e9: mov byte ptr [esp + 0xc], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e71ed: mov al, byte ptr [esi + 0x41]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7e71f0: xor edx, edx
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 7e71f2: cmp al, bl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7e71f4: sete dl
        R.push((R.edx >>> 0)); // 7e71f7: push edx
        R.push((R.ecx >>> 0)); // 7e71f8: push ecx
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 7e71f9: lea ecx, [esp + 0x3c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7e71fd: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e7202: mov al, byte ptr [esp + 0xc]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e7206: mov dl, byte ptr [esi + 0x40]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7e7209: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7e720b: inc al
        R.m.w8(((R.esp + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7e720d: mov byte ptr [esp + 0xc], al
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7e7211: xor eax, eax
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 7e7213: cmp dl, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7e7215: sete al
        R.push((R.eax >>> 0)); // 7e7218: push eax
        R.push((R.ecx >>> 0)); // 7e7219: push ecx
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 7e721a: lea ecx, [esp + 0x3c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7e721e: call 0x785790
        R.esi = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 7e7223: mov esi, dword ptr [esi + 0x18]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 7e7226: cmp esi, ebx
        if (R.zf) { pc = 0x7e722e; continue; } // 7e7228: je 0x7e722e
        pc = 0x7e722a; continue;
      case 0x7e722a:
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7e722a: mov esi, dword ptr [esi]
        pc = 0x7e7231; continue; // 7e722c: jmp 0x7e7231
      case 0x7e722e:
        R.esi = (R.logic((R.esi >>> 0) | 0xffffffff, 32)) | 0; // 7e722e: or esi, 0xffffffff
        pc = 0x7e7231; continue;
      case 0x7e7231:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 7e7231: mov ecx, dword ptr [esp + 0xc]
        R.push((R.esi >>> 0)); // 7e7235: push esi
        R.push((R.ecx >>> 0)); // 7e7236: push ecx
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 7e7237: lea ecx, [esp + 0x3c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7e723b: call 0x785790
        R.edx = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 7e7240: mov edx, dword ptr [edi + 0x39]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 7e7243: mov ecx, dword ptr [0xb7431c]
        R.eax = (((R.esp + 0x34) | 0)) | 0; // 7e7249: lea eax, [esp + 0x34]
        R.push((R.edx >>> 0)); // 7e724d: push edx
        R.push((R.eax >>> 0)); // 7e724e: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 7e724f: call 0x7861e0
        pc = 0x7e7254; continue;
      case 0x7e7254:
        R.eax = (0x1) | 0; // 7e7254: mov eax, 1
        R.edi = (R.pop()) | 0; // 7e7259: pop edi
        pc = 0x7e725a; continue;
      case 0x7e725a:
        R.ecx = (R.m.u32(((R.esp + 0x110) | 0) >>> 0)) | 0; // 7e725a: mov ecx, dword ptr [esp + 0x110]
        R.esi = (R.pop()) | 0; // 7e7261: pop esi
        R.ebx = (R.pop()) | 0; // 7e7262: pop ebx
        /* fs */ // 7e7263: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x114, 32)) | 0; // 7e726a: add esp, 0x114
        return R.ret(2); // 7e7270: ret 8
      default: throw new Error(`f_7e6f70: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
