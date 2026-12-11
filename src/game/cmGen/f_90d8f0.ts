// 0x90d8f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b900=1, 5409b0=1, 55d270=4tc, 62c400=1tc, 7757d0=5tc, 896c60=4tc, 90e020=1c, 9452ca=1t, 945501=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_90d8f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x90d8f0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x90d8f0:
        R.esp = (R.sub((R.esp >>> 0), 0x10, 32)) | 0; // 90d8f0: sub esp, 0x10
        R.push((R.ebx >>> 0)); // 90d8f3: push ebx
        R.push((R.ebp >>> 0)); // 90d8f4: push ebp
        R.push((R.esi >>> 0)); // 90d8f5: push esi
        R.push((R.edi >>> 0)); // 90d8f6: push edi
        R.edi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 90d8f7: mov edi, dword ptr [esp + 0x24]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 90d8fb: mov dword ptr [esp + 0x1c], ecx
        R.push((R.edi >>> 0)); // 90d8ff: push edi
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, 0x0); // 90d900: mov byte ptr [esp + 0x16], 0
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, 0x0); // 90d905: mov byte ptr [esp + 0x17], 0
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, 0x0); // 90d90a: mov byte ptr [esp + 0x15], 0
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 90d90f: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 90d914: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90d917: test eax, eax
        if (R.zf) { pc = 0x90d937; continue; } // 90d919: je 0x90d937
        pc = 0x90d91b; continue;
      case 0x90d91b:
        R.push((R.edi >>> 0)); // 90d91b: push edi
        R.call(0x5409b0, { n: 1, thisEcx: false, calleeClean: false }); // 90d91c: call 0x5409b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 90d921: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90d924: test eax, eax
        if (!R.zf) { pc = 0x90d937; continue; } // 90d926: jne 0x90d937
        pc = 0x90d928; continue;
      case 0x90d928:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x1); // 90d928: mov dword ptr [esp + 0x18], 1
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, 0x1); // 90d930: mov byte ptr [esp + 0x24], 1
        pc = 0x90d944; continue; // 90d935: jmp 0x90d944
      case 0x90d937:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 90d937: mov dword ptr [esp + 0x18], 0
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, 0x0); // 90d93f: mov byte ptr [esp + 0x24], 0
        pc = 0x90d944; continue;
      case 0x90d944:
        R.push(0x1); // 90d944: push 1
        R.push(0x8); // 90d946: push 8
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 90d948: call 0x945501
        R.ebp = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 90d94d: mov ebp, dword ptr [esp + 0x34]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 90d951: add esp, 8
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 90d954: mov dword ptr [esp + 0x14], eax
        R.esi = (((R.edi + 0xd7) | 0)) | 0; // 90d958: lea esi, [edi + 0xd7]
        R.ebx = (0x32) | 0; // 90d95e: mov ebx, 0x32
        pc = 0x90d963; continue;
      case 0x90d963:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 90d963: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90d965: test eax, eax
        if (R.zf) { pc = 0x90da5a; continue; } // 90d967: je 0x90da5a
        pc = 0x90d96d; continue;
      case 0x90d96d:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 90d96d: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 90d96f: mov edx, dword ptr [0xae2364]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 90d975: cmp ecx, edx
        if (R.cL) { pc = 0x90d9a8; continue; } // 90d977: jl 0x90d9a8
        pc = 0x90d979; continue;
      case 0x90d979:
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 90d979: mov ecx, dword ptr [0xde1d08]
        R.push(0x1); // 90d97f: push 1
        R.push(0x1); // 90d981: push 1
        R.push((R.eax >>> 0)); // 90d983: push eax
        R.push((R.edi >>> 0)); // 90d984: push edi
        R.call(0x896c60, { n: 4, thisEcx: true, calleeClean: true }); // 90d985: call 0x896c60
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 90d98a: mov edx, dword ptr [esi]
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 90d98c: mov ecx, dword ptr [0xde1d08]
        R.push(0x1); // 90d992: push 1
        R.push(0x0); // 90d994: push 0
        R.push((R.edx >>> 0)); // 90d996: push edx
        R.push((R.edi >>> 0)); // 90d997: push edi
        R.call(0x896c60, { n: 4, thisEcx: true, calleeClean: true }); // 90d998: call 0x896c60
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 90d99d: mov dword ptr [esi], 0
        pc = 0x90da5a; continue; // 90d9a3: jmp 0x90da5a
      case 0x90d9a8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90d9a8: mov cl, byte ptr [esp + 0x13]
        R.push(0x0); // 90d9ac: push 0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 90d9ae: inc cl
        R.push(0x0); // 90d9b0: push 0
        R.push((R.edi >>> 0)); // 90d9b2: push edi
        R.m.w8(((R.esp + 0x1f) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 90d9b3: mov byte ptr [esp + 0x1f], cl
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 90d9b7: mov ecx, dword ptr [0xb74318]
        R.push(0xae2c90); // 90d9bd: push 0xae2c90
        R.push((R.eax >>> 0)); // 90d9c2: push eax
        R.call(0x7757d0, { n: 5, thisEcx: true, calleeClean: true }); // 90d9c3: call 0x7757d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90d9c8: test eax, eax
        if (!R.zf) { pc = 0x90da5a; continue; } // 90d9ca: jne 0x90da5a
        pc = 0x90d9d0; continue;
      case 0x90d9d0:
        R.push((R.edi >>> 0)); // 90d9d0: push edi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 90d9d1: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 90d9d6: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90d9d9: test eax, eax
        if (!R.zf) { pc = 0x90d9e4; continue; } // 90d9db: jne 0x90d9e4
        pc = 0x90d9dd; continue;
      case 0x90d9dd:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 90d9dd: mov eax, dword ptr [esi]
        R.sub(R.m.u32(((R.eax + 0x39) | 0) >>> 0), (R.edi >>> 0), 32); // 90d9df: cmp dword ptr [eax + 0x39], edi
        if (!R.zf) { pc = 0x90da5a; continue; } // 90d9e2: jne 0x90da5a
        pc = 0x90d9e4; continue;
      case 0x90d9e4:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 90d9e4: mov eax, dword ptr [esp + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90d9e8: test eax, eax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 90d9ea: mov eax, dword ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90d9ec: mov cl, byte ptr [eax + 0x5e]
        if (R.zf) { pc = 0x90d9f8; continue; } // 90d9ef: je 0x90d9f8
        pc = 0x90d9f1; continue;
      case 0x90d9f1:
        R.logic(((R.ecx >>> 0) & 0xff) & 0x4, 8); // 90d9f1: test cl, 4
        if (R.zf) { pc = 0x90da01; continue; } // 90d9f4: je 0x90da01
        pc = 0x90d9f6; continue;
      case 0x90d9f6:
        pc = 0x90d9fd; continue; // 90d9f6: jmp 0x90d9fd
      case 0x90d9f8:
        R.logic(((R.ecx >>> 0) & 0xff) & 0x1, 8); // 90d9f8: test cl, 1
        if (R.zf) { pc = 0x90da01; continue; } // 90d9fb: je 0x90da01
        pc = 0x90d9fd; continue;
      case 0x90d9fd:
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x11) | 0) >>> 0), 1, 8)); // 90d9fd: inc byte ptr [esp + 0x11]
        pc = 0x90da01; continue;
      case 0x90da01:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 90da01: mov ecx, dword ptr [0xb63d28]
        R.push((R.eax >>> 0)); // 90da07: push eax
        R.call(0x62c400, { n: 1, thisEcx: true, calleeClean: true }); // 90da08: call 0x62c400
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 90da0d: cmp al, 2
        if (R.zf) { pc = 0x90da5a; continue; } // 90da0f: je 0x90da5a
        pc = 0x90da11; continue;
      case 0x90da11:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 90da11: test ebp, ebp
        if (R.zf) { pc = 0x90da35; continue; } // 90da13: je 0x90da35
        pc = 0x90da15; continue;
      case 0x90da15:
        R.sub(R.m.u32(((R.ebp) | 0) >>> 0), 0xfffffffe, 32); // 90da15: cmp dword ptr [ebp], -2
        if (R.zf) { pc = 0x90da35; continue; } // 90da19: je 0x90da35
        pc = 0x90da1b; continue;
      case 0x90da1b:
        R.ecx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 90da1b: mov ecx, dword ptr [ebp + 0x14]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 90da1e: mov edx, dword ptr [esi]
        R.push(0x0); // 90da20: push 0
        R.push(0x1); // 90da22: push 1
        R.push((R.ecx >>> 0)); // 90da24: push ecx
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 90da25: mov ecx, dword ptr [0xae28f0]
        R.push((R.edx >>> 0)); // 90da2b: push edx
        R.call(0x55d270, { n: 4, thisEcx: true, calleeClean: true }); // 90da2c: call 0x55d270
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90da31: test eax, eax
        if (!R.zf) { pc = 0x90da5a; continue; } // 90da33: jne 0x90da5a
        pc = 0x90da35; continue;
      case 0x90da35:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 90da35: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 90da37: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.eax >>> 0)); // 90da3b: push eax
        R.call(0x90e020, { n: 1, thisEcx: false, calleeClean: true }); // 90da3c: call 0x90e020
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 90da41: cmp al, 0xff
        if (R.zf) { pc = 0x90da56; continue; } // 90da43: je 0x90da56
        pc = 0x90da45; continue;
      case 0x90da45:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 90da45: mov edx, dword ptr [esp + 0x14]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 90da49: movsx ecx, al
        R.eax = (((R.ecx + R.edx) | 0)) | 0; // 90da4c: lea eax, [ecx + edx]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90da4f: mov cl, byte ptr [ecx + edx]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 90da52: inc cl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 90da54: mov byte ptr [eax], cl
        pc = 0x90da56; continue;
      case 0x90da56:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x12) | 0) >>> 0), 1, 8)); // 90da56: inc byte ptr [esp + 0x12]
        pc = 0x90da5a; continue;
      case 0x90da5a:
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 90da5a: add esi, 4
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 90da5d: dec ebx
        if (!R.zf) { pc = 0x90d963; continue; } // 90da5e: jne 0x90d963
        pc = 0x90da64; continue;
      case 0x90da64:
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 90da64: mov ecx, dword ptr [esp + 0x30]
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 90da68: mov esi, dword ptr [esp + 0x14]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 90da6c: test ecx, ecx
        if (R.zf) { pc = 0x90da72; continue; } // 90da6e: je 0x90da72
        pc = 0x90da70; continue;
      case 0x90da70:
        R.m.w32(((R.ecx) | 0) >>> 0, (R.esi >>> 0)); // 90da70: mov dword ptr [ecx], esi
        pc = 0x90da72; continue;
      case 0x90da72:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 90da72: mov eax, dword ptr [esp + 0x34]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90da76: test eax, eax
        if (R.zf) { pc = 0x90da80; continue; } // 90da78: je 0x90da80
        pc = 0x90da7a; continue;
      case 0x90da7a:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90da7a: mov dl, byte ptr [esp + 0x12]
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 90da7e: mov byte ptr [eax], dl
        pc = 0x90da80; continue;
      case 0x90da80:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 90da80: mov eax, dword ptr [esp + 0x38]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90da84: test eax, eax
        if (R.zf) { pc = 0x90da8e; continue; } // 90da86: je 0x90da8e
        pc = 0x90da88; continue;
      case 0x90da88:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90da88: mov dl, byte ptr [esp + 0x13]
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 90da8c: mov byte ptr [eax], dl
        pc = 0x90da8e; continue;
      case 0x90da8e:
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 90da8e: mov eax, dword ptr [esp + 0x3c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90da92: test eax, eax
        if (R.zf) { pc = 0x90da9c; continue; } // 90da94: je 0x90da9c
        pc = 0x90da96; continue;
      case 0x90da96:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90da96: mov dl, byte ptr [esp + 0x11]
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 90da9a: mov byte ptr [eax], dl
        pc = 0x90da9c; continue;
      case 0x90da9c:
        R.sub(R.m.u8(((R.esp + 0x12) | 0) >>> 0), 0x1e, 8); // 90da9c: cmp byte ptr [esp + 0x12], 0x1e
        if (R.cL) { pc = 0x90dab9; continue; } // 90daa1: jl 0x90dab9
        pc = 0x90daa3; continue;
      case 0x90daa3:
        R.eax = (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) << 24 >> 24)) | 0; // 90daa3: movsx eax, byte ptr [esp + 0x24]
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 90daa8: mov edi, dword ptr [esp + 0x1c]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90daac: mov dl, byte ptr [esi]
        R.sub(((R.edx >>> 0) & 0xff), R.m.u8(((R.edi + R.eax * 8) | 0) >>> 0), 8); // 90daae: cmp dl, byte ptr [edi + eax*8]
        if (R.cL) { pc = 0x90dab9; continue; } // 90dab1: jl 0x90dab9
        pc = 0x90dab3; continue;
      case 0x90dab3:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 90dab3: test ecx, ecx
        if (!R.zf) { pc = 0x90dac6; continue; } // 90dab5: jne 0x90dac6
        pc = 0x90dab7; continue;
      case 0x90dab7:
        pc = 0x90dabd; continue; // 90dab7: jmp 0x90dabd
      case 0x90dab9:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 90dab9: test ecx, ecx
        if (!R.zf) { pc = 0x90dac6; continue; } // 90dabb: jne 0x90dac6
        pc = 0x90dabd; continue;
      case 0x90dabd:
        R.push((R.esi >>> 0)); // 90dabd: push esi
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 90dabe: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 90dac3: add esp, 4
        pc = 0x90dac6; continue;
      case 0x90dac6:
        R.edi = (R.pop()) | 0; // 90dac6: pop edi
        R.esi = (R.pop()) | 0; // 90dac7: pop esi
        R.ebp = (R.pop()) | 0; // 90dac8: pop ebp
        R.eax = (0x1) | 0; // 90dac9: mov eax, 1
        R.ebx = (R.pop()) | 0; // 90dace: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 90dacf: add esp, 0x10
        return R.ret(7); // 90dad2: ret 0x1c
      default: throw new Error(`f_90d8f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
