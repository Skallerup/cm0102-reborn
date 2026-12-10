// 0x4bfa30 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4b4850=0t, 4ba8f0=12, 5e8290=9, 66f4d0=0, 66f4e0=8, 6701f0=5, 90d130=0, 944c9f=0, 944cff=5t, 9465fc=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4bfa30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4bfa30;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4bfa30:
        R.esp = (R.sub((R.esp >>> 0), 0x330, 32)) | 0; // 4bfa30: sub esp, 0x330
        R.eax = (R.m.u32(((R.esp + 0x344) | 0) >>> 0)) | 0; // 4bfa36: mov eax, dword ptr [esp + 0x344]
        R.m.w8(((R.esp + 0x2) | 0) >>> 0, 0x0); // 4bfa3d: mov byte ptr [esp + 2], 0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4bfa42: test eax, eax
        R.m.w8(((R.esp + 0x1) | 0) >>> 0, 0x0); // 4bfa44: mov byte ptr [esp + 1], 0
        R.m.w8(((R.esp) | 0) >>> 0, 0x0); // 4bfa49: mov byte ptr [esp], 0
        if (R.zf) { pc = 0x4bfefb; continue; } // 4bfa4e: je 0x4bfefb
        pc = 0x4bfa54; continue;
      case 0x4bfa54:
        R.sub(R.m.u32(((R.esp + 0x348) | 0) >>> 0), 0x67, 32); // 4bfa54: cmp dword ptr [esp + 0x348], 0x67
        if (R.cL) { pc = 0x4bfefb; continue; } // 4bfa5c: jl 0x4bfefb
        pc = 0x4bfa62; continue;
      case 0x4bfa62:
        R.push((R.ebx >>> 0)); // 4bfa62: push ebx
        R.push((R.ebp >>> 0)); // 4bfa63: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x33c) | 0) >>> 0)) | 0; // 4bfa64: mov ebp, dword ptr [esp + 0x33c]
        R.push((R.esi >>> 0)); // 4bfa6b: push esi
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 4bfa6c: test ebp, ebp
        R.push((R.edi >>> 0)); // 4bfa6e: push edi
        if (R.zf) { pc = 0x4bface; continue; } // 4bfa6f: je 0x4bface
        pc = 0x4bfa71; continue;
      case 0x4bfa71:
        R.edx = (R.m.u32(((0x9cf564) | 0) >>> 0)) | 0; // 4bfa71: mov edx, dword ptr [0x9cf564]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4bfa77: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 4bfa7a: mov ecx, dword ptr [0xae23d0]
        R.ebx = (R.m.u32(((R.esp + 0x348) | 0) >>> 0)) | 0; // 4bfa80: mov ebx, dword ptr [esp + 0x348]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 4bfa87: cmp eax, edx
        if (!R.zf) { pc = 0x4bfaa7; continue; } // 4bfa89: jne 0x4bfaa7
        pc = 0x4bfa8b; continue;
      case 0x4bfa8b:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x453, 16); // 4bfa8b: cmp bx, 0x453
        if (!R.zf) { pc = 0x4bfaa7; continue; } // 4bfa90: jne 0x4bfaa7
        pc = 0x4bfa92; continue;
      case 0x4bfa92:
        R.eax = (R.m.u32(((0x9cf55c) | 0) >>> 0)) | 0; // 4bfa92: mov eax, dword ptr [0x9cf55c]
        R.ebp = (((R.eax + R.eax * 2) | 0)) | 0; // 4bfa97: lea ebp, [eax + eax*2]
        R.ebp = (((R.ebp + R.ebp * 8) | 0)) | 0; // 4bfa9a: lea ebp, [ebp + ebp*8]
        R.ebp = (R.shl((R.ebp >>> 0), 0x2, 32)) | 0; // 4bfa9e: shl ebp, 2
        R.ebp = (R.sub((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 4bfaa1: sub ebp, eax
        R.ebp = (R.add((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 4bfaa3: add ebp, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 4bfaa5: xor ebx, ebx
        pc = 0x4bfaa7; continue;
      case 0x4bfaa7:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 4bfaa7: test ebp, ebp
        if (R.zf) { pc = 0x4bfad5; continue; } // 4bfaa9: je 0x4bfad5
        pc = 0x4bfaab; continue;
      case 0x4bfaab:
        R.sub(R.m.u32(((R.ebp) | 0) >>> 0), (R.edx >>> 0), 32); // 4bfaab: cmp dword ptr [ebp], edx
        if (!R.zf) { pc = 0x4bfad5; continue; } // 4bfaae: jne 0x4bfad5
        pc = 0x4bfab0; continue;
      case 0x4bfab0:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x456, 16); // 4bfab0: cmp bx, 0x456
        if (!R.zf) { pc = 0x4bfad5; continue; } // 4bfab5: jne 0x4bfad5
        pc = 0x4bfab7; continue;
      case 0x4bfab7:
        R.eax = (R.m.u32(((0x9cf560) | 0) >>> 0)) | 0; // 4bfab7: mov eax, dword ptr [0x9cf560]
        R.ebp = (((R.eax + R.eax * 2) | 0)) | 0; // 4bfabc: lea ebp, [eax + eax*2]
        R.ebp = (((R.ebp + R.ebp * 8) | 0)) | 0; // 4bfabf: lea ebp, [ebp + ebp*8]
        R.ebp = (R.shl((R.ebp >>> 0), 0x2, 32)) | 0; // 4bfac3: shl ebp, 2
        R.ebp = (R.sub((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 4bfac6: sub ebp, eax
        R.ebp = (R.add((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 4bfac8: add ebp, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 4bfaca: xor ebx, ebx
        pc = 0x4bfad5; continue; // 4bfacc: jmp 0x4bfad5
      case 0x4bface:
        R.ebx = (R.m.u32(((R.esp + 0x348) | 0) >>> 0)) | 0; // 4bface: mov ebx, dword ptr [esp + 0x348]
        pc = 0x4bfad5; continue;
      case 0x4bfad5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x350) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4bfad5: mov al, byte ptr [esp + 0x350]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 4bfadc: cmp al, 1
        if (!R.zf) { pc = 0x4bfb65; continue; } // 4bfade: jne 0x4bfb65
        pc = 0x4bfae4; continue;
      case 0x4bfae4:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 4bfae4: test ebp, ebp
        if (R.zf) { pc = 0x4bfb15; continue; } // 4bfae6: je 0x4bfb15
        pc = 0x4bfae8; continue;
      case 0x4bfae8:
        R.edi = (((R.ebp + 0x4) | 0)) | 0; // 4bfae8: lea edi, [ebp + 4]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 4bfaeb: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4bfaee: xor eax, eax
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 4bfaf0: lea edx, [esp + 0x14]
        R.str('repne scasb'); // 4bfaf4: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 4bfaf6: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 4bfaf8: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 4bfafa: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 4bfafc: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 4bfafe: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 4bfb00: shr ecx, 2
        R.str('rep movsd'); // 4bfb03: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 4bfb05: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 4bfb07: and ecx, 3
        R.str('rep movsb'); // 4bfb0a: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x37) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4bfb0c: mov cl, byte ptr [ebp + 0x37]
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4bfb0f: mov byte ptr [esp + 0x12], cl
        pc = 0x4bfb1a; continue; // 4bfb13: jmp 0x4bfb1a
      case 0x4bfb15:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x0); // 4bfb15: mov byte ptr [esp + 0x14], 0
        pc = 0x4bfb1a; continue;
      case 0x4bfb1a:
        R.push(0x0); // 4bfb1a: push 0
        R.push((R.ebx >>> 0)); // 4bfb1c: push ebx
        R.edx = (((R.esp + 0xe4) | 0)) | 0; // 4bfb1d: lea edx, [esp + 0xe4]
        R.push(0x64); // 4bfb24: push 0x64
        R.push((R.edx >>> 0)); // 4bfb26: push edx
        R.call(0x4b4850, { n: 0, thisEcx: true, calleeClean: false }); // 4bfb27: call 0x4b4850
        R.push(0x0); // 4bfb2c: push 0
        R.push((R.ebx >>> 0)); // 4bfb2e: push ebx
        R.call(0x4ba8f0, { n: 0, thisEcx: false, calleeClean: false }); // 4bfb2f: call 0x4ba8f0
        R.esi = (R.m.u32(((R.esp + 0x364) | 0) >>> 0)) | 0; // 4bfb34: mov esi, dword ptr [esp + 0x364]
        R.m.w8(((R.esp + 0x29) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4bfb3b: mov byte ptr [esp + 0x29], al
        R.push(0x0); // 4bfb3f: push 0
        R.push((R.esi >>> 0)); // 4bfb41: push esi
        R.eax = (((R.esp + 0x98) | 0)) | 0; // 4bfb42: lea eax, [esp + 0x98]
        R.push(0x64); // 4bfb49: push 0x64
        R.push((R.eax >>> 0)); // 4bfb4b: push eax
        R.call(0x4b4850, { n: 0, thisEcx: true, calleeClean: false }); // 4bfb4c: call 0x4b4850
        R.push(0x0); // 4bfb51: push 0
        R.push((R.esi >>> 0)); // 4bfb53: push esi
        R.call(0x4ba8f0, { n: 12, thisEcx: false, calleeClean: false }); // 4bfb54: call 0x4ba8f0
        R.esp = (R.add((R.esp >>> 0), 0x30, 32)) | 0; // 4bfb59: add esp, 0x30
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4bfb5c: mov byte ptr [esp + 0x10], al
        pc = 0x4bfc61; continue; // 4bfb60: jmp 0x4bfc61
      case 0x4bfb65:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 4bfb65: cmp al, 2
        if (!R.zf) { pc = 0x4bfbda; continue; } // 4bfb67: jne 0x4bfbda
        pc = 0x4bfb69; continue;
      case 0x4bfb69:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 4bfb69: test ebp, ebp
        if (R.zf) { pc = 0x4bfb9a; continue; } // 4bfb6b: je 0x4bfb9a
        pc = 0x4bfb6d; continue;
      case 0x4bfb6d:
        R.edi = (((R.ebp + 0x38) | 0)) | 0; // 4bfb6d: lea edi, [ebp + 0x38]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 4bfb70: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4bfb73: xor eax, eax
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 4bfb75: lea edx, [esp + 0x14]
        R.str('repne scasb'); // 4bfb79: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 4bfb7b: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 4bfb7d: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 4bfb7f: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 4bfb81: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 4bfb83: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 4bfb85: shr ecx, 2
        R.str('rep movsd'); // 4bfb88: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 4bfb8a: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 4bfb8c: and ecx, 3
        R.str('rep movsb'); // 4bfb8f: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x52) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4bfb91: mov cl, byte ptr [ebp + 0x52]
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4bfb94: mov byte ptr [esp + 0x12], cl
        pc = 0x4bfb9f; continue; // 4bfb98: jmp 0x4bfb9f
      case 0x4bfb9a:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x0); // 4bfb9a: mov byte ptr [esp + 0x14], 0
        pc = 0x4bfb9f; continue;
      case 0x4bfb9f:
        R.push(0x0); // 4bfb9f: push 0
        R.push((R.ebx >>> 0)); // 4bfba1: push ebx
        R.edx = (((R.esp + 0xe4) | 0)) | 0; // 4bfba2: lea edx, [esp + 0xe4]
        R.push(0x64); // 4bfba9: push 0x64
        R.push((R.edx >>> 0)); // 4bfbab: push edx
        R.call(0x4b4850, { n: 0, thisEcx: true, calleeClean: false }); // 4bfbac: call 0x4b4850
        R.push(0x0); // 4bfbb1: push 0
        R.push((R.ebx >>> 0)); // 4bfbb3: push ebx
        R.call(0x4ba8f0, { n: 0, thisEcx: false, calleeClean: false }); // 4bfbb4: call 0x4ba8f0
        R.esi = (R.m.u32(((R.esp + 0x364) | 0) >>> 0)) | 0; // 4bfbb9: mov esi, dword ptr [esp + 0x364]
        R.m.w8(((R.esp + 0x29) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4bfbc0: mov byte ptr [esp + 0x29], al
        R.push(0x0); // 4bfbc4: push 0
        R.push((R.esi >>> 0)); // 4bfbc6: push esi
        R.eax = (((R.esp + 0x98) | 0)) | 0; // 4bfbc7: lea eax, [esp + 0x98]
        R.push(0x64); // 4bfbce: push 0x64
        R.push((R.eax >>> 0)); // 4bfbd0: push eax
        R.call(0x4b4850, { n: 0, thisEcx: true, calleeClean: false }); // 4bfbd1: call 0x4b4850
        R.push(0x0); // 4bfbd6: push 0
        pc = 0x4bfc4d; continue; // 4bfbd8: jmp 0x4bfc4d
      case 0x4bfbda:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 4bfbda: cmp al, 3
        if (!R.zf) { pc = 0x4bfc5a; continue; } // 4bfbdc: jne 0x4bfc5a
        pc = 0x4bfbde; continue;
      case 0x4bfbde:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 4bfbde: test ebp, ebp
        if (R.zf) { pc = 0x4bfc0f; continue; } // 4bfbe0: je 0x4bfc0f
        pc = 0x4bfbe2; continue;
      case 0x4bfbe2:
        R.edi = (((R.ebp + 0x38) | 0)) | 0; // 4bfbe2: lea edi, [ebp + 0x38]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 4bfbe5: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4bfbe8: xor eax, eax
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 4bfbea: lea edx, [esp + 0x14]
        R.str('repne scasb'); // 4bfbee: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 4bfbf0: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 4bfbf2: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 4bfbf4: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 4bfbf6: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 4bfbf8: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 4bfbfa: shr ecx, 2
        R.str('rep movsd'); // 4bfbfd: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 4bfbff: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 4bfc01: and ecx, 3
        R.str('rep movsb'); // 4bfc04: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x52) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4bfc06: mov cl, byte ptr [ebp + 0x52]
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4bfc09: mov byte ptr [esp + 0x12], cl
        pc = 0x4bfc14; continue; // 4bfc0d: jmp 0x4bfc14
      case 0x4bfc0f:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x0); // 4bfc0f: mov byte ptr [esp + 0x14], 0
        pc = 0x4bfc14; continue;
      case 0x4bfc14:
        R.push(0x1); // 4bfc14: push 1
        R.push((R.ebx >>> 0)); // 4bfc16: push ebx
        R.edx = (((R.esp + 0xe4) | 0)) | 0; // 4bfc17: lea edx, [esp + 0xe4]
        R.push(0x64); // 4bfc1e: push 0x64
        R.push((R.edx >>> 0)); // 4bfc20: push edx
        R.call(0x4b4850, { n: 0, thisEcx: true, calleeClean: false }); // 4bfc21: call 0x4b4850
        R.push(0x1); // 4bfc26: push 1
        R.push((R.ebx >>> 0)); // 4bfc28: push ebx
        R.call(0x4ba8f0, { n: 0, thisEcx: false, calleeClean: false }); // 4bfc29: call 0x4ba8f0
        R.esi = (R.m.u32(((R.esp + 0x364) | 0) >>> 0)) | 0; // 4bfc2e: mov esi, dword ptr [esp + 0x364]
        R.m.w8(((R.esp + 0x29) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4bfc35: mov byte ptr [esp + 0x29], al
        R.push(0x1); // 4bfc39: push 1
        R.push((R.esi >>> 0)); // 4bfc3b: push esi
        R.eax = (((R.esp + 0x98) | 0)) | 0; // 4bfc3c: lea eax, [esp + 0x98]
        R.push(0x64); // 4bfc43: push 0x64
        R.push((R.eax >>> 0)); // 4bfc45: push eax
        R.call(0x4b4850, { n: 0, thisEcx: true, calleeClean: false }); // 4bfc46: call 0x4b4850
        R.push(0x1); // 4bfc4b: push 1
        pc = 0x4bfc4d; continue;
      case 0x4bfc4d:
        R.push((R.esi >>> 0)); // 4bfc4d: push esi
        R.call(0x4ba8f0, { n: 12, thisEcx: false, calleeClean: false }); // 4bfc4e: call 0x4ba8f0
        R.esp = (R.add((R.esp >>> 0), 0x30, 32)) | 0; // 4bfc53: add esp, 0x30
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4bfc56: mov byte ptr [esp + 0x10], al
        pc = 0x4bfc5a; continue;
      case 0x4bfc5a:
        R.esi = (R.m.u32(((R.esp + 0x34c) | 0) >>> 0)) | 0; // 4bfc5a: mov esi, dword ptr [esp + 0x34c]
        pc = 0x4bfc61; continue;
      case 0x4bfc61:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 4bfc61: test ebp, ebp
        if (R.zf) { pc = 0x4bfe3d; continue; } // 4bfc63: je 0x4bfe3d
        pc = 0x4bfc69; continue;
      case 0x4bfc69:
        R.call(0x66f4d0, { n: 0, thisEcx: false, calleeClean: false }); // 4bfc69: call 0x66f4d0
        R.sub((R.eax >>> 0), 0x8, 32); // 4bfc6e: cmp eax, 8
        if (!R.zf) { pc = 0x4bfd56; continue; } // 4bfc71: jne 0x4bfd56
        pc = 0x4bfc77; continue;
      case 0x4bfc77:
        R.logic(((R.ebx >>> 0) & 0xffff) & ((R.ebx >>> 0) & 0xffff), 16); // 4bfc77: test bx, bx
        if (!R.zf) { pc = 0x4bfc85; continue; } // 4bfc7a: jne 0x4bfc85
        pc = 0x4bfc7c; continue;
      case 0x4bfc7c:
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 4bfc7c: test si, si
        if (R.zf) { pc = 0x4bfd56; continue; } // 4bfc7f: je 0x4bfd56
        pc = 0x4bfc85; continue;
      case 0x4bfc85:
        R.push(0x64); // 4bfc85: push 0x64
        R.push(0x64); // 4bfc87: push 0x64
        R.push(0x99c368); // 4bfc89: push 0x99c368
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 4bfc8e: lea ecx, [esp + 0x20]
        R.push(0xad9c64); // 4bfc92: push 0xad9c64
        R.push((R.ecx >>> 0)); // 4bfc97: push ecx
        R.call(0x6701f0, { n: 5, thisEcx: false, calleeClean: false }); // 4bfc98: call 0x6701f0
        R.edi = ((R.eax >>> 0)) | 0; // 4bfc9d: mov edi, eax
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 4bfc9f: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4bfca2: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4bfca4: add esp, 0x14
        R.str('repne scasb'); // 4bfca7: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 4bfca9: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 4bfcab: sub edi, ecx
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 4bfcad: lea edx, [esp + 0x14]
        R.eax = ((R.ecx >>> 0)) | 0; // 4bfcb1: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 4bfcb3: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 4bfcb5: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 4bfcb7: shr ecx, 2
        R.str('rep movsd'); // 4bfcba: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 4bfcbc: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 4bfcbe: and ecx, 3
        R.logic(((R.ebx >>> 0) & 0xffff) & ((R.ebx >>> 0) & 0xffff), 16); // 4bfcc1: test bx, bx
        R.str('rep movsb'); // 4bfcc4: rep movsb byte ptr es:[edi], byte ptr [esi]
        if (R.zf) { pc = 0x4bfd0c; continue; } // 4bfcc6: je 0x4bfd0c
        pc = 0x4bfcc8; continue;
      case 0x4bfcc8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xdc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4bfcc8: mov al, byte ptr [esp + 0xdc]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 4bfccf: mov byte ptr [esp + 0x13], 0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4bfcd4: test al, al
        if (R.zf) { pc = 0x4bfd0c; continue; } // 4bfcd6: je 0x4bfd0c
        pc = 0x4bfcd8; continue;
      case 0x4bfcd8:
        R.esi = (((R.esp + 0xdc) | 0)) | 0; // 4bfcd8: lea esi, [esp + 0xdc]
        pc = 0x4bfcdf; continue;
      case 0x4bfcdf:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4bfcdf: movsx ecx, al
        R.push((R.ecx >>> 0)); // 4bfce2: push ecx
        R.call(0x9465fc, { n: 1, thisEcx: true, calleeClean: false }); // 4bfce3: call 0x9465fc
        R.m.w8(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4bfce8: mov byte ptr [esi], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4bfcea: mov al, byte ptr [esp + 0x17]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4bfcee: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4bfcf1: inc al
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4bfcf3: movsx edx, al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4bfcf6: mov byte ptr [esp + 0x13], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.edx + 0xdc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4bfcfa: mov al, byte ptr [esp + edx + 0xdc]
        R.esi = (((R.esp + R.edx + 0xdc) | 0)) | 0; // 4bfd01: lea esi, [esp + edx + 0xdc]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4bfd08: test al, al
        if (!R.zf) { pc = 0x4bfcdf; continue; } // 4bfd0a: jne 0x4bfcdf
        pc = 0x4bfd0c; continue;
      case 0x4bfd0c:
        R.sub(R.m.u16(((R.esp + 0x34c) | 0) >>> 0), 0x0, 16); // 4bfd0c: cmp word ptr [esp + 0x34c], 0
        if (R.zf) { pc = 0x4bfd4f; continue; } // 4bfd15: je 0x4bfd4f
        pc = 0x4bfd17; continue;
      case 0x4bfd17:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x78) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4bfd17: mov al, byte ptr [esp + 0x78]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 4bfd1b: mov byte ptr [esp + 0x13], 0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4bfd20: test al, al
        if (R.zf) { pc = 0x4bfd4f; continue; } // 4bfd22: je 0x4bfd4f
        pc = 0x4bfd24; continue;
      case 0x4bfd24:
        R.esi = (((R.esp + 0x78) | 0)) | 0; // 4bfd24: lea esi, [esp + 0x78]
        pc = 0x4bfd28; continue;
      case 0x4bfd28:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4bfd28: movsx eax, al
        R.push((R.eax >>> 0)); // 4bfd2b: push eax
        R.call(0x9465fc, { n: 1, thisEcx: true, calleeClean: false }); // 4bfd2c: call 0x9465fc
        R.m.w8(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4bfd31: mov byte ptr [esi], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4bfd33: mov al, byte ptr [esp + 0x17]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4bfd37: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4bfd3a: inc al
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4bfd3c: movsx ecx, al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4bfd3f: mov byte ptr [esp + 0x13], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.ecx + 0x78) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4bfd43: mov al, byte ptr [esp + ecx + 0x78]
        R.esi = (((R.esp + R.ecx + 0x78) | 0)) | 0; // 4bfd47: lea esi, [esp + ecx + 0x78]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4bfd4b: test al, al
        if (!R.zf) { pc = 0x4bfd28; continue; } // 4bfd4d: jne 0x4bfd28
        pc = 0x4bfd4f; continue;
      case 0x4bfd4f:
        R.esi = (R.m.u32(((R.esp + 0x34c) | 0) >>> 0)) | 0; // 4bfd4f: mov esi, dword ptr [esp + 0x34c]
        pc = 0x4bfd56; continue;
      case 0x4bfd56:
        R.logic(((R.ebx >>> 0) & 0xffff) & ((R.ebx >>> 0) & 0xffff), 16); // 4bfd56: test bx, bx
        if (R.zf) { pc = 0x4bfdf5; continue; } // 4bfd59: je 0x4bfdf5
        pc = 0x4bfd5f; continue;
      case 0x4bfd5f:
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 4bfd5f: test si, si
        if (R.zf) { pc = 0x4bfdb0; continue; } // 4bfd62: je 0x4bfdb0
        pc = 0x4bfd64; continue;
      case 0x4bfd64:
        R.eax = (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) << 24 >> 24)) | 0; // 4bfd64: movsx eax, byte ptr [esp + 0x10]
        R.ecx = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 4bfd69: movsx ecx, byte ptr [esp + 0x11]
        R.esi = (((R.esp + 0x78) | 0)) | 0; // 4bfd6e: lea esi, [esp + 0x78]
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 4bfd72: movsx edx, byte ptr [esp + 0x12]
        R.push((R.esi >>> 0)); // 4bfd77: push esi
        R.esi = (((R.esp + 0xe0) | 0)) | 0; // 4bfd78: lea esi, [esp + 0xe0]
        R.push((R.esi >>> 0)); // 4bfd7f: push esi
        R.esi = (((R.esp + 0x1c) | 0)) | 0; // 4bfd80: lea esi, [esp + 0x1c]
        R.push((R.esi >>> 0)); // 4bfd84: push esi
        R.push((R.eax >>> 0)); // 4bfd85: push eax
        R.push((R.eax >>> 0)); // 4bfd86: push eax
        R.push((R.ecx >>> 0)); // 4bfd87: push ecx
        R.push((R.ecx >>> 0)); // 4bfd88: push ecx
        R.push((R.edx >>> 0)); // 4bfd89: push edx
        R.push((R.edx >>> 0)); // 4bfd8a: push edx
        R.edx = (R.m.u32(((R.esp + 0x378) | 0) >>> 0)) | 0; // 4bfd8b: mov edx, dword ptr [esp + 0x378]
        R.push(0x9a7cc0); // 4bfd92: push 0x9a7cc0
        R.push((R.edx >>> 0)); // 4bfd97: push edx
        R.call(0x66f4e0, { n: 11, thisEcx: false, calleeClean: false }); // 4bfd98: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x2c, 32)) | 0; // 4bfd9d: add esp, 0x2c
        R.eax = (0x1) | 0; // 4bfda0: mov eax, 1
        R.edi = (R.pop()) | 0; // 4bfda5: pop edi
        R.esi = (R.pop()) | 0; // 4bfda6: pop esi
        R.ebp = (R.pop()) | 0; // 4bfda7: pop ebp
        R.ebx = (R.pop()) | 0; // 4bfda8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x330, 32)) | 0; // 4bfda9: add esp, 0x330
        return R.ret(0); // 4bfdaf: ret 
      case 0x4bfdb0:
        R.logic(((R.ebx >>> 0) & 0xffff) & ((R.ebx >>> 0) & 0xffff), 16); // 4bfdb0: test bx, bx
        if (R.zf) { pc = 0x4bfdf5; continue; } // 4bfdb3: je 0x4bfdf5
        pc = 0x4bfdb5; continue;
      case 0x4bfdb5:
        R.eax = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 4bfdb5: movsx eax, byte ptr [esp + 0x11]
        R.ecx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 4bfdba: movsx ecx, byte ptr [esp + 0x12]
        R.edx = (((R.esp + 0xdc) | 0)) | 0; // 4bfdbf: lea edx, [esp + 0xdc]
        R.push((R.edx >>> 0)); // 4bfdc6: push edx
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 4bfdc7: lea edx, [esp + 0x18]
        R.push((R.edx >>> 0)); // 4bfdcb: push edx
        R.push((R.eax >>> 0)); // 4bfdcc: push eax
        R.push((R.eax >>> 0)); // 4bfdcd: push eax
        R.eax = (R.m.u32(((R.esp + 0x364) | 0) >>> 0)) | 0; // 4bfdce: mov eax, dword ptr [esp + 0x364]
        R.push((R.ecx >>> 0)); // 4bfdd5: push ecx
        R.push((R.ecx >>> 0)); // 4bfdd6: push ecx
        R.push(0x9a7c94); // 4bfdd7: push 0x9a7c94
        R.push((R.eax >>> 0)); // 4bfddc: push eax
        R.call(0x66f4e0, { n: 8, thisEcx: false, calleeClean: false }); // 4bfddd: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 4bfde2: add esp, 0x20
        R.eax = (0x1) | 0; // 4bfde5: mov eax, 1
        R.edi = (R.pop()) | 0; // 4bfdea: pop edi
        R.esi = (R.pop()) | 0; // 4bfdeb: pop esi
        R.ebp = (R.pop()) | 0; // 4bfdec: pop ebp
        R.ebx = (R.pop()) | 0; // 4bfded: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x330, 32)) | 0; // 4bfdee: add esp, 0x330
        return R.ret(0); // 4bfdf4: ret 
      case 0x4bfdf5:
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 4bfdf5: test si, si
        if (R.zf) { pc = 0x4bfe37; continue; } // 4bfdf8: je 0x4bfe37
        pc = 0x4bfdfa; continue;
      case 0x4bfdfa:
        R.eax = (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) << 24 >> 24)) | 0; // 4bfdfa: movsx eax, byte ptr [esp + 0x10]
        R.ecx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 4bfdff: movsx ecx, byte ptr [esp + 0x12]
        R.edx = (((R.esp + 0x78) | 0)) | 0; // 4bfe04: lea edx, [esp + 0x78]
        R.push((R.edx >>> 0)); // 4bfe08: push edx
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 4bfe09: lea edx, [esp + 0x18]
        R.push((R.edx >>> 0)); // 4bfe0d: push edx
        R.push((R.eax >>> 0)); // 4bfe0e: push eax
        R.push((R.eax >>> 0)); // 4bfe0f: push eax
        R.eax = (R.m.u32(((R.esp + 0x364) | 0) >>> 0)) | 0; // 4bfe10: mov eax, dword ptr [esp + 0x364]
        R.push((R.ecx >>> 0)); // 4bfe17: push ecx
        R.push((R.ecx >>> 0)); // 4bfe18: push ecx
        R.push(0x9a7c68); // 4bfe19: push 0x9a7c68
        R.push((R.eax >>> 0)); // 4bfe1e: push eax
        R.call(0x66f4e0, { n: 8, thisEcx: false, calleeClean: false }); // 4bfe1f: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 4bfe24: add esp, 0x20
        R.eax = (0x1) | 0; // 4bfe27: mov eax, 1
        R.edi = (R.pop()) | 0; // 4bfe2c: pop edi
        R.esi = (R.pop()) | 0; // 4bfe2d: pop esi
        R.ebp = (R.pop()) | 0; // 4bfe2e: pop ebp
        R.ebx = (R.pop()) | 0; // 4bfe2f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x330, 32)) | 0; // 4bfe30: add esp, 0x330
        return R.ret(0); // 4bfe36: ret 
      case 0x4bfe37:
        R.edi = (((R.esp + 0x14) | 0)) | 0; // 4bfe37: lea edi, [esp + 0x14]
        pc = 0x4bfe8e; continue; // 4bfe3b: jmp 0x4bfe8e
      case 0x4bfe3d:
        R.logic(((R.ebx >>> 0) & 0xffff) & ((R.ebx >>> 0) & 0xffff), 16); // 4bfe3d: test bx, bx
        if (R.zf) { pc = 0x4bfec0; continue; } // 4bfe40: je 0x4bfec0
        pc = 0x4bfe42; continue;
      case 0x4bfe42:
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 4bfe42: test si, si
        if (R.zf) { pc = 0x4bfe87; continue; } // 4bfe45: je 0x4bfe87
        pc = 0x4bfe47; continue;
      case 0x4bfe47:
        R.eax = (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) << 24 >> 24)) | 0; // 4bfe47: movsx eax, byte ptr [esp + 0x10]
        R.ecx = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 4bfe4c: movsx ecx, byte ptr [esp + 0x11]
        R.edx = (((R.esp + 0x78) | 0)) | 0; // 4bfe51: lea edx, [esp + 0x78]
        R.push((R.edx >>> 0)); // 4bfe55: push edx
        R.edx = (((R.esp + 0xe0) | 0)) | 0; // 4bfe56: lea edx, [esp + 0xe0]
        R.push((R.edx >>> 0)); // 4bfe5d: push edx
        R.push((R.eax >>> 0)); // 4bfe5e: push eax
        R.push((R.eax >>> 0)); // 4bfe5f: push eax
        R.eax = (R.m.u32(((R.esp + 0x364) | 0) >>> 0)) | 0; // 4bfe60: mov eax, dword ptr [esp + 0x364]
        R.push((R.ecx >>> 0)); // 4bfe67: push ecx
        R.push((R.ecx >>> 0)); // 4bfe68: push ecx
        R.push(0x9a7c44); // 4bfe69: push 0x9a7c44
        R.push((R.eax >>> 0)); // 4bfe6e: push eax
        R.call(0x66f4e0, { n: 8, thisEcx: false, calleeClean: false }); // 4bfe6f: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 4bfe74: add esp, 0x20
        R.eax = (0x1) | 0; // 4bfe77: mov eax, 1
        R.edi = (R.pop()) | 0; // 4bfe7c: pop edi
        R.esi = (R.pop()) | 0; // 4bfe7d: pop esi
        R.ebp = (R.pop()) | 0; // 4bfe7e: pop ebp
        R.ebx = (R.pop()) | 0; // 4bfe7f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x330, 32)) | 0; // 4bfe80: add esp, 0x330
        return R.ret(0); // 4bfe86: ret 
      case 0x4bfe87:
        R.edi = (((R.esp + 0xdc) | 0)) | 0; // 4bfe87: lea edi, [esp + 0xdc]
        pc = 0x4bfe8e; continue;
      case 0x4bfe8e:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 4bfe8e: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4bfe91: xor eax, eax
        R.str('repne scasb'); // 4bfe93: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 4bfe95: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 4bfe97: sub edi, ecx
        R.eax = (0x1) | 0; // 4bfe99: mov eax, 1
        R.edx = ((R.ecx >>> 0)) | 0; // 4bfe9e: mov edx, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 4bfea0: mov esi, edi
        R.edi = (R.m.u32(((R.esp + 0x354) | 0) >>> 0)) | 0; // 4bfea2: mov edi, dword ptr [esp + 0x354]
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 4bfea9: shr ecx, 2
        R.str('rep movsd'); // 4bfeac: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 4bfeae: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 4bfeb0: and ecx, 3
        R.str('rep movsb'); // 4bfeb3: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 4bfeb5: pop edi
        R.esi = (R.pop()) | 0; // 4bfeb6: pop esi
        R.ebp = (R.pop()) | 0; // 4bfeb7: pop ebp
        R.ebx = (R.pop()) | 0; // 4bfeb8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x330, 32)) | 0; // 4bfeb9: add esp, 0x330
        return R.ret(0); // 4bfebf: ret 
      case 0x4bfec0:
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 4bfec0: test si, si
        if (R.zf) { pc = 0x4bfeeb; continue; } // 4bfec3: je 0x4bfeeb
        pc = 0x4bfec5; continue;
      case 0x4bfec5:
        R.edi = (((R.esp + 0x78) | 0)) | 0; // 4bfec5: lea edi, [esp + 0x78]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 4bfec9: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4bfecc: xor eax, eax
        R.str('repne scasb'); // 4bfece: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 4bfed0: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 4bfed2: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 4bfed4: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 4bfed6: mov esi, edi
        R.edi = (R.m.u32(((R.esp + 0x354) | 0) >>> 0)) | 0; // 4bfed8: mov edi, dword ptr [esp + 0x354]
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 4bfedf: shr ecx, 2
        R.str('rep movsd'); // 4bfee2: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 4bfee4: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 4bfee6: and ecx, 3
        R.str('rep movsb'); // 4bfee9: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x4bfeeb; continue;
      case 0x4bfeeb:
        R.edi = (R.pop()) | 0; // 4bfeeb: pop edi
        R.esi = (R.pop()) | 0; // 4bfeec: pop esi
        R.ebp = (R.pop()) | 0; // 4bfeed: pop ebp
        R.eax = (0x1) | 0; // 4bfeee: mov eax, 1
        R.ebx = (R.pop()) | 0; // 4bfef3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x330, 32)) | 0; // 4bfef4: add esp, 0x330
        return R.ret(0); // 4bfefa: ret 
      case 0x4bfefb:
        R.ecx = (((R.esp + 0x130) | 0)) | 0; // 4bfefb: lea ecx, [esp + 0x130]
        R.edx = (((R.esp + 0x230) | 0)) | 0; // 4bff02: lea edx, [esp + 0x230]
        R.push((R.ecx >>> 0)); // 4bff09: push ecx
        R.push((R.edx >>> 0)); // 4bff0a: push edx
        R.push(0x0); // 4bff0b: push 0
        R.push(0x0); // 4bff0d: push 0
        R.push(0x99ec20); // 4bff0f: push 0x99ec20
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4bff14: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4bff19: add esp, 0x14
        R.eax = (((R.esp + 0x130) | 0)) | 0; // 4bff1c: lea eax, [esp + 0x130]
        R.ecx = (((R.esp + 0x230) | 0)) | 0; // 4bff23: lea ecx, [esp + 0x230]
        R.push(0x25af); // 4bff2a: push 0x25af
        R.push((R.eax >>> 0)); // 4bff2f: push eax
        R.push((R.ecx >>> 0)); // 4bff30: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4bff31: call 0x90d130
        R.push((R.eax >>> 0)); // 4bff36: push eax
        R.push(0x9870e8); // 4bff37: push 0x9870e8
        R.push(0xae24d0); // 4bff3c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4bff41: call 0x944c9f
        R.push(0x0); // 4bff46: push 0
        R.push(0xae24d0); // 4bff48: push 0xae24d0
        R.push(0x9870e0); // 4bff4d: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4bff52: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4bff57: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 4bff5a: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4bff64: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x330, 32)) | 0; // 4bff66: add esp, 0x330
        return R.ret(0); // 4bff6c: ret 
      default: throw new Error(`f_4bfa30: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
