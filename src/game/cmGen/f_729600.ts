// 0x729600 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90bde0=2, 90d130=0, 944c9f=0, 944cff=5t, 945a09=1, 945b00=2, 945bfe=4t, 946a22=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_729600(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x729600;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x729600:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 729600: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 729606: push ebx
        R.push((R.ebp >>> 0)); // 729607: push ebp
        R.push((R.esi >>> 0)); // 729608: push esi
        R.push((R.edi >>> 0)); // 729609: push edi
        R.edi = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 72960a: mov edi, dword ptr [esp + 0x214]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 729611: xor ebx, ebx
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 729613: cmp edi, ebx
        if (R.cL) { pc = 0x7297ac; continue; } // 729615: jl 0x7297ac
        pc = 0x72961b; continue;
      case 0x72961b:
        R.eax = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 72961b: mov eax, dword ptr [ecx + 0x1c]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 72961e: dec eax
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 72961f: cmp edi, eax
        if (!R.cLE) { pc = 0x7297ac; continue; } // 729621: jg 0x7297ac
        pc = 0x729627; continue;
      case 0x729627:
        R.ebp = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 729627: mov ebp, dword ptr [esp + 0x218]
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 72962e: cmp ebp, ebx
        if (!R.zf) { pc = 0x729665; continue; } // 729630: jne 0x729665
        pc = 0x729632; continue;
      case 0x729632:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 729632: lea ecx, [esp + 0x10]
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 729636: lea edx, [esp + 0x110]
        R.push((R.ecx >>> 0)); // 72963d: push ecx
        R.push((R.edx >>> 0)); // 72963e: push edx
        R.push((R.ebx >>> 0)); // 72963f: push ebx
        R.push((R.ebx >>> 0)); // 729640: push ebx
        R.push(0xa17ba0); // 729641: push 0xa17ba0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 729646: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 72964b: add esp, 0x14
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 72964e: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 729652: lea ecx, [esp + 0x110]
        R.push(0x120); // 729659: push 0x120
        R.push((R.eax >>> 0)); // 72965e: push eax
        R.push((R.ecx >>> 0)); // 72965f: push ecx
        pc = 0x7297df; continue; // 729660: jmp 0x7297df
      case 0x729665:
        R.push(0x98f928); // 729665: push 0x98f928
        R.push(0xa17b88); // 72966a: push 0xa17b88
        R.push(0x987da0); // 72966f: push 0x987da0
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 729674: call 0x90bde0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 729679: add esp, 8
        R.push((R.eax >>> 0)); // 72967c: push eax
        R.call(0x945b00, { n: 2, thisEcx: false, calleeClean: false }); // 72967d: call 0x945b00
        R.esi = ((R.eax >>> 0)) | 0; // 729682: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 729684: add esp, 8
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 729687: cmp esi, ebx
        if (!R.zf) { pc = 0x7296be; continue; } // 729689: jne 0x7296be
        pc = 0x72968b; continue;
      case 0x72968b:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 72968b: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 729692: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 729696: push edx
        R.push((R.eax >>> 0)); // 729697: push eax
        R.push((R.ebx >>> 0)); // 729698: push ebx
        R.push((R.ebx >>> 0)); // 729699: push ebx
        R.push(0xa17ba0); // 72969a: push 0xa17ba0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 72969f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7296a4: add esp, 0x14
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 7296a7: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 7296ae: lea edx, [esp + 0x10]
        R.push(0x128); // 7296b2: push 0x128
        R.push((R.ecx >>> 0)); // 7296b7: push ecx
        R.push((R.edx >>> 0)); // 7296b8: push edx
        pc = 0x7297df; continue; // 7296b9: jmp 0x7297df
      case 0x7296be:
        R.eax = (((R.edi + R.edi * 8) | 0)) | 0; // 7296be: lea eax, [edi + edi*8]
        R.push((R.ebx >>> 0)); // 7296c1: push ebx
        R.eax = (R.shl((R.eax >>> 0), 0x6, 32)) | 0; // 7296c2: shl eax, 6
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 7296c5: sub eax, edi
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7296c7: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 7296ca: shl eax, 1
        R.push((R.eax >>> 0)); // 7296cc: push eax
        R.push((R.esi >>> 0)); // 7296cd: push esi
        R.call(0x946a22, { n: 3, thisEcx: false, calleeClean: false }); // 7296ce: call 0x946a22
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7296d3: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7296d6: test eax, eax
        if (R.zf) { pc = 0x72970a; continue; } // 7296d8: je 0x72970a
        pc = 0x7296da; continue;
      case 0x7296da:
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 7296da: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 7296e1: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 7296e5: push ecx
        R.push((R.edx >>> 0)); // 7296e6: push edx
        R.push((R.ebx >>> 0)); // 7296e7: push ebx
        R.push((R.ebx >>> 0)); // 7296e8: push ebx
        R.push(0xa17ba0); // 7296e9: push 0xa17ba0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7296ee: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7296f3: add esp, 0x14
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 7296f6: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 7296fd: lea ecx, [esp + 0x10]
        R.push(0x12f); // 729701: push 0x12f
        R.push((R.eax >>> 0)); // 729706: push eax
        R.push((R.ecx >>> 0)); // 729707: push ecx
        pc = 0x72974e; continue; // 729708: jmp 0x72974e
      case 0x72970a:
        R.push((R.esi >>> 0)); // 72970a: push esi
        R.push(0x1); // 72970b: push 1
        R.push(0xd7a); // 72970d: push 0xd7a
        R.push((R.ebp >>> 0)); // 729712: push ebp
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 729713: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 729718: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 72971b: cmp eax, 1
        if (R.zf) { pc = 0x729791; continue; } // 72971e: je 0x729791
        pc = 0x729720; continue;
      case 0x729720:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 729720: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 729727: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 72972b: push edx
        R.push((R.eax >>> 0)); // 72972c: push eax
        R.push((R.ebx >>> 0)); // 72972d: push ebx
        R.push((R.ebx >>> 0)); // 72972e: push ebx
        R.push(0xa17ba0); // 72972f: push 0xa17ba0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 729734: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 729739: add esp, 0x14
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 72973c: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 729743: lea edx, [esp + 0x10]
        R.push(0x137); // 729747: push 0x137
        R.push((R.ecx >>> 0)); // 72974c: push ecx
        R.push((R.edx >>> 0)); // 72974d: push edx
        pc = 0x72974e; continue;
      case 0x72974e:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 72974e: call 0x90d130
        R.push((R.eax >>> 0)); // 729753: push eax
        R.push(0x9870e8); // 729754: push 0x9870e8
        R.push(0xae24d0); // 729759: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 72975e: call 0x944c9f
        R.push((R.ebx >>> 0)); // 729763: push ebx
        R.push(0xae24d0); // 729764: push 0xae24d0
        R.push(0x9870e0); // 729769: push 0x9870e0
        R.call(0x5e8290, { n: 0, thisEcx: false, calleeClean: false }); // 72976e: call 0x5e8290
        R.push((R.esi >>> 0)); // 729773: push esi
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 729774: mov dword ptr [0xb67a34], ebx
        R.call(0x945a09, { n: 10, thisEcx: false, calleeClean: false }); // 72977a: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x28, 32)) | 0; // 72977f: add esp, 0x28
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 729782: xor eax, eax
        R.edi = (R.pop()) | 0; // 729784: pop edi
        R.esi = (R.pop()) | 0; // 729785: pop esi
        R.ebp = (R.pop()) | 0; // 729786: pop ebp
        R.ebx = (R.pop()) | 0; // 729787: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 729788: add esp, 0x200
        return R.ret(2); // 72978e: ret 8
      case 0x729791:
        R.push((R.esi >>> 0)); // 729791: push esi
        R.call(0x945a09, { n: 1, thisEcx: false, calleeClean: false }); // 729792: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 729797: add esp, 4
        R.eax = (0x1) | 0; // 72979a: mov eax, 1
        R.edi = (R.pop()) | 0; // 72979f: pop edi
        R.esi = (R.pop()) | 0; // 7297a0: pop esi
        R.ebp = (R.pop()) | 0; // 7297a1: pop ebp
        R.ebx = (R.pop()) | 0; // 7297a2: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7297a3: add esp, 0x200
        return R.ret(2); // 7297a9: ret 8
      case 0x7297ac:
        R.sub((R.edi >>> 0), 0xffffffff, 32); // 7297ac: cmp edi, -1
        if (R.zf) { pc = 0x72980d; continue; } // 7297af: je 0x72980d
        pc = 0x7297b1; continue;
      case 0x7297b1:
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 7297b1: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 7297b8: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 7297bc: push eax
        R.push((R.ecx >>> 0)); // 7297bd: push ecx
        R.push((R.ebx >>> 0)); // 7297be: push ebx
        R.push((R.ebx >>> 0)); // 7297bf: push ebx
        R.push(0xa17ba0); // 7297c0: push 0xa17ba0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7297c5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7297ca: add esp, 0x14
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 7297cd: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 7297d4: lea eax, [esp + 0x10]
        R.push(0x118); // 7297d8: push 0x118
        R.push((R.edx >>> 0)); // 7297dd: push edx
        R.push((R.eax >>> 0)); // 7297de: push eax
        pc = 0x7297df; continue;
      case 0x7297df:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7297df: call 0x90d130
        R.push((R.eax >>> 0)); // 7297e4: push eax
        R.push(0x9870e8); // 7297e5: push 0x9870e8
        R.push(0xae24d0); // 7297ea: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7297ef: call 0x944c9f
        R.push((R.ebx >>> 0)); // 7297f4: push ebx
        R.push(0xae24d0); // 7297f5: push 0xae24d0
        R.push(0x9870e0); // 7297fa: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7297ff: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 729804: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 729807: mov dword ptr [0xb67a34], ebx
        pc = 0x72980d; continue;
      case 0x72980d:
        R.edi = (R.pop()) | 0; // 72980d: pop edi
        R.esi = (R.pop()) | 0; // 72980e: pop esi
        R.ebp = (R.pop()) | 0; // 72980f: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 729810: xor eax, eax
        R.ebx = (R.pop()) | 0; // 729812: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 729813: add esp, 0x200
        return R.ret(2); // 729819: ret 8
      default: throw new Error(`f_729600: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
