// 0x62c400 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54cc30=3tc, 5e8290=9, 62c680=1tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_62c400(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x62c400;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x62c400:
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 62c400: sub esp, 0x208
        R.push((R.esi >>> 0)); // 62c406: push esi
        R.esi = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 62c407: mov esi, dword ptr [esp + 0x210]
        R.push((R.edi >>> 0)); // 62c40e: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 62c40f: mov edi, ecx
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 62c411: test esi, esi
        if (!R.zf) { pc = 0x62c47e; continue; } // 62c413: jne 0x62c47e
        pc = 0x62c415; continue;
      case 0x62c415:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 62c415: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 62c419: lea ecx, [esp + 0x110]
        R.push((R.eax >>> 0)); // 62c420: push eax
        R.push((R.ecx >>> 0)); // 62c421: push ecx
        R.push((R.esi >>> 0)); // 62c422: push esi
        R.push((R.esi >>> 0)); // 62c423: push esi
        R.push(0x9e7f28); // 62c424: push 0x9e7f28
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 62c429: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 62c42e: add esp, 0x14
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 62c431: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 62c435: lea eax, [esp + 0x110]
        R.push(0x556); // 62c43c: push 0x556
        R.push((R.edx >>> 0)); // 62c441: push edx
        R.push((R.eax >>> 0)); // 62c442: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 62c443: call 0x90d130
        R.push((R.eax >>> 0)); // 62c448: push eax
        R.push(0x9870e8); // 62c449: push 0x9870e8
        R.push(0xae24d0); // 62c44e: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 62c453: call 0x944c9f
        R.push((R.esi >>> 0)); // 62c458: push esi
        R.push(0xae24d0); // 62c459: push 0xae24d0
        R.push(0x9870e0); // 62c45e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 62c463: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 62c468: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 62c46b: mov dword ptr [0xb67a34], esi
        pc = 0x62c471; continue;
      case 0x62c471:
        R.edi = (R.pop()) | 0; // 62c471: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 62c472: xor al, al
        R.esi = (R.pop()) | 0; // 62c474: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 62c475: add esp, 0x208
        return R.ret(1); // 62c47b: ret 4
      case 0x62c47e:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 62c47e: mov ecx, dword ptr [esi]
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 62c480: mov eax, dword ptr [0xae2364]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 62c485: cmp ecx, eax
        if (!R.cL) { pc = 0x62c471; continue; } // 62c487: jge 0x62c471
        pc = 0x62c489; continue;
      case 0x62c489:
        R.push((R.esi >>> 0)); // 62c489: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 62c48a: mov ecx, edi
        R.call(0x62c680, { n: 1, thisEcx: true, calleeClean: true }); // 62c48c: call 0x62c680
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 62c491: mov eax, dword ptr [esi]
        R.edx = ((R.eax >>> 0)) | 0; // 62c493: mov edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 62c495: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 62c498: sub edx, eax
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 62c49a: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.edx + R.eax + 0xe) | 0) >>> 0)) | 0; // 62c49c: mov ecx, dword ptr [edx + eax + 0xe]
        R.eax = (((R.edx + R.eax + 0xe) | 0)) | 0; // 62c4a0: lea eax, [edx + eax + 0xe]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 62c4a4: cmp ecx, -1
        if (R.zf) { pc = 0x62c471; continue; } // 62c4a7: je 0x62c471
        pc = 0x62c4a9; continue;
      case 0x62c4a9:
        R.eax = ((R.ecx >>> 0)) | 0; // 62c4a9: mov eax, ecx
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 62c4ab: mov ecx, dword ptr [edi + 4]
        R.esi = (((R.eax + R.eax * 2) | 0)) | 0; // 62c4ae: lea esi, [eax + eax*2]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 62c4b1: lea eax, [esp + 8]
        R.esi = (R.shl((R.esi >>> 0), 0x4, 32)) | 0; // 62c4b5: shl esi, 4
        R.esi = (R.add((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 62c4b8: add esi, ecx
        R.ecx = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 62c4ba: mov ecx, dword ptr [esi + 0x24]
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 62c4bd: mov edx, dword ptr [esi + 0x20]
        R.push((R.ecx >>> 0)); // 62c4c0: push ecx
        R.push((R.edx >>> 0)); // 62c4c1: push edx
        R.push((R.eax >>> 0)); // 62c4c2: push eax
        R.ecx = (0xae2c90) | 0; // 62c4c3: mov ecx, 0xae2c90
        R.call(0x54cc30, { n: 3, thisEcx: true, calleeClean: true }); // 62c4c8: call 0x54cc30
        R.eax = (R.m.u32(((R.esp + 0xa) | 0) >>> 0)) | 0; // 62c4cd: mov eax, dword ptr [esp + 0xa]
        R.edx = (((R.m.u16(((R.esp + 0x8) | 0) >>> 0)) << 16 >> 16)) | 0; // 62c4d1: movsx edx, word ptr [esp + 8]
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 62c4d6: and eax, 0xffff
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 62c4db: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 62c4de: lea eax, [eax + ecx*8]
        R.ecx = (((R.m.u16(((R.esi + 0x2a) | 0) >>> 0)) << 16 >> 16)) | 0; // 62c4e1: movsx ecx, word ptr [esi + 0x2a]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 62c4e5: lea eax, [eax + eax*4]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 62c4e8: add eax, edx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 62c4ea: cmp eax, ecx
        if (!R.cL) { pc = 0x62c4fb; continue; } // 62c4ec: jge 0x62c4fb
        pc = 0x62c4ee; continue;
      case 0x62c4ee:
        R.edi = (R.pop()) | 0; // 62c4ee: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 62c4ef: mov al, 2
        R.esi = (R.pop()) | 0; // 62c4f1: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 62c4f2: add esp, 0x208
        return R.ret(1); // 62c4f8: ret 4
      case 0x62c4fb:
        R.edx = (((R.m.u16(((R.esi + 0x28) | 0) >>> 0)) << 16 >> 16)) | 0; // 62c4fb: movsx edx, word ptr [esi + 0x28]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 62c4ff: cmp eax, edx
        R.edi = (R.pop()) | 0; // 62c501: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 62c502: setl al
        R.esi = (R.pop()) | 0; // 62c505: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 62c506: add esp, 0x208
        return R.ret(1); // 62c50c: ret 4
      default: throw new Error(`f_62c400: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
