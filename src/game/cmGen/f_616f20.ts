// 0x616f20 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 545a60=2, 5e8290=9, 66f4d0=0, 66f4e0=2, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_616f20(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x616f20;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x616f20:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 616f20: mov al, byte ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 616f24: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 616f2a: push ebx
        R.push((R.ebp >>> 0)); // 616f2b: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 616f2c: mov ebp, dword ptr [esp + 0x210]
        R.push((R.esi >>> 0)); // 616f33: push esi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 616f34: xor esi, esi
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 616f36: cmp al, 1
        R.push((R.edi >>> 0)); // 616f38: push edi
        R.m.w8(((R.ebp) | 0) >>> 0, 0x0); // 616f39: mov byte ptr [ebp], 0
        if (R.cL) { pc = 0x6176f6; continue; } // 616f3d: jl 0x6176f6
        pc = 0x616f43; continue;
      case 0x616f43:
        R.sub(((R.eax >>> 0) & 0xff), 0xe, 8); // 616f43: cmp al, 0xe
        if (!R.cLE) { pc = 0x6176f6; continue; } // 616f45: jg 0x6176f6
        pc = 0x616f4b; continue;
      case 0x616f4b:
        R.sub((R.ebp >>> 0), (R.esi >>> 0), 32); // 616f4b: cmp ebp, esi
        if (R.zf) { pc = 0x6176f6; continue; } // 616f4d: je 0x6176f6
        pc = 0x616f53; continue;
      case 0x616f53:
        R.sub(R.m.u16(((R.esp + 0x21c) | 0) >>> 0), 0x64, 16); // 616f53: cmp word ptr [esp + 0x21c], 0x64
        if (R.cL) { pc = 0x6176f6; continue; } // 616f5c: jl 0x6176f6
        pc = 0x616f62; continue;
      case 0x616f62:
        R.ebx = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 616f62: mov ebx, dword ptr [esp + 0x220]
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 616f69: cmp bl, 0xff
        if (R.zf) { pc = 0x61704e; continue; } // 616f6c: je 0x61704e
        pc = 0x616f72; continue;
      case 0x616f72:
        R.call(0x66f4d0, { n: 0, thisEcx: false, calleeClean: false }); // 616f72: call 0x66f4d0
        R.sub((R.eax >>> 0), 0x4, 32); // 616f77: cmp eax, 4
        if (!R.zf) { pc = 0x616fa0; continue; } // 616f7a: jne 0x616fa0
        pc = 0x616f7c; continue;
      case 0x616f7c:
        R.push((R.eax >>> 0)); // 616f7c: push eax
        R.push((R.ebx >>> 0)); // 616f7d: push ebx
        R.call(0x545a60, { n: 2, thisEcx: false, calleeClean: false }); // 616f7e: call 0x545a60
        R.ecx = (((R.m.u8(((R.esp + 0x21c) | 0) >>> 0)) << 24 >> 24)) | 0; // 616f83: movsx ecx, byte ptr [esp + 0x21c]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 616f8b: movsx edx, al
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 616f8e: add esp, 8
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 616f91: lea eax, [edx + ecx*4]
        R.edi = (R.m.u32(((R.eax * 4 + 0x9d0518) | 0) >>> 0)) | 0; // 616f94: mov edi, dword ptr [eax*4 + 0x9d0518]
        pc = 0x617021; continue; // 616f9b: jmp 0x617021
      case 0x616fa0:
        R.call(0x66f4d0, { n: 0, thisEcx: false, calleeClean: false }); // 616fa0: call 0x66f4d0
        R.sub((R.eax >>> 0), 0x5, 32); // 616fa5: cmp eax, 5
        if (!R.zf) { pc = 0x616ff8; continue; } // 616fa8: jne 0x616ff8
        pc = 0x616faa; continue;
      case 0x616faa:
        R.push((R.eax >>> 0)); // 616faa: push eax
        R.push((R.ebx >>> 0)); // 616fab: push ebx
        R.call(0x545a60, { n: 2, thisEcx: false, calleeClean: false }); // 616fac: call 0x545a60
        R.ecx = (((R.m.u8(((R.esp + 0x21c) | 0) >>> 0)) << 24 >> 24)) | 0; // 616fb1: movsx ecx, byte ptr [esp + 0x21c]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 616fb9: movsx edx, al
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 616fbc: lea ecx, [ecx + ecx*4]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 616fbf: xor eax, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 616fc1: add ecx, edx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 616fc3: add esp, 8
        R.edi = (R.m.u32(((R.ecx * 4 + 0x9d06d4) | 0) >>> 0)) | 0; // 616fc6: mov edi, dword ptr [ecx*4 + 0x9d06d4]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 616fcd: or ecx, 0xffffffff
        R.str('repne scasb'); // 616fd0: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 616fd2: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 616fd4: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 616fd6: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 616fd8: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 616fda: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 616fdc: shr ecx, 2
        R.str('rep movsd'); // 616fdf: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 616fe1: mov ecx, eax
        R.eax = (0x1) | 0; // 616fe3: mov eax, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 616fe8: and ecx, 3
        R.str('rep movsb'); // 616feb: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 616fed: pop edi
        R.esi = (R.pop()) | 0; // 616fee: pop esi
        R.ebp = (R.pop()) | 0; // 616fef: pop ebp
        R.ebx = (R.pop()) | 0; // 616ff0: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 616ff1: add esp, 0x200
        return R.ret(0); // 616ff7: ret 
      case 0x616ff8:
        R.call(0x66f4d0, { n: 0, thisEcx: false, calleeClean: false }); // 616ff8: call 0x66f4d0
        R.sub((R.eax >>> 0), 0x9, 32); // 616ffd: cmp eax, 9
        if (!R.zf) { pc = 0x61704e; continue; } // 617000: jne 0x61704e
        pc = 0x617002; continue;
      case 0x617002:
        R.push((R.eax >>> 0)); // 617002: push eax
        R.push((R.ebx >>> 0)); // 617003: push ebx
        R.call(0x545a60, { n: 2, thisEcx: false, calleeClean: false }); // 617004: call 0x545a60
        R.ecx = (((R.m.u8(((R.esp + 0x21c) | 0) >>> 0)) << 24 >> 24)) | 0; // 617009: movsx ecx, byte ptr [esp + 0x21c]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 617011: movsx edx, al
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 617014: add esp, 8
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 617017: lea eax, [edx + ecx*4]
        R.edi = (R.m.u32(((R.eax * 4 + 0x9d05f8) | 0) >>> 0)) | 0; // 61701a: mov edi, dword ptr [eax*4 + 0x9d05f8]
        pc = 0x617021; continue;
      case 0x617021:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 617021: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 617024: xor eax, eax
        R.str('repne scasb'); // 617026: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 617028: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 61702a: sub edi, ecx
        R.eax = (0x1) | 0; // 61702c: mov eax, 1
        R.edx = ((R.ecx >>> 0)) | 0; // 617031: mov edx, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 617033: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 617035: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 617037: shr ecx, 2
        R.str('rep movsd'); // 61703a: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 61703c: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 61703e: and ecx, 3
        R.str('rep movsb'); // 617041: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 617043: pop edi
        R.esi = (R.pop()) | 0; // 617044: pop esi
        R.ebp = (R.pop()) | 0; // 617045: pop ebp
        R.ebx = (R.pop()) | 0; // 617046: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 617047: add esp, 0x200
        return R.ret(0); // 61704d: ret 
      case 0x61704e:
        R.call(0x66f4d0, { n: 0, thisEcx: false, calleeClean: false }); // 61704e: call 0x66f4d0
        R.sub((R.eax >>> 0), 0x5, 32); // 617053: cmp eax, 5
        if (R.zf) { pc = 0x617313; continue; } // 617056: je 0x617313
        pc = 0x61705c; continue;
      case 0x61705c:
        R.call(0x66f4d0, { n: 0, thisEcx: false, calleeClean: false }); // 61705c: call 0x66f4d0
        R.sub((R.eax >>> 0), 0x2, 32); // 617061: cmp eax, 2
        if (R.zf) { pc = 0x617313; continue; } // 617064: je 0x617313
        pc = 0x61706a; continue;
      case 0x61706a:
        R.call(0x66f4d0, { n: 0, thisEcx: false, calleeClean: false }); // 61706a: call 0x66f4d0
        R.sub((R.eax >>> 0), 0x4, 32); // 61706f: cmp eax, 4
        if (R.zf) { pc = 0x617313; continue; } // 617072: je 0x617313
        pc = 0x617078; continue;
      case 0x617078:
        R.call(0x66f4d0, { n: 0, thisEcx: false, calleeClean: false }); // 617078: call 0x66f4d0
        R.sub((R.eax >>> 0), 0x9, 32); // 61707d: cmp eax, 9
        if (R.zf) { pc = 0x617313; continue; } // 617080: je 0x617313
        pc = 0x617086; continue;
      case 0x617086:
        R.eax = (((R.m.u8(((R.esp + 0x214) | 0) >>> 0)) << 24 >> 24)) | 0; // 617086: movsx eax, byte ptr [esp + 0x214]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 61708e: dec eax
        R.sub((R.eax >>> 0), 0xd, 32); // 61708f: cmp eax, 0xd
        if (!R.cBE) { pc = 0x6172e0; continue; } // 617092: ja 0x6172e0
        pc = 0x617098; continue;
      case 0x617098:
        pc = [0x61709f, 0x6170c6, 0x6170ed, 0x617133, 0x61715a, 0x617181, 0x6171a8, 0x6171cf, 0x6171f6, 0x61721d, 0x617244, 0x61726b, 0x617292, 0x6172b9][R.eax >>> 0]; continue; // 617098: jmp dword ptr [eax*4 + 0x617704]
      case 0x61709f:
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 61709f: cmp bl, 0xff
        if (R.zf) { pc = 0x61734f; continue; } // 6170a2: je 0x61734f
        pc = 0x6170a8; continue;
      case 0x6170a8:
        R.push(0x9e20bc); // 6170a8: push 0x9e20bc
        R.push((R.ebp >>> 0)); // 6170ad: push ebp
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 6170ae: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6170b3: add esp, 8
        R.eax = (0x1) | 0; // 6170b6: mov eax, 1
        R.edi = (R.pop()) | 0; // 6170bb: pop edi
        R.esi = (R.pop()) | 0; // 6170bc: pop esi
        R.ebp = (R.pop()) | 0; // 6170bd: pop ebp
        R.ebx = (R.pop()) | 0; // 6170be: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 6170bf: add esp, 0x200
        return R.ret(0); // 6170c5: ret 
      case 0x6170c6:
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 6170c6: cmp bl, 0xff
        if (R.zf) { pc = 0x617390; continue; } // 6170c9: je 0x617390
        pc = 0x6170cf; continue;
      case 0x6170cf:
        R.push(0x9e20b4); // 6170cf: push 0x9e20b4
        R.push((R.ebp >>> 0)); // 6170d4: push ebp
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 6170d5: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6170da: add esp, 8
        R.eax = (0x1) | 0; // 6170dd: mov eax, 1
        R.edi = (R.pop()) | 0; // 6170e2: pop edi
        R.esi = (R.pop()) | 0; // 6170e3: pop esi
        R.ebp = (R.pop()) | 0; // 6170e4: pop ebp
        R.ebx = (R.pop()) | 0; // 6170e5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 6170e6: add esp, 0x200
        return R.ret(0); // 6170ec: ret 
      case 0x6170ed:
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 6170ed: cmp bl, 0xff
        R.push(0xad9c64); // 6170f0: push 0xad9c64
        if (R.zf) { pc = 0x617115; continue; } // 6170f5: je 0x617115
        pc = 0x6170f7; continue;
      case 0x6170f7:
        R.push(0x9e2080); // 6170f7: push 0x9e2080
        R.push((R.ebp >>> 0)); // 6170fc: push ebp
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 6170fd: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 617102: add esp, 0xc
        R.eax = (0x1) | 0; // 617105: mov eax, 1
        R.edi = (R.pop()) | 0; // 61710a: pop edi
        R.esi = (R.pop()) | 0; // 61710b: pop esi
        R.ebp = (R.pop()) | 0; // 61710c: pop ebp
        R.ebx = (R.pop()) | 0; // 61710d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 61710e: add esp, 0x200
        return R.ret(0); // 617114: ret 
      case 0x617115:
        R.push(0x9e2054); // 617115: push 0x9e2054
        R.push((R.ebp >>> 0)); // 61711a: push ebp
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 61711b: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 617120: add esp, 0xc
        R.eax = (0x1) | 0; // 617123: mov eax, 1
        R.edi = (R.pop()) | 0; // 617128: pop edi
        R.esi = (R.pop()) | 0; // 617129: pop esi
        R.ebp = (R.pop()) | 0; // 61712a: pop ebp
        R.ebx = (R.pop()) | 0; // 61712b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 61712c: add esp, 0x200
        return R.ret(0); // 617132: ret 
      case 0x617133:
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 617133: cmp bl, 0xff
        if (R.zf) { pc = 0x6173f2; continue; } // 617136: je 0x6173f2
        pc = 0x61713c; continue;
      case 0x61713c:
        R.push(0x9e2040); // 61713c: push 0x9e2040
        R.push((R.ebp >>> 0)); // 617141: push ebp
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 617142: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 617147: add esp, 8
        R.eax = (0x1) | 0; // 61714a: mov eax, 1
        R.edi = (R.pop()) | 0; // 61714f: pop edi
        R.esi = (R.pop()) | 0; // 617150: pop esi
        R.ebp = (R.pop()) | 0; // 617151: pop ebp
        R.ebx = (R.pop()) | 0; // 617152: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 617153: add esp, 0x200
        return R.ret(0); // 617159: ret 
      case 0x61715a:
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 61715a: cmp bl, 0xff
        if (R.zf) { pc = 0x617433; continue; } // 61715d: je 0x617433
        pc = 0x617163; continue;
      case 0x617163:
        R.push(0x9e202c); // 617163: push 0x9e202c
        R.push((R.ebp >>> 0)); // 617168: push ebp
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 617169: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 61716e: add esp, 8
        R.eax = (0x1) | 0; // 617171: mov eax, 1
        R.edi = (R.pop()) | 0; // 617176: pop edi
        R.esi = (R.pop()) | 0; // 617177: pop esi
        R.ebp = (R.pop()) | 0; // 617178: pop ebp
        R.ebx = (R.pop()) | 0; // 617179: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 61717a: add esp, 0x200
        return R.ret(0); // 617180: ret 
      case 0x617181:
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 617181: cmp bl, 0xff
        if (R.zf) { pc = 0x617474; continue; } // 617184: je 0x617474
        pc = 0x61718a; continue;
      case 0x61718a:
        R.push(0x9e2018); // 61718a: push 0x9e2018
        R.push((R.ebp >>> 0)); // 61718f: push ebp
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 617190: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 617195: add esp, 8
        R.eax = (0x1) | 0; // 617198: mov eax, 1
        R.edi = (R.pop()) | 0; // 61719d: pop edi
        R.esi = (R.pop()) | 0; // 61719e: pop esi
        R.ebp = (R.pop()) | 0; // 61719f: pop ebp
        R.ebx = (R.pop()) | 0; // 6171a0: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 6171a1: add esp, 0x200
        return R.ret(0); // 6171a7: ret 
      case 0x6171a8:
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 6171a8: cmp bl, 0xff
        if (R.zf) { pc = 0x6174b5; continue; } // 6171ab: je 0x6174b5
        pc = 0x6171b1; continue;
      case 0x6171b1:
        R.push(0x9e2008); // 6171b1: push 0x9e2008
        R.push((R.ebp >>> 0)); // 6171b6: push ebp
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 6171b7: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6171bc: add esp, 8
        R.eax = (0x1) | 0; // 6171bf: mov eax, 1
        R.edi = (R.pop()) | 0; // 6171c4: pop edi
        R.esi = (R.pop()) | 0; // 6171c5: pop esi
        R.ebp = (R.pop()) | 0; // 6171c6: pop ebp
        R.ebx = (R.pop()) | 0; // 6171c7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 6171c8: add esp, 0x200
        return R.ret(0); // 6171ce: ret 
      case 0x6171cf:
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 6171cf: cmp bl, 0xff
        if (R.zf) { pc = 0x6174f6; continue; } // 6171d2: je 0x6174f6
        pc = 0x6171d8; continue;
      case 0x6171d8:
        R.push(0x9e1ff8); // 6171d8: push 0x9e1ff8
        R.push((R.ebp >>> 0)); // 6171dd: push ebp
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 6171de: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6171e3: add esp, 8
        R.eax = (0x1) | 0; // 6171e6: mov eax, 1
        R.edi = (R.pop()) | 0; // 6171eb: pop edi
        R.esi = (R.pop()) | 0; // 6171ec: pop esi
        R.ebp = (R.pop()) | 0; // 6171ed: pop ebp
        R.ebx = (R.pop()) | 0; // 6171ee: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 6171ef: add esp, 0x200
        return R.ret(0); // 6171f5: ret 
      case 0x6171f6:
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 6171f6: cmp bl, 0xff
        if (R.zf) { pc = 0x617537; continue; } // 6171f9: je 0x617537
        pc = 0x6171ff; continue;
      case 0x6171ff:
        R.push(0x9e1fe8); // 6171ff: push 0x9e1fe8
        R.push((R.ebp >>> 0)); // 617204: push ebp
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 617205: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 61720a: add esp, 8
        R.eax = (0x1) | 0; // 61720d: mov eax, 1
        R.edi = (R.pop()) | 0; // 617212: pop edi
        R.esi = (R.pop()) | 0; // 617213: pop esi
        R.ebp = (R.pop()) | 0; // 617214: pop ebp
        R.ebx = (R.pop()) | 0; // 617215: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 617216: add esp, 0x200
        return R.ret(0); // 61721c: ret 
      case 0x61721d:
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 61721d: cmp bl, 0xff
        if (R.zf) { pc = 0x617578; continue; } // 617220: je 0x617578
        pc = 0x617226; continue;
      case 0x617226:
        R.push(0x9e1fe0); // 617226: push 0x9e1fe0
        R.push((R.ebp >>> 0)); // 61722b: push ebp
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 61722c: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 617231: add esp, 8
        R.eax = (0x1) | 0; // 617234: mov eax, 1
        R.edi = (R.pop()) | 0; // 617239: pop edi
        R.esi = (R.pop()) | 0; // 61723a: pop esi
        R.ebp = (R.pop()) | 0; // 61723b: pop ebp
        R.ebx = (R.pop()) | 0; // 61723c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 61723d: add esp, 0x200
        return R.ret(0); // 617243: ret 
      case 0x617244:
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 617244: cmp bl, 0xff
        if (R.zf) { pc = 0x6175b9; continue; } // 617247: je 0x6175b9
        pc = 0x61724d; continue;
      case 0x61724d:
        R.push(0x9e1fd0); // 61724d: push 0x9e1fd0
        R.push((R.ebp >>> 0)); // 617252: push ebp
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 617253: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 617258: add esp, 8
        R.eax = (0x1) | 0; // 61725b: mov eax, 1
        R.edi = (R.pop()) | 0; // 617260: pop edi
        R.esi = (R.pop()) | 0; // 617261: pop esi
        R.ebp = (R.pop()) | 0; // 617262: pop ebp
        R.ebx = (R.pop()) | 0; // 617263: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 617264: add esp, 0x200
        return R.ret(0); // 61726a: ret 
      case 0x61726b:
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 61726b: cmp bl, 0xff
        if (R.zf) { pc = 0x6175fa; continue; } // 61726e: je 0x6175fa
        pc = 0x617274; continue;
      case 0x617274:
        R.push(0x9e1fc0); // 617274: push 0x9e1fc0
        R.push((R.ebp >>> 0)); // 617279: push ebp
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 61727a: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 61727f: add esp, 8
        R.eax = (0x1) | 0; // 617282: mov eax, 1
        R.edi = (R.pop()) | 0; // 617287: pop edi
        R.esi = (R.pop()) | 0; // 617288: pop esi
        R.ebp = (R.pop()) | 0; // 617289: pop ebp
        R.ebx = (R.pop()) | 0; // 61728a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 61728b: add esp, 0x200
        return R.ret(0); // 617291: ret 
      case 0x617292:
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 617292: cmp bl, 0xff
        if (R.zf) { pc = 0x61763b; continue; } // 617295: je 0x61763b
        pc = 0x61729b; continue;
      case 0x61729b:
        R.push(0x9e1fac); // 61729b: push 0x9e1fac
        R.push((R.ebp >>> 0)); // 6172a0: push ebp
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 6172a1: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6172a6: add esp, 8
        R.eax = (0x1) | 0; // 6172a9: mov eax, 1
        R.edi = (R.pop()) | 0; // 6172ae: pop edi
        R.esi = (R.pop()) | 0; // 6172af: pop esi
        R.ebp = (R.pop()) | 0; // 6172b0: pop ebp
        R.ebx = (R.pop()) | 0; // 6172b1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 6172b2: add esp, 0x200
        return R.ret(0); // 6172b8: ret 
      case 0x6172b9:
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 6172b9: cmp bl, 0xff
        if (R.zf) { pc = 0x61767c; continue; } // 6172bc: je 0x61767c
        pc = 0x6172c2; continue;
      case 0x6172c2:
        R.push(0x9e1fa0); // 6172c2: push 0x9e1fa0
        R.push((R.ebp >>> 0)); // 6172c7: push ebp
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 6172c8: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6172cd: add esp, 8
        R.eax = (0x1) | 0; // 6172d0: mov eax, 1
        R.edi = (R.pop()) | 0; // 6172d5: pop edi
        R.esi = (R.pop()) | 0; // 6172d6: pop esi
        R.ebp = (R.pop()) | 0; // 6172d7: pop ebp
        R.ebx = (R.pop()) | 0; // 6172d8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 6172d9: add esp, 0x200
        return R.ret(0); // 6172df: ret 
      case 0x6172e0:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 6172e0: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 6172e4: lea ecx, [esp + 0x110]
        R.push((R.eax >>> 0)); // 6172eb: push eax
        R.push((R.ecx >>> 0)); // 6172ec: push ecx
        R.push((R.esi >>> 0)); // 6172ed: push esi
        R.push((R.esi >>> 0)); // 6172ee: push esi
        R.push(0x9d93cc); // 6172ef: push 0x9d93cc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6172f4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6172f9: add esp, 0x14
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 6172fc: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 617300: lea eax, [esp + 0x110]
        R.push(0x217d); // 617307: push 0x217d
        R.push((R.edx >>> 0)); // 61730c: push edx
        R.push((R.eax >>> 0)); // 61730d: push eax
        pc = 0x6176c8; continue; // 61730e: jmp 0x6176c8
      case 0x617313:
        R.eax = (((R.m.u8(((R.esp + 0x214) | 0) >>> 0)) << 24 >> 24)) | 0; // 617313: movsx eax, byte ptr [esp + 0x214]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 61731b: dec eax
        R.sub((R.eax >>> 0), 0xd, 32); // 61731c: cmp eax, 0xd
        if (!R.cBE) { pc = 0x61769a; continue; } // 61731f: ja 0x61769a
        pc = 0x617325; continue;
      case 0x617325:
        pc = [0x61732c, 0x61736d, 0x6173ae, 0x6173cf, 0x617410, 0x617451, 0x617492, 0x6174d3, 0x617514, 0x617555, 0x617596, 0x6175d7, 0x617618, 0x617659][R.eax >>> 0]; continue; // 617325: jmp dword ptr [eax*4 + 0x61773c]
      case 0x61732c:
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 61732c: cmp bl, 0xff
        if (!R.zf) { pc = 0x61734f; continue; } // 61732f: jne 0x61734f
        pc = 0x617331; continue;
      case 0x617331:
        R.push(0x9e20bc); // 617331: push 0x9e20bc
        R.push((R.ebp >>> 0)); // 617336: push ebp
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 617337: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 61733c: add esp, 8
        R.eax = (0x1) | 0; // 61733f: mov eax, 1
        R.edi = (R.pop()) | 0; // 617344: pop edi
        R.esi = (R.pop()) | 0; // 617345: pop esi
        R.ebp = (R.pop()) | 0; // 617346: pop ebp
        R.ebx = (R.pop()) | 0; // 617347: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 617348: add esp, 0x200
        return R.ret(0); // 61734e: ret 
      case 0x61734f:
        R.push(0x9d9458); // 61734f: push 0x9d9458
        R.push((R.ebp >>> 0)); // 617354: push ebp
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 617355: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 61735a: add esp, 8
        R.eax = (0x1) | 0; // 61735d: mov eax, 1
        R.edi = (R.pop()) | 0; // 617362: pop edi
        R.esi = (R.pop()) | 0; // 617363: pop esi
        R.ebp = (R.pop()) | 0; // 617364: pop ebp
        R.ebx = (R.pop()) | 0; // 617365: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 617366: add esp, 0x200
        return R.ret(0); // 61736c: ret 
      case 0x61736d:
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 61736d: cmp bl, 0xff
        if (!R.zf) { pc = 0x617390; continue; } // 617370: jne 0x617390
        pc = 0x617372; continue;
      case 0x617372:
        R.push(0x9e20b4); // 617372: push 0x9e20b4
        R.push((R.ebp >>> 0)); // 617377: push ebp
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 617378: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 61737d: add esp, 8
        R.eax = (0x1) | 0; // 617380: mov eax, 1
        R.edi = (R.pop()) | 0; // 617385: pop edi
        R.esi = (R.pop()) | 0; // 617386: pop esi
        R.ebp = (R.pop()) | 0; // 617387: pop ebp
        R.ebx = (R.pop()) | 0; // 617388: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 617389: add esp, 0x200
        return R.ret(0); // 61738f: ret 
      case 0x617390:
        R.push(0x9d9450); // 617390: push 0x9d9450
        R.push((R.ebp >>> 0)); // 617395: push ebp
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 617396: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 61739b: add esp, 8
        R.eax = (0x1) | 0; // 61739e: mov eax, 1
        R.edi = (R.pop()) | 0; // 6173a3: pop edi
        R.esi = (R.pop()) | 0; // 6173a4: pop esi
        R.ebp = (R.pop()) | 0; // 6173a5: pop ebp
        R.ebx = (R.pop()) | 0; // 6173a6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 6173a7: add esp, 0x200
        return R.ret(0); // 6173ad: ret 
      case 0x6173ae:
        R.push(0x9e1f94); // 6173ae: push 0x9e1f94
        R.push((R.ebp >>> 0)); // 6173b3: push ebp
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 6173b4: cmp bl, 0xff
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 6173b7: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6173bc: add esp, 8
        R.eax = (0x1) | 0; // 6173bf: mov eax, 1
        R.edi = (R.pop()) | 0; // 6173c4: pop edi
        R.esi = (R.pop()) | 0; // 6173c5: pop esi
        R.ebp = (R.pop()) | 0; // 6173c6: pop ebp
        R.ebx = (R.pop()) | 0; // 6173c7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 6173c8: add esp, 0x200
        return R.ret(0); // 6173ce: ret 
      case 0x6173cf:
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 6173cf: cmp bl, 0xff
        if (!R.zf) { pc = 0x6173f2; continue; } // 6173d2: jne 0x6173f2
        pc = 0x6173d4; continue;
      case 0x6173d4:
        R.push(0x9e2040); // 6173d4: push 0x9e2040
        R.push((R.ebp >>> 0)); // 6173d9: push ebp
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 6173da: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6173df: add esp, 8
        R.eax = (0x1) | 0; // 6173e2: mov eax, 1
        R.edi = (R.pop()) | 0; // 6173e7: pop edi
        R.esi = (R.pop()) | 0; // 6173e8: pop esi
        R.ebp = (R.pop()) | 0; // 6173e9: pop ebp
        R.ebx = (R.pop()) | 0; // 6173ea: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 6173eb: add esp, 0x200
        return R.ret(0); // 6173f1: ret 
      case 0x6173f2:
        R.push(0x9e1f84); // 6173f2: push 0x9e1f84
        R.push((R.ebp >>> 0)); // 6173f7: push ebp
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 6173f8: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6173fd: add esp, 8
        R.eax = (0x1) | 0; // 617400: mov eax, 1
        R.edi = (R.pop()) | 0; // 617405: pop edi
        R.esi = (R.pop()) | 0; // 617406: pop esi
        R.ebp = (R.pop()) | 0; // 617407: pop ebp
        R.ebx = (R.pop()) | 0; // 617408: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 617409: add esp, 0x200
        return R.ret(0); // 61740f: ret 
      case 0x617410:
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 617410: cmp bl, 0xff
        if (!R.zf) { pc = 0x617433; continue; } // 617413: jne 0x617433
        pc = 0x617415; continue;
      case 0x617415:
        R.push(0x9e202c); // 617415: push 0x9e202c
        R.push((R.ebp >>> 0)); // 61741a: push ebp
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 61741b: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 617420: add esp, 8
        R.eax = (0x1) | 0; // 617423: mov eax, 1
        R.edi = (R.pop()) | 0; // 617428: pop edi
        R.esi = (R.pop()) | 0; // 617429: pop esi
        R.ebp = (R.pop()) | 0; // 61742a: pop ebp
        R.ebx = (R.pop()) | 0; // 61742b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 61742c: add esp, 0x200
        return R.ret(0); // 617432: ret 
      case 0x617433:
        R.push(0x9e1f74); // 617433: push 0x9e1f74
        R.push((R.ebp >>> 0)); // 617438: push ebp
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 617439: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 61743e: add esp, 8
        R.eax = (0x1) | 0; // 617441: mov eax, 1
        R.edi = (R.pop()) | 0; // 617446: pop edi
        R.esi = (R.pop()) | 0; // 617447: pop esi
        R.ebp = (R.pop()) | 0; // 617448: pop ebp
        R.ebx = (R.pop()) | 0; // 617449: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 61744a: add esp, 0x200
        return R.ret(0); // 617450: ret 
      case 0x617451:
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 617451: cmp bl, 0xff
        if (!R.zf) { pc = 0x617474; continue; } // 617454: jne 0x617474
        pc = 0x617456; continue;
      case 0x617456:
        R.push(0x9e2018); // 617456: push 0x9e2018
        R.push((R.ebp >>> 0)); // 61745b: push ebp
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 61745c: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 617461: add esp, 8
        R.eax = (0x1) | 0; // 617464: mov eax, 1
        R.edi = (R.pop()) | 0; // 617469: pop edi
        R.esi = (R.pop()) | 0; // 61746a: pop esi
        R.ebp = (R.pop()) | 0; // 61746b: pop ebp
        R.ebx = (R.pop()) | 0; // 61746c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 61746d: add esp, 0x200
        return R.ret(0); // 617473: ret 
      case 0x617474:
        R.push(0x9e1f64); // 617474: push 0x9e1f64
        R.push((R.ebp >>> 0)); // 617479: push ebp
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 61747a: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 61747f: add esp, 8
        R.eax = (0x1) | 0; // 617482: mov eax, 1
        R.edi = (R.pop()) | 0; // 617487: pop edi
        R.esi = (R.pop()) | 0; // 617488: pop esi
        R.ebp = (R.pop()) | 0; // 617489: pop ebp
        R.ebx = (R.pop()) | 0; // 61748a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 61748b: add esp, 0x200
        return R.ret(0); // 617491: ret 
      case 0x617492:
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 617492: cmp bl, 0xff
        if (!R.zf) { pc = 0x6174b5; continue; } // 617495: jne 0x6174b5
        pc = 0x617497; continue;
      case 0x617497:
        R.push(0x9e2008); // 617497: push 0x9e2008
        R.push((R.ebp >>> 0)); // 61749c: push ebp
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 61749d: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6174a2: add esp, 8
        R.eax = (0x1) | 0; // 6174a5: mov eax, 1
        R.edi = (R.pop()) | 0; // 6174aa: pop edi
        R.esi = (R.pop()) | 0; // 6174ab: pop esi
        R.ebp = (R.pop()) | 0; // 6174ac: pop ebp
        R.ebx = (R.pop()) | 0; // 6174ad: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 6174ae: add esp, 0x200
        return R.ret(0); // 6174b4: ret 
      case 0x6174b5:
        R.push(0x9e1f58); // 6174b5: push 0x9e1f58
        R.push((R.ebp >>> 0)); // 6174ba: push ebp
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 6174bb: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6174c0: add esp, 8
        R.eax = (0x1) | 0; // 6174c3: mov eax, 1
        R.edi = (R.pop()) | 0; // 6174c8: pop edi
        R.esi = (R.pop()) | 0; // 6174c9: pop esi
        R.ebp = (R.pop()) | 0; // 6174ca: pop ebp
        R.ebx = (R.pop()) | 0; // 6174cb: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 6174cc: add esp, 0x200
        return R.ret(0); // 6174d2: ret 
      case 0x6174d3:
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 6174d3: cmp bl, 0xff
        if (!R.zf) { pc = 0x6174f6; continue; } // 6174d6: jne 0x6174f6
        pc = 0x6174d8; continue;
      case 0x6174d8:
        R.push(0x9e1ff8); // 6174d8: push 0x9e1ff8
        R.push((R.ebp >>> 0)); // 6174dd: push ebp
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 6174de: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6174e3: add esp, 8
        R.eax = (0x1) | 0; // 6174e6: mov eax, 1
        R.edi = (R.pop()) | 0; // 6174eb: pop edi
        R.esi = (R.pop()) | 0; // 6174ec: pop esi
        R.ebp = (R.pop()) | 0; // 6174ed: pop ebp
        R.ebx = (R.pop()) | 0; // 6174ee: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 6174ef: add esp, 0x200
        return R.ret(0); // 6174f5: ret 
      case 0x6174f6:
        R.push(0x9e1f48); // 6174f6: push 0x9e1f48
        R.push((R.ebp >>> 0)); // 6174fb: push ebp
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 6174fc: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 617501: add esp, 8
        R.eax = (0x1) | 0; // 617504: mov eax, 1
        R.edi = (R.pop()) | 0; // 617509: pop edi
        R.esi = (R.pop()) | 0; // 61750a: pop esi
        R.ebp = (R.pop()) | 0; // 61750b: pop ebp
        R.ebx = (R.pop()) | 0; // 61750c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 61750d: add esp, 0x200
        return R.ret(0); // 617513: ret 
      case 0x617514:
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 617514: cmp bl, 0xff
        if (!R.zf) { pc = 0x617537; continue; } // 617517: jne 0x617537
        pc = 0x617519; continue;
      case 0x617519:
        R.push(0x9e1fe8); // 617519: push 0x9e1fe8
        R.push((R.ebp >>> 0)); // 61751e: push ebp
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 61751f: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 617524: add esp, 8
        R.eax = (0x1) | 0; // 617527: mov eax, 1
        R.edi = (R.pop()) | 0; // 61752c: pop edi
        R.esi = (R.pop()) | 0; // 61752d: pop esi
        R.ebp = (R.pop()) | 0; // 61752e: pop ebp
        R.ebx = (R.pop()) | 0; // 61752f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 617530: add esp, 0x200
        return R.ret(0); // 617536: ret 
      case 0x617537:
        R.push(0x9d9438); // 617537: push 0x9d9438
        R.push((R.ebp >>> 0)); // 61753c: push ebp
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 61753d: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 617542: add esp, 8
        R.eax = (0x1) | 0; // 617545: mov eax, 1
        R.edi = (R.pop()) | 0; // 61754a: pop edi
        R.esi = (R.pop()) | 0; // 61754b: pop esi
        R.ebp = (R.pop()) | 0; // 61754c: pop ebp
        R.ebx = (R.pop()) | 0; // 61754d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 61754e: add esp, 0x200
        return R.ret(0); // 617554: ret 
      case 0x617555:
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 617555: cmp bl, 0xff
        if (!R.zf) { pc = 0x617578; continue; } // 617558: jne 0x617578
        pc = 0x61755a; continue;
      case 0x61755a:
        R.push(0x9e1fe0); // 61755a: push 0x9e1fe0
        R.push((R.ebp >>> 0)); // 61755f: push ebp
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 617560: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 617565: add esp, 8
        R.eax = (0x1) | 0; // 617568: mov eax, 1
        R.edi = (R.pop()) | 0; // 61756d: pop edi
        R.esi = (R.pop()) | 0; // 61756e: pop esi
        R.ebp = (R.pop()) | 0; // 61756f: pop ebp
        R.ebx = (R.pop()) | 0; // 617570: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 617571: add esp, 0x200
        return R.ret(0); // 617577: ret 
      case 0x617578:
        R.push(0x9d9430); // 617578: push 0x9d9430
        R.push((R.ebp >>> 0)); // 61757d: push ebp
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 61757e: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 617583: add esp, 8
        R.eax = (0x1) | 0; // 617586: mov eax, 1
        R.edi = (R.pop()) | 0; // 61758b: pop edi
        R.esi = (R.pop()) | 0; // 61758c: pop esi
        R.ebp = (R.pop()) | 0; // 61758d: pop ebp
        R.ebx = (R.pop()) | 0; // 61758e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 61758f: add esp, 0x200
        return R.ret(0); // 617595: ret 
      case 0x617596:
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 617596: cmp bl, 0xff
        if (!R.zf) { pc = 0x6175b9; continue; } // 617599: jne 0x6175b9
        pc = 0x61759b; continue;
      case 0x61759b:
        R.push(0x9e1fd0); // 61759b: push 0x9e1fd0
        R.push((R.ebp >>> 0)); // 6175a0: push ebp
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 6175a1: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6175a6: add esp, 8
        R.eax = (0x1) | 0; // 6175a9: mov eax, 1
        R.edi = (R.pop()) | 0; // 6175ae: pop edi
        R.esi = (R.pop()) | 0; // 6175af: pop esi
        R.ebp = (R.pop()) | 0; // 6175b0: pop ebp
        R.ebx = (R.pop()) | 0; // 6175b1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 6175b2: add esp, 0x200
        return R.ret(0); // 6175b8: ret 
      case 0x6175b9:
        R.push(0x9e1f3c); // 6175b9: push 0x9e1f3c
        R.push((R.ebp >>> 0)); // 6175be: push ebp
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 6175bf: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6175c4: add esp, 8
        R.eax = (0x1) | 0; // 6175c7: mov eax, 1
        R.edi = (R.pop()) | 0; // 6175cc: pop edi
        R.esi = (R.pop()) | 0; // 6175cd: pop esi
        R.ebp = (R.pop()) | 0; // 6175ce: pop ebp
        R.ebx = (R.pop()) | 0; // 6175cf: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 6175d0: add esp, 0x200
        return R.ret(0); // 6175d6: ret 
      case 0x6175d7:
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 6175d7: cmp bl, 0xff
        if (!R.zf) { pc = 0x6175fa; continue; } // 6175da: jne 0x6175fa
        pc = 0x6175dc; continue;
      case 0x6175dc:
        R.push(0x9e1fc0); // 6175dc: push 0x9e1fc0
        R.push((R.ebp >>> 0)); // 6175e1: push ebp
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 6175e2: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6175e7: add esp, 8
        R.eax = (0x1) | 0; // 6175ea: mov eax, 1
        R.edi = (R.pop()) | 0; // 6175ef: pop edi
        R.esi = (R.pop()) | 0; // 6175f0: pop esi
        R.ebp = (R.pop()) | 0; // 6175f1: pop ebp
        R.ebx = (R.pop()) | 0; // 6175f2: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 6175f3: add esp, 0x200
        return R.ret(0); // 6175f9: ret 
      case 0x6175fa:
        R.push(0x9d9420); // 6175fa: push 0x9d9420
        R.push((R.ebp >>> 0)); // 6175ff: push ebp
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 617600: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 617605: add esp, 8
        R.eax = (0x1) | 0; // 617608: mov eax, 1
        R.edi = (R.pop()) | 0; // 61760d: pop edi
        R.esi = (R.pop()) | 0; // 61760e: pop esi
        R.ebp = (R.pop()) | 0; // 61760f: pop ebp
        R.ebx = (R.pop()) | 0; // 617610: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 617611: add esp, 0x200
        return R.ret(0); // 617617: ret 
      case 0x617618:
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 617618: cmp bl, 0xff
        if (!R.zf) { pc = 0x61763b; continue; } // 61761b: jne 0x61763b
        pc = 0x61761d; continue;
      case 0x61761d:
        R.push(0x9e1fac); // 61761d: push 0x9e1fac
        R.push((R.ebp >>> 0)); // 617622: push ebp
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 617623: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 617628: add esp, 8
        R.eax = (0x1) | 0; // 61762b: mov eax, 1
        R.edi = (R.pop()) | 0; // 617630: pop edi
        R.esi = (R.pop()) | 0; // 617631: pop esi
        R.ebp = (R.pop()) | 0; // 617632: pop ebp
        R.ebx = (R.pop()) | 0; // 617633: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 617634: add esp, 0x200
        return R.ret(0); // 61763a: ret 
      case 0x61763b:
        R.push(0x9e1f2c); // 61763b: push 0x9e1f2c
        R.push((R.ebp >>> 0)); // 617640: push ebp
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 617641: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 617646: add esp, 8
        R.eax = (0x1) | 0; // 617649: mov eax, 1
        R.edi = (R.pop()) | 0; // 61764e: pop edi
        R.esi = (R.pop()) | 0; // 61764f: pop esi
        R.ebp = (R.pop()) | 0; // 617650: pop ebp
        R.ebx = (R.pop()) | 0; // 617651: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 617652: add esp, 0x200
        return R.ret(0); // 617658: ret 
      case 0x617659:
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 617659: cmp bl, 0xff
        if (!R.zf) { pc = 0x61767c; continue; } // 61765c: jne 0x61767c
        pc = 0x61765e; continue;
      case 0x61765e:
        R.push(0x9e1fa0); // 61765e: push 0x9e1fa0
        R.push((R.ebp >>> 0)); // 617663: push ebp
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 617664: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 617669: add esp, 8
        R.eax = (0x1) | 0; // 61766c: mov eax, 1
        R.edi = (R.pop()) | 0; // 617671: pop edi
        R.esi = (R.pop()) | 0; // 617672: pop esi
        R.ebp = (R.pop()) | 0; // 617673: pop ebp
        R.ebx = (R.pop()) | 0; // 617674: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 617675: add esp, 0x200
        return R.ret(0); // 61767b: ret 
      case 0x61767c:
        R.push(0x9e1f1c); // 61767c: push 0x9e1f1c
        R.push((R.ebp >>> 0)); // 617681: push ebp
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 617682: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 617687: add esp, 8
        R.eax = (0x1) | 0; // 61768a: mov eax, 1
        R.edi = (R.pop()) | 0; // 61768f: pop edi
        R.esi = (R.pop()) | 0; // 617690: pop esi
        R.ebp = (R.pop()) | 0; // 617691: pop ebp
        R.ebx = (R.pop()) | 0; // 617692: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 617693: add esp, 0x200
        return R.ret(0); // 617699: ret 
      case 0x61769a:
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 61769a: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 6176a1: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 6176a5: push ecx
        R.push((R.edx >>> 0)); // 6176a6: push edx
        R.push((R.esi >>> 0)); // 6176a7: push esi
        R.push((R.esi >>> 0)); // 6176a8: push esi
        R.push(0x9d93cc); // 6176a9: push 0x9d93cc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6176ae: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6176b3: add esp, 0x14
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 6176b6: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 6176bd: lea ecx, [esp + 0x10]
        R.push(0x21da); // 6176c1: push 0x21da
        R.push((R.eax >>> 0)); // 6176c6: push eax
        R.push((R.ecx >>> 0)); // 6176c7: push ecx
        pc = 0x6176c8; continue;
      case 0x6176c8:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6176c8: call 0x90d130
        R.push((R.eax >>> 0)); // 6176cd: push eax
        R.push(0x9870e8); // 6176ce: push 0x9870e8
        R.push(0xae24d0); // 6176d3: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6176d8: call 0x944c9f
        R.push((R.esi >>> 0)); // 6176dd: push esi
        R.push(0xae24d0); // 6176de: push 0xae24d0
        R.push(0x9870e0); // 6176e3: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6176e8: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6176ed: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 6176f0: mov dword ptr [0xb67a34], esi
        pc = 0x6176f6; continue;
      case 0x6176f6:
        R.edi = (R.pop()) | 0; // 6176f6: pop edi
        R.esi = (R.pop()) | 0; // 6176f7: pop esi
        R.ebp = (R.pop()) | 0; // 6176f8: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6176f9: xor eax, eax
        R.ebx = (R.pop()) | 0; // 6176fb: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 6176fc: add esp, 0x200
        return R.ret(0); // 617702: ret 
      default: throw new Error(`f_616f20: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
