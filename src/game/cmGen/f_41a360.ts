// 0x41a360 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 419840=3tc, 41a630=2c, 4cf5a0=1tc, 544410=2, 54a110=0t, 5a5980=3tc, 600a50=5, 62bd10=3tc, 62c590=2tc, 68d0d0=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_41a360(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x41a360;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x41a360:
        R.push(0xffffffff); // 41a360: push -1
        R.push(0x953ee8); // 41a362: push 0x953ee8
        R.eax = (0) | 0; // 41a367: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 41a36d: push eax
        /* fs */ // 41a36e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x18, 32)) | 0; // 41a375: sub esp, 0x18
        R.push((R.ebp >>> 0)); // 41a378: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 41a379: mov ebp, ecx
        R.push((R.esi >>> 0)); // 41a37b: push esi
        R.push((R.edi >>> 0)); // 41a37c: push edi
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 41a37d: lea ecx, [esp + 0x18]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 41a381: call 0x54a110
        R.esi = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 41a386: mov esi, dword ptr [esp + 0x34]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x0); // 41a38a: mov dword ptr [esp + 0x2c], 0
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 41a392: test esi, esi
        if (R.zf) { pc = 0x41a60f; continue; } // 41a394: je 0x41a60f
        pc = 0x41a39a; continue;
      case 0x41a39a:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 41a39a: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41a39d: test eax, eax
        if (R.zf) { pc = 0x41a60f; continue; } // 41a39f: je 0x41a60f
        pc = 0x41a3a5; continue;
      case 0x41a3a5:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 41a3a5: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 41a3a7: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 41a3ad: cmp eax, ecx
        if (!R.cL) { pc = 0x41a60f; continue; } // 41a3af: jge 0x41a60f
        pc = 0x41a3b5; continue;
      case 0x41a3b5:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 41a3b5: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 41a3bb: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 41a3bc: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41a3c1: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 41a3c3: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x41a60f; continue; } // 41a3c8: je 0x41a60f
        pc = 0x41a3ce; continue;
      case 0x41a3ce:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 41a3ce: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 41a3d1: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 41a3d7: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 41a3d9: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 41a3dc: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 41a3df: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 41a3e1: lea eax, [edx + ecx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41a3e4: test eax, eax
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 41a3e6: mov dword ptr [esp + 0x34], eax
        if (R.zf) { pc = 0x41a60f; continue; } // 41a3ea: je 0x41a60f
        pc = 0x41a3f0; continue;
      case 0x41a3f0:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 41a3f0: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 41a3f2: mov ecx, dword ptr [ebp + 0xc]
        R.logic(R.m.u8(((R.eax + R.ecx) | 0) >>> 0) & 0x2, 8); // 41a3f5: test byte ptr [eax + ecx], 2
        if (!R.zf) { pc = 0x41a60f; continue; } // 41a3f9: jne 0x41a60f
        pc = 0x41a3ff; continue;
      case 0x41a3ff:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 41a3ff: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 41a405: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 41a406: call 0x4cf5a0
        R.edi = ((R.eax >>> 0)) | 0; // 41a40b: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 41a40d: test edi, edi
        if (R.zf) { pc = 0x41a4bb; continue; } // 41a40f: je 0x41a4bb
        pc = 0x41a415; continue;
      case 0x41a415:
        R.sub(R.m.u8(((R.edi + 0x44) | 0) >>> 0), 0x9c, 8); // 41a415: cmp byte ptr [edi + 0x44], 0x9c
        if (!R.cLE) { pc = 0x41a4bb; continue; } // 41a419: jg 0x41a4bb
        pc = 0x41a41f; continue;
      case 0x41a41f:
        R.eax = (R.m.u32(((R.edi + 0x45) | 0) >>> 0)) | 0; // 41a41f: mov eax, dword ptr [edi + 0x45]
        R.logic(((R.eax >>> 8) & 0xff) & 0x20, 8); // 41a422: test ah, 0x20
        if (R.zf) { pc = 0x41a46d; continue; } // 41a425: je 0x41a46d
        pc = 0x41a427; continue;
      case 0x41a427:
        R.edx = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 41a427: movsx edx, byte ptr [esi + 0x5b]
        R.edx = (R.add((R.edx >>> 0), 0xa, 32)) | 0; // 41a42b: add edx, 0xa
        R.push((R.edx >>> 0)); // 41a42e: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 41a42f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 41a434: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41a437: test eax, eax
        if (!R.zf) { pc = 0x41a46d; continue; } // 41a439: jne 0x41a46d
        pc = 0x41a43b; continue;
      case 0x41a43b:
        R.eax = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 41a43b: movsx eax, byte ptr [esi + 0x59]
        R.eax = (R.add((R.eax >>> 0), 0xa, 32)) | 0; // 41a43f: add eax, 0xa
        R.push((R.eax >>> 0)); // 41a442: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 41a443: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 41a448: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41a44b: test eax, eax
        if (!R.zf) { pc = 0x41a46d; continue; } // 41a44d: jne 0x41a46d
        pc = 0x41a44f; continue;
      case 0x41a44f:
        R.push((R.eax >>> 0)); // 41a44f: push eax
        R.push((R.eax >>> 0)); // 41a450: push eax
        R.push((R.esi >>> 0)); // 41a451: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 41a452: mov ecx, ebp
        R.call(0x419840, { n: 3, thisEcx: true, calleeClean: true }); // 41a454: call 0x419840
        R.edi = (R.pop()) | 0; // 41a459: pop edi
        R.esi = (R.pop()) | 0; // 41a45a: pop esi
        R.ebp = (R.pop()) | 0; // 41a45b: pop ebp
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 41a45c: mov ecx, dword ptr [esp + 0x18]
        /* fs */ // 41a460: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 41a467: add esp, 0x24
        return R.ret(1); // 41a46a: ret 4
      case 0x41a46d:
        R.eax = (R.m.u32(((R.edi + 0x45) | 0) >>> 0)) | 0; // 41a46d: mov eax, dword ptr [edi + 0x45]
        R.logic(((R.eax >>> 8) & 0xff) & 0x8, 8); // 41a470: test ah, 8
        if (R.zf) { pc = 0x41a4bb; continue; } // 41a473: je 0x41a4bb
        pc = 0x41a475; continue;
      case 0x41a475:
        R.ecx = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 41a475: movsx ecx, byte ptr [esi + 0x5b]
        R.ecx = (R.add((R.ecx >>> 0), 0xa, 32)) | 0; // 41a479: add ecx, 0xa
        R.push((R.ecx >>> 0)); // 41a47c: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 41a47d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 41a482: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41a485: test eax, eax
        if (!R.zf) { pc = 0x41a4bb; continue; } // 41a487: jne 0x41a4bb
        pc = 0x41a489; continue;
      case 0x41a489:
        R.edx = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 41a489: movsx edx, byte ptr [esi + 0x59]
        R.edx = (R.add((R.edx >>> 0), 0xa, 32)) | 0; // 41a48d: add edx, 0xa
        R.push((R.edx >>> 0)); // 41a490: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 41a491: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 41a496: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41a499: test eax, eax
        if (!R.zf) { pc = 0x41a4bb; continue; } // 41a49b: jne 0x41a4bb
        pc = 0x41a49d; continue;
      case 0x41a49d:
        R.push((R.eax >>> 0)); // 41a49d: push eax
        R.push((R.eax >>> 0)); // 41a49e: push eax
        R.push((R.esi >>> 0)); // 41a49f: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 41a4a0: mov ecx, ebp
        R.call(0x419840, { n: 3, thisEcx: true, calleeClean: true }); // 41a4a2: call 0x419840
        R.edi = (R.pop()) | 0; // 41a4a7: pop edi
        R.esi = (R.pop()) | 0; // 41a4a8: pop esi
        R.ebp = (R.pop()) | 0; // 41a4a9: pop ebp
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 41a4aa: mov ecx, dword ptr [esp + 0x18]
        /* fs */ // 41a4ae: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 41a4b5: add esp, 0x24
        return R.ret(1); // 41a4b8: ret 4
      case 0x41a4bb:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 41a4bb: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 41a4bd: mov ecx, dword ptr [ebp + 0xc]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 41a4c0: add eax, ecx
        R.push((R.ebx >>> 0)); // 41a4c2: push ebx
        R.push((R.esi >>> 0)); // 41a4c3: push esi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 41a4c4: mov bl, byte ptr [eax]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) | 0x2, 8)) & 0xff) << 0)) | 0; // 41a4c6: or bl, 2
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 41a4c9: mov byte ptr [eax], bl
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 41a4cb: mov ecx, dword ptr [0xae1050]
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 41a4d1: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41a4d6: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 41a4d8: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x41a4f7; continue; } // 41a4dd: je 0x41a4f7
        pc = 0x41a4df; continue;
      case 0x41a4df:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 41a4df: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 41a4e2: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 41a4e8: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 41a4eb: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 41a4ee: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 41a4f0: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 41a4f2: lea eax, [ecx + edx*4]
        pc = 0x41a4f9; continue; // 41a4f5: jmp 0x41a4f9
      case 0x41a4f7:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 41a4f7: xor eax, eax
        pc = 0x41a4f9; continue;
      case 0x41a4f9:
        R.push((R.eax >>> 0)); // 41a4f9: push eax
        R.push((R.esi >>> 0)); // 41a4fa: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 41a4fb: mov ecx, ebp
        R.call(0x41a630, { n: 2, thisEcx: false, calleeClean: true }); // 41a4fd: call 0x41a630
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 41a502: mov eax, dword ptr [esi]
        R.push(0xa); // 41a504: push 0xa
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 41a506: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 41a509: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 41a50c: sub edx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 41a50e: mov eax, dword ptr [0xae2d0c]
        R.edi = (((R.edx + R.eax + 0xa) | 0)) | 0; // 41a513: lea edi, [edx + eax + 0xa]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 41a517: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 41a51c: mov bl, byte ptr [edi]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 41a51e: add esp, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 41a521: add bl, al
        R.m.w8(((R.edi) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 41a523: mov byte ptr [edi], bl
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 41a525: mov ecx, dword ptr [0xb63d28]
        R.push(0x0); // 41a52b: push 0
        R.push((R.esi >>> 0)); // 41a52d: push esi
        R.call(0x62c590, { n: 2, thisEcx: true, calleeClean: true }); // 41a52e: call 0x62c590
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 41a533: mov ecx, dword ptr [esi + 0x61]
        R.edi = ((R.eax >>> 0)) | 0; // 41a536: mov edi, eax
        R.eax = (0x15) | 0; // 41a538: mov eax, 0x15
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x34) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 41a53d: movsx dx, byte ptr [ecx + 0x34]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 41a542: sub eax, edx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 41a544: lea ecx, [eax + eax*2]
        R.ebx = (((R.eax + R.ecx * 8) | 0)) | 0; // 41a547: lea ebx, [eax + ecx*8]
        R.edx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 41a54a: movsx edx, bx
        R.push((R.edx >>> 0)); // 41a54d: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 41a54e: call 0x90cfc0
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 41a553: mov ecx, dword ptr [0xb63d28]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 41a559: add esp, 4
        R.ebx = (((R.ebx + R.eax + 0x64) | 0)) | 0; // 41a55c: lea ebx, [ebx + eax + 0x64]
        R.edi = (R.sub((R.edi >>> 0), (R.ebx >>> 0), 32)) | 0; // 41a560: sub edi, ebx
        R.push(0x0); // 41a562: push 0
        R.push((R.edi >>> 0)); // 41a564: push edi
        R.push((R.esi >>> 0)); // 41a565: push esi
        R.call(0x62bd10, { n: 3, thisEcx: true, calleeClean: true }); // 41a566: call 0x62bd10
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, 0); R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 41a56b: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 41a56d: lea ecx, [esp + 0x10]
        R.push(0xae2c90); // 41a571: push 0xae2c90
        R.push((R.ecx >>> 0)); // 41a576: push ecx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 41a577: lea ecx, [esp + 0x24]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 41a57b: mov dword ptr [esp + 0x20], eax
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 41a57f: call 0x417c10
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 41a584: mov ecx, dword ptr [ebp + 4]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 41a587: lea edx, [esp + 0x18]
        R.push(0xd); // 41a58b: push 0xd
        R.push((R.edx >>> 0)); // 41a58d: push edx
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 41a58e: call 0x68d0d0
        R.edi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 41a593: mov edi, dword ptr [esp + 0x38]
        R.push(0x0); // 41a597: push 0
        R.push(0x0); // 41a599: push 0
        R.push(0x1); // 41a59b: push 1
        R.push(0x0); // 41a59d: push 0
        R.push((R.edi >>> 0)); // 41a59f: push edi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 41a5a0: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 41a5a5: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41a5a8: test eax, eax
        R.ebx = (R.pop()) | 0; // 41a5aa: pop ebx
        if (!R.zf) { pc = 0x41a60f; continue; } // 41a5ab: jne 0x41a60f
        pc = 0x41a5ad; continue;
      case 0x41a5ad:
        R.eax = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 41a5ad: mov eax, dword ptr [edi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41a5b3: test eax, eax
        if (R.zf) { pc = 0x41a60f; continue; } // 41a5b5: je 0x41a60f
        pc = 0x41a5b7; continue;
      case 0x41a5b7:
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 41a5b7: mov eax, dword ptr [eax + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41a5ba: test eax, eax
        if (R.zf) { pc = 0x41a60f; continue; } // 41a5bc: je 0x41a60f
        pc = 0x41a5be; continue;
      case 0x41a5be:
        R.eax = (((R.m.u8(((R.eax + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 41a5be: movsx eax, byte ptr [eax + 0x14]
        R.push((R.eax >>> 0)); // 41a5c2: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 41a5c3: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 41a5c8: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41a5cb: test eax, eax
        if (R.zf) { pc = 0x41a60f; continue; } // 41a5cd: je 0x41a60f
        pc = 0x41a5cf; continue;
      case 0x41a5cf:
        R.ecx = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 41a5cf: mov ecx, dword ptr [edi + 0xcf]
        R.eax = (R.m.u32(((R.ecx + 0x69) | 0) >>> 0)) | 0; // 41a5d5: mov eax, dword ptr [ecx + 0x69]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 41a5d8: mov dl, byte ptr [eax + 0x19]
        R.push((R.edx >>> 0)); // 41a5db: push edx
        R.push((R.eax >>> 0)); // 41a5dc: push eax
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 41a5dd: call 0x544410
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 41a5e2: movsx eax, al
        R.push((R.eax >>> 0)); // 41a5e5: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 41a5e6: call 0x90cfc0
        R.push(0x5); // 41a5eb: push 5
        R.edi = ((R.eax >>> 0)) | 0; // 41a5ed: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 41a5ef: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 41a5f4: add esp, 0x10
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 41a5f7: cmp edi, eax
        R.push(0x1); // 41a5f9: push 1
        if (R.cLE) { pc = 0x41a601; continue; } // 41a5fb: jle 0x41a601
        pc = 0x41a5fd; continue;
      case 0x41a5fd:
        R.push(0x1); // 41a5fd: push 1
        pc = 0x41a603; continue; // 41a5ff: jmp 0x41a603
      case 0x41a601:
        R.push(0x2); // 41a601: push 2
        pc = 0x41a603; continue;
      case 0x41a603:
        R.ecx = (R.m.u32(((0xae2a3c) | 0) >>> 0)) | 0; // 41a603: mov ecx, dword ptr [0xae2a3c]
        R.push((R.esi >>> 0)); // 41a609: push esi
        R.call(0x5a5980, { n: 3, thisEcx: true, calleeClean: true }); // 41a60a: call 0x5a5980
        pc = 0x41a60f; continue;
      case 0x41a60f:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 41a60f: mov ecx, dword ptr [esp + 0x24]
        R.edi = (R.pop()) | 0; // 41a613: pop edi
        R.esi = (R.pop()) | 0; // 41a614: pop esi
        R.ebp = (R.pop()) | 0; // 41a615: pop ebp
        /* fs */ // 41a616: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 41a61d: add esp, 0x24
        return R.ret(1); // 41a620: ret 4
      default: throw new Error(`f_41a360: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
