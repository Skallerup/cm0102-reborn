// 0x5ed070 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4ae590=1tc, 4ae630=0t, 4ae660=1tc, 4ae8a0=3tc, 4aeaf0=8tc, 55fba0=11tc, 5e5ad0=2, 946540=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5ed070(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5ed070;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5ed070:
        R.push(0xffffffff); // 5ed070: push -1
        R.push(0x95ab98); // 5ed072: push 0x95ab98
        R.eax = (0) | 0; // 5ed077: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5ed07d: push eax
        /* fs */ // 5ed07e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xc, 32)) | 0; // 5ed085: sub esp, 0xc
        R.push((R.ebx >>> 0)); // 5ed088: push ebx
        R.push((R.ebp >>> 0)); // 5ed089: push ebp
        R.push((R.edi >>> 0)); // 5ed08a: push edi
        R.push(0x0); // 5ed08b: push 0
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 5ed08d: lea ecx, [esp + 0x14]
        R.call(0x4ae590, { n: 1, thisEcx: true, calleeClean: true }); // 5ed091: call 0x4ae590
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5ed096: mov eax, dword ptr [esp + 0x3c]
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5ed09a: mov ecx, dword ptr [esp + 0x38]
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5ed09e: mov edx, dword ptr [esp + 0x40]
        R.push(0xffffffff); // 5ed0a2: push -1
        R.push((R.eax >>> 0)); // 5ed0a4: push eax
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5ed0a5: mov eax, dword ptr [esp + 0x3c]
        R.push((R.ecx >>> 0)); // 5ed0a9: push ecx
        R.push(0x0); // 5ed0aa: push 0
        R.push((R.edx >>> 0)); // 5ed0ac: push edx
        R.push(0x0); // 5ed0ad: push 0
        R.push(0x1); // 5ed0af: push 1
        R.edi = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 5ed0b1: mov edi, dword ptr [esp + 0x4c]
        R.push((R.eax >>> 0)); // 5ed0b5: push eax
        R.ecx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 5ed0b6: mov ecx, dword ptr [esp + 0x4c]
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 5ed0ba: movsx eax, word ptr [0xb77c7a]
        R.ebx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 5ed0c1: mov ebx, dword ptr [esp + 0x48]
        R.push((R.edi >>> 0)); // 5ed0c5: push edi
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 5ed0c6: lea edx, [eax + eax*2]
        R.push((R.ecx >>> 0)); // 5ed0c9: push ecx
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 5ed0ca: shl edx, 8
        R.push((R.ebx >>> 0)); // 5ed0cd: push ebx
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, 0x0); // 5ed0ce: mov dword ptr [esp + 0x4c], 0
        R.ecx = (R.m.u32(((R.edx + 0xb74c4c) | 0) >>> 0)) | 0; // 5ed0d6: mov ecx, dword ptr [edx + 0xb74c4c]
        R.call(0x55fba0, { n: 11, thisEcx: true, calleeClean: true }); // 5ed0dc: call 0x55fba0
        R.ebp = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 5ed0e1: mov ebp, dword ptr [esp + 0x4c]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 5ed0e5: mov dword ptr [esp + 0x3c], eax
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5ed0e9: test ebp, ebp
        if (!R.zf) { pc = 0x5ed115; continue; } // 5ed0eb: jne 0x5ed115
        pc = 0x5ed0ed; continue;
      case 0x5ed0ed:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5ed0ed: lea ecx, [esp + 0x10]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0xffffffff); // 5ed0f1: mov dword ptr [esp + 0x20], 0xffffffff
        R.call(0x4ae630, { n: 6, thisEcx: true, calleeClean: false }); // 5ed0f9: call 0x4ae630
        R.edi = (R.pop()) | 0; // 5ed0fe: pop edi
        R.ebp = (R.pop()) | 0; // 5ed0ff: pop ebp
        R.eax = (0x1) | 0; // 5ed100: mov eax, 1
        R.ebx = (R.pop()) | 0; // 5ed105: pop ebx
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 5ed106: mov ecx, dword ptr [esp + 0xc]
        /* fs */ // 5ed10a: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 5ed111: add esp, 0x18
        return R.ret(0); // 5ed114: ret 
      case 0x5ed115:
        R.push((R.esi >>> 0)); // 5ed115: push esi
        R.push((R.ebp >>> 0)); // 5ed116: push ebp
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5ed117: lea ecx, [esp + 0x18]
        R.call(0x4ae660, { n: 1, thisEcx: true, calleeClean: true }); // 5ed11b: call 0x4ae660
        R.eax = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 5ed120: mov eax, dword ptr [esp + 0x54]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ed124: test eax, eax
        if (R.zf) { pc = 0x5ed14d; continue; } // 5ed126: je 0x5ed14d
        pc = 0x5ed128; continue;
      case 0x5ed128:
        R.esi = (((R.esp + 0x54) | 0)) | 0; // 5ed128: lea esi, [esp + 0x54]
        pc = 0x5ed12c; continue;
      case 0x5ed12c:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5ed12c: mov ecx, dword ptr [esi + 4]
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 5ed12f: add esi, 4
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 5ed132: add esi, 4
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5ed135: mov edx, dword ptr [esi]
        R.push((R.edx >>> 0)); // 5ed137: push edx
        R.push((R.ecx >>> 0)); // 5ed138: push ecx
        R.push((R.eax >>> 0)); // 5ed139: push eax
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 5ed13a: lea ecx, [esp + 0x20]
        R.call(0x4ae8a0, { n: 3, thisEcx: true, calleeClean: true }); // 5ed13e: call 0x4ae8a0
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5ed143: mov eax, dword ptr [esi + 4]
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 5ed146: add esi, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ed149: test eax, eax
        if (!R.zf) { pc = 0x5ed12c; continue; } // 5ed14b: jne 0x5ed12c
        pc = 0x5ed14d; continue;
      case 0x5ed14d:
        R.esi = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 5ed14d: mov esi, dword ptr [esp + 0x48]
        R.push((R.ebp >>> 0)); // 5ed151: push ebp
        R.push((R.esi >>> 0)); // 5ed152: push esi
        R.call(0x5e5ad0, { n: 2, thisEcx: false, calleeClean: false }); // 5ed153: call 0x5e5ad0
        R.ecx = ((R.edi >>> 0)) | 0; // 5ed158: mov ecx, edi
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5ed15a: add esp, 8
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 5ed15d: sub ecx, ebx
        R.ecx = (R.sub((R.ecx >>> 0), 0x9, 32)) | 0; // 5ed15f: sub ecx, 9
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5ed162: cmp eax, ecx
        if (!R.cLE) { pc = 0x5ed1a3; continue; } // 5ed164: jg 0x5ed1a3
        pc = 0x5ed166; continue;
      case 0x5ed166:
        R.push(0xa); // 5ed166: push 0xa
        R.push((R.ebp >>> 0)); // 5ed168: push ebp
        R.call(0x946540, { n: 2, thisEcx: false, calleeClean: false }); // 5ed169: call 0x946540
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5ed16e: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ed171: test eax, eax
        if (!R.zf) { pc = 0x5ed1a3; continue; } // 5ed173: jne 0x5ed1a3
        pc = 0x5ed175; continue;
      case 0x5ed175:
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 5ed175: mov edx, dword ptr [esp + 0x44]
        R.push(0x0); // 5ed179: push 0
        R.push(0x1); // 5ed17b: push 1
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5ed17d: lea ecx, [esp + 0x18]
        R.eax = (((R.edx + -0x1) | 0)) | 0; // 5ed181: lea eax, [edx - 1]
        R.edi = (R.add((R.edi >>> 0), 0xfffffffb, 32)) | 0; // 5ed184: add edi, -5
        R.edx = R.eax < 0 ? -1 : 0; // 5ed187: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5ed188: sub eax, edx
        R.edx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 5ed18a: mov edx, dword ptr [esp + 0x48]
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 5ed18e: sar eax, 1
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 5ed190: mov dword ptr [esp + 0x18], eax
        R.eax = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 5ed194: mov eax, dword ptr [esp + 0x54]
        R.push((R.eax >>> 0)); // 5ed198: push eax
        R.push((R.esi >>> 0)); // 5ed199: push esi
        R.push((R.ecx >>> 0)); // 5ed19a: push ecx
        R.ebx = (R.add((R.ebx >>> 0), 0x5, 32)) | 0; // 5ed19b: add ebx, 5
        R.push((R.edi >>> 0)); // 5ed19e: push edi
        R.push((R.ebx >>> 0)); // 5ed19f: push ebx
        R.push((R.edx >>> 0)); // 5ed1a0: push edx
        pc = 0x5ed1ca; continue; // 5ed1a1: jmp 0x5ed1ca
      case 0x5ed1a3:
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 5ed1a3: mov eax, dword ptr [esp + 0x44]
        R.ecx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 5ed1a7: mov ecx, dword ptr [esp + 0x4c]
        R.push((R.eax >>> 0)); // 5ed1ab: push eax
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 5ed1ac: mov eax, dword ptr [esp + 0x44]
        R.push(0x0); // 5ed1b0: push 0
        R.push((R.ecx >>> 0)); // 5ed1b2: push ecx
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 5ed1b3: lea edx, [esp + 0x1c]
        R.push((R.esi >>> 0)); // 5ed1b7: push esi
        R.edi = (R.add((R.edi >>> 0), 0xfffffffb, 32)) | 0; // 5ed1b8: add edi, -5
        R.push((R.edx >>> 0)); // 5ed1bb: push edx
        R.ebx = (R.add((R.ebx >>> 0), 0x5, 32)) | 0; // 5ed1bc: add ebx, 5
        R.push((R.edi >>> 0)); // 5ed1bf: push edi
        R.push((R.ebx >>> 0)); // 5ed1c0: push ebx
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x0); // 5ed1c1: mov dword ptr [esp + 0x2c], 0
        R.push((R.eax >>> 0)); // 5ed1c9: push eax
        pc = 0x5ed1ca; continue;
      case 0x5ed1ca:
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 5ed1ca: lea ecx, [esp + 0x34]
        R.call(0x4aeaf0, { n: 8, thisEcx: true, calleeClean: true }); // 5ed1ce: call 0x4aeaf0
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 5ed1d3: lea ecx, [esp + 0x14]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0xffffffff); // 5ed1d7: mov dword ptr [esp + 0x24], 0xffffffff
        R.call(0x4ae630, { n: 0, thisEcx: true, calleeClean: false }); // 5ed1df: call 0x4ae630
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5ed1e4: mov ecx, dword ptr [esp + 0x1c]
        R.esi = (R.pop()) | 0; // 5ed1e8: pop esi
        R.edi = (R.pop()) | 0; // 5ed1e9: pop edi
        R.ebp = (R.pop()) | 0; // 5ed1ea: pop ebp
        R.eax = (0x1) | 0; // 5ed1eb: mov eax, 1
        R.ebx = (R.pop()) | 0; // 5ed1f0: pop ebx
        /* fs */ // 5ed1f1: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 5ed1f8: add esp, 0x18
        return R.ret(0); // 5ed1fb: ret 
      default: throw new Error(`f_5ed070: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
