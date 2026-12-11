// 0x5837c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 49ee70=1tc, 518640=0t, 518790=0t, 51fc00=1tc, 584990=0t, 584fa0=0t, 586900=133t, 5e8290=9, 9035a0=1tc, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5837c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5837c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5837c0:
        R.push(0xffffffff); // 5837c0: push -1
        R.push(0x958a79); // 5837c2: push 0x958a79
        R.eax = (0) | 0; // 5837c7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5837cd: push eax
        /* fs */ // 5837ce: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 5837d5: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 5837db: push ebx
        R.push((R.esi >>> 0)); // 5837dc: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 5837dd: mov esi, ecx
        R.push((R.edi >>> 0)); // 5837df: push edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 5837e0: mov dword ptr [esp + 0x10], esi
        R.call(0x518640, { n: 0, thisEcx: true, calleeClean: false }); // 5837e4: call 0x518640
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x224) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5837e9: mov ax, word ptr [esp + 0x224]
        R.ecx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 5837f1: mov ecx, dword ptr [esp + 0x228]
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5837f8: mov word ptr [esi + 0x40], ax
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5837fc: xor ebx, ebx
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 5837fe: mov al, 3
        R.push(0x34); // 583800: push 0x34
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, (R.ebx >>> 0)); // 583802: mov dword ptr [esp + 0x220], ebx
        R.m.w32(((R.esi) | 0) >>> 0, 0x96a1d0); // 583809: mov dword ptr [esi], 0x96a1d0
        R.m.w8(((R.esi + 0xab) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 58380f: mov byte ptr [esi + 0xab], bl
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0xff); // 583815: mov byte ptr [esi + 0x44], 0xff
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, 0xffffffff); // 583819: mov dword ptr [esi + 0x30], 0xffffffff
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, 0xd); // 583820: mov dword ptr [esi + 0x2c], 0xd
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 583827: mov dword ptr [esi + 4], ecx
        R.m.w8(((R.esi + 0x42) | 0) >>> 0, 0x2); // 58382a: mov byte ptr [esi + 0x42], 2
        R.m.w32(((R.esi + 0x1c) | 0) >>> 0, 0xffffffff); // 58382e: mov dword ptr [esi + 0x1c], 0xffffffff
        R.m.w32(((R.esi + 0x20) | 0) >>> 0, 0xffffffff); // 583835: mov dword ptr [esi + 0x20], 0xffffffff
        R.m.w8(((R.esi + 0x52) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 58383c: mov byte ptr [esi + 0x52], al
        R.m.w8(((R.esi + 0x49) | 0) >>> 0, 0x7); // 58383f: mov byte ptr [esi + 0x49], 7
        R.m.w8(((R.esi + 0x4a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 583843: mov byte ptr [esi + 0x4a], al
        R.m.w8(((R.esi + 0x51) | 0) >>> 0, 0xa); // 583846: mov byte ptr [esi + 0x51], 0xa
        R.m.w8(((R.esi + 0x50) | 0) >>> 0, 0x1); // 58384a: mov byte ptr [esi + 0x50], 1
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 58384e: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 583853: add esp, 4
        R.edi = (((R.esi + 0x3a) | 0)) | 0; // 583856: lea edi, [esi + 0x3a]
        R.ecx = ((R.esi >>> 0)) | 0; // 583859: mov ecx, esi
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 58385b: mov dword ptr [esi + 0xc], eax
        R.push(0x1); // 58385e: push 1
        R.m.w16(((R.edi) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 583860: mov word ptr [edi], bx
        R.m.w8(((R.esi + 0xb1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 583863: mov byte ptr [esi + 0xb1], bl
        R.call(0x51fc00, { n: 1, thisEcx: true, calleeClean: true }); // 583869: call 0x51fc00
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 58386e: test eax, eax
        if (!R.zf) { pc = 0x5839b4; continue; } // 583870: jne 0x5839b4
        pc = 0x583876; continue;
      case 0x583876:
        R.ecx = (R.m.u32(((0xde1f58) | 0) >>> 0)) | 0; // 583876: mov ecx, dword ptr [0xde1f58]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 58387c: cmp ecx, ebx
        if (R.zf) { pc = 0x583886; continue; } // 58387e: je 0x583886
        pc = 0x583880; continue;
      case 0x583880:
        R.push((R.ebx >>> 0)); // 583880: push ebx
        R.call(0x9035a0, { n: 1, thisEcx: true, calleeClean: true }); // 583881: call 0x9035a0
        pc = 0x583886; continue;
      case 0x583886:
        R.ecx = ((R.esi >>> 0)) | 0; // 583886: mov ecx, esi
        R.call(0x584fa0, { n: 0, thisEcx: true, calleeClean: false }); // 583888: call 0x584fa0
        R.ecx = ((R.esi >>> 0)) | 0; // 58388d: mov ecx, esi
        R.call(0x584990, { n: 0, thisEcx: true, calleeClean: false }); // 58388f: call 0x584990
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 583894: test eax, eax
        if (!R.zf) { pc = 0x5838c8; continue; } // 583896: jne 0x5838c8
        pc = 0x583898; continue;
      case 0x583898:
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 583898: lea edx, [esp + 0x14]
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 58389c: lea eax, [esp + 0x114]
        R.push((R.edx >>> 0)); // 5838a3: push edx
        R.push((R.eax >>> 0)); // 5838a4: push eax
        R.push((R.ebx >>> 0)); // 5838a5: push ebx
        R.push((R.ebx >>> 0)); // 5838a6: push ebx
        R.push(0x9c4900); // 5838a7: push 0x9c4900
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5838ac: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5838b1: add esp, 0x14
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 5838b4: lea ecx, [esp + 0x14]
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 5838b8: lea edx, [esp + 0x114]
        R.push(0x74); // 5838bf: push 0x74
        R.push((R.ecx >>> 0)); // 5838c1: push ecx
        R.push((R.edx >>> 0)); // 5838c2: push edx
        pc = 0x58397d; continue; // 5838c3: jmp 0x58397d
      case 0x5838c8:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5838c8: mov eax, dword ptr [esi]
        R.push((R.ebx >>> 0)); // 5838ca: push ebx
        R.ecx = (((R.esi + 0x3c) | 0)) | 0; // 5838cb: lea ecx, [esi + 0x3c]
        R.push((R.edi >>> 0)); // 5838ce: push edi
        R.push((R.ecx >>> 0)); // 5838cf: push ecx
        R.push(0xffffffff); // 5838d0: push -1
        R.ecx = ((R.esi >>> 0)) | 0; // 5838d2: mov ecx, esi
        R.callInd(R.m.u32(((R.eax + 0x3c) | 0) >>> 0)); // 5838d4: call dword ptr [eax + 0x3c]
        R.ecx = ((R.esi >>> 0)) | 0; // 5838d7: mov ecx, esi
        R.m.w32(((R.esi + 0xa3) | 0) >>> 0, (R.eax >>> 0)); // 5838d9: mov dword ptr [esi + 0xa3], eax
        R.call(0x518790, { n: 0, thisEcx: true, calleeClean: false }); // 5838df: call 0x518790
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5838e4: test eax, eax
        if (!R.zf) { pc = 0x583918; continue; } // 5838e6: jne 0x583918
        pc = 0x5838e8; continue;
      case 0x5838e8:
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 5838e8: lea edx, [esp + 0x114]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 5838ef: lea eax, [esp + 0x14]
        R.push((R.edx >>> 0)); // 5838f3: push edx
        R.push((R.eax >>> 0)); // 5838f4: push eax
        R.push((R.ebx >>> 0)); // 5838f5: push ebx
        R.push((R.ebx >>> 0)); // 5838f6: push ebx
        R.push(0x9c4900); // 5838f7: push 0x9c4900
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5838fc: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 583901: add esp, 0x14
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 583904: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 58390b: lea edx, [esp + 0x14]
        R.push(0x82); // 58390f: push 0x82
        R.push((R.ecx >>> 0)); // 583914: push ecx
        R.push((R.edx >>> 0)); // 583915: push edx
        pc = 0x58397d; continue; // 583916: jmp 0x58397d
      case 0x583918:
        R.push(0x5ce); // 583918: push 0x5ce
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 58391d: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 583922: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 583925: mov dword ptr [esp + 0xc], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 583929: cmp eax, ebx
        R.m.w8(((R.esp + 0x21c) | 0) >>> 0, 0x1); // 58392b: mov byte ptr [esp + 0x21c], 1
        if (R.zf) { pc = 0x58393f; continue; } // 583933: je 0x58393f
        pc = 0x583935; continue;
      case 0x583935:
        R.push((R.esi >>> 0)); // 583935: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 583936: mov ecx, eax
        R.call(0x49ee70, { n: 1, thisEcx: true, calleeClean: true }); // 583938: call 0x49ee70
        pc = 0x583941; continue; // 58393d: jmp 0x583941
      case 0x58393f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 58393f: xor eax, eax
        pc = 0x583941; continue;
      case 0x583941:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 583941: cmp eax, ebx
        R.m.w8(((R.esp + 0x21c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 583943: mov byte ptr [esp + 0x21c], bl
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 58394a: mov dword ptr [esi + 8], eax
        if (!R.zf) { pc = 0x5839ad; continue; } // 58394d: jne 0x5839ad
        pc = 0x58394f; continue;
      case 0x58394f:
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 58394f: lea eax, [esp + 0x114]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 583956: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 58395a: push eax
        R.push((R.ecx >>> 0)); // 58395b: push ecx
        R.push((R.ebx >>> 0)); // 58395c: push ebx
        R.push((R.ebx >>> 0)); // 58395d: push ebx
        R.push(0x9c4900); // 58395e: push 0x9c4900
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 583963: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 583968: add esp, 0x14
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 58396b: lea edx, [esp + 0x114]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 583972: lea eax, [esp + 0x14]
        R.push(0x89); // 583976: push 0x89
        R.push((R.edx >>> 0)); // 58397b: push edx
        R.push((R.eax >>> 0)); // 58397c: push eax
        pc = 0x58397d; continue;
      case 0x58397d:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 58397d: call 0x90d130
        R.push((R.eax >>> 0)); // 583982: push eax
        R.push(0x9870e8); // 583983: push 0x9870e8
        R.push(0xae24d0); // 583988: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 58398d: call 0x944c9f
        R.push((R.ebx >>> 0)); // 583992: push ebx
        R.push(0xae24d0); // 583993: push 0xae24d0
        R.push(0x9870e0); // 583998: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 58399d: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5839a2: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5839a5: mov dword ptr [0xb67a34], ebx
        pc = 0x5839b4; continue; // 5839ab: jmp 0x5839b4
      case 0x5839ad:
        R.ecx = ((R.esi >>> 0)) | 0; // 5839ad: mov ecx, esi
        R.call(0x586900, { n: 133, thisEcx: true, calleeClean: false }); // 5839af: call 0x586900
        pc = 0x5839b4; continue;
      case 0x5839b4:
        R.ecx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 5839b4: mov ecx, dword ptr [esp + 0x214]
        R.eax = ((R.esi >>> 0)) | 0; // 5839bb: mov eax, esi
        R.edi = (R.pop()) | 0; // 5839bd: pop edi
        R.esi = (R.pop()) | 0; // 5839be: pop esi
        R.ebx = (R.pop()) | 0; // 5839bf: pop ebx
        /* fs */ // 5839c0: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 5839c7: add esp, 0x214
        return R.ret(2); // 5839cd: ret 8
      default: throw new Error(`f_5837c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
