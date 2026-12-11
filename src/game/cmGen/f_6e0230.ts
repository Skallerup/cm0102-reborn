// 0x6e0230 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5a8f60=0, 5b2ae0=2tc, 5b5270=1tc, 5b57c0=1tc, 5cc7d0=0, 5e8290=9, 5fbd00=1c, 5fbe20=3tc, 5fd210=1c, 5fea50=2c, 6ddab0=0t, 6df460=0t, 6e2f20=15, 896570=2tc, 896660=2tc, 8967d0=3tc, 90d130=0, 944c9f=0, 944cff=5t, 9452ca=1t, 945501=2, 945ff0=0f
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6e0230(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6e0230;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6e0230:
        R.push((R.ebp >>> 0)); // 6e0230: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 6e0231: mov ebp, esp
        R.esp = (R.logic((R.esp >>> 0) & 0xfffffff8, 32)) | 0; // 6e0233: and esp, 0xfffffff8
        R.esp = (R.sub((R.esp >>> 0), 0x26c, 32)) | 0; // 6e0236: sub esp, 0x26c
        R.push((R.ebx >>> 0)); // 6e023c: push ebx
        R.push((R.esi >>> 0)); // 6e023d: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6e023e: mov esi, ecx
        R.push((R.edi >>> 0)); // 6e0240: push edi
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.esi >>> 0)); // 6e0241: mov dword ptr [esp + 0x2c], esi
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, 0xffffffff); // 6e0245: mov dword ptr [esp + 0x48], 0xffffffff
        R.m.w32(((R.esp + 0x68) | 0) >>> 0, 0x0); // 6e024d: mov dword ptr [esp + 0x68], 0
        R.m.w32(((R.esp + 0x6c) | 0) >>> 0, 0x0); // 6e0255: mov dword ptr [esp + 0x6c], 0
        R.call(0x6df460, { n: 0, thisEcx: true, calleeClean: false }); // 6e025d: call 0x6df460
        R.ecx = (R.m.u32(((R.esi + 0x2f) | 0) >>> 0)) | 0; // 6e0262: mov ecx, dword ptr [esi + 0x2f]
        R.m.w8(((R.esp + 0x1f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6e0265: mov byte ptr [esp + 0x1f], al
        R.eax = (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6e0269: movsx eax, word ptr [ecx + 0x80]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 6e0270: shl eax, 3
        R.sub((R.eax >>> 0), 0x7d0, 32); // 6e0273: cmp eax, 0x7d0
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.eax >>> 0)); // 6e0278: mov dword ptr [esp + 0x60], eax
        if (!R.cLE) { pc = 0x6e0286; continue; } // 6e027c: jg 0x6e0286
        pc = 0x6e027e; continue;
      case 0x6e027e:
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, 0x7d0); // 6e027e: mov dword ptr [esp + 0x60], 0x7d0
        pc = 0x6e0286; continue;
      case 0x6e0286:
        R.eax = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 6e0286: mov eax, dword ptr [esi + 0x12]
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0x0, 8); // 6e0289: cmp byte ptr [eax], 0
        if (R.zf) { pc = 0x6e02b6; continue; } // 6e028c: je 0x6e02b6
        pc = 0x6e028e; continue;
      case 0x6e028e:
        R.eax = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6e028e: mov eax, dword ptr [0xde1d08]
        R.ecx = (R.m.u32(((R.eax + 0x5fd) | 0) >>> 0)) | 0; // 6e0293: mov ecx, dword ptr [eax + 0x5fd]
        R.esi = (R.m.u32(((R.eax + 0x5f5) | 0) >>> 0)) | 0; // 6e0299: mov esi, dword ptr [eax + 0x5f5]
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 6e029f: add ecx, esi
        R.push((R.ecx >>> 0)); // 6e02a1: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e02a2: call 0x90cfc0
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6e02a7: movsx edx, ax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e02aa: add esp, 4
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 6e02ad: mov dword ptr [esp + 0x48], edx
        pc = 0x6e0bcf; continue; // 6e02b1: jmp 0x6e0bcf
      case 0x6e02b6:
        R.sub(R.m.u8(((R.ebp + 0x14) | 0) >>> 0), 0x2, 8); // 6e02b6: cmp byte ptr [ebp + 0x14], 2
        if (!R.zf) { pc = 0x6e0bee; continue; } // 6e02ba: jne 0x6e0bee
        pc = 0x6e02c0; continue;
      case 0x6e02c0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e02c0: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e02c3: test al, al
        if (!R.zf) { pc = 0x6e034c; continue; } // 6e02c5: jne 0x6e034c
        pc = 0x6e02cb; continue;
      case 0x6e02cb:
        R.ecx = (R.m.u32(((R.ecx + 0xcf) | 0) >>> 0)) | 0; // 6e02cb: mov ecx, dword ptr [ecx + 0xcf]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6e02d1: test ecx, ecx
        if (R.zf) { pc = 0x6e034c; continue; } // 6e02d3: je 0x6e034c
        pc = 0x6e02d5; continue;
      case 0x6e02d5:
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6e02d5: mov edx, dword ptr [0xae2364]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6e02db: mov eax, dword ptr [ecx]
        R.edi = (((R.edx + -0x10) | 0)) | 0; // 6e02dd: lea edi, [edx - 0x10]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6e02e0: cmp eax, edi
        if (R.cL) { pc = 0x6e034c; continue; } // 6e02e2: jl 0x6e034c
        pc = 0x6e02e4; continue;
      case 0x6e02e4:
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 6e02e4: cmp eax, edx
        if (!R.cL) { pc = 0x6e034c; continue; } // 6e02e6: jge 0x6e034c
        pc = 0x6e02e8; continue;
      case 0x6e02e8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x5f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e02e8: mov al, byte ptr [ecx + 0x5f]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e02eb: test al, al
        if (R.zf) { pc = 0x6e034c; continue; } // 6e02ed: je 0x6e034c
        pc = 0x6e02ef; continue;
      case 0x6e02ef:
        R.push((R.ecx >>> 0)); // 6e02ef: push ecx
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6e02f0: mov ecx, dword ptr [0xb63c98]
        R.call(0x5fd210, { n: 1, thisEcx: false, calleeClean: true }); // 6e02f6: call 0x5fd210
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e02fb: test eax, eax
        if (R.zf) { pc = 0x6e034c; continue; } // 6e02fd: je 0x6e034c
        pc = 0x6e02ff; continue;
      case 0x6e02ff:
        R.eax = (R.m.u32(((R.esi + 0x2f) | 0) >>> 0)) | 0; // 6e02ff: mov eax, dword ptr [esi + 0x2f]
        R.ecx = (R.m.u32(((R.eax + 0xcf) | 0) >>> 0)) | 0; // 6e0302: mov ecx, dword ptr [eax + 0xcf]
        R.push((R.ecx >>> 0)); // 6e0308: push ecx
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6e0309: mov ecx, dword ptr [0xb63c98]
        R.push(0x2); // 6e030f: push 2
        R.call(0x5fea50, { n: 2, thisEcx: false, calleeClean: true }); // 6e0311: call 0x5fea50
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e0316: test al, al
        if (R.zf) { pc = 0x6e034c; continue; } // 6e0318: je 0x6e034c
        pc = 0x6e031a; continue;
      case 0x6e031a:
        R.eax = (R.m.u32(((R.esi + 0x2f) | 0) >>> 0)) | 0; // 6e031a: mov eax, dword ptr [esi + 0x2f]
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6e031d: mov ecx, dword ptr [0xb63c98]
        R.edx = (R.m.u32(((R.eax + 0xcf) | 0) >>> 0)) | 0; // 6e0323: mov edx, dword ptr [eax + 0xcf]
        R.push((R.edx >>> 0)); // 6e0329: push edx
        R.push((R.eax >>> 0)); // 6e032a: push eax
        R.push(0x0); // 6e032b: push 0
        R.call(0x5fbe20, { n: 3, thisEcx: true, calleeClean: true }); // 6e032d: call 0x5fbe20
        R.eax = (R.m.u32(((R.esi + 0x2f) | 0) >>> 0)) | 0; // 6e0332: mov eax, dword ptr [esi + 0x2f]
        R.ecx = (R.m.u32(((R.eax + 0xcf) | 0) >>> 0)) | 0; // 6e0335: mov ecx, dword ptr [eax + 0xcf]
        R.push((R.ecx >>> 0)); // 6e033b: push ecx
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6e033c: mov ecx, dword ptr [0xb63c98]
        R.call(0x5fbd00, { n: 1, thisEcx: false, calleeClean: true }); // 6e0342: call 0x5fbd00
        pc = 0x6e0c02; continue; // 6e0347: jmp 0x6e0c02
      case 0x6e034c:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6e034c: xor edx, edx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 6e034e: mov dword ptr [esp + 0x28], edx
        pc = 0x6e0352; continue;
      case 0x6e0352:
        R.sub((R.edx >>> 0), 0x6, 32); // 6e0352: cmp edx, 6
        if (!R.cBE) { pc = 0x6e03a2; continue; } // 6e0355: ja 0x6e03a2
        pc = 0x6e0357; continue;
      case 0x6e0357:
        pc = [0x6e035e, 0x6e0368, 0x6e0372, 0x6e037c, 0x6e0386, 0x6e0390, 0x6e039a][R.edx >>> 0]; continue; // 6e0357: jmp dword ptr [edx*4 + 0x6e0cd0]
      case 0x6e035e:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x1); // 6e035e: mov dword ptr [esp + 0x18], 1
        pc = 0x6e03a2; continue; // 6e0366: jmp 0x6e03a2
      case 0x6e0368:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x2); // 6e0368: mov dword ptr [esp + 0x18], 2
        pc = 0x6e03a2; continue; // 6e0370: jmp 0x6e03a2
      case 0x6e0372:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x4); // 6e0372: mov dword ptr [esp + 0x18], 4
        pc = 0x6e03a2; continue; // 6e037a: jmp 0x6e03a2
      case 0x6e037c:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x8); // 6e037c: mov dword ptr [esp + 0x18], 8
        pc = 0x6e03a2; continue; // 6e0384: jmp 0x6e03a2
      case 0x6e0386:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x10); // 6e0386: mov dword ptr [esp + 0x18], 0x10
        pc = 0x6e03a2; continue; // 6e038e: jmp 0x6e03a2
      case 0x6e0390:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x20); // 6e0390: mov dword ptr [esp + 0x18], 0x20
        pc = 0x6e03a2; continue; // 6e0398: jmp 0x6e03a2
      case 0x6e039a:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x40); // 6e039a: mov dword ptr [esp + 0x18], 0x40
        pc = 0x6e03a2; continue;
      case 0x6e03a2:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6e03a2: xor eax, eax
        R.ecx = (((R.edx + R.edx * 4) | 0)) | 0; // 6e03a4: lea ecx, [edx + edx*4]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6e03a7: mov dword ptr [esp + 0x14], eax
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.ecx >>> 0)); // 6e03ab: mov dword ptr [esp + 0x50], ecx
        pc = 0x6e03af; continue;
      case 0x6e03af:
        R.ecx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 6e03af: mov ecx, dword ptr [esp + 0x50]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e03b3: add ecx, eax
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 6e03b5: test edx, edx
        R.ecx = (((R.esp + R.ecx * 4 + 0x78) | 0)) | 0; // 6e03b7: lea ecx, [esp + ecx*4 + 0x78]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.ecx >>> 0)); // 6e03bb: mov dword ptr [esp + 0x38], ecx
        R.m.w32(((R.ecx) | 0) >>> 0, 0x0); // 6e03bf: mov dword ptr [ecx], 0
        if (!R.zf) { pc = 0x6e03d6; continue; } // 6e03c5: jne 0x6e03d6
        pc = 0x6e03c7; continue;
      case 0x6e03c7:
        R.sub((R.eax >>> 0), 0x2, 32); // 6e03c7: cmp eax, 2
        if (!R.zf) { pc = 0x6e0525; continue; } // 6e03ca: jne 0x6e0525
        pc = 0x6e03d0; continue;
      case 0x6e03d0:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 6e03d0: mov dword ptr [esp + 0x20], edx
        pc = 0x6e0412; continue; // 6e03d4: jmp 0x6e0412
      case 0x6e03d6:
        R.sub((R.eax >>> 0), 0x4, 32); // 6e03d6: cmp eax, 4
        if (!R.cBE) { pc = 0x6e0412; continue; } // 6e03d9: ja 0x6e0412
        pc = 0x6e03db; continue;
      case 0x6e03db:
        pc = [0x6e03e2, 0x6e03ec, 0x6e03f6, 0x6e0400, 0x6e040a][R.eax >>> 0]; continue; // 6e03db: jmp dword ptr [eax*4 + 0x6e0cec]
      case 0x6e03e2:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x80); // 6e03e2: mov dword ptr [esp + 0x20], 0x80
        pc = 0x6e0412; continue; // 6e03ea: jmp 0x6e0412
      case 0x6e03ec:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x100); // 6e03ec: mov dword ptr [esp + 0x20], 0x100
        pc = 0x6e0412; continue; // 6e03f4: jmp 0x6e0412
      case 0x6e03f6:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x200); // 6e03f6: mov dword ptr [esp + 0x20], 0x200
        pc = 0x6e0412; continue; // 6e03fe: jmp 0x6e0412
      case 0x6e0400:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x400); // 6e0400: mov dword ptr [esp + 0x20], 0x400
        pc = 0x6e0412; continue; // 6e0408: jmp 0x6e0412
      case 0x6e040a:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x800); // 6e040a: mov dword ptr [esp + 0x20], 0x800
        pc = 0x6e0412; continue;
      case 0x6e0412:
        R.eax = (((R.m.u8(((R.ebp + 0xc) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e0412: movsx eax, byte ptr [ebp + 0xc]
        R.esi = (0xffffd8f0) | 0; // 6e0416: mov esi, 0xffffd8f0
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 6e041b: mov byte ptr [esp + 0x13], 0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e0420: test eax, eax
        R.ebx = ((R.esi >>> 0)) | 0; // 6e0422: mov ebx, esi
        if (R.cLE) { pc = 0x6e04b9; continue; } // 6e0424: jle 0x6e04b9
        pc = 0x6e042a; continue;
      case 0x6e042a:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6e042a: mov ecx, dword ptr [esp + 0x20]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6e042e: mov edx, dword ptr [esp + 0x18]
        R.edi = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 6e0432: mov edi, dword ptr [ebp + 8]
        R.ecx = (R.logic((R.ecx >>> 0) | (R.edx >>> 0), 32)) | 0; // 6e0435: or ecx, edx
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.ecx >>> 0)); // 6e0437: mov dword ptr [esp + 0x4c], ecx
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 6e043b: mov dword ptr [esp + 0x40], eax
        pc = 0x6e043f; continue;
      case 0x6e043f:
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6e043f: mov ecx, dword ptr [esp + 0x2c]
        R.push(0x0); // 6e0443: push 0
        R.push(0x0); // 6e0445: push 0
        R.push(0x0); // 6e0447: push 0
        R.edx = (R.m.u32(((R.ecx + 0x1b) | 0) >>> 0)) | 0; // 6e0449: mov edx, dword ptr [ecx + 0x1b]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6e044c: mov eax, dword ptr [edi]
        R.push(0x0); // 6e044e: push 0
        R.push(0x0); // 6e0450: push 0
        R.push(0x0); // 6e0452: push 0
        R.push(0xffffffff); // 6e0454: push -1
        R.push((R.edx >>> 0)); // 6e0456: push edx
        R.edx = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 6e0457: mov edx, dword ptr [ebp + 0x10]
        R.push((R.ecx >>> 0)); // 6e045a: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x2f) | 0) >>> 0)) | 0; // 6e045b: mov ecx, dword ptr [ecx + 0x2f]
        R.push((R.ecx >>> 0)); // 6e045e: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x74) | 0) >>> 0)) | 0; // 6e045f: mov ecx, dword ptr [esp + 0x74]
        R.push((R.edx >>> 0)); // 6e0463: push edx
        R.edx = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 6e0464: mov edx, dword ptr [eax + 0x61]
        R.push((R.ecx >>> 0)); // 6e0467: push ecx
        R.push(0x0); // 6e0468: push 0
        R.push((R.edx >>> 0)); // 6e046a: push edx
        R.push((R.eax >>> 0)); // 6e046b: push eax
        R.call(0x6e2f20, { n: 15, thisEcx: false, calleeClean: false }); // 6e046c: call 0x6e2f20
        R.esp = (R.add((R.esp >>> 0), 0x3c, 32)) | 0; // 6e0471: add esp, 0x3c
        R.sub((R.eax >>> 0), 0xffffd8f0, 32); // 6e0474: cmp eax, 0xffffd8f0
        if (!R.cL) { pc = 0x6e0480; continue; } // 6e0479: jge 0x6e0480
        pc = 0x6e047b; continue;
      case 0x6e047b:
        R.eax = (0xffffd8f0) | 0; // 6e047b: mov eax, 0xffffd8f0
        pc = 0x6e0480; continue;
      case 0x6e0480:
        R.ecx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e0480: movsx ecx, byte ptr [esp + 0x13]
        R.ecx = (R.sub((R.ecx >>> 0), 0x0, 32)) | 0; // 6e0485: sub ecx, 0
        if (R.zf) { pc = 0x6e04a5; continue; } // 6e0488: je 0x6e04a5
        pc = 0x6e048a; continue;
      case 0x6e048a:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 6e048a: dec ecx
        if (R.zf) { pc = 0x6e049f; continue; } // 6e048b: je 0x6e049f
        pc = 0x6e048d; continue;
      case 0x6e048d:
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 6e048d: cmp eax, esi
        if (R.cLE) { pc = 0x6e0497; continue; } // 6e048f: jle 0x6e0497
        pc = 0x6e0491; continue;
      case 0x6e0491:
        R.ebx = ((R.esi >>> 0)) | 0; // 6e0491: mov ebx, esi
        R.esi = ((R.eax >>> 0)) | 0; // 6e0493: mov esi, eax
        pc = 0x6e04ab; continue; // 6e0495: jmp 0x6e04ab
      case 0x6e0497:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 6e0497: cmp eax, ebx
        if (R.cLE) { pc = 0x6e04ab; continue; } // 6e0499: jle 0x6e04ab
        pc = 0x6e049b; continue;
      case 0x6e049b:
        R.ebx = ((R.eax >>> 0)) | 0; // 6e049b: mov ebx, eax
        pc = 0x6e04ab; continue; // 6e049d: jmp 0x6e04ab
      case 0x6e049f:
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 6e049f: cmp eax, esi
        if (R.cLE) { pc = 0x6e04e5; continue; } // 6e04a1: jle 0x6e04e5
        pc = 0x6e04a3; continue;
      case 0x6e04a3:
        R.ebx = ((R.esi >>> 0)) | 0; // 6e04a3: mov ebx, esi
        pc = 0x6e04a5; continue;
      case 0x6e04a5:
        R.esi = ((R.eax >>> 0)) | 0; // 6e04a5: mov esi, eax
        pc = 0x6e04a7; continue;
      case 0x6e04a7:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x13) | 0) >>> 0), 1, 8)); // 6e04a7: inc byte ptr [esp + 0x13]
        pc = 0x6e04ab; continue;
      case 0x6e04ab:
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 6e04ab: mov eax, dword ptr [esp + 0x40]
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 6e04af: add edi, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6e04b2: dec eax
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 6e04b3: mov dword ptr [esp + 0x40], eax
        if (!R.zf) { pc = 0x6e043f; continue; } // 6e04b7: jne 0x6e043f
        pc = 0x6e04b9; continue;
      case 0x6e04b9:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6e04b9: mov eax, dword ptr [esp + 0x38]
        R.esi = (R.add((R.esi >>> 0), (R.ebx >>> 0), 32)) | 0; // 6e04bd: add esi, ebx
        R.m.w32(((R.eax) | 0) >>> 0, (R.esi >>> 0)); // 6e04bf: mov dword ptr [eax], esi
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e04c1: mov al, byte ptr [ebp + 0xc]
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6e04c4: cmp al, 0xb
        if (!R.cL) { pc = 0x6e0525; continue; } // 6e04c6: jge 0x6e0525
        pc = 0x6e04c8; continue;
      case 0x6e04c8:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6e04c8: mov eax, dword ptr [esp + 0x28]
        R.sub((R.eax >>> 0), 0x6, 32); // 6e04cc: cmp eax, 6
        if (!R.zf) { pc = 0x6e04e9; continue; } // 6e04cf: jne 0x6e04e9
        pc = 0x6e04d1; continue;
      case 0x6e04d1:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6e04d1: mov ecx, dword ptr [esp + 0x14]
        R.eax = ((R.esi >>> 0)) | 0; // 6e04d5: mov eax, esi
        R.edx = R.eax < 0 ? -1 : 0; // 6e04d7: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6e04d8: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6e04da: sar eax, 1
        R.m.w32(((R.esp + R.ecx * 4 + 0xf0) | 0) >>> 0, (R.eax >>> 0)); // 6e04dc: mov dword ptr [esp + ecx*4 + 0xf0], eax
        pc = 0x6e0525; continue; // 6e04e3: jmp 0x6e0525
      case 0x6e04e5:
        R.ebx = ((R.eax >>> 0)) | 0; // 6e04e5: mov ebx, eax
        pc = 0x6e04a7; continue; // 6e04e7: jmp 0x6e04a7
      case 0x6e04e9:
        R.sub((R.eax >>> 0), 0x1, 32); // 6e04e9: cmp eax, 1
        if (R.zf) { pc = 0x6e04f3; continue; } // 6e04ec: je 0x6e04f3
        pc = 0x6e04ee; continue;
      case 0x6e04ee:
        R.sub((R.eax >>> 0), 0x2, 32); // 6e04ee: cmp eax, 2
        if (!R.zf) { pc = 0x6e0508; continue; } // 6e04f1: jne 0x6e0508
        pc = 0x6e04f3; continue;
      case 0x6e04f3:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6e04f3: mov ecx, dword ptr [esp + 0x14]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6e04f7: test ecx, ecx
        if (R.zf) { pc = 0x6e0508; continue; } // 6e04f9: je 0x6e0508
        pc = 0x6e04fb; continue;
      case 0x6e04fb:
        R.sub((R.ecx >>> 0), 0x4, 32); // 6e04fb: cmp ecx, 4
        if (R.zf) { pc = 0x6e0508; continue; } // 6e04fe: je 0x6e0508
        pc = 0x6e0500; continue;
      case 0x6e0500:
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6e0500: mov edx, dword ptr [esp + 0x38]
        R.m.w32(((R.edx) | 0) >>> 0, (R.esi >>> 0)); // 6e0504: mov dword ptr [edx], esi
        pc = 0x6e0525; continue; // 6e0506: jmp 0x6e0525
      case 0x6e0508:
        R.sub((R.eax >>> 0), 0x3, 32); // 6e0508: cmp eax, 3
        if (R.zf) { pc = 0x6e0512; continue; } // 6e050b: je 0x6e0512
        pc = 0x6e050d; continue;
      case 0x6e050d:
        R.sub((R.eax >>> 0), 0x4, 32); // 6e050d: cmp eax, 4
        if (!R.zf) { pc = 0x6e0525; continue; } // 6e0510: jne 0x6e0525
        pc = 0x6e0512; continue;
      case 0x6e0512:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6e0512: mov eax, dword ptr [esp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e0516: test eax, eax
        if (R.zf) { pc = 0x6e0525; continue; } // 6e0518: je 0x6e0525
        pc = 0x6e051a; continue;
      case 0x6e051a:
        R.sub((R.eax >>> 0), 0x4, 32); // 6e051a: cmp eax, 4
        if (R.zf) { pc = 0x6e0525; continue; } // 6e051d: je 0x6e0525
        pc = 0x6e051f; continue;
      case 0x6e051f:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6e051f: mov eax, dword ptr [esp + 0x38]
        R.m.w32(((R.eax) | 0) >>> 0, (R.esi >>> 0)); // 6e0523: mov dword ptr [eax], esi
        pc = 0x6e0525; continue;
      case 0x6e0525:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6e0525: mov eax, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6e0529: mov edx, dword ptr [esp + 0x28]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6e052d: inc eax
        R.sub((R.eax >>> 0), 0x5, 32); // 6e052e: cmp eax, 5
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6e0531: mov dword ptr [esp + 0x14], eax
        if (R.cL) { pc = 0x6e03af; continue; } // 6e0535: jl 0x6e03af
        pc = 0x6e053b; continue;
      case 0x6e053b:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 6e053b: inc edx
        R.sub((R.edx >>> 0), 0x7, 32); // 6e053c: cmp edx, 7
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 6e053f: mov dword ptr [esp + 0x28], edx
        if (R.cL) { pc = 0x6e0352; continue; } // 6e0543: jl 0x6e0352
        pc = 0x6e0549; continue;
      case 0x6e0549:
        R.sub(R.m.u8(((R.ebp + 0xc) | 0) >>> 0), 0xb, 8); // 6e0549: cmp byte ptr [ebp + 0xc], 0xb
        if (!R.cL) { pc = 0x6e05b5; continue; } // 6e054d: jge 0x6e05b5
        pc = 0x6e054f; continue;
      case 0x6e054f:
        R.eax = (R.m.u32(((R.esp + 0x8c) | 0) >>> 0)) | 0; // 6e054f: mov eax, dword ptr [esp + 0x8c]
        R.ecx = (R.m.u32(((R.esp + 0x9c) | 0) >>> 0)) | 0; // 6e0556: mov ecx, dword ptr [esp + 0x9c]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6e055d: cmp eax, ecx
        if (R.cL) { pc = 0x6e056a; continue; } // 6e055f: jl 0x6e056a
        pc = 0x6e0561; continue;
      case 0x6e0561:
        R.m.w32(((R.esp + 0x8c) | 0) >>> 0, (R.ecx >>> 0)); // 6e0561: mov dword ptr [esp + 0x8c], ecx
        pc = 0x6e0571; continue; // 6e0568: jmp 0x6e0571
      case 0x6e056a:
        R.m.w32(((R.esp + 0x9c) | 0) >>> 0, (R.eax >>> 0)); // 6e056a: mov dword ptr [esp + 0x9c], eax
        pc = 0x6e0571; continue;
      case 0x6e0571:
        R.eax = (R.m.u32(((R.esp + 0xa0) | 0) >>> 0)) | 0; // 6e0571: mov eax, dword ptr [esp + 0xa0]
        R.ecx = (R.m.u32(((R.esp + 0xb0) | 0) >>> 0)) | 0; // 6e0578: mov ecx, dword ptr [esp + 0xb0]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6e057f: cmp eax, ecx
        if (R.cL) { pc = 0x6e058c; continue; } // 6e0581: jl 0x6e058c
        pc = 0x6e0583; continue;
      case 0x6e0583:
        R.m.w32(((R.esp + 0xa0) | 0) >>> 0, (R.ecx >>> 0)); // 6e0583: mov dword ptr [esp + 0xa0], ecx
        pc = 0x6e0593; continue; // 6e058a: jmp 0x6e0593
      case 0x6e058c:
        R.m.w32(((R.esp + 0xb0) | 0) >>> 0, (R.eax >>> 0)); // 6e058c: mov dword ptr [esp + 0xb0], eax
        pc = 0x6e0593; continue;
      case 0x6e0593:
        R.eax = (R.m.u32(((R.esp + 0xb4) | 0) >>> 0)) | 0; // 6e0593: mov eax, dword ptr [esp + 0xb4]
        R.ecx = (R.m.u32(((R.esp + 0xc4) | 0) >>> 0)) | 0; // 6e059a: mov ecx, dword ptr [esp + 0xc4]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6e05a1: cmp eax, ecx
        if (R.cL) { pc = 0x6e05ae; continue; } // 6e05a3: jl 0x6e05ae
        pc = 0x6e05a5; continue;
      case 0x6e05a5:
        R.m.w32(((R.esp + 0xb4) | 0) >>> 0, (R.ecx >>> 0)); // 6e05a5: mov dword ptr [esp + 0xb4], ecx
        pc = 0x6e05b5; continue; // 6e05ac: jmp 0x6e05b5
      case 0x6e05ae:
        R.m.w32(((R.esp + 0xc4) | 0) >>> 0, (R.eax >>> 0)); // 6e05ae: mov dword ptr [esp + 0xc4], eax
        pc = 0x6e05b5; continue;
      case 0x6e05b5:
        R.eax = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6e05b5: mov eax, dword ptr [0xde1d08]
        R.push(0x8); // 6e05ba: push 8
        R.ecx = (R.m.u32(((R.eax + 0x5fd) | 0) >>> 0)) | 0; // 6e05bc: mov ecx, dword ptr [eax + 0x5fd]
        R.esi = (R.m.u32(((R.eax + 0x5f5) | 0) >>> 0)) | 0; // 6e05c2: mov esi, dword ptr [eax + 0x5f5]
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 6e05c8: add ecx, esi
        R.push((R.ecx >>> 0)); // 6e05ca: push ecx
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 6e05cb: call 0x945501
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6e05d0: add esp, 8
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6e05d3: xor edx, edx
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.eax >>> 0)); // 6e05d5: mov dword ptr [esp + 0x50], eax
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.edx >>> 0)); // 6e05d9: mov dword ptr [esp + 0x38], edx
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.edx >>> 0)); // 6e05dd: mov dword ptr [esp + 0x4c], edx
        pc = 0x6e05e1; continue;
      case 0x6e05e1:
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6e05e1: mov ecx, dword ptr [0xde1d08]
        R.esi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6e05e7: mov esi, dword ptr [esp + 0x38]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e05eb: mov bl, byte ptr [esp + 0x1f]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 6e05ef: mov dword ptr [esp + 0x40], eax
        R.eax = (R.m.u32(((R.ecx + 0x5fd) | 0) >>> 0)) | 0; // 6e05f3: mov eax, dword ptr [ecx + 0x5fd]
        R.edi = (R.m.u32(((R.ecx + 0x5f5) | 0) >>> 0)) | 0; // 6e05f9: mov edi, dword ptr [ecx + 0x5f5]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6e05ff: add eax, edi
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 6e0601: cmp esi, eax
        if (!R.cL) { pc = 0x6e0bbe; continue; } // 6e0603: jge 0x6e0bbe
        pc = 0x6e0609; continue;
      case 0x6e0609:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6e0609: mov eax, dword ptr [ecx]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e060b: add edx, eax
        R.eax = (((R.m.u16(((R.edx + 0x2) | 0) >>> 0)) << 16 >> 16)) | 0; // 6e060d: movsx eax, word ptr [edx + 2]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6e0611: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6e0615: fild dword ptr [esp + 0x14]
        R.fcom(R.st[0], 3000.0); R.fpop(); // 6e0619: fcomp qword ptr [0x96d200]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e061f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6e0621: test ah, 0x41
        if (!R.zf) { pc = 0x6e062e; continue; } // 6e0624: jne 0x6e062e
        pc = 0x6e0626; continue;
      case 0x6e0626:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0xbb8); // 6e0626: mov dword ptr [esp + 0x14], 0xbb8
        pc = 0x6e062e; continue;
      case 0x6e062e:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 6e062e: cmp bl, 1
        if (R.zf) { pc = 0x6e0677; continue; } // 6e0631: je 0x6e0677
        pc = 0x6e0633; continue;
      case 0x6e0633:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 6e0633: cmp bl, 2
        if (R.cLE) { pc = 0x6e065a; continue; } // 6e0636: jle 0x6e065a
        pc = 0x6e0638; continue;
      case 0x6e0638:
        R.sub(((R.ebx >>> 0) & 0xff), 0x5, 8); // 6e0638: cmp bl, 5
        if (!R.cLE) { pc = 0x6e065a; continue; } // 6e063b: jg 0x6e065a
        pc = 0x6e063d; continue;
      case 0x6e063d:
        R.fpush(R.f64(((R.edx + 0x20) | 0))); // 6e063d: fld qword ptr [edx + 0x20]
        R.fcom(R.st[0], 3.0); R.fpop(); // 6e0640: fcomp qword ptr [0x968930]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e0646: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6e0648: test ah, 0x41
        if (!R.zf) { pc = 0x6e0655; continue; } // 6e064b: jne 0x6e0655
        pc = 0x6e064d; continue;
      case 0x6e064d:
        R.fpush(3.0); // 6e064d: fld qword ptr [0x968930]
        pc = 0x6e0692; continue; // 6e0653: jmp 0x6e0692
      case 0x6e0655:
        R.fpush(R.f64(((R.edx + 0x20) | 0))); // 6e0655: fld qword ptr [edx + 0x20]
        pc = 0x6e0692; continue; // 6e0658: jmp 0x6e0692
      case 0x6e065a:
        R.fpush(R.f64(((R.edx + 0x18) | 0))); // 6e065a: fld qword ptr [edx + 0x18]
        R.fcom(R.st[0], 3.0); R.fpop(); // 6e065d: fcomp qword ptr [0x968930]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e0663: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6e0665: test ah, 0x41
        if (!R.zf) { pc = 0x6e0672; continue; } // 6e0668: jne 0x6e0672
        pc = 0x6e066a; continue;
      case 0x6e066a:
        R.fpush(3.0); // 6e066a: fld qword ptr [0x968930]
        pc = 0x6e0692; continue; // 6e0670: jmp 0x6e0692
      case 0x6e0672:
        R.fpush(R.f64(((R.edx + 0x18) | 0))); // 6e0672: fld qword ptr [edx + 0x18]
        pc = 0x6e0692; continue; // 6e0675: jmp 0x6e0692
      case 0x6e0677:
        R.fpush(R.f64(((R.edx + 0x10) | 0))); // 6e0677: fld qword ptr [edx + 0x10]
        R.fcom(R.st[0], 3.0); R.fpop(); // 6e067a: fcomp qword ptr [0x968930]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e0680: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6e0682: test ah, 0x41
        if (!R.zf) { pc = 0x6e068f; continue; } // 6e0685: jne 0x6e068f
        pc = 0x6e0687; continue;
      case 0x6e0687:
        R.fpush(3.0); // 6e0687: fld qword ptr [0x968930]
        pc = 0x6e0692; continue; // 6e068d: jmp 0x6e0692
      case 0x6e068f:
        R.fpush(R.f64(((R.edx + 0x10) | 0))); // 6e068f: fld qword ptr [edx + 0x10]
        pc = 0x6e0692; continue;
      case 0x6e0692:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6e0692: fild dword ptr [esp + 0x14]
        R.fpush(3000.0); // 6e0696: fld qword ptr [0x96d200]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6e069c: mov dx, word ptr [edx]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6e069f: xor edi, edi
        R.st[0] = R.st[0] - R.st[1]; // 6e06a1: fsub st(1)
        R.push((R.edi >>> 0)); // 6e06a3: push edi
        R.push((R.edx >>> 0)); // 6e06a4: push edx
        R.st[0] = R.st[0] * 5.0; // 6e06a5: fmul qword ptr [0x9688a0]
        { const t = R.st[0]; R.st[0] = R.st[2]; R.st[2] = t; } // 6e06ab: fxch st(2)
        R.st[0] = R.st[0] * R.st[1]; // 6e06ad: fmul st(1)
        R.st[2] = R.st[2] + R.st[0]; R.fpop(); // 6e06af: faddp st(2)
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 6e06b1: fxch st(1)
        R.st[0] = R.st[0] * 0.005; // 6e06b3: fmul qword ptr [0x968ef0]
        R.m.wf64(((R.esp + 0x38) | 0) >>> 0, R.st[0]); R.fpop(); // 6e06b9: fstp qword ptr [esp + 0x38]
        R.fpop(); // 6e06bd: fstp st(0)
        R.call(0x896570, { n: 2, thisEcx: true, calleeClean: true }); // 6e06bf: call 0x896570
        R.esi = ((R.eax >>> 0)) | 0; // 6e06c4: mov esi, eax
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6e06c6: mov eax, dword ptr [esp + 0x2c]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.esi >>> 0)); // 6e06ca: mov dword ptr [esp + 0x3c], esi
        R.eax = (R.m.u32(((R.eax + 0x1f) | 0) >>> 0)) | 0; // 6e06ce: mov eax, dword ptr [eax + 0x1f]
        R.ecx = (R.m.u32(((R.esi + 0x584) | 0) >>> 0)) | 0; // 6e06d1: mov ecx, dword ptr [esi + 0x584]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6e06d7: cmp eax, edi
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.ecx >>> 0)); // 6e06d9: mov dword ptr [esp + 0x64], ecx
        if (R.zf) { pc = 0x6e07a5; continue; } // 6e06dd: je 0x6e07a5
        pc = 0x6e06e3; continue;
      case 0x6e06e3:
        R.logic(((R.ecx >>> 8) & 0xff) & 0x4, 8); // 6e06e3: test ch, 4
        if (R.zf) { pc = 0x6e06fd; continue; } // 6e06e6: je 0x6e06fd
        pc = 0x6e06e8; continue;
      case 0x6e06e8:
        R.edx = (((R.m.u8(((R.eax + 0x1c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e06e8: movsx edx, byte ptr [eax + 0x1c]
        R.edx = (R.sub((R.edx >>> 0), 0xa, 32)) | 0; // 6e06ec: sub edx, 0xa
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 6e06ef: mov dword ptr [esp + 0x24], edx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 6e06f3: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] + R.f64(((R.esp + 0x30) | 0)); // 6e06f7: fadd qword ptr [esp + 0x30]
        pc = 0x6e0701; continue; // 6e06fb: jmp 0x6e0701
      case 0x6e06fd:
        R.fpush(R.f64(((R.esp + 0x30) | 0))); // 6e06fd: fld qword ptr [esp + 0x30]
        pc = 0x6e0701; continue;
      case 0x6e0701:
        R.logic(((R.ecx >>> 8) & 0xff) & 0x10, 8); // 6e0701: test ch, 0x10
        if (R.zf) { pc = 0x6e071b; continue; } // 6e0704: je 0x6e071b
        pc = 0x6e0706; continue;
      case 0x6e0706:
        R.edx = (((R.m.u8(((R.eax + 0xe) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e0706: movsx edx, byte ptr [eax + 0xe]
        R.ebx = (0xa) | 0; // 6e070a: mov ebx, 0xa
        R.ebx = (R.sub((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 6e070f: sub ebx, edx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebx >>> 0)); // 6e0711: mov dword ptr [esp + 0x24], ebx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 6e0715: fild dword ptr [esp + 0x24]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6e0719: faddp st(1)
        pc = 0x6e071b; continue;
      case 0x6e071b:
        R.logic(((R.ecx >>> 8) & 0xff) & 0x1, 8); // 6e071b: test ch, 1
        if (R.zf) { pc = 0x6e0731; continue; } // 6e071e: je 0x6e0731
        pc = 0x6e0720; continue;
      case 0x6e0720:
        R.ecx = (((R.m.u8(((R.eax + 0x1f) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e0720: movsx ecx, byte ptr [eax + 0x1f]
        R.ecx = (R.sub((R.ecx >>> 0), 0xa, 32)) | 0; // 6e0724: sub ecx, 0xa
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 6e0727: mov dword ptr [esp + 0x24], ecx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 6e072b: fild dword ptr [esp + 0x24]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6e072f: faddp st(1)
        pc = 0x6e0731; continue;
      case 0x6e0731:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e0731: mov al, byte ptr [eax + 0x43]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e0734: test al, al
        if (R.cLE) { pc = 0x6e079b; continue; } // 6e0736: jle 0x6e079b
        pc = 0x6e0738; continue;
      case 0x6e0738:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6e0738: cmp al, 0xa
        if (!R.cL) { pc = 0x6e079b; continue; } // 6e073a: jge 0x6e079b
        pc = 0x6e073c; continue;
      case 0x6e073c:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e073c: movsx edx, al
        R.eax = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6e073f: mov eax, dword ptr [0xde1d08]
        R.eax = (R.m.u32(((R.eax + R.edx * 4 + 0x8) | 0) >>> 0)) | 0; // 6e0744: mov eax, dword ptr [eax + edx*4 + 8]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6e0748: cmp eax, edi
        if (R.zf) { pc = 0x6e079b; continue; } // 6e074a: je 0x6e079b
        pc = 0x6e074c; continue;
      case 0x6e074c:
        R.sub((R.eax >>> 0), R.m.u32(((R.esi + 0x187b) | 0) >>> 0), 32); // 6e074c: cmp eax, dword ptr [esi + 0x187b]
        if (!R.zf) { pc = 0x6e079b; continue; } // 6e0752: jne 0x6e079b
        pc = 0x6e0754; continue;
      case 0x6e0754:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e0754: mov al, byte ptr [ebp + 0xc]
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6e0757: cmp al, 0xb
        if (R.cL) { pc = 0x6e0793; continue; } // 6e0759: jl 0x6e0793
        pc = 0x6e075b; continue;
      case 0x6e075b:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e075b: movsx ecx, al
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 6e075e: mov dword ptr [esp + 0x24], ecx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 6e0762: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.2; // 6e0766: fmul qword ptr [0x968918]
        R.st[0] = R.st[0] - 0.2; // 6e076c: fsub qword ptr [0x968918]
        R.fpush(3.75); // 6e0772: fld qword ptr [0x96d560]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 6e0778: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e077a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6e077c: test ah, 1
        if (R.zf) { pc = 0x6e0789; continue; } // 6e077f: je 0x6e0789
        pc = 0x6e0781; continue;
      case 0x6e0781:
        R.fpop(); // 6e0781: fstp st(0)
        R.fpush(3.75); // 6e0783: fld qword ptr [0x96d560]
        pc = 0x6e0789; continue;
      case 0x6e0789:
        R.st[0] = R.st[0] * R.st[1]; // 6e0789: fmul st(1)
        R.m.wf64(((R.esp + 0x30) | 0) >>> 0, R.st[0]); R.fpop(); // 6e078b: fstp qword ptr [esp + 0x30]
        R.fpop(); // 6e078f: fstp st(0)
        pc = 0x6e07a5; continue; // 6e0791: jmp 0x6e07a5
      case 0x6e0793:
        R.st[0] = R.st[0] * 1.1; // 6e0793: fmul qword ptr [0x9689c0]
        pc = 0x6e07a1; continue; // 6e0799: jmp 0x6e07a1
      case 0x6e079b:
        R.st[0] = R.st[0] * 0.1; // 6e079b: fmul qword ptr [0x967880]
        pc = 0x6e07a1; continue;
      case 0x6e07a1:
        R.m.wf64(((R.esp + 0x30) | 0) >>> 0, R.st[0]); R.fpop(); // 6e07a1: fstp qword ptr [esp + 0x30]
        pc = 0x6e07a5; continue;
      case 0x6e07a5:
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edi >>> 0)); // 6e07a5: mov dword ptr [esp + 0x24], edi
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, 0x0); // 6e07a9: mov dword ptr [esp + 0x44], 0
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 6e07b1: mov dword ptr [esp + 0x20], 0
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, 0x0); // 6e07b9: mov dword ptr [esp + 0x54], 0
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x0); // 6e07c1: mov dword ptr [esp + 0x28], 0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 6e07c9: mov dword ptr [esp + 0x18], 0
        pc = 0x6e07d7; continue; // 6e07d1: jmp 0x6e07d7
      case 0x6e07d3:
        R.esi = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 6e07d3: mov esi, dword ptr [esp + 0x3c]
        pc = 0x6e07d7; continue;
      case 0x6e07d7:
        R.push(0x0); // 6e07d7: push 0
        R.push((R.edi >>> 0)); // 6e07d9: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 6e07da: mov ecx, esi
        R.call(0x5b2ae0, { n: 2, thisEcx: true, calleeClean: true }); // 6e07dc: call 0x5b2ae0
        R.push(0x1); // 6e07e1: push 1
        R.push((R.edi >>> 0)); // 6e07e3: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 6e07e4: mov ecx, esi
        R.ebx = ((R.eax >>> 0)) | 0; // 6e07e6: mov ebx, eax
        R.call(0x5b2ae0, { n: 2, thisEcx: true, calleeClean: true }); // 6e07e8: call 0x5b2ae0
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6e07ed: mov edx, dword ptr [esp + 0x2c]
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.eax >>> 0)); // 6e07f1: mov dword ptr [esp + 0x74], eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0xffffffff); // 6e07f5: mov dword ptr [esp + 0x14], 0xffffffff
        R.eax = (R.m.u32(((R.edx + 0x1f) | 0) >>> 0)) | 0; // 6e07fd: mov eax, dword ptr [edx + 0x1f]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e0800: test eax, eax
        if (R.zf) { pc = 0x6e08ed; continue; } // 6e0802: je 0x6e08ed
        pc = 0x6e0808; continue;
      case 0x6e0808:
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 6e0808: mov ecx, dword ptr [esp + 0x3c]
        R.push((R.edi >>> 0)); // 6e080c: push edi
        R.call(0x5b5270, { n: 1, thisEcx: true, calleeClean: true }); // 6e080d: call 0x5b5270
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 6e0812: mov ecx, dword ptr [esp + 0x3c]
        R.push((R.edi >>> 0)); // 6e0816: push edi
        R.esi = ((R.eax >>> 0)) | 0; // 6e0817: mov esi, eax
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.edx >>> 0)); // 6e0819: mov dword ptr [esp + 0x60], edx
        R.call(0x5b57c0, { n: 1, thisEcx: true, calleeClean: true }); // 6e081d: call 0x5b57c0
        R.ecx = ((R.esi >>> 0)) | 0; // 6e0822: mov ecx, esi
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6e0824: xor edx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x8000, 32)) | 0; // 6e0826: and ecx, 0x8000
        R.ecx = (R.logic((R.ecx >>> 0) | (R.edx >>> 0), 32)) | 0; // 6e082c: or ecx, edx
        if (R.zf) { pc = 0x6e0860; continue; } // 6e082e: je 0x6e0860
        pc = 0x6e0830; continue;
      case 0x6e0830:
        R.ecx = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 6e0830: mov ecx, dword ptr [esp + 0x64]
        R.logic(((R.ecx >>> 8) & 0xff) & 0x1, 8); // 6e0834: test ch, 1
        if (!R.zf) { pc = 0x6e0860; continue; } // 6e0837: jne 0x6e0860
        pc = 0x6e0839; continue;
      case 0x6e0839:
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6e0839: mov ecx, dword ptr [esp + 0x2c]
        R.edx = (R.m.u32(((R.ecx + 0x1f) | 0) >>> 0)) | 0; // 6e083d: mov edx, dword ptr [ecx + 0x1f]
        R.ecx = (((R.m.u8(((R.edx + 0x1f) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e0840: movsx ecx, byte ptr [edx + 0x1f]
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.ecx >>> 0)); // 6e0844: mov dword ptr [esp + 0x58], ecx
        R.fpush(R.m.s32(((R.esp + 0x58) | 0) >>> 0)); // 6e0848: fild dword ptr [esp + 0x58]
        R.st[0] = R.st[0] * 0.25; // 6e084c: fmul qword ptr [0x9689e0]
        R.st[0] = R.st[0] - 2.5; // 6e0852: fsub qword ptr [0x968e18]
        R.st[0] = R.st[0] + R.f64(((R.esp + 0x30) | 0)); // 6e0858: fadd qword ptr [esp + 0x30]
        R.m.wf64(((R.esp + 0x30) | 0) >>> 0, R.st[0]); R.fpop(); // 6e085c: fstp qword ptr [esp + 0x30]
        pc = 0x6e0860; continue;
      case 0x6e0860:
        R.ecx = ((R.esi >>> 0)) | 0; // 6e0860: mov ecx, esi
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6e0862: xor edx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x200000, 32)) | 0; // 6e0864: and ecx, 0x200000
        R.ecx = (R.logic((R.ecx >>> 0) | (R.edx >>> 0), 32)) | 0; // 6e086a: or ecx, edx
        if (R.zf) { pc = 0x6e088f; continue; } // 6e086c: je 0x6e088f
        pc = 0x6e086e; continue;
      case 0x6e086e:
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6e086e: mov edx, dword ptr [esp + 0x2c]
        R.ecx = (R.m.u32(((R.edx + 0x1f) | 0) >>> 0)) | 0; // 6e0872: mov ecx, dword ptr [edx + 0x1f]
        R.edx = (((R.m.u8(((R.ecx + 0x15) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e0875: movsx edx, byte ptr [ecx + 0x15]
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.edx >>> 0)); // 6e0879: mov dword ptr [esp + 0x58], edx
        R.fpush(R.m.s32(((R.esp + 0x58) | 0) >>> 0)); // 6e087d: fild dword ptr [esp + 0x58]
        R.st[0] = R.st[0] - 10.0; // 6e0881: fsub qword ptr [0x9688b0]
        R.st[0] = R.st[0] + R.f64(((R.esp + 0x30) | 0)); // 6e0887: fadd qword ptr [esp + 0x30]
        R.m.wf64(((R.esp + 0x30) | 0) >>> 0, R.st[0]); R.fpop(); // 6e088b: fstp qword ptr [esp + 0x30]
        pc = 0x6e088f; continue;
      case 0x6e088f:
        R.esi = (R.logic((R.esi >>> 0) & 0x800000, 32)) | 0; // 6e088f: and esi, 0x800000
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6e0895: xor ecx, ecx
        R.esi = (R.logic((R.esi >>> 0) | (R.ecx >>> 0), 32)) | 0; // 6e0897: or esi, ecx
        if (R.zf) { pc = 0x6e08c2; continue; } // 6e0899: je 0x6e08c2
        pc = 0x6e089b; continue;
      case 0x6e089b:
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6e089b: mov ecx, dword ptr [esp + 0x2c]
        R.edx = (R.m.u32(((R.ecx + 0x1f) | 0) >>> 0)) | 0; // 6e089f: mov edx, dword ptr [ecx + 0x1f]
        R.ecx = (((R.m.u8(((R.edx + 0xe) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e08a2: movsx ecx, byte ptr [edx + 0xe]
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.ecx >>> 0)); // 6e08a6: mov dword ptr [esp + 0x58], ecx
        R.fpush(R.m.s32(((R.esp + 0x58) | 0) >>> 0)); // 6e08aa: fild dword ptr [esp + 0x58]
        R.st[0] = R.st[0] * 0.5; // 6e08ae: fmul qword ptr [0x968968]
        R.st[0] = R.st[0] - 5.0; // 6e08b4: fsub qword ptr [0x9688a0]
        R.st[0] = R.st[0] + R.f64(((R.esp + 0x30) | 0)); // 6e08ba: fadd qword ptr [esp + 0x30]
        R.m.wf64(((R.esp + 0x30) | 0) >>> 0, R.st[0]); R.fpop(); // 6e08be: fstp qword ptr [esp + 0x30]
        pc = 0x6e08c2; continue;
      case 0x6e08c2:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 6e08c2: test al, 4
        if (R.zf) { pc = 0x6e08ed; continue; } // 6e08c4: je 0x6e08ed
        pc = 0x6e08c6; continue;
      case 0x6e08c6:
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6e08c6: mov edx, dword ptr [esp + 0x2c]
        R.eax = (R.m.u32(((R.edx + 0x1f) | 0) >>> 0)) | 0; // 6e08ca: mov eax, dword ptr [edx + 0x1f]
        R.ecx = (((R.m.u8(((R.eax + 0x1a) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e08cd: movsx ecx, byte ptr [eax + 0x1a]
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.ecx >>> 0)); // 6e08d1: mov dword ptr [esp + 0x58], ecx
        R.fpush(R.m.s32(((R.esp + 0x58) | 0) >>> 0)); // 6e08d5: fild dword ptr [esp + 0x58]
        R.st[0] = R.st[0] * 1.5; // 6e08d9: fmul qword ptr [0x968940]
        R.st[0] = R.st[0] - 15.0; // 6e08df: fsub qword ptr [0x968e08]
        R.st[0] = R.st[0] + R.f64(((R.esp + 0x30) | 0)); // 6e08e5: fadd qword ptr [esp + 0x30]
        R.m.wf64(((R.esp + 0x30) | 0) >>> 0, R.st[0]); R.fpop(); // 6e08e9: fstp qword ptr [esp + 0x30]
        pc = 0x6e08ed; continue;
      case 0x6e08ed:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x1, 8); // 6e08ed: test bl, 1
        if (R.zf) { pc = 0x6e08fe; continue; } // 6e08f0: je 0x6e08fe
        pc = 0x6e08f2; continue;
      case 0x6e08f2:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6e08f2: xor eax, eax
        R.edx = (0x2) | 0; // 6e08f4: mov edx, 2
        pc = 0x6e0997; continue; // 6e08f9: jmp 0x6e0997
      case 0x6e08fe:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x2, 8); // 6e08fe: test bl, 2
        if (R.zf) { pc = 0x6e0918; continue; } // 6e0901: je 0x6e0918
        pc = 0x6e0903; continue;
      case 0x6e0903:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6e0903: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] + 1.0; // 6e0907: fadd qword ptr [0x967890]
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 6e090d: fstp dword ptr [esp + 0x18]
        R.eax = (0x1) | 0; // 6e0911: mov eax, 1
        pc = 0x6e0993; continue; // 6e0916: jmp 0x6e0993
      case 0x6e0918:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x4, 8); // 6e0918: test bl, 4
        if (R.zf) { pc = 0x6e0932; continue; } // 6e091b: je 0x6e0932
        pc = 0x6e091d; continue;
      case 0x6e091d:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6e091d: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] + 1.0; // 6e0921: fadd qword ptr [0x967890]
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 6e0927: fstp dword ptr [esp + 0x18]
        R.eax = (0x2) | 0; // 6e092b: mov eax, 2
        pc = 0x6e0993; continue; // 6e0930: jmp 0x6e0993
      case 0x6e0932:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x8, 8); // 6e0932: test bl, 8
        if (R.zf) { pc = 0x6e094c; continue; } // 6e0935: je 0x6e094c
        pc = 0x6e0937; continue;
      case 0x6e0937:
        R.fpush(R.f32(((R.esp + 0x28) | 0))); // 6e0937: fld dword ptr [esp + 0x28]
        R.st[0] = R.st[0] + 1.0; // 6e093b: fadd qword ptr [0x967890]
        R.m.wf32(((R.esp + 0x28) | 0) >>> 0, R.st[0]); R.fpop(); // 6e0941: fstp dword ptr [esp + 0x28]
        R.eax = (0x3) | 0; // 6e0945: mov eax, 3
        pc = 0x6e0993; continue; // 6e094a: jmp 0x6e0993
      case 0x6e094c:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x10, 8); // 6e094c: test bl, 0x10
        if (R.zf) { pc = 0x6e0966; continue; } // 6e094f: je 0x6e0966
        pc = 0x6e0951; continue;
      case 0x6e0951:
        R.fpush(R.f32(((R.esp + 0x54) | 0))); // 6e0951: fld dword ptr [esp + 0x54]
        R.st[0] = R.st[0] + 1.0; // 6e0955: fadd qword ptr [0x967890]
        R.m.wf32(((R.esp + 0x54) | 0) >>> 0, R.st[0]); R.fpop(); // 6e095b: fstp dword ptr [esp + 0x54]
        R.eax = (0x4) | 0; // 6e095f: mov eax, 4
        pc = 0x6e0993; continue; // 6e0964: jmp 0x6e0993
      case 0x6e0966:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x20, 8); // 6e0966: test bl, 0x20
        if (R.zf) { pc = 0x6e0980; continue; } // 6e0969: je 0x6e0980
        pc = 0x6e096b; continue;
      case 0x6e096b:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 6e096b: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] + 1.0; // 6e096f: fadd qword ptr [0x967890]
        R.m.wf32(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 6e0975: fstp dword ptr [esp + 0x20]
        R.eax = (0x5) | 0; // 6e0979: mov eax, 5
        pc = 0x6e0993; continue; // 6e097e: jmp 0x6e0993
      case 0x6e0980:
        R.fpush(R.f32(((R.esp + 0x44) | 0))); // 6e0980: fld dword ptr [esp + 0x44]
        R.st[0] = R.st[0] + 1.0; // 6e0984: fadd qword ptr [0x967890]
        R.m.wf32(((R.esp + 0x44) | 0) >>> 0, R.st[0]); R.fpop(); // 6e098a: fstp dword ptr [esp + 0x44]
        R.eax = (0x6) | 0; // 6e098e: mov eax, 6
        pc = 0x6e0993; continue;
      case 0x6e0993:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6e0993: mov edx, dword ptr [esp + 0x14]
        pc = 0x6e0997; continue;
      case 0x6e0997:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x74) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e0997: mov cl, byte ptr [esp + 0x74]
        R.logic(((R.ecx >>> 0) & 0xff) & 0x2, 8); // 6e099b: test cl, 2
        if (R.zf) { pc = 0x6e09b8; continue; } // 6e099e: je 0x6e09b8
        pc = 0x6e09a0; continue;
      case 0x6e09a0:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6e09a0: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] + 0.5; // 6e09a4: fadd qword ptr [0x968968]
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 6e09aa: fstp dword ptr [esp + 0x18]
        R.eax = (0x1) | 0; // 6e09ae: mov eax, 1
        pc = 0x6e0a38; continue; // 6e09b3: jmp 0x6e0a38
      case 0x6e09b8:
        R.logic(((R.ecx >>> 0) & 0xff) & 0x4, 8); // 6e09b8: test cl, 4
        if (R.zf) { pc = 0x6e09d2; continue; } // 6e09bb: je 0x6e09d2
        pc = 0x6e09bd; continue;
      case 0x6e09bd:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6e09bd: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] + 0.5; // 6e09c1: fadd qword ptr [0x968968]
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 6e09c7: fstp dword ptr [esp + 0x18]
        R.eax = (0x2) | 0; // 6e09cb: mov eax, 2
        pc = 0x6e0a38; continue; // 6e09d0: jmp 0x6e0a38
      case 0x6e09d2:
        R.logic(((R.ecx >>> 0) & 0xff) & 0x8, 8); // 6e09d2: test cl, 8
        if (R.zf) { pc = 0x6e09ec; continue; } // 6e09d5: je 0x6e09ec
        pc = 0x6e09d7; continue;
      case 0x6e09d7:
        R.fpush(R.f32(((R.esp + 0x28) | 0))); // 6e09d7: fld dword ptr [esp + 0x28]
        R.st[0] = R.st[0] + 0.5; // 6e09db: fadd qword ptr [0x968968]
        R.m.wf32(((R.esp + 0x28) | 0) >>> 0, R.st[0]); R.fpop(); // 6e09e1: fstp dword ptr [esp + 0x28]
        R.eax = (0x3) | 0; // 6e09e5: mov eax, 3
        pc = 0x6e0a38; continue; // 6e09ea: jmp 0x6e0a38
      case 0x6e09ec:
        R.logic(((R.ecx >>> 0) & 0xff) & 0x10, 8); // 6e09ec: test cl, 0x10
        if (R.zf) { pc = 0x6e0a06; continue; } // 6e09ef: je 0x6e0a06
        pc = 0x6e09f1; continue;
      case 0x6e09f1:
        R.fpush(R.f32(((R.esp + 0x54) | 0))); // 6e09f1: fld dword ptr [esp + 0x54]
        R.st[0] = R.st[0] + 0.5; // 6e09f5: fadd qword ptr [0x968968]
        R.m.wf32(((R.esp + 0x54) | 0) >>> 0, R.st[0]); R.fpop(); // 6e09fb: fstp dword ptr [esp + 0x54]
        R.eax = (0x4) | 0; // 6e09ff: mov eax, 4
        pc = 0x6e0a38; continue; // 6e0a04: jmp 0x6e0a38
      case 0x6e0a06:
        R.logic(((R.ecx >>> 0) & 0xff) & 0x20, 8); // 6e0a06: test cl, 0x20
        if (R.zf) { pc = 0x6e0a20; continue; } // 6e0a09: je 0x6e0a20
        pc = 0x6e0a0b; continue;
      case 0x6e0a0b:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 6e0a0b: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] + 0.5; // 6e0a0f: fadd qword ptr [0x968968]
        R.m.wf32(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 6e0a15: fstp dword ptr [esp + 0x20]
        R.eax = (0x5) | 0; // 6e0a19: mov eax, 5
        pc = 0x6e0a38; continue; // 6e0a1e: jmp 0x6e0a38
      case 0x6e0a20:
        R.logic(((R.ecx >>> 0) & 0xff) & 0x40, 8); // 6e0a20: test cl, 0x40
        if (R.zf) { pc = 0x6e0a38; continue; } // 6e0a23: je 0x6e0a38
        pc = 0x6e0a25; continue;
      case 0x6e0a25:
        R.fpush(R.f32(((R.esp + 0x44) | 0))); // 6e0a25: fld dword ptr [esp + 0x44]
        R.st[0] = R.st[0] + 0.5; // 6e0a29: fadd qword ptr [0x968968]
        R.m.wf32(((R.esp + 0x44) | 0) >>> 0, R.st[0]); R.fpop(); // 6e0a2f: fstp dword ptr [esp + 0x44]
        R.eax = (0x6) | 0; // 6e0a33: mov eax, 6
        pc = 0x6e0a38; continue;
      case 0x6e0a38:
        R.sub((R.edx >>> 0), 0xffffffff, 32); // 6e0a38: cmp edx, -1
        if (!R.zf) { pc = 0x6e0a7d; continue; } // 6e0a3b: jne 0x6e0a7d
        pc = 0x6e0a3d; continue;
      case 0x6e0a3d:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x80, 8); // 6e0a3d: test bl, 0x80
        if (R.zf) { pc = 0x6e0a46; continue; } // 6e0a40: je 0x6e0a46
        pc = 0x6e0a42; continue;
      case 0x6e0a42:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6e0a42: xor edx, edx
        pc = 0x6e0a7d; continue; // 6e0a44: jmp 0x6e0a7d
      case 0x6e0a46:
        R.edx = ((R.ebx >>> 0)) | 0; // 6e0a46: mov edx, ebx
        R.edx = (R.logic((R.edx >>> 0) & 0x100, 32)) | 0; // 6e0a48: and edx, 0x100
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 6e0a4e: test dx, dx
        if (R.zf) { pc = 0x6e0a5a; continue; } // 6e0a51: je 0x6e0a5a
        pc = 0x6e0a53; continue;
      case 0x6e0a53:
        R.edx = (0x1) | 0; // 6e0a53: mov edx, 1
        pc = 0x6e0a7d; continue; // 6e0a58: jmp 0x6e0a7d
      case 0x6e0a5a:
        R.ecx = ((R.ebx >>> 0)) | 0; // 6e0a5a: mov ecx, ebx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x200, 32)) | 0; // 6e0a5c: and ecx, 0x200
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 6e0a62: test cx, cx
        if (R.zf) { pc = 0x6e0a6e; continue; } // 6e0a65: je 0x6e0a6e
        pc = 0x6e0a67; continue;
      case 0x6e0a67:
        R.edx = (0x2) | 0; // 6e0a67: mov edx, 2
        pc = 0x6e0a7d; continue; // 6e0a6c: jmp 0x6e0a7d
      case 0x6e0a6e:
        R.ebx = ((R.ebx & 0xffff0000) | (((R.logic(((R.ebx >>> 0) & 0xffff) & 0x400, 16)) & 0xffff) << 0)) | 0; // 6e0a6e: and bx, 0x400
        R.ebx = ((R.ebx & 0xffff0000) | (((R.neg(((R.ebx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 6e0a73: neg bx
        R.ebx = (R.sub((R.ebx >>> 0), (R.ebx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 6e0a76: sbb ebx, ebx
        R.ebx = (R.add((R.ebx >>> 0), 0x4, 32)) | 0; // 6e0a78: add ebx, 4
        R.edx = ((R.ebx >>> 0)) | 0; // 6e0a7b: mov edx, ebx
        pc = 0x6e0a7d; continue;
      case 0x6e0a7d:
        R.edx = (((R.edx + R.eax * 4) | 0)) | 0; // 6e0a7d: lea edx, [edx + eax*4]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6e0a80: add eax, edx
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6e0a82: mov edx, dword ptr [esp + 0x24]
        R.eax = (R.m.u32(((R.esp + R.eax * 4 + 0x78) | 0) >>> 0)) | 0; // 6e0a86: mov eax, dword ptr [esp + eax*4 + 0x78]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e0a8a: add edx, eax
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 6e0a8c: inc edi
        R.sub((R.edi >>> 0), 0xb, 32); // 6e0a8d: cmp edi, 0xb
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 6e0a90: mov dword ptr [esp + 0x24], edx
        if (R.cL) { pc = 0x6e07d3; continue; } // 6e0a94: jl 0x6e07d3
        pc = 0x6e0a9a; continue;
      case 0x6e0a9a:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6e0a9a: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] - R.f32(((R.esp + 0x44) | 0)); // 6e0a9e: fsub dword ptr [esp + 0x44]
        R.m.wf32(((R.esp + 0x3c) | 0) >>> 0, R.st[0]); R.fpop(); // 6e0aa2: fstp dword ptr [esp + 0x3c]
        R.fpush(R.f32(((R.esp + 0x44) | 0))); // 6e0aa6: fld dword ptr [esp + 0x44]
        R.fpush(2.0); // 6e0aaa: fld qword ptr [0x968950]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false, float: true }); // 6e0ab0: call 0x945ff0
        R.st[0] = R.st[0] + R.st[0]; // 6e0ab5: fadd st(0), st(0)
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 6e0ab7: fld dword ptr [esp + 0x20]
        R.fpush(2.0); // 6e0abb: fld qword ptr [0x968950]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false, float: true }); // 6e0ac1: call 0x945ff0
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6e0ac6: faddp st(1)
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6e0ac8: fld dword ptr [esp + 0x18]
        R.fpush(2.0); // 6e0acc: fld qword ptr [0x968950]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false, float: true }); // 6e0ad2: call 0x945ff0
        R.st[0] = R.st[0] + R.st[0]; // 6e0ad7: fadd st(0), st(0)
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 6e0ad9: fsubp st(1)
        R.fpush(R.f32(((R.esp + 0x28) | 0))); // 6e0adb: fld dword ptr [esp + 0x28]
        R.fpush(2.0); // 6e0adf: fld qword ptr [0x968950]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false, float: true }); // 6e0ae5: call 0x945ff0
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 6e0aea: fsubp st(1)
        R.eax = (((R.m.u8(((R.esp + 0x1f) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e0aec: movsx eax, byte ptr [esp + 0x1f]
        R.st[0] = 32.0 - R.st[0]; // 6e0af1: fsubr qword ptr [0x96d558]
        R.fpush(R.f32(((R.esp + 0x3c) | 0))); // 6e0af7: fld dword ptr [esp + 0x3c]
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 6e0afb: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.5; // 6e0aff: fmul qword ptr [0x968968]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6e0b05: dec eax
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 6e0b06: fsubp st(1)
        R.st[0] = Math.abs(R.st[0]); // 6e0b08: fabs 
        R.fpush(R.f32(((R.esp + 0x3c) | 0))); // 6e0b0a: fld dword ptr [esp + 0x3c]
        R.st[0] = R.st[0] - R.f32(((R.esp + 0x20) | 0)); // 6e0b0e: fsub dword ptr [esp + 0x20]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6e0b12: fmulp st(1)
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 6e0b14: fsubp st(1)
        R.st[0] = R.st[0] * 0.8; // 6e0b16: fmul qword ptr [0x9689b0]
        R.st[0] = 44.0 - R.st[0]; // 6e0b1c: fsubr qword ptr [0x96d550]
        if (R.zf) { pc = 0x6e0b50; continue; } // 6e0b22: je 0x6e0b50
        pc = 0x6e0b24; continue;
      case 0x6e0b24:
        R.eax = (R.sub((R.eax >>> 0), 0x2, 32)) | 0; // 6e0b24: sub eax, 2
        if (R.zf) { pc = 0x6e0b3e; continue; } // 6e0b27: je 0x6e0b3e
        pc = 0x6e0b29; continue;
      case 0x6e0b29:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6e0b29: dec eax
        if (!R.zf) { pc = 0x6e0b62; continue; } // 6e0b2a: jne 0x6e0b62
        pc = 0x6e0b2c; continue;
      case 0x6e0b2c:
        R.st[0] = R.st[0] * 0.025; // 6e0b2c: fmul qword ptr [0x967878]
        R.st[0] = 1.0 - R.st[0]; // 6e0b32: fsubr qword ptr [0x967890]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x30) | 0)); // 6e0b38: fmul qword ptr [esp + 0x30]
        pc = 0x6e0b68; continue; // 6e0b3c: jmp 0x6e0b68
      case 0x6e0b3e:
        R.st[0] = R.st[0] * 0.015; // 6e0b3e: fmul qword ptr [0x96d370]
        R.st[0] = 1.0 - R.st[0]; // 6e0b44: fsubr qword ptr [0x967890]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x30) | 0)); // 6e0b4a: fmul qword ptr [esp + 0x30]
        pc = 0x6e0b68; continue; // 6e0b4e: jmp 0x6e0b68
      case 0x6e0b50:
        R.st[0] = R.st[0] * 0.015; // 6e0b50: fmul qword ptr [0x96d370]
        R.st[0] = R.st[0] + 1.0; // 6e0b56: fadd qword ptr [0x967890]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x30) | 0)); // 6e0b5c: fmul qword ptr [esp + 0x30]
        pc = 0x6e0b68; continue; // 6e0b60: jmp 0x6e0b68
      case 0x6e0b62:
        R.fpop(); // 6e0b62: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x30) | 0))); // 6e0b64: fld qword ptr [esp + 0x30]
        pc = 0x6e0b68; continue;
      case 0x6e0b68:
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 6e0b68: fild dword ptr [esp + 0x24]
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 6e0b6c: mov ecx, dword ptr [esp + 0x40]
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 6e0b70: mov eax, dword ptr [esp + 0x48]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6e0b74: cmp eax, -1
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x60) | 0) >>> 0); // 6e0b77: fidiv dword ptr [esp + 0x60]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6e0b7b: fmulp st(1)
        R.fpush(R.st[0]); // 6e0b7d: fld st(0)
        R.m.wf64(((R.ecx) | 0) >>> 0, R.st[0]); R.fpop(); // 6e0b7f: fstp qword ptr [ecx]
        if (R.zf) { pc = 0x6e0b8e; continue; } // 6e0b81: je 0x6e0b8e
        pc = 0x6e0b83; continue;
      case 0x6e0b83:
        R.fcom(R.st[0], R.f64(((R.esp + 0x68) | 0))); // 6e0b83: fcom qword ptr [esp + 0x68]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6e0b87: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6e0b89: test ah, 0x41
        if (!R.zf) { pc = 0x6e0b9c; continue; } // 6e0b8c: jne 0x6e0b9c
        pc = 0x6e0b8e; continue;
      case 0x6e0b8e:
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6e0b8e: mov edx, dword ptr [esp + 0x38]
        R.m.wf64(((R.esp + 0x68) | 0) >>> 0, R.st[0]); R.fpop(); // 6e0b92: fstp qword ptr [esp + 0x68]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 6e0b96: mov dword ptr [esp + 0x48], edx
        pc = 0x6e0b9e; continue; // 6e0b9a: jmp 0x6e0b9e
      case 0x6e0b9c:
        R.fpop(); // 6e0b9c: fstp st(0)
        pc = 0x6e0b9e; continue;
      case 0x6e0b9e:
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6e0b9e: mov edx, dword ptr [esp + 0x38]
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 6e0ba2: mov eax, dword ptr [esp + 0x40]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 6e0ba6: inc edx
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.edx >>> 0)); // 6e0ba7: mov dword ptr [esp + 0x38], edx
        R.edx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 6e0bab: mov edx, dword ptr [esp + 0x4c]
        R.edx = (R.add((R.edx >>> 0), 0x28, 32)) | 0; // 6e0baf: add edx, 0x28
        R.eax = (R.add((R.eax >>> 0), 0x8, 32)) | 0; // 6e0bb2: add eax, 8
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.edx >>> 0)); // 6e0bb5: mov dword ptr [esp + 0x4c], edx
        pc = 0x6e05e1; continue; // 6e0bb9: jmp 0x6e05e1
      case 0x6e0bbe:
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 6e0bbe: mov eax, dword ptr [esp + 0x50]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e0bc2: test eax, eax
        if (R.zf) { pc = 0x6e0bd5; continue; } // 6e0bc4: je 0x6e0bd5
        pc = 0x6e0bc6; continue;
      case 0x6e0bc6:
        R.push((R.eax >>> 0)); // 6e0bc6: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 6e0bc7: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e0bcc: add esp, 4
        pc = 0x6e0bcf; continue;
      case 0x6e0bcf:
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6e0bcf: mov ecx, dword ptr [0xde1d08]
        pc = 0x6e0bd5; continue;
      case 0x6e0bd5:
        R.esi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6e0bd5: mov esi, dword ptr [esp + 0x2c]
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.esp + 0x48) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6e0bd9: movsx ax, byte ptr [esp + 0x48]
        R.edx = (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e0bdf: movsx edx, byte ptr [esi + 0x19]
        R.push((R.edx >>> 0)); // 6e0be3: push edx
        R.edx = (R.m.u32(((R.esi + 0x2f) | 0) >>> 0)) | 0; // 6e0be4: mov edx, dword ptr [esi + 0x2f]
        R.push((R.eax >>> 0)); // 6e0be7: push eax
        R.push((R.edx >>> 0)); // 6e0be8: push edx
        R.call(0x8967d0, { n: 3, thisEcx: true, calleeClean: true }); // 6e0be9: call 0x8967d0
        pc = 0x6e0bee; continue;
      case 0x6e0bee:
        R.eax = (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e0bee: movsx eax, byte ptr [esi + 0x19]
        R.ecx = (R.m.u32(((R.esi + 0x2f) | 0) >>> 0)) | 0; // 6e0bf2: mov ecx, dword ptr [esi + 0x2f]
        R.push((R.eax >>> 0)); // 6e0bf5: push eax
        R.push((R.ecx >>> 0)); // 6e0bf6: push ecx
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6e0bf7: mov ecx, dword ptr [0xde1d08]
        R.call(0x896660, { n: 2, thisEcx: true, calleeClean: true }); // 6e0bfd: call 0x896660
        pc = 0x6e0c02; continue;
      case 0x6e0c02:
        R.ebx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6e0c02: mov ebx, dword ptr [esp + 0x2c]
        R.ecx = (0x638) | 0; // 6e0c06: mov ecx, 0x638
        R.esi = ((R.eax >>> 0)) | 0; // 6e0c0b: mov esi, eax
        R.edx = (((R.m.u8(((R.ebx + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e0c0d: movsx edx, byte ptr [ebx + 0x18]
        R.edi = (((R.edx + R.edx * 4) | 0)) | 0; // 6e0c11: lea edi, [edx + edx*4]
        R.edi = (R.shl((R.edi >>> 0), 0x5, 32)) | 0; // 6e0c14: shl edi, 5
        R.edi = (R.sub((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 6e0c17: sub edi, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e0c19: test eax, eax
        R.edi = (((R.edx + R.edi * 4) | 0)) | 0; // 6e0c1b: lea edi, [edx + edi*4]
        R.edi = (((R.edi + R.edi * 4) | 0)) | 0; // 6e0c1e: lea edi, [edi + edi*4]
        R.edx = (((R.edx + R.edi * 2) | 0)) | 0; // 6e0c21: lea edx, [edx + edi*2]
        R.edi = (R.m.u32(((R.ebx + 0x12) | 0) >>> 0)) | 0; // 6e0c24: mov edi, dword ptr [ebx + 0x12]
        R.edi = (((R.edx + R.edi + 0x91e2) | 0)) | 0; // 6e0c27: lea edi, [edx + edi + 0x91e2]
        R.str('rep movsd'); // 6e0c2e: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.str('movsw'); // 6e0c30: movsw word ptr es:[edi], word ptr [esi]
        R.str('movsb'); // 6e0c32: movsb byte ptr es:[edi], byte ptr [esi]
        if (R.zf) { pc = 0x6e0c5a; continue; } // 6e0c33: je 0x6e0c5a
        pc = 0x6e0c35; continue;
      case 0x6e0c35:
        R.edi = (R.m.u32(((R.ebx + 0x2b) | 0) >>> 0)) | 0; // 6e0c35: mov edi, dword ptr [ebx + 0x2b]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6e0c38: test edi, edi
        if (R.zf) { pc = 0x6e0c5a; continue; } // 6e0c3a: je 0x6e0c5a
        pc = 0x6e0c3c; continue;
      case 0x6e0c3c:
        R.ecx = (0x638) | 0; // 6e0c3c: mov ecx, 0x638
        R.esi = ((R.eax >>> 0)) | 0; // 6e0c41: mov esi, eax
        R.str('rep movsd'); // 6e0c43: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.str('movsw'); // 6e0c45: movsw word ptr es:[edi], word ptr [esi]
        R.ecx = ((R.ebx >>> 0)) | 0; // 6e0c47: mov ecx, ebx
        R.str('movsb'); // 6e0c49: movsb byte ptr es:[edi], byte ptr [esi]
        R.call(0x6ddab0, { n: 0, thisEcx: true, calleeClean: false }); // 6e0c4a: call 0x6ddab0
        R.edi = (R.pop()) | 0; // 6e0c4f: pop edi
        R.esi = (R.pop()) | 0; // 6e0c50: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e0c51: xor al, al
        R.ebx = (R.pop()) | 0; // 6e0c53: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 6e0c54: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 6e0c56: pop ebp
        return R.ret(4); // 6e0c57: ret 0x10
      case 0x6e0c5a:
        R.eax = (((R.esp + 0x78) | 0)) | 0; // 6e0c5a: lea eax, [esp + 0x78]
        R.ecx = (((R.esp + 0x178) | 0)) | 0; // 6e0c5e: lea ecx, [esp + 0x178]
        R.push((R.eax >>> 0)); // 6e0c65: push eax
        R.push((R.ecx >>> 0)); // 6e0c66: push ecx
        R.push(0x0); // 6e0c67: push 0
        R.push(0x0); // 6e0c69: push 0
        R.push(0xa15da4); // 6e0c6b: push 0xa15da4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6e0c70: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6e0c75: add esp, 0x14
        R.edx = (((R.esp + 0x78) | 0)) | 0; // 6e0c78: lea edx, [esp + 0x78]
        R.eax = (((R.esp + 0x178) | 0)) | 0; // 6e0c7c: lea eax, [esp + 0x178]
        R.push(0xc1d); // 6e0c83: push 0xc1d
        R.push((R.edx >>> 0)); // 6e0c88: push edx
        R.push((R.eax >>> 0)); // 6e0c89: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6e0c8a: call 0x90d130
        R.push((R.eax >>> 0)); // 6e0c8f: push eax
        R.push(0x9870e8); // 6e0c90: push 0x9870e8
        R.push(0xae24d0); // 6e0c95: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6e0c9a: call 0x944c9f
        R.push(0x0); // 6e0c9f: push 0
        R.push(0xae24d0); // 6e0ca1: push 0xae24d0
        R.push(0x9870e0); // 6e0ca6: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6e0cab: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6e0cb0: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 6e0cb3: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 6e0cbd: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 6e0cc2: call 0x5a8f60
        R.push(0xffffffff); // 6e0cc7: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 6e0cc9: call 0x945934
      default: throw new Error(`f_6e0230: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
