// 0x800160 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 564080=3c, 5e8290=9, 77ac30=3tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_800160(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x800160;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x800160:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 800160: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 800166: push ebx
        R.push((R.esi >>> 0)); // 800167: push esi
        R.push((R.edi >>> 0)); // 800168: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 800169: mov edi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 80016b: xor ebx, ebx
        R.esi = (((R.edi + 0x37fe) | 0)) | 0; // 80016d: lea esi, [edi + 0x37fe]
        R.m.w32(((R.edi + 0x3802) | 0) >>> 0, (R.ebx >>> 0)); // 800173: mov dword ptr [edi + 0x3802], ebx
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 800179: mov eax, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 80017c: mov edx, dword ptr [esi + 8]
        R.ecx = (((R.eax + 0x1) | 0)) | 0; // 80017f: lea ecx, [eax + 1]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 800182: cmp ecx, edx
        if (R.cBE) { pc = 0x8001e4; continue; } // 800184: jbe 0x8001e4
        pc = 0x800186; continue;
      case 0x800186:
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 800186: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 80018a: lea eax, [esp + 0x10c]
        R.push((R.edx >>> 0)); // 800191: push edx
        R.push((R.eax >>> 0)); // 800192: push eax
        R.push((R.ebx >>> 0)); // 800193: push ebx
        R.push((R.ebx >>> 0)); // 800194: push ebx
        R.push(0x9c3734); // 800195: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 80019a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 80019f: add esp, 0x14
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8001a2: lea ecx, [esp + 0xc]
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 8001a6: lea edx, [esp + 0x10c]
        R.push(0x85); // 8001ad: push 0x85
        R.push((R.ecx >>> 0)); // 8001b2: push ecx
        R.push((R.edx >>> 0)); // 8001b3: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8001b4: call 0x90d130
        R.push((R.eax >>> 0)); // 8001b9: push eax
        R.push(0x9870e8); // 8001ba: push 0x9870e8
        R.push(0xae24d0); // 8001bf: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8001c4: call 0x944c9f
        R.push((R.ebx >>> 0)); // 8001c9: push ebx
        R.push(0xae24d0); // 8001ca: push 0xae24d0
        R.push(0x9870e0); // 8001cf: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8001d4: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8001d9: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 8001dc: mov dword ptr [0xb67a34], ebx
        pc = 0x8001f1; continue; // 8001e2: jmp 0x8001f1
      case 0x8001e4:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8001e4: mov ecx, dword ptr [esi]
        R.m.w8(((R.ecx + R.eax) | 0) >>> 0, 0x13); // 8001e6: mov byte ptr [ecx + eax], 0x13
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8001ea: mov eax, dword ptr [esi + 4]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 8001ed: inc eax
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 8001ee: mov dword ptr [esi + 4], eax
        pc = 0x8001f1; continue;
      case 0x8001f1:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8001f1: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8001f4: mov ecx, dword ptr [esi + 8]
        R.edx = (((R.eax + 0x2) | 0)) | 0; // 8001f7: lea edx, [eax + 2]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 8001fa: cmp edx, ecx
        if (R.cBE) { pc = 0x80025c; continue; } // 8001fc: jbe 0x80025c
        pc = 0x8001fe; continue;
      case 0x8001fe:
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 8001fe: lea eax, [esp + 0x10c]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 800205: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 800209: push eax
        R.push((R.ecx >>> 0)); // 80020a: push ecx
        R.push((R.ebx >>> 0)); // 80020b: push ebx
        R.push((R.ebx >>> 0)); // 80020c: push ebx
        R.push(0x9c3734); // 80020d: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 800212: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 800217: add esp, 0x14
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 80021a: lea edx, [esp + 0x10c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 800221: lea eax, [esp + 0xc]
        R.push(0x86); // 800225: push 0x86
        R.push((R.edx >>> 0)); // 80022a: push edx
        R.push((R.eax >>> 0)); // 80022b: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 80022c: call 0x90d130
        R.push((R.eax >>> 0)); // 800231: push eax
        R.push(0x9870e8); // 800232: push 0x9870e8
        R.push(0xae24d0); // 800237: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 80023c: call 0x944c9f
        R.push((R.ebx >>> 0)); // 800241: push ebx
        R.push(0xae24d0); // 800242: push 0xae24d0
        R.push(0x9870e0); // 800247: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 80024c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 800251: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 800254: mov dword ptr [0xb67a34], ebx
        pc = 0x800273; continue; // 80025a: jmp 0x800273
      case 0x80025c:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 80025c: mov ecx, dword ptr [esi]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x210) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 80025e: mov dx, word ptr [esp + 0x210]
        R.m.w16(((R.ecx + R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 800266: mov word ptr [ecx + eax], dx
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 80026a: mov eax, dword ptr [esi + 4]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 80026d: add eax, 2
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 800270: mov dword ptr [esi + 4], eax
        pc = 0x800273; continue;
      case 0x800273:
        R.eax = (((R.m.u16(((R.edi + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 800273: movsx eax, word ptr [edi + 0x382a]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 80027a: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 80027d: shl eax, 8
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.edi + 0x7d4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 800280: mov ax, word ptr [eax + edi + 0x7d4]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 800288: cmp ax, bx
        if (!R.zf) { pc = 0x8002ad; continue; } // 80028b: jne 0x8002ad
        pc = 0x80028d; continue;
      case 0x80028d:
        R.ecx = (R.m.u32(((R.edi + 0x3840) | 0) >>> 0)) | 0; // 80028d: mov ecx, dword ptr [edi + 0x3840]
        R.push((R.esi >>> 0)); // 800293: push esi
        R.push((R.ebx >>> 0)); // 800294: push ebx
        R.push((R.ecx >>> 0)); // 800295: push ecx
        R.ecx = (((R.edi + 0x3844) | 0)) | 0; // 800296: lea ecx, [edi + 0x3844]
        R.call(0x564080, { n: 3, thisEcx: false, calleeClean: true }); // 80029c: call 0x564080
        R.edi = (R.pop()) | 0; // 8002a1: pop edi
        R.esi = (R.pop()) | 0; // 8002a2: pop esi
        R.ebx = (R.pop()) | 0; // 8002a3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8002a4: add esp, 0x200
        return R.ret(1); // 8002aa: ret 4
      case 0x8002ad:
        R.ecx = (R.m.u32(((R.edi + 0x3802) | 0) >>> 0)) | 0; // 8002ad: mov ecx, dword ptr [edi + 0x3802]
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8002b3: mov esi, dword ptr [esi]
        R.push((R.eax >>> 0)); // 8002b5: push eax
        R.push((R.ecx >>> 0)); // 8002b6: push ecx
        R.ecx = (R.m.u32(((R.edi + 0x3840) | 0) >>> 0)) | 0; // 8002b7: mov ecx, dword ptr [edi + 0x3840]
        R.push((R.esi >>> 0)); // 8002bd: push esi
        R.call(0x77ac30, { n: 3, thisEcx: true, calleeClean: true }); // 8002be: call 0x77ac30
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8002c3: test eax, eax
        if (!R.zf) { pc = 0x800323; continue; } // 8002c5: jne 0x800323
        pc = 0x8002c7; continue;
      case 0x8002c7:
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 8002c7: lea edx, [esp + 0x10c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 8002ce: lea eax, [esp + 0xc]
        R.push((R.edx >>> 0)); // 8002d2: push edx
        R.push((R.eax >>> 0)); // 8002d3: push eax
        R.push((R.ebx >>> 0)); // 8002d4: push ebx
        R.push((R.ebx >>> 0)); // 8002d5: push ebx
        R.push(0xa7ddbc); // 8002d6: push 0xa7ddbc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8002db: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8002e0: add esp, 0x14
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 8002e3: lea ecx, [esp + 0x10c]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 8002ea: lea edx, [esp + 0xc]
        R.push(0x9df); // 8002ee: push 0x9df
        R.push((R.ecx >>> 0)); // 8002f3: push ecx
        R.push((R.edx >>> 0)); // 8002f4: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8002f5: call 0x90d130
        R.push((R.eax >>> 0)); // 8002fa: push eax
        R.push(0x9870e8); // 8002fb: push 0x9870e8
        R.push(0xae24d0); // 800300: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 800305: call 0x944c9f
        R.push((R.ebx >>> 0)); // 80030a: push ebx
        R.push(0xae24d0); // 80030b: push 0xae24d0
        R.push(0x9870e0); // 800310: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 800315: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 80031a: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 80031d: mov dword ptr [0xb67a34], ebx
        pc = 0x800323; continue;
      case 0x800323:
        R.edi = (R.pop()) | 0; // 800323: pop edi
        R.esi = (R.pop()) | 0; // 800324: pop esi
        R.ebx = (R.pop()) | 0; // 800325: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 800326: add esp, 0x200
        return R.ret(1); // 80032c: ret 4
      default: throw new Error(`f_800160: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
