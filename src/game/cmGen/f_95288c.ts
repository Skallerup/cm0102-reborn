// 0x95288c – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 94a640=0, 94b5d6=3, 94c552=3, 94fded=4, 953222=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_95288c(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x95288c;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x95288c:
        R.push((R.ebp >>> 0)); // 95288c: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 95288d: mov ebp, esp
        R.eax = (0x1000) | 0; // 95288f: mov eax, 0x1000
        R.esp = (R.esp - R.eax) | 0; // 952894: call 0x945610
        R.push((R.ebx >>> 0)); // 952899: push ebx
        R.ebx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 95289a: mov ebx, dword ptr [ebp + 8]
        R.push((R.esi >>> 0)); // 95289d: push esi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 95289e: xor esi, esi
        R.sub((R.ebx >>> 0), R.m.u32(((0xde43e0) | 0) >>> 0), 32); // 9528a0: cmp ebx, dword ptr [0xde43e0]
        if (!R.cf) { pc = 0x9529c1; continue; } // 9528a6: jae 0x9529c1
        pc = 0x9528ac; continue;
      case 0x9528ac:
        R.eax = ((R.ebx >>> 0)) | 0; // 9528ac: mov eax, ebx
        R.ecx = ((R.ebx >>> 0)) | 0; // 9528ae: mov ecx, ebx
        R.eax = (R.sar((R.eax >>> 0), 0x5, 32)) | 0; // 9528b0: sar eax, 5
        R.ecx = (R.logic((R.ecx >>> 0) & 0x1f, 32)) | 0; // 9528b3: and ecx, 0x1f
        R.eax = (R.m.u32(((R.eax * 4 + 0xde42e0) | 0) >>> 0)) | 0; // 9528b6: mov eax, dword ptr [eax*4 + 0xde42e0]
        R.logic(R.m.u8(((R.eax + R.ecx * 8 + 0x4) | 0) >>> 0) & 0x1, 8); // 9528bd: test byte ptr [eax + ecx*8 + 4], 1
        if (R.zf) { pc = 0x9529c1; continue; } // 9528c2: je 0x9529c1
        pc = 0x9528c8; continue;
      case 0x9528c8:
        R.push(0x1); // 9528c8: push 1
        R.push((R.esi >>> 0)); // 9528ca: push esi
        R.push((R.ebx >>> 0)); // 9528cb: push ebx
        R.call(0x94c552, { n: 3, thisEcx: false, calleeClean: false }); // 9528cc: call 0x94c552
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 9528d1: add esp, 0xc
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 9528d4: cmp eax, -1
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 9528d7: mov dword ptr [ebp + 8], eax
        if (R.zf) { pc = 0x9529cb; continue; } // 9528da: je 0x9529cb
        pc = 0x9528e0; continue;
      case 0x9528e0:
        R.push(0x2); // 9528e0: push 2
        R.push((R.esi >>> 0)); // 9528e2: push esi
        R.push((R.ebx >>> 0)); // 9528e3: push ebx
        R.call(0x94c552, { n: 3, thisEcx: false, calleeClean: false }); // 9528e4: call 0x94c552
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 9528e9: add esp, 0xc
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 9528ec: cmp eax, -1
        if (R.zf) { pc = 0x9529cb; continue; } // 9528ef: je 0x9529cb
        pc = 0x9528f5; continue;
      case 0x9528f5:
        R.push((R.edi >>> 0)); // 9528f5: push edi
        R.edi = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 9528f6: mov edi, dword ptr [ebp + 0xc]
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 9528f9: sub edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 9528fb: test edi, edi
        if (R.cLE) { pc = 0x95296e; continue; } // 9528fd: jle 0x95296e
        pc = 0x9528ff; continue;
      case 0x9528ff:
        R.push(0x1000); // 9528ff: push 0x1000
        R.eax = (((R.ebp + -0x1000) | 0)) | 0; // 952904: lea eax, [ebp - 0x1000]
        R.push((R.esi >>> 0)); // 95290a: push esi
        R.push((R.eax >>> 0)); // 95290b: push eax
        R.call(0x94a640, { n: 0, thisEcx: false, calleeClean: false }); // 95290c: call 0x94a640
        R.push(0x8000); // 952911: push 0x8000
        R.push((R.ebx >>> 0)); // 952916: push ebx
        R.call(0x953222, { n: 5, thisEcx: false, calleeClean: false }); // 952917: call 0x953222
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 95291c: add esp, 0x14
        R.m.w32(((R.ebp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 95291f: mov dword ptr [ebp + 0xc], eax
        pc = 0x952922; continue;
      case 0x952922:
        R.eax = (0x1000) | 0; // 952922: mov eax, 0x1000
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 952927: cmp edi, eax
        if (!R.cL) { pc = 0x95292d; continue; } // 952929: jge 0x95292d
        pc = 0x95292b; continue;
      case 0x95292b:
        R.eax = ((R.edi >>> 0)) | 0; // 95292b: mov eax, edi
        pc = 0x95292d; continue;
      case 0x95292d:
        R.push((R.eax >>> 0)); // 95292d: push eax
        R.eax = (((R.ebp + -0x1000) | 0)) | 0; // 95292e: lea eax, [ebp - 0x1000]
        R.push((R.eax >>> 0)); // 952934: push eax
        R.push((R.ebx >>> 0)); // 952935: push ebx
        R.call(0x94b5d6, { n: 3, thisEcx: false, calleeClean: false }); // 952936: call 0x94b5d6
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 95293b: add esp, 0xc
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 95293e: cmp eax, -1
        if (R.zf) { pc = 0x95294b; continue; } // 952941: je 0x95294b
        pc = 0x952943; continue;
      case 0x952943:
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 952943: sub edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 952945: test edi, edi
        if (R.cLE) { pc = 0x952961; continue; } // 952947: jle 0x952961
        pc = 0x952949; continue;
      case 0x952949:
        pc = 0x952922; continue; // 952949: jmp 0x952922
      case 0x95294b:
        R.sub(R.m.u32(((0xde2f90) | 0) >>> 0), 0x5, 32); // 95294b: cmp dword ptr [0xde2f90], 5
        if (!R.zf) { pc = 0x95295e; continue; } // 952952: jne 0x95295e
        pc = 0x952954; continue;
      case 0x952954:
        R.m.w32(((0xde2f8c) | 0) >>> 0, 0xd); // 952954: mov dword ptr [0xde2f8c], 0xd
        pc = 0x95295e; continue;
      case 0x95295e:
        R.esi = (R.logic((R.esi >>> 0) | 0xffffffff, 32)) | 0; // 95295e: or esi, 0xffffffff
        pc = 0x952961; continue;
      case 0x952961:
        R.push(R.m.u32(((R.ebp + 0xc) | 0) >>> 0)); // 952961: push dword ptr [ebp + 0xc]
        R.push((R.ebx >>> 0)); // 952964: push ebx
        R.call(0x953222, { n: 0, thisEcx: false, calleeClean: false }); // 952965: call 0x953222
        R.ecx = (R.pop()) | 0; // 95296a: pop ecx
        R.ecx = (R.pop()) | 0; // 95296b: pop ecx
        pc = 0x9529ae; continue; // 95296c: jmp 0x9529ae
      case 0x95296e:
        if (!R.cL) { pc = 0x9529ae; continue; } // 95296e: jge 0x9529ae
        pc = 0x952970; continue;
      case 0x952970:
        R.push(0x0); // 952970: push 0
        R.push(R.m.u32(((R.ebp + 0xc) | 0) >>> 0)); // 952972: push dword ptr [ebp + 0xc]
        R.push((R.ebx >>> 0)); // 952975: push ebx
        R.call(0x94c552, { n: 0, thisEcx: false, calleeClean: false }); // 952976: call 0x94c552
        R.push((R.ebx >>> 0)); // 95297b: push ebx
        R.call(0x94fded, { n: 4, thisEcx: false, calleeClean: false }); // 95297c: call 0x94fded
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 952981: add esp, 0x10
        R.push((R.eax >>> 0)); // 952984: push eax
        R.api('kernel32.dll!SetEndOfFile'); // 952985: call dword ptr [0x967078]
        R.esi = ((R.eax >>> 0)) | 0; // 95298b: mov esi, eax
        R.esi = (R.neg((R.esi >>> 0), 32)) | 0; // 95298d: neg esi
        R.esi = (R.sub((R.esi >>> 0), (R.esi >>> 0), 32, R.cf ? 1 : 0)) | 0; // 95298f: sbb esi, esi
        R.esi = (R.neg((R.esi >>> 0), 32)) | 0; // 952991: neg esi
        R.esi = (R.incdec((R.esi >>> 0), -1, 32)) | 0; // 952993: dec esi
        R.sub((R.esi >>> 0), 0xffffffff, 32); // 952994: cmp esi, -1
        if (!R.zf) { pc = 0x9529ae; continue; } // 952997: jne 0x9529ae
        pc = 0x952999; continue;
      case 0x952999:
        R.m.w32(((0xde2f8c) | 0) >>> 0, 0xd); // 952999: mov dword ptr [0xde2f8c], 0xd
        R.api('kernel32.dll!GetLastError'); // 9529a3: call dword ptr [0x9670e8]
        R.m.w32(((0xde2f90) | 0) >>> 0, (R.eax >>> 0)); // 9529a9: mov dword ptr [0xde2f90], eax
        pc = 0x9529ae; continue;
      case 0x9529ae:
        R.push(0x0); // 9529ae: push 0
        R.push(R.m.u32(((R.ebp + 0x8) | 0) >>> 0)); // 9529b0: push dword ptr [ebp + 8]
        R.push((R.ebx >>> 0)); // 9529b3: push ebx
        R.call(0x94c552, { n: 3, thisEcx: false, calleeClean: false }); // 9529b4: call 0x94c552
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 9529b9: add esp, 0xc
        R.eax = ((R.esi >>> 0)) | 0; // 9529bc: mov eax, esi
        R.edi = (R.pop()) | 0; // 9529be: pop edi
        pc = 0x9529ce; continue; // 9529bf: jmp 0x9529ce
      case 0x9529c1:
        R.m.w32(((0xde2f8c) | 0) >>> 0, 0x9); // 9529c1: mov dword ptr [0xde2f8c], 9
        pc = 0x9529cb; continue;
      case 0x9529cb:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 9529cb: or eax, 0xffffffff
        pc = 0x9529ce; continue;
      case 0x9529ce:
        R.esi = (R.pop()) | 0; // 9529ce: pop esi
        R.ebx = (R.pop()) | 0; // 9529cf: pop ebx
        R.esp = R.ebp; R.ebp = R.pop(); // 9529d0: leave 
        return R.ret(0); // 9529d1: ret 
      default: throw new Error(`f_95288c: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
