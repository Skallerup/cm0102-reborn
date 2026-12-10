// 0x403200 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_403200(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x403200;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x403200:
        R.push((R.ecx >>> 0)); // 403200: push ecx
        R.push((R.ebx >>> 0)); // 403201: push ebx
        R.push((R.ebp >>> 0)); // 403202: push ebp
        R.push((R.esi >>> 0)); // 403203: push esi
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 403204: mov si, word ptr [esp + 0x14]
        R.sub(((R.esi >>> 0) & 0xffff), 0xffff, 16); // 403209: cmp si, -1
        R.push((R.edi >>> 0)); // 40320d: push edi
        if (R.zf) { pc = 0x4032c0; continue; } // 40320e: je 0x4032c0
        pc = 0x403214; continue;
      case 0x403214:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0xb74) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 403214: mov ax, word ptr [ecx + 0xb74]
        R.sub(((R.eax >>> 0) & 0xffff), 0x4b0, 16); // 40321b: cmp ax, 0x4b0
        if (!R.cL) { pc = 0x4032c0; continue; } // 40321f: jge 0x4032c0
        pc = 0x403225; continue;
      case 0x403225:
        R.logic(R.m.u32(((R.ecx + 0x18) | 0) >>> 0) & 0x80000, 32); // 403225: test dword ptr [ecx + 0x18], 0x80000
        if (!R.zf) { pc = 0x4032c0; continue; } // 40322c: jne 0x4032c0
        pc = 0x403232; continue;
      case 0x403232:
        R.edx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 403232: movsx edx, si
        R.edi = (((R.eax + 0x1) | 0)) | 0; // 403235: lea edi, [eax + 1]
        R.eax = ((R.edx >>> 0)) | 0; // 403238: mov eax, edx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 40323a: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 40323d: add eax, edx
        R.edx = (R.m.u32(((R.ecx + 0x208) | 0) >>> 0)) | 0; // 40323f: mov edx, dword ptr [ecx + 0x208]
        R.ebx = (R.m.u32(((R.ecx + 0x10) | 0) >>> 0)) | 0; // 403245: mov ebx, dword ptr [ecx + 0x10]
        R.m.w16(((R.ecx + 0xb74) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 403248: mov word ptr [ecx + 0xb74], di
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 40324f: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 403252: shl eax, 2
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 403255: mov dword ptr [esp + 0x10], eax
        R.eax = (((R.edx + R.eax + 0x24) | 0)) | 0; // 403259: lea eax, [edx + eax + 0x24]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 40325d: mov edx, dword ptr [eax]
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 40325f: cmp edx, ebx
        if (!R.cL) { pc = 0x403266; continue; } // 403261: jge 0x403266
        pc = 0x403263; continue;
      case 0x403263:
        R.m.w32(((R.ecx + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 403263: mov dword ptr [ecx + 0x10], edx
        pc = 0x403266; continue;
      case 0x403266:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 403266: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((R.ecx + 0x14) | 0) >>> 0)) | 0; // 403268: mov edx, dword ptr [ecx + 0x14]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 40326b: cmp eax, edx
        if (R.cLE) { pc = 0x403272; continue; } // 40326d: jle 0x403272
        pc = 0x40326f; continue;
      case 0x40326f:
        R.m.w32(((R.ecx + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 40326f: mov dword ptr [ecx + 0x14], eax
        pc = 0x403272; continue;
      case 0x403272:
        R.edi = (R.add((R.edi >>> 0), 0xfffffffe, 32)) | 0; // 403272: add edi, -2
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 403275: test di, di
        if (R.cL) { pc = 0x4032b9; continue; } // 403278: jl 0x4032b9
        pc = 0x40327a; continue;
      case 0x40327a:
        R.ebx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 40327a: movsx ebx, di
        R.edx = (R.m.u32(((R.ecx + 0x208) | 0) >>> 0)) | 0; // 40327d: mov edx, dword ptr [ecx + 0x208]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.ecx + R.ebx * 2 + 0x212) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 403283: mov bp, word ptr [ecx + ebx*2 + 0x212]
        R.esi = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 40328b: movsx esi, bp
        R.eax = ((R.esi >>> 0)) | 0; // 40328e: mov eax, esi
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 403290: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 403293: add eax, esi
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 403295: mov esi, dword ptr [esp + 0x10]
        R.esi = (R.m.u32(((R.esi + R.edx + 0x24) | 0) >>> 0)) | 0; // 403299: mov esi, dword ptr [esi + edx + 0x24]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 40329d: lea eax, [eax + eax*2]
        R.sub((R.esi >>> 0), R.m.u32(((R.edx + R.eax * 4 + 0x24) | 0) >>> 0), 32); // 4032a0: cmp esi, dword ptr [edx + eax*4 + 0x24]
        if (!R.cL) { pc = 0x4032c8; continue; } // 4032a4: jge 0x4032c8
        pc = 0x4032a6; continue;
      case 0x4032a6:
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 4032a6: dec edi
        R.m.w16(((R.ecx + R.ebx * 2 + 0x214) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 4032a7: mov word ptr [ecx + ebx*2 + 0x214], bp
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 4032af: test di, di
        if (!R.cL) { pc = 0x40327a; continue; } // 4032b2: jge 0x40327a
        pc = 0x4032b4; continue;
      case 0x4032b4:
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4032b4: mov si, word ptr [esp + 0x18]
        pc = 0x4032b9; continue;
      case 0x4032b9:
        R.m.w16(((R.ecx + 0x212) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 4032b9: mov word ptr [ecx + 0x212], si
        pc = 0x4032c0; continue;
      case 0x4032c0:
        R.edi = (R.pop()) | 0; // 4032c0: pop edi
        R.esi = (R.pop()) | 0; // 4032c1: pop esi
        R.ebp = (R.pop()) | 0; // 4032c2: pop ebp
        R.ebx = (R.pop()) | 0; // 4032c3: pop ebx
        R.ecx = (R.pop()) | 0; // 4032c4: pop ecx
        return R.ret(1); // 4032c5: ret 4
      case 0x4032c8:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4032c8: mov ax, word ptr [esp + 0x18]
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4032cd: movsx edx, di
        R.edi = (R.pop()) | 0; // 4032d0: pop edi
        R.esi = (R.pop()) | 0; // 4032d1: pop esi
        R.ebp = (R.pop()) | 0; // 4032d2: pop ebp
        R.m.w16(((R.ecx + R.edx * 2 + 0x214) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 4032d3: mov word ptr [ecx + edx*2 + 0x214], ax
        R.ebx = (R.pop()) | 0; // 4032db: pop ebx
        R.ecx = (R.pop()) | 0; // 4032dc: pop ecx
        return R.ret(1); // 4032dd: ret 4
      default: throw new Error(`f_403200: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
