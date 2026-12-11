// 0x729820 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=0, 600a50=5, 6d98b0=2tc, 729bd0=2c, 90bde0=2, 90d130=0, 944c9f=0, 944cff=5t, 945a09=1, 945b00=2, 945ce6=4t, 946a22=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_729820(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x729820;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x729820:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 729820: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 729826: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 729827: mov ebx, dword ptr [esp + 0x208]
        R.push((R.ebp >>> 0)); // 72982e: push ebp
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 72982f: xor ebp, ebp
        R.push((R.esi >>> 0)); // 729831: push esi
        R.push((R.edi >>> 0)); // 729832: push edi
        R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32); // 729833: cmp ebx, ebp
        R.edi = ((R.ecx >>> 0)) | 0; // 729835: mov edi, ecx
        if (!R.zf) { pc = 0x7298a4; continue; } // 729837: jne 0x7298a4
        pc = 0x729839; continue;
      case 0x729839:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 729839: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 72983d: lea ecx, [esp + 0x110]
        R.push((R.eax >>> 0)); // 729844: push eax
        R.push((R.ecx >>> 0)); // 729845: push ecx
        R.push((R.ebp >>> 0)); // 729846: push ebp
        R.push((R.ebp >>> 0)); // 729847: push ebp
        R.push(0xa17ba0); // 729848: push 0xa17ba0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 72984d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 729852: add esp, 0x14
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 729855: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 729859: lea eax, [esp + 0x110]
        R.push(0x156); // 729860: push 0x156
        R.push((R.edx >>> 0)); // 729865: push edx
        R.push((R.eax >>> 0)); // 729866: push eax
        pc = 0x729867; continue;
      case 0x729867:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 729867: call 0x90d130
        R.push((R.eax >>> 0)); // 72986c: push eax
        R.push(0x9870e8); // 72986d: push 0x9870e8
        R.push(0xae24d0); // 729872: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 729877: call 0x944c9f
        R.push((R.ebp >>> 0)); // 72987c: push ebp
        R.push(0xae24d0); // 72987d: push 0xae24d0
        R.push(0x9870e0); // 729882: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 729887: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 72988c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 72988f: mov dword ptr [0xb67a34], ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 729895: xor eax, eax
        R.edi = (R.pop()) | 0; // 729897: pop edi
        R.esi = (R.pop()) | 0; // 729898: pop esi
        R.ebp = (R.pop()) | 0; // 729899: pop ebp
        R.ebx = (R.pop()) | 0; // 72989a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 72989b: add esp, 0x200
        return R.ret(3); // 7298a1: ret 0xc
      case 0x7298a4:
        R.esi = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 7298a4: mov esi, dword ptr [esp + 0x218]
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 7298ab: cmp esi, ebp
        if (!R.zf) { pc = 0x7298df; continue; } // 7298ad: jne 0x7298df
        pc = 0x7298af; continue;
      case 0x7298af:
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 7298af: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 7298b6: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 7298ba: push ecx
        R.push((R.edx >>> 0)); // 7298bb: push edx
        R.push((R.ebp >>> 0)); // 7298bc: push ebp
        R.push((R.ebp >>> 0)); // 7298bd: push ebp
        R.push(0xa17ba0); // 7298be: push 0xa17ba0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7298c3: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7298c8: add esp, 0x14
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 7298cb: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 7298d2: lea ecx, [esp + 0x10]
        R.push(0x15e); // 7298d6: push 0x15e
        R.push((R.eax >>> 0)); // 7298db: push eax
        R.push((R.ecx >>> 0)); // 7298dc: push ecx
        pc = 0x729867; continue; // 7298dd: jmp 0x729867
      case 0x7298df:
        R.sub(R.m.u32(((R.esp + 0x21c) | 0) >>> 0), (R.ebp >>> 0), 32); // 7298df: cmp dword ptr [esp + 0x21c], ebp
        if (!R.zf) { pc = 0x72991b; continue; } // 7298e6: jne 0x72991b
        pc = 0x7298e8; continue;
      case 0x7298e8:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 7298e8: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 7298ef: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 7298f3: push edx
        R.push((R.eax >>> 0)); // 7298f4: push eax
        R.push((R.ebp >>> 0)); // 7298f5: push ebp
        R.push((R.ebp >>> 0)); // 7298f6: push ebp
        R.push(0xa17ba0); // 7298f7: push 0xa17ba0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7298fc: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 729901: add esp, 0x14
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 729904: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 72990b: lea edx, [esp + 0x10]
        R.push(0x166); // 72990f: push 0x166
        R.push((R.ecx >>> 0)); // 729914: push ecx
        R.push((R.edx >>> 0)); // 729915: push edx
        pc = 0x729867; continue; // 729916: jmp 0x729867
      case 0x72991b:
        R.ebp = (((R.esi + 0xd69) | 0)) | 0; // 72991b: lea ebp, [esi + 0xd69]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 729921: xor eax, eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 729923: mov ecx, ebp
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 729925: mov dword ptr [ecx], eax
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 729927: mov dword ptr [ecx + 4], eax
        R.m.w32(((R.ecx + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 72992a: mov dword ptr [ecx + 8], eax
        R.push((R.eax >>> 0)); // 72992d: push eax
        R.push((R.eax >>> 0)); // 72992e: push eax
        R.m.w8(((R.ecx + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 72992f: mov byte ptr [ecx + 0xc], al
        R.edx = (R.m.u32(((R.ebx + 0x1c) | 0) >>> 0)) | 0; // 729932: mov edx, dword ptr [ebx + 0x1c]
        R.push(0x1); // 729935: push 1
        R.push(0x1); // 729937: push 1
        R.push((R.edx >>> 0)); // 729939: push edx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 72993a: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 72993f: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 729942: test eax, eax
        if (!R.zf) { pc = 0x72995c; continue; } // 729944: jne 0x72995c
        pc = 0x729946; continue;
      case 0x729946:
        R.push((R.eax >>> 0)); // 729946: push eax
        R.push((R.eax >>> 0)); // 729947: push eax
        R.eax = (R.m.u32(((R.ebx + 0x20) | 0) >>> 0)) | 0; // 729948: mov eax, dword ptr [ebx + 0x20]
        R.push(0x1); // 72994b: push 1
        R.push(0x1); // 72994d: push 1
        R.push((R.eax >>> 0)); // 72994f: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 729950: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 729955: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 729958: test eax, eax
        if (R.zf) { pc = 0x729961; continue; } // 72995a: je 0x729961
        pc = 0x72995c; continue;
      case 0x72995c:
        R.eax = (0x1) | 0; // 72995c: mov eax, 1
        pc = 0x729961; continue;
      case 0x729961:
        R.ecx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 729961: mov ecx, dword ptr [esp + 0x21c]
        R.push((R.eax >>> 0)); // 729968: push eax
        R.push((R.ebp >>> 0)); // 729969: push ebp
        R.call(0x6d98b0, { n: 2, thisEcx: true, calleeClean: true }); // 72996a: call 0x6d98b0
        R.push(0x9c7848); // 72996f: push 0x9c7848
        R.push(0xa17b88); // 729974: push 0xa17b88
        R.push(0x987da0); // 729979: push 0x987da0
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 72997e: call 0x90bde0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 729983: add esp, 8
        R.push((R.eax >>> 0)); // 729986: push eax
        R.call(0x945b00, { n: 2, thisEcx: false, calleeClean: false }); // 729987: call 0x945b00
        R.ebp = ((R.eax >>> 0)) | 0; // 72998c: mov ebp, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 72998e: add esp, 8
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 729991: test ebp, ebp
        if (!R.zf) { pc = 0x729a00; continue; } // 729993: jne 0x729a00
        pc = 0x729995; continue;
      case 0x729995:
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 729995: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 72999c: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 7299a0: push ecx
        R.push((R.edx >>> 0)); // 7299a1: push edx
        R.push((R.eax >>> 0)); // 7299a2: push eax
        R.push((R.eax >>> 0)); // 7299a3: push eax
        R.push(0xa17ba0); // 7299a4: push 0xa17ba0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7299a9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7299ae: add esp, 0x14
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 7299b1: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 7299b8: lea ecx, [esp + 0x10]
        R.push(0x172); // 7299bc: push 0x172
        R.push((R.eax >>> 0)); // 7299c1: push eax
        R.push((R.ecx >>> 0)); // 7299c2: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7299c3: call 0x90d130
        R.push((R.eax >>> 0)); // 7299c8: push eax
        R.push(0x9870e8); // 7299c9: push 0x9870e8
        R.push(0xae24d0); // 7299ce: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7299d3: call 0x944c9f
        R.push((R.ebp >>> 0)); // 7299d8: push ebp
        R.push(0xae24d0); // 7299d9: push 0xae24d0
        R.push(0x9870e0); // 7299de: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7299e3: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7299e8: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 7299eb: mov dword ptr [0xb67a34], ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7299f1: xor eax, eax
        R.edi = (R.pop()) | 0; // 7299f3: pop edi
        R.esi = (R.pop()) | 0; // 7299f4: pop esi
        R.ebp = (R.pop()) | 0; // 7299f5: pop ebp
        R.ebx = (R.pop()) | 0; // 7299f6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7299f7: add esp, 0x200
        return R.ret(3); // 7299fd: ret 0xc
      case 0x729a00:
        R.ecx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 729a00: mov ecx, dword ptr [ebx + 8]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 729a03: cmp ecx, -1
        if (R.zf) { pc = 0x729a5e; continue; } // 729a06: je 0x729a5e
        pc = 0x729a08; continue;
      case 0x729a08:
        R.eax = (((R.ecx + R.ecx * 8) | 0)) | 0; // 729a08: lea eax, [ecx + ecx*8]
        R.push(0x0); // 729a0b: push 0
        R.eax = (R.shl((R.eax >>> 0), 0x6, 32)) | 0; // 729a0d: shl eax, 6
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 729a10: sub eax, ecx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 729a12: lea edx, [eax + eax*2]
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 729a15: shl edx, 1
        R.push((R.edx >>> 0)); // 729a17: push edx
        R.push((R.ebp >>> 0)); // 729a18: push ebp
        R.call(0x946a22, { n: 3, thisEcx: false, calleeClean: false }); // 729a19: call 0x946a22
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 729a1e: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 729a21: test eax, eax
        if (R.zf) { pc = 0x729b01; continue; } // 729a23: je 0x729b01
        pc = 0x729a29; continue;
      case 0x729a29:
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 729a29: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 729a30: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 729a34: push eax
        R.push((R.ecx >>> 0)); // 729a35: push ecx
        R.push(0x0); // 729a36: push 0
        R.push(0x0); // 729a38: push 0
        R.push(0xa17ba0); // 729a3a: push 0xa17ba0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 729a3f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 729a44: add esp, 0x14
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 729a47: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 729a4e: lea eax, [esp + 0x10]
        R.push(0x17f); // 729a52: push 0x17f
        R.push((R.edx >>> 0)); // 729a57: push edx
        R.push((R.eax >>> 0)); // 729a58: push eax
        pc = 0x729b47; continue; // 729a59: jmp 0x729b47
      case 0x729a5e:
        R.push((R.esi >>> 0)); // 729a5e: push esi
        R.push((R.ebx >>> 0)); // 729a5f: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 729a60: mov ecx, edi
        R.call(0x729bd0, { n: 2, thisEcx: false, calleeClean: true }); // 729a62: call 0x729bd0
        R.esi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 729a67: movsx esi, al
        R.push(0x0); // 729a6a: push 0
        R.ecx = (R.m.u32(((R.edi + R.esi * 4 + 0x8) | 0) >>> 0)) | 0; // 729a6c: mov ecx, dword ptr [edi + esi*4 + 8]
        R.eax = (((R.ecx + R.ecx * 8) | 0)) | 0; // 729a70: lea eax, [ecx + ecx*8]
        R.eax = (R.shl((R.eax >>> 0), 0x6, 32)) | 0; // 729a73: shl eax, 6
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 729a76: sub eax, ecx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 729a78: lea ecx, [eax + eax*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 729a7b: shl ecx, 1
        R.push((R.ecx >>> 0)); // 729a7d: push ecx
        R.push((R.ebp >>> 0)); // 729a7e: push ebp
        R.call(0x946a22, { n: 3, thisEcx: false, calleeClean: false }); // 729a7f: call 0x946a22
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 729a84: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 729a87: test eax, eax
        if (R.zf) { pc = 0x729ac0; continue; } // 729a89: je 0x729ac0
        pc = 0x729a8b; continue;
      case 0x729a8b:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 729a8b: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 729a92: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 729a96: push edx
        R.push((R.eax >>> 0)); // 729a97: push eax
        R.push(0x0); // 729a98: push 0
        R.push(0x0); // 729a9a: push 0
        R.push(0xa17ba0); // 729a9c: push 0xa17ba0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 729aa1: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 729aa6: add esp, 0x14
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 729aa9: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 729ab0: lea edx, [esp + 0x10]
        R.push(0x18d); // 729ab4: push 0x18d
        R.push((R.ecx >>> 0)); // 729ab9: push ecx
        R.push((R.edx >>> 0)); // 729aba: push edx
        pc = 0x729b47; continue; // 729abb: jmp 0x729b47
      case 0x729ac0:
        R.eax = (R.m.u32(((R.edi + R.esi * 4 + 0x8) | 0) >>> 0)) | 0; // 729ac0: mov eax, dword ptr [edi + esi*4 + 8]
        R.m.w32(((R.ebx + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 729ac4: mov dword ptr [ebx + 8], eax
        R.eax = (R.m.u32(((R.edi + R.esi * 4 + 0x8) | 0) >>> 0)) | 0; // 729ac7: mov eax, dword ptr [edi + esi*4 + 8]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 729acb: inc eax
        R.m.w32(((R.edi + R.esi * 4 + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 729acc: mov dword ptr [edi + esi*4 + 8], eax
        R.edx = (R.m.u32(((R.edi + 0x1c) | 0) >>> 0)) | 0; // 729ad0: mov edx, dword ptr [edi + 0x1c]
        R.ecx = ((R.eax >>> 0)) | 0; // 729ad3: mov ecx, eax
        R.eax = (((R.esi + 0x1) | 0)) | 0; // 729ad5: lea eax, [esi + 1]
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 729ad8: imul eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 729adb: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 729adc: and edx, 3
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 729adf: add eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x2, 32)) | 0; // 729ae1: sar eax, 2
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 729ae4: cmp ecx, eax
        if (!R.zf) { pc = 0x729afa; continue; } // 729ae6: jne 0x729afa
        pc = 0x729ae8; continue;
      case 0x729ae8:
        R.eax = (R.m.u32(((R.edi + 0x1c) | 0) >>> 0)) | 0; // 729ae8: mov eax, dword ptr [edi + 0x1c]
        R.edx = R.eax < 0 ? -1 : 0; // 729aeb: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 729aec: and edx, 3
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 729aef: add eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x2, 32)) | 0; // 729af1: sar eax, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 729af4: sub ecx, eax
        R.m.w32(((R.edi + R.esi * 4 + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 729af6: mov dword ptr [edi + esi*4 + 8], ecx
        pc = 0x729afa; continue;
      case 0x729afa:
        R.esi = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 729afa: mov esi, dword ptr [esp + 0x218]
        pc = 0x729b01; continue;
      case 0x729b01:
        R.push((R.ebp >>> 0)); // 729b01: push ebp
        R.push(0x1); // 729b02: push 1
        R.push(0xd7a); // 729b04: push 0xd7a
        R.push((R.esi >>> 0)); // 729b09: push esi
        R.call(0x945ce6, { n: 4, thisEcx: true, calleeClean: false }); // 729b0a: call 0x945ce6
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 729b0f: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 729b12: cmp eax, 1
        if (R.zf) { pc = 0x729b8f; continue; } // 729b15: je 0x729b8f
        pc = 0x729b17; continue;
      case 0x729b17:
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 729b17: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 729b1e: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 729b22: push ecx
        R.push((R.edx >>> 0)); // 729b23: push edx
        R.push(0x0); // 729b24: push 0
        R.push(0x0); // 729b26: push 0
        R.push(0xa17ba0); // 729b28: push 0xa17ba0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 729b2d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 729b32: add esp, 0x14
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 729b35: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 729b3c: lea ecx, [esp + 0x10]
        R.push(0x1a3); // 729b40: push 0x1a3
        R.push((R.eax >>> 0)); // 729b45: push eax
        R.push((R.ecx >>> 0)); // 729b46: push ecx
        pc = 0x729b47; continue;
      case 0x729b47:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 729b47: call 0x90d130
        R.push((R.eax >>> 0)); // 729b4c: push eax
        R.push(0x9870e8); // 729b4d: push 0x9870e8
        R.push(0xae24d0); // 729b52: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 729b57: call 0x944c9f
        R.push(0x0); // 729b5c: push 0
        R.push(0xae24d0); // 729b5e: push 0xae24d0
        R.push(0x9870e0); // 729b63: push 0x9870e0
        R.call(0x5e8290, { n: 0, thisEcx: false, calleeClean: false }); // 729b68: call 0x5e8290
        R.push((R.ebp >>> 0)); // 729b6d: push ebp
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 729b6e: mov dword ptr [0xb67a34], 0
        R.call(0x945a09, { n: 10, thisEcx: false, calleeClean: false }); // 729b78: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x28, 32)) | 0; // 729b7d: add esp, 0x28
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 729b80: xor eax, eax
        R.edi = (R.pop()) | 0; // 729b82: pop edi
        R.esi = (R.pop()) | 0; // 729b83: pop esi
        R.ebp = (R.pop()) | 0; // 729b84: pop ebp
        R.ebx = (R.pop()) | 0; // 729b85: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 729b86: add esp, 0x200
        return R.ret(3); // 729b8c: ret 0xc
      case 0x729b8f:
        R.push((R.ebp >>> 0)); // 729b8f: push ebp
        R.call(0x945a09, { n: 1, thisEcx: false, calleeClean: false }); // 729b90: call 0x945a09
        R.eax = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 729b95: mov eax, dword ptr [ebx + 8]
        R.ecx = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 729b98: mov ecx, dword ptr [ebx + 0xc]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 729b9b: add esp, 4
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 729b9e: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 729ba1: mov eax, dword ptr [edi]
        R.edi = (R.pop()) | 0; // 729ba3: pop edi
        R.esi = (R.pop()) | 0; // 729ba4: pop esi
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 729ba5: lea eax, [eax + edx*4]
        R.ebp = (R.pop()) | 0; // 729ba8: pop ebp
        R.m.w32(((R.eax) | 0) >>> 0, (R.ecx >>> 0)); // 729ba9: mov dword ptr [eax], ecx
        R.edx = (R.m.u32(((R.ebx + 0x10) | 0) >>> 0)) | 0; // 729bab: mov edx, dword ptr [ebx + 0x10]
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 729bae: mov dword ptr [eax + 4], edx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebx + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 729bb1: mov cx, word ptr [ebx + 0x2a]
        R.m.w16(((R.eax + 0x8) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 729bb5: mov word ptr [eax + 8], cx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebx + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 729bb9: mov dx, word ptr [ebx + 0x28]
        R.m.w16(((R.eax + 0xa) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 729bbd: mov word ptr [eax + 0xa], dx
        R.eax = (0x1) | 0; // 729bc1: mov eax, 1
        R.ebx = (R.pop()) | 0; // 729bc6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 729bc7: add esp, 0x200
        return R.ret(3); // 729bcd: ret 0xc
      default: throw new Error(`f_729820: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
