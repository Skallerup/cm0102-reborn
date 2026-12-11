// 0x583400 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 583480=1tc, 768290=0t, 76a280=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_583400(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x583400;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x583400:
        R.push(0xffffffff); // 583400: push -1
        R.push(0x9589d8); // 583402: push 0x9589d8
        R.eax = (0) | 0; // 583407: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 58340d: push eax
        /* fs */ // 58340e: mov dword ptr fs:[0], esp
        R.push((R.ecx >>> 0)); // 583415: push ecx
        R.push((R.esi >>> 0)); // 583416: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 583417: mov esi, ecx
        R.push((R.edi >>> 0)); // 583419: push edi
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.esi >>> 0)); // 58341a: mov dword ptr [esp + 8], esi
        R.call(0x768290, { n: 0, thisEcx: true, calleeClean: false }); // 58341e: call 0x768290
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 583423: mov edi, dword ptr [esp + 0x1c]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 583427: xor ecx, ecx
        R.eax = (0x2) | 0; // 583429: mov eax, 2
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 58342e: cmp edi, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 583430: mov dword ptr [esp + 0x14], ecx
        R.m.w32(((R.esi) | 0) >>> 0, 0x96a1bc); // 583434: mov dword ptr [esi], 0x96a1bc
        R.m.w32(((R.esi + 0xe) | 0) >>> 0, (R.ecx >>> 0)); // 58343a: mov dword ptr [esi + 0xe], ecx
        R.m.w32(((R.esi + 0x13) | 0) >>> 0, (R.eax >>> 0)); // 58343d: mov dword ptr [esi + 0x13], eax
        R.m.w8(((R.esi + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 583440: mov byte ptr [esi + 0x12], al
        if (R.zf) { pc = 0x583451; continue; } // 583443: je 0x583451
        pc = 0x583445; continue;
      case 0x583445:
        R.push((R.edi >>> 0)); // 583445: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 583446: mov ecx, esi
        R.call(0x76a280, { n: 1, thisEcx: true, calleeClean: true }); // 583448: call 0x76a280
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 58344d: test eax, eax
        if (!R.zf) { pc = 0x583459; continue; } // 58344f: jne 0x583459
        pc = 0x583451; continue;
      case 0x583451:
        R.push((R.edi >>> 0)); // 583451: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 583452: mov ecx, esi
        R.call(0x583480, { n: 1, thisEcx: true, calleeClean: true }); // 583454: call 0x583480
        pc = 0x583459; continue;
      case 0x583459:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 583459: mov ecx, dword ptr [esp + 0xc]
        R.eax = ((R.esi >>> 0)) | 0; // 58345d: mov eax, esi
        R.edi = (R.pop()) | 0; // 58345f: pop edi
        R.esi = (R.pop()) | 0; // 583460: pop esi
        /* fs */ // 583461: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 583468: add esp, 0x10
        return R.ret(1); // 58346b: ret 4
      default: throw new Error(`f_583400: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
