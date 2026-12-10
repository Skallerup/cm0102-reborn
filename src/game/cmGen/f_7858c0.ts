// 0x7858c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 9466d0=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7858c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7858c0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7858c0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 7858c0: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 7858c6: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x208) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7858c7: mov bl, byte ptr [esp + 0x208]
        R.push((R.esi >>> 0)); // 7858ce: push esi
        R.push((R.edi >>> 0)); // 7858cf: push edi
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 7858d0: test bl, bl
        R.esi = ((R.ecx >>> 0)) | 0; // 7858d2: mov esi, ecx
        if (R.cL) { pc = 0x7859a3; continue; } // 7858d4: jl 0x7859a3
        pc = 0x7858da; continue;
      case 0x7858da:
        R.sub(((R.ebx >>> 0) & 0xff), 0x32, 8); // 7858da: cmp bl, 0x32
        if (!R.cL) { pc = 0x7859a3; continue; } // 7858dd: jge 0x7859a3
        pc = 0x7858e3; continue;
      case 0x7858e3:
        R.edi = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 7858e3: mov edi, dword ptr [esp + 0x214]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7858ea: test edi, edi
        if (!R.zf) { pc = 0x785920; continue; } // 7858ec: jne 0x785920
        pc = 0x7858ee; continue;
      case 0x7858ee:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 7858ee: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 7858f2: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 7858f9: push eax
        R.push((R.ecx >>> 0)); // 7858fa: push ecx
        R.push((R.edi >>> 0)); // 7858fb: push edi
        R.push((R.edi >>> 0)); // 7858fc: push edi
        R.push(0xa693ec); // 7858fd: push 0xa693ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 785902: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 785907: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 78590a: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 78590e: lea eax, [esp + 0x10c]
        R.push(0x1e95); // 785915: push 0x1e95
        R.push((R.edx >>> 0)); // 78591a: push edx
        pc = 0x7859d2; continue; // 78591b: jmp 0x7859d2
      case 0x785920:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 785920: movsx eax, bl
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 785923: shl eax, 2
        R.ecx = (0xc8) | 0; // 785926: mov ecx, 0xc8
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 78592b: sub ecx, eax
        R.edx = (((R.eax + R.esi + 0x5) | 0)) | 0; // 78592d: lea edx, [eax + esi + 5]
        R.push((R.ecx >>> 0)); // 785931: push ecx
        R.push((R.edi >>> 0)); // 785932: push edi
        R.push((R.edx >>> 0)); // 785933: push edx
        R.call(0x9466d0, { n: 3, thisEcx: false, calleeClean: false }); // 785934: call 0x9466d0
        R.m.w8(((R.esi + 0xcc) | 0) >>> 0, 0x0); // 785939: mov byte ptr [esi + 0xcc], 0
        R.esi = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 785940: mov esi, dword ptr [esp + 0x224]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 785947: add esp, 0xc
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 78594a: test esi, esi
        if (R.zf) { pc = 0x785992; continue; } // 78594c: je 0x785992
        pc = 0x78594e; continue;
      case 0x78594e:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 78594e: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 785951: xor eax, eax
        R.str('repne scasb'); // 785953: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 785955: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 785957: dec ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 785958: mov eax, ecx
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 78595a: inc eax
        R.ecx = ((R.eax >>> 0)) | 0; // 78595b: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x80000003, 32)) | 0; // 78595d: and ecx, 0x80000003
        if (!R.sf) { pc = 0x78596a; continue; } // 785963: jns 0x78596a
        pc = 0x785965; continue;
      case 0x785965:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 785965: dec ecx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xfffffffc, 32)) | 0; // 785966: or ecx, 0xfffffffc
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 785969: inc ecx
        pc = 0x78596a; continue;
      case 0x78596a:
        if (R.zf) { pc = 0x78597e; continue; } // 78596a: je 0x78597e
        pc = 0x78596c; continue;
      case 0x78596c:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 78596c: inc eax
        R.edx = ((R.eax >>> 0)) | 0; // 78596d: mov edx, eax
        R.edx = (R.logic((R.edx >>> 0) & 0x80000003, 32)) | 0; // 78596f: and edx, 0x80000003
        if (!R.sf) { pc = 0x78597c; continue; } // 785975: jns 0x78597c
        pc = 0x785977; continue;
      case 0x785977:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 785977: dec edx
        R.edx = (R.logic((R.edx >>> 0) | 0xfffffffc, 32)) | 0; // 785978: or edx, 0xfffffffc
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 78597b: inc edx
        pc = 0x78597c; continue;
      case 0x78597c:
        if (!R.zf) { pc = 0x78596c; continue; } // 78597c: jne 0x78596c
        pc = 0x78597e; continue;
      case 0x78597e:
        R.edx = R.eax < 0 ? -1 : 0; // 78597e: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 78597f: and edx, 3
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 785982: add eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x2, 32)) | 0; // 785984: sar eax, 2
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 785987: add al, bl
        R.sub(((R.eax >>> 0) & 0xff), 0x32, 8); // 785989: cmp al, 0x32
        R.m.w8(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 78598b: mov byte ptr [esi], al
        if (R.cLE) { pc = 0x785992; continue; } // 78598d: jle 0x785992
        pc = 0x78598f; continue;
      case 0x78598f:
        R.m.w8(((R.esi) | 0) >>> 0, 0x32); // 78598f: mov byte ptr [esi], 0x32
        pc = 0x785992; continue;
      case 0x785992:
        R.edi = (R.pop()) | 0; // 785992: pop edi
        R.esi = (R.pop()) | 0; // 785993: pop esi
        R.eax = (0x1) | 0; // 785994: mov eax, 1
        R.ebx = (R.pop()) | 0; // 785999: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 78599a: add esp, 0x200
        return R.ret(3); // 7859a0: ret 0xc
      case 0x7859a3:
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 7859a3: lea eax, [esp + 0x10c]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 7859aa: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 7859ae: push eax
        R.push((R.ecx >>> 0)); // 7859af: push ecx
        R.push(0x0); // 7859b0: push 0
        R.push(0x0); // 7859b2: push 0
        R.push(0xa693ec); // 7859b4: push 0xa693ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7859b9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7859be: add esp, 0x14
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 7859c1: lea edx, [esp + 0x10c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 7859c8: lea eax, [esp + 0xc]
        R.push(0x1e8d); // 7859cc: push 0x1e8d
        R.push((R.edx >>> 0)); // 7859d1: push edx
        pc = 0x7859d2; continue;
      case 0x7859d2:
        R.push((R.eax >>> 0)); // 7859d2: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7859d3: call 0x90d130
        R.push((R.eax >>> 0)); // 7859d8: push eax
        R.push(0x9870e8); // 7859d9: push 0x9870e8
        R.push(0xae24d0); // 7859de: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7859e3: call 0x944c9f
        R.push(0x0); // 7859e8: push 0
        R.push(0xae24d0); // 7859ea: push 0xae24d0
        R.push(0x9870e0); // 7859ef: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7859f4: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7859f9: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 7859fc: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 785a06: xor eax, eax
        R.edi = (R.pop()) | 0; // 785a08: pop edi
        R.esi = (R.pop()) | 0; // 785a09: pop esi
        R.ebx = (R.pop()) | 0; // 785a0a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 785a0b: add esp, 0x200
        return R.ret(3); // 785a11: ret 0xc
      default: throw new Error(`f_7858c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
