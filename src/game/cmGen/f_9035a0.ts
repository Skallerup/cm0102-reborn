// 0x9035a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 7875e0=1c, 903b50=0t, 903cc0=0t, 904040=1tc, 904210=2tc, 904580=2tc, 904e30=2tc, 9058e0=0, 905f00=188, 90d130=0, 944c9f=0, 944cff=5t, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9035a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9035a0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x9035a0:
        R.eax = (0) | 0; // 9035a0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 9035a6: push -1
        R.push(0x96521b); // 9035a8: push 0x96521b
        R.push((R.eax >>> 0)); // 9035ad: push eax
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 9035ae: mov eax, dword ptr [esp + 0x10]
        /* fs */ // 9035b2: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x2e4, 32)) | 0; // 9035b9: sub esp, 0x2e4
        R.push((R.ebx >>> 0)); // 9035bf: push ebx
        R.push((R.ebp >>> 0)); // 9035c0: push ebp
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 9035c1: xor ebp, ebp
        R.push((R.esi >>> 0)); // 9035c3: push esi
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 9035c4: cmp eax, ebp
        R.ebx = ((R.ecx >>> 0)) | 0; // 9035c6: mov ebx, ecx
        if (R.zf) { pc = 0x9036b6; continue; } // 9035c8: je 0x9036b6
        pc = 0x9035ce; continue;
      case 0x9035ce:
        R.sub(R.m.u16(((0xae2c90) | 0) >>> 0), 0x64, 16); // 9035ce: cmp word ptr [0xae2c90], 0x64
        if (!R.zf) { pc = 0x9036aa; continue; } // 9035d6: jne 0x9036aa
        pc = 0x9035dc; continue;
      case 0x9035dc:
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 9035dc: mov eax, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((0x9cf5bc) | 0) >>> 0)) | 0; // 9035e1: mov ecx, dword ptr [0x9cf5bc]
        R.esi = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 9035e7: mov esi, dword ptr [eax + ecx*4]
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 9035ea: cmp esi, ebp
        if (R.zf) { pc = 0x903790; continue; } // 9035ec: je 0x903790
        pc = 0x9035f2; continue;
      case 0x9035f2:
        R.edx = (R.m.u32(((0x9cf6f8) | 0) >>> 0)) | 0; // 9035f2: mov edx, dword ptr [0x9cf6f8]
        R.sub(R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0), (R.ebp >>> 0), 32); // 9035f8: cmp dword ptr [eax + edx*4], ebp
        if (R.zf) { pc = 0x9036aa; continue; } // 9035fb: je 0x9036aa
        pc = 0x903601; continue;
      case 0x903601:
        R.push((R.ebp >>> 0)); // 903601: push ebp
        R.push(0x16); // 903602: push 0x16
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 903604: lea ecx, [esp + 0x18]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 903608: call 0x77bbe0
        R.push((R.ebp >>> 0)); // 90360d: push ebp
        R.push((R.ebp >>> 0)); // 90360e: push ebp
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 90360f: lea ecx, [esp + 0x18]
        R.m.w32(((R.esp + 0x300) | 0) >>> 0, (R.ebp >>> 0)); // 903613: mov dword ptr [esp + 0x300], ebp
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 90361a: call 0x785790
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 90361f: xor eax, eax
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 903621: lea ecx, [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x439) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 903625: mov ax, word ptr [ebx + 0x439]
        R.push((R.eax >>> 0)); // 90362c: push eax
        R.push(0x2); // 90362d: push 2
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 90362f: call 0x785790
        R.sub(R.m.u16(((R.esi + 0x3e) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 903634: cmp word ptr [esi + 0x3e], bp
        if (R.cLE) { pc = 0x90369f; continue; } // 903638: jle 0x90369f
        pc = 0x90363a; continue;
      case 0x90363a:
        R.push((R.edi >>> 0)); // 90363a: push edi
        pc = 0x90363b; continue;
      case 0x90363b:
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 90363b: movsx eax, bp
        R.ecx = (((R.eax * 8) | 0)) | 0; // 90363e: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 903645: sub ecx, eax
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 903647: lea edx, [eax + ecx*4]
        R.edi = (((R.eax + R.edx * 2) | 0)) | 0; // 90364a: lea edi, [eax + edx*2]
        R.eax = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 90364d: mov eax, dword ptr [esi + 0xb1]
        R.ecx = (R.m.u32(((R.eax + R.edi) | 0) >>> 0)) | 0; // 903653: mov ecx, dword ptr [eax + edi]
        R.push((R.ecx >>> 0)); // 903656: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 903657: mov ecx, dword ptr [0xb7431c]
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 90365d: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 903662: test eax, eax
        if (R.zf) { pc = 0x903697; continue; } // 903664: je 0x903697
        pc = 0x903666; continue;
      case 0x903666:
        R.edx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 903666: mov edx, dword ptr [esi + 0xb1]
        R.eax = (R.m.u32(((R.edx + R.edi) | 0) >>> 0)) | 0; // 90366c: mov eax, dword ptr [edx + edi]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 90366f: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 903671: push ecx
        R.push(0x1); // 903672: push 1
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 903674: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 903678: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 90367d: mov edx, dword ptr [esi + 0xb1]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 903683: lea ecx, [esp + 0x14]
        R.eax = (R.m.u32(((R.edx + R.edi) | 0) >>> 0)) | 0; // 903687: mov eax, dword ptr [edx + edi]
        R.push((R.eax >>> 0)); // 90368a: push eax
        R.push((R.ecx >>> 0)); // 90368b: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 90368c: mov ecx, dword ptr [0xb7431c]
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 903692: call 0x7861e0
        pc = 0x903697; continue;
      case 0x903697:
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 903697: inc ebp
        R.sub(((R.ebp >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 16); // 903698: cmp bp, word ptr [esi + 0x3e]
        if (R.cL) { pc = 0x90363b; continue; } // 90369c: jl 0x90363b
        pc = 0x90369e; continue;
      case 0x90369e:
        R.edi = (R.pop()) | 0; // 90369e: pop edi
        pc = 0x90369f; continue;
      case 0x90369f:
        R.m.w32(((R.esp + 0x2f8) | 0) >>> 0, 0xffffffff); // 90369f: mov dword ptr [esp + 0x2f8], 0xffffffff
        pc = 0x9036aa; continue;
      case 0x9036aa:
        R.ecx = ((R.ebx >>> 0)) | 0; // 9036aa: mov ecx, ebx
        R.call(0x9058e0, { n: 0, thisEcx: false, calleeClean: false }); // 9036ac: call 0x9058e0
        pc = 0x903790; continue; // 9036b1: jmp 0x903790
      case 0x9036b6:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9036b6: mov ax, word ptr [0xae2c92]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.ebx + 0x439) | 0) >>> 0), 16); // 9036bc: cmp ax, word ptr [ebx + 0x439]
        if (R.zf) { pc = 0x903790; continue; } // 9036c3: je 0x903790
        pc = 0x9036c9; continue;
      case 0x9036c9:
        R.ecx = ((R.ebx >>> 0)) | 0; // 9036c9: mov ecx, ebx
        R.m.w16(((R.ebx + 0x439) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 9036cb: mov word ptr [ebx + 0x439], ax
        R.call(0x903b50, { n: 0, thisEcx: true, calleeClean: false }); // 9036d2: call 0x903b50
        R.ecx = ((R.ebx >>> 0)) | 0; // 9036d7: mov ecx, ebx
        R.call(0x903cc0, { n: 0, thisEcx: true, calleeClean: false }); // 9036d9: call 0x903cc0
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 9036de: lea edx, [esp + 0xc]
        R.ecx = ((R.ebx >>> 0)) | 0; // 9036e2: mov ecx, ebx
        R.push((R.edx >>> 0)); // 9036e4: push edx
        R.call(0x904040, { n: 1, thisEcx: true, calleeClean: true }); // 9036e5: call 0x904040
        R.esi = ((R.eax >>> 0)) | 0; // 9036ea: mov esi, eax
        R.sub(((R.esi >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 9036ec: cmp si, bp
        if (!R.zf) { pc = 0x903755; continue; } // 9036ef: jne 0x903755
        pc = 0x9036f1; continue;
      case 0x9036f1:
        R.eax = (((R.esp + 0xf0) | 0)) | 0; // 9036f1: lea eax, [esp + 0xf0]
        R.ecx = (((R.esp + 0x1f0) | 0)) | 0; // 9036f8: lea ecx, [esp + 0x1f0]
        R.push((R.eax >>> 0)); // 9036ff: push eax
        R.push((R.ecx >>> 0)); // 903700: push ecx
        R.push((R.ebp >>> 0)); // 903701: push ebp
        R.push((R.ebp >>> 0)); // 903702: push ebp
        R.push(0xaa1a1c); // 903703: push 0xaa1a1c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 903708: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 90370d: add esp, 0x14
        R.edx = (((R.esp + 0xf0) | 0)) | 0; // 903710: lea edx, [esp + 0xf0]
        R.eax = (((R.esp + 0x1f0) | 0)) | 0; // 903717: lea eax, [esp + 0x1f0]
        R.push(0x2b7); // 90371e: push 0x2b7
        R.push((R.edx >>> 0)); // 903723: push edx
        R.push((R.eax >>> 0)); // 903724: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 903725: call 0x90d130
        R.push((R.eax >>> 0)); // 90372a: push eax
        R.push(0x9870e8); // 90372b: push 0x9870e8
        R.push(0xae24d0); // 903730: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 903735: call 0x944c9f
        R.push((R.ebp >>> 0)); // 90373a: push ebp
        R.push(0xae24d0); // 90373b: push 0xae24d0
        R.push(0x9870e0); // 903740: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 903745: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 90374a: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 90374d: mov dword ptr [0xb67a34], ebp
        pc = 0x903789; continue; // 903753: jmp 0x903789
      case 0x903755:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 903755: mov ecx, dword ptr [esp + 0xc]
        R.push((R.esi >>> 0)); // 903759: push esi
        R.push((R.ecx >>> 0)); // 90375a: push ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 90375b: mov ecx, ebx
        R.call(0x904210, { n: 2, thisEcx: true, calleeClean: true }); // 90375d: call 0x904210
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 903762: mov edx, dword ptr [esp + 0xc]
        R.push((R.esi >>> 0)); // 903766: push esi
        R.push((R.edx >>> 0)); // 903767: push edx
        R.ecx = ((R.ebx >>> 0)) | 0; // 903768: mov ecx, ebx
        R.call(0x904580, { n: 2, thisEcx: true, calleeClean: true }); // 90376a: call 0x904580
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 90376f: mov eax, dword ptr [esp + 0xc]
        R.push((R.esi >>> 0)); // 903773: push esi
        R.push((R.eax >>> 0)); // 903774: push eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 903775: mov ecx, ebx
        R.call(0x904e30, { n: 2, thisEcx: true, calleeClean: true }); // 903777: call 0x904e30
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 90377c: mov ecx, dword ptr [esp + 0xc]
        R.push((R.ecx >>> 0)); // 903780: push ecx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 903781: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 903786: add esp, 4
        pc = 0x903789; continue;
      case 0x903789:
        R.ecx = ((R.ebx >>> 0)) | 0; // 903789: mov ecx, ebx
        R.call(0x905f00, { n: 188, thisEcx: false, calleeClean: false }); // 90378b: call 0x905f00
        pc = 0x903790; continue;
      case 0x903790:
        R.ecx = (R.m.u32(((R.esp + 0x2f0) | 0) >>> 0)) | 0; // 903790: mov ecx, dword ptr [esp + 0x2f0]
        R.esi = (R.pop()) | 0; // 903797: pop esi
        R.ebp = (R.pop()) | 0; // 903798: pop ebp
        R.ebx = (R.pop()) | 0; // 903799: pop ebx
        /* fs */ // 90379a: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x2f0, 32)) | 0; // 9037a1: add esp, 0x2f0
        return R.ret(1); // 9037a7: ret 4
      default: throw new Error(`f_9035a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
