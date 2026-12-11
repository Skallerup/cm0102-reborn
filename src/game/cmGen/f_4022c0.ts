// 0x4022c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b3d0=1, 5e8290=9, 5fa730=5tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=5, 9452ca=1t, 945333=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4022c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4022c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4022c0:
        R.esp = (R.sub((R.esp >>> 0), 0x218, 32)) | 0; // 4022c0: sub esp, 0x218
        R.push((R.ebx >>> 0)); // 4022c6: push ebx
        R.push((R.ebp >>> 0)); // 4022c7: push ebp
        R.push((R.esi >>> 0)); // 4022c8: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 4022c9: mov esi, ecx
        R.push((R.edi >>> 0)); // 4022cb: push edi
        R.push(0xc8); // 4022cc: push 0xc8
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 4022d1: xor edi, edi
        R.m.w16(((R.esi + 0xf2) | 0) >>> 0, 0x10); // 4022d3: mov word ptr [esi + 0xf2], 0x10
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 4022dc: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4022e1: add esp, 4
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 4022e4: cmp eax, edi
        R.m.w32(((R.esi + 0xee) | 0) >>> 0, (R.eax >>> 0)); // 4022e6: mov dword ptr [esi + 0xee], eax
        if (!R.zf) { pc = 0x402320; continue; } // 4022ec: jne 0x402320
        pc = 0x4022ee; continue;
      case 0x4022ee:
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 4022ee: lea eax, [esp + 0x28]
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 4022f2: lea ecx, [esp + 0x128]
        R.push((R.eax >>> 0)); // 4022f9: push eax
        R.push((R.ecx >>> 0)); // 4022fa: push ecx
        R.push((R.edi >>> 0)); // 4022fb: push edi
        R.push((R.edi >>> 0)); // 4022fc: push edi
        R.push(0x9870f8); // 4022fd: push 0x9870f8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 402302: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 402307: add esp, 0x14
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 40230a: lea edx, [esp + 0x28]
        R.eax = (((R.esp + 0x128) | 0)) | 0; // 40230e: lea eax, [esp + 0x128]
        R.push(0x349); // 402315: push 0x349
        R.push((R.edx >>> 0)); // 40231a: push edx
        pc = 0x40248a; continue; // 40231b: jmp 0x40248a
      case 0x402320:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 402320: mov ax, word ptr [esi + 0x40]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 402324: lea ecx, [esp + 0x24]
        R.push(0x1); // 402328: push 1
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 40232a: lea edx, [esp + 0x24]
        R.push((R.ecx >>> 0)); // 40232e: push ecx
        R.ecx = (R.m.u32(((0x9cf7ac) | 0) >>> 0)) | 0; // 40232f: mov ecx, dword ptr [0x9cf7ac]
        R.push((R.edx >>> 0)); // 402335: push edx
        R.push((R.eax >>> 0)); // 402336: push eax
        R.push((R.ecx >>> 0)); // 402337: push ecx
        R.ecx = (R.m.u32(((0xb5e134) | 0) >>> 0)) | 0; // 402338: mov ecx, dword ptr [0xb5e134]
        R.call(0x5fa730, { n: 5, thisEcx: true, calleeClean: true }); // 40233e: call 0x5fa730
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 402343: mov dl, al
        R.eax = ((R.eax & 0xffff0000) | (((((((R.edx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 402345: movsx ax, dl
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 402349: cmp ax, di
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 40234c: mov byte ptr [esp + 0x13], dl
        if (R.cLE) { pc = 0x402389; continue; } // 402350: jle 0x402389
        pc = 0x402352; continue;
      case 0x402352:
        R.ebp = (((R.esp + 0x20) | 0)) | 0; // 402352: lea ebp, [esp + 0x20]
        R.ebx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 402356: movsx ebx, ax
        pc = 0x402359; continue;
      case 0x402359:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 402359: mov eax, dword ptr [ebp]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 40235c: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 40235f: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 402362: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 402364: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 402369: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 40236c: push ecx
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 40236d: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 402372: mov edx, dword ptr [esi + 0xee]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 402378: add esp, 4
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 40237b: add ebp, 4
        R.m.w32(((R.edx + R.edi * 4) | 0) >>> 0, (R.eax >>> 0)); // 40237e: mov dword ptr [edx + edi*4], eax
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 402381: inc edi
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 402382: dec ebx
        if (!R.zf) { pc = 0x402359; continue; } // 402383: jne 0x402359
        pc = 0x402385; continue;
      case 0x402385:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 402385: mov dl, byte ptr [esp + 0x13]
        pc = 0x402389; continue;
      case 0x402389:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 402389: mov eax, dword ptr [0xae2350]
        R.ebx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 40238e: mov ebx, dword ptr [0xae23a8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 402394: test eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 402396: mov dword ptr [esp + 0x18], 0
        if (R.cLE) { pc = 0x40241d; continue; } // 40239e: jle 0x40241d
        pc = 0x4023a0; continue;
      case 0x4023a0:
        R.eax = (R.m.u32(((R.ebx + 0x71) | 0) >>> 0)) | 0; // 4023a0: mov eax, dword ptr [ebx + 0x71]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4023a3: test eax, eax
        if (R.zf) { pc = 0x402401; continue; } // 4023a5: je 0x402401
        pc = 0x4023a7; continue;
      case 0x4023a7:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4023a7: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cfa08) | 0) >>> 0)) | 0; // 4023a9: mov ecx, dword ptr [0x9cfa08]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4023af: cmp eax, ecx
        if (!R.zf) { pc = 0x402401; continue; } // 4023b1: jne 0x402401
        pc = 0x4023b3; continue;
      case 0x4023b3:
        R.sub((R.edi >>> 0), 0x32, 32); // 4023b3: cmp edi, 0x32
        if (!R.cL) { pc = 0x402401; continue; } // 4023b6: jge 0x402401
        pc = 0x4023b8; continue;
      case 0x4023b8:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 4023b8: test dl, dl
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 4023ba: mov dword ptr [esp + 0x14], 0
        if (R.cLE) { pc = 0x4023ea; continue; } // 4023c2: jle 0x4023ea
        pc = 0x4023c4; continue;
      case 0x4023c4:
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 4023c4: mov eax, dword ptr [esi + 0xee]
        R.ecx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4023ca: movsx ecx, dl
        pc = 0x4023cd; continue;
      case 0x4023cd:
        R.ebp = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4023cd: mov ebp, dword ptr [eax]
        R.sub(R.m.u32(((R.ebp + 0x53) | 0) >>> 0), (R.ebx >>> 0), 32); // 4023cf: cmp dword ptr [ebp + 0x53], ebx
        if (!R.zf) { pc = 0x4023dc; continue; } // 4023d2: jne 0x4023dc
        pc = 0x4023d4; continue;
      case 0x4023d4:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x1); // 4023d4: mov dword ptr [esp + 0x14], 1
        pc = 0x4023dc; continue;
      case 0x4023dc:
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 4023dc: add eax, 4
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 4023df: dec ecx
        if (!R.zf) { pc = 0x4023cd; continue; } // 4023e0: jne 0x4023cd
        pc = 0x4023e2; continue;
      case 0x4023e2:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4023e2: mov eax, dword ptr [esp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4023e6: test eax, eax
        if (!R.zf) { pc = 0x402401; continue; } // 4023e8: jne 0x402401
        pc = 0x4023ea; continue;
      case 0x4023ea:
        R.push((R.ebx >>> 0)); // 4023ea: push ebx
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 4023eb: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 4023f0: mov ecx, dword ptr [esi + 0xee]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4023f6: mov dl, byte ptr [esp + 0x17]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4023fa: add esp, 4
        R.m.w32(((R.ecx + R.edi * 4) | 0) >>> 0, (R.eax >>> 0)); // 4023fd: mov dword ptr [ecx + edi*4], eax
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 402400: inc edi
        pc = 0x402401; continue;
      case 0x402401:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 402401: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 402405: mov ecx, dword ptr [0xae2350]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 40240b: inc eax
        R.ebx = (R.add((R.ebx >>> 0), 0x122, 32)) | 0; // 40240c: add ebx, 0x122
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 402412: mov dword ptr [esp + 0x18], eax
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 402416: movsx eax, ax
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 402419: cmp eax, ecx
        if (R.cL) { pc = 0x4023a0; continue; } // 40241b: jl 0x4023a0
        pc = 0x40241d; continue;
      case 0x40241d:
        R.sub((R.edi >>> 0), 0x10, 32); // 40241d: cmp edi, 0x10
        if (!R.cL) { pc = 0x40242f; continue; } // 402420: jge 0x40242f
        pc = 0x402422; continue;
      case 0x402422:
        R.edi = (R.pop()) | 0; // 402422: pop edi
        R.esi = (R.pop()) | 0; // 402423: pop esi
        R.ebp = (R.pop()) | 0; // 402424: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 402425: xor eax, eax
        R.ebx = (R.pop()) | 0; // 402427: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x218, 32)) | 0; // 402428: add esp, 0x218
        return R.ret(0); // 40242e: ret 
      case 0x40242f:
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 40242f: mov ecx, dword ptr [esi + 0xee]
        R.push(0x4b07d0); // 402435: push 0x4b07d0
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 40243a: movsx eax, dl
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 40243d: sub edi, eax
        R.push(0x4); // 40243f: push 4
        R.edx = (((R.ecx + R.eax * 4) | 0)) | 0; // 402441: lea edx, [ecx + eax*4]
        R.push((R.edi >>> 0)); // 402444: push edi
        R.push((R.edx >>> 0)); // 402445: push edx
        R.call(0x945333, { n: 0, thisEcx: false, calleeClean: false }); // 402446: call 0x945333
        R.push(0x40); // 40244b: push 0x40
        R.call(0x944e46, { n: 5, thisEcx: false, calleeClean: false }); // 40244d: call 0x944e46
        R.ebx = ((R.eax >>> 0)) | 0; // 402452: mov ebx, eax
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 402454: xor edi, edi
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 402456: add esp, 0x14
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 402459: cmp ebx, edi
        if (!R.zf) { pc = 0x4024c6; continue; } // 40245b: jne 0x4024c6
        pc = 0x40245d; continue;
      case 0x40245d:
        R.eax = (((R.esp + 0x128) | 0)) | 0; // 40245d: lea eax, [esp + 0x128]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 402464: lea ecx, [esp + 0x28]
        R.push((R.eax >>> 0)); // 402468: push eax
        R.push((R.ecx >>> 0)); // 402469: push ecx
        R.push((R.edi >>> 0)); // 40246a: push edi
        R.push((R.edi >>> 0)); // 40246b: push edi
        R.push(0x9870f8); // 40246c: push 0x9870f8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 402471: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 402476: add esp, 0x14
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 402479: lea edx, [esp + 0x128]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 402480: lea eax, [esp + 0x28]
        R.push(0x380); // 402484: push 0x380
        R.push((R.edx >>> 0)); // 402489: push edx
        pc = 0x40248a; continue;
      case 0x40248a:
        R.push((R.eax >>> 0)); // 40248a: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 40248b: call 0x90d130
        R.push((R.eax >>> 0)); // 402490: push eax
        R.push(0x9870e8); // 402491: push 0x9870e8
        R.push(0xae24d0); // 402496: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 40249b: call 0x944c9f
        R.push((R.edi >>> 0)); // 4024a0: push edi
        R.push(0xae24d0); // 4024a1: push 0xae24d0
        R.push(0x9870e0); // 4024a6: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4024ab: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4024b0: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 4024b3: mov dword ptr [0xb67a34], edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4024b9: xor eax, eax
        R.edi = (R.pop()) | 0; // 4024bb: pop edi
        R.esi = (R.pop()) | 0; // 4024bc: pop esi
        R.ebp = (R.pop()) | 0; // 4024bd: pop ebp
        R.ebx = (R.pop()) | 0; // 4024be: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x218, 32)) | 0; // 4024bf: add esp, 0x218
        return R.ret(0); // 4024c5: ret 
      case 0x4024c6:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 4024c6: mov dword ptr [esp + 0x14], edi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x4); // 4024ca: mov dword ptr [esp + 0x1c], 4
        pc = 0x4024d2; continue;
      case 0x4024d2:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 4024d2: xor ebp, ebp
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 4024d4: xor edi, edi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x4); // 4024d6: mov dword ptr [esp + 0x18], 4
        pc = 0x4024de; continue;
      case 0x4024de:
        R.push(0x4); // 4024de: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 4024e0: call 0x90cfc0
        R.eax = ((R.eax & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 4024e5: movsx ax, al
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 4024e9: mov edx, dword ptr [esi + 0xee]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4024ef: add esp, 4
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4024f2: movsx ecx, ax
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 4024f5: add ecx, edi
        R.sub(R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0), 0x0, 32); // 4024f7: cmp dword ptr [edx + ecx*4], 0
        if (!R.zf) { pc = 0x40251c; continue; } // 4024fb: jne 0x40251c
        pc = 0x4024fd; continue;
      case 0x4024fd:
        R.push(0x4); // 4024fd: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 4024ff: call 0x90cfc0
        R.eax = ((R.eax & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 402504: movsx ax, al
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 402508: mov edx, dword ptr [esi + 0xee]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 40250e: add esp, 4
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 402511: movsx ecx, ax
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 402514: add ecx, edi
        R.sub(R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0), 0x0, 32); // 402516: cmp dword ptr [edx + ecx*4], 0
        if (R.zf) { pc = 0x4024fd; continue; } // 40251a: je 0x4024fd
        pc = 0x40251c; continue;
      case 0x40251c:
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 40251c: mov ecx, dword ptr [esi + 0xee]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 402522: mov edx, dword ptr [esp + 0x14]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 402526: movsx eax, ax
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 402529: add eax, edi
        R.edx = (R.add((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 40252b: add edx, ebp
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 40252d: shl eax, 2
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 402530: inc ebp
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 402531: add edi, 4
        R.ecx = (R.m.u32(((R.eax + R.ecx) | 0) >>> 0)) | 0; // 402534: mov ecx, dword ptr [eax + ecx]
        R.m.w32(((R.ebx + R.edx * 4) | 0) >>> 0, (R.ecx >>> 0)); // 402537: mov dword ptr [ebx + edx*4], ecx
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 40253a: mov edx, dword ptr [esi + 0xee]
        R.m.w32(((R.eax + R.edx) | 0) >>> 0, 0x0); // 402540: mov dword ptr [eax + edx], 0
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 402547: mov eax, dword ptr [esp + 0x18]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 40254b: dec eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 40254c: mov dword ptr [esp + 0x18], eax
        if (!R.zf) { pc = 0x4024de; continue; } // 402550: jne 0x4024de
        pc = 0x402552; continue;
      case 0x402552:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 402552: mov ecx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 402556: mov eax, dword ptr [esp + 0x1c]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 40255a: add ecx, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 40255d: dec eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 40255e: mov dword ptr [esp + 0x14], ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 402562: mov dword ptr [esp + 0x1c], eax
        if (!R.zf) { pc = 0x4024d2; continue; } // 402566: jne 0x4024d2
        pc = 0x40256c; continue;
      case 0x40256c:
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 40256c: mov eax, dword ptr [esi + 0xee]
        R.push((R.eax >>> 0)); // 402572: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 402573: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 402578: add esp, 4
        R.m.w32(((R.esi + 0xee) | 0) >>> 0, (R.ebx >>> 0)); // 40257b: mov dword ptr [esi + 0xee], ebx
        R.eax = (0x1) | 0; // 402581: mov eax, 1
        R.edi = (R.pop()) | 0; // 402586: pop edi
        R.esi = (R.pop()) | 0; // 402587: pop esi
        R.ebp = (R.pop()) | 0; // 402588: pop ebp
        R.ebx = (R.pop()) | 0; // 402589: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x218, 32)) | 0; // 40258a: add esp, 0x218
        return R.ret(0); // 402590: ret 
      default: throw new Error(`f_4022c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
