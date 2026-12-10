// 0x945501 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 94895b=0, 948ee4=0, 949987=0t, 94a640=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_945501(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x945501;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x945501:
        R.push((R.ebp >>> 0)); // 945501: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 945502: mov ebp, esp
        R.push((R.esi >>> 0)); // 945504: push esi
        R.esi = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 945505: mov esi, dword ptr [ebp + 8]
        { const p = BigInt(((R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0)) * BigInt((((R.esi >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.esi = (Number(BigInt.asIntN(32, p))) | 0; } // 945508: imul esi, dword ptr [ebp + 0xc]
        R.sub((R.esi >>> 0), 0xffffffe0, 32); // 94550c: cmp esi, -0x20
        R.push((R.edi >>> 0)); // 94550f: push edi
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.esi >>> 0)); // 945510: mov dword ptr [ebp + 8], esi
        if (!R.cBE) { pc = 0x945522; continue; } // 945513: ja 0x945522
        pc = 0x945515; continue;
      case 0x945515:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 945515: test esi, esi
        if (!R.zf) { pc = 0x94551c; continue; } // 945517: jne 0x94551c
        pc = 0x945519; continue;
      case 0x945519:
        R.push(0x1); // 945519: push 1
        R.esi = (R.pop()) | 0; // 94551b: pop esi
        pc = 0x94551c; continue;
      case 0x94551c:
        R.esi = (R.add((R.esi >>> 0), 0xf, 32)) | 0; // 94551c: add esi, 0xf
        R.esi = (R.logic((R.esi >>> 0) & 0xfffffff0, 32)) | 0; // 94551f: and esi, 0xfffffff0
        pc = 0x945522; continue;
      case 0x945522:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 945522: xor edi, edi
        R.sub((R.esi >>> 0), 0xffffffe0, 32); // 945524: cmp esi, -0x20
        if (!R.cBE) { pc = 0x945581; continue; } // 945527: ja 0x945581
        pc = 0x945529; continue;
      case 0x945529:
        R.eax = (R.m.u32(((0xde4404) | 0) >>> 0)) | 0; // 945529: mov eax, dword ptr [0xde4404]
        R.sub((R.eax >>> 0), 0x3, 32); // 94552e: cmp eax, 3
        if (!R.zf) { pc = 0x94554d; continue; } // 945531: jne 0x94554d
        pc = 0x945533; continue;
      case 0x945533:
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 945533: mov eax, dword ptr [ebp + 8]
        R.sub((R.eax >>> 0), R.m.u32(((0xde43fc) | 0) >>> 0), 32); // 945536: cmp eax, dword ptr [0xde43fc]
        if (!R.cBE) { pc = 0x94556c; continue; } // 94553c: ja 0x94556c
        pc = 0x94553e; continue;
      case 0x94553e:
        R.push((R.eax >>> 0)); // 94553e: push eax
        R.call(0x948ee4, { n: 0, thisEcx: false, calleeClean: false }); // 94553f: call 0x948ee4
        R.edi = ((R.eax >>> 0)) | 0; // 945544: mov edi, eax
        R.ecx = (R.pop()) | 0; // 945546: pop ecx
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 945547: test edi, edi
        if (!R.zf) { pc = 0x945597; continue; } // 945549: jne 0x945597
        pc = 0x94554b; continue;
      case 0x94554b:
        pc = 0x94556c; continue; // 94554b: jmp 0x94556c
      case 0x94554d:
        R.sub((R.eax >>> 0), 0x2, 32); // 94554d: cmp eax, 2
        if (!R.zf) { pc = 0x94556c; continue; } // 945550: jne 0x94556c
        pc = 0x945552; continue;
      case 0x945552:
        R.sub((R.esi >>> 0), R.m.u32(((0xad8d7c) | 0) >>> 0), 32); // 945552: cmp esi, dword ptr [0xad8d7c]
        if (!R.cBE) { pc = 0x94556c; continue; } // 945558: ja 0x94556c
        pc = 0x94555a; continue;
      case 0x94555a:
        R.eax = ((R.esi >>> 0)) | 0; // 94555a: mov eax, esi
        R.eax = (R.shr((R.eax >>> 0), 0x4, 32)) | 0; // 94555c: shr eax, 4
        R.push((R.eax >>> 0)); // 94555f: push eax
        R.call(0x949987, { n: 0, thisEcx: true, calleeClean: false }); // 945560: call 0x949987
        R.edi = ((R.eax >>> 0)) | 0; // 945565: mov edi, eax
        R.ecx = (R.pop()) | 0; // 945567: pop ecx
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 945568: test edi, edi
        if (!R.zf) { pc = 0x9455ab; continue; } // 94556a: jne 0x9455ab
        pc = 0x94556c; continue;
      case 0x94556c:
        R.push((R.esi >>> 0)); // 94556c: push esi
        R.push(0x8); // 94556d: push 8
        R.push(R.m.u32(((0xde4400) | 0) >>> 0)); // 94556f: push dword ptr [0xde4400]
        R.api('kernel32.dll!HeapAlloc'); // 945575: call dword ptr [0x967154]
        R.edi = ((R.eax >>> 0)) | 0; // 94557b: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 94557d: test edi, edi
        if (!R.zf) { pc = 0x9455a5; continue; } // 94557f: jne 0x9455a5
        pc = 0x945581; continue;
      case 0x945581:
        R.sub(R.m.u32(((0xde3008) | 0) >>> 0), 0x0, 32); // 945581: cmp dword ptr [0xde3008], 0
        if (R.zf) { pc = 0x9455a5; continue; } // 945588: je 0x9455a5
        pc = 0x94558a; continue;
      case 0x94558a:
        R.push((R.esi >>> 0)); // 94558a: push esi
        R.call(0x94895b, { n: 0, thisEcx: false, calleeClean: false }); // 94558b: call 0x94895b
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 945590: test eax, eax
        R.ecx = (R.pop()) | 0; // 945592: pop ecx
        if (R.zf) { pc = 0x9455ae; continue; } // 945593: je 0x9455ae
        pc = 0x945595; continue;
      case 0x945595:
        pc = 0x945522; continue; // 945595: jmp 0x945522
      case 0x945597:
        R.push(R.m.u32(((R.ebp + 0x8) | 0) >>> 0)); // 945597: push dword ptr [ebp + 8]
        pc = 0x94559a; continue;
      case 0x94559a:
        R.push(0x0); // 94559a: push 0
        R.push((R.edi >>> 0)); // 94559c: push edi
        R.call(0x94a640, { n: 3, thisEcx: false, calleeClean: false }); // 94559d: call 0x94a640
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 9455a2: add esp, 0xc
        pc = 0x9455a5; continue;
      case 0x9455a5:
        R.eax = ((R.edi >>> 0)) | 0; // 9455a5: mov eax, edi
        pc = 0x9455a7; continue;
      case 0x9455a7:
        R.edi = (R.pop()) | 0; // 9455a7: pop edi
        R.esi = (R.pop()) | 0; // 9455a8: pop esi
        R.ebp = (R.pop()) | 0; // 9455a9: pop ebp
        return R.ret(0); // 9455aa: ret 
      case 0x9455ab:
        R.push((R.esi >>> 0)); // 9455ab: push esi
        pc = 0x94559a; continue; // 9455ac: jmp 0x94559a
      case 0x9455ae:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 9455ae: xor eax, eax
        pc = 0x9455a7; continue; // 9455b0: jmp 0x9455a7
      default: throw new Error(`f_945501: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
