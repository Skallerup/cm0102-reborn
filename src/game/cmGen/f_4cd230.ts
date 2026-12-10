// 0x4cd230 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 4cd6d0=4tc, 54c5b0=2tc, 54c8e0=2tc, 54cdb0=2tc, 8c61e0=1tc, 8cc5b0=3tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4cd230(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4cd230;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4cd230:
        R.push(0xffffffff); // 4cd230: push -1
        R.push(0x956d50); // 4cd232: push 0x956d50
        R.eax = (0) | 0; // 4cd237: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 4cd23d: push eax
        /* fs */ // 4cd23e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x28, 32)) | 0; // 4cd245: sub esp, 0x28
        R.push((R.ebx >>> 0)); // 4cd248: push ebx
        R.push((R.ebp >>> 0)); // 4cd249: push ebp
        R.push((R.esi >>> 0)); // 4cd24a: push esi
        R.push((R.edi >>> 0)); // 4cd24b: push edi
        R.ebx = ((R.ecx >>> 0)) | 0; // 4cd24c: mov ebx, ecx
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 4cd24e: lea eax, [esp + 0x18]
        R.push(0xe); // 4cd252: push 0xe
        R.push((R.eax >>> 0)); // 4cd254: push eax
        R.esi = (R.m.u32(((R.ebx + 0x18) | 0) >>> 0)) | 0; // 4cd255: mov esi, dword ptr [ebx + 0x18]
        R.ecx = (0xae2c90) | 0; // 4cd258: mov ecx, 0xae2c90
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 4cd25d: mov dword ptr [esp + 0x18], ebx
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4cd261: call 0x54c5b0
        R.edi = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 4cd266: mov edi, dword ptr [ebx + 0x14]
        R.ebp = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 4cd269: mov ebp, dword ptr [esp + 0x48]
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 4cd26d: cmp esi, edi
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, 0x0); // 4cd26f: mov dword ptr [esp + 0x40], 0
        if (!R.cL) { pc = 0x4cd2d2; continue; } // 4cd277: jge 0x4cd2d2
        pc = 0x4cd279; continue;
      case 0x4cd279:
        R.edx = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 4cd279: mov edx, dword ptr [ebx + 0xc]
        R.ecx = (((R.esi * 8) | 0)) | 0; // 4cd27c: lea ecx, [esi*8]
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4cd283: mov bx, word ptr [esp + 0x1a]
        R.ecx = (R.sub((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 4cd288: sub ecx, esi
        R.edx = (((R.edx + R.ecx * 2) | 0)) | 0; // 4cd28a: lea edx, [edx + ecx*2]
        R.eax = (((R.edx + 0x6) | 0)) | 0; // 4cd28d: lea eax, [edx + 6]
        pc = 0x4cd290; continue;
      case 0x4cd290:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4cd290: mov cx, word ptr [eax]
        R.sub(((R.ebx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 4cd293: cmp bx, cx
        if (R.cf) { pc = 0x4cd2ce; continue; } // 4cd296: jb 0x4cd2ce
        pc = 0x4cd298; continue;
      case 0x4cd298:
        if (!R.cBE) { pc = 0x4cd2b1; continue; } // 4cd298: ja 0x4cd2b1
        pc = 0x4cd29a; continue;
      case 0x4cd29a:
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4cd29a: mov bx, word ptr [esp + 0x18]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4cd29f: xor ecx, ecx
        R.sub(((R.ebx >>> 0) & 0xffff), R.m.u16(((R.eax + -0x2) | 0) >>> 0), 16); // 4cd2a1: cmp bx, word ptr [eax - 2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 4cd2a5: setl cl
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 4cd2a8: test ecx, ecx
        if (!R.zf) { pc = 0x4cd2ce; continue; } // 4cd2aa: jne 0x4cd2ce
        pc = 0x4cd2ac; continue;
      case 0x4cd2ac:
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4cd2ac: mov bx, word ptr [esp + 0x1a]
        pc = 0x4cd2b1; continue;
      case 0x4cd2b1:
        R.sub(R.m.u8(((R.eax + 0x7) | 0) >>> 0), 0x3, 8); // 4cd2b1: cmp byte ptr [eax + 7], 3
        if (!R.zf) { pc = 0x4cd2bb; continue; } // 4cd2b5: jne 0x4cd2bb
        pc = 0x4cd2b7; continue;
      case 0x4cd2b7:
        R.sub(R.m.u32(((R.edx) | 0) >>> 0), (R.ebp >>> 0), 32); // 4cd2b7: cmp dword ptr [edx], ebp
        if (R.zf) { pc = 0x4cd2c8; continue; } // 4cd2b9: je 0x4cd2c8
        pc = 0x4cd2bb; continue;
      case 0x4cd2bb:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 4cd2bb: inc esi
        R.edx = (R.add((R.edx >>> 0), 0xe, 32)) | 0; // 4cd2bc: add edx, 0xe
        R.eax = (R.add((R.eax >>> 0), 0xe, 32)) | 0; // 4cd2bf: add eax, 0xe
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 4cd2c2: cmp esi, edi
        if (!R.cL) { pc = 0x4cd2ce; continue; } // 4cd2c4: jge 0x4cd2ce
        pc = 0x4cd2c6; continue;
      case 0x4cd2c6:
        pc = 0x4cd290; continue; // 4cd2c6: jmp 0x4cd290
      case 0x4cd2c8:
        R.m.w32(((R.edx) | 0) >>> 0, 0xffffffff); // 4cd2c8: mov dword ptr [edx], 0xffffffff
        pc = 0x4cd2ce; continue;
      case 0x4cd2ce:
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4cd2ce: mov ebx, dword ptr [esp + 0x10]
        pc = 0x4cd2d2; continue;
      case 0x4cd2d2:
        R.ecx = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 4cd2d2: mov ecx, dword ptr [ebx + 0x14]
        R.edi = (R.m.u32(((R.ebx + 0x1c) | 0) >>> 0)) | 0; // 4cd2d5: mov edi, dword ptr [ebx + 0x1c]
        R.eax = ((R.ecx >>> 0)) | 0; // 4cd2d8: mov eax, ecx
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 4cd2da: sub eax, edi
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 4cd2dc: cmp esi, eax
        if (!R.cL) { pc = 0x4cd2e2; continue; } // 4cd2de: jge 0x4cd2e2
        pc = 0x4cd2e0; continue;
      case 0x4cd2e0:
        R.esi = ((R.eax >>> 0)) | 0; // 4cd2e0: mov esi, eax
        pc = 0x4cd2e2; continue;
      case 0x4cd2e2:
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 4cd2e2: cmp esi, ecx
        if (!R.cL) { pc = 0x4cd30e; continue; } // 4cd2e4: jge 0x4cd30e
        pc = 0x4cd2e6; continue;
      case 0x4cd2e6:
        R.edx = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 4cd2e6: mov edx, dword ptr [ebx + 0xc]
        R.eax = (((R.esi * 8) | 0)) | 0; // 4cd2e9: lea eax, [esi*8]
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 4cd2f0: sub eax, esi
        R.edi = (((R.edx + R.eax * 2) | 0)) | 0; // 4cd2f2: lea edi, [edx + eax*2]
        pc = 0x4cd2f5; continue;
      case 0x4cd2f5:
        R.sub(R.m.u8(((R.edi + 0xd) | 0) >>> 0), 0x3, 8); // 4cd2f5: cmp byte ptr [edi + 0xd], 3
        if (!R.zf) { pc = 0x4cd2ff; continue; } // 4cd2f9: jne 0x4cd2ff
        pc = 0x4cd2fb; continue;
      case 0x4cd2fb:
        R.sub(R.m.u32(((R.edi) | 0) >>> 0), (R.ebp >>> 0), 32); // 4cd2fb: cmp dword ptr [edi], ebp
        if (R.zf) { pc = 0x4cd309; continue; } // 4cd2fd: je 0x4cd309
        pc = 0x4cd2ff; continue;
      case 0x4cd2ff:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 4cd2ff: inc esi
        R.edi = (R.add((R.edi >>> 0), 0xe, 32)) | 0; // 4cd300: add edi, 0xe
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 4cd303: cmp esi, ecx
        if (R.cL) { pc = 0x4cd2f5; continue; } // 4cd305: jl 0x4cd2f5
        pc = 0x4cd307; continue;
      case 0x4cd307:
        pc = 0x4cd30e; continue; // 4cd307: jmp 0x4cd30e
      case 0x4cd309:
        R.sub((R.esi >>> 0), 0xffffffff, 32); // 4cd309: cmp esi, -1
        if (!R.zf) { pc = 0x4cd36b; continue; } // 4cd30c: jne 0x4cd36b
        pc = 0x4cd30e; continue;
      case 0x4cd30e:
        R.push(0x5); // 4cd30e: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 4cd310: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4cd315: add esp, 4
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 4cd318: inc eax
        R.ecx = (0xae2c90) | 0; // 4cd319: mov ecx, 0xae2c90
        R.push((R.eax >>> 0)); // 4cd31e: push eax
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 4cd31f: lea eax, [esp + 0x24]
        R.push((R.eax >>> 0)); // 4cd323: push eax
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4cd324: call 0x54c5b0
        R.edx = (((R.ebp + R.ebp * 4) | 0)) | 0; // 4cd329: lea edx, [ebp + ebp*4]
        R.push(0x3); // 4cd32d: push 3
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 4cd32f: lea ecx, [esp + 0x24]
        R.push(0x2); // 4cd333: push 2
        R.eax = (((R.ebp + R.edx * 2) | 0)) | 0; // 4cd335: lea eax, [ebp + edx*2]
        R.push((R.ecx >>> 0)); // 4cd339: push ecx
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 4cd33a: mov ecx, dword ptr [0xae23bc]
        R.m.w8(((R.esp + 0x4c) | 0) >>> 0, 0x1); // 4cd340: mov byte ptr [esp + 0x4c], 1
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4cd345: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 4cd348: lea edx, [ecx + eax*2]
        R.ecx = ((R.ebx >>> 0)) | 0; // 4cd34b: mov ecx, ebx
        R.push((R.edx >>> 0)); // 4cd34d: push edx
        R.call(0x4cd6d0, { n: 4, thisEcx: true, calleeClean: true }); // 4cd34e: call 0x4cd6d0
        R.eax = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 4cd353: mov eax, dword ptr [ebx + 0x14]
        R.edx = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 4cd356: mov edx, dword ptr [ebx + 0xc]
        R.m.w8(((R.esp + 0x40) | 0) >>> 0, 0x0); // 4cd359: mov byte ptr [esp + 0x40], 0
        R.ecx = (((R.eax * 8) | 0)) | 0; // 4cd35e: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cd365: sub ecx, eax
        R.edi = (((R.edx + R.ecx * 2 + -0xe) | 0)) | 0; // 4cd367: lea edi, [edx + ecx*2 - 0xe]
        pc = 0x4cd36b; continue;
      case 0x4cd36b:
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 4cd36b: mov eax, dword ptr [esp + 0x4c]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 4cd36f: cmp eax, -1
        if (R.zf) { pc = 0x4cd524; continue; } // 4cd372: je 0x4cd524
        pc = 0x4cd378; continue;
      case 0x4cd378:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4cd378: mov ecx, dword ptr [0xde1f54]
        R.push((R.eax >>> 0)); // 4cd37e: push eax
        R.call(0x8c61e0, { n: 1, thisEcx: true, calleeClean: true }); // 4cd37f: call 0x8c61e0
        R.ebp = ((R.eax >>> 0)) | 0; // 4cd384: mov ebp, eax
        R.eax = (((R.esp + 0x4c) | 0)) | 0; // 4cd386: lea eax, [esp + 0x4c]
        R.ecx = (((R.esp + 0x48) | 0)) | 0; // 4cd38a: lea ecx, [esp + 0x48]
        R.push((R.eax >>> 0)); // 4cd38e: push eax
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4cd38f: mov edx, dword ptr [ebp]
        R.push((R.ecx >>> 0)); // 4cd392: push ecx
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4cd393: mov ecx, dword ptr [0xde1f54]
        R.push((R.edx >>> 0)); // 4cd399: push edx
        R.call(0x8cc5b0, { n: 3, thisEcx: true, calleeClean: true }); // 4cd39a: call 0x8cc5b0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x48) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cd39f: mov al, byte ptr [esp + 0x48]
        R.ecx = ((R.ecx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 4cd3a3: mov cl, 3
        { const p = ((R.eax << 24) >> 24) * ((((R.ecx >>> 0) & 0xff)) << 24 >> 24); R.eax = ((R.eax & 0xffff0000) | (p & 0xffff)) | 0; R.cf = R.of = ((p << 24) >> 24) !== p; } // 4cd3a5: imul cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x4c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cd3a7: mov cl, byte ptr [esp + 0x4c]
        R.edx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 4cd3ab: mov edx, dword ptr [0xae2c94]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4cd3b1: mov bl, al
        R.eax = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 4cd3b3: mov eax, dword ptr [0xae2c90]
        R.esi = (((R.edi + 0x4) | 0)) | 0; // 4cd3b8: lea esi, [edi + 4]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cd3bb: add bl, cl
        R.push((R.edx >>> 0)); // 4cd3bd: push edx
        R.push((R.eax >>> 0)); // 4cd3be: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 4cd3bf: mov ecx, esi
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 4cd3c1: call 0x54cdb0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cd3c6: mov cl, byte ptr [edi + 0xc]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((0xae2c88) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cd3c9: mov dl, byte ptr [0xae2c88]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cd3cf: sub cl, dl
        if (!R.sf) { pc = 0x4cd3d8; continue; } // 4cd3d1: jns 0x4cd3d8
        pc = 0x4cd3d3; continue;
      case 0x4cd3d3:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 4cd3d3: add cl, 3
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 4cd3d6: dec al
        pc = 0x4cd3d8; continue;
      case 0x4cd3d8:
        R.edx = ((R.edx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 4cd3d8: mov dl, 3
        { const p = ((R.eax << 24) >> 24) * ((((R.edx >>> 0) & 0xff)) << 24 >> 24); R.eax = ((R.eax & 0xffff0000) | (p & 0xffff)) | 0; R.cf = R.of = ((p << 24) >> 24) !== p; } // 4cd3da: imul dl
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cd3dc: add al, cl
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 4cd3de: cmp al, bl
        if (!R.cL) { pc = 0x4cd3ea; continue; } // 4cd3e0: jge 0x4cd3ea
        pc = 0x4cd3e2; continue;
      case 0x4cd3e2:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 4cd3e2: cmp al, 1
        if (!R.cL) { pc = 0x4cd3f3; continue; } // 4cd3e4: jge 0x4cd3f3
        pc = 0x4cd3e6; continue;
      case 0x4cd3e6:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 4cd3e6: mov al, 1
        pc = 0x4cd3f3; continue; // 4cd3e8: jmp 0x4cd3f3
      case 0x4cd3ea:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 4cd3ea: cmp bl, 1
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 4cd3ed: mov al, 1
        if (R.cL) { pc = 0x4cd3f3; continue; } // 4cd3ef: jl 0x4cd3f3
        pc = 0x4cd3f1; continue;
      case 0x4cd3f1:
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4cd3f1: mov al, bl
        pc = 0x4cd3f3; continue;
      case 0x4cd3f3:
        R.ebx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4cd3f3: movsx ebx, al
        R.eax = (0x55555556) | 0; // 4cd3f6: mov eax, 0x55555556
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 4cd3fb: lea ecx, [esp + 0x28]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ebx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 4cd3ff: imul ebx
        R.eax = ((R.edx >>> 0)) | 0; // 4cd401: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 4cd403: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cd406: add edx, eax
        R.push((R.edx >>> 0)); // 4cd408: push edx
        R.push((R.ecx >>> 0)); // 4cd409: push ecx
        R.ecx = (0xae2c90) | 0; // 4cd40a: mov ecx, 0xae2c90
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4cd40f: call 0x54c5b0
        R.edx = (((R.esp + 0x30) | 0)) | 0; // 4cd414: lea edx, [esp + 0x30]
        R.push((R.eax >>> 0)); // 4cd418: push eax
        R.push((R.edx >>> 0)); // 4cd419: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 4cd41a: mov ecx, esi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4cd41c: call 0x417c10
        R.eax = ((R.ebx >>> 0)) | 0; // 4cd421: mov eax, ebx
        R.ecx = (0x3) | 0; // 4cd423: mov ecx, 3
        R.edx = R.eax < 0 ? -1 : 0; // 4cd428: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 4cd429: idiv ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), R.m.u8(((0xae2c88) | 0) >>> 0), 8)) & 0xff) << 0)) | 0; // 4cd42b: add dl, byte ptr [0xae2c88]
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 4cd431: cmp dl, 2
        R.m.w8(((R.edi + 0xc) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4cd434: mov byte ptr [edi + 0xc], dl
        if (R.cLE) { pc = 0x4cd45a; continue; } // 4cd437: jle 0x4cd45a
        pc = 0x4cd439; continue;
      case 0x4cd439:
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 4cd439: sub dl, 3
        R.push(0x1); // 4cd43c: push 1
        R.m.w8(((R.edi + 0xc) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4cd43e: mov byte ptr [edi + 0xc], dl
        R.edx = (((R.esp + 0x34) | 0)) | 0; // 4cd441: lea edx, [esp + 0x34]
        R.push((R.edx >>> 0)); // 4cd445: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 4cd446: mov ecx, esi
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4cd448: call 0x54c5b0
        R.push((R.eax >>> 0)); // 4cd44d: push eax
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 4cd44e: lea eax, [esp + 0x2c]
        R.push((R.eax >>> 0)); // 4cd452: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 4cd453: mov ecx, esi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4cd455: call 0x417c10
        pc = 0x4cd45a; continue;
      case 0x4cd45a:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4cd45a: mov ecx, dword ptr [ebp]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cd45d: mov al, byte ptr [ecx + 0x2f]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4cd460: test al, al
        if (R.zf) { pc = 0x4cd4a7; continue; } // 4cd462: je 0x4cd4a7
        pc = 0x4cd464; continue;
      case 0x4cd464:
        R.edx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 4cd464: mov edx, dword ptr [0xae2c94]
        R.eax = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 4cd46a: mov eax, dword ptr [0xae2c90]
        R.push((R.edx >>> 0)); // 4cd46f: push edx
        R.push((R.eax >>> 0)); // 4cd470: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 4cd471: mov ecx, esi
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 4cd473: call 0x54cdb0
        R.sub((R.eax >>> 0), 0x4, 32); // 4cd478: cmp eax, 4
        if (!R.cL) { pc = 0x4cd4a7; continue; } // 4cd47b: jge 0x4cd4a7
        pc = 0x4cd47d; continue;
      case 0x4cd47d:
        R.push(0x2); // 4cd47d: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 4cd47f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4cd484: add esp, 4
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 4cd487: add eax, 4
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 4cd48a: lea ecx, [esp + 0x30]
        R.push((R.eax >>> 0)); // 4cd48e: push eax
        R.push((R.ecx >>> 0)); // 4cd48f: push ecx
        R.ecx = (0xae2c90) | 0; // 4cd490: mov ecx, 0xae2c90
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4cd495: call 0x54c5b0
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 4cd49a: lea edx, [esp + 0x28]
        R.push((R.eax >>> 0)); // 4cd49e: push eax
        R.push((R.edx >>> 0)); // 4cd49f: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 4cd4a0: mov ecx, esi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4cd4a2: call 0x417c10
        pc = 0x4cd4a7; continue;
      case 0x4cd4a7:
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4cd4a7: mov ebx, dword ptr [esp + 0x10]
        pc = 0x4cd4ab; continue;
      case 0x4cd4ab:
        R.edi = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 4cd4ab: mov edi, dword ptr [0xae2c90]
        R.eax = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 4cd4b1: mov eax, dword ptr [0xae2c94]
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 4cd4b6: lea ecx, [esp + 0x30]
        R.push(0xe); // 4cd4ba: push 0xe
        R.push((R.ecx >>> 0)); // 4cd4bc: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4cd4bd: mov ecx, esi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 4cd4bf: mov dword ptr [esp + 0x18], edi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 4cd4c3: mov dword ptr [esp + 0x1c], eax
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 4cd4c7: call 0x54c8e0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4cd4cc: mov cx, word ptr [eax + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4cd4d0: mov dx, word ptr [esp + 0x12]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 4cd4d5: cmp dx, cx
        if (R.cf) { pc = 0x4cd4ea; continue; } // 4cd4d8: jb 0x4cd4ea
        pc = 0x4cd4da; continue;
      case 0x4cd4da:
        if (!R.cBE) { pc = 0x4cd508; continue; } // 4cd4da: ja 0x4cd508
        pc = 0x4cd4dc; continue;
      case 0x4cd4dc:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4cd4dc: xor edx, edx
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 4cd4de: cmp di, word ptr [eax]
        R.edx = ((R.edx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 4cd4e1: setl dl
        R.eax = ((R.edx >>> 0)) | 0; // 4cd4e4: mov eax, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cd4e6: test eax, eax
        if (R.zf) { pc = 0x4cd508; continue; } // 4cd4e8: je 0x4cd508
        pc = 0x4cd4ea; continue;
      case 0x4cd4ea:
        R.eax = (((R.esp + 0x30) | 0)) | 0; // 4cd4ea: lea eax, [esp + 0x30]
        R.push(0xe); // 4cd4ee: push 0xe
        R.push((R.eax >>> 0)); // 4cd4f0: push eax
        R.ecx = (0xae2c90) | 0; // 4cd4f1: mov ecx, 0xae2c90
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4cd4f6: call 0x54c5b0
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 4cd4fb: lea ecx, [esp + 0x28]
        R.push((R.eax >>> 0)); // 4cd4ff: push eax
        R.push((R.ecx >>> 0)); // 4cd500: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4cd501: mov ecx, esi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4cd503: call 0x417c10
        pc = 0x4cd508; continue;
      case 0x4cd508:
        R.eax = (R.m.u32(((R.ebx + 0x1c) | 0) >>> 0)) | 0; // 4cd508: mov eax, dword ptr [ebx + 0x1c]
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 4cd50b: mov ecx, dword ptr [esp + 0x38]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 4cd50f: inc eax
        R.edi = (R.pop()) | 0; // 4cd510: pop edi
        R.esi = (R.pop()) | 0; // 4cd511: pop esi
        R.m.w32(((R.ebx + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 4cd512: mov dword ptr [ebx + 0x1c], eax
        R.ebp = (R.pop()) | 0; // 4cd515: pop ebp
        R.ebx = (R.pop()) | 0; // 4cd516: pop ebx
        /* fs */ // 4cd517: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x34, 32)) | 0; // 4cd51e: add esp, 0x34
        return R.ret(2); // 4cd521: ret 8
      case 0x4cd524:
        R.eax = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 4cd524: mov eax, dword ptr [0xae2c90]
        R.edx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 4cd529: mov edx, dword ptr [0xae2c94]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 4cd52f: mov dword ptr [esp + 0x10], eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4cd533: mov cx, word ptr [esp + 0x12]
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.edi + 0x6) | 0) >>> 0), 16); // 4cd538: cmp cx, word ptr [edi + 6]
        R.esi = (((R.edi + 0x4) | 0)) | 0; // 4cd53c: lea esi, [edi + 4]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 4cd53f: mov dword ptr [esp + 0x14], edx
        if (!R.zf) { pc = 0x4cd54a; continue; } // 4cd543: jne 0x4cd54a
        pc = 0x4cd545; continue;
      case 0x4cd545:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi) | 0) >>> 0), 16); // 4cd545: cmp ax, word ptr [esi]
        if (R.zf) { pc = 0x4cd574; continue; } // 4cd548: je 0x4cd574
        pc = 0x4cd54a; continue;
      case 0x4cd54a:
        R.ecx = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 4cd54a: mov ecx, dword ptr [0xae2c90]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4cd550: mov ax, word ptr [esi + 2]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 4cd554: mov dword ptr [esp + 0x10], ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 4cd558: mov dword ptr [esp + 0x14], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4cd55c: mov dx, word ptr [esp + 0x12]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 4cd561: cmp dx, ax
        if (!R.cBE) { pc = 0x4cd574; continue; } // 4cd564: ja 0x4cd574
        pc = 0x4cd566; continue;
      case 0x4cd566:
        if (R.cf) { pc = 0x4cd5c0; continue; } // 4cd566: jb 0x4cd5c0
        pc = 0x4cd568; continue;
      case 0x4cd568:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cd568: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi) | 0) >>> 0), 16); // 4cd56a: cmp cx, word ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 4cd56d: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cd570: test eax, eax
        if (R.zf) { pc = 0x4cd5c0; continue; } // 4cd572: je 0x4cd5c0
        pc = 0x4cd574; continue;
      case 0x4cd574:
        R.edx = (((R.esp + 0x30) | 0)) | 0; // 4cd574: lea edx, [esp + 0x30]
        R.push(0xae2c90); // 4cd578: push 0xae2c90
        R.push((R.edx >>> 0)); // 4cd57d: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 4cd57e: mov ecx, esi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4cd580: call 0x417c10
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cd585: mov al, byte ptr [edi + 0xc]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4cd588: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((0xae2c88) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cd58a: mov dl, byte ptr [0xae2c88]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4cd590: movsx ecx, al
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 4cd593: cmp ecx, edx
        if (!R.cLE) { pc = 0x4cd5c0; continue; } // 4cd595: jg 0x4cd5c0
        pc = 0x4cd597; continue;
      case 0x4cd597:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4cd597: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 4cd599: cmp al, 2
        R.m.w8(((R.edi + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cd59b: mov byte ptr [edi + 0xc], al
        if (R.cLE) { pc = 0x4cd5c0; continue; } // 4cd59e: jle 0x4cd5c0
        pc = 0x4cd5a0; continue;
      case 0x4cd5a0:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 4cd5a0: sub al, 3
        R.push(0x1); // 4cd5a2: push 1
        R.m.w8(((R.edi + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cd5a4: mov byte ptr [edi + 0xc], al
        R.eax = (((R.esp + 0x34) | 0)) | 0; // 4cd5a7: lea eax, [esp + 0x34]
        R.push((R.eax >>> 0)); // 4cd5ab: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 4cd5ac: mov ecx, esi
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4cd5ae: call 0x54c5b0
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 4cd5b3: lea ecx, [esp + 0x28]
        R.push((R.eax >>> 0)); // 4cd5b7: push eax
        R.push((R.ecx >>> 0)); // 4cd5b8: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4cd5b9: mov ecx, esi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4cd5bb: call 0x417c10
        pc = 0x4cd5c0; continue;
      case 0x4cd5c0:
        R.edx = (((R.ebp + R.ebp * 4) | 0)) | 0; // 4cd5c0: lea edx, [ebp + ebp*4]
        R.eax = (((R.ebp + R.edx * 2) | 0)) | 0; // 4cd5c4: lea eax, [ebp + edx*2]
        R.edi = (((R.eax + R.eax * 4) | 0)) | 0; // 4cd5c8: lea edi, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 4cd5cb: mov eax, dword ptr [0xae23bc]
        R.edi = (R.shl((R.edi >>> 0), 0x1, 32)) | 0; // 4cd5d0: shl edi, 1
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 4cd5d2: add eax, edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cd5d4: test eax, eax
        if (R.zf) { pc = 0x4cd4ab; continue; } // 4cd5d6: je 0x4cd4ab
        pc = 0x4cd5dc; continue;
      case 0x4cd5dc:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4cd5dc: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4cd5de: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4cd5e4: cmp eax, ecx
        if (!R.cL) { pc = 0x4cd4ab; continue; } // 4cd5e6: jge 0x4cd4ab
        pc = 0x4cd5ec; continue;
      case 0x4cd5ec:
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4cd5ec: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4cd5f2: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4cd5f5: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cd5f8: sub ecx, eax
        R.eax = (R.m.u32(((R.ecx + R.edx) | 0) >>> 0)) | 0; // 4cd5fa: mov eax, dword ptr [ecx + edx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cd5fd: test eax, eax
        if (R.cL) { pc = 0x4cd4ab; continue; } // 4cd5ff: jl 0x4cd4ab
        pc = 0x4cd605; continue;
      case 0x4cd605:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4cd605: mov ecx, dword ptr [ebx]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4cd607: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4cd60a: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 4cd60d: add eax, ecx
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 4cd60f: mov dword ptr [esp + 0x48], eax
        if (R.zf) { pc = 0x4cd4ab; continue; } // 4cd613: je 0x4cd4ab
        pc = 0x4cd619; continue;
      case 0x4cd619:
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 4cd619: lea ecx, [esp + 0x30]
        R.push(0xb4); // 4cd61d: push 0xb4
        R.push((R.ecx >>> 0)); // 4cd622: push ecx
        R.ecx = (0xae2c90) | 0; // 4cd623: mov ecx, 0xae2c90
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4cd628: call 0x54c5b0
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 4cd62d: mov edx, dword ptr [0xae23bc]
        R.ecx = (((R.edi + R.edx) | 0)) | 0; // 4cd633: lea ecx, [edi + edx]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 4cd636: test ecx, ecx
        if (R.zf) { pc = 0x4cd66d; continue; } // 4cd638: je 0x4cd66d
        pc = 0x4cd63a; continue;
      case 0x4cd63a:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 4cd63a: mov ecx, dword ptr [ecx]
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4cd63c: mov edx, dword ptr [0xae2364]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 4cd642: cmp ecx, edx
        if (R.cL) { pc = 0x4cd64a; continue; } // 4cd644: jl 0x4cd64a
        pc = 0x4cd646; continue;
      case 0x4cd646:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4cd646: xor ecx, ecx
        pc = 0x4cd66d; continue; // 4cd648: jmp 0x4cd66d
      case 0x4cd64a:
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 4cd64a: lea edx, [ecx + ecx*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4cd64d: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 4cd650: sub edx, ecx
        R.ecx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4cd652: mov ecx, dword ptr [0xae2d0c]
        R.ecx = (R.m.u32(((R.edx + R.ecx) | 0) >>> 0)) | 0; // 4cd658: mov ecx, dword ptr [edx + ecx]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 4cd65b: test ecx, ecx
        if (!R.cL) { pc = 0x4cd663; continue; } // 4cd65d: jge 0x4cd663
        pc = 0x4cd65f; continue;
      case 0x4cd65f:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4cd65f: xor ecx, ecx
        pc = 0x4cd66d; continue; // 4cd661: jmp 0x4cd66d
      case 0x4cd663:
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4cd663: mov edx, dword ptr [ebx]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 4cd665: lea ecx, [ecx + ecx*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4cd668: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 4cd66b: add ecx, edx
        pc = 0x4cd66d; continue;
      case 0x4cd66d:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4cd66d: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4cd66f: mov eax, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 4cd672: mov dword ptr [esp + 0x10], edx
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4cd676: mov di, word ptr [esp + 0x12]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 4cd67b: mov dword ptr [esp + 0x14], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x2f) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4cd67f: mov ax, word ptr [ecx + 0x2f]
        R.sub(((R.edi >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 4cd683: cmp di, ax
        if (!R.cBE) { pc = 0x4cd69f; continue; } // 4cd686: ja 0x4cd69f
        pc = 0x4cd688; continue;
      case 0x4cd688:
        if (R.cf) { pc = 0x4cd4ab; continue; } // 4cd688: jb 0x4cd4ab
        pc = 0x4cd68e; continue;
      case 0x4cd68e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cd68e: xor eax, eax
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.ecx + 0x2d) | 0) >>> 0), 16); // 4cd690: cmp dx, word ptr [ecx + 0x2d]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 4cd694: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cd697: test eax, eax
        if (R.zf) { pc = 0x4cd4ab; continue; } // 4cd699: je 0x4cd4ab
        pc = 0x4cd69f; continue;
      case 0x4cd69f:
        R.push(0x4); // 4cd69f: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 4cd6a1: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4cd6a6: add esp, 4
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 4cd6a9: add eax, 4
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 4cd6ac: lea ecx, [esp + 0x30]
        R.push((R.eax >>> 0)); // 4cd6b0: push eax
        R.push((R.ecx >>> 0)); // 4cd6b1: push ecx
        R.ecx = (0xae2c90) | 0; // 4cd6b2: mov ecx, 0xae2c90
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4cd6b7: call 0x54c5b0
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 4cd6bc: lea edx, [esp + 0x28]
        R.push((R.eax >>> 0)); // 4cd6c0: push eax
        R.push((R.edx >>> 0)); // 4cd6c1: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 4cd6c2: mov ecx, esi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4cd6c4: call 0x417c10
        pc = 0x4cd4ab; continue; // 4cd6c9: jmp 0x4cd4ab
      default: throw new Error(`f_4cd230: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
