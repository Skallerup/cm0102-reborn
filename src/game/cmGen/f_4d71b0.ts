// 0x4d71b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5f0=2tc, 4d1600=6tc, 5444a0=0, 598800=5tc, 5a0590=1tc, 5b7d20=1, 600a50=5, 68d020=0t, 68d040=98t, 68d1b0=0t, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 842180=5tc, 8d1da0=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4d71b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4d71b0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4d71b0:
        R.push(0xffffffff); // 4d71b0: push -1
        R.push(0x956f16); // 4d71b2: push 0x956f16
        R.eax = (0) | 0; // 4d71b7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 4d71bd: push eax
        /* fs */ // 4d71be: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x17c, 32)) | 0; // 4d71c5: sub esp, 0x17c
        R.push((R.ebx >>> 0)); // 4d71cb: push ebx
        R.push((R.ebp >>> 0)); // 4d71cc: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x194) | 0) >>> 0)) | 0; // 4d71cd: mov ebp, dword ptr [esp + 0x194]
        R.push((R.esi >>> 0)); // 4d71d4: push esi
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 4d71d5: test ebp, ebp
        R.push((R.edi >>> 0)); // 4d71d7: push edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 4d71d8: mov dword ptr [esp + 0x14], ecx
        if (R.zf) { pc = 0x4d7752; continue; } // 4d71dc: je 0x4d7752
        pc = 0x4d71e2; continue;
      case 0x4d71e2:
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 4d71e2: mov eax, dword ptr [ebp + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d71e5: test eax, eax
        if (R.zf) { pc = 0x4d7752; continue; } // 4d71e7: je 0x4d7752
        pc = 0x4d71ed; continue;
      case 0x4d71ed:
        R.esi = (R.m.u32(((R.esp + 0x1a0) | 0) >>> 0)) | 0; // 4d71ed: mov esi, dword ptr [esp + 0x1a0]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4d71f4: test esi, esi
        if (R.zf) { pc = 0x4d7752; continue; } // 4d71f6: je 0x4d7752
        pc = 0x4d71fc; continue;
      case 0x4d71fc:
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 4d71fc: mov eax, dword ptr [esi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d7202: test eax, eax
        if (R.zf) { pc = 0x4d7752; continue; } // 4d7204: je 0x4d7752
        pc = 0x4d720a; continue;
      case 0x4d720a:
        R.push((R.esi >>> 0)); // 4d720a: push esi
        R.push((R.ebp >>> 0)); // 4d720b: push ebp
        R.m.w8(((R.esp + 0x1a) | 0) >>> 0, 0x0); // 4d720c: mov byte ptr [esp + 0x1a], 0
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 4d7211: call 0x4cf5f0
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 4d7216: lea ecx, [esp + 0x20]
        R.edi = ((R.eax >>> 0)) | 0; // 4d721a: mov edi, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 4d721c: call 0x68d020
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 4d7221: test edi, edi
        R.m.w32(((R.esp + 0x194) | 0) >>> 0, 0x0); // 4d7223: mov dword ptr [esp + 0x194], 0
        if (R.zf) { pc = 0x4d773e; continue; } // 4d722e: je 0x4d773e
        pc = 0x4d7234; continue;
      case 0x4d7234:
        R.push(0x0); // 4d7234: push 0
        R.push(0xbea); // 4d7236: push 0xbea
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 4d723b: lea ecx, [esp + 0x3c]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 4d723f: call 0x77bbe0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4d7244: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 4d7246: lea ecx, [esp + 0x34]
        R.push((R.eax >>> 0)); // 4d724a: push eax
        R.push(0x0); // 4d724b: push 0
        R.m.w8(((R.esp + 0x19c) | 0) >>> 0, 0x1); // 4d724d: mov byte ptr [esp + 0x19c], 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d7255: call 0x785790
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4d725a: mov ecx, dword ptr [ebp]
        R.push((R.ecx >>> 0)); // 4d725d: push ecx
        R.push(0x1); // 4d725e: push 1
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 4d7260: lea ecx, [esp + 0x3c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d7264: call 0x785790
        R.edx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 4d7269: mov edx, dword ptr [ebp + 4]
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 4d726c: lea ecx, [esp + 0x34]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 4d7270: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 4d7273: push eax
        R.push(0x2); // 4d7274: push 2
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d7276: call 0x785790
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 4d727b: mov ecx, dword ptr [ebp + 8]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 4d727e: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 4d7281: lea ecx, [esp + 0x34]
        R.push((R.edx >>> 0)); // 4d7285: push edx
        R.push(0x3); // 4d7286: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d7288: call 0x785790
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 4d728d: mov eax, dword ptr [ebp + 0xc]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 4d7290: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 4d7293: push ecx
        R.push(0x4); // 4d7294: push 4
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 4d7296: lea ecx, [esp + 0x3c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d729a: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 4d729f: mov edx, dword ptr [esi + 0xcf]
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 4d72a5: lea ecx, [esp + 0x34]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 4d72a9: mov eax, dword ptr [edx]
        R.push((R.eax >>> 0)); // 4d72ab: push eax
        R.push(0x5); // 4d72ac: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d72ae: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 4d72b3: mov ecx, dword ptr [esi + 0xcf]
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 4d72b9: mov edx, dword ptr [ecx + 4]
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 4d72bc: lea ecx, [esp + 0x34]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 4d72c0: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 4d72c3: push eax
        R.push(0x6); // 4d72c4: push 6
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d72c6: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 4d72cb: mov ecx, dword ptr [esi + 0xcf]
        R.edx = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 4d72d1: mov edx, dword ptr [ecx + 8]
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 4d72d4: lea ecx, [esp + 0x34]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 4d72d8: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 4d72db: push eax
        R.push(0x7); // 4d72dc: push 7
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d72de: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 4d72e3: mov ecx, dword ptr [esi + 0xcf]
        R.edx = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 4d72e9: mov edx, dword ptr [ecx + 0xc]
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 4d72ec: lea ecx, [esp + 0x34]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 4d72f0: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 4d72f3: push eax
        R.push(0x8); // 4d72f4: push 8
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d72f6: call 0x785790
        R.eax = (R.m.u32(((R.edi + 0x45) | 0) >>> 0)) | 0; // 4d72fb: mov eax, dword ptr [edi + 0x45]
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 4d72fe: lea ecx, [esp + 0x34]
        R.push((R.eax >>> 0)); // 4d7302: push eax
        R.push(0x9); // 4d7303: push 9
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d7305: call 0x785790
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d730a: mov cl, byte ptr [edi + 0x4f]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shr(((R.ecx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 4d730d: shr cl, 4
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4d7310: movsx edx, cl
        R.push((R.edx >>> 0)); // 4d7313: push edx
        R.push(0xa); // 4d7314: push 0xa
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 4d7316: lea ecx, [esp + 0x3c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d731a: call 0x785790
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 4d731f: mov eax, dword ptr [ebp + 0x61]
        R.push((R.eax >>> 0)); // 4d7322: push eax
        R.call(0x5b7d20, { n: 1, thisEcx: false, calleeClean: false }); // 4d7323: call 0x5b7d20
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4d7328: movsx ecx, ax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4d732b: add esp, 4
        R.push((R.ecx >>> 0)); // 4d732e: push ecx
        R.push(0xb); // 4d732f: push 0xb
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 4d7331: lea ecx, [esp + 0x3c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d7335: call 0x785790
        R.push(0x2); // 4d733a: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 4d733c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4d7341: add esp, 4
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 4d7344: lea ecx, [esp + 0x34]
        R.push((R.eax >>> 0)); // 4d7348: push eax
        R.push(0xc); // 4d7349: push 0xc
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d734b: call 0x785790
        R.push((R.esi >>> 0)); // 4d7350: push esi
        R.push((R.ebp >>> 0)); // 4d7351: push ebp
        R.call(0x5444a0, { n: 0, thisEcx: false, calleeClean: false }); // 4d7352: call 0x5444a0
        R.ebx = ((R.eax >>> 0)) | 0; // 4d7357: mov ebx, eax
        R.push(0x0); // 4d7359: push 0
        R.ebx = (R.neg((R.ebx >>> 0), 32)) | 0; // 4d735b: neg ebx
        R.ebx = (R.sub((R.ebx >>> 0), (R.ebx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 4d735d: sbb ebx, ebx
        R.push(0x0); // 4d735f: push 0
        R.push(0x1); // 4d7361: push 1
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 4d7363: inc ebx
        R.push(0x0); // 4d7364: push 0
        R.push((R.esi >>> 0)); // 4d7366: push esi
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.ebx >>> 0)); // 4d7367: mov dword ptr [esp + 0x4c], ebx
        R.call(0x600a50, { n: 7, thisEcx: false, calleeClean: false }); // 4d736b: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 4d7370: add esp, 0x1c
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d7373: test eax, eax
        if (R.zf) { pc = 0x4d738e; continue; } // 4d7375: je 0x4d738e
        pc = 0x4d7377; continue;
      case 0x4d7377:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 4d7377: test ebx, ebx
        if (R.zf) { pc = 0x4d7386; continue; } // 4d7379: je 0x4d7386
        pc = 0x4d737b; continue;
      case 0x4d737b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d737b: mov dl, byte ptr [edi + 0x4f]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf0, 8)) & 0xff) << 0)) | 0; // 4d737e: and dl, 0xf0
        R.sub(((R.edx >>> 0) & 0xff), 0x10, 8); // 4d7381: cmp dl, 0x10
        if (!R.zf) { pc = 0x4d738e; continue; } // 4d7384: jne 0x4d738e
        pc = 0x4d7386; continue;
      case 0x4d7386:
        R.esi = (R.m.u32(((R.ebp + 0x52) | 0) >>> 0)) | 0; // 4d7386: mov esi, dword ptr [ebp + 0x52]
        pc = 0x4d747e; continue; // 4d7389: jmp 0x4d747e
      case 0x4d738e:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4d738e: mov ecx, dword ptr [esp + 0x14]
        R.push(0x1); // 4d7392: push 1
        R.push(0x1); // 4d7394: push 1
        R.push(0x0); // 4d7396: push 0
        R.push((R.ebp >>> 0)); // 4d7398: push ebp
        R.push(0x0); // 4d7399: push 0
        R.push((R.esi >>> 0)); // 4d739b: push esi
        R.call(0x4d1600, { n: 6, thisEcx: true, calleeClean: true }); // 4d739c: call 0x4d1600
        R.push(0x29); // 4d73a1: push 0x29
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 4d73a3: mov dword ptr [esp + 0x18], eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 4d73a7: call 0x90cfc0
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 4d73ac: mov dword ptr [esp + 0x1c], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4d73b0: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 4d73b3: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.01; // 4d73b7: fmul qword ptr [0x967898]
        R.st[0] = R.st[0] + 0.8; // 4d73bd: fadd qword ptr [0x9689b0]
        R.st[0] = R.st[0] * R.m.s32(((R.esp + 0x14) | 0) >>> 0); // 4d73c3: fimul dword ptr [esp + 0x14]
        R.ftol(); // 4d73c7: call 0x945640
        R.ecx = ((R.eax >>> 0)) | 0; // 4d73cc: mov ecx, eax
        R.sub((R.ecx >>> 0), 0x2710, 32); // 4d73ce: cmp ecx, 0x2710
        if (R.cLE) { pc = 0x4d7400; continue; } // 4d73d4: jle 0x4d7400
        pc = 0x4d73d6; continue;
      case 0x4d73d6:
        R.sub((R.ecx >>> 0), 0x30d40, 32); // 4d73d6: cmp ecx, 0x30d40
        if (!R.cL) { pc = 0x4d7400; continue; } // 4d73dc: jge 0x4d7400
        pc = 0x4d73de; continue;
      case 0x4d73de:
        R.eax = (0x68db8bad) | 0; // 4d73de: mov eax, 0x68db8bad
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 4d73e3: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0xc, 32)) | 0; // 4d73e5: sar edx, 0xc
        R.eax = ((R.edx >>> 0)) | 0; // 4d73e8: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 4d73ea: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4d73ed: add edx, eax
        R.eax = (((R.edx + R.edx * 4) | 0)) | 0; // 4d73ef: lea eax, [edx + edx*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4d73f2: lea eax, [eax + eax*4]
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 4d73f5: lea esi, [eax + eax*4]
        R.esi = (((R.esi + R.esi * 4) | 0)) | 0; // 4d73f8: lea esi, [esi + esi*4]
        R.esi = (R.shl((R.esi >>> 0), 0x4, 32)) | 0; // 4d73fb: shl esi, 4
        pc = 0x4d747e; continue; // 4d73fe: jmp 0x4d747e
      case 0x4d7400:
        R.sub((R.ecx >>> 0), 0xf4240, 32); // 4d7400: cmp ecx, 0xf4240
        if (!R.cL) { pc = 0x4d742d; continue; } // 4d7406: jge 0x4d742d
        pc = 0x4d7408; continue;
      case 0x4d7408:
        R.eax = (0x14f8b589) | 0; // 4d7408: mov eax, 0x14f8b589
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 4d740d: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0xd, 32)) | 0; // 4d740f: sar edx, 0xd
        R.ecx = ((R.edx >>> 0)) | 0; // 4d7412: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 4d7414: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 4d7417: add edx, ecx
        R.eax = (((R.edx + R.edx * 4) | 0)) | 0; // 4d7419: lea eax, [edx + edx*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4d741c: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4d741f: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4d7422: lea eax, [eax + eax*4]
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 4d7425: lea esi, [eax + eax*4]
        R.esi = (R.shl((R.esi >>> 0), 0x5, 32)) | 0; // 4d7428: shl esi, 5
        pc = 0x4d747e; continue; // 4d742b: jmp 0x4d747e
      case 0x4d742d:
        R.sub((R.ecx >>> 0), 0x4c4b40, 32); // 4d742d: cmp ecx, 0x4c4b40
        R.eax = (0x431bde83) | 0; // 4d7433: mov eax, 0x431bde83
        if (!R.cL) { pc = 0x4d745d; continue; } // 4d7438: jge 0x4d745d
        pc = 0x4d743a; continue;
      case 0x4d743a:
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 4d743a: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x10, 32)) | 0; // 4d743c: sar edx, 0x10
        R.eax = ((R.edx >>> 0)) | 0; // 4d743f: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 4d7441: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4d7444: add edx, eax
        R.eax = (((R.edx + R.edx * 4) | 0)) | 0; // 4d7446: lea eax, [edx + edx*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4d7449: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4d744c: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4d744f: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4d7452: lea eax, [eax + eax*4]
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 4d7455: lea esi, [eax + eax*4]
        R.esi = (R.shl((R.esi >>> 0), 0x4, 32)) | 0; // 4d7458: shl esi, 4
        pc = 0x4d747e; continue; // 4d745b: jmp 0x4d747e
      case 0x4d745d:
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 4d745d: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x12, 32)) | 0; // 4d745f: sar edx, 0x12
        R.ecx = ((R.edx >>> 0)) | 0; // 4d7462: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 4d7464: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 4d7467: add edx, ecx
        R.eax = (((R.edx + R.edx * 4) | 0)) | 0; // 4d7469: lea eax, [edx + edx*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4d746c: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4d746f: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4d7472: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4d7475: lea eax, [eax + eax*4]
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 4d7478: lea esi, [eax + eax*4]
        R.esi = (R.shl((R.esi >>> 0), 0x6, 32)) | 0; // 4d747b: shl esi, 6
        pc = 0x4d747e; continue;
      case 0x4d747e:
        R.push((R.esi >>> 0)); // 4d747e: push esi
        R.push(0xd); // 4d747f: push 0xd
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 4d7481: lea ecx, [esp + 0x3c]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 4d7485: mov dword ptr [esp + 0x1c], esi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d7489: call 0x785790
        R.sub((R.esi >>> 0), 0x7a120, 32); // 4d748e: cmp esi, 0x7a120
        if (R.cL) { pc = 0x4d773e; continue; } // 4d7494: jl 0x4d773e
        pc = 0x4d749a; continue;
      case 0x4d749a:
        R.edx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4d749a: mov edx, dword ptr [0xde1f54]
        R.push(0x0); // 4d74a0: push 0
        R.push(0x1); // 4d74a2: push 1
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 4d74a4: lea eax, [esp + 0x28]
        R.ecx = (R.m.u32(((R.edx + 0x856) | 0) >>> 0)) | 0; // 4d74a8: mov ecx, dword ptr [edx + 0x856]
        R.push(0x1); // 4d74ae: push 1
        R.push((R.eax >>> 0)); // 4d74b0: push eax
        R.push((R.ebp >>> 0)); // 4d74b1: push ebp
        R.call(0x842180, { n: 5, thisEcx: true, calleeClean: true }); // 4d74b2: call 0x842180
        R.ecx = (R.m.u32(((R.esp + 0x22) | 0) >>> 0)) | 0; // 4d74b7: mov ecx, dword ptr [esp + 0x22]
        R.m.w32(((R.esp + 0x2a) | 0) >>> 0, (R.ecx >>> 0)); // 4d74bb: mov dword ptr [esp + 0x2a], ecx
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 4d74bf: lea ecx, [esp + 0x20]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 4d74c3: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 4d74c8: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4d74ca: test esi, esi
        if (R.zf) { pc = 0x4d75a0; continue; } // 4d74cc: je 0x4d75a0
        pc = 0x4d74d2; continue;
      case 0x4d74d2:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d74d2: mov bl, byte ptr [esp + 0x12]
        R.sub(((R.ebx >>> 0) & 0xff), 0x1e, 8); // 4d74d6: cmp bl, 0x1e
        if (!R.cL) { pc = 0x4d75a4; continue; } // 4d74d9: jge 0x4d75a4
        pc = 0x4d74df; continue;
      case 0x4d74df:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4d74df: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4d74e2: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4d74e8: add ecx, eax
        R.push(0x0); // 4d74ea: push 0
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4d74ec: lea edx, [eax + eax*8]
        R.push(0x0); // 4d74ef: push 0
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4d74f1: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4d74f4: add edx, eax
        R.push(0x1); // 4d74f6: push 1
        R.push(0x0); // 4d74f8: push 0
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 4d74fa: lea edx, [ecx + edx*4]
        R.push((R.edx >>> 0)); // 4d74fd: push edx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 4d74fe: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4d7503: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d7506: test eax, eax
        if (R.zf) { pc = 0x4d7560; continue; } // 4d7508: je 0x4d7560
        pc = 0x4d750a; continue;
      case 0x4d750a:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4d750a: mov eax, dword ptr [esi + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4d750d: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4d7513: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 4d7515: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4d7518: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4d751b: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 4d751d: lea eax, [edx + ecx*4]
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 4d7520: mov ecx, dword ptr [0xae2a38]
        R.push((R.eax >>> 0)); // 4d7526: push eax
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 4d7527: call 0x5a0590
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d752c: test eax, eax
        if (R.zf) { pc = 0x4d758b; continue; } // 4d752e: je 0x4d758b
        pc = 0x4d7530; continue;
      case 0x4d7530:
        R.push(0x0); // 4d7530: push 0
        R.push(0x1); // 4d7532: push 1
        R.push(0x0); // 4d7534: push 0
        R.push(0x0); // 4d7536: push 0
        R.push(0x0); // 4d7538: push 0
        R.ecx = ((R.eax >>> 0)) | 0; // 4d753a: mov ecx, eax
        R.call(0x598800, { n: 5, thisEcx: true, calleeClean: true }); // 4d753c: call 0x598800
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 4d7541: mov dword ptr [esp + 0x18], eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 4d7545: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.i64(((R.esp + 0x18) | 0))); // 4d7549: fild qword ptr [esp + 0x18]
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 4d754d: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.1; // 4d7551: fmul qword ptr [0x9689c0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 4d7557: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4d7559: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4d755b: test ah, 0x41
        if (R.zf) { pc = 0x4d758b; continue; } // 4d755e: je 0x4d758b
        pc = 0x4d7560; continue;
      case 0x4d7560:
        R.esi = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4d7560: mov esi, dword ptr [esi + 4]
        R.sub((R.esi >>> 0), 0xffffffff, 32); // 4d7563: cmp esi, -1
        if (R.cLE) { pc = 0x4d758b; continue; } // 4d7566: jle 0x4d758b
        pc = 0x4d7568; continue;
      case 0x4d7568:
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4d7568: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.esi + R.esi * 8) | 0)) | 0; // 4d756e: lea ecx, [esi + esi*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4d7571: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 4d7574: add ecx, esi
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 4d7576: add edx, esi
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 4d7578: lea eax, [edx + ecx*4]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4d757b: movsx ecx, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4d757e: inc bl
        R.m.w32(((R.esp + R.ecx * 4 + 0x114) | 0) >>> 0, (R.eax >>> 0)); // 4d7580: mov dword ptr [esp + ecx*4 + 0x114], eax
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 4d7587: mov byte ptr [esp + 0x12], bl
        pc = 0x4d758b; continue;
      case 0x4d758b:
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 4d758b: lea ecx, [esp + 0x20]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 4d758f: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 4d7594: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4d7596: test esi, esi
        if (!R.zf) { pc = 0x4d74d2; continue; } // 4d7598: jne 0x4d74d2
        pc = 0x4d759e; continue;
      case 0x4d759e:
        pc = 0x4d75a4; continue; // 4d759e: jmp 0x4d75a4
      case 0x4d75a0:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d75a0: mov bl, byte ptr [esp + 0x12]
        pc = 0x4d75a4; continue;
      case 0x4d75a4:
        R.edi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4d75a4: movsx edi, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4d75a7: xor al, al
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 4d75a9: mov dword ptr [esp + 0x18], edi
        R.ecx = (((R.edi + -0x1) | 0)) | 0; // 4d75ad: lea ecx, [edi - 1]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 4d75b0: test ecx, ecx
        if (R.cLE) { pc = 0x4d760f; continue; } // 4d75b2: jle 0x4d760f
        pc = 0x4d75b4; continue;
      case 0x4d75b4:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d75b4: mov cl, byte ptr [esp + 0x12]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4d75b8: mov bl, al
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4d75ba: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 4d75bc: cmp bl, cl
        if (!R.cL) { pc = 0x4d75ff; continue; } // 4d75be: jge 0x4d75ff
        pc = 0x4d75c0; continue;
      case 0x4d75c0:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4d75c0: movsx edx, al
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4d75c3: movsx ecx, bl
        R.esi = (((R.esp + R.edx * 4 + 0x114) | 0)) | 0; // 4d75c6: lea esi, [esp + edx*4 + 0x114]
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 4d75cd: sub edi, ecx
        R.eax = (((R.esp + R.ecx * 4 + 0x114) | 0)) | 0; // 4d75cf: lea eax, [esp + ecx*4 + 0x114]
        pc = 0x4d75d6; continue;
      case 0x4d75d6:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4d75d6: mov edx, dword ptr [esi]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4d75d8: mov ecx, dword ptr [eax]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4d75da: mov bp, word ptr [edx + 0x80]
        R.sub(((R.ebp >>> 0) & 0xffff), R.m.u16(((R.ecx + 0x80) | 0) >>> 0), 16); // 4d75e1: cmp bp, word ptr [ecx + 0x80]
        if (!R.cL) { pc = 0x4d75ee; continue; } // 4d75e8: jge 0x4d75ee
        pc = 0x4d75ea; continue;
      case 0x4d75ea:
        R.m.w32(((R.esi) | 0) >>> 0, (R.ecx >>> 0)); // 4d75ea: mov dword ptr [esi], ecx
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 4d75ec: mov dword ptr [eax], edx
        pc = 0x4d75ee; continue;
      case 0x4d75ee:
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 4d75ee: add eax, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 4d75f1: dec edi
        if (!R.zf) { pc = 0x4d75d6; continue; } // 4d75f2: jne 0x4d75d6
        pc = 0x4d75f4; continue;
      case 0x4d75f4:
        R.ebp = (R.m.u32(((R.esp + 0x19c) | 0) >>> 0)) | 0; // 4d75f4: mov ebp, dword ptr [esp + 0x19c]
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4d75fb: mov edi, dword ptr [esp + 0x18]
        pc = 0x4d75ff; continue;
      case 0x4d75ff:
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4d75ff: mov al, bl
        R.ecx = (((R.edi + -0x1) | 0)) | 0; // 4d7601: lea ecx, [edi - 1]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4d7604: movsx edx, al
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 4d7607: cmp edx, ecx
        if (R.cL) { pc = 0x4d75b4; continue; } // 4d7609: jl 0x4d75b4
        pc = 0x4d760b; continue;
      case 0x4d760b:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d760b: mov bl, byte ptr [esp + 0x12]
        pc = 0x4d760f; continue;
      case 0x4d760f:
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 4d760f: cmp bl, 3
        R.eax = ((R.edi >>> 0)) | 0; // 4d7612: mov eax, edi
        if (R.cL) { pc = 0x4d761b; continue; } // 4d7614: jl 0x4d761b
        pc = 0x4d7616; continue;
      case 0x4d7616:
        R.eax = (0x3) | 0; // 4d7616: mov eax, 3
        pc = 0x4d761b; continue;
      case 0x4d761b:
        R.ebx = ((R.ebx & 0xffffff00) | (((0xf) & 0xff) << 0)) | 0; // 4d761b: mov bl, 0xf
        R.push((R.eax >>> 0)); // 4d761d: push eax
        R.push(0xe); // 4d761e: push 0xe
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 4d7620: lea ecx, [esp + 0x3c]
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 4d7624: mov byte ptr [esp + 0x1c], bl
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d7628: call 0x785790
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4d762d: xor dl, dl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4d762f: mov byte ptr [esp + 0x13], dl
        pc = 0x4d7633; continue;
      case 0x4d7633:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d7633: mov al, byte ptr [esp + 0x12]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 4d7637: cmp al, 3
        R.eax = ((R.edi >>> 0)) | 0; // 4d7639: mov eax, edi
        if (R.cL) { pc = 0x4d7642; continue; } // 4d763b: jl 0x4d7642
        pc = 0x4d763d; continue;
      case 0x4d763d:
        R.eax = (0x3) | 0; // 4d763d: mov eax, 3
        pc = 0x4d7642; continue;
      case 0x4d7642:
        R.ecx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4d7642: movsx ecx, dl
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 4d7645: cmp ecx, eax
        if (!R.cL) { pc = 0x4d76d6; continue; } // 4d7647: jge 0x4d76d6
        pc = 0x4d764d; continue;
      case 0x4d764d:
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 4d764d: cmp dl, 1
        if (!R.zf) { pc = 0x4d7666; continue; } // 4d7650: jne 0x4d7666
        pc = 0x4d7652; continue;
      case 0x4d7652:
        R.eax = (R.m.u32(((R.esp + 0x118) | 0) >>> 0)) | 0; // 4d7652: mov eax, dword ptr [esp + 0x118]
        R.edx = (R.m.u32(((R.esp + 0x114) | 0) >>> 0)) | 0; // 4d7659: mov edx, dword ptr [esp + 0x114]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 4d7660: cmp eax, edx
        if (R.zf) { pc = 0x4d76ac; continue; } // 4d7662: je 0x4d76ac
        pc = 0x4d7664; continue;
      case 0x4d7664:
        pc = 0x4d7686; continue; // 4d7664: jmp 0x4d7686
      case 0x4d7666:
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 4d7666: cmp dl, 2
        if (!R.zf) { pc = 0x4d7686; continue; } // 4d7669: jne 0x4d7686
        pc = 0x4d766b; continue;
      case 0x4d766b:
        R.eax = (R.m.u32(((R.esp + 0x11c) | 0) >>> 0)) | 0; // 4d766b: mov eax, dword ptr [esp + 0x11c]
        R.edx = (R.m.u32(((R.esp + 0x114) | 0) >>> 0)) | 0; // 4d7672: mov edx, dword ptr [esp + 0x114]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 4d7679: cmp eax, edx
        if (R.zf) { pc = 0x4d76c1; continue; } // 4d767b: je 0x4d76c1
        pc = 0x4d767d; continue;
      case 0x4d767d:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x118) | 0) >>> 0), 32); // 4d767d: cmp eax, dword ptr [esp + 0x118]
        if (R.zf) { pc = 0x4d76c1; continue; } // 4d7684: je 0x4d76c1
        pc = 0x4d7686; continue;
      case 0x4d7686:
        R.ecx = (R.m.u32(((R.esp + R.ecx * 4 + 0x114) | 0) >>> 0)) | 0; // 4d7686: mov ecx, dword ptr [esp + ecx*4 + 0x114]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4d768d: mov al, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4d768f: inc bl
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 4d7691: mov edx, dword ptr [ecx]
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 4d7693: lea ecx, [esp + 0x34]
        R.push((R.edx >>> 0)); // 4d7697: push edx
        R.push((R.eax >>> 0)); // 4d7698: push eax
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d7699: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d769e: mov al, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4d76a2: inc al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4d76a4: mov byte ptr [esp + 0x13], al
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4d76a8: mov dl, al
        pc = 0x4d7633; continue; // 4d76aa: jmp 0x4d7633
      case 0x4d76ac:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 4d76ac: mov byte ptr [esp + 0x14], bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 4d76b0: sub bl, 2
        R.push(0x1); // 4d76b3: push 1
        R.push((R.ebx >>> 0)); // 4d76b5: push ebx
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 4d76b6: lea ecx, [esp + 0x3c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d76ba: call 0x785790
        pc = 0x4d76da; continue; // 4d76bf: jmp 0x4d76da
      case 0x4d76c1:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 4d76c1: mov byte ptr [esp + 0x14], bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 4d76c5: sub bl, 3
        R.push(0x2); // 4d76c8: push 2
        R.push((R.ebx >>> 0)); // 4d76ca: push ebx
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 4d76cb: lea ecx, [esp + 0x3c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d76cf: call 0x785790
        pc = 0x4d76da; continue; // 4d76d4: jmp 0x4d76da
      case 0x4d76d6:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 4d76d6: mov byte ptr [esp + 0x14], bl
        pc = 0x4d76da; continue;
      case 0x4d76da:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 4d76da: mov eax, dword ptr [esp + 0x30]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4d76de: mov ecx, dword ptr [esp + 0x14]
        R.push((R.eax >>> 0)); // 4d76e2: push eax
        R.push((R.ecx >>> 0)); // 4d76e3: push ecx
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 4d76e4: lea ecx, [esp + 0x3c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4d76e8: call 0x785790
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4d76ed: mov ecx, dword ptr [0xde1f54]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 4d76f3: test ecx, ecx
        if (R.zf) { pc = 0x4d7715; continue; } // 4d76f5: je 0x4d7715
        pc = 0x4d76f7; continue;
      case 0x4d76f7:
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 4d76f7: mov eax, dword ptr [ebp + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d76fa: test eax, eax
        if (R.zf) { pc = 0x4d7715; continue; } // 4d76fc: je 0x4d7715
        pc = 0x4d76fe; continue;
      case 0x4d76fe:
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 4d76fe: lea edx, [esp + 0x114]
        R.push(0x1e); // 4d7705: push 0x1e
        R.push((R.edx >>> 0)); // 4d7707: push edx
        R.push(0x21a); // 4d7708: push 0x21a
        R.push((R.ebp >>> 0)); // 4d770d: push ebp
        R.call(0x8d1da0, { n: 4, thisEcx: true, calleeClean: true }); // 4d770e: call 0x8d1da0
        pc = 0x4d7717; continue; // 4d7713: jmp 0x4d7717
      case 0x4d7715:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4d7715: xor al, al
        pc = 0x4d7717; continue;
      case 0x4d7717:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4d7717: test al, al
        if (R.cLE) { pc = 0x4d773e; continue; } // 4d7719: jle 0x4d773e
        pc = 0x4d771b; continue;
      case 0x4d771b:
        R.esi = (((R.esp + 0x114) | 0)) | 0; // 4d771b: lea esi, [esp + 0x114]
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4d7722: movsx edi, al
        pc = 0x4d7725; continue;
      case 0x4d7725:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4d7725: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 4d7727: lea ecx, [esp + 0x34]
        R.push((R.eax >>> 0)); // 4d772b: push eax
        R.push((R.ecx >>> 0)); // 4d772c: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 4d772d: mov ecx, dword ptr [0xb7431c]
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 4d7733: call 0x7861e0
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 4d7738: add esi, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 4d773b: dec edi
        if (!R.zf) { pc = 0x4d7725; continue; } // 4d773c: jne 0x4d7725
        pc = 0x4d773e; continue;
      case 0x4d773e:
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 4d773e: lea ecx, [esp + 0x20]
        R.m.w32(((R.esp + 0x194) | 0) >>> 0, 0xffffffff); // 4d7742: mov dword ptr [esp + 0x194], 0xffffffff
        R.call(0x68d040, { n: 98, thisEcx: true, calleeClean: false }); // 4d774d: call 0x68d040
        pc = 0x4d7752; continue;
      case 0x4d7752:
        R.ecx = (R.m.u32(((R.esp + 0x18c) | 0) >>> 0)) | 0; // 4d7752: mov ecx, dword ptr [esp + 0x18c]
        R.edi = (R.pop()) | 0; // 4d7759: pop edi
        R.esi = (R.pop()) | 0; // 4d775a: pop esi
        R.ebp = (R.pop()) | 0; // 4d775b: pop ebp
        R.ebx = (R.pop()) | 0; // 4d775c: pop ebx
        /* fs */ // 4d775d: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x188, 32)) | 0; // 4d7764: add esp, 0x188
        return R.ret(2); // 4d776a: ret 8
      default: throw new Error(`f_4d71b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
