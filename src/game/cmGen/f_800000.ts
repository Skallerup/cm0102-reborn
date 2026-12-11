// 0x800000 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 564080=3c, 5e8290=9, 77ac30=3tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_800000(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x800000;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x800000:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 800000: sub esp, 0x200
        R.push((R.esi >>> 0)); // 800006: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 800007: mov esi, ecx
        R.push((R.edi >>> 0)); // 800009: push edi
        R.edi = (((R.esi + 0x37fe) | 0)) | 0; // 80000a: lea edi, [esi + 0x37fe]
        R.m.w32(((R.esi + 0x3802) | 0) >>> 0, 0x0); // 800010: mov dword ptr [esi + 0x3802], 0
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 80001a: mov eax, dword ptr [edi + 4]
        R.edx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 80001d: mov edx, dword ptr [edi + 8]
        R.ecx = (((R.eax + 0x1) | 0)) | 0; // 800020: lea ecx, [eax + 1]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 800023: cmp ecx, edx
        if (R.cBE) { pc = 0x80008c; continue; } // 800025: jbe 0x80008c
        pc = 0x800027; continue;
      case 0x800027:
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 800027: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 80002b: lea eax, [esp + 0x108]
        R.push((R.edx >>> 0)); // 800032: push edx
        R.push((R.eax >>> 0)); // 800033: push eax
        R.push(0x0); // 800034: push 0
        R.push(0x0); // 800036: push 0
        R.push(0x9c3734); // 800038: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 80003d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 800042: add esp, 0x14
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 800045: lea ecx, [esp + 8]
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 800049: lea edx, [esp + 0x108]
        R.push(0x85); // 800050: push 0x85
        R.push((R.ecx >>> 0)); // 800055: push ecx
        R.push((R.edx >>> 0)); // 800056: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 800057: call 0x90d130
        R.push((R.eax >>> 0)); // 80005c: push eax
        R.push(0x9870e8); // 80005d: push 0x9870e8
        R.push(0xae24d0); // 800062: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 800067: call 0x944c9f
        R.push(0x0); // 80006c: push 0
        R.push(0xae24d0); // 80006e: push 0xae24d0
        R.push(0x9870e0); // 800073: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 800078: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 80007d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 800080: mov dword ptr [0xb67a34], 0
        pc = 0x800099; continue; // 80008a: jmp 0x800099
      case 0x80008c:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 80008c: mov ecx, dword ptr [edi]
        R.m.w8(((R.ecx + R.eax) | 0) >>> 0, 0x11); // 80008e: mov byte ptr [ecx + eax], 0x11
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 800092: mov eax, dword ptr [edi + 4]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 800095: inc eax
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 800096: mov dword ptr [edi + 4], eax
        pc = 0x800099; continue;
      case 0x800099:
        R.eax = (((R.m.u16(((R.esi + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 800099: movsx eax, word ptr [esi + 0x382a]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 8000a0: lea edx, [eax + eax*2]
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 8000a3: shl edx, 8
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + R.esi + 0x7d4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8000a6: mov ax, word ptr [edx + esi + 0x7d4]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 8000ae: test ax, ax
        if (!R.zf) { pc = 0x8000d1; continue; } // 8000b1: jne 0x8000d1
        pc = 0x8000b3; continue;
      case 0x8000b3:
        R.eax = (R.m.u32(((R.esi + 0x3840) | 0) >>> 0)) | 0; // 8000b3: mov eax, dword ptr [esi + 0x3840]
        R.push((R.edi >>> 0)); // 8000b9: push edi
        R.push(0x0); // 8000ba: push 0
        R.push((R.eax >>> 0)); // 8000bc: push eax
        R.ecx = (((R.esi + 0x3844) | 0)) | 0; // 8000bd: lea ecx, [esi + 0x3844]
        R.call(0x564080, { n: 3, thisEcx: false, calleeClean: true }); // 8000c3: call 0x564080
        R.edi = (R.pop()) | 0; // 8000c8: pop edi
        R.esi = (R.pop()) | 0; // 8000c9: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8000ca: add esp, 0x200
        return R.ret(0); // 8000d0: ret 
      case 0x8000d1:
        R.ecx = (R.m.u32(((R.esi + 0x3802) | 0) >>> 0)) | 0; // 8000d1: mov ecx, dword ptr [esi + 0x3802]
        R.edi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8000d7: mov edi, dword ptr [edi]
        R.push((R.eax >>> 0)); // 8000d9: push eax
        R.push((R.ecx >>> 0)); // 8000da: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x3840) | 0) >>> 0)) | 0; // 8000db: mov ecx, dword ptr [esi + 0x3840]
        R.push((R.edi >>> 0)); // 8000e1: push edi
        R.call(0x77ac30, { n: 3, thisEcx: true, calleeClean: true }); // 8000e2: call 0x77ac30
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8000e7: test eax, eax
        if (!R.zf) { pc = 0x80014c; continue; } // 8000e9: jne 0x80014c
        pc = 0x8000eb; continue;
      case 0x8000eb:
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 8000eb: lea ecx, [esp + 0x108]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 8000f2: lea edx, [esp + 8]
        R.push((R.ecx >>> 0)); // 8000f6: push ecx
        R.push((R.edx >>> 0)); // 8000f7: push edx
        R.push((R.eax >>> 0)); // 8000f8: push eax
        R.push((R.eax >>> 0)); // 8000f9: push eax
        R.push(0xa7ddbc); // 8000fa: push 0xa7ddbc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8000ff: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 800104: add esp, 0x14
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 800107: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 80010e: lea ecx, [esp + 8]
        R.push(0x9b0); // 800112: push 0x9b0
        R.push((R.eax >>> 0)); // 800117: push eax
        R.push((R.ecx >>> 0)); // 800118: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 800119: call 0x90d130
        R.push((R.eax >>> 0)); // 80011e: push eax
        R.push(0x9870e8); // 80011f: push 0x9870e8
        R.push(0xae24d0); // 800124: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 800129: call 0x944c9f
        R.push(0x0); // 80012e: push 0
        R.push(0xae24d0); // 800130: push 0xae24d0
        R.push(0x9870e0); // 800135: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 80013a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 80013f: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 800142: mov dword ptr [0xb67a34], 0
        pc = 0x80014c; continue;
      case 0x80014c:
        R.edi = (R.pop()) | 0; // 80014c: pop edi
        R.esi = (R.pop()) | 0; // 80014d: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 80014e: add esp, 0x200
        return R.ret(0); // 800154: ret 
      default: throw new Error(`f_800000: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
