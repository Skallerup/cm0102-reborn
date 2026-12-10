// 0x53ee50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 66f4e0=2, 90d130=0, 944c9f=4, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_53ee50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x53ee50;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x53ee50:
        R.eax = (0x11a4) | 0; // 53ee50: mov eax, 0x11a4
        R.esp = (R.esp - R.eax) | 0; // 53ee55: call 0x945610
        R.eax = (R.m.u32(((R.esp + 0x11ac) | 0) >>> 0)) | 0; // 53ee5a: mov eax, dword ptr [esp + 0x11ac]
        R.push((R.ebx >>> 0)); // 53ee61: push ebx
        R.push((R.ebp >>> 0)); // 53ee62: push ebp
        R.push((R.esi >>> 0)); // 53ee63: push esi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 53ee64: xor esi, esi
        R.push((R.edi >>> 0)); // 53ee66: push edi
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 53ee67: cmp eax, esi
        if (!R.zf) { pc = 0x53eea4; continue; } // 53ee69: jne 0x53eea4
        pc = 0x53ee6b; continue;
      case 0x53ee6b:
        R.eax = (((R.esp + 0x8e4) | 0)) | 0; // 53ee6b: lea eax, [esp + 0x8e4]
        R.ecx = (((R.esp + 0x7e4) | 0)) | 0; // 53ee72: lea ecx, [esp + 0x7e4]
        R.push((R.eax >>> 0)); // 53ee79: push eax
        R.push((R.ecx >>> 0)); // 53ee7a: push ecx
        R.push((R.esi >>> 0)); // 53ee7b: push esi
        R.push((R.esi >>> 0)); // 53ee7c: push esi
        R.push(0x9b5ac8); // 53ee7d: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 53ee82: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 53ee87: add esp, 0x14
        R.edx = (((R.esp + 0x8e4) | 0)) | 0; // 53ee8a: lea edx, [esp + 0x8e4]
        R.eax = (((R.esp + 0x7e4) | 0)) | 0; // 53ee91: lea eax, [esp + 0x7e4]
        R.push(0x3e54); // 53ee98: push 0x3e54
        R.push((R.edx >>> 0)); // 53ee9d: push edx
        R.push((R.eax >>> 0)); // 53ee9e: push eax
        pc = 0x53ef27; continue; // 53ee9f: jmp 0x53ef27
      case 0x53eea4:
        R.edx = (R.m.u32(((R.esp + 0x11b8) | 0) >>> 0)) | 0; // 53eea4: mov edx, dword ptr [esp + 0x11b8]
        R.m.w8(((R.eax) | 0) >>> 0, 0x0); // 53eeab: mov byte ptr [eax], 0
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 53eeae: cmp edx, esi
        if (!R.zf) { pc = 0x53eee8; continue; } // 53eeb0: jne 0x53eee8
        pc = 0x53eeb2; continue;
      case 0x53eeb2:
        R.ecx = (((R.esp + 0x7e4) | 0)) | 0; // 53eeb2: lea ecx, [esp + 0x7e4]
        R.edx = (((R.esp + 0x8e4) | 0)) | 0; // 53eeb9: lea edx, [esp + 0x8e4]
        R.push((R.ecx >>> 0)); // 53eec0: push ecx
        R.push((R.edx >>> 0)); // 53eec1: push edx
        R.push((R.esi >>> 0)); // 53eec2: push esi
        R.push((R.esi >>> 0)); // 53eec3: push esi
        R.push(0x9b5ac8); // 53eec4: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 53eec9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 53eece: add esp, 0x14
        R.eax = (((R.esp + 0x7e4) | 0)) | 0; // 53eed1: lea eax, [esp + 0x7e4]
        R.ecx = (((R.esp + 0x8e4) | 0)) | 0; // 53eed8: lea ecx, [esp + 0x8e4]
        R.push(0x3e5f); // 53eedf: push 0x3e5f
        R.push((R.eax >>> 0)); // 53eee4: push eax
        R.push((R.ecx >>> 0)); // 53eee5: push ecx
        pc = 0x53ef27; continue; // 53eee6: jmp 0x53ef27
      case 0x53eee8:
        R.sub(R.m.u16(((R.esp + 0x11c0) | 0) >>> 0), 0x1e, 16); // 53eee8: cmp word ptr [esp + 0x11c0], 0x1e
        if (!R.cL) { pc = 0x53ef62; continue; } // 53eef1: jge 0x53ef62
        pc = 0x53eef3; continue;
      case 0x53eef3:
        R.edx = (((R.esp + 0x7e4) | 0)) | 0; // 53eef3: lea edx, [esp + 0x7e4]
        R.eax = (((R.esp + 0x8e4) | 0)) | 0; // 53eefa: lea eax, [esp + 0x8e4]
        R.push((R.edx >>> 0)); // 53ef01: push edx
        R.push((R.eax >>> 0)); // 53ef02: push eax
        R.push((R.esi >>> 0)); // 53ef03: push esi
        R.push((R.esi >>> 0)); // 53ef04: push esi
        R.push(0x9b5ac8); // 53ef05: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 53ef0a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 53ef0f: add esp, 0x14
        R.ecx = (((R.esp + 0x7e4) | 0)) | 0; // 53ef12: lea ecx, [esp + 0x7e4]
        R.edx = (((R.esp + 0x8e4) | 0)) | 0; // 53ef19: lea edx, [esp + 0x8e4]
        R.push(0x3e67); // 53ef20: push 0x3e67
        R.push((R.ecx >>> 0)); // 53ef25: push ecx
        R.push((R.edx >>> 0)); // 53ef26: push edx
        pc = 0x53ef27; continue;
      case 0x53ef27:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 53ef27: call 0x90d130
        R.push((R.eax >>> 0)); // 53ef2c: push eax
        R.push(0x9870e8); // 53ef2d: push 0x9870e8
        R.push(0xae24d0); // 53ef32: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 53ef37: call 0x944c9f
        R.push((R.esi >>> 0)); // 53ef3c: push esi
        R.push(0xae24d0); // 53ef3d: push 0xae24d0
        R.push(0x9870e0); // 53ef42: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 53ef47: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 53ef4c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 53ef4f: mov dword ptr [0xb67a34], esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53ef55: xor eax, eax
        R.edi = (R.pop()) | 0; // 53ef57: pop edi
        R.esi = (R.pop()) | 0; // 53ef58: pop esi
        R.ebp = (R.pop()) | 0; // 53ef59: pop ebp
        R.ebx = (R.pop()) | 0; // 53ef5a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x11a4, 32)) | 0; // 53ef5b: add esp, 0x11a4
        return R.ret(0); // 53ef61: ret 
      case 0x53ef62:
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0xf); // 53ef62: mov byte ptr [esp + 0x10], 0xf
        pc = 0x53ef67; continue;
      case 0x53ef67:
        R.edi = (0xad9c64) | 0; // 53ef67: mov edi, 0xad9c64
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53ef6c: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53ef6f: xor eax, eax
        R.ebx = (((R.esp + 0x14) | 0)) | 0; // 53ef71: lea ebx, [esp + 0x14]
        R.str('repne scasb'); // 53ef75: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53ef77: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 53ef79: sub edi, ecx
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 53ef7b: mov ebp, dword ptr [esp + 0x10]
        R.eax = ((R.ecx >>> 0)) | 0; // 53ef7f: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 53ef81: mov esi, edi
        R.edi = ((R.ebx >>> 0)) | 0; // 53ef83: mov edi, ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11c4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53ef85: mov bl, byte ptr [esp + 0x11c4]
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 53ef8c: shr ecx, 2
        R.str('rep movsd'); // 53ef8f: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 53ef91: mov ecx, eax
        R.ebp = (R.logic((R.ebp >>> 0) & 0xff, 32)) | 0; // 53ef93: and ebp, 0xff
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 53ef99: and ecx, 3
        R.str('rep movsb'); // 53ef9c: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.ecx = (((R.m.u8(((R.edx + 0xf) | 0) >>> 0)) << 24 >> 24)) | 0; // 53ef9e: movsx ecx, byte ptr [edx + 0xf]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 53efa2: cmp ecx, ebp
        if (R.cL) { pc = 0x53f0a9; continue; } // 53efa4: jl 0x53f0a9
        pc = 0x53efaa; continue;
      case 0x53efaa:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 53efaa: cmp bl, 1
        if (!R.zf) { pc = 0x53f004; continue; } // 53efad: jne 0x53f004
        pc = 0x53efaf; continue;
      case 0x53efaf:
        R.edi = (((R.esp + 0x14) | 0)) | 0; // 53efaf: lea edi, [esp + 0x14]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53efb3: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53efb6: xor eax, eax
        R.str('repne scasb'); // 53efb8: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53efba: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53efbc: dec ecx
        if (R.zf) { pc = 0x53efeb; continue; } // 53efbd: je 0x53efeb
        pc = 0x53efbf; continue;
      case 0x53efbf:
        R.edi = (0x9b7630) | 0; // 53efbf: mov edi, 0x9b7630
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53efc4: or ecx, 0xffffffff
        R.str('repne scasb'); // 53efc7: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53efc9: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 53efcb: sub edi, ecx
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 53efcd: lea edx, [esp + 0x14]
        R.esi = ((R.edi >>> 0)) | 0; // 53efd1: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 53efd3: mov edi, edx
        R.edx = ((R.ecx >>> 0)) | 0; // 53efd5: mov edx, ecx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53efd7: or ecx, 0xffffffff
        R.str('repne scasb'); // 53efda: repne scasb al, byte ptr es:[edi]
        R.ecx = ((R.edx >>> 0)) | 0; // 53efdc: mov ecx, edx
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 53efde: dec edi
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 53efdf: shr ecx, 2
        R.str('rep movsd'); // 53efe2: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 53efe4: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 53efe6: and ecx, 3
        R.str('rep movsb'); // 53efe9: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x53efeb; continue;
      case 0x53efeb:
        R.push(0xad9c64); // 53efeb: push 0xad9c64
        R.push(0x9b7610); // 53eff0: push 0x9b7610
        R.push(0xde1f64); // 53eff5: push 0xde1f64
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 53effa: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 53efff: add esp, 0xc
        pc = 0x53f07b; continue; // 53f002: jmp 0x53f07b
      case 0x53f004:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 53f004: cmp bl, 2
        if (R.zf) { pc = 0x53f02d; continue; } // 53f007: je 0x53f02d
        pc = 0x53f009; continue;
      case 0x53f009:
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 53f009: cmp bl, 3
        if (R.zf) { pc = 0x53f02d; continue; } // 53f00c: je 0x53f02d
        pc = 0x53f00e; continue;
      case 0x53f00e:
        R.edi = (((R.esp + 0x14) | 0)) | 0; // 53f00e: lea edi, [esp + 0x14]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f012: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53f015: xor eax, eax
        R.str('repne scasb'); // 53f017: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f019: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53f01b: dec ecx
        if (!R.zf) { pc = 0x53f0a9; continue; } // 53f01c: jne 0x53f0a9
        pc = 0x53f022; continue;
      case 0x53f022:
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 53f022: lea edx, [esp + 0x14]
        R.edi = (0x9b760c) | 0; // 53f026: mov edi, 0x9b760c
        pc = 0x53f084; continue; // 53f02b: jmp 0x53f084
      case 0x53f02d:
        R.edi = (((R.esp + 0x14) | 0)) | 0; // 53f02d: lea edi, [esp + 0x14]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f031: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53f034: xor eax, eax
        R.str('repne scasb'); // 53f036: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f038: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53f03a: dec ecx
        if (R.zf) { pc = 0x53f069; continue; } // 53f03b: je 0x53f069
        pc = 0x53f03d; continue;
      case 0x53f03d:
        R.edi = (0x9b7630) | 0; // 53f03d: mov edi, 0x9b7630
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f042: or ecx, 0xffffffff
        R.str('repne scasb'); // 53f045: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f047: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 53f049: sub edi, ecx
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 53f04b: lea edx, [esp + 0x14]
        R.esi = ((R.edi >>> 0)) | 0; // 53f04f: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 53f051: mov edi, edx
        R.edx = ((R.ecx >>> 0)) | 0; // 53f053: mov edx, ecx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f055: or ecx, 0xffffffff
        R.str('repne scasb'); // 53f058: repne scasb al, byte ptr es:[edi]
        R.ecx = ((R.edx >>> 0)) | 0; // 53f05a: mov ecx, edx
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 53f05c: dec edi
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 53f05d: shr ecx, 2
        R.str('rep movsd'); // 53f060: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 53f062: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 53f064: and ecx, 3
        R.str('rep movsb'); // 53f067: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x53f069; continue;
      case 0x53f069:
        R.push(0x9b7600); // 53f069: push 0x9b7600
        R.push(0xde1f64); // 53f06e: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 53f073: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 53f078: add esp, 8
        pc = 0x53f07b; continue;
      case 0x53f07b:
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 53f07b: lea edx, [esp + 0x14]
        R.edi = (0xde1f64) | 0; // 53f07f: mov edi, 0xde1f64
        pc = 0x53f084; continue;
      case 0x53f084:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f084: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53f087: xor eax, eax
        R.str('repne scasb'); // 53f089: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f08b: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 53f08d: sub edi, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 53f08f: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 53f091: mov edi, edx
        R.edx = ((R.ecx >>> 0)) | 0; // 53f093: mov edx, ecx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f095: or ecx, 0xffffffff
        R.str('repne scasb'); // 53f098: repne scasb al, byte ptr es:[edi]
        R.ecx = ((R.edx >>> 0)) | 0; // 53f09a: mov ecx, edx
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 53f09c: dec edi
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 53f09d: shr ecx, 2
        R.str('rep movsd'); // 53f0a0: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 53f0a2: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 53f0a4: and ecx, 3
        R.str('rep movsb'); // 53f0a7: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x53f0a9; continue;
      case 0x53f0a9:
        R.eax = (R.m.u32(((R.esp + 0x11b8) | 0) >>> 0)) | 0; // 53f0a9: mov eax, dword ptr [esp + 0x11b8]
        R.ecx = (((R.m.u8(((R.eax + 0x10) | 0) >>> 0)) << 24 >> 24)) | 0; // 53f0b0: movsx ecx, byte ptr [eax + 0x10]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 53f0b4: cmp ecx, ebp
        if (R.cL) { pc = 0x53f1bb; continue; } // 53f0b6: jl 0x53f1bb
        pc = 0x53f0bc; continue;
      case 0x53f0bc:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 53f0bc: cmp bl, 1
        if (!R.zf) { pc = 0x53f116; continue; } // 53f0bf: jne 0x53f116
        pc = 0x53f0c1; continue;
      case 0x53f0c1:
        R.edi = (((R.esp + 0x14) | 0)) | 0; // 53f0c1: lea edi, [esp + 0x14]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f0c5: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53f0c8: xor eax, eax
        R.str('repne scasb'); // 53f0ca: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f0cc: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53f0ce: dec ecx
        if (R.zf) { pc = 0x53f0fd; continue; } // 53f0cf: je 0x53f0fd
        pc = 0x53f0d1; continue;
      case 0x53f0d1:
        R.edi = (0x9b7630) | 0; // 53f0d1: mov edi, 0x9b7630
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f0d6: or ecx, 0xffffffff
        R.str('repne scasb'); // 53f0d9: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f0db: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 53f0dd: sub edi, ecx
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 53f0df: lea edx, [esp + 0x14]
        R.esi = ((R.edi >>> 0)) | 0; // 53f0e3: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 53f0e5: mov edi, edx
        R.edx = ((R.ecx >>> 0)) | 0; // 53f0e7: mov edx, ecx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f0e9: or ecx, 0xffffffff
        R.str('repne scasb'); // 53f0ec: repne scasb al, byte ptr es:[edi]
        R.ecx = ((R.edx >>> 0)) | 0; // 53f0ee: mov ecx, edx
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 53f0f0: dec edi
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 53f0f1: shr ecx, 2
        R.str('rep movsd'); // 53f0f4: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 53f0f6: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 53f0f8: and ecx, 3
        R.str('rep movsb'); // 53f0fb: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x53f0fd; continue;
      case 0x53f0fd:
        R.push(0xad9c64); // 53f0fd: push 0xad9c64
        R.push(0x9b75e4); // 53f102: push 0x9b75e4
        R.push(0xde1f64); // 53f107: push 0xde1f64
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 53f10c: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 53f111: add esp, 0xc
        pc = 0x53f18d; continue; // 53f114: jmp 0x53f18d
      case 0x53f116:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 53f116: cmp bl, 2
        if (R.zf) { pc = 0x53f13f; continue; } // 53f119: je 0x53f13f
        pc = 0x53f11b; continue;
      case 0x53f11b:
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 53f11b: cmp bl, 3
        if (R.zf) { pc = 0x53f13f; continue; } // 53f11e: je 0x53f13f
        pc = 0x53f120; continue;
      case 0x53f120:
        R.edi = (((R.esp + 0x14) | 0)) | 0; // 53f120: lea edi, [esp + 0x14]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f124: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53f127: xor eax, eax
        R.str('repne scasb'); // 53f129: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f12b: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53f12d: dec ecx
        if (!R.zf) { pc = 0x53f1bb; continue; } // 53f12e: jne 0x53f1bb
        pc = 0x53f134; continue;
      case 0x53f134:
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 53f134: lea edx, [esp + 0x14]
        R.edi = (0x98b3f0) | 0; // 53f138: mov edi, 0x98b3f0
        pc = 0x53f196; continue; // 53f13d: jmp 0x53f196
      case 0x53f13f:
        R.edi = (((R.esp + 0x14) | 0)) | 0; // 53f13f: lea edi, [esp + 0x14]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f143: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53f146: xor eax, eax
        R.str('repne scasb'); // 53f148: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f14a: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53f14c: dec ecx
        if (R.zf) { pc = 0x53f17b; continue; } // 53f14d: je 0x53f17b
        pc = 0x53f14f; continue;
      case 0x53f14f:
        R.edi = (0x9b7630) | 0; // 53f14f: mov edi, 0x9b7630
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f154: or ecx, 0xffffffff
        R.str('repne scasb'); // 53f157: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f159: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 53f15b: sub edi, ecx
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 53f15d: lea edx, [esp + 0x14]
        R.esi = ((R.edi >>> 0)) | 0; // 53f161: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 53f163: mov edi, edx
        R.edx = ((R.ecx >>> 0)) | 0; // 53f165: mov edx, ecx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f167: or ecx, 0xffffffff
        R.str('repne scasb'); // 53f16a: repne scasb al, byte ptr es:[edi]
        R.ecx = ((R.edx >>> 0)) | 0; // 53f16c: mov ecx, edx
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 53f16e: dec edi
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 53f16f: shr ecx, 2
        R.str('rep movsd'); // 53f172: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 53f174: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 53f176: and ecx, 3
        R.str('rep movsb'); // 53f179: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x53f17b; continue;
      case 0x53f17b:
        R.push(0x9b75dc); // 53f17b: push 0x9b75dc
        R.push(0xde1f64); // 53f180: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 53f185: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 53f18a: add esp, 8
        pc = 0x53f18d; continue;
      case 0x53f18d:
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 53f18d: lea edx, [esp + 0x14]
        R.edi = (0xde1f64) | 0; // 53f191: mov edi, 0xde1f64
        pc = 0x53f196; continue;
      case 0x53f196:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f196: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53f199: xor eax, eax
        R.str('repne scasb'); // 53f19b: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f19d: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 53f19f: sub edi, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 53f1a1: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 53f1a3: mov edi, edx
        R.edx = ((R.ecx >>> 0)) | 0; // 53f1a5: mov edx, ecx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f1a7: or ecx, 0xffffffff
        R.str('repne scasb'); // 53f1aa: repne scasb al, byte ptr es:[edi]
        R.ecx = ((R.edx >>> 0)) | 0; // 53f1ac: mov ecx, edx
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 53f1ae: dec edi
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 53f1af: shr ecx, 2
        R.str('rep movsd'); // 53f1b2: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 53f1b4: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 53f1b6: and ecx, 3
        R.str('rep movsb'); // 53f1b9: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x53f1bb; continue;
      case 0x53f1bb:
        R.eax = (R.m.u32(((R.esp + 0x11b8) | 0) >>> 0)) | 0; // 53f1bb: mov eax, dword ptr [esp + 0x11b8]
        R.ecx = (((R.m.u8(((R.eax + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 53f1c2: movsx ecx, byte ptr [eax + 0x11]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 53f1c6: cmp ecx, ebp
        if (R.cL) { pc = 0x53f2cd; continue; } // 53f1c8: jl 0x53f2cd
        pc = 0x53f1ce; continue;
      case 0x53f1ce:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 53f1ce: cmp bl, 1
        if (!R.zf) { pc = 0x53f228; continue; } // 53f1d1: jne 0x53f228
        pc = 0x53f1d3; continue;
      case 0x53f1d3:
        R.edi = (((R.esp + 0x14) | 0)) | 0; // 53f1d3: lea edi, [esp + 0x14]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f1d7: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53f1da: xor eax, eax
        R.str('repne scasb'); // 53f1dc: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f1de: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53f1e0: dec ecx
        if (R.zf) { pc = 0x53f20f; continue; } // 53f1e1: je 0x53f20f
        pc = 0x53f1e3; continue;
      case 0x53f1e3:
        R.edi = (0x9b7630) | 0; // 53f1e3: mov edi, 0x9b7630
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f1e8: or ecx, 0xffffffff
        R.str('repne scasb'); // 53f1eb: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f1ed: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 53f1ef: sub edi, ecx
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 53f1f1: lea edx, [esp + 0x14]
        R.esi = ((R.edi >>> 0)) | 0; // 53f1f5: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 53f1f7: mov edi, edx
        R.edx = ((R.ecx >>> 0)) | 0; // 53f1f9: mov edx, ecx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f1fb: or ecx, 0xffffffff
        R.str('repne scasb'); // 53f1fe: repne scasb al, byte ptr es:[edi]
        R.ecx = ((R.edx >>> 0)) | 0; // 53f200: mov ecx, edx
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 53f202: dec edi
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 53f203: shr ecx, 2
        R.str('rep movsd'); // 53f206: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 53f208: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 53f20a: and ecx, 3
        R.str('rep movsb'); // 53f20d: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x53f20f; continue;
      case 0x53f20f:
        R.push(0xad9c64); // 53f20f: push 0xad9c64
        R.push(0x9b75c0); // 53f214: push 0x9b75c0
        R.push(0xde1f64); // 53f219: push 0xde1f64
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 53f21e: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 53f223: add esp, 0xc
        pc = 0x53f29f; continue; // 53f226: jmp 0x53f29f
      case 0x53f228:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 53f228: cmp bl, 2
        if (R.zf) { pc = 0x53f251; continue; } // 53f22b: je 0x53f251
        pc = 0x53f22d; continue;
      case 0x53f22d:
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 53f22d: cmp bl, 3
        if (R.zf) { pc = 0x53f251; continue; } // 53f230: je 0x53f251
        pc = 0x53f232; continue;
      case 0x53f232:
        R.edi = (((R.esp + 0x14) | 0)) | 0; // 53f232: lea edi, [esp + 0x14]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f236: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53f239: xor eax, eax
        R.str('repne scasb'); // 53f23b: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f23d: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53f23f: dec ecx
        if (!R.zf) { pc = 0x53f2cd; continue; } // 53f240: jne 0x53f2cd
        pc = 0x53f246; continue;
      case 0x53f246:
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 53f246: lea edx, [esp + 0x14]
        R.edi = (0x9b75bc) | 0; // 53f24a: mov edi, 0x9b75bc
        pc = 0x53f2a8; continue; // 53f24f: jmp 0x53f2a8
      case 0x53f251:
        R.edi = (((R.esp + 0x14) | 0)) | 0; // 53f251: lea edi, [esp + 0x14]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f255: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53f258: xor eax, eax
        R.str('repne scasb'); // 53f25a: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f25c: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53f25e: dec ecx
        if (R.zf) { pc = 0x53f28d; continue; } // 53f25f: je 0x53f28d
        pc = 0x53f261; continue;
      case 0x53f261:
        R.edi = (0x9b7630) | 0; // 53f261: mov edi, 0x9b7630
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f266: or ecx, 0xffffffff
        R.str('repne scasb'); // 53f269: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f26b: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 53f26d: sub edi, ecx
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 53f26f: lea edx, [esp + 0x14]
        R.esi = ((R.edi >>> 0)) | 0; // 53f273: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 53f275: mov edi, edx
        R.edx = ((R.ecx >>> 0)) | 0; // 53f277: mov edx, ecx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f279: or ecx, 0xffffffff
        R.str('repne scasb'); // 53f27c: repne scasb al, byte ptr es:[edi]
        R.ecx = ((R.edx >>> 0)) | 0; // 53f27e: mov ecx, edx
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 53f280: dec edi
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 53f281: shr ecx, 2
        R.str('rep movsd'); // 53f284: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 53f286: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 53f288: and ecx, 3
        R.str('rep movsb'); // 53f28b: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x53f28d; continue;
      case 0x53f28d:
        R.push(0x9b75b0); // 53f28d: push 0x9b75b0
        R.push(0xde1f64); // 53f292: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 53f297: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 53f29c: add esp, 8
        pc = 0x53f29f; continue;
      case 0x53f29f:
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 53f29f: lea edx, [esp + 0x14]
        R.edi = (0xde1f64) | 0; // 53f2a3: mov edi, 0xde1f64
        pc = 0x53f2a8; continue;
      case 0x53f2a8:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f2a8: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53f2ab: xor eax, eax
        R.str('repne scasb'); // 53f2ad: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f2af: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 53f2b1: sub edi, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 53f2b3: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 53f2b5: mov edi, edx
        R.edx = ((R.ecx >>> 0)) | 0; // 53f2b7: mov edx, ecx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f2b9: or ecx, 0xffffffff
        R.str('repne scasb'); // 53f2bc: repne scasb al, byte ptr es:[edi]
        R.ecx = ((R.edx >>> 0)) | 0; // 53f2be: mov ecx, edx
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 53f2c0: dec edi
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 53f2c1: shr ecx, 2
        R.str('rep movsd'); // 53f2c4: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 53f2c6: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 53f2c8: and ecx, 3
        R.str('rep movsb'); // 53f2cb: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x53f2cd; continue;
      case 0x53f2cd:
        R.eax = (R.m.u32(((R.esp + 0x11b8) | 0) >>> 0)) | 0; // 53f2cd: mov eax, dword ptr [esp + 0x11b8]
        R.ecx = (((R.m.u8(((R.eax + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 53f2d4: movsx ecx, byte ptr [eax + 0x12]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 53f2d8: cmp ecx, ebp
        if (R.cL) { pc = 0x53f3af; continue; } // 53f2da: jl 0x53f3af
        pc = 0x53f2e0; continue;
      case 0x53f2e0:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 53f2e0: cmp bl, 1
        if (!R.zf) { pc = 0x53f33d; continue; } // 53f2e3: jne 0x53f33d
        pc = 0x53f2e5; continue;
      case 0x53f2e5:
        R.edi = (((R.esp + 0x14) | 0)) | 0; // 53f2e5: lea edi, [esp + 0x14]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f2e9: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53f2ec: xor eax, eax
        R.str('repne scasb'); // 53f2ee: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f2f0: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53f2f2: dec ecx
        if (R.zf) { pc = 0x53f321; continue; } // 53f2f3: je 0x53f321
        pc = 0x53f2f5; continue;
      case 0x53f2f5:
        R.edi = (0x9b7630) | 0; // 53f2f5: mov edi, 0x9b7630
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f2fa: or ecx, 0xffffffff
        R.str('repne scasb'); // 53f2fd: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f2ff: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 53f301: sub edi, ecx
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 53f303: lea edx, [esp + 0x14]
        R.esi = ((R.edi >>> 0)) | 0; // 53f307: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 53f309: mov edi, edx
        R.edx = ((R.ecx >>> 0)) | 0; // 53f30b: mov edx, ecx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f30d: or ecx, 0xffffffff
        R.str('repne scasb'); // 53f310: repne scasb al, byte ptr es:[edi]
        R.ecx = ((R.edx >>> 0)) | 0; // 53f312: mov ecx, edx
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 53f314: dec edi
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 53f315: shr ecx, 2
        R.str('rep movsd'); // 53f318: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 53f31a: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 53f31c: and ecx, 3
        R.str('rep movsb'); // 53f31f: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x53f321; continue;
      case 0x53f321:
        R.push(0xad9c64); // 53f321: push 0xad9c64
        R.push(0x9b7588); // 53f326: push 0x9b7588
        R.push(0xde1f64); // 53f32b: push 0xde1f64
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 53f330: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 53f335: add esp, 0xc
        pc = 0x53f573; continue; // 53f338: jmp 0x53f573
      case 0x53f33d:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 53f33d: cmp bl, 2
        if (R.zf) { pc = 0x53f369; continue; } // 53f340: je 0x53f369
        pc = 0x53f342; continue;
      case 0x53f342:
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 53f342: cmp bl, 3
        if (R.zf) { pc = 0x53f369; continue; } // 53f345: je 0x53f369
        pc = 0x53f347; continue;
      case 0x53f347:
        R.edi = (((R.esp + 0x14) | 0)) | 0; // 53f347: lea edi, [esp + 0x14]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f34b: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53f34e: xor eax, eax
        R.str('repne scasb'); // 53f350: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f352: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53f354: dec ecx
        if (!R.zf) { pc = 0x53f5a1; continue; } // 53f355: jne 0x53f5a1
        pc = 0x53f35b; continue;
      case 0x53f35b:
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 53f35b: lea edx, [esp + 0x14]
        R.edi = (0x9b7584) | 0; // 53f35f: mov edi, 0x9b7584
        pc = 0x53f57c; continue; // 53f364: jmp 0x53f57c
      case 0x53f369:
        R.edi = (((R.esp + 0x14) | 0)) | 0; // 53f369: lea edi, [esp + 0x14]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f36d: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53f370: xor eax, eax
        R.str('repne scasb'); // 53f372: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f374: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53f376: dec ecx
        if (R.zf) { pc = 0x53f3a5; continue; } // 53f377: je 0x53f3a5
        pc = 0x53f379; continue;
      case 0x53f379:
        R.edi = (0x9b7630) | 0; // 53f379: mov edi, 0x9b7630
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f37e: or ecx, 0xffffffff
        R.str('repne scasb'); // 53f381: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f383: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 53f385: sub edi, ecx
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 53f387: lea edx, [esp + 0x14]
        R.esi = ((R.edi >>> 0)) | 0; // 53f38b: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 53f38d: mov edi, edx
        R.edx = ((R.ecx >>> 0)) | 0; // 53f38f: mov edx, ecx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f391: or ecx, 0xffffffff
        R.str('repne scasb'); // 53f394: repne scasb al, byte ptr es:[edi]
        R.ecx = ((R.edx >>> 0)) | 0; // 53f396: mov ecx, edx
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 53f398: dec edi
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 53f399: shr ecx, 2
        R.str('rep movsd'); // 53f39c: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 53f39e: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 53f3a0: and ecx, 3
        R.str('rep movsb'); // 53f3a3: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x53f3a5; continue;
      case 0x53f3a5:
        R.push(0x9b756c); // 53f3a5: push 0x9b756c
        pc = 0x53f566; continue; // 53f3aa: jmp 0x53f566
      case 0x53f3af:
        R.ecx = (((R.m.u8(((R.eax + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 53f3af: movsx ecx, byte ptr [eax + 0x14]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 53f3b3: cmp ecx, ebp
        if (R.cL) { pc = 0x53f496; continue; } // 53f3b5: jl 0x53f496
        pc = 0x53f3bb; continue;
      case 0x53f3bb:
        R.edx = (((R.m.u8(((R.eax + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 53f3bb: movsx edx, byte ptr [eax + 0x13]
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 53f3bf: cmp edx, ebp
        if (R.cL) { pc = 0x53f496; continue; } // 53f3c1: jl 0x53f496
        pc = 0x53f3c7; continue;
      case 0x53f3c7:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 53f3c7: cmp bl, 1
        if (!R.zf) { pc = 0x53f424; continue; } // 53f3ca: jne 0x53f424
        pc = 0x53f3cc; continue;
      case 0x53f3cc:
        R.edi = (((R.esp + 0x14) | 0)) | 0; // 53f3cc: lea edi, [esp + 0x14]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f3d0: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53f3d3: xor eax, eax
        R.str('repne scasb'); // 53f3d5: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f3d7: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53f3d9: dec ecx
        if (R.zf) { pc = 0x53f408; continue; } // 53f3da: je 0x53f408
        pc = 0x53f3dc; continue;
      case 0x53f3dc:
        R.edi = (0x9b7630) | 0; // 53f3dc: mov edi, 0x9b7630
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f3e1: or ecx, 0xffffffff
        R.str('repne scasb'); // 53f3e4: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f3e6: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 53f3e8: sub edi, ecx
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 53f3ea: lea edx, [esp + 0x14]
        R.esi = ((R.edi >>> 0)) | 0; // 53f3ee: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 53f3f0: mov edi, edx
        R.edx = ((R.ecx >>> 0)) | 0; // 53f3f2: mov edx, ecx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f3f4: or ecx, 0xffffffff
        R.str('repne scasb'); // 53f3f7: repne scasb al, byte ptr es:[edi]
        R.ecx = ((R.edx >>> 0)) | 0; // 53f3f9: mov ecx, edx
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 53f3fb: dec edi
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 53f3fc: shr ecx, 2
        R.str('rep movsd'); // 53f3ff: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 53f401: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 53f403: and ecx, 3
        R.str('rep movsb'); // 53f406: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x53f408; continue;
      case 0x53f408:
        R.push(0xad9c64); // 53f408: push 0xad9c64
        R.push(0x9b7544); // 53f40d: push 0x9b7544
        R.push(0xde1f64); // 53f412: push 0xde1f64
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 53f417: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 53f41c: add esp, 0xc
        pc = 0x53f573; continue; // 53f41f: jmp 0x53f573
      case 0x53f424:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 53f424: cmp bl, 2
        if (R.zf) { pc = 0x53f450; continue; } // 53f427: je 0x53f450
        pc = 0x53f429; continue;
      case 0x53f429:
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 53f429: cmp bl, 3
        if (R.zf) { pc = 0x53f450; continue; } // 53f42c: je 0x53f450
        pc = 0x53f42e; continue;
      case 0x53f42e:
        R.edi = (((R.esp + 0x14) | 0)) | 0; // 53f42e: lea edi, [esp + 0x14]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f432: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53f435: xor eax, eax
        R.str('repne scasb'); // 53f437: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f439: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53f43b: dec ecx
        if (!R.zf) { pc = 0x53f5a1; continue; } // 53f43c: jne 0x53f5a1
        pc = 0x53f442; continue;
      case 0x53f442:
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 53f442: lea edx, [esp + 0x14]
        R.edi = (0x9b7540) | 0; // 53f446: mov edi, 0x9b7540
        pc = 0x53f57c; continue; // 53f44b: jmp 0x53f57c
      case 0x53f450:
        R.edi = (((R.esp + 0x14) | 0)) | 0; // 53f450: lea edi, [esp + 0x14]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f454: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53f457: xor eax, eax
        R.str('repne scasb'); // 53f459: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f45b: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53f45d: dec ecx
        if (R.zf) { pc = 0x53f48c; continue; } // 53f45e: je 0x53f48c
        pc = 0x53f460; continue;
      case 0x53f460:
        R.edi = (0x9b7630) | 0; // 53f460: mov edi, 0x9b7630
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f465: or ecx, 0xffffffff
        R.str('repne scasb'); // 53f468: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f46a: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 53f46c: sub edi, ecx
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 53f46e: lea edx, [esp + 0x14]
        R.esi = ((R.edi >>> 0)) | 0; // 53f472: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 53f474: mov edi, edx
        R.edx = ((R.ecx >>> 0)) | 0; // 53f476: mov edx, ecx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f478: or ecx, 0xffffffff
        R.str('repne scasb'); // 53f47b: repne scasb al, byte ptr es:[edi]
        R.ecx = ((R.edx >>> 0)) | 0; // 53f47d: mov ecx, edx
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 53f47f: dec edi
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 53f480: shr ecx, 2
        R.str('rep movsd'); // 53f483: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 53f485: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 53f487: and ecx, 3
        R.str('rep movsb'); // 53f48a: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x53f48c; continue;
      case 0x53f48c:
        R.push(0x9b7528); // 53f48c: push 0x9b7528
        pc = 0x53f566; continue; // 53f491: jmp 0x53f566
      case 0x53f496:
        R.eax = (((R.m.u8(((R.eax + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 53f496: movsx eax, byte ptr [eax + 0x13]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 53f49a: cmp eax, ebp
        if (R.cL) { pc = 0x53f5a1; continue; } // 53f49c: jl 0x53f5a1
        pc = 0x53f4a2; continue;
      case 0x53f4a2:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 53f4a2: cmp bl, 1
        if (!R.zf) { pc = 0x53f4fc; continue; } // 53f4a5: jne 0x53f4fc
        pc = 0x53f4a7; continue;
      case 0x53f4a7:
        R.edi = (((R.esp + 0x14) | 0)) | 0; // 53f4a7: lea edi, [esp + 0x14]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f4ab: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53f4ae: xor eax, eax
        R.str('repne scasb'); // 53f4b0: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f4b2: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53f4b4: dec ecx
        if (R.zf) { pc = 0x53f4e3; continue; } // 53f4b5: je 0x53f4e3
        pc = 0x53f4b7; continue;
      case 0x53f4b7:
        R.edi = (0x9b7630) | 0; // 53f4b7: mov edi, 0x9b7630
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f4bc: or ecx, 0xffffffff
        R.str('repne scasb'); // 53f4bf: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f4c1: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 53f4c3: sub edi, ecx
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 53f4c5: lea edx, [esp + 0x14]
        R.esi = ((R.edi >>> 0)) | 0; // 53f4c9: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 53f4cb: mov edi, edx
        R.edx = ((R.ecx >>> 0)) | 0; // 53f4cd: mov edx, ecx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f4cf: or ecx, 0xffffffff
        R.str('repne scasb'); // 53f4d2: repne scasb al, byte ptr es:[edi]
        R.ecx = ((R.edx >>> 0)) | 0; // 53f4d4: mov ecx, edx
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 53f4d6: dec edi
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 53f4d7: shr ecx, 2
        R.str('rep movsd'); // 53f4da: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 53f4dc: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 53f4de: and ecx, 3
        R.str('rep movsb'); // 53f4e1: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x53f4e3; continue;
      case 0x53f4e3:
        R.push(0xad9c64); // 53f4e3: push 0xad9c64
        R.push(0x9b7508); // 53f4e8: push 0x9b7508
        R.push(0xde1f64); // 53f4ed: push 0xde1f64
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 53f4f2: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 53f4f7: add esp, 0xc
        pc = 0x53f573; continue; // 53f4fa: jmp 0x53f573
      case 0x53f4fc:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 53f4fc: cmp bl, 2
        if (R.zf) { pc = 0x53f525; continue; } // 53f4ff: je 0x53f525
        pc = 0x53f501; continue;
      case 0x53f501:
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 53f501: cmp bl, 3
        if (R.zf) { pc = 0x53f525; continue; } // 53f504: je 0x53f525
        pc = 0x53f506; continue;
      case 0x53f506:
        R.edi = (((R.esp + 0x14) | 0)) | 0; // 53f506: lea edi, [esp + 0x14]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f50a: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53f50d: xor eax, eax
        R.str('repne scasb'); // 53f50f: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f511: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53f513: dec ecx
        if (!R.zf) { pc = 0x53f5a1; continue; } // 53f514: jne 0x53f5a1
        pc = 0x53f51a; continue;
      case 0x53f51a:
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 53f51a: lea edx, [esp + 0x14]
        R.edi = (0x9b7504) | 0; // 53f51e: mov edi, 0x9b7504
        pc = 0x53f57c; continue; // 53f523: jmp 0x53f57c
      case 0x53f525:
        R.edi = (((R.esp + 0x14) | 0)) | 0; // 53f525: lea edi, [esp + 0x14]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f529: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53f52c: xor eax, eax
        R.str('repne scasb'); // 53f52e: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f530: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53f532: dec ecx
        if (R.zf) { pc = 0x53f561; continue; } // 53f533: je 0x53f561
        pc = 0x53f535; continue;
      case 0x53f535:
        R.edi = (0x9b7630) | 0; // 53f535: mov edi, 0x9b7630
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f53a: or ecx, 0xffffffff
        R.str('repne scasb'); // 53f53d: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f53f: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 53f541: sub edi, ecx
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 53f543: lea edx, [esp + 0x14]
        R.esi = ((R.edi >>> 0)) | 0; // 53f547: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 53f549: mov edi, edx
        R.edx = ((R.ecx >>> 0)) | 0; // 53f54b: mov edx, ecx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f54d: or ecx, 0xffffffff
        R.str('repne scasb'); // 53f550: repne scasb al, byte ptr es:[edi]
        R.ecx = ((R.edx >>> 0)) | 0; // 53f552: mov ecx, edx
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 53f554: dec edi
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 53f555: shr ecx, 2
        R.str('rep movsd'); // 53f558: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 53f55a: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 53f55c: and ecx, 3
        R.str('rep movsb'); // 53f55f: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x53f561; continue;
      case 0x53f561:
        R.push(0x9b74f8); // 53f561: push 0x9b74f8
        pc = 0x53f566; continue;
      case 0x53f566:
        R.push(0xde1f64); // 53f566: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 53f56b: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 53f570: add esp, 8
        pc = 0x53f573; continue;
      case 0x53f573:
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 53f573: lea edx, [esp + 0x14]
        R.edi = (0xde1f64) | 0; // 53f577: mov edi, 0xde1f64
        pc = 0x53f57c; continue;
      case 0x53f57c:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f57c: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53f57f: xor eax, eax
        R.str('repne scasb'); // 53f581: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f583: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 53f585: sub edi, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 53f587: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 53f589: mov edi, edx
        R.edx = ((R.ecx >>> 0)) | 0; // 53f58b: mov edx, ecx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f58d: or ecx, 0xffffffff
        R.str('repne scasb'); // 53f590: repne scasb al, byte ptr es:[edi]
        R.ecx = ((R.edx >>> 0)) | 0; // 53f592: mov ecx, edx
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 53f594: dec edi
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 53f595: shr ecx, 2
        R.str('rep movsd'); // 53f598: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 53f59a: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 53f59c: and ecx, 3
        R.str('rep movsb'); // 53f59f: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x53f5a1; continue;
      case 0x53f5a1:
        R.eax = (R.m.u32(((R.esp + 0x11b8) | 0) >>> 0)) | 0; // 53f5a1: mov eax, dword ptr [esp + 0x11b8]
        R.ecx = (((R.m.u8(((R.eax + 0x15) | 0) >>> 0)) << 24 >> 24)) | 0; // 53f5a8: movsx ecx, byte ptr [eax + 0x15]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 53f5ac: cmp ecx, ebp
        if (R.cL) { pc = 0x53f7aa; continue; } // 53f5ae: jl 0x53f7aa
        pc = 0x53f5b4; continue;
      case 0x53f5b4:
        R.edx = (((R.m.u8(((R.eax + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 53f5b4: movsx edx, byte ptr [eax + 0x14]
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 53f5b8: cmp edx, ebp
        if (!R.cL) { pc = 0x53f6b3; continue; } // 53f5ba: jge 0x53f6b3
        pc = 0x53f5c0; continue;
      case 0x53f5c0:
        R.ecx = (((R.m.u8(((R.eax + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 53f5c0: movsx ecx, byte ptr [eax + 0x17]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 53f5c4: cmp ecx, ebp
        if (!R.cL) { pc = 0x53f6b3; continue; } // 53f5c6: jge 0x53f6b3
        pc = 0x53f5cc; continue;
      case 0x53f5cc:
        R.edx = (((R.m.u8(((R.eax + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 53f5cc: movsx edx, byte ptr [eax + 0x18]
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 53f5d0: cmp edx, ebp
        if (!R.cL) { pc = 0x53f6b3; continue; } // 53f5d2: jge 0x53f6b3
        pc = 0x53f5d8; continue;
      case 0x53f5d8:
        R.eax = (((R.m.u8(((R.eax + 0x1a) | 0) >>> 0)) << 24 >> 24)) | 0; // 53f5d8: movsx eax, byte ptr [eax + 0x1a]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 53f5dc: cmp eax, ebp
        if (!R.cL) { pc = 0x53f6b3; continue; } // 53f5de: jge 0x53f6b3
        pc = 0x53f5e4; continue;
      case 0x53f5e4:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 53f5e4: cmp bl, 1
        if (!R.zf) { pc = 0x53f634; continue; } // 53f5e7: jne 0x53f634
        pc = 0x53f5e9; continue;
      case 0x53f5e9:
        R.edi = (((R.esp + 0x14) | 0)) | 0; // 53f5e9: lea edi, [esp + 0x14]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f5ed: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53f5f0: xor eax, eax
        R.str('repne scasb'); // 53f5f2: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f5f4: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53f5f6: dec ecx
        if (R.zf) { pc = 0x53f625; continue; } // 53f5f7: je 0x53f625
        pc = 0x53f5f9; continue;
      case 0x53f5f9:
        R.edi = (0x9b7630) | 0; // 53f5f9: mov edi, 0x9b7630
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f5fe: or ecx, 0xffffffff
        R.str('repne scasb'); // 53f601: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f603: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 53f605: sub edi, ecx
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 53f607: lea edx, [esp + 0x14]
        R.esi = ((R.edi >>> 0)) | 0; // 53f60b: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 53f60d: mov edi, edx
        R.edx = ((R.ecx >>> 0)) | 0; // 53f60f: mov edx, ecx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f611: or ecx, 0xffffffff
        R.str('repne scasb'); // 53f614: repne scasb al, byte ptr es:[edi]
        R.ecx = ((R.edx >>> 0)) | 0; // 53f616: mov ecx, edx
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 53f618: dec edi
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 53f619: shr ecx, 2
        R.str('rep movsd'); // 53f61c: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 53f61e: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 53f620: and ecx, 3
        R.str('rep movsb'); // 53f623: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x53f625; continue;
      case 0x53f625:
        R.push(0xad9c64); // 53f625: push 0xad9c64
        R.push(0x9b74dc); // 53f62a: push 0x9b74dc
        pc = 0x53f76f; continue; // 53f62f: jmp 0x53f76f
      case 0x53f634:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 53f634: cmp bl, 2
        if (R.zf) { pc = 0x53f660; continue; } // 53f637: je 0x53f660
        pc = 0x53f639; continue;
      case 0x53f639:
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 53f639: cmp bl, 3
        if (R.zf) { pc = 0x53f660; continue; } // 53f63c: je 0x53f660
        pc = 0x53f63e; continue;
      case 0x53f63e:
        R.edi = (((R.esp + 0x14) | 0)) | 0; // 53f63e: lea edi, [esp + 0x14]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f642: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53f645: xor eax, eax
        R.str('repne scasb'); // 53f647: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f649: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53f64b: dec ecx
        if (!R.zf) { pc = 0x53f7aa; continue; } // 53f64c: jne 0x53f7aa
        pc = 0x53f652; continue;
      case 0x53f652:
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 53f652: lea edx, [esp + 0x14]
        R.edi = (0x9b74d8) | 0; // 53f656: mov edi, 0x9b74d8
        pc = 0x53f785; continue; // 53f65b: jmp 0x53f785
      case 0x53f660:
        R.edi = (((R.esp + 0x14) | 0)) | 0; // 53f660: lea edi, [esp + 0x14]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f664: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53f667: xor eax, eax
        R.str('repne scasb'); // 53f669: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f66b: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53f66d: dec ecx
        if (R.zf) { pc = 0x53f69c; continue; } // 53f66e: je 0x53f69c
        pc = 0x53f670; continue;
      case 0x53f670:
        R.edi = (0x9b7630) | 0; // 53f670: mov edi, 0x9b7630
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f675: or ecx, 0xffffffff
        R.str('repne scasb'); // 53f678: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f67a: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 53f67c: sub edi, ecx
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 53f67e: lea edx, [esp + 0x14]
        R.esi = ((R.edi >>> 0)) | 0; // 53f682: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 53f684: mov edi, edx
        R.edx = ((R.ecx >>> 0)) | 0; // 53f686: mov edx, ecx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f688: or ecx, 0xffffffff
        R.str('repne scasb'); // 53f68b: repne scasb al, byte ptr es:[edi]
        R.ecx = ((R.edx >>> 0)) | 0; // 53f68d: mov ecx, edx
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 53f68f: dec edi
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 53f690: shr ecx, 2
        R.str('rep movsd'); // 53f693: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 53f695: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 53f697: and ecx, 3
        R.str('rep movsb'); // 53f69a: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x53f69c; continue;
      case 0x53f69c:
        R.push(0x9b74d0); // 53f69c: push 0x9b74d0
        R.push(0xde1f64); // 53f6a1: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 53f6a6: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 53f6ab: add esp, 8
        pc = 0x53f77c; continue; // 53f6ae: jmp 0x53f77c
      case 0x53f6b3:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 53f6b3: cmp bl, 1
        if (!R.zf) { pc = 0x53f700; continue; } // 53f6b6: jne 0x53f700
        pc = 0x53f6b8; continue;
      case 0x53f6b8:
        R.edi = (((R.esp + 0x14) | 0)) | 0; // 53f6b8: lea edi, [esp + 0x14]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f6bc: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53f6bf: xor eax, eax
        R.str('repne scasb'); // 53f6c1: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f6c3: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53f6c5: dec ecx
        if (R.zf) { pc = 0x53f6f4; continue; } // 53f6c6: je 0x53f6f4
        pc = 0x53f6c8; continue;
      case 0x53f6c8:
        R.edi = (0x9b7630) | 0; // 53f6c8: mov edi, 0x9b7630
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f6cd: or ecx, 0xffffffff
        R.str('repne scasb'); // 53f6d0: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f6d2: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 53f6d4: sub edi, ecx
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 53f6d6: lea edx, [esp + 0x14]
        R.esi = ((R.edi >>> 0)) | 0; // 53f6da: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 53f6dc: mov edi, edx
        R.edx = ((R.ecx >>> 0)) | 0; // 53f6de: mov edx, ecx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f6e0: or ecx, 0xffffffff
        R.str('repne scasb'); // 53f6e3: repne scasb al, byte ptr es:[edi]
        R.ecx = ((R.edx >>> 0)) | 0; // 53f6e5: mov ecx, edx
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 53f6e7: dec edi
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 53f6e8: shr ecx, 2
        R.str('rep movsd'); // 53f6eb: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 53f6ed: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 53f6ef: and ecx, 3
        R.str('rep movsb'); // 53f6f2: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x53f6f4; continue;
      case 0x53f6f4:
        R.push(0xad9c64); // 53f6f4: push 0xad9c64
        R.push(0x9b74b4); // 53f6f9: push 0x9b74b4
        pc = 0x53f76f; continue; // 53f6fe: jmp 0x53f76f
      case 0x53f700:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 53f700: cmp bl, 2
        if (R.zf) { pc = 0x53f729; continue; } // 53f703: je 0x53f729
        pc = 0x53f705; continue;
      case 0x53f705:
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 53f705: cmp bl, 3
        if (R.zf) { pc = 0x53f729; continue; } // 53f708: je 0x53f729
        pc = 0x53f70a; continue;
      case 0x53f70a:
        R.edi = (((R.esp + 0x14) | 0)) | 0; // 53f70a: lea edi, [esp + 0x14]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f70e: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53f711: xor eax, eax
        R.str('repne scasb'); // 53f713: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f715: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53f717: dec ecx
        if (!R.zf) { pc = 0x53f7aa; continue; } // 53f718: jne 0x53f7aa
        pc = 0x53f71e; continue;
      case 0x53f71e:
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 53f71e: lea edx, [esp + 0x14]
        R.edi = (0x9b74b0) | 0; // 53f722: mov edi, 0x9b74b0
        pc = 0x53f785; continue; // 53f727: jmp 0x53f785
      case 0x53f729:
        R.edi = (((R.esp + 0x14) | 0)) | 0; // 53f729: lea edi, [esp + 0x14]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f72d: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53f730: xor eax, eax
        R.str('repne scasb'); // 53f732: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f734: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53f736: dec ecx
        if (R.zf) { pc = 0x53f765; continue; } // 53f737: je 0x53f765
        pc = 0x53f739; continue;
      case 0x53f739:
        R.edi = (0x9b7630) | 0; // 53f739: mov edi, 0x9b7630
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f73e: or ecx, 0xffffffff
        R.str('repne scasb'); // 53f741: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f743: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 53f745: sub edi, ecx
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 53f747: lea edx, [esp + 0x14]
        R.esi = ((R.edi >>> 0)) | 0; // 53f74b: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 53f74d: mov edi, edx
        R.edx = ((R.ecx >>> 0)) | 0; // 53f74f: mov edx, ecx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f751: or ecx, 0xffffffff
        R.str('repne scasb'); // 53f754: repne scasb al, byte ptr es:[edi]
        R.ecx = ((R.edx >>> 0)) | 0; // 53f756: mov ecx, edx
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 53f758: dec edi
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 53f759: shr ecx, 2
        R.str('rep movsd'); // 53f75c: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 53f75e: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 53f760: and ecx, 3
        R.str('rep movsb'); // 53f763: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x53f765; continue;
      case 0x53f765:
        R.push(0xad9c64); // 53f765: push 0xad9c64
        R.push(0x9b7484); // 53f76a: push 0x9b7484
        pc = 0x53f76f; continue;
      case 0x53f76f:
        R.push(0xde1f64); // 53f76f: push 0xde1f64
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 53f774: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 53f779: add esp, 0xc
        pc = 0x53f77c; continue;
      case 0x53f77c:
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 53f77c: lea edx, [esp + 0x14]
        R.edi = (0xde1f64) | 0; // 53f780: mov edi, 0xde1f64
        pc = 0x53f785; continue;
      case 0x53f785:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f785: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53f788: xor eax, eax
        R.str('repne scasb'); // 53f78a: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f78c: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 53f78e: sub edi, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 53f790: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 53f792: mov edi, edx
        R.edx = ((R.ecx >>> 0)) | 0; // 53f794: mov edx, ecx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f796: or ecx, 0xffffffff
        R.str('repne scasb'); // 53f799: repne scasb al, byte ptr es:[edi]
        R.ecx = ((R.edx >>> 0)) | 0; // 53f79b: mov ecx, edx
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 53f79d: dec edi
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 53f79e: shr ecx, 2
        R.str('rep movsd'); // 53f7a1: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 53f7a3: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 53f7a5: and ecx, 3
        R.str('rep movsb'); // 53f7a8: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x53f7aa; continue;
      case 0x53f7aa:
        R.edx = (R.m.u32(((R.esp + 0x11b8) | 0) >>> 0)) | 0; // 53f7aa: mov edx, dword ptr [esp + 0x11b8]
        R.eax = (((R.m.u8(((R.edx + 0xf) | 0) >>> 0)) << 24 >> 24)) | 0; // 53f7b1: movsx eax, byte ptr [edx + 0xf]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 53f7b5: cmp eax, ebp
        if (!R.cL) { pc = 0x53f7df; continue; } // 53f7b7: jge 0x53f7df
        pc = 0x53f7b9; continue;
      case 0x53f7b9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53f7b9: mov al, byte ptr [esp + 0x10]
        R.edi = (((R.esp + 0x14) | 0)) | 0; // 53f7bd: lea edi, [esp + 0x14]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 53f7c1: dec al
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f7c3: or ecx, 0xffffffff
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 53f7c6: mov byte ptr [esp + 0x10], al
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53f7ca: xor eax, eax
        R.str('repne scasb'); // 53f7cc: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f7ce: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53f7d0: dec ecx
        if (!R.zf) { pc = 0x53f805; continue; } // 53f7d1: jne 0x53f805
        pc = 0x53f7d3; continue;
      case 0x53f7d3:
        R.sub(R.m.u8(((R.esp + 0x10) | 0) >>> 0), 0xa, 8); // 53f7d3: cmp byte ptr [esp + 0x10], 0xa
        if (R.cf) { pc = 0x53f805; continue; } // 53f7d8: jb 0x53f805
        pc = 0x53f7da; continue;
      case 0x53f7da:
        pc = 0x53ef67; continue; // 53f7da: jmp 0x53ef67
      case 0x53f7df:
        R.edi = (((R.esp + 0x14) | 0)) | 0; // 53f7df: lea edi, [esp + 0x14]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f7e3: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53f7e6: xor eax, eax
        R.str('repne scasb'); // 53f7e8: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f7ea: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 53f7ec: sub edi, ecx
        R.edx = ((R.ecx >>> 0)) | 0; // 53f7ee: mov edx, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 53f7f0: mov esi, edi
        R.edi = (R.m.u32(((R.esp + 0x11bc) | 0) >>> 0)) | 0; // 53f7f2: mov edi, dword ptr [esp + 0x11bc]
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 53f7f9: shr ecx, 2
        R.str('rep movsd'); // 53f7fc: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 53f7fe: mov ecx, edx
        pc = 0x53fd23; continue; // 53f800: jmp 0x53fd23
      case 0x53f805:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53f805: mov al, byte ptr [esp + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 53f809: test al, al
        if (!R.zf) { pc = 0x53f8ef; continue; } // 53f80b: jne 0x53f8ef
        pc = 0x53f811; continue;
      case 0x53f811:
        R.sub(R.m.u8(((R.edx + 0x14) | 0) >>> 0), 0xf, 8); // 53f811: cmp byte ptr [edx + 0x14], 0xf
        if (R.cL) { pc = 0x53f81b; continue; } // 53f815: jl 0x53f81b
        pc = 0x53f817; continue;
      case 0x53f817:
        R.m.w8(((R.edx + 0x13) | 0) >>> 0, 0xf); // 53f817: mov byte ptr [edx + 0x13], 0xf
        pc = 0x53f81b; continue;
      case 0x53f81b:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 53f81b: cmp bl, 1
        if (!R.zf) { pc = 0x53f83c; continue; } // 53f81e: jne 0x53f83c
        pc = 0x53f820; continue;
      case 0x53f820:
        R.push(0xad9c64); // 53f820: push 0xad9c64
        R.push(0x9b7544); // 53f825: push 0x9b7544
        R.push(0xde1f64); // 53f82a: push 0xde1f64
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 53f82f: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 53f834: add esp, 0xc
        pc = 0x53f8c1; continue; // 53f837: jmp 0x53f8c1
      case 0x53f83c:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 53f83c: cmp bl, 2
        if (R.zf) { pc = 0x53f873; continue; } // 53f83f: je 0x53f873
        pc = 0x53f841; continue;
      case 0x53f841:
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 53f841: cmp bl, 3
        if (R.zf) { pc = 0x53f873; continue; } // 53f844: je 0x53f873
        pc = 0x53f846; continue;
      case 0x53f846:
        R.edi = (((R.esp + 0x14) | 0)) | 0; // 53f846: lea edi, [esp + 0x14]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f84a: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53f84d: xor eax, eax
        R.str('repne scasb'); // 53f84f: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f851: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53f853: dec ecx
        if (!R.zf) { pc = 0x53f8ef; continue; } // 53f854: jne 0x53f8ef
        pc = 0x53f85a; continue;
      case 0x53f85a:
        R.push(0xad9c64); // 53f85a: push 0xad9c64
        R.push(0x9b7544); // 53f85f: push 0x9b7544
        R.push(0xde1f64); // 53f864: push 0xde1f64
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 53f869: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 53f86e: add esp, 0xc
        pc = 0x53f8c1; continue; // 53f871: jmp 0x53f8c1
      case 0x53f873:
        R.edi = (((R.esp + 0x14) | 0)) | 0; // 53f873: lea edi, [esp + 0x14]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f877: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53f87a: xor eax, eax
        R.str('repne scasb'); // 53f87c: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f87e: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53f880: dec ecx
        if (R.zf) { pc = 0x53f8af; continue; } // 53f881: je 0x53f8af
        pc = 0x53f883; continue;
      case 0x53f883:
        R.edi = (0x9b7630) | 0; // 53f883: mov edi, 0x9b7630
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f888: or ecx, 0xffffffff
        R.str('repne scasb'); // 53f88b: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f88d: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 53f88f: sub edi, ecx
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 53f891: lea edx, [esp + 0x14]
        R.esi = ((R.edi >>> 0)) | 0; // 53f895: mov esi, edi
        R.ebx = ((R.ecx >>> 0)) | 0; // 53f897: mov ebx, ecx
        R.edi = ((R.edx >>> 0)) | 0; // 53f899: mov edi, edx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f89b: or ecx, 0xffffffff
        R.str('repne scasb'); // 53f89e: repne scasb al, byte ptr es:[edi]
        R.ecx = ((R.ebx >>> 0)) | 0; // 53f8a0: mov ecx, ebx
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 53f8a2: dec edi
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 53f8a3: shr ecx, 2
        R.str('rep movsd'); // 53f8a6: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.ebx >>> 0)) | 0; // 53f8a8: mov ecx, ebx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 53f8aa: and ecx, 3
        R.str('rep movsb'); // 53f8ad: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x53f8af; continue;
      case 0x53f8af:
        R.push(0x9b7528); // 53f8af: push 0x9b7528
        R.push(0xde1f64); // 53f8b4: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 53f8b9: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 53f8be: add esp, 8
        pc = 0x53f8c1; continue;
      case 0x53f8c1:
        R.edi = (0xde1f64) | 0; // 53f8c1: mov edi, 0xde1f64
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f8c6: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53f8c9: xor eax, eax
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 53f8cb: lea edx, [esp + 0x14]
        R.str('repne scasb'); // 53f8cf: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f8d1: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 53f8d3: sub edi, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 53f8d5: mov esi, edi
        R.ebx = ((R.ecx >>> 0)) | 0; // 53f8d7: mov ebx, ecx
        R.edi = ((R.edx >>> 0)) | 0; // 53f8d9: mov edi, edx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f8db: or ecx, 0xffffffff
        R.str('repne scasb'); // 53f8de: repne scasb al, byte ptr es:[edi]
        R.ecx = ((R.ebx >>> 0)) | 0; // 53f8e0: mov ecx, ebx
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 53f8e2: dec edi
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 53f8e3: shr ecx, 2
        R.str('rep movsd'); // 53f8e6: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.ebx >>> 0)) | 0; // 53f8e8: mov ecx, ebx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 53f8ea: and ecx, 3
        R.str('rep movsb'); // 53f8ed: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x53f8ef; continue;
      case 0x53f8ef:
        R.ebx = ((R.ebx & 0xffffff00) | (((0xf) & 0xff) << 0)) | 0; // 53f8ef: mov bl, 0xf
        pc = 0x53f8f1; continue;
      case 0x53f8f1:
        R.edi = (0xad9c64) | 0; // 53f8f1: mov edi, 0xad9c64
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f8f6: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53f8f9: xor eax, eax
        R.edx = (((R.esp + 0x9e4) | 0)) | 0; // 53f8fb: lea edx, [esp + 0x9e4]
        R.str('repne scasb'); // 53f902: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f904: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 53f906: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 53f908: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 53f90a: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 53f90c: mov edi, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11c4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53f90e: mov dl, byte ptr [esp + 0x11c4]
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 53f915: shr ecx, 2
        R.str('rep movsd'); // 53f918: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 53f91a: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 53f91c: and ecx, 3
        R.str('rep movsb'); // 53f91f: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.ecx = (R.m.u32(((R.esp + 0x11b8) | 0) >>> 0)) | 0; // 53f921: mov ecx, dword ptr [esp + 0x11b8]
        R.sub(R.m.u8(((R.ecx + 0x17) | 0) >>> 0), 0xf, 8); // 53f928: cmp byte ptr [ecx + 0x17], 0xf
        if (R.cL) { pc = 0x53fa30; continue; } // 53f92c: jl 0x53fa30
        pc = 0x53f932; continue;
      case 0x53f932:
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 53f932: cmp dl, 1
        if (!R.zf) { pc = 0x53f98b; continue; } // 53f935: jne 0x53f98b
        pc = 0x53f937; continue;
      case 0x53f937:
        R.push(0xad9c64); // 53f937: push 0xad9c64
        R.push(0x9b746c); // 53f93c: push 0x9b746c
        R.push(0xde1f64); // 53f941: push 0xde1f64
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 53f946: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 53f94b: add esp, 0xc
        pc = 0x53f94e; continue;
      case 0x53f94e:
        R.edi = (0xde1f64) | 0; // 53f94e: mov edi, 0xde1f64
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f953: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53f956: xor eax, eax
        R.edx = (((R.esp + 0x9e4) | 0)) | 0; // 53f958: lea edx, [esp + 0x9e4]
        R.str('repne scasb'); // 53f95f: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f961: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 53f963: sub edi, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 53f965: mov esi, edi
        R.ebp = ((R.ecx >>> 0)) | 0; // 53f967: mov ebp, ecx
        R.edi = ((R.edx >>> 0)) | 0; // 53f969: mov edi, edx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f96b: or ecx, 0xffffffff
        R.str('repne scasb'); // 53f96e: repne scasb al, byte ptr es:[edi]
        R.ecx = ((R.ebp >>> 0)) | 0; // 53f970: mov ecx, ebp
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 53f972: dec edi
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 53f973: shr ecx, 2
        R.str('rep movsd'); // 53f976: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11c4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53f978: mov dl, byte ptr [esp + 0x11c4]
        R.ecx = ((R.ebp >>> 0)) | 0; // 53f97f: mov ecx, ebp
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 53f981: and ecx, 3
        R.str('rep movsb'); // 53f984: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x53fa30; continue; // 53f986: jmp 0x53fa30
      case 0x53f98b:
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 53f98b: cmp dl, 2
        if (!R.zf) { pc = 0x53f9e9; continue; } // 53f98e: jne 0x53f9e9
        pc = 0x53f990; continue;
      case 0x53f990:
        R.edi = (((R.esp + 0x9e4) | 0)) | 0; // 53f990: lea edi, [esp + 0x9e4]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f997: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53f99a: xor eax, eax
        R.str('repne scasb'); // 53f99c: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f99e: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53f9a0: dec ecx
        if (R.zf) { pc = 0x53f9d2; continue; } // 53f9a1: je 0x53f9d2
        pc = 0x53f9a3; continue;
      case 0x53f9a3:
        R.edi = (0x9b7630) | 0; // 53f9a3: mov edi, 0x9b7630
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f9a8: or ecx, 0xffffffff
        R.str('repne scasb'); // 53f9ab: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f9ad: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 53f9af: sub edi, ecx
        R.edx = (((R.esp + 0x9e4) | 0)) | 0; // 53f9b1: lea edx, [esp + 0x9e4]
        R.esi = ((R.edi >>> 0)) | 0; // 53f9b8: mov esi, edi
        R.ebp = ((R.ecx >>> 0)) | 0; // 53f9ba: mov ebp, ecx
        R.edi = ((R.edx >>> 0)) | 0; // 53f9bc: mov edi, edx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f9be: or ecx, 0xffffffff
        R.str('repne scasb'); // 53f9c1: repne scasb al, byte ptr es:[edi]
        R.ecx = ((R.ebp >>> 0)) | 0; // 53f9c3: mov ecx, ebp
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 53f9c5: dec edi
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 53f9c6: shr ecx, 2
        R.str('rep movsd'); // 53f9c9: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.ebp >>> 0)) | 0; // 53f9cb: mov ecx, ebp
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 53f9cd: and ecx, 3
        R.str('rep movsb'); // 53f9d0: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x53f9d2; continue;
      case 0x53f9d2:
        R.push(0x9b7464); // 53f9d2: push 0x9b7464
        R.push(0xde1f64); // 53f9d7: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 53f9dc: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 53f9e1: add esp, 8
        pc = 0x53f94e; continue; // 53f9e4: jmp 0x53f94e
      case 0x53f9e9:
        R.sub(((R.edx >>> 0) & 0xff), 0x4, 8); // 53f9e9: cmp dl, 4
        if (!R.zf) { pc = 0x53fa30; continue; } // 53f9ec: jne 0x53fa30
        pc = 0x53f9ee; continue;
      case 0x53f9ee:
        R.edi = (((R.esp + 0x9e4) | 0)) | 0; // 53f9ee: lea edi, [esp + 0x9e4]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53f9f5: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53f9f8: xor eax, eax
        R.str('repne scasb'); // 53f9fa: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53f9fc: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53f9fe: dec ecx
        if (!R.zf) { pc = 0x53fa30; continue; } // 53f9ff: jne 0x53fa30
        pc = 0x53fa01; continue;
      case 0x53fa01:
        R.edi = (0x9b760c) | 0; // 53fa01: mov edi, 0x9b760c
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53fa06: or ecx, 0xffffffff
        R.str('repne scasb'); // 53fa09: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53fa0b: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 53fa0d: sub edi, ecx
        R.ebp = (((R.esp + 0x9e4) | 0)) | 0; // 53fa0f: lea ebp, [esp + 0x9e4]
        R.esi = ((R.edi >>> 0)) | 0; // 53fa16: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 53fa18: mov edi, ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 53fa1a: mov ebp, ecx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53fa1c: or ecx, 0xffffffff
        R.str('repne scasb'); // 53fa1f: repne scasb al, byte ptr es:[edi]
        R.ecx = ((R.ebp >>> 0)) | 0; // 53fa21: mov ecx, ebp
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 53fa23: dec edi
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 53fa24: shr ecx, 2
        R.str('rep movsd'); // 53fa27: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.ebp >>> 0)) | 0; // 53fa29: mov ecx, ebp
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 53fa2b: and ecx, 3
        R.str('rep movsb'); // 53fa2e: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x53fa30; continue;
      case 0x53fa30:
        R.eax = (R.m.u32(((R.esp + 0x11b8) | 0) >>> 0)) | 0; // 53fa30: mov eax, dword ptr [esp + 0x11b8]
        R.sub(R.m.u8(((R.eax + 0x18) | 0) >>> 0), 0xf, 8); // 53fa37: cmp byte ptr [eax + 0x18], 0xf
        if (R.cL) { pc = 0x53fb3f; continue; } // 53fa3b: jl 0x53fb3f
        pc = 0x53fa41; continue;
      case 0x53fa41:
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 53fa41: cmp dl, 1
        if (!R.zf) { pc = 0x53fa9a; continue; } // 53fa44: jne 0x53fa9a
        pc = 0x53fa46; continue;
      case 0x53fa46:
        R.push(0xad9c64); // 53fa46: push 0xad9c64
        R.push(0x9b744c); // 53fa4b: push 0x9b744c
        R.push(0xde1f64); // 53fa50: push 0xde1f64
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 53fa55: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 53fa5a: add esp, 0xc
        pc = 0x53fa5d; continue;
      case 0x53fa5d:
        R.edi = (0xde1f64) | 0; // 53fa5d: mov edi, 0xde1f64
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53fa62: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53fa65: xor eax, eax
        R.edx = (((R.esp + 0x9e4) | 0)) | 0; // 53fa67: lea edx, [esp + 0x9e4]
        R.str('repne scasb'); // 53fa6e: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53fa70: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 53fa72: sub edi, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 53fa74: mov esi, edi
        R.ebp = ((R.ecx >>> 0)) | 0; // 53fa76: mov ebp, ecx
        R.edi = ((R.edx >>> 0)) | 0; // 53fa78: mov edi, edx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53fa7a: or ecx, 0xffffffff
        R.str('repne scasb'); // 53fa7d: repne scasb al, byte ptr es:[edi]
        R.ecx = ((R.ebp >>> 0)) | 0; // 53fa7f: mov ecx, ebp
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 53fa81: dec edi
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 53fa82: shr ecx, 2
        R.str('rep movsd'); // 53fa85: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11c4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53fa87: mov dl, byte ptr [esp + 0x11c4]
        R.ecx = ((R.ebp >>> 0)) | 0; // 53fa8e: mov ecx, ebp
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 53fa90: and ecx, 3
        R.str('rep movsb'); // 53fa93: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x53fb3f; continue; // 53fa95: jmp 0x53fb3f
      case 0x53fa9a:
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 53fa9a: cmp dl, 2
        if (!R.zf) { pc = 0x53faf8; continue; } // 53fa9d: jne 0x53faf8
        pc = 0x53fa9f; continue;
      case 0x53fa9f:
        R.edi = (((R.esp + 0x9e4) | 0)) | 0; // 53fa9f: lea edi, [esp + 0x9e4]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53faa6: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53faa9: xor eax, eax
        R.str('repne scasb'); // 53faab: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53faad: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53faaf: dec ecx
        if (R.zf) { pc = 0x53fae1; continue; } // 53fab0: je 0x53fae1
        pc = 0x53fab2; continue;
      case 0x53fab2:
        R.edi = (0x9b7630) | 0; // 53fab2: mov edi, 0x9b7630
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53fab7: or ecx, 0xffffffff
        R.str('repne scasb'); // 53faba: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53fabc: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 53fabe: sub edi, ecx
        R.edx = (((R.esp + 0x9e4) | 0)) | 0; // 53fac0: lea edx, [esp + 0x9e4]
        R.esi = ((R.edi >>> 0)) | 0; // 53fac7: mov esi, edi
        R.ebp = ((R.ecx >>> 0)) | 0; // 53fac9: mov ebp, ecx
        R.edi = ((R.edx >>> 0)) | 0; // 53facb: mov edi, edx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53facd: or ecx, 0xffffffff
        R.str('repne scasb'); // 53fad0: repne scasb al, byte ptr es:[edi]
        R.ecx = ((R.ebp >>> 0)) | 0; // 53fad2: mov ecx, ebp
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 53fad4: dec edi
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 53fad5: shr ecx, 2
        R.str('rep movsd'); // 53fad8: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.ebp >>> 0)) | 0; // 53fada: mov ecx, ebp
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 53fadc: and ecx, 3
        R.str('rep movsb'); // 53fadf: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x53fae1; continue;
      case 0x53fae1:
        R.push(0x9b7444); // 53fae1: push 0x9b7444
        R.push(0xde1f64); // 53fae6: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 53faeb: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 53faf0: add esp, 8
        pc = 0x53fa5d; continue; // 53faf3: jmp 0x53fa5d
      case 0x53faf8:
        R.sub(((R.edx >>> 0) & 0xff), 0x4, 8); // 53faf8: cmp dl, 4
        if (!R.zf) { pc = 0x53fb3f; continue; } // 53fafb: jne 0x53fb3f
        pc = 0x53fafd; continue;
      case 0x53fafd:
        R.edi = (((R.esp + 0x9e4) | 0)) | 0; // 53fafd: lea edi, [esp + 0x9e4]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53fb04: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53fb07: xor eax, eax
        R.str('repne scasb'); // 53fb09: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53fb0b: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53fb0d: dec ecx
        if (!R.zf) { pc = 0x53fb3f; continue; } // 53fb0e: jne 0x53fb3f
        pc = 0x53fb10; continue;
      case 0x53fb10:
        R.edi = (0x98b3f0) | 0; // 53fb10: mov edi, 0x98b3f0
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53fb15: or ecx, 0xffffffff
        R.str('repne scasb'); // 53fb18: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53fb1a: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 53fb1c: sub edi, ecx
        R.ebp = (((R.esp + 0x9e4) | 0)) | 0; // 53fb1e: lea ebp, [esp + 0x9e4]
        R.esi = ((R.edi >>> 0)) | 0; // 53fb25: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 53fb27: mov edi, ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 53fb29: mov ebp, ecx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53fb2b: or ecx, 0xffffffff
        R.str('repne scasb'); // 53fb2e: repne scasb al, byte ptr es:[edi]
        R.ecx = ((R.ebp >>> 0)) | 0; // 53fb30: mov ecx, ebp
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 53fb32: dec edi
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 53fb33: shr ecx, 2
        R.str('rep movsd'); // 53fb36: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.ebp >>> 0)) | 0; // 53fb38: mov ecx, ebp
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 53fb3a: and ecx, 3
        R.str('rep movsb'); // 53fb3d: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x53fb3f; continue;
      case 0x53fb3f:
        R.eax = (R.m.u32(((R.esp + 0x11b8) | 0) >>> 0)) | 0; // 53fb3f: mov eax, dword ptr [esp + 0x11b8]
        R.sub(R.m.u8(((R.eax + 0x19) | 0) >>> 0), 0xf, 8); // 53fb46: cmp byte ptr [eax + 0x19], 0xf
        if (R.cL) { pc = 0x53fc4e; continue; } // 53fb4a: jl 0x53fc4e
        pc = 0x53fb50; continue;
      case 0x53fb50:
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 53fb50: cmp dl, 1
        if (!R.zf) { pc = 0x53fba9; continue; } // 53fb53: jne 0x53fba9
        pc = 0x53fb55; continue;
      case 0x53fb55:
        R.push(0xad9c64); // 53fb55: push 0xad9c64
        R.push(0x9b7428); // 53fb5a: push 0x9b7428
        R.push(0xde1f64); // 53fb5f: push 0xde1f64
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 53fb64: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 53fb69: add esp, 0xc
        pc = 0x53fb6c; continue;
      case 0x53fb6c:
        R.edi = (0xde1f64) | 0; // 53fb6c: mov edi, 0xde1f64
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53fb71: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53fb74: xor eax, eax
        R.edx = (((R.esp + 0x9e4) | 0)) | 0; // 53fb76: lea edx, [esp + 0x9e4]
        R.str('repne scasb'); // 53fb7d: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53fb7f: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 53fb81: sub edi, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 53fb83: mov esi, edi
        R.ebp = ((R.ecx >>> 0)) | 0; // 53fb85: mov ebp, ecx
        R.edi = ((R.edx >>> 0)) | 0; // 53fb87: mov edi, edx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53fb89: or ecx, 0xffffffff
        R.str('repne scasb'); // 53fb8c: repne scasb al, byte ptr es:[edi]
        R.ecx = ((R.ebp >>> 0)) | 0; // 53fb8e: mov ecx, ebp
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 53fb90: dec edi
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 53fb91: shr ecx, 2
        R.str('rep movsd'); // 53fb94: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11c4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53fb96: mov dl, byte ptr [esp + 0x11c4]
        R.ecx = ((R.ebp >>> 0)) | 0; // 53fb9d: mov ecx, ebp
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 53fb9f: and ecx, 3
        R.str('rep movsb'); // 53fba2: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x53fc4e; continue; // 53fba4: jmp 0x53fc4e
      case 0x53fba9:
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 53fba9: cmp dl, 2
        if (!R.zf) { pc = 0x53fc07; continue; } // 53fbac: jne 0x53fc07
        pc = 0x53fbae; continue;
      case 0x53fbae:
        R.edi = (((R.esp + 0x9e4) | 0)) | 0; // 53fbae: lea edi, [esp + 0x9e4]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53fbb5: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53fbb8: xor eax, eax
        R.str('repne scasb'); // 53fbba: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53fbbc: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53fbbe: dec ecx
        if (R.zf) { pc = 0x53fbf0; continue; } // 53fbbf: je 0x53fbf0
        pc = 0x53fbc1; continue;
      case 0x53fbc1:
        R.edi = (0x9b7630) | 0; // 53fbc1: mov edi, 0x9b7630
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53fbc6: or ecx, 0xffffffff
        R.str('repne scasb'); // 53fbc9: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53fbcb: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 53fbcd: sub edi, ecx
        R.edx = (((R.esp + 0x9e4) | 0)) | 0; // 53fbcf: lea edx, [esp + 0x9e4]
        R.esi = ((R.edi >>> 0)) | 0; // 53fbd6: mov esi, edi
        R.ebp = ((R.ecx >>> 0)) | 0; // 53fbd8: mov ebp, ecx
        R.edi = ((R.edx >>> 0)) | 0; // 53fbda: mov edi, edx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53fbdc: or ecx, 0xffffffff
        R.str('repne scasb'); // 53fbdf: repne scasb al, byte ptr es:[edi]
        R.ecx = ((R.ebp >>> 0)) | 0; // 53fbe1: mov ecx, ebp
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 53fbe3: dec edi
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 53fbe4: shr ecx, 2
        R.str('rep movsd'); // 53fbe7: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.ebp >>> 0)) | 0; // 53fbe9: mov ecx, ebp
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 53fbeb: and ecx, 3
        R.str('rep movsb'); // 53fbee: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x53fbf0; continue;
      case 0x53fbf0:
        R.push(0x9b7420); // 53fbf0: push 0x9b7420
        R.push(0xde1f64); // 53fbf5: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 53fbfa: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 53fbff: add esp, 8
        pc = 0x53fb6c; continue; // 53fc02: jmp 0x53fb6c
      case 0x53fc07:
        R.sub(((R.edx >>> 0) & 0xff), 0x4, 8); // 53fc07: cmp dl, 4
        if (!R.zf) { pc = 0x53fc4e; continue; } // 53fc0a: jne 0x53fc4e
        pc = 0x53fc0c; continue;
      case 0x53fc0c:
        R.edi = (((R.esp + 0x9e4) | 0)) | 0; // 53fc0c: lea edi, [esp + 0x9e4]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53fc13: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53fc16: xor eax, eax
        R.str('repne scasb'); // 53fc18: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53fc1a: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53fc1c: dec ecx
        if (!R.zf) { pc = 0x53fc4e; continue; } // 53fc1d: jne 0x53fc4e
        pc = 0x53fc1f; continue;
      case 0x53fc1f:
        R.edi = (0x9b75bc) | 0; // 53fc1f: mov edi, 0x9b75bc
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53fc24: or ecx, 0xffffffff
        R.str('repne scasb'); // 53fc27: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53fc29: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 53fc2b: sub edi, ecx
        R.ebp = (((R.esp + 0x9e4) | 0)) | 0; // 53fc2d: lea ebp, [esp + 0x9e4]
        R.esi = ((R.edi >>> 0)) | 0; // 53fc34: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 53fc36: mov edi, ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 53fc38: mov ebp, ecx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53fc3a: or ecx, 0xffffffff
        R.str('repne scasb'); // 53fc3d: repne scasb al, byte ptr es:[edi]
        R.ecx = ((R.ebp >>> 0)) | 0; // 53fc3f: mov ecx, ebp
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 53fc41: dec edi
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 53fc42: shr ecx, 2
        R.str('rep movsd'); // 53fc45: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.ebp >>> 0)) | 0; // 53fc47: mov ecx, ebp
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 53fc49: and ecx, 3
        R.str('rep movsb'); // 53fc4c: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x53fc4e; continue;
      case 0x53fc4e:
        R.edi = (((R.esp + 0x9e4) | 0)) | 0; // 53fc4e: lea edi, [esp + 0x9e4]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53fc55: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53fc58: xor eax, eax
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 53fc5a: dec bl
        R.str('repne scasb'); // 53fc5c: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53fc5e: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53fc60: dec ecx
        if (!R.zf) { pc = 0x53fc73; continue; } // 53fc61: jne 0x53fc73
        pc = 0x53fc63; continue;
      case 0x53fc63:
        R.sub(((R.ebx >>> 0) & 0xff), 0xa, 8); // 53fc63: cmp bl, 0xa
        if (!R.cf) { pc = 0x53f8f1; continue; } // 53fc66: jae 0x53f8f1
        pc = 0x53fc6c; continue;
      case 0x53fc6c:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11c4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53fc6c: mov dl, byte ptr [esp + 0x11c4]
        pc = 0x53fc73; continue;
      case 0x53fc73:
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 53fc73: cmp dl, 2
        if (!R.zf) { pc = 0x53fcbd; continue; } // 53fc76: jne 0x53fcbd
        pc = 0x53fc78; continue;
      case 0x53fc78:
        R.edi = (((R.esp + 0x9e4) | 0)) | 0; // 53fc78: lea edi, [esp + 0x9e4]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53fc7f: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53fc82: xor eax, eax
        R.str('repne scasb'); // 53fc84: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53fc86: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53fc88: dec ecx
        if (R.zf) { pc = 0x53fcbd; continue; } // 53fc89: je 0x53fcbd
        pc = 0x53fc8b; continue;
      case 0x53fc8b:
        R.edx = (R.m.u32(((R.esp + 0x11bc) | 0) >>> 0)) | 0; // 53fc8b: mov edx, dword ptr [esp + 0x11bc]
        R.eax = (((R.esp + 0x9e4) | 0)) | 0; // 53fc92: lea eax, [esp + 0x9e4]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 53fc99: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 53fc9d: push eax
        R.push((R.ecx >>> 0)); // 53fc9e: push ecx
        R.push(0x9a3d8c); // 53fc9f: push 0x9a3d8c
        R.push((R.edx >>> 0)); // 53fca4: push edx
        R.call(0x944c9f, { n: 4, thisEcx: false, calleeClean: false }); // 53fca5: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 53fcaa: add esp, 0x10
        R.eax = (0x1) | 0; // 53fcad: mov eax, 1
        R.edi = (R.pop()) | 0; // 53fcb2: pop edi
        R.esi = (R.pop()) | 0; // 53fcb3: pop esi
        R.ebp = (R.pop()) | 0; // 53fcb4: pop ebp
        R.ebx = (R.pop()) | 0; // 53fcb5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x11a4, 32)) | 0; // 53fcb6: add esp, 0x11a4
        return R.ret(0); // 53fcbc: ret 
      case 0x53fcbd:
        R.edi = (((R.esp + 0x9e4) | 0)) | 0; // 53fcbd: lea edi, [esp + 0x9e4]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53fcc4: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53fcc7: xor eax, eax
        R.str('repne scasb'); // 53fcc9: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53fccb: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53fccd: dec ecx
        if (R.zf) { pc = 0x53fd02; continue; } // 53fcce: je 0x53fd02
        pc = 0x53fcd0; continue;
      case 0x53fcd0:
        R.edx = (R.m.u32(((R.esp + 0x11bc) | 0) >>> 0)) | 0; // 53fcd0: mov edx, dword ptr [esp + 0x11bc]
        R.eax = (((R.esp + 0x9e4) | 0)) | 0; // 53fcd7: lea eax, [esp + 0x9e4]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 53fcde: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 53fce2: push eax
        R.push((R.ecx >>> 0)); // 53fce3: push ecx
        R.push(0x98f0b8); // 53fce4: push 0x98f0b8
        R.push((R.edx >>> 0)); // 53fce9: push edx
        R.call(0x944c9f, { n: 4, thisEcx: false, calleeClean: false }); // 53fcea: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 53fcef: add esp, 0x10
        R.eax = (0x1) | 0; // 53fcf2: mov eax, 1
        R.edi = (R.pop()) | 0; // 53fcf7: pop edi
        R.esi = (R.pop()) | 0; // 53fcf8: pop esi
        R.ebp = (R.pop()) | 0; // 53fcf9: pop ebp
        R.ebx = (R.pop()) | 0; // 53fcfa: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x11a4, 32)) | 0; // 53fcfb: add esp, 0x11a4
        return R.ret(0); // 53fd01: ret 
      case 0x53fd02:
        R.edi = (((R.esp + 0x14) | 0)) | 0; // 53fd02: lea edi, [esp + 0x14]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 53fd06: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53fd09: xor eax, eax
        R.str('repne scasb'); // 53fd0b: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 53fd0d: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 53fd0f: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 53fd11: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 53fd13: mov esi, edi
        R.edi = (R.m.u32(((R.esp + 0x11bc) | 0) >>> 0)) | 0; // 53fd15: mov edi, dword ptr [esp + 0x11bc]
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 53fd1c: shr ecx, 2
        R.str('rep movsd'); // 53fd1f: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 53fd21: mov ecx, eax
        pc = 0x53fd23; continue;
      case 0x53fd23:
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 53fd23: and ecx, 3
        R.eax = (0x1) | 0; // 53fd26: mov eax, 1
        R.str('rep movsb'); // 53fd2b: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 53fd2d: pop edi
        R.esi = (R.pop()) | 0; // 53fd2e: pop esi
        R.ebp = (R.pop()) | 0; // 53fd2f: pop ebp
        R.ebx = (R.pop()) | 0; // 53fd30: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x11a4, 32)) | 0; // 53fd31: add esp, 0x11a4
        return R.ret(0); // 53fd37: ret 
      default: throw new Error(`f_53ee50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
