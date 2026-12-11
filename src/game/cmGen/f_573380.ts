// 0x573380 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 49ee70=1tc, 574a20=0t, 574b70=0t, 5e8290=9, 682200=0t, 6827d0=1tc, 6835c0=0t, 687b10=1tc, 68a850=133t, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_573380(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x573380;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x573380:
        R.push(0xffffffff); // 573380: push -1
        R.push(0x9583c9); // 573382: push 0x9583c9
        R.eax = (0) | 0; // 573387: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 57338d: push eax
        /* fs */ // 57338e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 573395: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 57339b: push ebx
        R.push((R.esi >>> 0)); // 57339c: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 57339d: mov esi, ecx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 57339f: mov dword ptr [esp + 0xc], esi
        R.call(0x682200, { n: 0, thisEcx: true, calleeClean: false }); // 5733a3: call 0x682200
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x220) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5733a8: mov ax, word ptr [esp + 0x220]
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 5733b0: mov ecx, dword ptr [esp + 0x224]
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5733b7: mov word ptr [esi + 0x40], ax
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5733bb: xor ebx, ebx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 5733bd: mov dword ptr [esi + 4], ecx
        R.eax = (0x2710) | 0; // 5733c0: mov eax, 0x2710
        R.push(0x1); // 5733c5: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 5733c7: mov ecx, esi
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, (R.ebx >>> 0)); // 5733c9: mov dword ptr [esp + 0x21c], ebx
        R.m.w32(((R.esi) | 0) >>> 0, 0x969d1c); // 5733d0: mov dword ptr [esi], 0x969d1c
        R.m.w8(((R.esi + 0x50) | 0) >>> 0, 0x9); // 5733d6: mov byte ptr [esi + 0x50], 9
        R.m.w16(((R.esi + 0xe2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5733da: mov word ptr [esi + 0xe2], ax
        R.m.w16(((R.esi + 0xe4) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5733e1: mov word ptr [esi + 0xe4], ax
        R.call(0x687b10, { n: 1, thisEcx: true, calleeClean: true }); // 5733e8: call 0x687b10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5733ed: test eax, eax
        if (!R.zf) { pc = 0x573586; continue; } // 5733ef: jne 0x573586
        pc = 0x5733f5; continue;
      case 0x5733f5:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 5733f5: or eax, 0xffffffff
        R.ecx = ((R.esi >>> 0)) | 0; // 5733f8: mov ecx, esi
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5733fa: mov byte ptr [esi + 0x44], al
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 5733fd: mov dword ptr [esi + 0x30], eax
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, (R.ebx >>> 0)); // 573400: mov dword ptr [esi + 0x2c], ebx
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.ebx >>> 0)); // 573403: mov dword ptr [esi + 0xc], ebx
        R.call(0x574b70, { n: 0, thisEcx: true, calleeClean: false }); // 573406: call 0x574b70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 57340b: test eax, eax
        if (!R.zf) { pc = 0x57343f; continue; } // 57340d: jne 0x57343f
        pc = 0x57340f; continue;
      case 0x57340f:
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 57340f: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 573413: lea eax, [esp + 0x110]
        R.push((R.edx >>> 0)); // 57341a: push edx
        R.push((R.eax >>> 0)); // 57341b: push eax
        R.push((R.ebx >>> 0)); // 57341c: push ebx
        R.push((R.ebx >>> 0)); // 57341d: push ebx
        R.push(0x9c43b0); // 57341e: push 0x9c43b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 573423: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 573428: add esp, 0x14
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 57342b: lea ecx, [esp + 0x10]
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 57342f: lea edx, [esp + 0x110]
        R.push(0x4d); // 573436: push 0x4d
        R.push((R.ecx >>> 0)); // 573438: push ecx
        R.push((R.edx >>> 0)); // 573439: push edx
        pc = 0x57354f; continue; // 57343a: jmp 0x57354f
      case 0x57343f:
        R.ecx = ((R.esi >>> 0)) | 0; // 57343f: mov ecx, esi
        R.call(0x574a20, { n: 0, thisEcx: true, calleeClean: false }); // 573441: call 0x574a20
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 573446: test eax, eax
        if (!R.zf) { pc = 0x573479; continue; } // 573448: jne 0x573479
        pc = 0x57344a; continue;
      case 0x57344a:
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 57344a: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 573451: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 573455: push eax
        R.push((R.ecx >>> 0)); // 573456: push ecx
        R.push((R.ebx >>> 0)); // 573457: push ebx
        R.push((R.ebx >>> 0)); // 573458: push ebx
        R.push(0x9c43b0); // 573459: push 0x9c43b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 57345e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 573463: add esp, 0x14
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 573466: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 57346d: lea eax, [esp + 0x10]
        R.push(0x54); // 573471: push 0x54
        R.push((R.edx >>> 0)); // 573473: push edx
        pc = 0x57354e; continue; // 573474: jmp 0x57354e
      case 0x573479:
        R.ecx = ((R.esi >>> 0)) | 0; // 573479: mov ecx, esi
        R.call(0x6835c0, { n: 0, thisEcx: true, calleeClean: false }); // 57347b: call 0x6835c0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 573480: test eax, eax
        if (!R.zf) { pc = 0x5734b4; continue; } // 573482: jne 0x5734b4
        pc = 0x573484; continue;
      case 0x573484:
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 573484: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 57348b: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 57348f: push ecx
        R.push((R.edx >>> 0)); // 573490: push edx
        R.push((R.ebx >>> 0)); // 573491: push ebx
        R.push((R.ebx >>> 0)); // 573492: push ebx
        R.push(0x9c43b0); // 573493: push 0x9c43b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 573498: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57349d: add esp, 0x14
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 5734a0: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5734a7: lea ecx, [esp + 0x10]
        R.push(0x5b); // 5734ab: push 0x5b
        R.push((R.eax >>> 0)); // 5734ad: push eax
        R.push((R.ecx >>> 0)); // 5734ae: push ecx
        pc = 0x57354f; continue; // 5734af: jmp 0x57354f
      case 0x5734b4:
        R.push((R.ebx >>> 0)); // 5734b4: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 5734b5: mov ecx, esi
        R.call(0x6827d0, { n: 1, thisEcx: true, calleeClean: true }); // 5734b7: call 0x6827d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5734bc: test eax, eax
        if (!R.zf) { pc = 0x5734ed; continue; } // 5734be: jne 0x5734ed
        pc = 0x5734c0; continue;
      case 0x5734c0:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 5734c0: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 5734c7: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 5734cb: push edx
        R.push((R.eax >>> 0)); // 5734cc: push eax
        R.push((R.ebx >>> 0)); // 5734cd: push ebx
        R.push((R.ebx >>> 0)); // 5734ce: push ebx
        R.push(0x9c43b0); // 5734cf: push 0x9c43b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5734d4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5734d9: add esp, 0x14
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 5734dc: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 5734e3: lea edx, [esp + 0x10]
        R.push(0x64); // 5734e7: push 0x64
        R.push((R.ecx >>> 0)); // 5734e9: push ecx
        R.push((R.edx >>> 0)); // 5734ea: push edx
        pc = 0x57354f; continue; // 5734eb: jmp 0x57354f
      case 0x5734ed:
        R.push(0x5ce); // 5734ed: push 0x5ce
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5734f2: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5734f7: add esp, 4
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 5734fa: mov dword ptr [esp + 8], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5734fe: cmp eax, ebx
        R.m.w8(((R.esp + 0x218) | 0) >>> 0, 0x1); // 573500: mov byte ptr [esp + 0x218], 1
        if (R.zf) { pc = 0x573514; continue; } // 573508: je 0x573514
        pc = 0x57350a; continue;
      case 0x57350a:
        R.push((R.esi >>> 0)); // 57350a: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 57350b: mov ecx, eax
        R.call(0x49ee70, { n: 1, thisEcx: true, calleeClean: true }); // 57350d: call 0x49ee70
        pc = 0x573516; continue; // 573512: jmp 0x573516
      case 0x573514:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 573514: xor eax, eax
        pc = 0x573516; continue;
      case 0x573516:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 573516: cmp eax, ebx
        R.m.w8(((R.esp + 0x218) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 573518: mov byte ptr [esp + 0x218], bl
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 57351f: mov dword ptr [esi + 8], eax
        if (!R.zf) { pc = 0x57357f; continue; } // 573522: jne 0x57357f
        pc = 0x573524; continue;
      case 0x573524:
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 573524: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 57352b: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 57352f: push eax
        R.push((R.ecx >>> 0)); // 573530: push ecx
        R.push((R.ebx >>> 0)); // 573531: push ebx
        R.push((R.ebx >>> 0)); // 573532: push ebx
        R.push(0x9c43b0); // 573533: push 0x9c43b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 573538: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57353d: add esp, 0x14
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 573540: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 573547: lea eax, [esp + 0x10]
        R.push(0x6b); // 57354b: push 0x6b
        R.push((R.edx >>> 0)); // 57354d: push edx
        pc = 0x57354e; continue;
      case 0x57354e:
        R.push((R.eax >>> 0)); // 57354e: push eax
        pc = 0x57354f; continue;
      case 0x57354f:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 57354f: call 0x90d130
        R.push((R.eax >>> 0)); // 573554: push eax
        R.push(0x9870e8); // 573555: push 0x9870e8
        R.push(0xae24d0); // 57355a: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 57355f: call 0x944c9f
        R.push((R.ebx >>> 0)); // 573564: push ebx
        R.push(0xae24d0); // 573565: push 0xae24d0
        R.push(0x9870e0); // 57356a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 57356f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 573574: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 573577: mov dword ptr [0xb67a34], ebx
        pc = 0x573586; continue; // 57357d: jmp 0x573586
      case 0x57357f:
        R.ecx = ((R.esi >>> 0)) | 0; // 57357f: mov ecx, esi
        R.call(0x68a850, { n: 133, thisEcx: true, calleeClean: false }); // 573581: call 0x68a850
        pc = 0x573586; continue;
      case 0x573586:
        R.ecx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 573586: mov ecx, dword ptr [esp + 0x210]
        R.eax = ((R.esi >>> 0)) | 0; // 57358d: mov eax, esi
        R.esi = (R.pop()) | 0; // 57358f: pop esi
        R.ebx = (R.pop()) | 0; // 573590: pop ebx
        /* fs */ // 573591: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 573598: add esp, 0x214
        return R.ret(2); // 57359e: ret 8
      default: throw new Error(`f_573380: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
