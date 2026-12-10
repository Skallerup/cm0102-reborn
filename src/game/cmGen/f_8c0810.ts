// 0x8c0810 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 4cf5a0=1tc, 4cf5f0=2tc, 4d0c60=5c, 4d1600=6tc, 544600=2, 547d30=2, 547d60=2, 54cdb0=2tc, 598800=5tc, 5a0590=1tc, 600a50=5, 68d020=0t, 68d040=0t, 68d1b0=0t, 68d1f0=1tc, 68d2f0=1tc, 840d80=6tc, 843e10=4tc, 849ce0=4tc, 8676f0=0t, 867700=2tc, 8be300=2tc, 8bfcb0=3tc, 8c6220=3tc, 8e5680=0t, 8e5710=28t, 8e7a70=4tc, 8e7b50=5tc, 944c94=1, 944cf1=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8c0810(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8c0810;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8c0810:
        R.push(0xffffffff); // 8c0810: push -1
        R.push(0x963b73); // 8c0812: push 0x963b73
        R.eax = (0) | 0; // 8c0817: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 8c081d: push eax
        /* fs */ // 8c081e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x64, 32)) | 0; // 8c0825: sub esp, 0x64
        R.push((R.ebx >>> 0)); // 8c0828: push ebx
        R.push((R.ebp >>> 0)); // 8c0829: push ebp
        R.ebx = ((R.ecx >>> 0)) | 0; // 8c082a: mov ebx, ecx
        R.push((R.esi >>> 0)); // 8c082c: push esi
        R.push((R.edi >>> 0)); // 8c082d: push edi
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 8c082e: lea ecx, [esp + 0x30]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 8c0832: mov dword ptr [esp + 0x18], ebx
        R.call(0x8e5680, { n: 0, thisEcx: true, calleeClean: false }); // 8c0836: call 0x8e5680
        R.eax = (R.m.u32(((R.esp + 0x88) | 0) >>> 0)) | 0; // 8c083b: mov eax, dword ptr [esp + 0x88]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 8c0842: xor esi, esi
        R.ebp = (R.logic((R.ebp >>> 0) | 0xffffffff, 32)) | 0; // 8c0844: or ebp, 0xffffffff
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 8c0847: cmp eax, esi
        R.m.w32(((R.esp + 0x7c) | 0) >>> 0, (R.esi >>> 0)); // 8c0849: mov dword ptr [esp + 0x7c], esi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 8c084d: mov dword ptr [esp + 0x14], esi
        if (R.zf) { pc = 0x8c085c; continue; } // 8c0851: je 0x8c085c
        pc = 0x8c0853; continue;
      case 0x8c0853:
        R.edi = (R.m.u32(((R.esp + 0x84) | 0) >>> 0)) | 0; // 8c0853: mov edi, dword ptr [esp + 0x84]
        pc = 0x8c0896; continue; // 8c085a: jmp 0x8c0896
      case 0x8c085c:
        R.edx = (R.m.u32(((R.esp + 0x84) | 0) >>> 0)) | 0; // 8c085c: mov edx, dword ptr [esp + 0x84]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 8c0863: mov eax, dword ptr [edx]
        R.ecx = (R.m.u32(((R.eax + 0x28) | 0) >>> 0)) | 0; // 8c0865: mov ecx, dword ptr [eax + 0x28]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 8c0868: cmp ecx, ebp
        if (!R.zf) { pc = 0x8c0886; continue; } // 8c086a: jne 0x8c0886
        pc = 0x8c086c; continue;
      case 0x8c086c:
        R.m.w8(((R.eax + 0x2c) | 0) >>> 0, 0x10); // 8c086c: mov byte ptr [eax + 0x2c], 0x10
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 8c0870: mov eax, dword ptr [edx]
        R.push((R.esi >>> 0)); // 8c0872: push esi
        R.push(0x1); // 8c0873: push 1
        R.push((R.eax >>> 0)); // 8c0875: push eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 8c0876: mov ecx, ebx
        R.call(0x8c6220, { n: 3, thisEcx: true, calleeClean: true }); // 8c0878: call 0x8c6220
        R.m.w32(((R.esp + 0x7c) | 0) >>> 0, (R.ebp >>> 0)); // 8c087d: mov dword ptr [esp + 0x7c], ebp
        pc = 0x8c0f1d; continue; // 8c0881: jmp 0x8c0f1d
      case 0x8c0886:
        R.sub((R.ecx >>> 0), R.m.u32(((R.ebx + 0x10) | 0) >>> 0), 32); // 8c0886: cmp ecx, dword ptr [ebx + 0x10]
        if (!R.cL) { pc = 0x8c0893; continue; } // 8c0889: jge 0x8c0893
        pc = 0x8c088b; continue;
      case 0x8c088b:
        R.edx = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 8c088b: mov edx, dword ptr [ebx + 0xc]
        R.edi = (((R.edx + R.ecx * 4) | 0)) | 0; // 8c088e: lea edi, [edx + ecx*4]
        pc = 0x8c0896; continue; // 8c0891: jmp 0x8c0896
      case 0x8c0893:
        R.edi = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 8c0893: mov edi, dword ptr [ebx + 0xc]
        pc = 0x8c0896; continue;
      case 0x8c0896:
        R.esi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8c0896: mov esi, dword ptr [edi]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c0898: mov eax, dword ptr [esi]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 8c089a: mov dword ptr [esp + 0x30], eax
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c089e: mov ecx, dword ptr [esi + 4]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 8c08a1: mov dword ptr [esp + 0x34], ecx
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8c08a5: mov edx, dword ptr [esi + 8]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.edx >>> 0)); // 8c08a8: mov dword ptr [esp + 0x38], edx
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c08ac: mov eax, dword ptr [esi + 0xc]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 8c08af: mov dword ptr [esp + 0x3c], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c08b3: mov cl, byte ptr [esi + 0x10]
        R.m.w8(((R.esp + 0x40) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8c08b6: mov byte ptr [esp + 0x40], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c08ba: mov dl, byte ptr [esi + 0x11]
        R.eax = (((R.esi + 0x12) | 0)) | 0; // 8c08bd: lea eax, [esi + 0x12]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8c08c0: lea ecx, [esp + 0x28]
        R.push((R.eax >>> 0)); // 8c08c4: push eax
        R.push((R.ecx >>> 0)); // 8c08c5: push ecx
        R.ecx = (((R.esp + 0x4a) | 0)) | 0; // 8c08c6: lea ecx, [esp + 0x4a]
        R.m.w8(((R.esp + 0x49) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8c08ca: mov byte ptr [esp + 0x49], dl
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 8c08ce: call 0x417c10
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c08d3: mov dl, byte ptr [esi + 0x1a]
        R.m.w8(((R.esp + 0x4a) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8c08d6: mov byte ptr [esp + 0x4a], dl
        R.eax = (R.m.u32(((R.esi + 0x1b) | 0) >>> 0)) | 0; // 8c08da: mov eax, dword ptr [esi + 0x1b]
        R.m.w32(((R.esp + 0x4b) | 0) >>> 0, (R.eax >>> 0)); // 8c08dd: mov dword ptr [esp + 0x4b], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x1f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c08e1: mov cl, byte ptr [esi + 0x1f]
        R.m.w8(((R.esp + 0x4f) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8c08e4: mov byte ptr [esp + 0x4f], cl
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 8c08e8: mov edx, dword ptr [esi + 0x20]
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.edx >>> 0)); // 8c08eb: mov dword ptr [esp + 0x50], edx
        R.eax = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 8c08ef: mov eax, dword ptr [esi + 0x24]
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.eax >>> 0)); // 8c08f2: mov dword ptr [esp + 0x54], eax
        R.ecx = (R.m.u32(((R.esi + 0x28) | 0) >>> 0)) | 0; // 8c08f6: mov ecx, dword ptr [esi + 0x28]
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.ecx >>> 0)); // 8c08f9: mov dword ptr [esp + 0x58], ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c08fd: mov dl, byte ptr [esi + 0x2c]
        R.m.w8(((R.esp + 0x5c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8c0900: mov byte ptr [esp + 0x5c], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c0904: mov al, byte ptr [esi + 0x2d]
        R.m.w8(((R.esp + 0x5d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8c0907: mov byte ptr [esp + 0x5d], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c090b: mov cl, byte ptr [esi + 0x2e]
        R.m.w8(((R.esp + 0x5e) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8c090e: mov byte ptr [esp + 0x5e], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c0912: mov dl, byte ptr [esi + 0x2f]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x60) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c0915: mov al, byte ptr [esp + 0x60]
        R.m.w8(((R.esp + 0x5f) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8c0919: mov byte ptr [esp + 0x5f], dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c091d: mov cl, byte ptr [esi + 0x30]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shl(((R.ecx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 8c0920: shl cl, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sar(((R.ecx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 8c0923: sar cl, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8c0926: xor cl, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 8c0928: and cl, 0xf
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8c092b: xor al, cl
        R.m.w8(((R.esp + 0x60) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8c092d: mov byte ptr [esp + 0x60], al
        R.edx = (R.m.u32(((R.esi + 0x31) | 0) >>> 0)) | 0; // 8c0931: mov edx, dword ptr [esi + 0x31]
        R.eax = (R.m.u32(((R.esp + 0x61) | 0) >>> 0)) | 0; // 8c0934: mov eax, dword ptr [esp + 0x61]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8c0938: xor edx, eax
        R.edx = (R.logic((R.edx >>> 0) & 0xf, 32)) | 0; // 8c093a: and edx, 0xf
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 8c093d: xor eax, edx
        R.m.w32(((R.esp + 0x61) | 0) >>> 0, (R.eax >>> 0)); // 8c093f: mov dword ptr [esp + 0x61], eax
        R.eax = (((R.esi + 0x35) | 0)) | 0; // 8c0943: lea eax, [esi + 0x35]
        R.ecx = (R.m.u32(((R.esi + 0x35) | 0) >>> 0)) | 0; // 8c0946: mov ecx, dword ptr [esi + 0x35]
        R.m.w32(((R.esp + 0x65) | 0) >>> 0, (R.ecx >>> 0)); // 8c0949: mov dword ptr [esp + 0x65], ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c094d: mov dl, byte ptr [eax + 4]
        R.eax = (((R.esi + 0x3a) | 0)) | 0; // 8c0950: lea eax, [esi + 0x3a]
        R.m.w8(((R.esp + 0x69) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8c0953: mov byte ptr [esp + 0x69], dl
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c0957: mov ecx, dword ptr [eax]
        R.m.w32(((R.esp + 0x6a) | 0) >>> 0, (R.ecx >>> 0)); // 8c0959: mov dword ptr [esp + 0x6a], ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c095d: mov dl, byte ptr [eax + 4]
        R.m.w8(((R.esp + 0x6e) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8c0960: mov byte ptr [esp + 0x6e], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c0964: mov al, byte ptr [esi + 0x3f]
        R.m.w8(((R.esp + 0x6f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8c0967: mov byte ptr [esp + 0x6f], al
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 8c096b: mov eax, dword ptr [esp + 0x34]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c096f: mov cl, byte ptr [esi + 0x40]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, 0x0); // 8c0972: mov dword ptr [esp + 0x30], 0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c097a: test eax, eax
        R.m.w8(((R.esp + 0x70) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8c097c: mov byte ptr [esp + 0x70], cl
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.ebp >>> 0)); // 8c0980: mov dword ptr [esp + 0x58], ebp
        if (R.zf) { pc = 0x8c09be; continue; } // 8c0984: je 0x8c09be
        pc = 0x8c0986; continue;
      case 0x8c0986:
        R.push(0xe); // 8c0986: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8c0988: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8c098d: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 8c0990: mov dword ptr [esp + 0x20], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c0994: test eax, eax
        R.m.w8(((R.esp + 0x7c) | 0) >>> 0, 0x1); // 8c0996: mov byte ptr [esp + 0x7c], 1
        if (R.zf) { pc = 0x8c09a6; continue; } // 8c099b: je 0x8c09a6
        pc = 0x8c099d; continue;
      case 0x8c099d:
        R.ecx = ((R.eax >>> 0)) | 0; // 8c099d: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 8c099f: call 0x68d020
        pc = 0x8c09a8; continue; // 8c09a4: jmp 0x8c09a8
      case 0x8c09a6:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8c09a6: xor eax, eax
        pc = 0x8c09a8; continue;
      case 0x8c09a8:
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 8c09a8: mov dword ptr [esp + 0x34], eax
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8c09ac: mov edx, dword ptr [edi]
        R.m.w8(((R.esp + 0x7c) | 0) >>> 0, 0x0); // 8c09ae: mov byte ptr [esp + 0x7c], 0
        R.ecx = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 8c09b3: mov ecx, dword ptr [edx + 4]
        R.push((R.ecx >>> 0)); // 8c09b6: push ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 8c09b7: mov ecx, eax
        R.call(0x68d2f0, { n: 1, thisEcx: true, calleeClean: true }); // 8c09b9: call 0x68d2f0
        pc = 0x8c09be; continue;
      case 0x8c09be:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8c09be: mov ecx, dword ptr [edi]
        R.push(0x0); // 8c09c0: push 0
        R.eax = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 8c09c2: mov eax, dword ptr [ecx + 0xc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c09c5: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8c09c8: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c09cb: mov edx, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c09d1: lea eax, [eax + eax*4]
        R.ebp = (((R.edx + R.eax * 2) | 0)) | 0; // 8c09d4: lea ebp, [edx + eax*2]
        R.eax = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 8c09d7: mov eax, dword ptr [ecx + 8]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c09da: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c09e0: lea ecx, [eax + eax*8]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c09e3: add edx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8c09e5: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c09e8: add ecx, eax
        R.eax = (R.m.u32(((R.esp + 0x88) | 0) >>> 0)) | 0; // 8c09ea: mov eax, dword ptr [esp + 0x88]
        R.esi = (((R.edx + R.ecx * 4) | 0)) | 0; // 8c09f1: lea esi, [edx + ecx*4]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c09f4: mov ecx, dword ptr [eax]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 8c09f6: xor edx, edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c09f8: mov al, byte ptr [ecx + 0x11]
        R.ecx = (R.m.u32(((R.ebx + 0x856) | 0) >>> 0)) | 0; // 8c09fb: mov ecx, dword ptr [ebx + 0x856]
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 8c0a01: cmp al, 0xb
        R.edx = ((R.edx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 8c0a03: setne dl
        R.push((R.edx >>> 0)); // 8c0a06: push edx
        R.push((R.ebp >>> 0)); // 8c0a07: push ebp
        R.push((R.esi >>> 0)); // 8c0a08: push esi
        R.call(0x849ce0, { n: 4, thisEcx: true, calleeClean: true }); // 8c0a09: call 0x849ce0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c0a0e: test eax, eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 8c0a10: mov dword ptr [esp + 0x20], eax
        if (!R.zf) { pc = 0x8c0a2d; continue; } // 8c0a14: jne 0x8c0a2d
        pc = 0x8c0a16; continue;
      case 0x8c0a16:
        R.push(0x2); // 8c0a16: push 2
        R.push((R.eax >>> 0)); // 8c0a18: push eax
        R.eax = (R.m.u32(((R.esp + 0x8c) | 0) >>> 0)) | 0; // 8c0a19: mov eax, dword ptr [esp + 0x8c]
        R.ecx = ((R.ebx >>> 0)) | 0; // 8c0a20: mov ecx, ebx
        R.push((R.eax >>> 0)); // 8c0a22: push eax
        R.call(0x8bfcb0, { n: 3, thisEcx: true, calleeClean: true }); // 8c0a23: call 0x8bfcb0
        pc = 0x8c0f15; continue; // 8c0a28: jmp 0x8c0f15
      case 0x8c0a2d:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 8c0a2d: mov ecx, dword ptr [0xde1f54]
        R.push(0x1); // 8c0a33: push 1
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 8c0a35: lea edx, [esp + 0x28]
        R.push(0xffffffff); // 8c0a39: push -1
        R.ecx = (R.m.u32(((R.ecx + 0x856) | 0) >>> 0)) | 0; // 8c0a3b: mov ecx, dword ptr [ecx + 0x856]
        R.push((R.edx >>> 0)); // 8c0a41: push edx
        R.push((R.eax >>> 0)); // 8c0a42: push eax
        R.push((R.ebp >>> 0)); // 8c0a43: push ebp
        R.push((R.esi >>> 0)); // 8c0a44: push esi
        R.call(0x840d80, { n: 6, thisEcx: true, calleeClean: true }); // 8c0a45: call 0x840d80
        R.push(0x1); // 8c0a4a: push 1
        R.push(0x1); // 8c0a4c: push 1
        R.push(0x1); // 8c0a4e: push 1
        R.push(0x1); // 8c0a50: push 1
        R.push(0x0); // 8c0a52: push 0
        R.ecx = (((R.esp + 0x44) | 0)) | 0; // 8c0a54: lea ecx, [esp + 0x44]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 8c0a58: mov dword ptr [esp + 0x30], eax
        R.call(0x8e7b50, { n: 5, thisEcx: true, calleeClean: true }); // 8c0a5c: call 0x8e7b50
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8c0a61: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 8c0a65: mov eax, dword ptr [esp + 0x34]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c0a69: test eax, eax
        if (R.zf) { pc = 0x8c0b43; continue; } // 8c0a6b: je 0x8c0b43
        pc = 0x8c0a71; continue;
      case 0x8c0a71:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8c0a71: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8c0a74: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 8c0a77: mov ecx, dword ptr [esp + 0x34]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c0a7b: call 0x68d1b0
        R.ebx = ((R.eax >>> 0)) | 0; // 8c0a80: mov ebx, eax
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 8c0a82: test ebx, ebx
        if (R.zf) { pc = 0x8c0b1d; continue; } // 8c0a84: je 0x8c0b1d
        pc = 0x8c0a8a; continue;
      case 0x8c0a8a:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8c0a8a: mov eax, dword ptr [ebx]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c0a8c: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c0a92: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8c0a95: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c0a98: lea eax, [eax + eax*4]
        R.edi = (((R.ecx + R.eax * 2) | 0)) | 0; // 8c0a9b: lea edi, [ecx + eax*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c0a9e: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 8c0aa4: push edi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c0aa5: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c0aaa: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c0aac: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8c0acb; continue; } // 8c0ab1: je 0x8c0acb
        pc = 0x8c0ab3; continue;
      case 0x8c0ab3:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c0ab3: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c0ab6: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c0abc: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c0abf: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c0ac2: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c0ac4: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8c0ac6: lea eax, [ecx + edx*4]
        pc = 0x8c0acd; continue; // 8c0ac9: jmp 0x8c0acd
      case 0x8c0acb:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8c0acb: xor eax, eax
        pc = 0x8c0acd; continue;
      case 0x8c0acd:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c0acd: mov ecx, dword ptr [0xae1050]
        R.push(0x1); // 8c0ad3: push 1
        R.push(0x1); // 8c0ad5: push 1
        R.push(0x0); // 8c0ad7: push 0
        R.push((R.edi >>> 0)); // 8c0ad9: push edi
        R.push((R.eax >>> 0)); // 8c0ada: push eax
        R.push((R.esi >>> 0)); // 8c0adb: push esi
        R.call(0x4d1600, { n: 6, thisEcx: true, calleeClean: true }); // 8c0adc: call 0x4d1600
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8c0ae1: mov edx, dword ptr [esp + 0x10]
        R.ecx = (((R.eax + R.edx) | 0)) | 0; // 8c0ae5: lea ecx, [eax + edx]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8c0ae8: mov edx, dword ptr [esp + 0x1c]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 8c0aec: cmp ecx, edx
        if (R.cLE) { pc = 0x8c0b06; continue; } // 8c0aee: jle 0x8c0b06
        pc = 0x8c0af0; continue;
      case 0x8c0af0:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c0af0: mov ecx, dword ptr [esp + 0x14]
        R.push((R.ebx >>> 0)); // 8c0af4: push ebx
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c0af5: add ecx, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 8c0af7: mov dword ptr [esp + 0x18], ecx
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 8c0afb: mov ecx, dword ptr [esp + 0x38]
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 8c0aff: call 0x68d1f0
        pc = 0x8c0b0a; continue; // 8c0b04: jmp 0x8c0b0a
      case 0x8c0b06:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 8c0b06: mov dword ptr [esp + 0x10], ecx
        pc = 0x8c0b0a; continue;
      case 0x8c0b0a:
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 8c0b0a: mov ecx, dword ptr [esp + 0x34]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c0b0e: call 0x68d1b0
        R.ebx = ((R.eax >>> 0)) | 0; // 8c0b13: mov ebx, eax
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 8c0b15: test ebx, ebx
        if (!R.zf) { pc = 0x8c0a8a; continue; } // 8c0b17: jne 0x8c0a8a
        pc = 0x8c0b1d; continue;
      case 0x8c0b1d:
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 8c0b1d: mov ecx, dword ptr [esp + 0x34]
        R.sub(R.m.u16(((R.ecx) | 0) >>> 0), 0x0, 16); // 8c0b21: cmp word ptr [ecx], 0
        if (!R.zf) { pc = 0x8c0b43; continue; } // 8c0b25: jne 0x8c0b43
        pc = 0x8c0b27; continue;
      case 0x8c0b27:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8c0b27: test ecx, ecx
        R.edi = ((R.ecx >>> 0)) | 0; // 8c0b29: mov edi, ecx
        if (R.zf) { pc = 0x8c0b3b; continue; } // 8c0b2b: je 0x8c0b3b
        pc = 0x8c0b2d; continue;
      case 0x8c0b2d:
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 8c0b2d: call 0x68d040
        R.push((R.edi >>> 0)); // 8c0b32: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 8c0b33: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8c0b38: add esp, 4
        pc = 0x8c0b3b; continue;
      case 0x8c0b3b:
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, 0x0); // 8c0b3b: mov dword ptr [esp + 0x34], 0
        pc = 0x8c0b43; continue;
      case 0x8c0b43:
        R.eax = (R.m.u32(((R.esp + 0x61) | 0) >>> 0)) | 0; // 8c0b43: mov eax, dword ptr [esp + 0x61]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8c0b47: mov ecx, dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf2, 8)) & 0xff) << 0)) | 0; // 8c0b4b: and al, 0xf2
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x2, 8)) & 0xff) << 0)) | 0; // 8c0b4d: or al, 2
        R.m.w32(((R.esp + 0x61) | 0) >>> 0, (R.eax >>> 0)); // 8c0b4f: mov dword ptr [esp + 0x61], eax
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8c0b53: mov eax, dword ptr [esp + 0x1c]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 8c0b57: cmp ecx, eax
        if (R.cLE) { pc = 0x8c0e5d; continue; } // 8c0b59: jle 0x8c0e5d
        pc = 0x8c0b5f; continue;
      case 0x8c0b5f:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8c0b5f: mov ecx, dword ptr [esp + 0x20]
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8c0b63: mov edi, dword ptr [esp + 0x18]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c0b67: mov dl, byte ptr [ecx]
        R.ecx = (R.m.u32(((R.edi + 0x856) | 0) >>> 0)) | 0; // 8c0b69: mov ecx, dword ptr [edi + 0x856]
        R.sub(((R.edx >>> 0) & 0xff), 0xb, 8); // 8c0b6f: cmp dl, 0xb
        R.edx = ((R.edx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 8c0b72: setne dl
        R.push((R.edx >>> 0)); // 8c0b75: push edx
        R.push(0x1); // 8c0b76: push 1
        R.push((R.esi >>> 0)); // 8c0b78: push esi
        R.push((R.ebp >>> 0)); // 8c0b79: push ebp
        R.call(0x843e10, { n: 4, thisEcx: true, calleeClean: true }); // 8c0b7a: call 0x843e10
        R.eax = (R.m.u32(((R.esp + 0x84) | 0) >>> 0)) | 0; // 8c0b7f: mov eax, dword ptr [esp + 0x84]
        R.push(0x2); // 8c0b86: push 2
        R.push(0x0); // 8c0b88: push 0
        R.push((R.eax >>> 0)); // 8c0b8a: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 8c0b8b: mov ecx, edi
        R.call(0x8bfcb0, { n: 3, thisEcx: true, calleeClean: true }); // 8c0b8d: call 0x8bfcb0
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c0b92: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 8c0b98: push ebp
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c0b99: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c0b9e: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c0ba0: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8c0f15; continue; } // 8c0ba5: je 0x8c0f15
        pc = 0x8c0bab; continue;
      case 0x8c0bab:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c0bab: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8c0bae: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 8c0bb1: cmp cl, 5
        if (R.zf) { pc = 0x8c0f15; continue; } // 8c0bb4: je 0x8c0f15
        pc = 0x8c0bba; continue;
      case 0x8c0bba:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c0bba: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c0bbd: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c0bc3: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c0bc5: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c0bc8: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c0bcb: add edx, eax
        R.edi = (((R.ecx + R.edx * 4) | 0)) | 0; // 8c0bcd: lea edi, [ecx + edx*4]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8c0bd0: test edi, edi
        if (R.zf) { pc = 0x8c0f15; continue; } // 8c0bd2: je 0x8c0f15
        pc = 0x8c0bd8; continue;
      case 0x8c0bd8:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c0bd8: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 8c0bde: push edi
        R.push((R.ebp >>> 0)); // 8c0bdf: push ebp
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 8c0be0: call 0x4cf5f0
        R.ebx = ((R.eax >>> 0)) | 0; // 8c0be5: mov ebx, eax
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 8c0be7: test ebx, ebx
        R.m.w32(((R.esp + 0x88) | 0) >>> 0, (R.ebx >>> 0)); // 8c0be9: mov dword ptr [esp + 0x88], ebx
        if (R.zf) { pc = 0x8c0f15; continue; } // 8c0bf0: je 0x8c0f15
        pc = 0x8c0bf6; continue;
      case 0x8c0bf6:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8c0bf6: test esi, esi
        if (R.zf) { pc = 0x8c0f15; continue; } // 8c0bf8: je 0x8c0f15
        pc = 0x8c0bfe; continue;
      case 0x8c0bfe:
        R.edx = (R.m.u32(((R.ebp + 0x42) | 0) >>> 0)) | 0; // 8c0bfe: mov edx, dword ptr [ebp + 0x42]
        R.eax = (R.m.u32(((R.ebp + 0x3e) | 0) >>> 0)) | 0; // 8c0c01: mov eax, dword ptr [ebp + 0x3e]
        R.push((R.edx >>> 0)); // 8c0c04: push edx
        R.push((R.eax >>> 0)); // 8c0c05: push eax
        R.ecx = (0xae2c90) | 0; // 8c0c06: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 8c0c0b: call 0x54cdb0
        R.ecx = (((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 8c0c10: movsx ecx, byte ptr [ebp + 0x59]
        R.edx = (((R.m.u8(((R.ebp + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 8c0c14: movsx edx, byte ptr [ebp + 0x5b]
        R.ecx = (R.add((R.ecx >>> 0), 0x2a, 32)) | 0; // 8c0c18: add ecx, 0x2a
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 8c0c1b: lea ecx, [ecx + ecx*4]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 8c0c1e: add ecx, edx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 8c0c20: cmp eax, ecx
        if (R.cLE) { pc = 0x8c0f15; continue; } // 8c0c22: jle 0x8c0f15
        pc = 0x8c0c28; continue;
      case 0x8c0c28:
        R.eax = (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 8c0c28: movsx eax, word ptr [edi + 0x80]
        R.ecx = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 8c0c2f: movsx ecx, word ptr [esi + 0x80]
        R.eax = (R.add((R.eax >>> 0), 0x4e2, 32)) | 0; // 8c0c36: add eax, 0x4e2
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 8c0c3b: cmp eax, ecx
        if (R.cL) { pc = 0x8c0c63; continue; } // 8c0c3d: jl 0x8c0c63
        pc = 0x8c0c3f; continue;
      case 0x8c0c3f:
        R.push(0x0); // 8c0c3f: push 0
        R.push((R.ebp >>> 0)); // 8c0c41: push ebp
        R.call(0x544600, { n: 2, thisEcx: false, calleeClean: false }); // 8c0c42: call 0x544600
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8c0c47: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c0c4a: test eax, eax
        if (!R.zf) { pc = 0x8c0c63; continue; } // 8c0c4c: jne 0x8c0c63
        pc = 0x8c0c4e; continue;
      case 0x8c0c4e:
        R.ecx = ((R.ebx >>> 0)) | 0; // 8c0c4e: mov ecx, ebx
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 8c0c50: call 0x8676f0
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 8c0c55: test al, 8
        if (!R.zf) { pc = 0x8c0c63; continue; } // 8c0c57: jne 0x8c0c63
        pc = 0x8c0c59; continue;
      case 0x8c0c59:
        R.logic(R.m.u8(((R.ebx + 0x45) | 0) >>> 0) & 0x14, 8); // 8c0c59: test byte ptr [ebx + 0x45], 0x14
        if (R.zf) { pc = 0x8c0f15; continue; } // 8c0c5d: je 0x8c0f15
        pc = 0x8c0c63; continue;
      case 0x8c0c63:
        R.push(0x0); // 8c0c63: push 0
        R.push(0x0); // 8c0c65: push 0
        R.push(0x1); // 8c0c67: push 1
        R.push(0x0); // 8c0c69: push 0
        R.push((R.edi >>> 0)); // 8c0c6b: push edi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 8c0c6c: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c0c71: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c0c74: test eax, eax
        if (R.zf) { pc = 0x8c0c7c; continue; } // 8c0c76: je 0x8c0c7c
        pc = 0x8c0c78; continue;
      case 0x8c0c78:
        R.push(0x1); // 8c0c78: push 1
        pc = 0x8c0c7e; continue; // 8c0c7a: jmp 0x8c0c7e
      case 0x8c0c7c:
        R.push(0x0); // 8c0c7c: push 0
        pc = 0x8c0c7e; continue;
      case 0x8c0c7e:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c0c7e: mov ecx, dword ptr [0xae1050]
        R.push(0xffffffff); // 8c0c84: push -1
        R.push(0x0); // 8c0c86: push 0
        R.push((R.edi >>> 0)); // 8c0c88: push edi
        R.push((R.ebp >>> 0)); // 8c0c89: push ebp
        R.call(0x4d0c60, { n: 5, thisEcx: false, calleeClean: true }); // 8c0c8a: call 0x4d0c60
        R.esi = (R.m.u32(((R.esp + 0x88) | 0) >>> 0)) | 0; // 8c0c8f: mov esi, dword ptr [esp + 0x88]
        R.m.w32(((R.esp + 0x84) | 0) >>> 0, (R.eax >>> 0)); // 8c0c96: mov dword ptr [esp + 0x84], eax
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8c0c9d: xor bl, bl
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 8c0c9f: mov eax, dword ptr [esi + 0x45]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c0ca2: test eax, eax
        if (R.zf) { pc = 0x8c0ca8; continue; } // 8c0ca4: je 0x8c0ca8
        pc = 0x8c0ca6; continue;
      case 0x8c0ca6:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 8c0ca6: mov bl, 5
        pc = 0x8c0ca8; continue;
      case 0x8c0ca8:
        R.logic((R.eax >>> 0) & 0x101, 32); // 8c0ca8: test eax, 0x101
        if (R.zf) { pc = 0x8c0cb2; continue; } // 8c0cad: je 0x8c0cb2
        pc = 0x8c0caf; continue;
      case 0x8c0caf:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 8c0caf: add bl, 5
        pc = 0x8c0cb2; continue;
      case 0x8c0cb2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x57) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c0cb2: mov al, byte ptr [ebp + 0x57]
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 8c0cb5: cmp al, 0x14
        if (!R.zf) { pc = 0x8c0cbe; continue; } // 8c0cb7: jne 0x8c0cbe
        pc = 0x8c0cb9; continue;
      case 0x8c0cb9:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 8c0cb9: add bl, 2
        pc = 0x8c0cc4; continue; // 8c0cbc: jmp 0x8c0cc4
      case 0x8c0cbe:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8c0cbe: cmp al, 0xf
        if (R.cLE) { pc = 0x8c0cc4; continue; } // 8c0cc0: jle 0x8c0cc4
        pc = 0x8c0cc2; continue;
      case 0x8c0cc2:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8c0cc2: inc bl
        pc = 0x8c0cc4; continue;
      case 0x8c0cc4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c0cc4: mov al, byte ptr [ebp + 0x59]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 8c0cc7: cmp al, 1
        if (!R.zf) { pc = 0x8c0cd0; continue; } // 8c0cc9: jne 0x8c0cd0
        pc = 0x8c0ccb; continue;
      case 0x8c0ccb:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 8c0ccb: add bl, 3
        pc = 0x8c0ce7; continue; // 8c0cce: jmp 0x8c0ce7
      case 0x8c0cd0:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 8c0cd0: cmp al, 5
        if (!R.cL) { pc = 0x8c0cd8; continue; } // 8c0cd2: jge 0x8c0cd8
        pc = 0x8c0cd4; continue;
      case 0x8c0cd4:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8c0cd4: inc bl
        pc = 0x8c0ce7; continue; // 8c0cd6: jmp 0x8c0ce7
      case 0x8c0cd8:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 8c0cd8: cmp al, 0x14
        if (!R.zf) { pc = 0x8c0ce1; continue; } // 8c0cda: jne 0x8c0ce1
        pc = 0x8c0cdc; continue;
      case 0x8c0cdc:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0xfd, 8)) & 0xff) << 0)) | 0; // 8c0cdc: add bl, 0xfd
        pc = 0x8c0ce7; continue; // 8c0cdf: jmp 0x8c0ce7
      case 0x8c0ce1:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8c0ce1: cmp al, 0xf
        if (R.cLE) { pc = 0x8c0ce7; continue; } // 8c0ce3: jle 0x8c0ce7
        pc = 0x8c0ce5; continue;
      case 0x8c0ce5:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 8c0ce5: dec bl
        pc = 0x8c0ce7; continue;
      case 0x8c0ce7:
        R.push((R.edi >>> 0)); // 8c0ce7: push edi
        R.push((R.ebp >>> 0)); // 8c0ce8: push ebp
        R.call(0x547d60, { n: 2, thisEcx: false, calleeClean: false }); // 8c0ce9: call 0x547d60
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8c0cee: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c0cf1: test eax, eax
        if (R.zf) { pc = 0x8c0cfa; continue; } // 8c0cf3: je 0x8c0cfa
        pc = 0x8c0cf5; continue;
      case 0x8c0cf5:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0xfe, 8)) & 0xff) << 0)) | 0; // 8c0cf5: add bl, 0xfe
        pc = 0x8c0d0b; continue; // 8c0cf8: jmp 0x8c0d0b
      case 0x8c0cfa:
        R.push((R.edi >>> 0)); // 8c0cfa: push edi
        R.push((R.ebp >>> 0)); // 8c0cfb: push ebp
        R.call(0x547d30, { n: 2, thisEcx: false, calleeClean: false }); // 8c0cfc: call 0x547d30
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8c0d01: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c0d04: test eax, eax
        if (R.zf) { pc = 0x8c0d0b; continue; } // 8c0d06: je 0x8c0d0b
        pc = 0x8c0d08; continue;
      case 0x8c0d08:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 8c0d08: add bl, 2
        pc = 0x8c0d0b; continue;
      case 0x8c0d0b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c0d0b: mov al, byte ptr [ebp + 0x18]
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 8c0d0e: cmp al, 0x14
        if (!R.cL) { pc = 0x8c0d17; continue; } // 8c0d10: jge 0x8c0d17
        pc = 0x8c0d12; continue;
      case 0x8c0d12:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0xfc, 8)) & 0xff) << 0)) | 0; // 8c0d12: add bl, 0xfc
        pc = 0x8c0d1e; continue; // 8c0d15: jmp 0x8c0d1e
      case 0x8c0d17:
        R.sub(((R.eax >>> 0) & 0xff), 0x17, 8); // 8c0d17: cmp al, 0x17
        if (!R.cL) { pc = 0x8c0d1e; continue; } // 8c0d19: jge 0x8c0d1e
        pc = 0x8c0d1b; continue;
      case 0x8c0d1b:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0xfe, 8)) & 0xff) << 0)) | 0; // 8c0d1b: add bl, 0xfe
        pc = 0x8c0d1e; continue;
      case 0x8c0d1e:
        R.sub(((R.ebx >>> 0) & 0xff), 0xa, 8); // 8c0d1e: cmp bl, 0xa
        if (R.cLE) { pc = 0x8c0d2b; continue; } // 8c0d21: jle 0x8c0d2b
        pc = 0x8c0d23; continue;
      case 0x8c0d23:
        R.fpush(0.8999999761581421); // 8c0d23: fld dword ptr [0x96a32c]
        pc = 0x8c0d8a; continue; // 8c0d29: jmp 0x8c0d8a
      case 0x8c0d2b:
        R.sub(((R.ebx >>> 0) & 0xff), 0x8, 8); // 8c0d2b: cmp bl, 8
        if (R.cLE) { pc = 0x8c0d38; continue; } // 8c0d2e: jle 0x8c0d38
        pc = 0x8c0d30; continue;
      case 0x8c0d30:
        R.fpush(0.949999988079071); // 8c0d30: fld dword ptr [0x96b014]
        pc = 0x8c0d8a; continue; // 8c0d36: jmp 0x8c0d8a
      case 0x8c0d38:
        R.sub(((R.ebx >>> 0) & 0xff), 0x5, 8); // 8c0d38: cmp bl, 5
        if (R.cLE) { pc = 0x8c0d45; continue; } // 8c0d3b: jle 0x8c0d45
        pc = 0x8c0d3d; continue;
      case 0x8c0d3d:
        R.fpush(1.0); // 8c0d3d: fld dword ptr [0x968e70]
        pc = 0x8c0d8a; continue; // 8c0d43: jmp 0x8c0d8a
      case 0x8c0d45:
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 8c0d45: cmp bl, 3
        if (R.cLE) { pc = 0x8c0d52; continue; } // 8c0d48: jle 0x8c0d52
        pc = 0x8c0d4a; continue;
      case 0x8c0d4a:
        R.fpush(1.100000023841858); // 8c0d4a: fld dword ptr [0x96a33c]
        pc = 0x8c0d8a; continue; // 8c0d50: jmp 0x8c0d8a
      case 0x8c0d52:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 8c0d52: cmp bl, 1
        if (R.cLE) { pc = 0x8c0d5f; continue; } // 8c0d55: jle 0x8c0d5f
        pc = 0x8c0d57; continue;
      case 0x8c0d57:
        R.fpush(1.25); // 8c0d57: fld dword ptr [0x96b010]
        pc = 0x8c0d8a; continue; // 8c0d5d: jmp 0x8c0d8a
      case 0x8c0d5f:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 8c0d5f: test bl, bl
        if (!R.zf) { pc = 0x8c0d6b; continue; } // 8c0d61: jne 0x8c0d6b
        pc = 0x8c0d63; continue;
      case 0x8c0d63:
        R.fpush(1.75); // 8c0d63: fld dword ptr [0x96b00c]
        pc = 0x8c0d8a; continue; // 8c0d69: jmp 0x8c0d8a
      case 0x8c0d6b:
        R.sub(((R.ebx >>> 0) & 0xff), 0xfe, 8); // 8c0d6b: cmp bl, 0xfe
        if (!R.cL) { pc = 0x8c0d78; continue; } // 8c0d6e: jge 0x8c0d78
        pc = 0x8c0d70; continue;
      case 0x8c0d70:
        R.fpush(2.5); // 8c0d70: fld dword ptr [0x96b008]
        pc = 0x8c0d8a; continue; // 8c0d76: jmp 0x8c0d8a
      case 0x8c0d78:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 8c0d78: test bl, bl
        if (!R.cL) { pc = 0x8c0d84; continue; } // 8c0d7a: jge 0x8c0d84
        pc = 0x8c0d7c; continue;
      case 0x8c0d7c:
        R.fpush(2.0); // 8c0d7c: fld dword ptr [0x9689a8]
        pc = 0x8c0d8a; continue; // 8c0d82: jmp 0x8c0d8a
      case 0x8c0d84:
        R.fpush(1.5); // 8c0d84: fld dword ptr [0x96b004]
        pc = 0x8c0d8a; continue;
      case 0x8c0d8a:
        R.eax = (R.m.u32(((R.esp + 0x84) | 0) >>> 0)) | 0; // 8c0d8a: mov eax, dword ptr [esp + 0x84]
        R.sub((R.eax >>> 0), 0x7a120, 32); // 8c0d91: cmp eax, 0x7a120
        if (!R.cL) { pc = 0x8c0da7; continue; } // 8c0d96: jge 0x8c0da7
        pc = 0x8c0d98; continue;
      case 0x8c0d98:
        R.fpush(R.m.s32(((R.esp + 0x84) | 0) >>> 0)); // 8c0d98: fild dword ptr [esp + 0x84]
        R.st[0] = R.st[0] * 8.0; // 8c0d9f: fmul qword ptr [0x968f10]
        pc = 0x8c0dd7; continue; // 8c0da5: jmp 0x8c0dd7
      case 0x8c0da7:
        R.fpush(R.m.s32(((R.esp + 0x84) | 0) >>> 0)); // 8c0da7: fild dword ptr [esp + 0x84]
        R.sub((R.eax >>> 0), 0x2625a0, 32); // 8c0dae: cmp eax, 0x2625a0
        if (!R.cL) { pc = 0x8c0dc5; continue; } // 8c0db3: jge 0x8c0dc5
        pc = 0x8c0db5; continue;
      case 0x8c0db5:
        R.st[0] = R.st[0] - 500000.0; // 8c0db5: fsub dword ptr [0x96b000]
        R.st[0] = R.st[0] + R.st[0]; // 8c0dbb: fadd st(0), st(0)
        R.st[0] = R.st[0] + 2000000.0; // 8c0dbd: fadd qword ptr [0x96aff8]
        pc = 0x8c0dd7; continue; // 8c0dc3: jmp 0x8c0dd7
      case 0x8c0dc5:
        R.st[0] = R.st[0] - 2500000.0; // 8c0dc5: fsub dword ptr [0x96aff0]
        R.st[0] = R.st[0] * 1.25; // 8c0dcb: fmul qword ptr [0x968928]
        R.st[0] = R.st[0] + 6000000.0; // 8c0dd1: fadd qword ptr [0x968e90]
        pc = 0x8c0dd7; continue;
      case 0x8c0dd7:
        R.ftol(); // 8c0dd7: call 0x945640
        R.m.w32(((R.esp + 0x84) | 0) >>> 0, (R.eax >>> 0)); // 8c0ddc: mov dword ptr [esp + 0x84], eax
        R.st[0] = R.st[0] * R.m.s32(((R.esp + 0x84) | 0) >>> 0); // 8c0de3: fimul dword ptr [esp + 0x84]
        R.ftol(); // 8c0dea: call 0x945640
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8c0def: mov edx, dword ptr [esp + 0x10]
        R.ecx = ((R.eax >>> 0)) | 0; // 8c0df3: mov ecx, eax
        R.sub((R.edx >>> 0), 0x10b0760, 32); // 8c0df5: cmp edx, 0x10b0760
        R.m.w32(((R.esp + 0x84) | 0) >>> 0, (R.ecx >>> 0)); // 8c0dfb: mov dword ptr [esp + 0x84], ecx
        if (!R.cLE) { pc = 0x8c0e4a; continue; } // 8c0e02: jg 0x8c0e4a
        pc = 0x8c0e04; continue;
      case 0x8c0e04:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 8c0e04: fild dword ptr [esp + 0x10]
        R.fpush(R.m.s32(((R.esp + 0x84) | 0) >>> 0)); // 8c0e08: fild dword ptr [esp + 0x84]
        R.st[0] = R.st[0] * 1.5; // 8c0e0f: fmul qword ptr [0x968940]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 8c0e15: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8c0e17: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 8c0e19: test ah, 1
        if (!R.zf) { pc = 0x8c0e4a; continue; } // 8c0e1c: jne 0x8c0e4a
        pc = 0x8c0e1e; continue;
      case 0x8c0e1e:
        R.sub((R.edx >>> 0), 0x3d090, 32); // 8c0e1e: cmp edx, 0x3d090
        if (R.cLE) { pc = 0x8c0f15; continue; } // 8c0e24: jle 0x8c0f15
        pc = 0x8c0e2a; continue;
      case 0x8c0e2a:
        R.eax = ((R.edx >>> 0)) | 0; // 8c0e2a: mov eax, edx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 8c0e2c: cmp eax, ecx
        if (R.cLE) { pc = 0x8c0f15; continue; } // 8c0e2e: jle 0x8c0f15
        pc = 0x8c0e34; continue;
      case 0x8c0e34:
        R.edx = (((R.m.u8(((R.ebp + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 8c0e34: movsx edx, byte ptr [ebp + 0x5d]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 8c0e38: inc edx
        R.push((R.edx >>> 0)); // 8c0e39: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 8c0e3a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8c0e3f: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c0e42: test eax, eax
        if (!R.zf) { pc = 0x8c0f15; continue; } // 8c0e44: jne 0x8c0f15
        pc = 0x8c0e4a; continue;
      case 0x8c0e4a:
        R.push(0x0); // 8c0e4a: push 0
        R.push(0x800000); // 8c0e4c: push 0x800000
        R.ecx = ((R.esi >>> 0)) | 0; // 8c0e51: mov ecx, esi
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 8c0e53: call 0x867700
        pc = 0x8c0f15; continue; // 8c0e58: jmp 0x8c0f15
      case 0x8c0e5d:
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8c0e5d: sub eax, ecx
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c0e5f: mov ecx, dword ptr [esp + 0x14]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 8c0e63: cmp ecx, eax
        if (R.cL) { pc = 0x8c0e6d; continue; } // 8c0e65: jl 0x8c0e6d
        pc = 0x8c0e67; continue;
      case 0x8c0e67:
        R.ecx = ((R.eax >>> 0)) | 0; // 8c0e67: mov ecx, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 8c0e69: mov dword ptr [esp + 0x14], ecx
        pc = 0x8c0e6d; continue;
      case 0x8c0e6d:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8c0e6d: test ecx, ecx
        if (!R.cL) { pc = 0x8c0e79; continue; } // 8c0e6f: jge 0x8c0e79
        pc = 0x8c0e71; continue;
      case 0x8c0e71:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 8c0e71: mov dword ptr [esp + 0x14], 0
        pc = 0x8c0e79; continue;
      case 0x8c0e79:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c0e79: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esp + 0x4b) | 0) >>> 0)) | 0; // 8c0e7d: mov ecx, dword ptr [esp + 0x4b]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c0e81: add ecx, eax
        R.push(0x1); // 8c0e83: push 1
        R.push(0x0); // 8c0e85: push 0
        R.m.w32(((R.esp + 0x53) | 0) >>> 0, (R.ecx >>> 0)); // 8c0e87: mov dword ptr [esp + 0x53], ecx
        R.push(0x1); // 8c0e8b: push 1
        R.push(0x0); // 8c0e8d: push 0
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 8c0e8f: lea ecx, [esp + 0x40]
        R.call(0x8e7a70, { n: 4, thisEcx: true, calleeClean: true }); // 8c0e93: call 0x8e7a70
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 8c0e98: mov ecx, dword ptr [0xae2a38]
        R.push(0x0); // 8c0e9e: push 0
        R.push(0x1); // 8c0ea0: push 1
        R.push(0x0); // 8c0ea2: push 0
        R.push(0x0); // 8c0ea4: push 0
        R.push((R.ebp >>> 0)); // 8c0ea6: push ebp
        R.push((R.esi >>> 0)); // 8c0ea7: push esi
        R.edi = ((R.eax >>> 0)) | 0; // 8c0ea8: mov edi, eax
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 8c0eaa: call 0x5a0590
        R.ecx = ((R.eax >>> 0)) | 0; // 8c0eaf: mov ecx, eax
        R.call(0x598800, { n: 5, thisEcx: true, calleeClean: true }); // 8c0eb1: call 0x598800
        R.ebx = ((R.eax >>> 0)) | 0; // 8c0eb6: mov ebx, eax
        R.eax = ((R.edi >>> 0)) | 0; // 8c0eb8: mov eax, edi
        R.ecx = ((R.edx >>> 0)) | 0; // 8c0eba: mov ecx, edx
        R.edx = R.eax < 0 ? -1 : 0; // 8c0ebc: cdq 
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 8c0ebd: cmp ecx, edx
        if (!R.cLE) { pc = 0x8c0efa; continue; } // 8c0ebf: jg 0x8c0efa
        pc = 0x8c0ec1; continue;
      case 0x8c0ec1:
        if (R.cL) { pc = 0x8c0ec7; continue; } // 8c0ec1: jl 0x8c0ec7
        pc = 0x8c0ec3; continue;
      case 0x8c0ec3:
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 8c0ec3: cmp ebx, eax
        if (!R.cf) { pc = 0x8c0efa; continue; } // 8c0ec5: jae 0x8c0efa
        pc = 0x8c0ec7; continue;
      case 0x8c0ec7:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8c0ec7: mov ecx, dword ptr [esp + 0x20]
        R.sub(R.m.u8(((R.ecx) | 0) >>> 0), 0xb, 8); // 8c0ecb: cmp byte ptr [ecx], 0xb
        R.edx = ((R.edx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 8c0ece: setne dl
        R.push((R.edx >>> 0)); // 8c0ed1: push edx
        R.push(0x1); // 8c0ed2: push 1
        R.push((R.esi >>> 0)); // 8c0ed4: push esi
        R.esi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8c0ed5: mov esi, dword ptr [esp + 0x24]
        R.push((R.ebp >>> 0)); // 8c0ed9: push ebp
        R.ecx = (R.m.u32(((R.esi + 0x856) | 0) >>> 0)) | 0; // 8c0eda: mov ecx, dword ptr [esi + 0x856]
        R.call(0x843e10, { n: 4, thisEcx: true, calleeClean: true }); // 8c0ee0: call 0x843e10
        R.eax = (R.m.u32(((R.esp + 0x84) | 0) >>> 0)) | 0; // 8c0ee5: mov eax, dword ptr [esp + 0x84]
        R.push(0x2); // 8c0eec: push 2
        R.push(0x0); // 8c0eee: push 0
        R.push((R.eax >>> 0)); // 8c0ef0: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 8c0ef1: mov ecx, esi
        R.call(0x8bfcb0, { n: 3, thisEcx: true, calleeClean: true }); // 8c0ef3: call 0x8bfcb0
        pc = 0x8c0f15; continue; // 8c0ef8: jmp 0x8c0f15
      case 0x8c0efa:
        R.eax = (R.m.u32(((R.esp + 0x88) | 0) >>> 0)) | 0; // 8c0efa: mov eax, dword ptr [esp + 0x88]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c0f01: test eax, eax
        if (!R.zf) { pc = 0x8c0f15; continue; } // 8c0f03: jne 0x8c0f15
        pc = 0x8c0f05; continue;
      case 0x8c0f05:
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 8c0f05: lea ecx, [esp + 0x30]
        R.push(0x0); // 8c0f09: push 0
        R.push((R.ecx >>> 0)); // 8c0f0b: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8c0f0c: mov ecx, dword ptr [esp + 0x20]
        R.call(0x8be300, { n: 2, thisEcx: true, calleeClean: true }); // 8c0f10: call 0x8be300
        pc = 0x8c0f15; continue;
      case 0x8c0f15:
        R.m.w32(((R.esp + 0x7c) | 0) >>> 0, 0xffffffff); // 8c0f15: mov dword ptr [esp + 0x7c], 0xffffffff
        pc = 0x8c0f1d; continue;
      case 0x8c0f1d:
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 8c0f1d: lea ecx, [esp + 0x30]
        R.call(0x8e5710, { n: 28, thisEcx: true, calleeClean: false }); // 8c0f21: call 0x8e5710
        R.ecx = (R.m.u32(((R.esp + 0x74) | 0) >>> 0)) | 0; // 8c0f26: mov ecx, dword ptr [esp + 0x74]
        R.edi = (R.pop()) | 0; // 8c0f2a: pop edi
        R.esi = (R.pop()) | 0; // 8c0f2b: pop esi
        R.ebp = (R.pop()) | 0; // 8c0f2c: pop ebp
        R.ebx = (R.pop()) | 0; // 8c0f2d: pop ebx
        /* fs */ // 8c0f2e: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x70, 32)) | 0; // 8c0f35: add esp, 0x70
        return R.ret(2); // 8c0f38: ret 8
      default: throw new Error(`f_8c0810: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
