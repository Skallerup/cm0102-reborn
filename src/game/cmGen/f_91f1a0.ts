// 0x91f1a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 684230=0t, 68b100=22tc, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1, 9452ca=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_91f1a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x91f1a0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x91f1a0:
        R.push(0xffffffff); // 91f1a0: push -1
        R.push(0x965b1e); // 91f1a2: push 0x965b1e
        R.eax = (0) | 0; // 91f1a7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 91f1ad: push eax
        /* fs */ // 91f1ae: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x410, 32)) | 0; // 91f1b5: sub esp, 0x410
        R.push((R.ebx >>> 0)); // 91f1bb: push ebx
        R.push((R.ebp >>> 0)); // 91f1bc: push ebp
        R.push((R.esi >>> 0)); // 91f1bd: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 91f1be: mov esi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 91f1c0: xor ebx, ebx
        R.push((R.edi >>> 0)); // 91f1c2: push edi
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xee) | 0) >>> 0)) & 0xff) << 0)) | 0; // 91f1c3: mov al, byte ptr [esi + 0xee]
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x1); // 91f1c9: mov byte ptr [esp + 0x10], 1
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 91f1ce: cmp al, 1
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0x0); // 91f1d0: mov byte ptr [esp + 0x11], 0
        R.ebx = ((R.ebx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 91f1d5: setne bl
        R.ebx = (R.add((R.ebx >>> 0), 0x4, 32)) | 0; // 91f1d8: add ebx, 4
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x0); // 91f1db: mov byte ptr [esp + 0x12], 0
        R.edi = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 91f1e0: movsx edi, bx
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 91f1e3: mov byte ptr [esp + 0x13], 0
        R.eax = (((R.edi * 4) | 0)) | 0; // 91f1e8: lea eax, [edi*4]
        R.push((R.eax >>> 0)); // 91f1ef: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 91f1f0: call 0x944e46
        R.ebp = ((R.eax >>> 0)) | 0; // 91f1f5: mov ebp, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 91f1f7: add esp, 4
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 91f1fa: test ebp, ebp
        if (!R.zf) { pc = 0x91f261; continue; } // 91f1fc: jne 0x91f261
        pc = 0x91f1fe; continue;
      case 0x91f1fe:
        R.ecx = (((R.esp + 0x220) | 0)) | 0; // 91f1fe: lea ecx, [esp + 0x220]
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 91f205: lea edx, [esp + 0x20]
        R.push((R.ecx >>> 0)); // 91f209: push ecx
        R.push((R.edx >>> 0)); // 91f20a: push edx
        R.push((R.eax >>> 0)); // 91f20b: push eax
        R.push((R.eax >>> 0)); // 91f20c: push eax
        R.push(0xad4afc); // 91f20d: push 0xad4afc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 91f212: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 91f217: add esp, 0x14
        R.eax = (((R.esp + 0x220) | 0)) | 0; // 91f21a: lea eax, [esp + 0x220]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 91f221: lea ecx, [esp + 0x20]
        R.push(0x355); // 91f225: push 0x355
        R.push((R.eax >>> 0)); // 91f22a: push eax
        R.push((R.ecx >>> 0)); // 91f22b: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 91f22c: call 0x90d130
        R.push((R.eax >>> 0)); // 91f231: push eax
        R.push(0x9870e8); // 91f232: push 0x9870e8
        R.push(0xae24d0); // 91f237: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 91f23c: call 0x944c9f
        R.push((R.ebp >>> 0)); // 91f241: push ebp
        R.push(0xae24d0); // 91f242: push 0xae24d0
        R.push(0x9870e0); // 91f247: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 91f24c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 91f251: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 91f254: mov dword ptr [0xb67a34], ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 91f25a: xor eax, eax
        pc = 0x91f3af; continue; // 91f25c: jmp 0x91f3af
      case 0x91f261:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 91f261: xor eax, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 91f263: test edi, edi
        if (R.cLE) { pc = 0x91f27e; continue; } // 91f265: jle 0x91f27e
        pc = 0x91f267; continue;
      case 0x91f267:
        R.ecx = ((R.ebp >>> 0)) | 0; // 91f267: mov ecx, ebp
        pc = 0x91f269; continue;
      case 0x91f269:
        R.edx = (R.m.u32(((R.esi + 0xef) | 0) >>> 0)) | 0; // 91f269: mov edx, dword ptr [esi + 0xef]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 91f26f: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 91f270: add ecx, 4
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 91f273: cmp eax, edi
        R.edx = (R.m.u32(((R.edx + R.eax * 8 + -0x4) | 0) >>> 0)) | 0; // 91f275: mov edx, dword ptr [edx + eax*8 - 4]
        R.m.w32(((R.ecx + -0x4) | 0) >>> 0, (R.edx >>> 0)); // 91f279: mov dword ptr [ecx - 4], edx
        if (R.cL) { pc = 0x91f269; continue; } // 91f27c: jl 0x91f269
        pc = 0x91f27e; continue;
      case 0x91f27e:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 91f27e: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 91f280: lea ecx, [esp + 0x14]
        R.push(0x0); // 91f284: push 0
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 91f286: lea edx, [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 91f28a: push ecx
        R.push((R.edx >>> 0)); // 91f28b: push edx
        R.push(0x0); // 91f28c: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 91f28e: mov ecx, esi
        R.callInd(R.m.u32(((R.eax + 0x3c) | 0) >>> 0)); // 91f290: call dword ptr [eax + 0x3c]
        R.push(0xee); // 91f293: push 0xee
        R.edi = ((R.eax >>> 0)) | 0; // 91f298: mov edi, eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 91f29a: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 91f29f: add esp, 4
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 91f2a2: mov dword ptr [esp + 0x1c], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 91f2a6: test eax, eax
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, 0x0); // 91f2a8: mov dword ptr [esp + 0x428], 0
        if (R.zf) { pc = 0x91f310; continue; } // 91f2b3: je 0x91f310
        pc = 0x91f2b5; continue;
      case 0x91f2b5:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0xd9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 91f2b5: mov cx, word ptr [esi + 0xd9]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x51) | 0) >>> 0)) & 0xff) << 0)) | 0; // 91f2bc: mov dl, byte ptr [esi + 0x51]
        R.push(0x2); // 91f2bf: push 2
        R.push(0x0); // 91f2c1: push 0
        R.push(0xffffffff); // 91f2c3: push -1
        R.push((R.ecx >>> 0)); // 91f2c5: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 91f2c6: mov ecx, dword ptr [esp + 0x24]
        R.push(0x0); // 91f2ca: push 0
        R.push(0x4); // 91f2cc: push 4
        R.push((R.edx >>> 0)); // 91f2ce: push edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 91f2cf: mov dx, word ptr [esi + 0x40]
        R.push((R.ecx >>> 0)); // 91f2d3: push ecx
        R.push(0x0); // 91f2d4: push 0
        R.push((R.edx >>> 0)); // 91f2d6: push edx
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 91f2d7: lea ecx, [esp + 0x38]
        R.edx = (((R.esi + 0xc5) | 0)) | 0; // 91f2db: lea edx, [esi + 0xc5]
        R.push((R.ecx >>> 0)); // 91f2e1: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 91f2e2: mov cl, byte ptr [esi + 0xc4]
        R.push((R.edx >>> 0)); // 91f2e8: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 91f2e9: mov dl, byte ptr [esi + 0xc3]
        R.push((R.ecx >>> 0)); // 91f2ef: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 91f2f0: mov cl, byte ptr [esi + 0xc2]
        R.push((R.edx >>> 0)); // 91f2f6: push edx
        R.edx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 91f2f7: mov edx, dword ptr [esp + 0x50]
        R.push((R.ecx >>> 0)); // 91f2fb: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 91f2fc: mov ecx, dword ptr [esi + 4]
        R.push((R.edx >>> 0)); // 91f2ff: push edx
        R.push((R.edi >>> 0)); // 91f300: push edi
        R.push((R.ecx >>> 0)); // 91f301: push ecx
        R.push(0x1); // 91f302: push 1
        R.push((R.ebp >>> 0)); // 91f304: push ebp
        R.push((R.ebx >>> 0)); // 91f305: push ebx
        R.push((R.esi >>> 0)); // 91f306: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 91f307: mov ecx, eax
        R.call(0x68b100, { n: 22, thisEcx: true, calleeClean: true }); // 91f309: call 0x68b100
        pc = 0x91f312; continue; // 91f30e: jmp 0x91f312
      case 0x91f310:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 91f310: xor eax, eax
        pc = 0x91f312; continue;
      case 0x91f312:
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 91f312: mov edx, dword ptr [esi + 0xc]
        R.push((R.ebp >>> 0)); // 91f315: push ebp
        R.m.w32(((R.esp + 0x42c) | 0) >>> 0, 0xffffffff); // 91f316: mov dword ptr [esp + 0x42c], 0xffffffff
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 91f321: mov dword ptr [edx], eax
        R.call(0x9452ca, { n: 0, thisEcx: true, calleeClean: false }); // 91f323: call 0x9452ca
        R.push((R.edi >>> 0)); // 91f328: push edi
        R.call(0x9452ca, { n: 2, thisEcx: true, calleeClean: false }); // 91f329: call 0x9452ca
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 91f32e: mov eax, dword ptr [esi + 0xc]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 91f331: xor edi, edi
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 91f333: add esp, 8
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.edi >>> 0), 32); // 91f336: cmp dword ptr [eax], edi
        if (!R.zf) { pc = 0x91f3a0; continue; } // 91f338: jne 0x91f3a0
        pc = 0x91f33a; continue;
      case 0x91f33a:
        R.eax = (((R.esp + 0x120) | 0)) | 0; // 91f33a: lea eax, [esp + 0x120]
        R.ecx = (((R.esp + 0x320) | 0)) | 0; // 91f341: lea ecx, [esp + 0x320]
        R.push((R.eax >>> 0)); // 91f348: push eax
        R.push((R.ecx >>> 0)); // 91f349: push ecx
        R.push((R.edi >>> 0)); // 91f34a: push edi
        R.push((R.edi >>> 0)); // 91f34b: push edi
        R.push(0xad4afc); // 91f34c: push 0xad4afc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 91f351: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 91f356: add esp, 0x14
        R.edx = (((R.esp + 0x120) | 0)) | 0; // 91f359: lea edx, [esp + 0x120]
        R.eax = (((R.esp + 0x320) | 0)) | 0; // 91f360: lea eax, [esp + 0x320]
        R.push(0x36b); // 91f367: push 0x36b
        R.push((R.edx >>> 0)); // 91f36c: push edx
        R.push((R.eax >>> 0)); // 91f36d: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 91f36e: call 0x90d130
        R.push((R.eax >>> 0)); // 91f373: push eax
        R.push(0x9870e8); // 91f374: push 0x9870e8
        R.push(0xae24d0); // 91f379: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 91f37e: call 0x944c9f
        R.push((R.edi >>> 0)); // 91f383: push edi
        R.push(0xae24d0); // 91f384: push 0xae24d0
        R.push(0x9870e0); // 91f389: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 91f38e: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 91f393: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 91f396: mov dword ptr [0xb67a34], edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 91f39c: xor eax, eax
        pc = 0x91f3af; continue; // 91f39e: jmp 0x91f3af
      case 0x91f3a0:
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, (R.edi >>> 0)); // 91f3a0: mov dword ptr [esi + 0x30], edi
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 91f3a3: mov ecx, dword ptr [eax]
        R.call(0x684230, { n: 0, thisEcx: true, calleeClean: false }); // 91f3a5: call 0x684230
        R.eax = (0x1) | 0; // 91f3aa: mov eax, 1
        pc = 0x91f3af; continue;
      case 0x91f3af:
        R.ecx = (R.m.u32(((R.esp + 0x420) | 0) >>> 0)) | 0; // 91f3af: mov ecx, dword ptr [esp + 0x420]
        R.edi = (R.pop()) | 0; // 91f3b6: pop edi
        R.esi = (R.pop()) | 0; // 91f3b7: pop esi
        R.ebp = (R.pop()) | 0; // 91f3b8: pop ebp
        R.ebx = (R.pop()) | 0; // 91f3b9: pop ebx
        /* fs */ // 91f3ba: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x41c, 32)) | 0; // 91f3c1: add esp, 0x41c
        return R.ret(0); // 91f3c7: ret 
      default: throw new Error(`f_91f1a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
