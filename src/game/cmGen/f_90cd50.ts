// 0x90cd50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4c0aa0=8, 4c0b50=1, 4c0c10=1, 90bc50=0, 90cf20=3t, 945b13=0, 94643a=6
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_90cd50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x90cd50;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x90cd50:
        R.eax = (0x681c) | 0; // 90cd50: mov eax, 0x681c
        R.esp = (R.esp - R.eax) | 0; // 90cd55: call 0x945610
        R.push((R.ebx >>> 0)); // 90cd5a: push ebx
        R.push((R.ebp >>> 0)); // 90cd5b: push ebp
        R.push((R.esi >>> 0)); // 90cd5c: push esi
        R.push((R.edi >>> 0)); // 90cd5d: push edi
        R.push(0x987da0); // 90cd5e: push 0x987da0
        R.m.w8(((0xde279c) | 0) >>> 0, 0x0); // 90cd63: mov byte ptr [0xde279c], 0
        R.call(0x90bc50, { n: 0, thisEcx: false, calleeClean: false }); // 90cd6a: call 0x90bc50
        R.edi = ((R.eax >>> 0)) | 0; // 90cd6f: mov edi, eax
        R.eax = (((R.esp + 0x330) | 0)) | 0; // 90cd71: lea eax, [esp + 0x330]
        R.push((R.eax >>> 0)); // 90cd78: push eax
        R.push(0xad9c64); // 90cd79: push 0xad9c64
        R.call(0x90cf20, { n: 3, thisEcx: true, calleeClean: false }); // 90cd7e: call 0x90cf20
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 90cd83: add esp, 0xc
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 90cd86: test edi, edi
        if (R.zf) { pc = 0x90cdda; continue; } // 90cd88: je 0x90cdda
        pc = 0x90cd8a; continue;
      case 0x90cd8a:
        R.sub(R.m.u8(((R.edi) | 0) >>> 0), 0x0, 8); // 90cd8a: cmp byte ptr [edi], 0
        if (R.zf) { pc = 0x90cdda; continue; } // 90cd8d: je 0x90cdda
        pc = 0x90cd8f; continue;
      case 0x90cd8f:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 90cd8f: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 90cd92: xor eax, eax
        R.str('repne scasb'); // 90cd94: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 90cd96: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 90cd98: sub edi, ecx
        R.edx = ((R.ecx >>> 0)) | 0; // 90cd9a: mov edx, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 90cd9c: mov esi, edi
        R.edi = (0xde279c) | 0; // 90cd9e: mov edi, 0xde279c
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 90cda3: shr ecx, 2
        R.str('rep movsd'); // 90cda6: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 90cda8: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 90cdaa: and ecx, 3
        R.str('rep movsb'); // 90cdad: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (0x9c3730) | 0; // 90cdaf: mov edi, 0x9c3730
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 90cdb4: or ecx, 0xffffffff
        R.str('repne scasb'); // 90cdb7: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 90cdb9: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 90cdbb: sub edi, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 90cdbd: mov esi, edi
        R.edx = ((R.ecx >>> 0)) | 0; // 90cdbf: mov edx, ecx
        R.edi = (0xde279c) | 0; // 90cdc1: mov edi, 0xde279c
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 90cdc6: or ecx, 0xffffffff
        R.str('repne scasb'); // 90cdc9: repne scasb al, byte ptr es:[edi]
        R.ecx = ((R.edx >>> 0)) | 0; // 90cdcb: mov ecx, edx
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 90cdcd: dec edi
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 90cdce: shr ecx, 2
        R.str('rep movsd'); // 90cdd1: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 90cdd3: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 90cdd5: and ecx, 3
        R.str('rep movsb'); // 90cdd8: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x90cdda; continue;
      case 0x90cdda:
        R.edi = (((R.esp + 0x32c) | 0)) | 0; // 90cdda: lea edi, [esp + 0x32c]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 90cde1: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 90cde4: xor eax, eax
        R.str('repne scasb'); // 90cde6: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 90cde8: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 90cdea: sub edi, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 90cdec: mov esi, edi
        R.edx = ((R.ecx >>> 0)) | 0; // 90cdee: mov edx, ecx
        R.edi = (0xde279c) | 0; // 90cdf0: mov edi, 0xde279c
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 90cdf5: or ecx, 0xffffffff
        R.str('repne scasb'); // 90cdf8: repne scasb al, byte ptr es:[edi]
        R.ecx = ((R.edx >>> 0)) | 0; // 90cdfa: mov ecx, edx
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 90cdfc: dec edi
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 90cdfd: shr ecx, 2
        R.str('rep movsd'); // 90ce00: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 90ce02: mov ecx, edx
        R.edx = (((R.esp + 0x228) | 0)) | 0; // 90ce04: lea edx, [esp + 0x228]
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 90ce0b: and ecx, 3
        R.str('rep movsb'); // 90ce0e: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (0xde279c) | 0; // 90ce10: mov edi, 0xde279c
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 90ce15: or ecx, 0xffffffff
        R.str('repne scasb'); // 90ce18: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 90ce1a: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 90ce1c: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 90ce1e: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 90ce20: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 90ce22: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 90ce24: shr ecx, 2
        R.str('rep movsd'); // 90ce27: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 90ce29: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 90ce2b: and ecx, 3
        R.str('rep movsb'); // 90ce2e: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x90ce30; continue;
      case 0x90ce30:
        R.ecx = (R.m.u32(((R.esp + 0x6830) | 0) >>> 0)) | 0; // 90ce30: mov ecx, dword ptr [esp + 0x6830]
        R.push(0x0); // 90ce37: push 0
        R.edx = (((R.esp + 0x22c) | 0)) | 0; // 90ce39: lea edx, [esp + 0x22c]
        R.push((R.ecx >>> 0)); // 90ce40: push ecx
        R.push((R.edx >>> 0)); // 90ce41: push edx
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 90ce42: lea eax, [esp + 0x1c]
        R.push(0x0); // 90ce46: push 0
        R.push((R.eax >>> 0)); // 90ce48: push eax
        R.call(0x945b13, { n: 0, thisEcx: false, calleeClean: false }); // 90ce49: call 0x945b13
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 90ce4e: xor ebx, ebx
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 90ce50: lea ecx, [esp + 0x128]
        R.push((R.ebx >>> 0)); // 90ce57: push ebx
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 90ce58: lea edx, [esp + 0x28]
        R.push((R.ecx >>> 0)); // 90ce5c: push ecx
        R.push((R.edx >>> 0)); // 90ce5d: push edx
        R.call(0x4c0aa0, { n: 8, thisEcx: false, calleeClean: false }); // 90ce5e: call 0x4c0aa0
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 90ce63: add esp, 0x20
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90ce66: test eax, eax
        if (!R.zf) { pc = 0x90ceb7; continue; } // 90ce68: jne 0x90ceb7
        pc = 0x90ce6a; continue;
      case 0x90ce6a:
        R.ebp = (((R.esp + 0x42c) | 0)) | 0; // 90ce6a: lea ebp, [esp + 0x42c]
        pc = 0x90ce71; continue;
      case 0x90ce71:
        R.edx = ((R.ebp >>> 0)) | 0; // 90ce71: mov edx, ebp
        R.edi = (((R.esp + 0x124) | 0)) | 0; // 90ce73: lea edi, [esp + 0x124]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 90ce7a: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 90ce7d: xor eax, eax
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 90ce7f: inc ebx
        R.ebp = (R.add((R.ebp >>> 0), 0x100, 32)) | 0; // 90ce80: add ebp, 0x100
        R.str('repne scasb'); // 90ce86: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 90ce88: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 90ce8a: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 90ce8c: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 90ce8e: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 90ce90: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 90ce92: shr ecx, 2
        R.str('rep movsd'); // 90ce95: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 90ce97: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 90ce99: and ecx, 3
        R.sub((R.ebx >>> 0), 0x64, 32); // 90ce9c: cmp ebx, 0x64
        R.str('rep movsb'); // 90ce9f: rep movsb byte ptr es:[edi], byte ptr [esi]
        if (R.zf) { pc = 0x90ceb7; continue; } // 90cea1: je 0x90ceb7
        pc = 0x90cea3; continue;
      case 0x90cea3:
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 90cea3: lea ecx, [esp + 0x114]
        R.push((R.ecx >>> 0)); // 90ceaa: push ecx
        R.call(0x4c0b50, { n: 1, thisEcx: false, calleeClean: false }); // 90ceab: call 0x4c0b50
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 90ceb0: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90ceb3: test eax, eax
        if (R.zf) { pc = 0x90ce71; continue; } // 90ceb5: je 0x90ce71
        pc = 0x90ceb7; continue;
      case 0x90ceb7:
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 90ceb7: lea edx, [esp + 0x114]
        R.push((R.edx >>> 0)); // 90cebe: push edx
        R.call(0x4c0c10, { n: 1, thisEcx: false, calleeClean: false }); // 90cebf: call 0x4c0c10
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 90cec4: add esp, 4
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 90cec7: test ebx, ebx
        if (R.cLE) { pc = 0x90cf01; continue; } // 90cec9: jle 0x90cf01
        pc = 0x90cecb; continue;
      case 0x90cecb:
        R.esi = (((R.esp + 0x42c) | 0)) | 0; // 90cecb: lea esi, [esp + 0x42c]
        R.edi = ((R.ebx >>> 0)) | 0; // 90ced2: mov edi, ebx
        pc = 0x90ced4; continue;
      case 0x90ced4:
        R.push(0x0); // 90ced4: push 0
        R.eax = (((R.esp + 0x22c) | 0)) | 0; // 90ced6: lea eax, [esp + 0x22c]
        R.push((R.esi >>> 0)); // 90cedd: push esi
        R.push((R.eax >>> 0)); // 90cede: push eax
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 90cedf: lea ecx, [esp + 0x1c]
        R.push(0x0); // 90cee3: push 0
        R.push((R.ecx >>> 0)); // 90cee5: push ecx
        R.call(0x945b13, { n: 0, thisEcx: false, calleeClean: false }); // 90cee6: call 0x945b13
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 90ceeb: lea edx, [esp + 0x24]
        R.push((R.edx >>> 0)); // 90ceef: push edx
        R.call(0x94643a, { n: 6, thisEcx: false, calleeClean: false }); // 90cef0: call 0x94643a
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 90cef5: add esp, 0x18
        R.esi = (R.add((R.esi >>> 0), 0x100, 32)) | 0; // 90cef8: add esi, 0x100
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 90cefe: dec edi
        if (!R.zf) { pc = 0x90ced4; continue; } // 90ceff: jne 0x90ced4
        pc = 0x90cf01; continue;
      case 0x90cf01:
        R.sub((R.ebx >>> 0), 0x64, 32); // 90cf01: cmp ebx, 0x64
        if (R.zf) { pc = 0x90ce30; continue; } // 90cf04: je 0x90ce30
        pc = 0x90cf0a; continue;
      case 0x90cf0a:
        R.edi = (R.pop()) | 0; // 90cf0a: pop edi
        R.esi = (R.pop()) | 0; // 90cf0b: pop esi
        R.ebp = (R.pop()) | 0; // 90cf0c: pop ebp
        R.ebx = (R.pop()) | 0; // 90cf0d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x681c, 32)) | 0; // 90cf0e: add esp, 0x681c
        return R.ret(0); // 90cf14: ret 
      default: throw new Error(`f_90cd50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
