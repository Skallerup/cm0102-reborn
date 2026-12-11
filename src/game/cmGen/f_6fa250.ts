// 0x6fa250 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6bb9a0=9tc, 6cfd70=4tc, 6d6f70=7tc, 6f09b0=2tcf, 6fad40=7tc, 7103e0=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6fa250(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6fa250;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6fa250:
        R.push((R.ebx >>> 0)); // 6fa250: push ebx
        R.push((R.ebp >>> 0)); // 6fa251: push ebp
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6fa252: mov eax, dword ptr [esp + 0x18]
        R.push((R.esi >>> 0)); // 6fa256: push esi
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6fa257: mov ebp, dword ptr [esp + 0x14]
        R.esi = ((R.ecx >>> 0)) | 0; // 6fa25b: mov esi, ecx
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6fa25d: mov ebx, dword ptr [esp + 0x10]
        R.push((R.edi >>> 0)); // 6fa261: push edi
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa262: mov cl, byte ptr [esi + 0x2b]
        R.edi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6fa265: mov edi, dword ptr [esp + 0x24]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa269: mov dl, byte ptr [esi + 0x103]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6fa26f: inc cl
        R.m.w8(((R.esi + 0x2b) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6fa271: mov byte ptr [esi + 0x2b], cl
        R.push((R.edi >>> 0)); // 6fa274: push edi
        R.push((R.eax >>> 0)); // 6fa275: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa276: mov al, byte ptr [esi + 0x102]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 6fa27c: lea ecx, [esp + 0x24]
        R.push((R.ebp >>> 0)); // 6fa280: push ebp
        R.push((R.ecx >>> 0)); // 6fa281: push ecx
        R.push((R.ebx >>> 0)); // 6fa282: push ebx
        R.push((R.edx >>> 0)); // 6fa283: push edx
        R.push((R.eax >>> 0)); // 6fa284: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 6fa285: mov ecx, esi
        R.call(0x6fad40, { n: 7, thisEcx: true, calleeClean: true }); // 6fa287: call 0x6fad40
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fa28c: test al, al
        if (R.zf) { pc = 0x6fa3d4; continue; } // 6fa28e: je 0x6fa3d4
        pc = 0x6fa294; continue;
      case 0x6fa294:
        R.sub(((R.ebx >>> 0) & 0xff), 0x36, 8); // 6fa294: cmp bl, 0x36
        if (R.zf) { pc = 0x6fa32e; continue; } // 6fa297: je 0x6fa32e
        pc = 0x6fa29d; continue;
      case 0x6fa29d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa29d: mov cl, byte ptr [esi + 0x103]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa2a3: mov dl, byte ptr [esi + 0x27]
        R.push(0x0); // 6fa2a6: push 0
        R.push((R.edi >>> 0)); // 6fa2a8: push edi
        R.push((R.ecx >>> 0)); // 6fa2a9: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fa2aa: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fa2b0: push edx
        R.call(0x6cfd70, { n: 4, thisEcx: true, calleeClean: true }); // 6fa2b1: call 0x6cfd70
        R.edi = ((R.eax >>> 0)) | 0; // 6fa2b6: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6fa2b8: test edi, edi
        if (R.zf) { pc = 0x6fa32e; continue; } // 6fa2ba: je 0x6fa32e
        pc = 0x6fa2bc; continue;
      case 0x6fa2bc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa2bc: mov al, byte ptr [edi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fa2bf: test al, al
        if (!R.zf) { pc = 0x6fa2c7; continue; } // 6fa2c1: jne 0x6fa2c7
        pc = 0x6fa2c3; continue;
      case 0x6fa2c3:
        R.push(0xb); // 6fa2c3: push 0xb
        pc = 0x6fa2c9; continue; // 6fa2c5: jmp 0x6fa2c9
      case 0x6fa2c7:
        R.push(0x0); // 6fa2c7: push 0
        pc = 0x6fa2c9; continue;
      case 0x6fa2c9:
        R.push(0x4); // 6fa2c9: push 4
        R.ecx = ((R.edi >>> 0)) | 0; // 6fa2cb: mov ecx, edi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true }); // 6fa2cd: call 0x6f09b0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa2d2: mov al, byte ptr [edi + 0x27]
        R.m.wf32(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 6fa2d5: fstp dword ptr [esp + 0x24]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fa2d9: test al, al
        if (!R.zf) { pc = 0x6fa2e1; continue; } // 6fa2db: jne 0x6fa2e1
        pc = 0x6fa2dd; continue;
      case 0x6fa2dd:
        R.push(0xb); // 6fa2dd: push 0xb
        pc = 0x6fa2e3; continue; // 6fa2df: jmp 0x6fa2e3
      case 0x6fa2e1:
        R.push(0x0); // 6fa2e1: push 0
        pc = 0x6fa2e3; continue;
      case 0x6fa2e3:
        R.push(0x4); // 6fa2e3: push 4
        R.ecx = ((R.edi >>> 0)) | 0; // 6fa2e5: mov ecx, edi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6fa2e7: call 0x6f09b0
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x24) | 0)); // 6fa2ec: fmul dword ptr [esp + 0x24]
        R.st[0] = R.st[0] + R.st[0]; // 6fa2f0: fadd st(0), st(0)
        R.ftol(); // 6fa2f2: call 0x945640
        R.push((R.eax >>> 0)); // 6fa2f7: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fa2f8: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fa2fd: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6fa300: test eax, eax
        if (!R.zf) { pc = 0x6fa3db; continue; } // 6fa302: jne 0x6fa3db
        pc = 0x6fa308; continue;
      case 0x6fa308:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa308: mov al, byte ptr [edi + 0x103]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa30e: mov cl, byte ptr [edi + 0x102]
        R.push(0xffffffff); // 6fa314: push -1
        R.push(0xffffffff); // 6fa316: push -1
        R.push((R.eax >>> 0)); // 6fa318: push eax
        R.push((R.ecx >>> 0)); // 6fa319: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fa31a: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x8); // 6fa320: push 8
        R.push(0x0); // 6fa322: push 0
        R.push(0x0); // 6fa324: push 0
        R.push((R.edi >>> 0)); // 6fa326: push edi
        R.push(0xffffffff); // 6fa327: push -1
        R.call(0x6bb9a0, { n: 9, thisEcx: true, calleeClean: true }); // 6fa329: call 0x6bb9a0
        pc = 0x6fa32e; continue;
      case 0x6fa32e:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fa32e: mov eax, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8eb2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa334: mov cl, byte ptr [eax + 0x8eb2]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6fa33a: test cl, cl
        if (!R.zf) { pc = 0x6fa3d4; continue; } // 6fa33c: jne 0x6fa3d4
        pc = 0x6fa342; continue;
      case 0x6fa342:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa342: mov cl, byte ptr [esp + 0x1c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6fa346: test cl, cl
        if (R.zf) { pc = 0x6fa3d4; continue; } // 6fa348: je 0x6fa3d4
        pc = 0x6fa34e; continue;
      case 0x6fa34e:
        R.m.w32(((R.eax + 0xf57a) | 0) >>> 0, (R.ebp >>> 0)); // 6fa34e: mov dword ptr [eax + 0xf57a], ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa354: mov al, byte ptr [esi + 0x27]
        R.esi = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fa357: mov esi, dword ptr [esi + 0x19e]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6fa35d: cmp al, 0xff
        R.m.w8(((R.esi + 0x8eab) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6fa35f: mov byte ptr [esi + 0x8eab], al
        if (R.zf) { pc = 0x6fa399; continue; } // 6fa365: je 0x6fa399
        pc = 0x6fa367; continue;
      case 0x6fa367:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fa367: movsx edx, al
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edx + R.esi + 0x8d46) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa36a: mov bl, byte ptr [edx + esi + 0x8d46]
        R.ecx = (((R.edx + R.esi + 0x8d46) | 0)) | 0; // 6fa371: lea ecx, [edx + esi + 0x8d46]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6fa378: inc bl
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6fa37a: mov byte ptr [ecx], bl
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6fa37c: xor ecx, ecx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fa37e: test al, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6fa380: sete cl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + R.esi + 0x8d46) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa383: mov al, byte ptr [ecx + esi + 0x8d46]
        R.ecx = (((R.ecx + R.esi + 0x8d46) | 0)) | 0; // 6fa38a: lea ecx, [ecx + esi + 0x8d46]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fa391: test al, al
        if (R.cLE) { pc = 0x6fa399; continue; } // 6fa393: jle 0x6fa399
        pc = 0x6fa395; continue;
      case 0x6fa395:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0xa, 8)) & 0xff) << 0)) | 0; // 6fa395: sub al, 0xa
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6fa397: mov byte ptr [ecx], al
        pc = 0x6fa399; continue;
      case 0x6fa399:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6fa399: test ebp, ebp
        if (R.zf) { pc = 0x6fa3d4; continue; } // 6fa39b: je 0x6fa3d4
        pc = 0x6fa39d; continue;
      case 0x6fa39d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa39d: mov al, byte ptr [ebp + 0x2b]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fa3a0: test al, al
        if (!R.zf) { pc = 0x6fa3d4; continue; } // 6fa3a2: jne 0x6fa3d4
        pc = 0x6fa3a4; continue;
      case 0x6fa3a4:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x105) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa3a4: mov dl, byte ptr [ebp + 0x105]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x107) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa3aa: mov bl, byte ptr [ebp + 0x107]
        R.push(0x50); // 6fa3b0: push 0x50
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6fa3b2: mov byte ptr [esp + 0x28], dl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fa3b6: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fa3bb: movsx ecx, byte ptr [esp + 0x28]
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fa3c0: movsx edx, bl
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 6fa3c3: imul ecx, edx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fa3c6: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6fa3c9: cmp ecx, eax
        if (R.cLE) { pc = 0x6fa3d4; continue; } // 6fa3cb: jle 0x6fa3d4
        pc = 0x6fa3cd; continue;
      case 0x6fa3cd:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6fa3cd: mov ecx, ebp
        R.call(0x7103e0, { n: 0, thisEcx: true, calleeClean: false }); // 6fa3cf: call 0x7103e0
        pc = 0x6fa3d4; continue;
      case 0x6fa3d4:
        R.edi = (R.pop()) | 0; // 6fa3d4: pop edi
        R.esi = (R.pop()) | 0; // 6fa3d5: pop esi
        R.ebp = (R.pop()) | 0; // 6fa3d6: pop ebp
        R.ebx = (R.pop()) | 0; // 6fa3d7: pop ebx
        return R.ret(5); // 6fa3d8: ret 0x14
      case 0x6fa3db:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa3db: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa3de: mov cl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fa3e1: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fa3e7: push 0
        R.push(0xffffffff); // 6fa3e9: push -1
        R.push(0xffffffff); // 6fa3eb: push -1
        R.push((R.edx >>> 0)); // 6fa3ed: push edx
        R.push((R.ecx >>> 0)); // 6fa3ee: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6fa3ef: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 6fa3f5: push eax
        R.push(0x1f78); // 6fa3f6: push 0x1f78
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6fa3fb: call 0x6d6f70
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa400: mov al, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fa403: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fa409: movsx eax, al
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6fa40c: lea eax, [eax + eax*2]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6fa40f: lea edx, [eax + eax*8]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx * 2 + 0xf5ca) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa412: mov bl, byte ptr [ecx + edx*2 + 0xf5ca]
        R.eax = (((R.ecx + R.edx * 2 + 0xf5ca) | 0)) | 0; // 6fa419: lea eax, [ecx + edx*2 + 0xf5ca]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6fa420: inc bl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6fa422: mov byte ptr [eax], bl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa424: mov dl, byte ptr [edi + 0x13]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6fa427: inc dl
        R.m.w8(((R.edi + 0x13) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6fa429: mov byte ptr [edi + 0x13], dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa42c: mov cl, byte ptr [esi + 1]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fa42f: mov eax, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6fa435: dec cl
        R.m.w8(((R.esi + 0x1) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6fa437: mov byte ptr [esi + 1], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa43a: mov cl, byte ptr [edi + 0x102]
        R.m.w8(((R.eax + 0x8ea7) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6fa440: mov byte ptr [eax + 0x8ea7], cl
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fa446: mov edx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa44c: mov al, byte ptr [edi + 0x103]
        R.edi = (R.pop()) | 0; // 6fa452: pop edi
        R.m.w8(((R.edx + 0x8ea8) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6fa453: mov byte ptr [edx + 0x8ea8], al
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fa459: mov ecx, dword ptr [esi + 0x19e]
        R.m.w8(((R.ecx + 0x8eb2) | 0) >>> 0, 0x7); // 6fa45f: mov byte ptr [ecx + 0x8eb2], 7
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa466: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fa469: test al, al
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fa46b: mov eax, dword ptr [esi + 0x19e]
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6fa471: sete dl
        R.m.w8(((R.eax + 0x8eae) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6fa474: mov byte ptr [eax + 0x8eae], dl
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fa47a: mov ecx, dword ptr [esi + 0x19e]
        R.esi = (R.pop()) | 0; // 6fa480: pop esi
        R.ebp = (R.pop()) | 0; // 6fa481: pop ebp
        R.m.w32(((R.ecx + 0xf582) | 0) >>> 0, 0x0); // 6fa482: mov dword ptr [ecx + 0xf582], 0
        R.ebx = (R.pop()) | 0; // 6fa48c: pop ebx
        return R.ret(5); // 6fa48d: ret 0x14
      default: throw new Error(`f_6fa250: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
