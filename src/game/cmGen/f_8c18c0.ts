// 0x8c18c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 547af0=3, 547d60=2, 547e70=3, 68d020=0t, 68d040=13t, 68d080=0t, 68d1b0=0t, 696940=2tc, 697430=2tc, 6a0990=3c, 7875e0=1c, 86d800=1tc, 8c1af0=5tc, 8df9b0=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8c18c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8c18c0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8c18c0:
        R.push(0xffffffff); // 8c18c0: push -1
        R.push(0x963bb0); // 8c18c2: push 0x963bb0
        R.eax = (0) | 0; // 8c18c7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 8c18cd: push eax
        /* fs */ // 8c18ce: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x28, 32)) | 0; // 8c18d5: sub esp, 0x28
        R.push((R.ebx >>> 0)); // 8c18d8: push ebx
        R.ebx = ((R.ecx >>> 0)) | 0; // 8c18d9: mov ebx, ecx
        R.push((R.ebp >>> 0)); // 8c18db: push ebp
        R.push((R.esi >>> 0)); // 8c18dc: push esi
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8c18dd: lea ecx, [esp + 0x14]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ebx >>> 0)); // 8c18e1: mov dword ptr [esp + 0xc], ebx
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 8c18e5: call 0x68d020
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8c18ea: lea ecx, [esp + 0x24]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, 0x0); // 8c18ee: mov dword ptr [esp + 0x3c], 0
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 8c18f6: call 0x68d020
        R.esi = (((R.ebx + 0x92c) | 0)) | 0; // 8c18fb: lea esi, [ebx + 0x92c]
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, 0x1); // 8c1901: mov byte ptr [esp + 0x3c], 1
        R.eax = ((R.esi >>> 0)) | 0; // 8c1906: mov eax, esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 8c1908: mov dword ptr [esp + 0x10], esi
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c190c: mov ecx, dword ptr [eax]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 8c190e: mov dword ptr [esp + 0x14], ecx
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c1912: mov edx, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 8c1915: mov dword ptr [esp + 0x18], edx
        R.ecx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 8c1919: mov ecx, dword ptr [eax + 8]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 8c191c: mov dword ptr [esp + 0x1c], ecx
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8c1920: lea ecx, [esp + 0x14]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8c1924: mov dx, word ptr [eax + 0xc]
        R.eax = (R.m.u32(((R.esp + 0x16) | 0) >>> 0)) | 0; // 8c1928: mov eax, dword ptr [esp + 0x16]
        R.m.w16(((R.esp + 0x20) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 8c192c: mov word ptr [esp + 0x20], dx
        R.m.w32(((R.esp + 0x1e) | 0) >>> 0, (R.eax >>> 0)); // 8c1931: mov dword ptr [esp + 0x1e], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c1935: call 0x68d1b0
        R.ebp = ((R.eax >>> 0)) | 0; // 8c193a: mov ebp, eax
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 8c193c: test ebp, ebp
        if (R.zf) { pc = 0x8c1a8b; continue; } // 8c193e: je 0x8c1a8b
        pc = 0x8c1944; continue;
      case 0x8c1944:
        R.push((R.edi >>> 0)); // 8c1944: push edi
        pc = 0x8c1945; continue;
      case 0x8c1945:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8c1945: mov eax, dword ptr [ebp]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c1948: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c194b: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c194e: mov ecx, dword ptr [0xae1050]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c1954: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c1957: mov eax, dword ptr [0xae23bc]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 8c195c: lea esi, [eax + edx*2]
        R.push((R.esi >>> 0)); // 8c195f: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c1960: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c1965: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c1967: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8c1a73; continue; } // 8c196c: je 0x8c1a73
        pc = 0x8c1972; continue;
      case 0x8c1972:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c1972: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c1975: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c197b: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c197d: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8c1980: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c1983: add ecx, eax
        R.edi = (((R.edx + R.ecx * 4) | 0)) | 0; // 8c1985: lea edi, [edx + ecx*4]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8c1988: test edi, edi
        if (R.zf) { pc = 0x8c1a73; continue; } // 8c198a: je 0x8c1a73
        pc = 0x8c1990; continue;
      case 0x8c1990:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8c1990: mov ecx, dword ptr [0xb7431c]
        R.push((R.edi >>> 0)); // 8c1996: push edi
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 8c1997: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c199c: test eax, eax
        if (R.zf) { pc = 0x8c1a06; continue; } // 8c199e: je 0x8c1a06
        pc = 0x8c19a0; continue;
      case 0x8c19a0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c19a0: mov al, byte ptr [ebp + 4]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8c19a3: test al, al
        if (!R.zf) { pc = 0x8c1a4b; continue; } // 8c19a5: jne 0x8c1a4b
        pc = 0x8c19ab; continue;
      case 0x8c19ab:
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 8c19ab: mov ecx, dword ptr [0xb67a44]
        R.push((R.edi >>> 0)); // 8c19b1: push edi
        R.push((R.esi >>> 0)); // 8c19b2: push esi
        R.call(0x696940, { n: 2, thisEcx: true, calleeClean: true }); // 8c19b3: call 0x696940
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 8c19b8: test ax, ax
        if (R.zf) { pc = 0x8c19d0; continue; } // 8c19bb: je 0x8c19d0
        pc = 0x8c19bd; continue;
      case 0x8c19bd:
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 8c19bd: mov ecx, dword ptr [0xb67a44]
        R.push((R.eax >>> 0)); // 8c19c3: push eax
        R.push((R.edi >>> 0)); // 8c19c4: push edi
        R.push((R.esi >>> 0)); // 8c19c5: push esi
        R.call(0x6a0990, { n: 3, thisEcx: false, calleeClean: true }); // 8c19c6: call 0x6a0990
        pc = 0x8c1a73; continue; // 8c19cb: jmp 0x8c1a73
      case 0x8c19d0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c19d0: mov al, byte ptr [ebp + 4]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8c19d3: test al, al
        if (!R.zf) { pc = 0x8c19f9; continue; } // 8c19d5: jne 0x8c19f9
        pc = 0x8c19d7; continue;
      case 0x8c19d7:
        R.push(0x0); // 8c19d7: push 0
        R.push((R.edi >>> 0)); // 8c19d9: push edi
        R.push((R.esi >>> 0)); // 8c19da: push esi
        R.call(0x547e70, { n: 3, thisEcx: false, calleeClean: false }); // 8c19db: call 0x547e70
        R.eax = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 8c19e0: mov eax, dword ptr [edi + 0xcf]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8c19e6: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c19e9: test eax, eax
        if (R.zf) { pc = 0x8c19f9; continue; } // 8c19eb: je 0x8c19f9
        pc = 0x8c19ed; continue;
      case 0x8c19ed:
        R.push(0x1); // 8c19ed: push 1
        R.push((R.eax >>> 0)); // 8c19ef: push eax
        R.push((R.esi >>> 0)); // 8c19f0: push esi
        R.call(0x547af0, { n: 3, thisEcx: false, calleeClean: false }); // 8c19f1: call 0x547af0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8c19f6: add esp, 0xc
        pc = 0x8c19f9; continue;
      case 0x8c19f9:
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 8c19f9: mov ecx, dword ptr [0xb67a44]
        R.push((R.edi >>> 0)); // 8c19ff: push edi
        R.push((R.esi >>> 0)); // 8c1a00: push esi
        R.call(0x697430, { n: 2, thisEcx: true, calleeClean: true }); // 8c1a01: call 0x697430
        pc = 0x8c1a06; continue;
      case 0x8c1a06:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c1a06: mov al, byte ptr [ebp + 4]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8c1a09: test al, al
        if (!R.zf) { pc = 0x8c1a4b; continue; } // 8c1a0b: jne 0x8c1a4b
        pc = 0x8c1a0d; continue;
      case 0x8c1a0d:
        R.eax = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 8c1a0d: movsx eax, byte ptr [esi + 0x5b]
        R.push((R.eax >>> 0)); // 8c1a11: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 8c1a12: call 0x90cfc0
        R.push(0x14); // 8c1a17: push 0x14
        R.ebx = ((R.eax >>> 0)) | 0; // 8c1a19: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 8c1a1b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8c1a20: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 8c1a23: cmp ebx, eax
        if (R.cL) { pc = 0x8c1a35; continue; } // 8c1a25: jl 0x8c1a35
        pc = 0x8c1a27; continue;
      case 0x8c1a27:
        R.push((R.edi >>> 0)); // 8c1a27: push edi
        R.push((R.esi >>> 0)); // 8c1a28: push esi
        R.call(0x547d60, { n: 2, thisEcx: false, calleeClean: false }); // 8c1a29: call 0x547d60
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8c1a2e: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c1a31: test eax, eax
        if (R.zf) { pc = 0x8c1a47; continue; } // 8c1a33: je 0x8c1a47
        pc = 0x8c1a35; continue;
      case 0x8c1a35:
        R.ecx = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 8c1a35: mov ecx, dword ptr [edi + 0xcf]
        R.push(0x1); // 8c1a3b: push 1
        R.push((R.ecx >>> 0)); // 8c1a3d: push ecx
        R.push((R.esi >>> 0)); // 8c1a3e: push esi
        R.call(0x547af0, { n: 3, thisEcx: false, calleeClean: false }); // 8c1a3f: call 0x547af0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8c1a44: add esp, 0xc
        pc = 0x8c1a47; continue;
      case 0x8c1a47:
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8c1a47: mov ebx, dword ptr [esp + 0x10]
        pc = 0x8c1a4b; continue;
      case 0x8c1a4b:
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 8c1a4b: mov ecx, dword ptr [0xdd7f00]
        R.push((R.esi >>> 0)); // 8c1a51: push esi
        R.call(0x86d800, { n: 1, thisEcx: true, calleeClean: true }); // 8c1a52: call 0x86d800
        R.push((R.esi >>> 0)); // 8c1a57: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 8c1a58: mov ecx, ebx
        R.call(0x8df9b0, { n: 1, thisEcx: true, calleeClean: true }); // 8c1a5a: call 0x8df9b0
        R.eax = (((R.m.u8(((R.ebp + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 8c1a5f: movsx eax, byte ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp + 0x5) | 0) >>> 0)) | 0; // 8c1a63: mov edx, dword ptr [ebp + 5]
        R.push(0x0); // 8c1a66: push 0
        R.push((R.edx >>> 0)); // 8c1a68: push edx
        R.push((R.eax >>> 0)); // 8c1a69: push eax
        R.push((R.edi >>> 0)); // 8c1a6a: push edi
        R.push((R.esi >>> 0)); // 8c1a6b: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 8c1a6c: mov ecx, ebx
        R.call(0x8c1af0, { n: 5, thisEcx: true, calleeClean: true }); // 8c1a6e: call 0x8c1af0
        pc = 0x8c1a73; continue;
      case 0x8c1a73:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8c1a73: lea ecx, [esp + 0x18]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c1a77: call 0x68d1b0
        R.ebp = ((R.eax >>> 0)) | 0; // 8c1a7c: mov ebp, eax
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 8c1a7e: test ebp, ebp
        if (!R.zf) { pc = 0x8c1945; continue; } // 8c1a80: jne 0x8c1945
        pc = 0x8c1a86; continue;
      case 0x8c1a86:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c1a86: mov esi, dword ptr [esp + 0x14]
        R.edi = (R.pop()) | 0; // 8c1a8a: pop edi
        pc = 0x8c1a8b; continue;
      case 0x8c1a8b:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8c1a8b: mov ecx, dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 8c1a8f: mov edx, dword ptr [esp + 0x28]
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 8c1a93: mov eax, dword ptr [esp + 0x2c]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 8c1a97: mov dword ptr [esp + 0x14], ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x30) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8c1a9b: mov cx, word ptr [esp + 0x30]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 8c1aa0: mov dword ptr [esp + 0x18], edx
        R.m.w16(((R.esp + 0x20) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 8c1aa4: mov word ptr [esp + 0x20], cx
        R.ecx = ((R.esi >>> 0)) | 0; // 8c1aa9: mov ecx, esi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 8c1aab: mov dword ptr [esp + 0x1c], eax
        R.call(0x68d080, { n: 0, thisEcx: true, calleeClean: false }); // 8c1aaf: call 0x68d080
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8c1ab4: lea ecx, [esp + 0x24]
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, 0x0); // 8c1ab8: mov byte ptr [esp + 0x3c], 0
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 8c1abd: call 0x68d040
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8c1ac2: lea ecx, [esp + 0x14]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, 0xffffffff); // 8c1ac6: mov dword ptr [esp + 0x3c], 0xffffffff
        R.call(0x68d040, { n: 13, thisEcx: true, calleeClean: false }); // 8c1ace: call 0x68d040
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 8c1ad3: mov ecx, dword ptr [esp + 0x34]
        R.esi = (R.pop()) | 0; // 8c1ad7: pop esi
        R.ebp = (R.pop()) | 0; // 8c1ad8: pop ebp
        R.ebx = (R.pop()) | 0; // 8c1ad9: pop ebx
        /* fs */ // 8c1ada: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x34, 32)) | 0; // 8c1ae1: add esp, 0x34
        return R.ret(0); // 8c1ae4: ret 
      default: throw new Error(`f_8c18c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
