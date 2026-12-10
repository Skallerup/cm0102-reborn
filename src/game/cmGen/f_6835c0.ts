// 0x6835c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 549ef0=2tc, 54a110=0t, 5aa680=2tc, 5e8290=0, 6844b0=2c, 685640=1tc, 686a70=1tc, 68a030=7, 85c260=3tc, 90d130=0, 944c94=1, 944c9f=0, 944cf1=1, 944cff=5t, 9462bb=4c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6835c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6835c0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x6835c0:
        R.push(0xffffffff); // 6835c0: push -1
        R.push(0x95c981); // 6835c2: push 0x95c981
        R.eax = (0) | 0; // 6835c7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 6835cd: push eax
        /* fs */ // 6835ce: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x284, 32)) | 0; // 6835d5: sub esp, 0x284
        R.push((R.ebx >>> 0)); // 6835db: push ebx
        R.push((R.ebp >>> 0)); // 6835dc: push ebp
        R.push((R.esi >>> 0)); // 6835dd: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6835de: mov esi, ecx
        R.push((R.edi >>> 0)); // 6835e0: push edi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0xffffffff); // 6835e1: mov dword ptr [esp + 0x18], 0xffffffff
        R.eax = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 6835e9: movsx eax, word ptr [esi + 0x3e]
        R.ebx = ((R.eax >>> 0)) | 0; // 6835ed: mov ebx, eax
        R.ebx = (R.logic((R.ebx >>> 0) & 0x80000001, 32)) | 0; // 6835ef: and ebx, 0x80000001
        if (!R.sf) { pc = 0x6835fc; continue; } // 6835f5: jns 0x6835fc
        pc = 0x6835f7; continue;
      case 0x6835f7:
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 6835f7: dec ebx
        R.ebx = (R.logic((R.ebx >>> 0) | 0xfffffffe, 32)) | 0; // 6835f8: or ebx, 0xfffffffe
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 6835fb: inc ebx
        pc = 0x6835fc; continue;
      case 0x6835fc:
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 6835fc: add ebx, eax
        R.ecx = (((R.esp + 0x84) | 0)) | 0; // 6835fe: lea ecx, [esp + 0x84]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebx >>> 0)); // 683605: mov dword ptr [esp + 0x24], ebx
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 683609: xor ebp, ebp
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, 0x0); // 68360b: mov byte ptr [esp + 0x17], 0
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 683610: call 0x54a110
        R.eax = (((R.ebx * 4 + 0x4) | 0)) | 0; // 683615: lea eax, [ebx*4 + 4]
        R.m.w32(((R.esp + 0x29c) | 0) >>> 0, (R.ebp >>> 0)); // 68361c: mov dword ptr [esp + 0x29c], ebp
        R.push((R.eax >>> 0)); // 683623: push eax
        R.m.w32(((R.esi + 0xdd) | 0) >>> 0, (R.ebp >>> 0)); // 683624: mov dword ptr [esi + 0xdd], ebp
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 68362a: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68362f: add esp, 4
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 683632: cmp eax, ebp
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 683634: mov dword ptr [esp + 0x10], eax
        if (!R.zf) { pc = 0x6836a3; continue; } // 683638: jne 0x6836a3
        pc = 0x68363a; continue;
      case 0x68363a:
        R.ecx = (((R.esp + 0x94) | 0)) | 0; // 68363a: lea ecx, [esp + 0x94]
        R.edx = (((R.esp + 0x194) | 0)) | 0; // 683641: lea edx, [esp + 0x194]
        R.push((R.ecx >>> 0)); // 683648: push ecx
        R.push((R.edx >>> 0)); // 683649: push edx
        R.push((R.ebp >>> 0)); // 68364a: push ebp
        R.push((R.ebp >>> 0)); // 68364b: push ebp
        R.push(0x9f15f4); // 68364c: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 683651: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 683656: add esp, 0x14
        R.eax = (((R.esp + 0x94) | 0)) | 0; // 683659: lea eax, [esp + 0x94]
        R.ecx = (((R.esp + 0x194) | 0)) | 0; // 683660: lea ecx, [esp + 0x194]
        R.push(0x3fc); // 683667: push 0x3fc
        R.push((R.eax >>> 0)); // 68366c: push eax
        R.push((R.ecx >>> 0)); // 68366d: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 68366e: call 0x90d130
        R.push((R.eax >>> 0)); // 683673: push eax
        R.push(0x9870e8); // 683674: push 0x9870e8
        R.push(0xae24d0); // 683679: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 68367e: call 0x944c9f
        R.push((R.ebp >>> 0)); // 683683: push ebp
        R.push(0xae24d0); // 683684: push 0xae24d0
        R.push(0x9870e0); // 683689: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 68368e: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 683693: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 683696: mov dword ptr [0xb67a34], ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 68369c: xor eax, eax
        pc = 0x683ec7; continue; // 68369e: jmp 0x683ec7
      case 0x6836a3:
        R.edi = (0x1) | 0; // 6836a3: mov edi, 1
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 6836a8: cmp ebx, edi
        if (R.cL) { pc = 0x6836dc; continue; } // 6836aa: jl 0x6836dc
        pc = 0x6836ac; continue;
      case 0x6836ac:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6836ac: mov edx, dword ptr [esp + 0x10]
        R.ebp = (((R.edx + 0x4) | 0)) | 0; // 6836b0: lea ebp, [edx + 4]
        pc = 0x6836b3; continue;
      case 0x6836b3:
        R.eax = (((R.ebx * 4) | 0)) | 0; // 6836b3: lea eax, [ebx*4]
        R.push((R.eax >>> 0)); // 6836ba: push eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 6836bb: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6836c0: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6836c3: test eax, eax
        if (R.zf) { pc = 0x68385a; continue; } // 6836c5: je 0x68385a
        pc = 0x6836cb; continue;
      case 0x6836cb:
        R.m.w32(((R.ebp) | 0) >>> 0, (R.eax >>> 0)); // 6836cb: mov dword ptr [ebp], eax
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 6836ce: inc edi
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 6836cf: add ebp, 4
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 6836d2: cmp edi, ebx
        if (R.cLE) { pc = 0x6836b3; continue; } // 6836d4: jle 0x6836b3
        pc = 0x6836d6; continue;
      case 0x6836d6:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6836d6: mov eax, dword ptr [esp + 0x10]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6836da: xor ebp, ebp
        pc = 0x6836dc; continue;
      case 0x6836dc:
        R.push((R.ebx >>> 0)); // 6836dc: push ebx
        R.push((R.eax >>> 0)); // 6836dd: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 6836de: mov ecx, esi
        R.call(0x6844b0, { n: 2, thisEcx: false, calleeClean: true }); // 6836e0: call 0x6844b0
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 6836e5: mov eax, dword ptr [esi + 4]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 6836e8: cmp eax, ebp
        if (R.zf) { pc = 0x683700; continue; } // 6836ea: je 0x683700
        pc = 0x6836ec; continue;
      case 0x6836ec:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6836ec: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf79c) | 0) >>> 0)) | 0; // 6836ee: mov ecx, dword ptr [0x9cf79c]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6836f4: cmp eax, ecx
        if (R.zf) { pc = 0x683708; continue; } // 6836f6: je 0x683708
        pc = 0x6836f8; continue;
      case 0x6836f8:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf7a4) | 0) >>> 0), 32); // 6836f8: cmp eax, dword ptr [0x9cf7a4]
        if (R.zf) { pc = 0x683708; continue; } // 6836fe: je 0x683708
        pc = 0x683700; continue;
      case 0x683700:
        R.push((R.ebx >>> 0)); // 683700: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 683701: mov ecx, esi
        R.call(0x686a70, { n: 1, thisEcx: true, calleeClean: true }); // 683703: call 0x686a70
        pc = 0x683708; continue;
      case 0x683708:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 683708: mov eax, dword ptr [esi + 4]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x3a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68370b: mov cx, word ptr [esi + 0x3a]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 68370f: mov edx, dword ptr [eax]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 683711: mov dword ptr [esp + 0x40], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 683715: mov ax, word ptr [esi + 0x40]
        R.m.w16(((R.esp + 0x5e) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 683719: mov word ptr [esp + 0x5e], cx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0xab) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68371e: mov cx, word ptr [esi + 0xab]
        R.m.w16(((R.esp + 0x79) | 0) >>> 0, R.logic(R.m.u16(((R.esp + 0x79) | 0) >>> 0) & 0xfbff, 16)); // 683725: and word ptr [esp + 0x79], 0xfbff
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edx >>> 0)); // 68372c: mov dword ptr [esp + 0x2c], edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 683730: mov dl, byte ptr [esi + 0xc4]
        R.m.w16(((R.esp + 0x58) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 683736: mov word ptr [esp + 0x58], ax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0xdb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68373b: mov ax, word ptr [esi + 0xdb]
        R.m.w16(((R.esp + 0x64) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 683742: mov word ptr [esp + 0x64], cx
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 683747: lea ecx, [esp + 0x2c]
        R.m.w8(((R.esp + 0x66) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 68374b: mov byte ptr [esp + 0x66], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68374f: mov dl, byte ptr [esi + 0x44]
        R.m.w16(((R.esp + 0x62) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 683752: mov word ptr [esp + 0x62], ax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 683757: mov eax, dword ptr [esi]
        R.push((R.ecx >>> 0)); // 683759: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 68375a: mov ecx, esi
        R.m.w16(((R.esp + 0x60) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 68375c: mov word ptr [esp + 0x60], bp
        R.m.w8(((R.esp + 0x73) | 0) >>> 0, 0xff); // 683761: mov byte ptr [esp + 0x73], 0xff
        R.m.w8(((R.esp + 0x74) | 0) >>> 0, 0xff); // 683766: mov byte ptr [esp + 0x74], 0xff
        R.m.w8(((R.esp + 0x75) | 0) >>> 0, 0xff); // 68376b: mov byte ptr [esp + 0x75], 0xff
        R.m.w8(((R.esp + 0x76) | 0) >>> 0, 0xff); // 683770: mov byte ptr [esp + 0x76], 0xff
        R.m.w8(((R.esp + 0x77) | 0) >>> 0, 0xff); // 683775: mov byte ptr [esp + 0x77], 0xff
        R.m.w8(((R.esp + 0x78) | 0) >>> 0, 0xff); // 68377a: mov byte ptr [esp + 0x78], 0xff
        R.m.w8(((R.esp + 0x79) | 0) >>> 0, 0xff); // 68377f: mov byte ptr [esp + 0x79], 0xff
        R.m.w8(((R.esp + 0x7a) | 0) >>> 0, 0xff); // 683784: mov byte ptr [esp + 0x7a], 0xff
        R.m.w8(((R.esp + 0x7b) | 0) >>> 0, 0xff); // 683789: mov byte ptr [esp + 0x7b], 0xff
        R.m.w8(((R.esp + 0x7c) | 0) >>> 0, 0xff); // 68378e: mov byte ptr [esp + 0x7c], 0xff
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, 0xffffffff); // 683793: mov dword ptr [esp + 0x38], 0xffffffff
        R.m.w8(((R.esp + 0x72) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 68379b: mov byte ptr [esp + 0x72], dl
        R.m.w8(((R.esp + 0x6d) | 0) >>> 0, 0x0); // 68379f: mov byte ptr [esp + 0x6d], 0
        R.m.w8(((R.esp + 0x6e) | 0) >>> 0, 0x0); // 6837a4: mov byte ptr [esp + 0x6e], 0
        R.m.w8(((R.esp + 0x6b) | 0) >>> 0, 0xff); // 6837a9: mov byte ptr [esp + 0x6b], 0xff
        R.callInd(R.m.u32(((R.eax + 0x7c) | 0) >>> 0)); // 6837ae: call dword ptr [eax + 0x7c]
        R.eax = (((R.m.u16(((R.esi + 0xa9) | 0) >>> 0)) << 16 >> 16)) | 0; // 6837b1: movsx eax, word ptr [esi + 0xa9]
        R.edx = ((R.eax >>> 0)) | 0; // 6837b8: mov edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x6, 32)) | 0; // 6837ba: shl edx, 6
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6837bd: add edx, eax
        R.eax = (R.m.u32(((R.esi + 0xba) | 0) >>> 0)) | 0; // 6837bf: mov eax, dword ptr [esi + 0xba]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6837c5: add eax, edx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + -0x3f) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6837c7: mov cx, word ptr [eax - 0x3f]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + -0x41) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6837cb: mov dx, word ptr [eax - 0x41]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.add(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x40) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 6837cf: add cx, word ptr [esi + 0x40]
        R.push((R.ecx >>> 0)); // 6837d3: push ecx
        R.push((R.edx >>> 0)); // 6837d4: push edx
        R.ecx = (((R.esp + 0x84) | 0)) | 0; // 6837d5: lea ecx, [esp + 0x84]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 6837dc: call 0x549ef0
        R.push((R.eax >>> 0)); // 6837e1: push eax
        R.eax = (((R.esp + 0x90) | 0)) | 0; // 6837e2: lea eax, [esp + 0x90]
        R.push((R.eax >>> 0)); // 6837e9: push eax
        R.ecx = (((R.esp + 0x8c) | 0)) | 0; // 6837ea: lea ecx, [esp + 0x8c]
        R.m.w8(((R.esp + 0x2a4) | 0) >>> 0, 0x1); // 6837f1: mov byte ptr [esp + 0x2a4], 1
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 6837f9: call 0x417c10
        R.eax = (R.m.u32(((R.esi + 0xea) | 0) >>> 0)) | 0; // 6837fe: mov eax, dword ptr [esi + 0xea]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x84) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 683804: mov cx, word ptr [esp + 0x84]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x86) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68380c: mov dx, word ptr [esp + 0x86]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 683814: cmp eax, ebp
        R.m.w8(((R.esp + 0x29c) | 0) >>> 0, 0x0); // 683816: mov byte ptr [esp + 0x29c], 0
        R.m.w16(((R.esp + 0x52) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 68381e: mov word ptr [esp + 0x52], cx
        R.m.w16(((R.esp + 0x50) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 683823: mov word ptr [esp + 0x50], dx
        if (R.zf) { pc = 0x683ac9; continue; } // 683828: je 0x683ac9
        pc = 0x68382e; continue;
      case 0x68382e:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68382e: mov ax, word ptr [eax + 2]
        R.ecx = (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 683832: movsx ecx, word ptr [esi + 0x40]
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 683836: and eax, 0xffff
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 68383b: cmp ecx, eax
        if (!R.zf) { pc = 0x683ac9; continue; } // 68383d: jne 0x683ac9
        pc = 0x683843; continue;
      case 0x683843:
        R.sub(R.m.u16(((R.esi + 0xa9) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 683843: cmp word ptr [esi + 0xa9], bp
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 68384a: mov dword ptr [esp + 0x1c], ebp
        if (R.cLE) { pc = 0x683a97; continue; } // 68384e: jle 0x683a97
        pc = 0x683854; continue;
      case 0x683854:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 683854: mov dword ptr [esp + 0x18], ebp
        pc = 0x6838d6; continue; // 683858: jmp 0x6838d6
      case 0x68385a:
        R.eax = (((R.esp + 0x194) | 0)) | 0; // 68385a: lea eax, [esp + 0x194]
        R.ecx = (((R.esp + 0x94) | 0)) | 0; // 683861: lea ecx, [esp + 0x94]
        R.push((R.eax >>> 0)); // 683868: push eax
        R.push((R.ecx >>> 0)); // 683869: push ecx
        R.push(0x0); // 68386a: push 0
        R.push(0x0); // 68386c: push 0
        R.push(0x9f15f4); // 68386e: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 683873: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 683878: add esp, 0x14
        R.edx = (((R.esp + 0x194) | 0)) | 0; // 68387b: lea edx, [esp + 0x194]
        R.eax = (((R.esp + 0x94) | 0)) | 0; // 683882: lea eax, [esp + 0x94]
        R.push(0x405); // 683889: push 0x405
        R.push((R.edx >>> 0)); // 68388e: push edx
        R.push((R.eax >>> 0)); // 68388f: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 683890: call 0x90d130
        R.push((R.eax >>> 0)); // 683895: push eax
        R.push(0x9870e8); // 683896: push 0x9870e8
        R.push(0xae24d0); // 68389b: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6838a0: call 0x944c9f
        R.push(0x0); // 6838a5: push 0
        R.push(0xae24d0); // 6838a7: push 0xae24d0
        R.push(0x9870e0); // 6838ac: push 0x9870e0
        R.call(0x5e8290, { n: 0, thisEcx: false, calleeClean: false }); // 6838b1: call 0x5e8290
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6838b6: mov ecx, dword ptr [esp + 0x34]
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 6838ba: mov dword ptr [0xb67a34], 0
        R.push((R.ecx >>> 0)); // 6838c4: push ecx
        R.call(0x944c94, { n: 10, thisEcx: false, calleeClean: false }); // 6838c5: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x28, 32)) | 0; // 6838ca: add esp, 0x28
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6838cd: xor eax, eax
        pc = 0x683ec7; continue; // 6838cf: jmp 0x683ec7
      case 0x6838d4:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6838d4: xor ebp, ebp
        pc = 0x6838d6; continue;
      case 0x6838d6:
        R.ebx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 6838d6: movsx ebx, word ptr [esi + 0x3e]
        R.eax = ((R.ebx >>> 0)) | 0; // 6838da: mov eax, ebx
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6838dc: xor edi, edi
        R.edx = R.eax < 0 ? -1 : 0; // 6838de: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6838df: sub eax, edx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 6838e1: mov dword ptr [esp + 0x20], edi
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6838e5: sar eax, 1
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 6838e7: cmp eax, ebp
        if (R.cLE) { pc = 0x683a72; continue; } // 6838e9: jle 0x683a72
        pc = 0x6838ef; continue;
      case 0x6838ef:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6838ef: mov ecx, dword ptr [esp + 0x1c]
        R.edx = (R.m.u32(((R.esi + 0xea) | 0) >>> 0)) | 0; // 6838f3: mov edx, dword ptr [esi + 0xea]
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 6838f9: imul eax, ecx
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6838fc: add eax, edi
        R.m.w16(((R.esp + 0x60) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6838fe: mov word ptr [esp + 0x60], cx
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 683903: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 683906: add eax, edx
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 683908: xor ebp, ebp
        R.edx = (R.logic((R.edx >>> 0) | 0xffffffff, 32)) | 0; // 68390a: or edx, 0xffffffff
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 68390d: or ecx, 0xffffffff
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 683910: test ebx, ebx
        if (R.cLE) { pc = 0x683960; continue; } // 683912: jle 0x683960
        pc = 0x683914; continue;
      case 0x683914:
        R.edi = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 683914: mov edi, dword ptr [eax + 8]
        R.eax = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 683917: mov eax, dword ptr [eax + 0xc]
        R.m.w32(((R.esp + 0x7c) | 0) >>> 0, (R.eax >>> 0)); // 68391a: mov dword ptr [esp + 0x7c], eax
        R.eax = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 68391e: mov eax, dword ptr [esi + 0xb1]
        R.m.w32(((R.esp + 0x8c) | 0) >>> 0, (R.edi >>> 0)); // 683924: mov dword ptr [esp + 0x8c], edi
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 68392b: mov dword ptr [esp + 0x28], eax
        pc = 0x68392f; continue;
      case 0x68392f:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 68392f: mov eax, dword ptr [esp + 0x28]
        R.edi = (R.m.u32(((R.esp + 0x8c) | 0) >>> 0)) | 0; // 683933: mov edi, dword ptr [esp + 0x8c]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 68393a: mov eax, dword ptr [eax]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 68393c: mov eax, dword ptr [eax]
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 68393e: cmp edi, eax
        if (!R.zf) { pc = 0x683944; continue; } // 683940: jne 0x683944
        pc = 0x683942; continue;
      case 0x683942:
        R.edx = ((R.ebp >>> 0)) | 0; // 683942: mov edx, ebp
        pc = 0x683944; continue;
      case 0x683944:
        R.sub(R.m.u32(((R.esp + 0x7c) | 0) >>> 0), (R.eax >>> 0), 32); // 683944: cmp dword ptr [esp + 0x7c], eax
        if (!R.zf) { pc = 0x68394c; continue; } // 683948: jne 0x68394c
        pc = 0x68394a; continue;
      case 0x68394a:
        R.ecx = ((R.ebp >>> 0)) | 0; // 68394a: mov ecx, ebp
        pc = 0x68394c; continue;
      case 0x68394c:
        R.edi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 68394c: mov edi, dword ptr [esp + 0x28]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 683950: inc ebp
        R.edi = (R.add((R.edi >>> 0), 0x3b, 32)) | 0; // 683951: add edi, 0x3b
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 683954: cmp ebp, ebx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edi >>> 0)); // 683956: mov dword ptr [esp + 0x28], edi
        if (R.cL) { pc = 0x68392f; continue; } // 68395a: jl 0x68392f
        pc = 0x68395c; continue;
      case 0x68395c:
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 68395c: mov edi, dword ptr [esp + 0x20]
        pc = 0x683960; continue;
      case 0x683960:
        R.eax = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 683960: mov eax, dword ptr [esi + 0xb1]
        R.ebx = (((R.edx * 8) | 0)) | 0; // 683966: lea ebx, [edx*8]
        R.ebx = (R.sub((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 68396d: sub ebx, edx
        R.ebp = (((R.ecx * 8) | 0)) | 0; // 68396f: lea ebp, [ecx*8]
        R.ebp = (R.sub((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 683976: sub ebp, ecx
        R.ebx = (((R.edx + R.ebx * 4) | 0)) | 0; // 683978: lea ebx, [edx + ebx*4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 68397b: add edx, eax
        R.ebp = (((R.ecx + R.ebp * 4) | 0)) | 0; // 68397d: lea ebp, [ecx + ebp*4]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 683980: add eax, ecx
        R.edx = (((R.edx + R.ebx * 2) | 0)) | 0; // 683982: lea edx, [edx + ebx*2]
        R.eax = (((R.eax + R.ebp * 2) | 0)) | 0; // 683985: lea eax, [eax + ebp*2]
        R.ebx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 683988: mov ebx, dword ptr [edx]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.ebx >>> 0)); // 68398a: mov dword ptr [esp + 0x48], ebx
        R.ebp = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 68398e: mov ebp, dword ptr [eax]
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.ebp >>> 0)); // 683990: mov dword ptr [esp + 0x4c], ebp
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + 0x38) | 0) >>> 0)) & 0xff) << 0)) | 0; // 683994: mov cl, byte ptr [edx + 0x38]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 683997: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 683999: sete cl
        R.m.w8(((R.esp + 0x6c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 68399c: mov byte ptr [esp + 0x6c], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x38) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6839a0: mov cl, byte ptr [eax + 0x38]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6839a3: test cl, cl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6839a5: sete dl
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 6839a8: test ebx, ebx
        R.m.w8(((R.esp + 0x6d) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6839aa: mov byte ptr [esp + 0x6d], dl
        if (R.zf) { pc = 0x6839b8; continue; } // 6839ae: je 0x6839b8
        pc = 0x6839b0; continue;
      case 0x6839b0:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 6839b0: mov eax, dword ptr [ebx]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 6839b2: mov dword ptr [esp + 0x38], eax
        pc = 0x6839c0; continue; // 6839b6: jmp 0x6839c0
      case 0x6839b8:
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, 0xffffffff); // 6839b8: mov dword ptr [esp + 0x38], 0xffffffff
        pc = 0x6839c0; continue;
      case 0x6839c0:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6839c0: test ebp, ebp
        if (R.zf) { pc = 0x6839cd; continue; } // 6839c2: je 0x6839cd
        pc = 0x6839c4; continue;
      case 0x6839c4:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6839c4: mov ecx, dword ptr [ebp]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 6839c7: mov dword ptr [esp + 0x3c], ecx
        pc = 0x6839d5; continue; // 6839cb: jmp 0x6839d5
      case 0x6839cd:
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, 0xffffffff); // 6839cd: mov dword ptr [esp + 0x3c], 0xffffffff
        pc = 0x6839d5; continue;
      case 0x6839d5:
        R.edx = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 6839d5: mov edx, dword ptr [esi + 0x24]
        R.ecx = (R.m.u32(((R.esi + 0xba) | 0) >>> 0)) | 0; // 6839d8: mov ecx, dword ptr [esi + 0xba]
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6839de: mov ebx, dword ptr [esp + 0x18]
        R.push((R.edx >>> 0)); // 6839e2: push edx
        R.eax = (((R.esp + 0x30) | 0)) | 0; // 6839e3: lea eax, [esp + 0x30]
        R.edx = (R.m.u32(((R.ebx + R.ecx + 0x3d) | 0) >>> 0)) | 0; // 6839e7: mov edx, dword ptr [ebx + ecx + 0x3d]
        R.ecx = (R.m.u32(((0xdd7ef4) | 0) >>> 0)) | 0; // 6839eb: mov ecx, dword ptr [0xdd7ef4]
        R.push((R.eax >>> 0)); // 6839f1: push eax
        R.push((R.edx >>> 0)); // 6839f2: push edx
        R.call(0x85c260, { n: 3, thisEcx: true, calleeClean: true }); // 6839f3: call 0x85c260
        R.eax = (R.m.u32(((R.esi + 0xba) | 0) >>> 0)) | 0; // 6839f8: mov eax, dword ptr [esi + 0xba]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 6839fe: add eax, ebx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 683a00: mov cx, word ptr [eax + 2]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.add(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x40) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 683a04: add cx, word ptr [esi + 0x40]
        R.m.w16(((R.esp + 0x54) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 683a08: mov word ptr [esp + 0x54], cx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 683a0d: mov dx, word ptr [eax]
        R.m.w16(((R.esp + 0x56) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 683a10: mov word ptr [esp + 0x56], dx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 683a15: mov cl, byte ptr [eax + 4]
        R.edx = (((R.m.u16(((R.esi + 0xa9) | 0) >>> 0)) << 16 >> 16)) | 0; // 683a18: movsx edx, word ptr [esi + 0xa9]
        R.m.w16(((R.esp + 0x79) | 0) >>> 0, R.logic(R.m.u16(((R.esp + 0x79) | 0) >>> 0) & 0xfcff, 16)); // 683a1f: and word ptr [esp + 0x79], 0xfcff
        R.m.w8(((R.esp + 0x6b) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 683a26: mov byte ptr [esp + 0x6b], cl
        R.ecx = (((R.m.u16(((R.esp + 0x60) | 0) >>> 0)) << 16 >> 16)) | 0; // 683a2a: movsx ecx, word ptr [esp + 0x60]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 683a2f: dec edx
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 683a30: cmp ecx, edx
        if (R.zf) { pc = 0x683a43; continue; } // 683a32: je 0x683a43
        pc = 0x683a34; continue;
      case 0x683a34:
        R.sub(R.m.u8(((R.eax + 0xb) | 0) >>> 0), 0x4, 8); // 683a34: cmp byte ptr [eax + 0xb], 4
        if (R.zf) { pc = 0x683a43; continue; } // 683a38: je 0x683a43
        pc = 0x683a3a; continue;
      case 0x683a3a:
        R.m.w16(((R.esp + 0x79) | 0) >>> 0, R.logic(R.m.u16(((R.esp + 0x79) | 0) >>> 0) & 0xf7ff, 16)); // 683a3a: and word ptr [esp + 0x79], 0xf7ff
        pc = 0x683a48; continue; // 683a41: jmp 0x683a48
      case 0x683a43:
        R.m.w8(((R.esp + 0x7a) | 0) >>> 0, R.logic(R.m.u8(((R.esp + 0x7a) | 0) >>> 0) | 0x8, 8)); // 683a43: or byte ptr [esp + 0x7a], 8
        pc = 0x683a48; continue;
      case 0x683a48:
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 683a48: mov ecx, dword ptr [0xae2a58]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 683a4e: lea edx, [esp + 0x2c]
        R.push(0x1); // 683a52: push 1
        R.push((R.edx >>> 0)); // 683a54: push edx
        R.call(0x5aa680, { n: 2, thisEcx: true, calleeClean: true }); // 683a55: call 0x5aa680
        R.ebx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 683a5a: movsx ebx, word ptr [esi + 0x3e]
        R.eax = ((R.ebx >>> 0)) | 0; // 683a5e: mov eax, ebx
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 683a60: inc edi
        R.edx = R.eax < 0 ? -1 : 0; // 683a61: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 683a62: sub eax, edx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 683a64: mov dword ptr [esp + 0x20], edi
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 683a68: sar eax, 1
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 683a6a: cmp edi, eax
        if (R.cL) { pc = 0x6838ef; continue; } // 683a6c: jl 0x6838ef
        pc = 0x683a72; continue;
      case 0x683a72:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 683a72: mov eax, dword ptr [esp + 0x1c]
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 683a76: mov edi, dword ptr [esp + 0x18]
        R.ecx = (((R.m.u16(((R.esi + 0xa9) | 0) >>> 0)) << 16 >> 16)) | 0; // 683a7a: movsx ecx, word ptr [esi + 0xa9]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 683a81: inc eax
        R.edi = (R.add((R.edi >>> 0), 0x41, 32)) | 0; // 683a82: add edi, 0x41
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 683a85: cmp eax, ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 683a87: mov dword ptr [esp + 0x1c], eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 683a8b: mov dword ptr [esp + 0x18], edi
        if (R.cL) { pc = 0x6838d4; continue; } // 683a8f: jl 0x6838d4
        pc = 0x683a95; continue;
      case 0x683a95:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 683a95: xor ebp, ebp
        pc = 0x683a97; continue;
      case 0x683a97:
        R.eax = (R.m.u32(((R.esi + 0xea) | 0) >>> 0)) | 0; // 683a97: mov eax, dword ptr [esi + 0xea]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 683a9d: cmp eax, ebp
        if (R.zf) { pc = 0x683abe; continue; } // 683a9f: je 0x683abe
        pc = 0x683aa1; continue;
      case 0x683aa1:
        R.edx = (R.m.u32(((R.eax + -0x4) | 0) >>> 0)) | 0; // 683aa1: mov edx, dword ptr [eax - 4]
        R.edi = (((R.eax + -0x4) | 0)) | 0; // 683aa4: lea edi, [eax - 4]
        R.push(0x5a53c0); // 683aa7: push 0x5a53c0
        R.push((R.edx >>> 0)); // 683aac: push edx
        R.push(0x10); // 683aad: push 0x10
        R.push((R.eax >>> 0)); // 683aaf: push eax
        R.call(0x9462bb, { n: 4, thisEcx: false, calleeClean: true }); // 683ab0: call 0x9462bb
        R.push((R.edi >>> 0)); // 683ab5: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 683ab6: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 683abb: add esp, 4
        pc = 0x683abe; continue;
      case 0x683abe:
        R.m.w32(((R.esi + 0xea) | 0) >>> 0, (R.ebp >>> 0)); // 683abe: mov dword ptr [esi + 0xea], ebp
        pc = 0x683e30; continue; // 683ac4: jmp 0x683e30
      case 0x683ac9:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 683ac9: mov ax, word ptr [esi + 0x3c]
        R.edi = (((R.ebx + -0x1) | 0)) | 0; // 683acd: lea edi, [ebx - 1]
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 683ad0: movsx ecx, ax
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 683ad3: imul ecx, edi
        R.ebp = (0x1) | 0; // 683ad6: mov ebp, 1
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 683adb: cmp ecx, ebp
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebp >>> 0)); // 683add: mov dword ptr [esp + 0x20], ebp
        if (R.cL) { pc = 0x683e30; continue; } // 683ae1: jl 0x683e30
        pc = 0x683ae7; continue;
      case 0x683ae7:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0xd9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 683ae7: mov dx, word ptr [esi + 0xd9]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0xa9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 683aee: mov cx, word ptr [esi + 0xa9]
        R.push((R.edx >>> 0)); // 683af5: push edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 683af6: mov dx, word ptr [esi + 0x3e]
        R.push((R.ecx >>> 0)); // 683afa: push ecx
        R.push((R.eax >>> 0)); // 683afb: push eax
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 683afc: mov eax, dword ptr [esi + 4]
        R.push((R.edx >>> 0)); // 683aff: push edx
        R.edx = (((R.esp + 0x27) | 0)) | 0; // 683b00: lea edx, [esp + 0x27]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 683b04: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 683b06: mov eax, dword ptr [esp + 0x28]
        R.push((R.ecx >>> 0)); // 683b0a: push ecx
        R.push((R.edx >>> 0)); // 683b0b: push edx
        R.push((R.eax >>> 0)); // 683b0c: push eax
        R.call(0x68a030, { n: 7, thisEcx: false, calleeClean: false }); // 683b0d: call 0x68a030
        R.ecx = ((R.eax >>> 0)) | 0; // 683b12: mov ecx, eax
        R.eax = ((R.ebp >>> 0)) | 0; // 683b14: mov eax, ebp
        R.edx = R.eax < 0 ? -1 : 0; // 683b16: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.edi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 683b17: idiv edi
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 683b19: add esp, 0x1c
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 683b1c: mov dword ptr [esp + 0x18], ecx
        R.ebp = ((R.edx >>> 0)) | 0; // 683b20: mov ebp, edx
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 683b22: test ebp, ebp
        if (!R.zf) { pc = 0x683b28; continue; } // 683b24: jne 0x683b28
        pc = 0x683b26; continue;
      case 0x683b26:
        R.ebp = ((R.edi >>> 0)) | 0; // 683b26: mov ebp, edi
        pc = 0x683b28; continue;
      case 0x683b28:
        R.sub(R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 0x1, 16); // 683b28: cmp word ptr [esi + 0x3e], 1
        R.m.w16(((R.esp + 0x60) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 683b2d: mov word ptr [esp + 0x60], cx
        if (R.cL) { pc = 0x683e0e; continue; } // 683b32: jl 0x683e0e
        pc = 0x683b38; continue;
      case 0x683b38:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 683b38: mov ecx, dword ptr [esp + 0x10]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 683b3c: xor ebx, ebx
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 683b3e: add ecx, 4
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 683b41: mov dword ptr [esp + 0x1c], ecx
        pc = 0x683b45; continue;
      case 0x683b45:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 683b45: mov edx, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 683b49: mov eax, dword ptr [edx]
        R.edi = (R.m.u32(((R.eax + R.ebp * 4) | 0) >>> 0)) | 0; // 683b4b: mov edi, dword ptr [eax + ebp*4]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 683b4e: test edi, edi
        if (R.zf) { pc = 0x683df3; continue; } // 683b50: je 0x683df3
        pc = 0x683b56; continue;
      case 0x683b56:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 683b56: mov ecx, dword ptr [esp + 0x20]
        R.eax = (((R.ecx + -0x1) | 0)) | 0; // 683b5a: lea eax, [ecx - 1]
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 683b5d: mov ecx, dword ptr [esp + 0x24]
        R.edx = R.eax < 0 ? -1 : 0; // 683b61: cdq 
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 683b62: dec ecx
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 683b63: idiv ecx
        R.eax = (R.logic((R.eax >>> 0) & 0x80000001, 32)) | 0; // 683b65: and eax, 0x80000001
        if (!R.sf) { pc = 0x683b71; continue; } // 683b6a: jns 0x683b71
        pc = 0x683b6c; continue;
      case 0x683b6c:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 683b6c: dec eax
        R.eax = (R.logic((R.eax >>> 0) | 0xfffffffe, 32)) | 0; // 683b6d: or eax, 0xfffffffe
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 683b70: inc eax
        pc = 0x683b71; continue;
      case 0x683b71:
        if (!R.zf) { pc = 0x683bc8; continue; } // 683b71: jne 0x683bc8
        pc = 0x683b73; continue;
      case 0x683b73:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 683b73: test edi, edi
        if (R.cLE) { pc = 0x683b9f; continue; } // 683b75: jle 0x683b9f
        pc = 0x683b77; continue;
      case 0x683b77:
        R.edx = (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 683b77: movsx edx, word ptr [esi + 0x40]
        R.eax = (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 683b7b: movsx eax, byte ptr [esi + 0x44]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 683b7f: add edx, eax
        R.edx = (R.logic((R.edx >>> 0) & 0x80000001, 32)) | 0; // 683b81: and edx, 0x80000001
        if (!R.sf) { pc = 0x683b8e; continue; } // 683b87: jns 0x683b8e
        pc = 0x683b89; continue;
      case 0x683b89:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 683b89: dec edx
        R.edx = (R.logic((R.edx >>> 0) | 0xfffffffe, 32)) | 0; // 683b8a: or edx, 0xfffffffe
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 683b8d: inc edx
        pc = 0x683b8e; continue;
      case 0x683b8e:
        if (!R.zf) { pc = 0x683be4; continue; } // 683b8e: jne 0x683be4
        pc = 0x683b90; continue;
      case 0x683b90:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 683b90: mov edx, dword ptr [esp + 0x10]
        R.eax = (((R.edi + -0x1) | 0)) | 0; // 683b94: lea eax, [edi - 1]
        R.ecx = ((R.ebx >>> 0)) | 0; // 683b97: mov ecx, ebx
        R.edx = (R.m.u32(((R.edx + R.eax * 4 + 0x4) | 0) >>> 0)) | 0; // 683b99: mov edx, dword ptr [edx + eax*4 + 4]
        pc = 0x683c1b; continue; // 683b9d: jmp 0x683c1b
      case 0x683b9f:
        R.eax = (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 683b9f: movsx eax, word ptr [esi + 0x40]
        R.ecx = (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 683ba3: movsx ecx, byte ptr [esi + 0x44]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 683ba7: add eax, ecx
        R.eax = (R.logic((R.eax >>> 0) & 0x80000001, 32)) | 0; // 683ba9: and eax, 0x80000001
        if (!R.sf) { pc = 0x683bb5; continue; } // 683bae: jns 0x683bb5
        pc = 0x683bb0; continue;
      case 0x683bb0:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 683bb0: dec eax
        R.eax = (R.logic((R.eax >>> 0) | 0xfffffffe, 32)) | 0; // 683bb1: or eax, 0xfffffffe
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 683bb4: inc eax
        pc = 0x683bb5; continue;
      case 0x683bb5:
        if (R.zf) { pc = 0x683c0c; continue; } // 683bb5: je 0x683c0c
        pc = 0x683bb7; continue;
      case 0x683bb7:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 683bb7: mov edx, dword ptr [esp + 0x10]
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 683bbb: or eax, 0xffffffff
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 683bbe: sub eax, edi
        R.ecx = ((R.ebx >>> 0)) | 0; // 683bc0: mov ecx, ebx
        R.edx = (R.m.u32(((R.edx + R.eax * 4 + 0x4) | 0) >>> 0)) | 0; // 683bc2: mov edx, dword ptr [edx + eax*4 + 4]
        pc = 0x683c1b; continue; // 683bc6: jmp 0x683c1b
      case 0x683bc8:
        R.eax = (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 683bc8: movsx eax, word ptr [esi + 0x40]
        R.ecx = (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 683bcc: movsx ecx, byte ptr [esi + 0x44]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 683bd0: test edi, edi
        if (R.cLE) { pc = 0x683beb; continue; } // 683bd2: jle 0x683beb
        pc = 0x683bd4; continue;
      case 0x683bd4:
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 683bd4: add eax, ecx
        R.eax = (R.logic((R.eax >>> 0) & 0x80000001, 32)) | 0; // 683bd6: and eax, 0x80000001
        if (!R.sf) { pc = 0x683be2; continue; } // 683bdb: jns 0x683be2
        pc = 0x683bdd; continue;
      case 0x683bdd:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 683bdd: dec eax
        R.eax = (R.logic((R.eax >>> 0) | 0xfffffffe, 32)) | 0; // 683bde: or eax, 0xfffffffe
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 683be1: inc eax
        pc = 0x683be2; continue;
      case 0x683be2:
        if (!R.zf) { pc = 0x683b90; continue; } // 683be2: jne 0x683b90
        pc = 0x683be4; continue;
      case 0x683be4:
        R.eax = ((R.ebx >>> 0)) | 0; // 683be4: mov eax, ebx
        R.ecx = (((R.edi + -0x1) | 0)) | 0; // 683be6: lea ecx, [edi - 1]
        pc = 0x683c13; continue; // 683be9: jmp 0x683c13
      case 0x683beb:
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 683beb: add eax, ecx
        R.eax = (R.logic((R.eax >>> 0) & 0x80000001, 32)) | 0; // 683bed: and eax, 0x80000001
        if (!R.sf) { pc = 0x683bf9; continue; } // 683bf2: jns 0x683bf9
        pc = 0x683bf4; continue;
      case 0x683bf4:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 683bf4: dec eax
        R.eax = (R.logic((R.eax >>> 0) | 0xfffffffe, 32)) | 0; // 683bf5: or eax, 0xfffffffe
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 683bf8: inc eax
        pc = 0x683bf9; continue;
      case 0x683bf9:
        if (!R.zf) { pc = 0x683c0c; continue; } // 683bf9: jne 0x683c0c
        pc = 0x683bfb; continue;
      case 0x683bfb:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 683bfb: mov edx, dword ptr [esp + 0x10]
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 683bff: or eax, 0xffffffff
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 683c02: sub eax, edi
        R.ecx = ((R.ebx >>> 0)) | 0; // 683c04: mov ecx, ebx
        R.edx = (R.m.u32(((R.edx + R.eax * 4 + 0x4) | 0) >>> 0)) | 0; // 683c06: mov edx, dword ptr [edx + eax*4 + 4]
        pc = 0x683c1b; continue; // 683c0a: jmp 0x683c1b
      case 0x683c0c:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 683c0c: or ecx, 0xffffffff
        R.eax = ((R.ebx >>> 0)) | 0; // 683c0f: mov eax, ebx
        R.ecx = (R.sub((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 683c11: sub ecx, edi
        pc = 0x683c13; continue;
      case 0x683c13:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 683c13: mov edx, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.edx + R.ecx * 4 + 0x4) | 0) >>> 0)) | 0; // 683c17: mov edx, dword ptr [edx + ecx*4 + 4]
        pc = 0x683c1b; continue;
      case 0x683c1b:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 683c1b: test eax, eax
        R.m.w32(((R.edx + R.ebp * 4) | 0) >>> 0, 0x0); // 683c1d: mov dword ptr [edx + ebp*4], 0
        if (R.cL) { pc = 0x683df3; continue; } // 683c24: jl 0x683df3
        pc = 0x683c2a; continue;
      case 0x683c2a:
        R.edx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 683c2a: movsx edx, word ptr [esi + 0x3e]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 683c2e: dec edx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 683c2f: cmp eax, edx
        if (!R.cLE) { pc = 0x683df3; continue; } // 683c31: jg 0x683df3
        pc = 0x683c37; continue;
      case 0x683c37:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 683c37: test ecx, ecx
        if (R.cL) { pc = 0x683df3; continue; } // 683c39: jl 0x683df3
        pc = 0x683c3f; continue;
      case 0x683c3f:
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 683c3f: cmp ecx, edx
        if (!R.cLE) { pc = 0x683df3; continue; } // 683c41: jg 0x683df3
        pc = 0x683c47; continue;
      case 0x683c47:
        R.edx = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 683c47: mov edx, dword ptr [esi + 0x24]
        R.sub((R.edx >>> 0), 0xffffffff, 32); // 683c4a: cmp edx, -1
        R.edx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 683c4d: mov edx, dword ptr [esi + 0xb1]
        if (R.zf) { pc = 0x683cfa; continue; } // 683c53: je 0x683cfa
        pc = 0x683c59; continue;
      case 0x683c59:
        R.edi = (((R.ecx * 8) | 0)) | 0; // 683c59: lea edi, [ecx*8]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 683c60: add edx, ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 683c62: sub edi, ecx
        R.edi = (((R.ecx + R.edi * 4) | 0)) | 0; // 683c64: lea edi, [ecx + edi*4]
        R.ecx = (((R.edx + R.edi * 2) | 0)) | 0; // 683c67: lea ecx, [edx + edi*2]
        R.edx = (R.m.u32(((R.edx + R.edi * 2) | 0) >>> 0)) | 0; // 683c6a: mov edx, dword ptr [edx + edi*2]
        R.edx = (R.m.u32(((R.edx + 0x69) | 0) >>> 0)) | 0; // 683c6d: mov edx, dword ptr [edx + 0x69]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 683c70: test edx, edx
        if (R.zf) { pc = 0x683cbc; continue; } // 683c72: je 0x683cbc
        pc = 0x683c74; continue;
      case 0x683c74:
        R.edi = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 683c74: mov edi, dword ptr [esi + 0x24]
        R.sub(R.m.u32(((R.edx) | 0) >>> 0), (R.edi >>> 0), 32); // 683c77: cmp dword ptr [edx], edi
        if (!R.zf) { pc = 0x683cbc; continue; } // 683c79: jne 0x683cbc
        pc = 0x683c7b; continue;
      case 0x683c7b:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 683c7b: mov edx, dword ptr [ecx]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 683c7d: mov dword ptr [esp + 0x48], edx
        R.edx = (((R.eax * 8) | 0)) | 0; // 683c81: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 683c88: sub edx, eax
        R.edi = (((R.eax + R.edx * 4) | 0)) | 0; // 683c8a: lea edi, [eax + edx*4]
        R.edx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 683c8d: mov edx, dword ptr [esi + 0xb1]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 683c93: add edx, eax
        R.eax = (((R.edx + R.edi * 2) | 0)) | 0; // 683c95: lea eax, [edx + edi*2]
        R.edi = (R.m.u32(((R.edx + R.edi * 2) | 0) >>> 0)) | 0; // 683c98: mov edi, dword ptr [edx + edi*2]
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.edi >>> 0)); // 683c9b: mov dword ptr [esp + 0x4c], edi
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x38) | 0) >>> 0)) & 0xff) << 0)) | 0; // 683c9f: mov dl, byte ptr [ecx + 0x38]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 683ca2: test dl, dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 683ca4: sete cl
        R.m.w8(((R.esp + 0x6c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 683ca7: mov byte ptr [esp + 0x6c], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x38) | 0) >>> 0)) & 0xff) << 0)) | 0; // 683cab: mov cl, byte ptr [eax + 0x38]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 683cae: test cl, cl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 683cb0: sete dl
        R.m.w8(((R.esp + 0x6d) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 683cb3: mov byte ptr [esp + 0x6d], dl
        pc = 0x683d41; continue; // 683cb7: jmp 0x683d41
      case 0x683cbc:
        R.edx = (((R.eax * 8) | 0)) | 0; // 683cbc: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 683cc3: sub edx, eax
        R.edi = (((R.eax + R.edx * 4) | 0)) | 0; // 683cc5: lea edi, [eax + edx*4]
        R.edx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 683cc8: mov edx, dword ptr [esi + 0xb1]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 683cce: add edx, eax
        R.eax = (((R.edx + R.edi * 2) | 0)) | 0; // 683cd0: lea eax, [edx + edi*2]
        R.edx = (R.m.u32(((R.edx + R.edi * 2) | 0) >>> 0)) | 0; // 683cd3: mov edx, dword ptr [edx + edi*2]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 683cd6: mov dword ptr [esp + 0x48], edx
        R.edi = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 683cda: mov edi, dword ptr [ecx]
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.edi >>> 0)); // 683cdc: mov dword ptr [esp + 0x4c], edi
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x38) | 0) >>> 0)) & 0xff) << 0)) | 0; // 683ce0: mov dl, byte ptr [eax + 0x38]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 683ce3: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 683ce5: sete al
        R.m.w8(((R.esp + 0x6c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 683ce8: mov byte ptr [esp + 0x6c], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x38) | 0) >>> 0)) & 0xff) << 0)) | 0; // 683cec: mov al, byte ptr [ecx + 0x38]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 683cef: test al, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 683cf1: sete cl
        R.m.w8(((R.esp + 0x6d) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 683cf4: mov byte ptr [esp + 0x6d], cl
        pc = 0x683d41; continue; // 683cf8: jmp 0x683d41
      case 0x683cfa:
        R.edi = (((R.eax * 8) | 0)) | 0; // 683cfa: lea edi, [eax*8]
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 683d01: sub edi, eax
        R.edi = (((R.eax + R.edi * 4) | 0)) | 0; // 683d03: lea edi, [eax + edi*4]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 683d06: add eax, edx
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 683d08: add edx, ecx
        R.eax = (((R.eax + R.edi * 2) | 0)) | 0; // 683d0a: lea eax, [eax + edi*2]
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 683d0d: mov edi, dword ptr [eax]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edi >>> 0)); // 683d0f: mov dword ptr [esp + 0x48], edi
        R.edi = (((R.ecx * 8) | 0)) | 0; // 683d13: lea edi, [ecx*8]
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 683d1a: sub edi, ecx
        R.edi = (((R.ecx + R.edi * 4) | 0)) | 0; // 683d1c: lea edi, [ecx + edi*4]
        R.ecx = (((R.edx + R.edi * 2) | 0)) | 0; // 683d1f: lea ecx, [edx + edi*2]
        R.edi = (R.m.u32(((R.edx + R.edi * 2) | 0) >>> 0)) | 0; // 683d22: mov edi, dword ptr [edx + edi*2]
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.edi >>> 0)); // 683d25: mov dword ptr [esp + 0x4c], edi
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x38) | 0) >>> 0)) & 0xff) << 0)) | 0; // 683d29: mov dl, byte ptr [eax + 0x38]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 683d2c: test dl, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 683d2e: sete dl
        R.m.w8(((R.esp + 0x6c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 683d31: mov byte ptr [esp + 0x6c], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x38) | 0) >>> 0)) & 0xff) << 0)) | 0; // 683d35: mov al, byte ptr [ecx + 0x38]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 683d38: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 683d3a: sete al
        R.m.w8(((R.esp + 0x6d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 683d3d: mov byte ptr [esp + 0x6d], al
        pc = 0x683d41; continue;
      case 0x683d41:
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 683d41: mov eax, dword ptr [esp + 0x48]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 683d45: test eax, eax
        if (R.zf) { pc = 0x683d51; continue; } // 683d47: je 0x683d51
        pc = 0x683d49; continue;
      case 0x683d49:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 683d49: mov ecx, dword ptr [eax]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.ecx >>> 0)); // 683d4b: mov dword ptr [esp + 0x38], ecx
        pc = 0x683d59; continue; // 683d4f: jmp 0x683d59
      case 0x683d51:
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, 0xffffffff); // 683d51: mov dword ptr [esp + 0x38], 0xffffffff
        pc = 0x683d59; continue;
      case 0x683d59:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 683d59: test edi, edi
        if (R.zf) { pc = 0x683d65; continue; } // 683d5b: je 0x683d65
        pc = 0x683d5d; continue;
      case 0x683d5d:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 683d5d: mov edx, dword ptr [edi]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edx >>> 0)); // 683d5f: mov dword ptr [esp + 0x3c], edx
        pc = 0x683d6d; continue; // 683d63: jmp 0x683d6d
      case 0x683d65:
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, 0xffffffff); // 683d65: mov dword ptr [esp + 0x3c], 0xffffffff
        pc = 0x683d6d; continue;
      case 0x683d6d:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 683d6d: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.esi + 0xba) | 0) >>> 0)) | 0; // 683d71: mov ecx, dword ptr [esi + 0xba]
        R.edi = ((R.eax >>> 0)) | 0; // 683d77: mov edi, eax
        R.edi = (R.shl((R.edi >>> 0), 0x6, 32)) | 0; // 683d79: shl edi, 6
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 683d7c: add edi, eax
        R.eax = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 683d7e: mov eax, dword ptr [esi + 0x24]
        R.push((R.eax >>> 0)); // 683d81: push eax
        R.eax = (((R.esp + 0x30) | 0)) | 0; // 683d82: lea eax, [esp + 0x30]
        R.edx = (R.m.u32(((R.edi + R.ecx + 0x3d) | 0) >>> 0)) | 0; // 683d86: mov edx, dword ptr [edi + ecx + 0x3d]
        R.ecx = (R.m.u32(((0xdd7ef4) | 0) >>> 0)) | 0; // 683d8a: mov ecx, dword ptr [0xdd7ef4]
        R.push((R.eax >>> 0)); // 683d90: push eax
        R.push((R.edx >>> 0)); // 683d91: push edx
        R.call(0x85c260, { n: 3, thisEcx: true, calleeClean: true }); // 683d92: call 0x85c260
        R.eax = (R.m.u32(((R.esi + 0xba) | 0) >>> 0)) | 0; // 683d97: mov eax, dword ptr [esi + 0xba]
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 683d9d: add edi, eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 683d9f: mov cx, word ptr [edi + 2]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.add(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x40) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 683da3: add cx, word ptr [esi + 0x40]
        R.m.w16(((R.esp + 0x54) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 683da7: mov word ptr [esp + 0x54], cx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 683dac: mov dx, word ptr [edi]
        R.ecx = (((R.m.u16(((R.esi + 0xa9) | 0) >>> 0)) << 16 >> 16)) | 0; // 683daf: movsx ecx, word ptr [esi + 0xa9]
        R.m.w16(((R.esp + 0x56) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 683db6: mov word ptr [esp + 0x56], dx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 683dbb: mov al, byte ptr [edi + 4]
        R.edx = (((R.m.u16(((R.esp + 0x60) | 0) >>> 0)) << 16 >> 16)) | 0; // 683dbe: movsx edx, word ptr [esp + 0x60]
        R.m.w16(((R.esp + 0x79) | 0) >>> 0, R.logic(R.m.u16(((R.esp + 0x79) | 0) >>> 0) & 0xfcff, 16)); // 683dc3: and word ptr [esp + 0x79], 0xfcff
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 683dca: dec ecx
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 683dcb: cmp edx, ecx
        R.m.w8(((R.esp + 0x6b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 683dcd: mov byte ptr [esp + 0x6b], al
        if (!R.zf) { pc = 0x683dda; continue; } // 683dd1: jne 0x683dda
        pc = 0x683dd3; continue;
      case 0x683dd3:
        R.m.w8(((R.esp + 0x7a) | 0) >>> 0, R.logic(R.m.u8(((R.esp + 0x7a) | 0) >>> 0) | 0x8, 8)); // 683dd3: or byte ptr [esp + 0x7a], 8
        pc = 0x683de1; continue; // 683dd8: jmp 0x683de1
      case 0x683dda:
        R.m.w16(((R.esp + 0x79) | 0) >>> 0, R.logic(R.m.u16(((R.esp + 0x79) | 0) >>> 0) & 0xf7ff, 16)); // 683dda: and word ptr [esp + 0x79], 0xf7ff
        pc = 0x683de1; continue;
      case 0x683de1:
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 683de1: mov ecx, dword ptr [0xae2a58]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 683de7: lea eax, [esp + 0x2c]
        R.push(0x1); // 683deb: push 1
        R.push((R.eax >>> 0)); // 683ded: push eax
        R.call(0x5aa680, { n: 2, thisEcx: true, calleeClean: true }); // 683dee: call 0x5aa680
        pc = 0x683df3; continue;
      case 0x683df3:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 683df3: mov edx, dword ptr [esp + 0x1c]
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 683df7: add edx, 4
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 683dfa: inc ebx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 683dfb: mov dword ptr [esp + 0x1c], edx
        R.edx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 683dff: movsx edx, word ptr [esi + 0x3e]
        R.ecx = (((R.ebx + 0x1) | 0)) | 0; // 683e03: lea ecx, [ebx + 1]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 683e06: cmp ecx, edx
        if (R.cLE) { pc = 0x683b45; continue; } // 683e08: jle 0x683b45
        pc = 0x683e0e; continue;
      case 0x683e0e:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 683e0e: mov ax, word ptr [esi + 0x3c]
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 683e12: mov edx, dword ptr [esp + 0x24]
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 683e16: movsx ecx, ax
        R.edi = (((R.edx + -0x1) | 0)) | 0; // 683e19: lea edi, [edx - 1]
        R.ebp = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 683e1c: mov ebp, dword ptr [esp + 0x20]
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 683e20: imul ecx, edi
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 683e23: inc ebp
        R.sub((R.ebp >>> 0), (R.ecx >>> 0), 32); // 683e24: cmp ebp, ecx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebp >>> 0)); // 683e26: mov dword ptr [esp + 0x20], ebp
        if (R.cLE) { pc = 0x683ae7; continue; } // 683e2a: jle 0x683ae7
        pc = 0x683e30; continue;
      case 0x683e30:
        R.ebx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 683e30: mov ebx, dword ptr [esp + 0x24]
        R.sub((R.ebx >>> 0), 0x1, 32); // 683e34: cmp ebx, 1
        if (R.cL) { pc = 0x683e51; continue; } // 683e37: jl 0x683e51
        pc = 0x683e39; continue;
      case 0x683e39:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 683e39: mov eax, dword ptr [esp + 0x10]
        R.edi = (((R.eax + 0x4) | 0)) | 0; // 683e3d: lea edi, [eax + 4]
        pc = 0x683e40; continue;
      case 0x683e40:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 683e40: mov eax, dword ptr [edi]
        R.push((R.eax >>> 0)); // 683e42: push eax
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 683e43: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 683e48: add esp, 4
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 683e4b: add edi, 4
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 683e4e: dec ebx
        if (!R.zf) { pc = 0x683e40; continue; } // 683e4f: jne 0x683e40
        pc = 0x683e51; continue;
      case 0x683e51:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 683e51: mov ecx, dword ptr [esp + 0x10]
        R.push((R.ecx >>> 0)); // 683e55: push ecx
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 683e56: call 0x944c94
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 683e5b: xor ebp, ebp
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 683e5d: add esp, 4
        R.sub(R.m.u16(((R.esi + 0xa9) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 683e60: cmp word ptr [esi + 0xa9], bp
        if (R.cLE) { pc = 0x683ec2; continue; } // 683e67: jle 0x683ec2
        pc = 0x683e69; continue;
      case 0x683e69:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 683e69: xor edi, edi
        R.ebx = ((R.ebx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 683e6b: mov bl, 2
        pc = 0x683e6d; continue;
      case 0x683e6d:
        R.edx = (R.m.u32(((R.esi + 0xba) | 0) >>> 0)) | 0; // 683e6d: mov edx, dword ptr [esi + 0xba]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + R.edx + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 683e73: mov cl, byte ptr [edi + edx + 0xb]
        R.eax = (((R.edi + R.edx) | 0)) | 0; // 683e77: lea eax, [edi + edx]
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 683e7a: cmp cl, 3
        if (!R.zf) { pc = 0x683eb3; continue; } // 683e7d: jne 0x683eb3
        pc = 0x683e7f; continue;
      case 0x683e7f:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 683e7f: mov cx, word ptr [eax + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 683e83: mov dx, word ptr [eax]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.add(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x40) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 683e86: add cx, word ptr [esi + 0x40]
        R.push((R.ecx >>> 0)); // 683e8a: push ecx
        R.push((R.edx >>> 0)); // 683e8b: push edx
        R.ecx = (((R.esp + 0x84) | 0)) | 0; // 683e8c: lea ecx, [esp + 0x84]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 683e93: call 0x549ef0
        R.eax = (((R.esp + 0x7c) | 0)) | 0; // 683e98: lea eax, [esp + 0x7c]
        R.ecx = ((R.esi >>> 0)) | 0; // 683e9c: mov ecx, esi
        R.push((R.eax >>> 0)); // 683e9e: push eax
        R.m.w8(((R.esp + 0x2a0) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 683e9f: mov byte ptr [esp + 0x2a0], bl
        R.call(0x685640, { n: 1, thisEcx: true, calleeClean: true }); // 683ea6: call 0x685640
        R.m.w8(((R.esp + 0x29c) | 0) >>> 0, 0x0); // 683eab: mov byte ptr [esp + 0x29c], 0
        pc = 0x683eb3; continue;
      case 0x683eb3:
        R.ecx = (((R.m.u16(((R.esi + 0xa9) | 0) >>> 0)) << 16 >> 16)) | 0; // 683eb3: movsx ecx, word ptr [esi + 0xa9]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 683eba: inc ebp
        R.edi = (R.add((R.edi >>> 0), 0x41, 32)) | 0; // 683ebb: add edi, 0x41
        R.sub((R.ebp >>> 0), (R.ecx >>> 0), 32); // 683ebe: cmp ebp, ecx
        if (R.cL) { pc = 0x683e6d; continue; } // 683ec0: jl 0x683e6d
        pc = 0x683ec2; continue;
      case 0x683ec2:
        R.eax = (0x1) | 0; // 683ec2: mov eax, 1
        pc = 0x683ec7; continue;
      case 0x683ec7:
        R.ecx = (R.m.u32(((R.esp + 0x294) | 0) >>> 0)) | 0; // 683ec7: mov ecx, dword ptr [esp + 0x294]
        R.edi = (R.pop()) | 0; // 683ece: pop edi
        R.esi = (R.pop()) | 0; // 683ecf: pop esi
        R.ebp = (R.pop()) | 0; // 683ed0: pop ebp
        R.ebx = (R.pop()) | 0; // 683ed1: pop ebx
        /* fs */ // 683ed2: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x290, 32)) | 0; // 683ed9: add esp, 0x290
        return R.ret(0); // 683edf: ret 
      default: throw new Error(`f_6835c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
