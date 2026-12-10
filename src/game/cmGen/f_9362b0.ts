// 0x9362b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9443a0=4, 9445d0=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9362b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9362b0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x9362b0:
        R.esp = (R.sub((R.esp >>> 0), 0x18, 32)) | 0; // 9362b0: sub esp, 0x18
        R.push((R.ebx >>> 0)); // 9362b3: push ebx
        R.push((R.ebp >>> 0)); // 9362b4: push ebp
        R.push((R.esi >>> 0)); // 9362b5: push esi
        R.esi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 9362b6: mov esi, dword ptr [esp + 0x28]
        R.eax = (0x55555556) | 0; // 9362ba: mov eax, 0x55555556
        R.ebp = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 9362bf: mov ebp, dword ptr [esp + 0x2c]
        R.ecx = (((R.m.u16(((R.esi + 0x29c) | 0) >>> 0)) << 16 >> 16)) | 0; // 9362c3: movsx ecx, word ptr [esi + 0x29c]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 9362ca: imul ecx
        R.eax = ((R.edx >>> 0)) | 0; // 9362cc: mov eax, edx
        R.push((R.edi >>> 0)); // 9362ce: push edi
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 9362cf: shr eax, 0x1f
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 9362d2: xor ebx, ebx
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 9362d4: xor edi, edi
        R.ecx = (((R.edx + R.eax + 0x1) | 0)) | 0; // 9362d6: lea ecx, [edx + eax + 1]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 9362da: mov dword ptr [esp + 0x20], ebx
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 9362de: mov dword ptr [esp + 0x2c], ecx
        R.ecx = (R.m.u32(((R.esi + 0x50) | 0) >>> 0)) | 0; // 9362e2: mov ecx, dword ptr [esi + 0x50]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 9362e5: cmp ecx, ebx
        if (R.cLE) { pc = 0x93635a; continue; } // 9362e7: jle 0x93635a
        pc = 0x9362e9; continue;
      case 0x9362e9:
        R.eax = (R.m.u32(((R.esi + 0x58) | 0) >>> 0)) | 0; // 9362e9: mov eax, dword ptr [esi + 0x58]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 9362ec: mov dword ptr [esp + 0x10], ecx
        pc = 0x9362f0; continue;
      case 0x9362f0:
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0x3, 8); // 9362f0: cmp byte ptr [eax], 3
        if (!R.zf) { pc = 0x93634c; continue; } // 9362f3: jne 0x93634c
        pc = 0x9362f5; continue;
      case 0x9362f5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9362f5: mov cl, byte ptr [eax + 1]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 9362f8: cmp cl, 1
        if (!R.zf) { pc = 0x936321; continue; } // 9362fb: jne 0x936321
        pc = 0x9362fd; continue;
      case 0x9362fd:
        R.ecx = (((R.m.u16(((R.eax + 0x6) | 0) >>> 0)) << 16 >> 16)) | 0; // 9362fd: movsx ecx, word ptr [eax + 6]
        R.edx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 936301: mov edx, dword ptr [ebp + 0xc]
        R.ebp = (((R.m.u16(((R.eax + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 936304: movsx ebp, word ptr [eax + 4]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edx + R.ecx * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 936308: mov cx, word ptr [edx + ecx*2]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.edx + R.ebp * 2) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 93630c: sub cx, word ptr [edx + ebp*2]
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 936310: test cx, cx
        if (!R.cL) { pc = 0x936317; continue; } // 936313: jge 0x936317
        pc = 0x936315; continue;
      case 0x936315:
        R.ecx = (R.neg((R.ecx >>> 0), 32)) | 0; // 936315: neg ecx
        pc = 0x936317; continue;
      case 0x936317:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x2c) | 0) >>> 0), 16); // 936317: cmp cx, word ptr [esp + 0x2c]
        if (!R.cLE) { pc = 0x936348; continue; } // 93631c: jg 0x936348
        pc = 0x93631e; continue;
      case 0x93631e:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 93631e: inc edi
        pc = 0x936348; continue; // 93631f: jmp 0x936348
      case 0x936321:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 936321: cmp cl, 2
        if (!R.zf) { pc = 0x93634c; continue; } // 936324: jne 0x93634c
        pc = 0x936326; continue;
      case 0x936326:
        R.ecx = (((R.m.u16(((R.eax + 0x6) | 0) >>> 0)) << 16 >> 16)) | 0; // 936326: movsx ecx, word ptr [eax + 6]
        R.edx = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 93632a: mov edx, dword ptr [ebp + 0x10]
        R.ebp = (((R.m.u16(((R.eax + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 93632d: movsx ebp, word ptr [eax + 4]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edx + R.ecx * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 936331: mov cx, word ptr [edx + ecx*2]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.edx + R.ebp * 2) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 936335: sub cx, word ptr [edx + ebp*2]
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 936339: test cx, cx
        if (!R.cL) { pc = 0x936340; continue; } // 93633c: jge 0x936340
        pc = 0x93633e; continue;
      case 0x93633e:
        R.ecx = (R.neg((R.ecx >>> 0), 32)) | 0; // 93633e: neg ecx
        pc = 0x936340; continue;
      case 0x936340:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x2c) | 0) >>> 0), 16); // 936340: cmp cx, word ptr [esp + 0x2c]
        if (!R.cLE) { pc = 0x936348; continue; } // 936345: jg 0x936348
        pc = 0x936347; continue;
      case 0x936347:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 936347: inc ebx
        pc = 0x936348; continue;
      case 0x936348:
        R.ebp = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 936348: mov ebp, dword ptr [esp + 0x30]
        pc = 0x93634c; continue;
      case 0x93634c:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 93634c: mov ecx, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), 0x8, 32)) | 0; // 936350: add eax, 8
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 936353: dec ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 936354: mov dword ptr [esp + 0x10], ecx
        if (!R.zf) { pc = 0x9362f0; continue; } // 936358: jne 0x9362f0
        pc = 0x93635a; continue;
      case 0x93635a:
        R.eax = (R.m.u32(((R.esi + 0x444) | 0) >>> 0)) | 0; // 93635a: mov eax, dword ptr [esi + 0x444]
        R.edx = (((R.edi + R.edi + 0x2) | 0)) | 0; // 936360: lea edx, [edi + edi + 2]
        R.push((R.edx >>> 0)); // 936364: push edx
        R.push((R.eax >>> 0)); // 936365: push eax
        R.call(0x9443a0, { n: 0, thisEcx: false, calleeClean: false }); // 936366: call 0x9443a0
        R.edx = (R.m.u32(((R.esi + 0x444) | 0) >>> 0)) | 0; // 93636b: mov edx, dword ptr [esi + 0x444]
        R.ecx = (((R.ebx + R.ebx + 0x2) | 0)) | 0; // 936371: lea ecx, [ebx + ebx + 2]
        R.push((R.ecx >>> 0)); // 936375: push ecx
        R.push((R.edx >>> 0)); // 936376: push edx
        R.edi = ((R.eax >>> 0)) | 0; // 936377: mov edi, eax
        R.call(0x9443a0, { n: 4, thisEcx: false, calleeClean: false }); // 936379: call 0x9443a0
        R.ebx = ((R.eax >>> 0)) | 0; // 93637e: mov ebx, eax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 936380: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 936382: add esp, 0x10
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 936385: cmp edi, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 936387: mov dword ptr [esp + 0x10], eax
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 93638b: mov dword ptr [esp + 0x30], eax
        if (R.zf) { pc = 0x936468; continue; } // 93638f: je 0x936468
        pc = 0x936395; continue;
      case 0x936395:
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 936395: cmp ebx, eax
        if (R.zf) { pc = 0x936468; continue; } // 936397: je 0x936468
        pc = 0x93639d; continue;
      case 0x93639d:
        R.ecx = (R.m.u32(((R.esi + 0x50) | 0) >>> 0)) | 0; // 93639d: mov ecx, dword ptr [esi + 0x50]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 9363a0: mov dword ptr [esp + 0x1c], eax
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 9363a4: cmp ecx, eax
        if (R.cLE) { pc = 0x936491; continue; } // 9363a6: jle 0x936491
        pc = 0x9363ac; continue;
      case 0x9363ac:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 9363ac: mov dword ptr [esp + 0x18], ebx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 9363b0: mov dword ptr [esp + 0x14], edi
        pc = 0x9363b4; continue;
      case 0x9363b4:
        R.ecx = (R.m.u32(((R.esi + 0x58) | 0) >>> 0)) | 0; // 9363b4: mov ecx, dword ptr [esi + 0x58]
        R.eax = (((R.ecx + R.eax * 8) | 0)) | 0; // 9363b7: lea eax, [ecx + eax*8]
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0x3, 8); // 9363ba: cmp byte ptr [eax], 3
        if (!R.zf) { pc = 0x936452; continue; } // 9363bd: jne 0x936452
        pc = 0x9363c3; continue;
      case 0x9363c3:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9363c3: mov cl, byte ptr [eax + 1]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 9363c6: cmp cl, 1
        if (!R.zf) { pc = 0x93640d; continue; } // 9363c9: jne 0x93640d
        pc = 0x9363cb; continue;
      case 0x9363cb:
        R.edx = (((R.m.u16(((R.eax + 0x6) | 0) >>> 0)) << 16 >> 16)) | 0; // 9363cb: movsx edx, word ptr [eax + 6]
        R.eax = (((R.m.u16(((R.eax + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 9363cf: movsx eax, word ptr [eax + 4]
        R.ecx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 9363d3: mov ecx, dword ptr [ebp + 0xc]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 9363d6: mov dword ptr [esp + 0x24], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + R.edx * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9363da: mov ax, word ptr [ecx + edx*2]
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 9363de: mov edx, dword ptr [esp + 0x24]
        R.eax = ((R.eax & 0xffff0000) | (((R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.ecx + R.edx * 2) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 9363e2: sub ax, word ptr [ecx + edx*2]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 9363e6: test ax, ax
        if (!R.cL) { pc = 0x9363ed; continue; } // 9363e9: jge 0x9363ed
        pc = 0x9363eb; continue;
      case 0x9363eb:
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 9363eb: neg eax
        pc = 0x9363ed; continue;
      case 0x9363ed:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x2c) | 0) >>> 0), 16); // 9363ed: cmp ax, word ptr [esp + 0x2c]
        if (!R.cLE) { pc = 0x936452; continue; } // 9363f2: jg 0x936452
        pc = 0x9363f4; continue;
      case 0x9363f4:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 9363f4: mov ecx, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 9363f8: mov edx, dword ptr [esp + 0x30]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 9363fc: inc edx
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 9363fd: mov word ptr [ecx], ax
        R.ecx = (R.add((R.ecx >>> 0), 0x2, 32)) | 0; // 936400: add ecx, 2
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 936403: mov dword ptr [esp + 0x30], edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 936407: mov dword ptr [esp + 0x14], ecx
        pc = 0x936452; continue; // 93640b: jmp 0x936452
      case 0x93640d:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 93640d: cmp cl, 2
        if (!R.zf) { pc = 0x936452; continue; } // 936410: jne 0x936452
        pc = 0x936412; continue;
      case 0x936412:
        R.edx = (((R.m.u16(((R.eax + 0x6) | 0) >>> 0)) << 16 >> 16)) | 0; // 936412: movsx edx, word ptr [eax + 6]
        R.eax = (((R.m.u16(((R.eax + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 936416: movsx eax, word ptr [eax + 4]
        R.ecx = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 93641a: mov ecx, dword ptr [ebp + 0x10]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 93641d: mov dword ptr [esp + 0x24], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + R.edx * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 936421: mov ax, word ptr [ecx + edx*2]
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 936425: mov edx, dword ptr [esp + 0x24]
        R.eax = ((R.eax & 0xffff0000) | (((R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.ecx + R.edx * 2) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 936429: sub ax, word ptr [ecx + edx*2]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 93642d: test ax, ax
        if (!R.cL) { pc = 0x936434; continue; } // 936430: jge 0x936434
        pc = 0x936432; continue;
      case 0x936432:
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 936432: neg eax
        pc = 0x936434; continue;
      case 0x936434:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x2c) | 0) >>> 0), 16); // 936434: cmp ax, word ptr [esp + 0x2c]
        if (!R.cLE) { pc = 0x936452; continue; } // 936439: jg 0x936452
        pc = 0x93643b; continue;
      case 0x93643b:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 93643b: mov ecx, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 93643f: mov edx, dword ptr [esp + 0x10]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 936443: inc edx
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 936444: mov word ptr [ecx], ax
        R.ecx = (R.add((R.ecx >>> 0), 0x2, 32)) | 0; // 936447: add ecx, 2
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 93644a: mov dword ptr [esp + 0x10], edx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 93644e: mov dword ptr [esp + 0x18], ecx
        pc = 0x936452; continue;
      case 0x936452:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 936452: mov eax, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((R.esi + 0x50) | 0) >>> 0)) | 0; // 936456: mov ecx, dword ptr [esi + 0x50]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 936459: inc eax
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 93645a: cmp eax, ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 93645c: mov dword ptr [esp + 0x1c], eax
        if (R.cL) { pc = 0x9363b4; continue; } // 936460: jl 0x9363b4
        pc = 0x936466; continue;
      case 0x936466:
        pc = 0x936491; continue; // 936466: jmp 0x936491
      case 0x936468:
        R.eax = (R.m.u32(((R.esi + 0x444) | 0) >>> 0)) | 0; // 936468: mov eax, dword ptr [esi + 0x444]
        R.push((R.edi >>> 0)); // 93646e: push edi
        R.push((R.eax >>> 0)); // 93646f: push eax
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0xffffffff); // 936470: mov dword ptr [esp + 0x28], 0xffffffff
        R.call(0x9445d0, { n: 0, thisEcx: false, calleeClean: false }); // 936478: call 0x9445d0
        R.ecx = (R.m.u32(((R.esi + 0x444) | 0) >>> 0)) | 0; // 93647d: mov ecx, dword ptr [esi + 0x444]
        R.push((R.ebx >>> 0)); // 936483: push ebx
        R.push((R.ecx >>> 0)); // 936484: push ecx
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 936485: xor edi, edi
        R.call(0x9445d0, { n: 4, thisEcx: false, calleeClean: false }); // 936487: call 0x9445d0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 93648c: add esp, 0x10
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 93648f: xor ebx, ebx
        pc = 0x936491; continue;
      case 0x936491:
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 936491: mov edx, dword ptr [esp + 0x34]
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 936495: mov eax, dword ptr [esp + 0x38]
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 936499: mov ecx, dword ptr [esp + 0x30]
        R.m.w32(((R.edx) | 0) >>> 0, (R.edi >>> 0)); // 93649d: mov dword ptr [edx], edi
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 93649f: mov edx, dword ptr [esp + 0x3c]
        R.m.w32(((R.eax) | 0) >>> 0, (R.ecx >>> 0)); // 9364a3: mov dword ptr [eax], ecx
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 9364a5: mov eax, dword ptr [esp + 0x40]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 9364a9: mov ecx, dword ptr [esp + 0x10]
        R.edi = (R.pop()) | 0; // 9364ad: pop edi
        R.m.w32(((R.edx) | 0) >>> 0, (R.ebx >>> 0)); // 9364ae: mov dword ptr [edx], ebx
        R.esi = (R.pop()) | 0; // 9364b0: pop esi
        R.m.w32(((R.eax) | 0) >>> 0, (R.ecx >>> 0)); // 9364b1: mov dword ptr [eax], ecx
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 9364b3: mov eax, dword ptr [esp + 0x18]
        R.ebp = (R.pop()) | 0; // 9364b7: pop ebp
        R.ebx = (R.pop()) | 0; // 9364b8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 9364b9: add esp, 0x18
        return R.ret(0); // 9364bc: ret 
      default: throw new Error(`f_9362b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
