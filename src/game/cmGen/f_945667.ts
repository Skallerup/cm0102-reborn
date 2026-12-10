// 0x945667 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 944e46=0, 9452ca=0t, 94895b=0, 948b90=0, 948bbb=5, 948ee4=0, 949399=3, 9498eb=3, 949942=6, 949987=0t, 949cb3=4t, 94ab50=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_945667(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x945667;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x945667:
        R.push((R.ebp >>> 0)); // 945667: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 945668: mov ebp, esp
        R.push((R.ecx >>> 0)); // 94566a: push ecx
        R.sub(R.m.u32(((R.ebp + 0x8) | 0) >>> 0), 0x0, 32); // 94566b: cmp dword ptr [ebp + 8], 0
        R.push((R.ebx >>> 0)); // 94566f: push ebx
        R.push((R.esi >>> 0)); // 945670: push esi
        R.push((R.edi >>> 0)); // 945671: push edi
        if (!R.zf) { pc = 0x945682; continue; } // 945672: jne 0x945682
        pc = 0x945674; continue;
      case 0x945674:
        R.push(R.m.u32(((R.ebp + 0xc) | 0) >>> 0)); // 945674: push dword ptr [ebp + 0xc]
        R.call(0x944e46, { n: 0, thisEcx: false, calleeClean: false }); // 945677: call 0x944e46
        R.ecx = (R.pop()) | 0; // 94567c: pop ecx
        pc = 0x945902; continue; // 94567d: jmp 0x945902
      case 0x945682:
        R.esi = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 945682: mov esi, dword ptr [ebp + 0xc]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 945685: test esi, esi
        if (!R.zf) { pc = 0x945697; continue; } // 945687: jne 0x945697
        pc = 0x945689; continue;
      case 0x945689:
        R.push(R.m.u32(((R.ebp + 0x8) | 0) >>> 0)); // 945689: push dword ptr [ebp + 8]
        R.call(0x9452ca, { n: 0, thisEcx: true, calleeClean: false }); // 94568c: call 0x9452ca
        R.ecx = (R.pop()) | 0; // 945691: pop ecx
        pc = 0x945900; continue; // 945692: jmp 0x945900
      case 0x945697:
        R.eax = (R.m.u32(((0xde4404) | 0) >>> 0)) | 0; // 945697: mov eax, dword ptr [0xde4404]
        R.sub((R.eax >>> 0), 0x3, 32); // 94569c: cmp eax, 3
        if (!R.zf) { pc = 0x9457a7; continue; } // 94569f: jne 0x9457a7
        pc = 0x9456a5; continue;
      case 0x9456a5:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 9456a5: xor edi, edi
        R.sub((R.esi >>> 0), 0xffffffe0, 32); // 9456a7: cmp esi, -0x20
        if (!R.cBE) { pc = 0x945783; continue; } // 9456aa: ja 0x945783
        pc = 0x9456b0; continue;
      case 0x9456b0:
        R.push(R.m.u32(((R.ebp + 0x8) | 0) >>> 0)); // 9456b0: push dword ptr [ebp + 8]
        R.call(0x948b90, { n: 0, thisEcx: false, calleeClean: false }); // 9456b3: call 0x948b90
        R.ebx = ((R.eax >>> 0)) | 0; // 9456b8: mov ebx, eax
        R.ecx = (R.pop()) | 0; // 9456ba: pop ecx
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 9456bb: test ebx, ebx
        if (R.zf) { pc = 0x94575e; continue; } // 9456bd: je 0x94575e
        pc = 0x9456c3; continue;
      case 0x9456c3:
        R.sub((R.esi >>> 0), R.m.u32(((0xde43fc) | 0) >>> 0), 32); // 9456c3: cmp esi, dword ptr [0xde43fc]
        if (!R.cBE) { pc = 0x945717; continue; } // 9456c9: ja 0x945717
        pc = 0x9456cb; continue;
      case 0x9456cb:
        R.edi = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 9456cb: mov edi, dword ptr [ebp + 8]
        R.push((R.esi >>> 0)); // 9456ce: push esi
        R.push((R.edi >>> 0)); // 9456cf: push edi
        R.push((R.ebx >>> 0)); // 9456d0: push ebx
        R.call(0x949399, { n: 3, thisEcx: false, calleeClean: false }); // 9456d1: call 0x949399
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 9456d6: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9456d9: test eax, eax
        if (!R.zf) { pc = 0x945713; continue; } // 9456db: jne 0x945713
        pc = 0x9456dd; continue;
      case 0x9456dd:
        R.push((R.esi >>> 0)); // 9456dd: push esi
        R.call(0x948ee4, { n: 0, thisEcx: false, calleeClean: false }); // 9456de: call 0x948ee4
        R.edi = ((R.eax >>> 0)) | 0; // 9456e3: mov edi, eax
        R.ecx = (R.pop()) | 0; // 9456e5: pop ecx
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 9456e6: test edi, edi
        if (R.zf) { pc = 0x945717; continue; } // 9456e8: je 0x945717
        pc = 0x9456ea; continue;
      case 0x9456ea:
        R.ebx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 9456ea: mov ebx, dword ptr [ebp + 8]
        R.eax = (R.m.u32(((R.ebx + -0x4) | 0) >>> 0)) | 0; // 9456ed: mov eax, dword ptr [ebx - 4]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 9456f0: dec eax
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 9456f1: cmp eax, esi
        if (R.cf) { pc = 0x9456f7; continue; } // 9456f3: jb 0x9456f7
        pc = 0x9456f5; continue;
      case 0x9456f5:
        R.eax = ((R.esi >>> 0)) | 0; // 9456f5: mov eax, esi
        pc = 0x9456f7; continue;
      case 0x9456f7:
        R.push((R.eax >>> 0)); // 9456f7: push eax
        R.push((R.ebx >>> 0)); // 9456f8: push ebx
        R.push((R.edi >>> 0)); // 9456f9: push edi
        R.call(0x94ab50, { n: 3, thisEcx: false, calleeClean: false }); // 9456fa: call 0x94ab50
        R.push((R.ebx >>> 0)); // 9456ff: push ebx
        R.call(0x948b90, { n: 0, thisEcx: false, calleeClean: false }); // 945700: call 0x948b90
        R.push(R.m.u32(((R.ebp + 0x8) | 0) >>> 0)); // 945705: push dword ptr [ebp + 8]
        R.ebx = ((R.eax >>> 0)) | 0; // 945708: mov ebx, eax
        R.push((R.ebx >>> 0)); // 94570a: push ebx
        R.call(0x948bbb, { n: 6, thisEcx: false, calleeClean: false }); // 94570b: call 0x948bbb
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 945710: add esp, 0x18
        pc = 0x945713; continue;
      case 0x945713:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 945713: test edi, edi
        if (!R.zf) { pc = 0x94575a; continue; } // 945715: jne 0x94575a
        pc = 0x945717; continue;
      case 0x945717:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 945717: test esi, esi
        if (!R.zf) { pc = 0x94571e; continue; } // 945719: jne 0x94571e
        pc = 0x94571b; continue;
      case 0x94571b:
        R.push(0x1); // 94571b: push 1
        R.esi = (R.pop()) | 0; // 94571d: pop esi
        pc = 0x94571e; continue;
      case 0x94571e:
        R.esi = (R.add((R.esi >>> 0), 0xf, 32)) | 0; // 94571e: add esi, 0xf
        R.esi = (R.logic((R.esi >>> 0) & 0xfffffff0, 32)) | 0; // 945721: and esi, 0xfffffff0
        R.push((R.esi >>> 0)); // 945724: push esi
        R.push(0x0); // 945725: push 0
        R.push(R.m.u32(((0xde4400) | 0) >>> 0)); // 945727: push dword ptr [0xde4400]
        R.api('kernel32.dll!HeapAlloc'); // 94572d: call dword ptr [0x967154]
        R.edi = ((R.eax >>> 0)) | 0; // 945733: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 945735: test edi, edi
        if (R.zf) { pc = 0x94575a; continue; } // 945737: je 0x94575a
        pc = 0x945739; continue;
      case 0x945739:
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 945739: mov ecx, dword ptr [ebp + 8]
        R.eax = (R.m.u32(((R.ecx + -0x4) | 0) >>> 0)) | 0; // 94573c: mov eax, dword ptr [ecx - 4]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 94573f: dec eax
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 945740: cmp eax, esi
        if (R.cf) { pc = 0x945746; continue; } // 945742: jb 0x945746
        pc = 0x945744; continue;
      case 0x945744:
        R.eax = ((R.esi >>> 0)) | 0; // 945744: mov eax, esi
        pc = 0x945746; continue;
      case 0x945746:
        R.push((R.eax >>> 0)); // 945746: push eax
        R.push((R.ecx >>> 0)); // 945747: push ecx
        R.push((R.edi >>> 0)); // 945748: push edi
        R.call(0x94ab50, { n: 3, thisEcx: false, calleeClean: false }); // 945749: call 0x94ab50
        R.push(R.m.u32(((R.ebp + 0x8) | 0) >>> 0)); // 94574e: push dword ptr [ebp + 8]
        R.push((R.ebx >>> 0)); // 945751: push ebx
        R.call(0x948bbb, { n: 5, thisEcx: false, calleeClean: false }); // 945752: call 0x948bbb
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 945757: add esp, 0x14
        pc = 0x94575a; continue;
      case 0x94575a:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 94575a: test ebx, ebx
        if (!R.zf) { pc = 0x94577f; continue; } // 94575c: jne 0x94577f
        pc = 0x94575e; continue;
      case 0x94575e:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 94575e: test esi, esi
        if (!R.zf) { pc = 0x945765; continue; } // 945760: jne 0x945765
        pc = 0x945762; continue;
      case 0x945762:
        R.push(0x1); // 945762: push 1
        R.esi = (R.pop()) | 0; // 945764: pop esi
        pc = 0x945765; continue;
      case 0x945765:
        R.esi = (R.add((R.esi >>> 0), 0xf, 32)) | 0; // 945765: add esi, 0xf
        R.esi = (R.logic((R.esi >>> 0) & 0xfffffff0, 32)) | 0; // 945768: and esi, 0xfffffff0
        R.push((R.esi >>> 0)); // 94576b: push esi
        R.push(R.m.u32(((R.ebp + 0x8) | 0) >>> 0)); // 94576c: push dword ptr [ebp + 8]
        R.push(0x0); // 94576f: push 0
        R.push(R.m.u32(((0xde4400) | 0) >>> 0)); // 945771: push dword ptr [0xde4400]
        R.api('kernel32.dll!HeapReAlloc'); // 945777: call dword ptr [0x967160]
        R.edi = ((R.eax >>> 0)) | 0; // 94577d: mov edi, eax
        pc = 0x94577f; continue;
      case 0x94577f:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 94577f: test edi, edi
        if (!R.zf) { pc = 0x9457a0; continue; } // 945781: jne 0x9457a0
        pc = 0x945783; continue;
      case 0x945783:
        R.sub(R.m.u32(((0xde3008) | 0) >>> 0), 0x0, 32); // 945783: cmp dword ptr [0xde3008], 0
        if (R.zf) { pc = 0x9457a0; continue; } // 94578a: je 0x9457a0
        pc = 0x94578c; continue;
      case 0x94578c:
        R.push((R.esi >>> 0)); // 94578c: push esi
        R.call(0x94895b, { n: 0, thisEcx: false, calleeClean: false }); // 94578d: call 0x94895b
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 945792: test eax, eax
        R.ecx = (R.pop()) | 0; // 945794: pop ecx
        if (!R.zf) { pc = 0x9456a5; continue; } // 945795: jne 0x9456a5
        pc = 0x94579b; continue;
      case 0x94579b:
        pc = 0x945900; continue; // 94579b: jmp 0x945900
      case 0x9457a0:
        R.eax = ((R.edi >>> 0)) | 0; // 9457a0: mov eax, edi
        pc = 0x945902; continue; // 9457a2: jmp 0x945902
      case 0x9457a7:
        R.sub((R.eax >>> 0), 0x2, 32); // 9457a7: cmp eax, 2
        if (!R.zf) { pc = 0x9458c2; continue; } // 9457aa: jne 0x9458c2
        pc = 0x9457b0; continue;
      case 0x9457b0:
        R.sub((R.esi >>> 0), 0xffffffe0, 32); // 9457b0: cmp esi, -0x20
        if (!R.cBE) { pc = 0x9457c4; continue; } // 9457b3: ja 0x9457c4
        pc = 0x9457b5; continue;
      case 0x9457b5:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 9457b5: test esi, esi
        if (R.cBE) { pc = 0x9457c1; continue; } // 9457b7: jbe 0x9457c1
        pc = 0x9457b9; continue;
      case 0x9457b9:
        R.esi = (R.add((R.esi >>> 0), 0xf, 32)) | 0; // 9457b9: add esi, 0xf
        R.esi = (R.logic((R.esi >>> 0) & 0xfffffff0, 32)) | 0; // 9457bc: and esi, 0xfffffff0
        pc = 0x9457c4; continue; // 9457bf: jmp 0x9457c4
      case 0x9457c1:
        R.push(0x10); // 9457c1: push 0x10
        R.esi = (R.pop()) | 0; // 9457c3: pop esi
        pc = 0x9457c4; continue;
      case 0x9457c4:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 9457c4: xor edi, edi
        R.sub((R.esi >>> 0), 0xffffffe0, 32); // 9457c6: cmp esi, -0x20
        if (!R.cBE) { pc = 0x9458a4; continue; } // 9457c9: ja 0x9458a4
        pc = 0x9457cf; continue;
      case 0x9457cf:
        R.eax = (((R.ebp + 0xc) | 0)) | 0; // 9457cf: lea eax, [ebp + 0xc]
        R.push((R.eax >>> 0)); // 9457d2: push eax
        R.eax = (((R.ebp + -0x4) | 0)) | 0; // 9457d3: lea eax, [ebp - 4]
        R.push((R.eax >>> 0)); // 9457d6: push eax
        R.push(R.m.u32(((R.ebp + 0x8) | 0) >>> 0)); // 9457d7: push dword ptr [ebp + 8]
        R.call(0x9498eb, { n: 3, thisEcx: false, calleeClean: false }); // 9457da: call 0x9498eb
        R.ebx = ((R.eax >>> 0)) | 0; // 9457df: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 9457e1: add esp, 0xc
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 9457e4: test ebx, ebx
        if (R.zf) { pc = 0x945888; continue; } // 9457e6: je 0x945888
        pc = 0x9457ec; continue;
      case 0x9457ec:
        R.sub((R.esi >>> 0), R.m.u32(((0xad8d7c) | 0) >>> 0), 32); // 9457ec: cmp esi, dword ptr [0xad8d7c]
        if (!R.cf) { pc = 0x94584c; continue; } // 9457f2: jae 0x94584c
        pc = 0x9457f4; continue;
      case 0x9457f4:
        R.edi = ((R.esi >>> 0)) | 0; // 9457f4: mov edi, esi
        R.edi = (R.shr((R.edi >>> 0), 0x4, 32)) | 0; // 9457f6: shr edi, 4
        R.push((R.edi >>> 0)); // 9457f9: push edi
        R.push((R.ebx >>> 0)); // 9457fa: push ebx
        R.push(R.m.u32(((R.ebp + 0xc) | 0) >>> 0)); // 9457fb: push dword ptr [ebp + 0xc]
        R.push(R.m.u32(((R.ebp + -0x4) | 0) >>> 0)); // 9457fe: push dword ptr [ebp - 4]
        R.call(0x949cb3, { n: 4, thisEcx: true, calleeClean: false }); // 945801: call 0x949cb3
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 945806: add esp, 0x10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 945809: test eax, eax
        if (R.zf) { pc = 0x945812; continue; } // 94580b: je 0x945812
        pc = 0x94580d; continue;
      case 0x94580d:
        R.edi = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 94580d: mov edi, dword ptr [ebp + 8]
        pc = 0x945844; continue; // 945810: jmp 0x945844
      case 0x945812:
        R.push((R.edi >>> 0)); // 945812: push edi
        R.call(0x949987, { n: 0, thisEcx: true, calleeClean: false }); // 945813: call 0x949987
        R.edi = ((R.eax >>> 0)) | 0; // 945818: mov edi, eax
        R.ecx = (R.pop()) | 0; // 94581a: pop ecx
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 94581b: test edi, edi
        if (R.zf) { pc = 0x94584c; continue; } // 94581d: je 0x94584c
        pc = 0x94581f; continue;
      case 0x94581f:
        R.eax = (R.m.u8(((R.ebx) | 0) >>> 0)) | 0; // 94581f: movzx eax, byte ptr [ebx]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 945822: shl eax, 4
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 945825: cmp eax, esi
        if (R.cf) { pc = 0x94582b; continue; } // 945827: jb 0x94582b
        pc = 0x945829; continue;
      case 0x945829:
        R.eax = ((R.esi >>> 0)) | 0; // 945829: mov eax, esi
        pc = 0x94582b; continue;
      case 0x94582b:
        R.push((R.eax >>> 0)); // 94582b: push eax
        R.push(R.m.u32(((R.ebp + 0x8) | 0) >>> 0)); // 94582c: push dword ptr [ebp + 8]
        R.push((R.edi >>> 0)); // 94582f: push edi
        R.call(0x94ab50, { n: 3, thisEcx: false, calleeClean: false }); // 945830: call 0x94ab50
        R.push((R.ebx >>> 0)); // 945835: push ebx
        R.push(R.m.u32(((R.ebp + 0xc) | 0) >>> 0)); // 945836: push dword ptr [ebp + 0xc]
        R.push(R.m.u32(((R.ebp + -0x4) | 0) >>> 0)); // 945839: push dword ptr [ebp - 4]
        R.call(0x949942, { n: 6, thisEcx: false, calleeClean: false }); // 94583c: call 0x949942
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 945841: add esp, 0x18
        pc = 0x945844; continue;
      case 0x945844:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 945844: test edi, edi
        if (!R.zf) { pc = 0x9457a0; continue; } // 945846: jne 0x9457a0
        pc = 0x94584c; continue;
      case 0x94584c:
        R.push((R.esi >>> 0)); // 94584c: push esi
        R.push(0x0); // 94584d: push 0
        R.push(R.m.u32(((0xde4400) | 0) >>> 0)); // 94584f: push dword ptr [0xde4400]
        R.api('kernel32.dll!HeapAlloc'); // 945855: call dword ptr [0x967154]
        R.edi = ((R.eax >>> 0)) | 0; // 94585b: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 94585d: test edi, edi
        if (R.zf) { pc = 0x9458a4; continue; } // 94585f: je 0x9458a4
        pc = 0x945861; continue;
      case 0x945861:
        R.eax = (R.m.u8(((R.ebx) | 0) >>> 0)) | 0; // 945861: movzx eax, byte ptr [ebx]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 945864: shl eax, 4
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 945867: cmp eax, esi
        if (R.cf) { pc = 0x94586d; continue; } // 945869: jb 0x94586d
        pc = 0x94586b; continue;
      case 0x94586b:
        R.eax = ((R.esi >>> 0)) | 0; // 94586b: mov eax, esi
        pc = 0x94586d; continue;
      case 0x94586d:
        R.push((R.eax >>> 0)); // 94586d: push eax
        R.push(R.m.u32(((R.ebp + 0x8) | 0) >>> 0)); // 94586e: push dword ptr [ebp + 8]
        R.push((R.edi >>> 0)); // 945871: push edi
        R.call(0x94ab50, { n: 3, thisEcx: false, calleeClean: false }); // 945872: call 0x94ab50
        R.push((R.ebx >>> 0)); // 945877: push ebx
        R.push(R.m.u32(((R.ebp + 0xc) | 0) >>> 0)); // 945878: push dword ptr [ebp + 0xc]
        R.push(R.m.u32(((R.ebp + -0x4) | 0) >>> 0)); // 94587b: push dword ptr [ebp - 4]
        R.call(0x949942, { n: 6, thisEcx: false, calleeClean: false }); // 94587e: call 0x949942
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 945883: add esp, 0x18
        pc = 0x94589c; continue; // 945886: jmp 0x94589c
      case 0x945888:
        R.push((R.esi >>> 0)); // 945888: push esi
        R.push(R.m.u32(((R.ebp + 0x8) | 0) >>> 0)); // 945889: push dword ptr [ebp + 8]
        R.push(0x0); // 94588c: push 0
        R.push(R.m.u32(((0xde4400) | 0) >>> 0)); // 94588e: push dword ptr [0xde4400]
        R.api('kernel32.dll!HeapReAlloc'); // 945894: call dword ptr [0x967160]
        R.edi = ((R.eax >>> 0)) | 0; // 94589a: mov edi, eax
        pc = 0x94589c; continue;
      case 0x94589c:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 94589c: test edi, edi
        if (!R.zf) { pc = 0x9457a0; continue; } // 94589e: jne 0x9457a0
        pc = 0x9458a4; continue;
      case 0x9458a4:
        R.sub(R.m.u32(((0xde3008) | 0) >>> 0), 0x0, 32); // 9458a4: cmp dword ptr [0xde3008], 0
        if (R.zf) { pc = 0x9457a0; continue; } // 9458ab: je 0x9457a0
        pc = 0x9458b1; continue;
      case 0x9458b1:
        R.push((R.esi >>> 0)); // 9458b1: push esi
        R.call(0x94895b, { n: 0, thisEcx: false, calleeClean: false }); // 9458b2: call 0x94895b
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9458b7: test eax, eax
        R.ecx = (R.pop()) | 0; // 9458b9: pop ecx
        if (!R.zf) { pc = 0x9457c4; continue; } // 9458ba: jne 0x9457c4
        pc = 0x9458c0; continue;
      case 0x9458c0:
        pc = 0x945900; continue; // 9458c0: jmp 0x945900
      case 0x9458c2:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 9458c2: xor eax, eax
        R.sub((R.esi >>> 0), 0xffffffe0, 32); // 9458c4: cmp esi, -0x20
        if (!R.cBE) { pc = 0x9458ec; continue; } // 9458c7: ja 0x9458ec
        pc = 0x9458c9; continue;
      case 0x9458c9:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 9458c9: test esi, esi
        if (!R.zf) { pc = 0x9458d0; continue; } // 9458cb: jne 0x9458d0
        pc = 0x9458cd; continue;
      case 0x9458cd:
        R.push(0x1); // 9458cd: push 1
        R.esi = (R.pop()) | 0; // 9458cf: pop esi
        pc = 0x9458d0; continue;
      case 0x9458d0:
        R.esi = (R.add((R.esi >>> 0), 0xf, 32)) | 0; // 9458d0: add esi, 0xf
        R.esi = (R.logic((R.esi >>> 0) & 0xfffffff0, 32)) | 0; // 9458d3: and esi, 0xfffffff0
        R.push((R.esi >>> 0)); // 9458d6: push esi
        R.push(R.m.u32(((R.ebp + 0x8) | 0) >>> 0)); // 9458d7: push dword ptr [ebp + 8]
        R.push(0x0); // 9458da: push 0
        R.push(R.m.u32(((0xde4400) | 0) >>> 0)); // 9458dc: push dword ptr [0xde4400]
        R.api('kernel32.dll!HeapReAlloc'); // 9458e2: call dword ptr [0x967160]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9458e8: test eax, eax
        if (!R.zf) { pc = 0x945902; continue; } // 9458ea: jne 0x945902
        pc = 0x9458ec; continue;
      case 0x9458ec:
        R.sub(R.m.u32(((0xde3008) | 0) >>> 0), 0x0, 32); // 9458ec: cmp dword ptr [0xde3008], 0
        if (R.zf) { pc = 0x945902; continue; } // 9458f3: je 0x945902
        pc = 0x9458f5; continue;
      case 0x9458f5:
        R.push((R.esi >>> 0)); // 9458f5: push esi
        R.call(0x94895b, { n: 0, thisEcx: false, calleeClean: false }); // 9458f6: call 0x94895b
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9458fb: test eax, eax
        R.ecx = (R.pop()) | 0; // 9458fd: pop ecx
        if (!R.zf) { pc = 0x9458c2; continue; } // 9458fe: jne 0x9458c2
        pc = 0x945900; continue;
      case 0x945900:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 945900: xor eax, eax
        pc = 0x945902; continue;
      case 0x945902:
        R.edi = (R.pop()) | 0; // 945902: pop edi
        R.esi = (R.pop()) | 0; // 945903: pop esi
        R.ebx = (R.pop()) | 0; // 945904: pop ebx
        R.esp = R.ebp; R.ebp = R.pop(); // 945905: leave 
        return R.ret(0); // 945906: ret 
      default: throw new Error(`f_945667: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
