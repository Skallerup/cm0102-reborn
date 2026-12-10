// 0x66fbb0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c94=1, 944c9f=0, 944cf1=1, 944cff=5t, 945a09=1, 945b00=2, 945bfe=8t, 946464=6, 946a22=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_66fbb0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x66fbb0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x66fbb0:
        R.push(0xffffffff); // 66fbb0: push -1
        R.eax = (0) | 0; // 66fbb2: mov eax, dword ptr fs:[0]
        R.push(0x95c8fb); // 66fbb8: push 0x95c8fb
        R.push((R.eax >>> 0)); // 66fbbd: push eax
        R.eax = (0x123c) | 0; // 66fbbe: mov eax, 0x123c
        /* fs */ // 66fbc3: mov dword ptr fs:[0], esp
        R.esp = (R.esp - R.eax) | 0; // 66fbca: call 0x945610
        R.push((R.ebx >>> 0)); // 66fbcf: push ebx
        R.push((R.ebp >>> 0)); // 66fbd0: push ebp
        R.push((R.esi >>> 0)); // 66fbd1: push esi
        R.esi = (R.m.u32(((R.esp + 0x125c) | 0) >>> 0)) | 0; // 66fbd2: mov esi, dword ptr [esp + 0x125c]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 66fbd9: xor ebp, ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 66fbdb: xor eax, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66fbdd: mov dl, byte ptr [esi]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 66fbdf: xor ecx, ecx
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 66fbe1: test dl, dl
        R.push((R.edi >>> 0)); // 66fbe3: push edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 66fbe4: mov dword ptr [esp + 0x10], ebp
        if (R.zf) { pc = 0x66fc3d; continue; } // 66fbe8: je 0x66fc3d
        pc = 0x66fbea; continue;
      case 0x66fbea:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x22) & 0xff) << 0)) | 0; // 66fbea: mov bl, 0x22
        pc = 0x66fbec; continue;
      case 0x66fbec:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66fbec: mov dl, byte ptr [ecx + esi]
        R.sub(((R.edx >>> 0) & 0xff), 0x7b, 8); // 66fbef: cmp dl, 0x7b
        if (R.zf) { pc = 0x66fc34; continue; } // 66fbf2: je 0x66fc34
        pc = 0x66fbf4; continue;
      case 0x66fbf4:
        R.sub(((R.edx >>> 0) & 0xff), 0x7d, 8); // 66fbf4: cmp dl, 0x7d
        if (R.zf) { pc = 0x66fc34; continue; } // 66fbf7: je 0x66fc34
        pc = 0x66fbf9; continue;
      case 0x66fbf9:
        R.sub(((R.edx >>> 0) & 0xff), 0x20, 8); // 66fbf9: cmp dl, 0x20
        if (R.zf) { pc = 0x66fc34; continue; } // 66fbfc: je 0x66fc34
        pc = 0x66fbfe; continue;
      case 0x66fbfe:
        R.sub(((R.edx >>> 0) & 0xff), 0x5c, 8); // 66fbfe: cmp dl, 0x5c
        if (!R.zf) { pc = 0x66fc2c; continue; } // 66fc01: jne 0x66fc2c
        pc = 0x66fc03; continue;
      case 0x66fc03:
        R.sub(R.m.u8(((R.ecx + R.esi + 0x1) | 0) >>> 0), 0x6e, 8); // 66fc03: cmp byte ptr [ecx + esi + 1], 0x6e
        if (!R.zf) { pc = 0x66fc16; continue; } // 66fc08: jne 0x66fc16
        pc = 0x66fc0a; continue;
      case 0x66fc0a:
        R.m.w8(((R.esp + R.eax + 0x24c) | 0) >>> 0, 0xa); // 66fc0a: mov byte ptr [esp + eax + 0x24c], 0xa
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 66fc12: inc eax
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 66fc13: inc ecx
        pc = 0x66fc34; continue; // 66fc14: jmp 0x66fc34
      case 0x66fc16:
        R.sub(((R.edx >>> 0) & 0xff), 0x5c, 8); // 66fc16: cmp dl, 0x5c
        if (!R.zf) { pc = 0x66fc2c; continue; } // 66fc19: jne 0x66fc2c
        pc = 0x66fc1b; continue;
      case 0x66fc1b:
        R.sub(R.m.u8(((R.ecx + R.esi + 0x1) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 66fc1b: cmp byte ptr [ecx + esi + 1], bl
        if (!R.zf) { pc = 0x66fc2c; continue; } // 66fc1f: jne 0x66fc2c
        pc = 0x66fc21; continue;
      case 0x66fc21:
        R.m.w8(((R.esp + R.eax + 0x24c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 66fc21: mov byte ptr [esp + eax + 0x24c], bl
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 66fc28: inc eax
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 66fc29: inc ecx
        pc = 0x66fc34; continue; // 66fc2a: jmp 0x66fc34
      case 0x66fc2c:
        R.m.w8(((R.esp + R.eax + 0x24c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 66fc2c: mov byte ptr [esp + eax + 0x24c], dl
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 66fc33: inc eax
        pc = 0x66fc34; continue;
      case 0x66fc34:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.esi + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66fc34: mov dl, byte ptr [ecx + esi + 1]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 66fc38: inc ecx
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 66fc39: test dl, dl
        if (!R.zf) { pc = 0x66fbec; continue; } // 66fc3b: jne 0x66fbec
        pc = 0x66fc3d; continue;
      case 0x66fc3d:
        R.m.w8(((R.esp + R.eax + 0x24c) | 0) >>> 0, 0x0); // 66fc3d: mov byte ptr [esp + eax + 0x24c], 0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + R.eax + 0x24b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66fc45: mov cl, byte ptr [esp + eax + 0x24b]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 66fc4c: dec eax
        R.sub(((R.ecx >>> 0) & 0xff), 0x20, 8); // 66fc4d: cmp cl, 0x20
        if (!R.zf) { pc = 0x66fc6b; continue; } // 66fc50: jne 0x66fc6b
        pc = 0x66fc52; continue;
      case 0x66fc52:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 66fc52: cmp eax, ebp
        if (R.cL) { pc = 0x66fc6b; continue; } // 66fc54: jl 0x66fc6b
        pc = 0x66fc56; continue;
      case 0x66fc56:
        R.m.w8(((R.esp + R.eax + 0x24c) | 0) >>> 0, 0x0); // 66fc56: mov byte ptr [esp + eax + 0x24c], 0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + R.eax + 0x24b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66fc5e: mov cl, byte ptr [esp + eax + 0x24b]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 66fc65: dec eax
        R.sub(((R.ecx >>> 0) & 0xff), 0x20, 8); // 66fc66: cmp cl, 0x20
        if (R.zf) { pc = 0x66fc52; continue; } // 66fc69: je 0x66fc52
        pc = 0x66fc6b; continue;
      case 0x66fc6b:
        R.sub(R.m.u32(((0xb647b0) | 0) >>> 0), 0x1, 32); // 66fc6b: cmp dword ptr [0xb647b0], 1
        if (!R.zf) { pc = 0x66fe62; continue; } // 66fc72: jne 0x66fe62
        pc = 0x66fc78; continue;
      case 0x66fc78:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 66fc78: mov dword ptr [esp + 0x18], ebp
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 66fc7c: mov dword ptr [esp + 0x1c], ebp
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebp >>> 0)); // 66fc80: mov dword ptr [esp + 0x20], ebp
        R.edi = (((R.esp + 0x24c) | 0)) | 0; // 66fc84: lea edi, [esp + 0x24c]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 66fc8b: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 66fc8e: xor eax, eax
        R.m.w32(((R.esp + 0x1254) | 0) >>> 0, (R.ebp >>> 0)); // 66fc90: mov dword ptr [esp + 0x1254], ebp
        R.str('repne scasb'); // 66fc97: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 66fc99: not ecx
        R.push((R.ecx >>> 0)); // 66fc9b: push ecx
        R.call(0x944cf1, { n: 0, thisEcx: false, calleeClean: false }); // 66fc9c: call 0x944cf1
        R.edx = ((R.eax >>> 0)) | 0; // 66fca1: mov edx, eax
        R.edi = (((R.esp + 0x250) | 0)) | 0; // 66fca3: lea edi, [esp + 0x250]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 66fcaa: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 66fcad: xor eax, eax
        R.str('repne scasb'); // 66fcaf: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 66fcb1: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 66fcb3: sub edi, ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 66fcb5: mov dword ptr [esp + 0x1c], edx
        R.eax = ((R.ecx >>> 0)) | 0; // 66fcb9: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 66fcbb: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 66fcbd: mov edi, edx
        R.push(0x682060); // 66fcbf: push 0x682060
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 66fcc4: shr ecx, 2
        R.str('rep movsd'); // 66fcc7: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 66fcc9: mov ecx, eax
        R.push(0x34); // 66fccb: push 0x34
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 66fccd: and ecx, 3
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 66fcd0: lea eax, [esp + 0x24]
        R.str('rep movsb'); // 66fcd4: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.ecx = (R.m.u32(((0xb647b4) | 0) >>> 0)) | 0; // 66fcd6: mov ecx, dword ptr [0xb647b4]
        R.edx = (R.m.u32(((0xb679f0) | 0) >>> 0)) | 0; // 66fcdc: mov edx, dword ptr [0xb679f0]
        R.push((R.ecx >>> 0)); // 66fce2: push ecx
        R.push((R.edx >>> 0)); // 66fce3: push edx
        R.push((R.eax >>> 0)); // 66fce4: push eax
        R.call(0x946464, { n: 6, thisEcx: false, calleeClean: false }); // 66fce5: call 0x946464
        R.ebx = ((R.eax >>> 0)) | 0; // 66fcea: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 66fcec: add esp, 0x18
        R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32); // 66fcef: cmp ebx, ebp
        if (R.zf) { pc = 0x66fe1e; continue; } // 66fcf1: je 0x66fe1e
        pc = 0x66fcf7; continue;
      case 0x66fcf7:
        R.ebp = (R.m.u32(((R.esp + 0x125c) | 0) >>> 0)) | 0; // 66fcf7: mov ebp, dword ptr [esp + 0x125c]
        R.esi = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 66fcfe: mov esi, dword ptr [ebx]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 66fd00: mov eax, dword ptr [ebp]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 66fd03: test eax, eax
        if (R.zf) { pc = 0x66fd10; continue; } // 66fd05: je 0x66fd10
        pc = 0x66fd07; continue;
      case 0x66fd07:
        R.push((R.eax >>> 0)); // 66fd07: push eax
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 66fd08: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 66fd0d: add esp, 4
        pc = 0x66fd10; continue;
      case 0x66fd10:
        R.edi = ((R.esi >>> 0)) | 0; // 66fd10: mov edi, esi
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 66fd12: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 66fd15: xor eax, eax
        R.str('repne scasb'); // 66fd17: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 66fd19: not ecx
        R.push((R.ecx >>> 0)); // 66fd1b: push ecx
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 66fd1c: call 0x944cf1
        R.edx = ((R.eax >>> 0)) | 0; // 66fd21: mov edx, eax
        R.edi = ((R.esi >>> 0)) | 0; // 66fd23: mov edi, esi
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 66fd25: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 66fd28: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 66fd2a: add esp, 4
        R.m.w32(((R.ebp) | 0) >>> 0, (R.edx >>> 0)); // 66fd2d: mov dword ptr [ebp], edx
        R.str('repne scasb'); // 66fd30: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 66fd32: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 66fd34: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 66fd36: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 66fd38: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 66fd3a: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 66fd3c: shr ecx, 2
        R.str('rep movsd'); // 66fd3f: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 66fd41: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 66fd43: and ecx, 3
        R.str('rep movsb'); // 66fd46: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 66fd48: mov eax, dword ptr [ebp + 4]
        R.esi = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 66fd4b: mov esi, dword ptr [ebx + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 66fd4e: test eax, eax
        if (R.zf) { pc = 0x66fd5b; continue; } // 66fd50: je 0x66fd5b
        pc = 0x66fd52; continue;
      case 0x66fd52:
        R.push((R.eax >>> 0)); // 66fd52: push eax
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 66fd53: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 66fd58: add esp, 4
        pc = 0x66fd5b; continue;
      case 0x66fd5b:
        R.edi = ((R.esi >>> 0)) | 0; // 66fd5b: mov edi, esi
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 66fd5d: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 66fd60: xor eax, eax
        R.str('repne scasb'); // 66fd62: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 66fd64: not ecx
        R.push((R.ecx >>> 0)); // 66fd66: push ecx
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 66fd67: call 0x944cf1
        R.edx = ((R.eax >>> 0)) | 0; // 66fd6c: mov edx, eax
        R.edi = ((R.esi >>> 0)) | 0; // 66fd6e: mov edi, esi
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 66fd70: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 66fd73: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 66fd75: add esp, 4
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 66fd78: mov dword ptr [ebp + 4], edx
        R.str('repne scasb'); // 66fd7b: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 66fd7d: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 66fd7f: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 66fd81: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 66fd83: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 66fd85: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 66fd87: shr ecx, 2
        R.str('rep movsd'); // 66fd8a: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 66fd8c: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 66fd8e: and ecx, 3
        R.str('rep movsb'); // 66fd91: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 66fd93: mov eax, dword ptr [ebp + 8]
        R.esi = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 66fd96: mov esi, dword ptr [ebx + 8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 66fd99: test eax, eax
        if (R.zf) { pc = 0x66fda6; continue; } // 66fd9b: je 0x66fda6
        pc = 0x66fd9d; continue;
      case 0x66fd9d:
        R.push((R.eax >>> 0)); // 66fd9d: push eax
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 66fd9e: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 66fda3: add esp, 4
        pc = 0x66fda6; continue;
      case 0x66fda6:
        R.edi = ((R.esi >>> 0)) | 0; // 66fda6: mov edi, esi
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 66fda8: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 66fdab: xor eax, eax
        R.str('repne scasb'); // 66fdad: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 66fdaf: not ecx
        R.push((R.ecx >>> 0)); // 66fdb1: push ecx
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 66fdb2: call 0x944cf1
        R.edx = ((R.eax >>> 0)) | 0; // 66fdb7: mov edx, eax
        R.edi = ((R.esi >>> 0)) | 0; // 66fdb9: mov edi, esi
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 66fdbb: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 66fdbe: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 66fdc0: add esp, 4
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 66fdc3: mov dword ptr [ebp + 8], edx
        R.str('repne scasb'); // 66fdc6: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 66fdc8: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 66fdca: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 66fdcc: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 66fdce: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 66fdd0: mov edi, edx
        R.edx = (0xa) | 0; // 66fdd2: mov edx, 0xa
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 66fdd7: shr ecx, 2
        R.str('rep movsd'); // 66fdda: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 66fddc: mov ecx, eax
        R.eax = (((R.ebp + 0xc) | 0)) | 0; // 66fdde: lea eax, [ebp + 0xc]
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 66fde1: and ecx, 3
        R.str('rep movsb'); // 66fde4: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.ecx = ((R.ebx >>> 0)) | 0; // 66fde6: mov ecx, ebx
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 66fde8: sub ecx, ebp
        pc = 0x66fdea; continue;
      case 0x66fdea:
        R.esi = (R.m.u32(((R.ecx + R.eax) | 0) >>> 0)) | 0; // 66fdea: mov esi, dword ptr [ecx + eax]
        R.m.w32(((R.eax) | 0) >>> 0, (R.esi >>> 0)); // 66fded: mov dword ptr [eax], esi
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 66fdef: add eax, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 66fdf2: dec edx
        if (!R.zf) { pc = 0x66fdea; continue; } // 66fdf3: jne 0x66fdea
        pc = 0x66fdf5; continue;
      case 0x66fdf5:
        R.ecx = (R.m.u32(((R.esp + 0x1264) | 0) >>> 0)) | 0; // 66fdf5: mov ecx, dword ptr [esp + 0x1264]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 66fdfc: test ecx, ecx
        if (R.zf) { pc = 0x66fe14; continue; } // 66fdfe: je 0x66fe14
        pc = 0x66fe00; continue;
      case 0x66fe00:
        R.edx = (R.m.u32(((0xb679f0) | 0) >>> 0)) | 0; // 66fe00: mov edx, dword ptr [0xb679f0]
        R.eax = (0x4ec4ec4f) | 0; // 66fe06: mov eax, 0x4ec4ec4f
        R.ebx = (R.sub((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 66fe0b: sub ebx, edx
        { const p = BigInt(R.eax >>> 0) * BigInt((R.ebx >>> 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = (p >> 32n) !== 0n; } // 66fe0d: mul ebx
        R.edx = (R.shr((R.edx >>> 0), 0x4, 32)) | 0; // 66fe0f: shr edx, 4
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edx >>> 0)); // 66fe12: mov dword ptr [ecx], edx
        pc = 0x66fe14; continue;
      case 0x66fe14:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x1); // 66fe14: mov dword ptr [esp + 0x10], 1
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 66fe1c: xor ebp, ebp
        pc = 0x66fe1e; continue;
      case 0x66fe1e:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 66fe1e: mov eax, dword ptr [esp + 0x18]
        R.m.w32(((R.esp + 0x1254) | 0) >>> 0, 0xffffffff); // 66fe22: mov dword ptr [esp + 0x1254], 0xffffffff
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 66fe2d: cmp eax, ebp
        if (R.zf) { pc = 0x66fe3a; continue; } // 66fe2f: je 0x66fe3a
        pc = 0x66fe31; continue;
      case 0x66fe31:
        R.push((R.eax >>> 0)); // 66fe31: push eax
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 66fe32: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 66fe37: add esp, 4
        pc = 0x66fe3a; continue;
      case 0x66fe3a:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 66fe3a: mov eax, dword ptr [esp + 0x1c]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 66fe3e: cmp eax, ebp
        if (R.zf) { pc = 0x66fe4b; continue; } // 66fe40: je 0x66fe4b
        pc = 0x66fe42; continue;
      case 0x66fe42:
        R.push((R.eax >>> 0)); // 66fe42: push eax
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 66fe43: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 66fe48: add esp, 4
        pc = 0x66fe4b; continue;
      case 0x66fe4b:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 66fe4b: mov eax, dword ptr [esp + 0x20]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 66fe4f: cmp eax, ebp
        if (R.zf) { pc = 0x6701d2; continue; } // 66fe51: je 0x6701d2
        pc = 0x66fe57; continue;
      case 0x66fe57:
        R.push((R.eax >>> 0)); // 66fe57: push eax
        R.call(0x944c94, { n: 0, thisEcx: false, calleeClean: false }); // 66fe58: call 0x944c94
        pc = 0x6701cf; continue; // 66fe5d: jmp 0x6701cf
      case 0x66fe62:
        R.push(0x98f928); // 66fe62: push 0x98f928
        R.push(0xb6586c); // 66fe67: push 0xb6586c
        R.call(0x945b00, { n: 2, thisEcx: false, calleeClean: false }); // 66fe6c: call 0x945b00
        R.ebp = ((R.eax >>> 0)) | 0; // 66fe71: mov ebp, eax
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 66fe73: xor esi, esi
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 66fe75: add esp, 8
        R.sub((R.ebp >>> 0), (R.esi >>> 0), 32); // 66fe78: cmp ebp, esi
        if (!R.zf) { pc = 0x66ff06; continue; } // 66fe7a: jne 0x66ff06
        pc = 0x66fe80; continue;
      case 0x66fe80:
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 66fe80: lea ecx, [esp + 0x4c]
        R.edx = (((R.esp + 0x14c) | 0)) | 0; // 66fe84: lea edx, [esp + 0x14c]
        R.push((R.ecx >>> 0)); // 66fe8b: push ecx
        R.push((R.edx >>> 0)); // 66fe8c: push edx
        R.push((R.esi >>> 0)); // 66fe8d: push esi
        R.push((R.esi >>> 0)); // 66fe8e: push esi
        R.push(0x9ed840); // 66fe8f: push 0x9ed840
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 66fe94: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 66fe99: add esp, 0x14
        R.eax = (((R.esp + 0x4c) | 0)) | 0; // 66fe9c: lea eax, [esp + 0x4c]
        R.ecx = (((R.esp + 0x14c) | 0)) | 0; // 66fea0: lea ecx, [esp + 0x14c]
        R.push(0xda6); // 66fea7: push 0xda6
        R.push((R.eax >>> 0)); // 66feac: push eax
        R.push((R.ecx >>> 0)); // 66fead: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 66feae: call 0x90d130
        R.push((R.eax >>> 0)); // 66feb3: push eax
        R.push(0x9870e8); // 66feb4: push 0x9870e8
        R.push(0xae24d0); // 66feb9: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 66febe: call 0x944c9f
        R.push((R.esi >>> 0)); // 66fec3: push esi
        R.push(0xae24d0); // 66fec4: push 0xae24d0
        R.push(0x9870e0); // 66fec9: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 66fece: call 0x5e8290
        R.edi = (0x9ed8dc) | 0; // 66fed3: mov edi, 0x9ed8dc
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 66fed8: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 66fedb: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 66fedd: add esp, 0x24
        R.str('repne scasb'); // 66fee0: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 66fee2: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 66fee4: sub edi, ecx
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 66fee6: mov dword ptr [0xb67a34], esi
        R.edx = ((R.ecx >>> 0)) | 0; // 66feec: mov edx, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 66feee: mov esi, edi
        R.edi = (0xb65004) | 0; // 66fef0: mov edi, 0xb65004
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 66fef5: shr ecx, 2
        R.str('rep movsd'); // 66fef8: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 66fefa: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 66fefc: and ecx, 3
        R.str('rep movsb'); // 66feff: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x6701d6; continue; // 66ff01: jmp 0x6701d6
      case 0x66ff06:
        R.eax = (R.m.u32(((0xb6616c) | 0) >>> 0)) | 0; // 66ff06: mov eax, dword ptr [0xb6616c]
        R.push((R.esi >>> 0)); // 66ff0b: push esi
        R.ecx = (((R.eax * 4 + 0xc) | 0)) | 0; // 66ff0c: lea ecx, [eax*4 + 0xc]
        R.push((R.ecx >>> 0)); // 66ff13: push ecx
        R.push((R.ebp >>> 0)); // 66ff14: push ebp
        R.call(0x946a22, { n: 3, thisEcx: false, calleeClean: false }); // 66ff15: call 0x946a22
        R.eax = (R.m.u32(((0xb647b4) | 0) >>> 0)) | 0; // 66ff1a: mov eax, dword ptr [0xb647b4]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 66ff1f: add esp, 0xc
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 66ff22: cmp eax, esi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 66ff24: mov dword ptr [esp + 0x14], esi
        if (R.cLE) { pc = 0x6701c9; continue; } // 66ff28: jle 0x6701c9
        pc = 0x66ff2e; continue;
      case 0x66ff2e:
        R.ebx = (R.m.u32(((R.esp + 0x125c) | 0) >>> 0)) | 0; // 66ff2e: mov ebx, dword ptr [esp + 0x125c]
        pc = 0x66ff35; continue;
      case 0x66ff35:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 66ff35: mov eax, dword ptr [esp + 0x10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 66ff39: test eax, eax
        if (!R.zf) { pc = 0x6701c9; continue; } // 66ff3b: jne 0x6701c9
        pc = 0x66ff41; continue;
      case 0x66ff41:
        R.push((R.ebp >>> 0)); // 66ff41: push ebp
        R.push(0x800); // 66ff42: push 0x800
        R.push(0x1); // 66ff47: push 1
        R.push(0xb6619c); // 66ff49: push 0xb6619c
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 66ff4e: call 0x945bfe
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 66ff53: mov eax, dword ptr [ebx]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 66ff55: add esp, 0x10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 66ff58: test eax, eax
        if (R.zf) { pc = 0x66ff65; continue; } // 66ff5a: je 0x66ff65
        pc = 0x66ff5c; continue;
      case 0x66ff5c:
        R.push((R.eax >>> 0)); // 66ff5c: push eax
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 66ff5d: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 66ff62: add esp, 4
        pc = 0x66ff65; continue;
      case 0x66ff65:
        R.edi = (0xb6619c) | 0; // 66ff65: mov edi, 0xb6619c
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 66ff6a: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 66ff6d: xor eax, eax
        R.str('repne scasb'); // 66ff6f: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 66ff71: not ecx
        R.push((R.ecx >>> 0)); // 66ff73: push ecx
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 66ff74: call 0x944cf1
        R.edx = ((R.eax >>> 0)) | 0; // 66ff79: mov edx, eax
        R.edi = (0xb6619c) | 0; // 66ff7b: mov edi, 0xb6619c
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 66ff80: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 66ff83: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 66ff85: add esp, 4
        R.m.w32(((R.ebx) | 0) >>> 0, (R.edx >>> 0)); // 66ff88: mov dword ptr [ebx], edx
        R.str('repne scasb'); // 66ff8a: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 66ff8c: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 66ff8e: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 66ff90: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 66ff92: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 66ff94: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 66ff96: shr ecx, 2
        R.str('rep movsd'); // 66ff99: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 66ff9b: mov ecx, eax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 66ff9d: xor eax, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 66ff9f: and ecx, 3
        R.str('rep movsb'); // 66ffa2: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 66ffa4: mov edx, dword ptr [ebx]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 66ffa6: xor edi, edi
        R.sub(R.m.u8(((R.edx) | 0) >>> 0), 0x0, 8); // 66ffa8: cmp byte ptr [edx], 0
        if (R.zf) { pc = 0x66ffe4; continue; } // 66ffab: je 0x66ffe4
        pc = 0x66ffad; continue;
      case 0x66ffad:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 66ffad: movsx ecx, ax
        R.esi = (((R.ecx + R.edx) | 0)) | 0; // 66ffb0: lea esi, [ecx + edx]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66ffb3: mov cl, byte ptr [ecx + edx]
        R.sub(((R.ecx >>> 0) & 0xff), 0x20, 8); // 66ffb6: cmp cl, 0x20
        if (R.zf) { pc = 0x66ffda; continue; } // 66ffb9: je 0x66ffda
        pc = 0x66ffbb; continue;
      case 0x66ffbb:
        R.sub(((R.ecx >>> 0) & 0xff), 0x5c, 8); // 66ffbb: cmp cl, 0x5c
        if (!R.zf) { pc = 0x66ffd2; continue; } // 66ffbe: jne 0x66ffd2
        pc = 0x66ffc0; continue;
      case 0x66ffc0:
        R.sub(R.m.u8(((R.esi + 0x1) | 0) >>> 0), 0x6e, 8); // 66ffc0: cmp byte ptr [esi + 1], 0x6e
        if (!R.zf) { pc = 0x66ffd2; continue; } // 66ffc4: jne 0x66ffd2
        pc = 0x66ffc6; continue;
      case 0x66ffc6:
        R.m.w8(((R.esp + R.edi + 0xa4c) | 0) >>> 0, 0xa); // 66ffc6: mov byte ptr [esp + edi + 0xa4c], 0xa
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 66ffce: inc edi
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 66ffcf: inc eax
        pc = 0x66ffda; continue; // 66ffd0: jmp 0x66ffda
      case 0x66ffd2:
        R.m.w8(((R.esp + R.edi + 0xa4c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 66ffd2: mov byte ptr [esp + edi + 0xa4c], cl
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 66ffd9: inc edi
        pc = 0x66ffda; continue;
      case 0x66ffda:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 66ffda: inc eax
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 66ffdb: movsx ecx, ax
        R.sub(R.m.u8(((R.ecx + R.edx) | 0) >>> 0), 0x0, 8); // 66ffde: cmp byte ptr [ecx + edx], 0
        if (!R.zf) { pc = 0x66ffad; continue; } // 66ffe2: jne 0x66ffad
        pc = 0x66ffe4; continue;
      case 0x66ffe4:
        R.m.w8(((R.esp + R.edi + 0xa4c) | 0) >>> 0, 0x0); // 66ffe4: mov byte ptr [esp + edi + 0xa4c], 0
        R.esi = (((R.esp + 0x24c) | 0)) | 0; // 66ffec: lea esi, [esp + 0x24c]
        R.eax = (((R.esp + 0xa4c) | 0)) | 0; // 66fff3: lea eax, [esp + 0xa4c]
        pc = 0x66fffa; continue;
      case 0x66fffa:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 66fffa: mov dl, byte ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 66fffc: mov cl, dl
        R.sub(((R.edx >>> 0) & 0xff), R.m.u8(((R.esi) | 0) >>> 0), 8); // 66fffe: cmp dl, byte ptr [esi]
        if (!R.zf) { pc = 0x67001e; continue; } // 670000: jne 0x67001e
        pc = 0x670002; continue;
      case 0x670002:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 670002: test cl, cl
        if (R.zf) { pc = 0x67001a; continue; } // 670004: je 0x67001a
        pc = 0x670006; continue;
      case 0x670006:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 670006: mov dl, byte ptr [eax + 1]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 670009: mov cl, dl
        R.sub(((R.edx >>> 0) & 0xff), R.m.u8(((R.esi + 0x1) | 0) >>> 0), 8); // 67000b: cmp dl, byte ptr [esi + 1]
        if (!R.zf) { pc = 0x67001e; continue; } // 67000e: jne 0x67001e
        pc = 0x670010; continue;
      case 0x670010:
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 670010: add eax, 2
        R.esi = (R.add((R.esi >>> 0), 0x2, 32)) | 0; // 670013: add esi, 2
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 670016: test cl, cl
        if (!R.zf) { pc = 0x66fffa; continue; } // 670018: jne 0x66fffa
        pc = 0x67001a; continue;
      case 0x67001a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 67001a: xor eax, eax
        pc = 0x670023; continue; // 67001c: jmp 0x670023
      case 0x67001e:
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 67001e: sbb eax, eax
        R.eax = (R.sub((R.eax >>> 0), 0xffffffff, 32, R.cf ? 1 : 0)) | 0; // 670020: sbb eax, -1
        pc = 0x670023; continue;
      case 0x670023:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 670023: test eax, eax
        if (!R.zf) { pc = 0x670190; continue; } // 670025: jne 0x670190
        pc = 0x67002b; continue;
      case 0x67002b:
        R.push((R.ebp >>> 0)); // 67002b: push ebp
        R.push(0x1e); // 67002c: push 0x1e
        R.push(0x1); // 67002e: push 1
        R.push(0xb6619c); // 670030: push 0xb6619c
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 670035: call 0x945bfe
        R.eax = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 67003a: mov eax, dword ptr [ebx + 4]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 67003d: add esp, 0x10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 670040: test eax, eax
        if (R.zf) { pc = 0x67004d; continue; } // 670042: je 0x67004d
        pc = 0x670044; continue;
      case 0x670044:
        R.push((R.eax >>> 0)); // 670044: push eax
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 670045: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 67004a: add esp, 4
        pc = 0x67004d; continue;
      case 0x67004d:
        R.edi = (0xb6619c) | 0; // 67004d: mov edi, 0xb6619c
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 670052: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 670055: xor eax, eax
        R.str('repne scasb'); // 670057: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 670059: not ecx
        R.push((R.ecx >>> 0)); // 67005b: push ecx
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 67005c: call 0x944cf1
        R.edx = ((R.eax >>> 0)) | 0; // 670061: mov edx, eax
        R.edi = (0xb6619c) | 0; // 670063: mov edi, 0xb6619c
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 670068: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 67006b: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 67006d: add esp, 4
        R.m.w32(((R.ebx + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 670070: mov dword ptr [ebx + 4], edx
        R.str('repne scasb'); // 670073: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 670075: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 670077: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 670079: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 67007b: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 67007d: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 67007f: shr ecx, 2
        R.str('rep movsd'); // 670082: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 670084: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 670086: and ecx, 3
        R.str('rep movsb'); // 670089: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.eax = (R.m.u32(((0xb65868) | 0) >>> 0)) | 0; // 67008b: mov eax, dword ptr [0xb65868]
        R.esi = (0x1) | 0; // 670090: mov esi, 1
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 670095: cmp eax, esi
        if (R.cLE) { pc = 0x6700c7; continue; } // 670097: jle 0x6700c7
        pc = 0x670099; continue;
      case 0x670099:
        R.push((R.ebp >>> 0)); // 670099: push ebp
        R.push(0x800); // 67009a: push 0x800
        R.push(0x1); // 67009f: push 1
        R.push(0xb6619c); // 6700a1: push 0xb6619c
        R.call(0x945bfe, { n: 0, thisEcx: true, calleeClean: false }); // 6700a6: call 0x945bfe
        R.push((R.ebp >>> 0)); // 6700ab: push ebp
        R.push(0xa); // 6700ac: push 0xa
        R.push(0x4); // 6700ae: push 4
        R.push(0xb6619c); // 6700b0: push 0xb6619c
        R.call(0x945bfe, { n: 8, thisEcx: true, calleeClean: false }); // 6700b5: call 0x945bfe
        R.eax = (R.m.u32(((0xb65868) | 0) >>> 0)) | 0; // 6700ba: mov eax, dword ptr [0xb65868]
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 6700bf: add esp, 0x20
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 6700c2: inc esi
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 6700c3: cmp esi, eax
        if (R.cL) { pc = 0x670099; continue; } // 6700c5: jl 0x670099
        pc = 0x6700c7; continue;
      case 0x6700c7:
        R.push((R.ebp >>> 0)); // 6700c7: push ebp
        R.push(0x800); // 6700c8: push 0x800
        R.push(0x1); // 6700cd: push 1
        R.push(0xb6619c); // 6700cf: push 0xb6619c
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 6700d4: call 0x945bfe
        R.eax = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 6700d9: mov eax, dword ptr [ebx + 8]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6700dc: add esp, 0x10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6700df: test eax, eax
        if (R.zf) { pc = 0x6700ec; continue; } // 6700e1: je 0x6700ec
        pc = 0x6700e3; continue;
      case 0x6700e3:
        R.push((R.eax >>> 0)); // 6700e3: push eax
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 6700e4: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6700e9: add esp, 4
        pc = 0x6700ec; continue;
      case 0x6700ec:
        R.edi = (0xb6619c) | 0; // 6700ec: mov edi, 0xb6619c
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 6700f1: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6700f4: xor eax, eax
        R.str('repne scasb'); // 6700f6: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 6700f8: not ecx
        R.push((R.ecx >>> 0)); // 6700fa: push ecx
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 6700fb: call 0x944cf1
        R.edx = ((R.eax >>> 0)) | 0; // 670100: mov edx, eax
        R.edi = (0xb6619c) | 0; // 670102: mov edi, 0xb6619c
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 670107: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 67010a: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 67010c: add esp, 4
        R.m.w32(((R.ebx + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 67010f: mov dword ptr [ebx + 8], edx
        R.str('repne scasb'); // 670112: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 670114: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 670116: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 670118: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 67011a: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 67011c: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 67011e: shr ecx, 2
        R.str('rep movsd'); // 670121: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 670123: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 670125: and ecx, 3
        R.str('rep movsb'); // 670128: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.esi = (((R.ebx + 0xc) | 0)) | 0; // 67012a: lea esi, [ebx + 0xc]
        R.edi = (0xa) | 0; // 67012d: mov edi, 0xa
        pc = 0x670132; continue;
      case 0x670132:
        R.push((R.ebp >>> 0)); // 670132: push ebp
        R.push(0x1); // 670133: push 1
        R.push(0x4); // 670135: push 4
        R.push((R.esi >>> 0)); // 670137: push esi
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 670138: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 67013d: add esp, 0x10
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 670140: add esi, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 670143: dec edi
        if (!R.zf) { pc = 0x670132; continue; } // 670144: jne 0x670132
        pc = 0x670146; continue;
      case 0x670146:
        R.ecx = (R.m.u32(((0xb65868) | 0) >>> 0)) | 0; // 670146: mov ecx, dword ptr [0xb65868]
        R.eax = (R.m.u32(((0xb6616c) | 0) >>> 0)) | 0; // 67014c: mov eax, dword ptr [0xb6616c]
        R.esi = (((R.ecx + 0x1) | 0)) | 0; // 670151: lea esi, [ecx + 1]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 670154: cmp esi, eax
        if (!R.cL) { pc = 0x670186; continue; } // 670156: jge 0x670186
        pc = 0x670158; continue;
      case 0x670158:
        R.push((R.ebp >>> 0)); // 670158: push ebp
        R.push(0x800); // 670159: push 0x800
        R.push(0x1); // 67015e: push 1
        R.push(0xb6619c); // 670160: push 0xb6619c
        R.call(0x945bfe, { n: 0, thisEcx: true, calleeClean: false }); // 670165: call 0x945bfe
        R.push((R.ebp >>> 0)); // 67016a: push ebp
        R.push(0xa); // 67016b: push 0xa
        R.push(0x4); // 67016d: push 4
        R.push(0xb6619c); // 67016f: push 0xb6619c
        R.call(0x945bfe, { n: 8, thisEcx: true, calleeClean: false }); // 670174: call 0x945bfe
        R.eax = (R.m.u32(((0xb6616c) | 0) >>> 0)) | 0; // 670179: mov eax, dword ptr [0xb6616c]
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 67017e: add esp, 0x20
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 670181: inc esi
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 670182: cmp esi, eax
        if (R.cL) { pc = 0x670158; continue; } // 670184: jl 0x670158
        pc = 0x670186; continue;
      case 0x670186:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x1); // 670186: mov dword ptr [esp + 0x10], 1
        pc = 0x6701b2; continue; // 67018e: jmp 0x6701b2
      case 0x670190:
        R.eax = (R.m.u32(((0xb6616c) | 0) >>> 0)) | 0; // 670190: mov eax, dword ptr [0xb6616c]
        R.push(0x1); // 670195: push 1
        R.edx = ((R.eax >>> 0)) | 0; // 670197: mov edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x6, 32)) | 0; // 670199: shl edx, 6
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 67019c: add edx, eax
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 67019e: lea eax, [eax + edx*4]
        R.ecx = (((R.eax * 8 + -0x80a) | 0)) | 0; // 6701a1: lea ecx, [eax*8 - 0x80a]
        R.push((R.ecx >>> 0)); // 6701a8: push ecx
        R.push((R.ebp >>> 0)); // 6701a9: push ebp
        R.call(0x946a22, { n: 3, thisEcx: false, calleeClean: false }); // 6701aa: call 0x946a22
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6701af: add esp, 0xc
        pc = 0x6701b2; continue;
      case 0x6701b2:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6701b2: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((0xb647b4) | 0) >>> 0)) | 0; // 6701b6: mov ecx, dword ptr [0xb647b4]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6701bc: inc eax
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6701bd: cmp eax, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6701bf: mov dword ptr [esp + 0x14], eax
        if (R.cL) { pc = 0x66ff35; continue; } // 6701c3: jl 0x66ff35
        pc = 0x6701c9; continue;
      case 0x6701c9:
        R.push((R.ebp >>> 0)); // 6701c9: push ebp
        R.call(0x945a09, { n: 1, thisEcx: false, calleeClean: false }); // 6701ca: call 0x945a09
        pc = 0x6701cf; continue;
      case 0x6701cf:
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6701cf: add esp, 4
        pc = 0x6701d2; continue;
      case 0x6701d2:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6701d2: mov eax, dword ptr [esp + 0x10]
        pc = 0x6701d6; continue;
      case 0x6701d6:
        R.ecx = (R.m.u32(((R.esp + 0x124c) | 0) >>> 0)) | 0; // 6701d6: mov ecx, dword ptr [esp + 0x124c]
        R.edi = (R.pop()) | 0; // 6701dd: pop edi
        R.esi = (R.pop()) | 0; // 6701de: pop esi
        R.ebp = (R.pop()) | 0; // 6701df: pop ebp
        R.ebx = (R.pop()) | 0; // 6701e0: pop ebx
        /* fs */ // 6701e1: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x1248, 32)) | 0; // 6701e8: add esp, 0x1248
        return R.ret(0); // 6701ee: ret 
      default: throw new Error(`f_66fbb0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
