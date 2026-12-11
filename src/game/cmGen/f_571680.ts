// 0x571680 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 49ee70=1tc, 572bf0=0t, 572d90=0t, 5e8290=9, 682200=0t, 6827d0=1tc, 6835c0=0t, 687b10=1tc, 68a850=133t, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_571680(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x571680;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x571680:
        R.push(0xffffffff); // 571680: push -1
        R.push(0x958359); // 571682: push 0x958359
        R.eax = (0) | 0; // 571687: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 57168d: push eax
        /* fs */ // 57168e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 571695: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 57169b: push ebx
        R.push((R.esi >>> 0)); // 57169c: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 57169d: mov esi, ecx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 57169f: mov dword ptr [esp + 0xc], esi
        R.call(0x682200, { n: 0, thisEcx: true, calleeClean: false }); // 5716a3: call 0x682200
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 5716a8: mov ecx, dword ptr [esp + 0x224]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x220) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5716af: mov ax, word ptr [esp + 0x220]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5716b7: xor ebx, ebx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 5716b9: mov dword ptr [esi + 4], ecx
        R.push(0x1); // 5716bc: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 5716be: mov ecx, esi
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, (R.ebx >>> 0)); // 5716c0: mov dword ptr [esp + 0x21c], ebx
        R.m.w32(((R.esi) | 0) >>> 0, 0x969c68); // 5716c7: mov dword ptr [esi], 0x969c68
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5716cd: mov word ptr [esi + 0x40], ax
        R.m.w8(((R.esi + 0x50) | 0) >>> 0, 0x9); // 5716d1: mov byte ptr [esi + 0x50], 9
        R.call(0x687b10, { n: 1, thisEcx: true, calleeClean: true }); // 5716d5: call 0x687b10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5716da: test eax, eax
        if (!R.zf) { pc = 0x571881; continue; } // 5716dc: jne 0x571881
        pc = 0x5716e2; continue;
      case 0x5716e2:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 5716e2: or eax, 0xffffffff
        R.push(0x4); // 5716e5: push 4
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5716e7: mov byte ptr [esi + 0x44], al
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 5716ea: mov dword ptr [esi + 0x30], eax
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, 0x1); // 5716ed: mov dword ptr [esi + 0x2c], 1
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 5716f4: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5716f9: add esp, 4
        R.ecx = ((R.esi >>> 0)) | 0; // 5716fc: mov ecx, esi
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 5716fe: mov dword ptr [esi + 0xc], eax
        R.call(0x572d90, { n: 0, thisEcx: true, calleeClean: false }); // 571701: call 0x572d90
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 571706: test eax, eax
        if (!R.zf) { pc = 0x57173a; continue; } // 571708: jne 0x57173a
        pc = 0x57170a; continue;
      case 0x57170a:
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 57170a: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 57170e: lea eax, [esp + 0x110]
        R.push((R.edx >>> 0)); // 571715: push edx
        R.push((R.eax >>> 0)); // 571716: push eax
        R.push((R.ebx >>> 0)); // 571717: push ebx
        R.push((R.ebx >>> 0)); // 571718: push ebx
        R.push(0x9c4374); // 571719: push 0x9c4374
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 57171e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 571723: add esp, 0x14
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 571726: lea ecx, [esp + 0x10]
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 57172a: lea edx, [esp + 0x110]
        R.push(0x49); // 571731: push 0x49
        R.push((R.ecx >>> 0)); // 571733: push ecx
        R.push((R.edx >>> 0)); // 571734: push edx
        pc = 0x57184a; continue; // 571735: jmp 0x57184a
      case 0x57173a:
        R.ecx = ((R.esi >>> 0)) | 0; // 57173a: mov ecx, esi
        R.call(0x572bf0, { n: 0, thisEcx: true, calleeClean: false }); // 57173c: call 0x572bf0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 571741: test eax, eax
        if (!R.zf) { pc = 0x571774; continue; } // 571743: jne 0x571774
        pc = 0x571745; continue;
      case 0x571745:
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 571745: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 57174c: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 571750: push eax
        R.push((R.ecx >>> 0)); // 571751: push ecx
        R.push((R.ebx >>> 0)); // 571752: push ebx
        R.push((R.ebx >>> 0)); // 571753: push ebx
        R.push(0x9c4374); // 571754: push 0x9c4374
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 571759: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57175e: add esp, 0x14
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 571761: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 571768: lea eax, [esp + 0x10]
        R.push(0x50); // 57176c: push 0x50
        R.push((R.edx >>> 0)); // 57176e: push edx
        pc = 0x571849; continue; // 57176f: jmp 0x571849
      case 0x571774:
        R.ecx = ((R.esi >>> 0)) | 0; // 571774: mov ecx, esi
        R.call(0x6835c0, { n: 0, thisEcx: true, calleeClean: false }); // 571776: call 0x6835c0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 57177b: test eax, eax
        if (!R.zf) { pc = 0x5717af; continue; } // 57177d: jne 0x5717af
        pc = 0x57177f; continue;
      case 0x57177f:
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 57177f: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 571786: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 57178a: push ecx
        R.push((R.edx >>> 0)); // 57178b: push edx
        R.push((R.ebx >>> 0)); // 57178c: push ebx
        R.push((R.ebx >>> 0)); // 57178d: push ebx
        R.push(0x9c4374); // 57178e: push 0x9c4374
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 571793: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 571798: add esp, 0x14
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 57179b: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5717a2: lea ecx, [esp + 0x10]
        R.push(0x57); // 5717a6: push 0x57
        R.push((R.eax >>> 0)); // 5717a8: push eax
        R.push((R.ecx >>> 0)); // 5717a9: push ecx
        pc = 0x57184a; continue; // 5717aa: jmp 0x57184a
      case 0x5717af:
        R.push((R.ebx >>> 0)); // 5717af: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 5717b0: mov ecx, esi
        R.call(0x6827d0, { n: 1, thisEcx: true, calleeClean: true }); // 5717b2: call 0x6827d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5717b7: test eax, eax
        if (!R.zf) { pc = 0x5717e8; continue; } // 5717b9: jne 0x5717e8
        pc = 0x5717bb; continue;
      case 0x5717bb:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 5717bb: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 5717c2: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 5717c6: push edx
        R.push((R.eax >>> 0)); // 5717c7: push eax
        R.push((R.ebx >>> 0)); // 5717c8: push ebx
        R.push((R.ebx >>> 0)); // 5717c9: push ebx
        R.push(0x9c4374); // 5717ca: push 0x9c4374
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5717cf: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5717d4: add esp, 0x14
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 5717d7: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 5717de: lea edx, [esp + 0x10]
        R.push(0x60); // 5717e2: push 0x60
        R.push((R.ecx >>> 0)); // 5717e4: push ecx
        R.push((R.edx >>> 0)); // 5717e5: push edx
        pc = 0x57184a; continue; // 5717e6: jmp 0x57184a
      case 0x5717e8:
        R.push(0x5ce); // 5717e8: push 0x5ce
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5717ed: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5717f2: add esp, 4
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 5717f5: mov dword ptr [esp + 8], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5717f9: cmp eax, ebx
        R.m.w8(((R.esp + 0x218) | 0) >>> 0, 0x1); // 5717fb: mov byte ptr [esp + 0x218], 1
        if (R.zf) { pc = 0x57180f; continue; } // 571803: je 0x57180f
        pc = 0x571805; continue;
      case 0x571805:
        R.push((R.esi >>> 0)); // 571805: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 571806: mov ecx, eax
        R.call(0x49ee70, { n: 1, thisEcx: true, calleeClean: true }); // 571808: call 0x49ee70
        pc = 0x571811; continue; // 57180d: jmp 0x571811
      case 0x57180f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 57180f: xor eax, eax
        pc = 0x571811; continue;
      case 0x571811:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 571811: cmp eax, ebx
        R.m.w8(((R.esp + 0x218) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 571813: mov byte ptr [esp + 0x218], bl
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 57181a: mov dword ptr [esi + 8], eax
        if (!R.zf) { pc = 0x57187a; continue; } // 57181d: jne 0x57187a
        pc = 0x57181f; continue;
      case 0x57181f:
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 57181f: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 571826: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 57182a: push eax
        R.push((R.ecx >>> 0)); // 57182b: push ecx
        R.push((R.ebx >>> 0)); // 57182c: push ebx
        R.push((R.ebx >>> 0)); // 57182d: push ebx
        R.push(0x9c4374); // 57182e: push 0x9c4374
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 571833: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 571838: add esp, 0x14
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 57183b: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 571842: lea eax, [esp + 0x10]
        R.push(0x68); // 571846: push 0x68
        R.push((R.edx >>> 0)); // 571848: push edx
        pc = 0x571849; continue;
      case 0x571849:
        R.push((R.eax >>> 0)); // 571849: push eax
        pc = 0x57184a; continue;
      case 0x57184a:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 57184a: call 0x90d130
        R.push((R.eax >>> 0)); // 57184f: push eax
        R.push(0x9870e8); // 571850: push 0x9870e8
        R.push(0xae24d0); // 571855: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 57185a: call 0x944c9f
        R.push((R.ebx >>> 0)); // 57185f: push ebx
        R.push(0xae24d0); // 571860: push 0xae24d0
        R.push(0x9870e0); // 571865: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 57186a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 57186f: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 571872: mov dword ptr [0xb67a34], ebx
        pc = 0x571881; continue; // 571878: jmp 0x571881
      case 0x57187a:
        R.ecx = ((R.esi >>> 0)) | 0; // 57187a: mov ecx, esi
        R.call(0x68a850, { n: 133, thisEcx: true, calleeClean: false }); // 57187c: call 0x68a850
        pc = 0x571881; continue;
      case 0x571881:
        R.ecx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 571881: mov ecx, dword ptr [esp + 0x210]
        R.eax = ((R.esi >>> 0)) | 0; // 571888: mov eax, esi
        R.esi = (R.pop()) | 0; // 57188a: pop esi
        R.ebx = (R.pop()) | 0; // 57188b: pop ebx
        /* fs */ // 57188c: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 571893: add esp, 0x214
        return R.ret(2); // 571899: ret 8
      default: throw new Error(`f_571680: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
