// 0x669180 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 549f70=4tc, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_669180(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x669180;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x669180:
        R.esp = (R.sub((R.esp >>> 0), 0x220, 32)) | 0; // 669180: sub esp, 0x220
        R.push((R.esi >>> 0)); // 669186: push esi
        R.esi = (0xb63d68) | 0; // 669187: mov esi, 0xb63d68
        pc = 0x66918c; continue;
      case 0x66918c:
        R.eax = (R.m.u32(((R.esi + -0x8) | 0) >>> 0)) | 0; // 66918c: mov eax, dword ptr [esi - 8]
        R.ecx = (((R.esi + -0x8) | 0)) | 0; // 66918f: lea ecx, [esi - 8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 669192: test eax, eax
        if (R.zf) { pc = 0x6691a0; continue; } // 669194: je 0x6691a0
        pc = 0x669196; continue;
      case 0x669196:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 669196: mov dl, byte ptr [eax + 0x11c]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 66919c: test dl, dl
        if (R.zf) { pc = 0x669204; continue; } // 66919e: je 0x669204
        pc = 0x6691a0; continue;
      case 0x6691a0:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6691a0: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6691a2: test eax, eax
        if (R.zf) { pc = 0x669204; continue; } // 6691a4: je 0x669204
        pc = 0x6691a6; continue;
      case 0x6691a6:
        R.push((R.ecx >>> 0)); // 6691a6: push ecx
        R.callInd((R.eax >>> 0)); // 6691a7: call eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6691a9: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6691ac: test eax, eax
        if (R.zf) { pc = 0x669220; continue; } // 6691ae: je 0x669220
        pc = 0x6691b0; continue;
      case 0x6691b0:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2f) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6691b0: mov ax, word ptr [esi + 0x2f]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x2d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6691b4: mov cx, word ptr [esi + 0x2d]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6691b8: mov dl, byte ptr [esi + 0x2c]
        R.push((R.eax >>> 0)); // 6691bb: push eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6691bc: mov ax, word ptr [esi + 0x2a]
        R.push((R.ecx >>> 0)); // 6691c0: push ecx
        R.push((R.edx >>> 0)); // 6691c1: push edx
        R.push((R.eax >>> 0)); // 6691c2: push eax
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 6691c3: lea ecx, [esp + 0x2c]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 6691c7: call 0x549f70
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 6691cc: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 6691d0: push eax
        R.push((R.ecx >>> 0)); // 6691d1: push ecx
        R.ecx = (((R.esi + 0x22) | 0)) | 0; // 6691d2: lea ecx, [esi + 0x22]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 6691d5: call 0x417c10
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6691da: mov dx, word ptr [esi + 0x3e]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6691de: mov ax, word ptr [esi + 0x3c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6691e2: mov cl, byte ptr [esi + 0x3b]
        R.push((R.edx >>> 0)); // 6691e5: push edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x39) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6691e6: mov dx, word ptr [esi + 0x39]
        R.push((R.eax >>> 0)); // 6691ea: push eax
        R.push((R.ecx >>> 0)); // 6691eb: push ecx
        R.push((R.edx >>> 0)); // 6691ec: push edx
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 6691ed: lea ecx, [esp + 0x14]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 6691f1: call 0x549f70
        R.push((R.eax >>> 0)); // 6691f6: push eax
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 6691f7: lea eax, [esp + 0x10]
        R.push((R.eax >>> 0)); // 6691fb: push eax
        R.ecx = (((R.esi + 0x31) | 0)) | 0; // 6691fc: lea ecx, [esi + 0x31]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 6691ff: call 0x417c10
        pc = 0x669204; continue;
      case 0x669204:
        R.esi = (R.add((R.esi >>> 0), 0x48, 32)) | 0; // 669204: add esi, 0x48
        R.sub((R.esi >>> 0), 0xb64740, 32); // 669207: cmp esi, 0xb64740
        if (R.cL) { pc = 0x66918c; continue; } // 66920d: jl 0x66918c
        pc = 0x669213; continue;
      case 0x669213:
        R.eax = (0x1) | 0; // 669213: mov eax, 1
        R.esi = (R.pop()) | 0; // 669218: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x220, 32)) | 0; // 669219: add esp, 0x220
        return R.ret(0); // 66921f: ret 
      case 0x669220:
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 669220: lea ecx, [esp + 0x24]
        R.edx = (((R.esp + 0x124) | 0)) | 0; // 669224: lea edx, [esp + 0x124]
        R.push((R.ecx >>> 0)); // 66922b: push ecx
        R.push((R.edx >>> 0)); // 66922c: push edx
        R.push(0x0); // 66922d: push 0
        R.push(0x0); // 66922f: push 0
        R.push(0x9eaff4); // 669231: push 0x9eaff4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 669236: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 66923b: add esp, 0x14
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 66923e: lea eax, [esp + 0x24]
        R.ecx = (((R.esp + 0x124) | 0)) | 0; // 669242: lea ecx, [esp + 0x124]
        R.push(0x1dc); // 669249: push 0x1dc
        R.push((R.eax >>> 0)); // 66924e: push eax
        R.push((R.ecx >>> 0)); // 66924f: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 669250: call 0x90d130
        R.push((R.eax >>> 0)); // 669255: push eax
        R.push(0x9870e8); // 669256: push 0x9870e8
        R.push(0xae24d0); // 66925b: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 669260: call 0x944c9f
        R.push(0x0); // 669265: push 0
        R.push(0xae24d0); // 669267: push 0xae24d0
        R.push(0x9870e0); // 66926c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 669271: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 669276: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 669279: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 669283: xor eax, eax
        R.esi = (R.pop()) | 0; // 669285: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x220, 32)) | 0; // 669286: add esp, 0x220
        return R.ret(0); // 66928c: ret 
      default: throw new Error(`f_669180: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
