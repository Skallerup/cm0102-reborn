// 0x401000 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 401ab0=0t, 49ee70=1tc, 5e8290=9, 682200=0t, 687b10=1tc, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_401000(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x401000;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x401000:
        R.push(0xffffffff); // 401000: push -1
        R.push(0x953499); // 401002: push 0x953499
        R.eax = (0) | 0; // 401007: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 40100d: push eax
        /* fs */ // 40100e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 401015: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 40101b: push ebx
        R.push((R.esi >>> 0)); // 40101c: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 40101d: mov esi, ecx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 40101f: mov dword ptr [esp + 0xc], esi
        R.call(0x682200, { n: 0, thisEcx: true, calleeClean: false }); // 401023: call 0x682200
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 401028: mov eax, dword ptr [esp + 0x224]
        R.ecx = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 40102f: mov ecx, dword ptr [esp + 0x220]
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 401036: mov dword ptr [esi + 4], eax
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 401039: xor ebx, ebx
        R.eax = (((R.ecx + 0x1) | 0)) | 0; // 40103b: lea eax, [ecx + 1]
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.ebx >>> 0)); // 40103e: mov dword ptr [esp + 0x218], ebx
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 401045: movsx edx, ax
        R.edx = (R.sub((R.edx >>> 0), 0x7cc, 32)) | 0; // 401048: sub edx, 0x7cc
        R.m.w32(((R.esi) | 0) >>> 0, 0x967270); // 40104e: mov dword ptr [esi], 0x967270
        R.edx = (R.logic((R.edx >>> 0) & 0x80000001, 32)) | 0; // 401054: and edx, 0x80000001
        R.m.w8(((R.esi + 0x42) | 0) >>> 0, 0x4); // 40105a: mov byte ptr [esi + 0x42], 4
        R.m.w32(((R.esi + 0x1c) | 0) >>> 0, 0xffffffff); // 40105e: mov dword ptr [esi + 0x1c], 0xffffffff
        R.m.w32(((R.esi + 0x20) | 0) >>> 0, 0xffffffff); // 401065: mov dword ptr [esi + 0x20], 0xffffffff
        R.m.w8(((R.esi + 0x50) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 40106c: mov byte ptr [esi + 0x50], bl
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 40106f: mov word ptr [esi + 0x40], ax
        if (!R.sf) { pc = 0x40107a; continue; } // 401073: jns 0x40107a
        pc = 0x401075; continue;
      case 0x401075:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 401075: dec edx
        R.edx = (R.logic((R.edx >>> 0) | 0xfffffffe, 32)) | 0; // 401076: or edx, 0xfffffffe
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 401079: inc edx
        pc = 0x40107a; continue;
      case 0x40107a:
        if (R.zf) { pc = 0x401097; continue; } // 40107a: je 0x401097
        pc = 0x40107c; continue;
      case 0x40107c:
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x40) | 0) >>> 0), 1, 16)); // 40107c: inc word ptr [esi + 0x40]
        R.eax = (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 401080: movsx eax, word ptr [esi + 0x40]
        R.eax = (R.sub((R.eax >>> 0), 0x7cc, 32)) | 0; // 401084: sub eax, 0x7cc
        R.eax = (R.logic((R.eax >>> 0) & 0x80000001, 32)) | 0; // 401089: and eax, 0x80000001
        if (!R.sf) { pc = 0x401095; continue; } // 40108e: jns 0x401095
        pc = 0x401090; continue;
      case 0x401090:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 401090: dec eax
        R.eax = (R.logic((R.eax >>> 0) | 0xfffffffe, 32)) | 0; // 401091: or eax, 0xfffffffe
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 401094: inc eax
        pc = 0x401095; continue;
      case 0x401095:
        if (!R.zf) { pc = 0x40107c; continue; } // 401095: jne 0x40107c
        pc = 0x401097; continue;
      case 0x401097:
        R.push(0x1); // 401097: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 401099: mov ecx, esi
        R.m.w8(((R.esi + 0x51) | 0) >>> 0, 0xf); // 40109b: mov byte ptr [esi + 0x51], 0xf
        R.call(0x687b10, { n: 1, thisEcx: true, calleeClean: true }); // 40109f: call 0x687b10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4010a4: test eax, eax
        if (!R.zf) { pc = 0x40119f; continue; } // 4010a6: jne 0x40119f
        pc = 0x4010ac; continue;
      case 0x4010ac:
        R.push(0x10); // 4010ac: push 0x10
        R.m.w16(((R.esi + 0xd9) | 0) >>> 0, 0x28); // 4010ae: mov word ptr [esi + 0xd9], 0x28
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, (R.ebx >>> 0)); // 4010b7: mov dword ptr [esi + 0x45], ebx
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0xff); // 4010ba: mov byte ptr [esi + 0x44], 0xff
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, 0xffffffff); // 4010be: mov dword ptr [esi + 0x30], 0xffffffff
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, 0x4); // 4010c5: mov dword ptr [esi + 0x2c], 4
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 4010cc: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4010d1: add esp, 4
        R.ecx = ((R.esi >>> 0)) | 0; // 4010d4: mov ecx, esi
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 4010d6: mov dword ptr [esi + 0xc], eax
        R.call(0x401ab0, { n: 0, thisEcx: true, calleeClean: false }); // 4010d9: call 0x401ab0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4010de: test eax, eax
        if (!R.zf) { pc = 0x40110f; continue; } // 4010e0: jne 0x40110f
        pc = 0x4010e2; continue;
      case 0x4010e2:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 4010e2: lea ecx, [esp + 0x10]
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 4010e6: lea edx, [esp + 0x110]
        R.push((R.ecx >>> 0)); // 4010ed: push ecx
        R.push((R.edx >>> 0)); // 4010ee: push edx
        R.push((R.ebx >>> 0)); // 4010ef: push ebx
        R.push((R.ebx >>> 0)); // 4010f0: push ebx
        R.push(0x9870f8); // 4010f1: push 0x9870f8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4010f6: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4010fb: add esp, 0x14
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 4010fe: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 401102: lea ecx, [esp + 0x110]
        R.push(0x58); // 401109: push 0x58
        R.push((R.eax >>> 0)); // 40110b: push eax
        R.push((R.ecx >>> 0)); // 40110c: push ecx
        pc = 0x401171; continue; // 40110d: jmp 0x401171
      case 0x40110f:
        R.push(0x5ce); // 40110f: push 0x5ce
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 401114: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 401119: add esp, 4
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 40111c: mov dword ptr [esp + 8], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 401120: cmp eax, ebx
        R.m.w8(((R.esp + 0x218) | 0) >>> 0, 0x1); // 401122: mov byte ptr [esp + 0x218], 1
        if (R.zf) { pc = 0x401136; continue; } // 40112a: je 0x401136
        pc = 0x40112c; continue;
      case 0x40112c:
        R.push((R.esi >>> 0)); // 40112c: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 40112d: mov ecx, eax
        R.call(0x49ee70, { n: 1, thisEcx: true, calleeClean: true }); // 40112f: call 0x49ee70
        pc = 0x401138; continue; // 401134: jmp 0x401138
      case 0x401136:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 401136: xor eax, eax
        pc = 0x401138; continue;
      case 0x401138:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 401138: cmp eax, ebx
        R.m.w8(((R.esp + 0x218) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 40113a: mov byte ptr [esp + 0x218], bl
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 401141: mov dword ptr [esi + 8], eax
        if (!R.zf) { pc = 0x40119f; continue; } // 401144: jne 0x40119f
        pc = 0x401146; continue;
      case 0x401146:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 401146: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 40114d: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 401151: push edx
        R.push((R.eax >>> 0)); // 401152: push eax
        R.push((R.ebx >>> 0)); // 401153: push ebx
        R.push((R.ebx >>> 0)); // 401154: push ebx
        R.push(0x9870f8); // 401155: push 0x9870f8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 40115a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 40115f: add esp, 0x14
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 401162: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 401169: lea edx, [esp + 0x10]
        R.push(0x5f); // 40116d: push 0x5f
        R.push((R.ecx >>> 0)); // 40116f: push ecx
        R.push((R.edx >>> 0)); // 401170: push edx
        pc = 0x401171; continue;
      case 0x401171:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 401171: call 0x90d130
        R.push((R.eax >>> 0)); // 401176: push eax
        R.push(0x9870e8); // 401177: push 0x9870e8
        R.push(0xae24d0); // 40117c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 401181: call 0x944c9f
        R.push((R.ebx >>> 0)); // 401186: push ebx
        R.push(0xae24d0); // 401187: push 0xae24d0
        R.push(0x9870e0); // 40118c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 401191: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 401196: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 401199: mov dword ptr [0xb67a34], ebx
        pc = 0x40119f; continue;
      case 0x40119f:
        R.ecx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 40119f: mov ecx, dword ptr [esp + 0x210]
        R.eax = ((R.esi >>> 0)) | 0; // 4011a6: mov eax, esi
        R.esi = (R.pop()) | 0; // 4011a8: pop esi
        R.ebx = (R.pop()) | 0; // 4011a9: pop ebx
        /* fs */ // 4011aa: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 4011b1: add esp, 0x214
        return R.ret(2); // 4011b7: ret 8
      default: throw new Error(`f_401000: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
