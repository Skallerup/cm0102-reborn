// 0x5e11e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 684230=129t, 687430=4tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5e11e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5e11e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5e11e0:
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 5e11e0: sub esp, 0x204
        R.push((R.esi >>> 0)); // 5e11e6: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 5e11e7: mov esi, ecx
        R.push(0xec); // 5e11e9: push 0xec
        R.m.w16(((R.esi + 0x3e) | 0) >>> 0, 0x4); // 5e11ee: mov word ptr [esi + 0x3e], 4
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 5e11f4: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e11f9: add esp, 4
        R.m.w32(((R.esi + 0xb1) | 0) >>> 0, (R.eax >>> 0)); // 5e11fc: mov dword ptr [esi + 0xb1], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e1202: test eax, eax
        if (!R.zf) { pc = 0x5e1273; continue; } // 5e1204: jne 0x5e1273
        pc = 0x5e1206; continue;
      case 0x5e1206:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 5e1206: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 5e120a: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 5e1211: push eax
        R.push((R.ecx >>> 0)); // 5e1212: push ecx
        R.push(0x0); // 5e1213: push 0
        R.push(0x0); // 5e1215: push 0
        R.push(0x9cd640); // 5e1217: push 0x9cd640
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5e121c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5e1221: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 5e1224: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 5e1228: lea eax, [esp + 0x108]
        R.push(0x1d4); // 5e122f: push 0x1d4
        R.push((R.edx >>> 0)); // 5e1234: push edx
        R.push((R.eax >>> 0)); // 5e1235: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5e1236: call 0x90d130
        R.push((R.eax >>> 0)); // 5e123b: push eax
        R.push(0x9870e8); // 5e123c: push 0x9870e8
        R.push(0xae24d0); // 5e1241: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5e1246: call 0x944c9f
        R.push(0x0); // 5e124b: push 0
        R.push(0xae24d0); // 5e124d: push 0xae24d0
        R.push(0x9870e0); // 5e1252: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5e1257: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5e125c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5e125f: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e1269: xor eax, eax
        R.esi = (R.pop()) | 0; // 5e126b: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 5e126c: add esp, 0x204
        return R.ret(0); // 5e1272: ret 
      case 0x5e1273:
        R.push((R.ebx >>> 0)); // 5e1273: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5e1274: xor bl, bl
        R.sub(R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 0x0, 16); // 5e1276: cmp word ptr [esi + 0x3e], 0
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5e127b: mov byte ptr [esp + 8], bl
        if (R.cLE) { pc = 0x5e12b1; continue; } // 5e127f: jle 0x5e12b1
        pc = 0x5e1281; continue;
      case 0x5e1281:
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 5e1281: mov edx, dword ptr [esi + 0xee]
        R.push(0x0); // 5e1287: push 0
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5e1289: movsx eax, bl
        R.push(0x0); // 5e128c: push 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 5e128e: lea ecx, [eax + eax*2]
        R.eax = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 5e1291: mov eax, dword ptr [edx + ecx*4]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e1294: mov ecx, dword ptr [esp + 0x10]
        R.push((R.eax >>> 0)); // 5e1298: push eax
        R.push((R.ecx >>> 0)); // 5e1299: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 5e129a: mov ecx, esi
        R.call(0x687430, { n: 4, thisEcx: true, calleeClean: true }); // 5e129c: call 0x687430
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5e12a1: inc bl
        R.edx = ((R.edx & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5e12a3: movsx dx, bl
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 16); // 5e12a7: cmp dx, word ptr [esi + 0x3e]
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5e12ab: mov byte ptr [esp + 8], bl
        if (R.cL) { pc = 0x5e1281; continue; } // 5e12af: jl 0x5e1281
        pc = 0x5e12b1; continue;
      case 0x5e12b1:
        R.ecx = ((R.esi >>> 0)) | 0; // 5e12b1: mov ecx, esi
        R.call(0x684230, { n: 129, thisEcx: true, calleeClean: false }); // 5e12b3: call 0x684230
        R.ebx = (R.pop()) | 0; // 5e12b8: pop ebx
        R.eax = (0x1) | 0; // 5e12b9: mov eax, 1
        R.esi = (R.pop()) | 0; // 5e12be: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 5e12bf: add esp, 0x204
        return R.ret(0); // 5e12c5: ret 
      default: throw new Error(`f_5e11e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
