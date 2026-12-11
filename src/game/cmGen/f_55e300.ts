// 0x55e300 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 5487b0=1, 54a110=0t, 54cdb0=2tc, 556940=2tc, 556d00=2tc, 557280=3c, 600a50=5, 669bd0=3, 758de0=6c, 7e82e0=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_55e300(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x55e300;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x55e300:
        R.push(0xffffffff); // 55e300: push -1
        R.push(0x957ff8); // 55e302: push 0x957ff8
        R.eax = (0) | 0; // 55e307: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 55e30d: push eax
        /* fs */ // 55e30e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x2c, 32)) | 0; // 55e315: sub esp, 0x2c
        R.push((R.ebx >>> 0)); // 55e318: push ebx
        R.push((R.esi >>> 0)); // 55e319: push esi
        R.push((R.edi >>> 0)); // 55e31a: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 55e31b: mov edi, ecx
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 55e31d: lea ecx, [esp + 0x1c]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 55e321: call 0x54a110
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 55e326: xor ebx, ebx
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 55e328: lea ecx, [esp + 0x14]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.ebx >>> 0)); // 55e32c: mov dword ptr [esp + 0x40], ebx
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 55e330: call 0x54a110
        R.esi = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 55e335: mov esi, dword ptr [esp + 0x48]
        R.m.w8(((R.esp + 0x40) | 0) >>> 0, 0x1); // 55e339: mov byte ptr [esp + 0x40], 1
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55e33e: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 55e340: lea ecx, [eax + eax*4]
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 55e343: lea ecx, [eax + ecx*2]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 55e346: lea edx, [ecx + ecx*4]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 55e349: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.ecx + R.edx * 2) | 0)) | 0; // 55e34f: lea edx, [ecx + edx*2]
        R.ecx = ((R.ecx & 0xffffff00) | (((0xc) & 0xff) << 0)) | 0; // 55e352: mov cl, 0xc
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 55e354: mov dword ptr [esp + 0xc], edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55e358: mov dl, byte ptr [esi + 0x2e]
        R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 55e35b: cmp dl, cl
        if (R.zf) { pc = 0x55e37a; continue; } // 55e35d: je 0x55e37a
        pc = 0x55e35f; continue;
      case 0x55e35f:
        R.sub(R.m.u8(((R.esi + 0x2f) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 55e35f: cmp byte ptr [esi + 0x2f], cl
        if (R.zf) { pc = 0x55e37a; continue; } // 55e362: je 0x55e37a
        pc = 0x55e364; continue;
      case 0x55e364:
        R.edi = (R.pop()) | 0; // 55e364: pop edi
        R.esi = (R.pop()) | 0; // 55e365: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55e366: xor eax, eax
        R.ebx = (R.pop()) | 0; // 55e368: pop ebx
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 55e369: mov ecx, dword ptr [esp + 0x2c]
        /* fs */ // 55e36d: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x38, 32)) | 0; // 55e374: add esp, 0x38
        return R.ret(3); // 55e377: ret 0xc
      case 0x55e37a:
        R.ecx = (((R.eax * 8) | 0)) | 0; // 55e37a: lea ecx, [eax*8]
        R.push((R.ebp >>> 0)); // 55e381: push ebp
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 55e382: sub ecx, eax
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, 0x4); // 55e384: mov dword ptr [esp + 0x4c], 4
        R.ebp = (((R.eax + R.ecx * 4) | 0)) | 0; // 55e38c: lea ebp, [eax + ecx*4]
        R.eax = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 55e38f: mov eax, dword ptr [edi + 0x14]
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 55e392: add ebp, eax
        pc = 0x55e394; continue;
      case 0x55e394:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55e394: mov al, byte ptr [ebp]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 55e397: cmp al, 0xff
        if (R.zf) { pc = 0x55e3c5; continue; } // 55e399: je 0x55e3c5
        pc = 0x55e39b; continue;
      case 0x55e39b:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 55e39b: movsx edx, al
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 55e39e: mov eax, dword ptr [edi]
        R.push((R.ebx >>> 0)); // 55e3a0: push ebx
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 55e3a1: mov ecx, dword ptr [eax + edx*4]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55e3a4: mov edx, dword ptr [esi]
        R.push((R.edx >>> 0)); // 55e3a6: push edx
        R.call(0x7e82e0, { n: 2, thisEcx: true, calleeClean: true }); // 55e3a7: call 0x7e82e0
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 55e3ac: cmp eax, ebx
        if (R.zf) { pc = 0x55e3c5; continue; } // 55e3ae: je 0x55e3c5
        pc = 0x55e3b0; continue;
      case 0x55e3b0:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 55e3b0: mov ax, word ptr [eax + 6]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 55e3b4: cmp ax, 0xffff
        if (R.cLE) { pc = 0x55e3c5; continue; } // 55e3b8: jle 0x55e3c5
        pc = 0x55e3ba; continue;
      case 0x55e3ba:
        R.push((R.eax >>> 0)); // 55e3ba: push eax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55e3bb: mov eax, dword ptr [esi]
        R.push((R.eax >>> 0)); // 55e3bd: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 55e3be: mov ecx, edi
        R.call(0x556d00, { n: 2, thisEcx: true, calleeClean: true }); // 55e3c0: call 0x556d00
        pc = 0x55e3c5; continue;
      case 0x55e3c5:
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 55e3c5: mov eax, dword ptr [esp + 0x4c]
        R.ebp = (R.add((R.ebp >>> 0), 0x5, 32)) | 0; // 55e3c9: add ebp, 5
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 55e3cc: dec eax
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.eax >>> 0)); // 55e3cd: mov dword ptr [esp + 0x4c], eax
        if (!R.zf) { pc = 0x55e394; continue; } // 55e3d1: jne 0x55e394
        pc = 0x55e3d3; continue;
      case 0x55e3d3:
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 55e3d3: lea ecx, [esp + 0x2c]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 55e3d7: call 0x54a110
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 55e3dc: mov ebp, dword ptr [esp + 0x10]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 55e3e0: lea ecx, [esp + 0x18]
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, 0xff); // 55e3e4: mov byte ptr [esp + 0x28], 0xff
        R.m.w16(((R.esp + 0x2a) | 0) >>> 0, 0x5a); // 55e3e9: mov word ptr [esp + 0x2a], 0x5a
        R.eax = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 55e3f0: mov eax, dword ptr [ebp + 0x39]
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 55e3f3: lea edx, [esp + 0x20]
        R.push((R.ecx >>> 0)); // 55e3f7: push ecx
        R.push((R.edx >>> 0)); // 55e3f8: push edx
        R.push((R.eax >>> 0)); // 55e3f9: push eax
        R.m.w8(((R.esp + 0x50) | 0) >>> 0, 0x2); // 55e3fa: mov byte ptr [esp + 0x50], 2
        R.call(0x669bd0, { n: 3, thisEcx: false, calleeClean: false }); // 55e3ff: call 0x669bd0
        R.ecx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 55e404: mov ecx, dword ptr [0xae2c94]
        R.edx = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 55e40a: mov edx, dword ptr [0xae2c90]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 55e410: add esp, 0xc
        R.push((R.ecx >>> 0)); // 55e413: push ecx
        R.push((R.edx >>> 0)); // 55e414: push edx
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 55e415: lea ecx, [esp + 0x20]
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 55e419: call 0x54cdb0
        R.sub((R.eax >>> 0), 0x50, 32); // 55e41e: cmp eax, 0x50
        if (!R.cL) { pc = 0x55e42a; continue; } // 55e421: jge 0x55e42a
        pc = 0x55e423; continue;
      case 0x55e423:
        R.m.w16(((R.esp + 0x2a) | 0) >>> 0, 0xb4); // 55e423: mov word ptr [esp + 0x2a], 0xb4
        pc = 0x55e42a; continue;
      case 0x55e42a:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 55e42a: lea eax, [esp + 0x10]
        R.push(0xae2c90); // 55e42e: push 0xae2c90
        R.push((R.eax >>> 0)); // 55e433: push eax
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 55e434: lea ecx, [esp + 0x34]
        R.m.w8(((R.esp + 0x31) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 55e438: mov byte ptr [esp + 0x31], bl
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 55e43c: call 0x417c10
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x3b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55e441: mov al, byte ptr [esp + 0x3b]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x48) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55e445: mov cl, byte ptr [esi + 0x48]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x2, 8)) & 0xff) << 0)) | 0; // 55e448: or al, 2
        R.sub(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 55e44a: cmp cl, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 55e44c: sete cl
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55e44f: mov edx, dword ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x1, 8)) & 0xff) << 0)) | 0; // 55e451: and cl, 1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shl(((R.ecx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 55e454: shl cl, 2
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfb, 8)) & 0xff) << 0)) | 0; // 55e457: and al, 0xfb
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, 0x3); // 55e459: mov byte ptr [esp + 0x38], 3
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 55e45e: or cl, al
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 55e460: mov eax, dword ptr [edi]
        R.m.w16(((R.esp + 0x39) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 55e462: mov word ptr [esp + 0x39], bx
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, 0xff); // 55e467: mov byte ptr [esp + 0x34], 0xff
        R.m.w8(((R.esp + 0x35) | 0) >>> 0, 0xff); // 55e46c: mov byte ptr [esp + 0x35], 0xff
        R.m.w8(((R.esp + 0x36) | 0) >>> 0, 0xff); // 55e471: mov byte ptr [esp + 0x36], 0xff
        R.m.w8(((R.esp + 0x37) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 55e476: mov byte ptr [esp + 0x37], bl
        R.m.w8(((R.esp + 0x3b) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 55e47a: mov byte ptr [esp + 0x3b], cl
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 55e47e: mov ecx, dword ptr [eax]
        R.push(0x1); // 55e480: push 1
        R.push((R.edx >>> 0)); // 55e482: push edx
        R.call(0x7e82e0, { n: 2, thisEcx: true, calleeClean: true }); // 55e483: call 0x7e82e0
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55e488: mov edx, dword ptr [esi]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 55e48a: lea ecx, [esp + 0x28]
        R.push((R.ecx >>> 0)); // 55e48e: push ecx
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 55e48f: mov ecx, dword ptr [0xae28f0]
        R.push((R.edx >>> 0)); // 55e495: push edx
        R.call(0x556940, { n: 2, thisEcx: true, calleeClean: true }); // 55e496: call 0x556940
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55e49b: mov esi, dword ptr [esi]
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 55e49d: mov eax, dword ptr [esp + 0x50]
        R.push((R.eax >>> 0)); // 55e4a1: push eax
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 55e4a2: lea ecx, [esp + 0x2c]
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 55e4a6: lea edx, [esi + esi*4]
        R.push((R.ecx >>> 0)); // 55e4a9: push ecx
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 55e4aa: mov ecx, dword ptr [0xae23bc]
        R.eax = (((R.esi + R.edx * 2) | 0)) | 0; // 55e4b0: lea eax, [esi + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 55e4b3: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 55e4b6: lea edx, [ecx + eax*2]
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 55e4b9: mov ecx, dword ptr [0xae28f0]
        R.push((R.edx >>> 0)); // 55e4bf: push edx
        R.call(0x557280, { n: 3, thisEcx: false, calleeClean: true }); // 55e4c0: call 0x557280
        R.esi = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 55e4c5: mov esi, dword ptr [ebp + 0x39]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 55e4c8: cmp esi, ebx
        if (R.zf) { pc = 0x55e5d6; continue; } // 55e4ca: je 0x55e5d6
        pc = 0x55e4d0; continue;
      case 0x55e4d0:
        R.sub(R.m.u16(((R.esi + 0x80) | 0) >>> 0), 0x1482, 16); // 55e4d0: cmp word ptr [esi + 0x80], 0x1482
        if (R.cLE) { pc = 0x55e5d6; continue; } // 55e4d9: jle 0x55e5d6
        pc = 0x55e4df; continue;
      case 0x55e4df:
        R.sub(R.m.u32(((R.esi + 0xcf) | 0) >>> 0), (R.ebx >>> 0), 32); // 55e4df: cmp dword ptr [esi + 0xcf], ebx
        if (R.zf) { pc = 0x55e5d6; continue; } // 55e4e5: je 0x55e5d6
        pc = 0x55e4eb; continue;
      case 0x55e4eb:
        R.push((R.ebx >>> 0)); // 55e4eb: push ebx
        R.push((R.ebx >>> 0)); // 55e4ec: push ebx
        R.push(0x1); // 55e4ed: push 1
        R.push((R.ebx >>> 0)); // 55e4ef: push ebx
        R.push((R.esi >>> 0)); // 55e4f0: push esi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 55e4f1: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 55e4f6: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55e4f9: test eax, eax
        if (!R.zf) { pc = 0x55e5d6; continue; } // 55e4fb: jne 0x55e5d6
        pc = 0x55e501; continue;
      case 0x55e501:
        R.push((R.esi >>> 0)); // 55e501: push esi
        R.call(0x5487b0, { n: 1, thisEcx: false, calleeClean: false }); // 55e502: call 0x5487b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55e507: add esp, 4
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 55e50a: test al, al
        if (R.zf) { pc = 0x55e5d6; continue; } // 55e50c: je 0x55e5d6
        pc = 0x55e512; continue;
      case 0x55e512:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55e512: mov eax, dword ptr [esi]
        R.edx = (R.m.u32(((0xae2d14) | 0) >>> 0)) | 0; // 55e514: mov edx, dword ptr [0xae2d14]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 55e51a: lea ecx, [eax + eax*2]
        R.sub(R.m.u8(((R.edx + R.ecx * 2 + 0x4) | 0) >>> 0), 0xfd, 8); // 55e51d: cmp byte ptr [edx + ecx*2 + 4], 0xfd
        if (!R.cL) { pc = 0x55e5d6; continue; } // 55e522: jge 0x55e5d6
        pc = 0x55e528; continue;
      case 0x55e528:
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 55e528: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 55e52b: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 55e52e: mov eax, dword ptr [0xb67a44]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 55e533: mov ecx, dword ptr [eax]
        R.sub(R.m.u16(((R.edx + R.ecx + 0x6) | 0) >>> 0), 0x109a, 16); // 55e535: cmp word ptr [edx + ecx + 6], 0x109a
        if (!R.cL) { pc = 0x55e5d6; continue; } // 55e53c: jge 0x55e5d6
        pc = 0x55e542; continue;
      case 0x55e542:
        R.push(0x14); // 55e542: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 55e544: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55e549: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55e54c: test eax, eax
        if (!R.zf) { pc = 0x55e55d; continue; } // 55e54e: jne 0x55e55d
        pc = 0x55e550; continue;
      case 0x55e550:
        R.edx = (R.m.u32(((R.esp + 0x2a) | 0) >>> 0)) | 0; // 55e550: mov edx, dword ptr [esp + 0x2a]
        R.push(0xffffffff); // 55e554: push -1
        R.push((R.edx >>> 0)); // 55e556: push edx
        R.push(0xffffffff); // 55e557: push -1
        R.push(0x1); // 55e559: push 1
        pc = 0x55e5c9; continue; // 55e55b: jmp 0x55e5c9
      case 0x55e55d:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55e55d: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 55e55f: mov ecx, dword ptr [esi + 0xcf]
        R.edi = (R.m.u32(((0xae2d14) | 0) >>> 0)) | 0; // 55e565: mov edi, dword ptr [0xae2d14]
        R.ebx = (0xa) | 0; // 55e56b: mov ebx, 0xa
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x5a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55e570: mov dl, byte ptr [ecx + 0x5a]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 55e573: lea eax, [eax + eax*2]
        R.eax = (((R.m.u8(((R.edi + R.eax * 2 + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 55e576: movsx eax, byte ptr [edi + eax*2 + 4]
        R.edi = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 55e57b: movsx edi, dl
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 55e57e: add eax, edi
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 55e580: cmp eax, ebx
        if (!R.cL) { pc = 0x55e5a3; continue; } // 55e582: jge 0x55e5a3
        pc = 0x55e584; continue;
      case 0x55e584:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55e584: mov cl, byte ptr [ecx + 0x5b]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 55e587: add cl, dl
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 55e589: movsx edx, cl
        R.push((R.edx >>> 0)); // 55e58c: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 55e58d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55e592: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55e595: test eax, eax
        if (!R.zf) { pc = 0x55e5a3; continue; } // 55e597: jne 0x55e5a3
        pc = 0x55e599; continue;
      case 0x55e599:
        R.push(0xffffffff); // 55e599: push -1
        R.push(0xffffffff); // 55e59b: push -1
        R.push(0xffffffff); // 55e59d: push -1
        R.push(0x3); // 55e59f: push 3
        pc = 0x55e5c9; continue; // 55e5a1: jmp 0x55e5c9
      case 0x55e5a3:
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 55e5a3: mov eax, dword ptr [esi + 0xcf]
        R.sub(R.m.u8(((R.eax + 0x5a) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 55e5a9: cmp byte ptr [eax + 0x5a], bl
        if (R.cLE) { pc = 0x55e5d6; continue; } // 55e5ac: jle 0x55e5d6
        pc = 0x55e5ae; continue;
      case 0x55e5ae:
        R.sub(R.m.u8(((R.eax + 0x57) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 55e5ae: cmp byte ptr [eax + 0x57], bl
        if (R.cLE) { pc = 0x55e5d6; continue; } // 55e5b1: jle 0x55e5d6
        pc = 0x55e5b3; continue;
      case 0x55e5b3:
        R.push(0x14); // 55e5b3: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 55e5b5: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55e5ba: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55e5bd: test eax, eax
        if (!R.zf) { pc = 0x55e5d6; continue; } // 55e5bf: jne 0x55e5d6
        pc = 0x55e5c1; continue;
      case 0x55e5c1:
        R.push(0xffffffff); // 55e5c1: push -1
        R.push(0xffffffff); // 55e5c3: push -1
        R.push(0xffffffff); // 55e5c5: push -1
        R.push(0x2); // 55e5c7: push 2
        pc = 0x55e5c9; continue;
      case 0x55e5c9:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 55e5c9: mov ecx, dword ptr [0xb6b7c8]
        R.push((R.ebp >>> 0)); // 55e5cf: push ebp
        R.push((R.esi >>> 0)); // 55e5d0: push esi
        R.call(0x758de0, { n: 6, thisEcx: false, calleeClean: true }); // 55e5d1: call 0x758de0
        pc = 0x55e5d6; continue;
      case 0x55e5d6:
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 55e5d6: mov ecx, dword ptr [esp + 0x3c]
        R.ebp = (R.pop()) | 0; // 55e5da: pop ebp
        R.edi = (R.pop()) | 0; // 55e5db: pop edi
        R.esi = (R.pop()) | 0; // 55e5dc: pop esi
        R.eax = (0x1) | 0; // 55e5dd: mov eax, 1
        R.ebx = (R.pop()) | 0; // 55e5e2: pop ebx
        /* fs */ // 55e5e3: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x38, 32)) | 0; // 55e5ea: add esp, 0x38
        return R.ret(3); // 55e5ed: ret 0xc
      default: throw new Error(`f_55e300: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
