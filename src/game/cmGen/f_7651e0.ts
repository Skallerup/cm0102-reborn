// 0x7651e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 55f990=18tc, 55fba0=11tc, 66a0c0=1, 66a280=3tc, 66a350=0t, 66a360=3c, 66a430=1tc, 944c9f=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7651e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7651e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7651e0:
        R.esp = (R.sub((R.esp >>> 0), 0x1ac, 32)) | 0; // 7651e0: sub esp, 0x1ac
        R.push((R.ebx >>> 0)); // 7651e6: push ebx
        R.push((R.ebp >>> 0)); // 7651e7: push ebp
        R.push((R.esi >>> 0)); // 7651e8: push esi
        R.push((R.edi >>> 0)); // 7651e9: push edi
        R.push(0x0); // 7651ea: push 0
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0xff); // 7651ec: mov byte ptr [esp + 0x14], 0xff
        R.call(0x66a0c0, { n: 1, thisEcx: false, calleeClean: false }); // 7651f1: call 0x66a0c0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7651f6: add esp, 4
        R.esi = ((R.eax >>> 0)) | 0; // 7651f9: mov esi, eax
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 7651fb: lea ecx, [esp + 0x1c]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 7651ff: mov dword ptr [esp + 0x14], esi
        R.push(0x0); // 765203: push 0
        R.push((R.esi >>> 0)); // 765205: push esi
        R.push(0x0); // 765206: push 0
        R.call(0x66a280, { n: 3, thisEcx: true, calleeClean: true }); // 765208: call 0x66a280
        R.ebp = (R.m.u32(((R.esp + 0x1c4) | 0) >>> 0)) | 0; // 76520d: mov ebp, dword ptr [esp + 0x1c4]
        R.ebx = (R.m.u32(((R.esp + 0x1c0) | 0) >>> 0)) | 0; // 765214: mov ebx, dword ptr [esp + 0x1c0]
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 76521b: mov edi, dword ptr [esp + 0x14]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 76521f: xor eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 765221: mov dword ptr [esp + 0x18], eax
        pc = 0x76522b; continue; // 765225: jmp 0x76522b
      case 0x765227:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 765227: mov esi, dword ptr [esp + 0x14]
        pc = 0x76522b; continue;
      case 0x76522b:
        R.eax = (((R.m.u8(((R.eax + R.esi) | 0) >>> 0)) << 24 >> 24)) | 0; // 76522b: movsx eax, byte ptr [eax + esi]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 76522f: lea eax, [eax + eax*8]
        R.esi = (R.m.u32(((R.eax * 8 + 0xb63d60) | 0) >>> 0)) | 0; // 765232: mov esi, dword ptr [eax*8 + 0xb63d60]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 765239: test esi, esi
        if (R.zf) { pc = 0x765461; continue; } // 76523b: je 0x765461
        pc = 0x765241; continue;
      case 0x765241:
        R.ecx = (((R.esi + 0x4) | 0)) | 0; // 765241: lea ecx, [esi + 4]
        R.edx = (((R.esp + 0xf4) | 0)) | 0; // 765244: lea edx, [esp + 0xf4]
        R.push((R.ecx >>> 0)); // 76524b: push ecx
        R.push(0x991944); // 76524c: push 0x991944
        R.push((R.edx >>> 0)); // 765251: push edx
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 765252: call 0x944c9f
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 765257: mov al, byte ptr [esi + 0x11c]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 76525d: add esp, 0xc
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 765260: test al, al
        if (R.zf) { pc = 0x765461; continue; } // 765262: je 0x765461
        pc = 0x765268; continue;
      case 0x765268:
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 765268: lea ecx, [esp + 0x1c]
        R.call(0x66a350, { n: 0, thisEcx: true, calleeClean: false }); // 76526c: call 0x66a350
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 765271: cmp al, 1
        if (R.cLE) { pc = 0x765339; continue; } // 765273: jle 0x765339
        pc = 0x765279; continue;
      case 0x765279:
        R.push((R.esi >>> 0)); // 765279: push esi
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 76527a: lea ecx, [esp + 0x20]
        R.call(0x66a430, { n: 1, thisEcx: true, calleeClean: true }); // 76527e: call 0x66a430
        R.sub(((R.eax >>> 0) & 0xff), R.m.u8(((R.esp + 0x10) | 0) >>> 0), 8); // 765283: cmp al, byte ptr [esp + 0x10]
        if (R.zf) { pc = 0x765339; continue; } // 765287: je 0x765339
        pc = 0x76528d; continue;
      case 0x76528d:
        R.push((R.esi >>> 0)); // 76528d: push esi
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 76528e: lea ecx, [esp + 0x20]
        R.call(0x66a430, { n: 1, thisEcx: true, calleeClean: true }); // 765292: call 0x66a430
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 765297: mov byte ptr [esp + 0x10], al
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 76529b: lea ecx, [esp + 0x1c]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 76529f: mov eax, dword ptr [esp + 0x10]
        R.push((R.eax >>> 0)); // 7652a3: push eax
        R.push(0x7d0); // 7652a4: push 0x7d0
        R.push(0xde1f64); // 7652a9: push 0xde1f64
        R.call(0x66a360, { n: 3, thisEcx: false, calleeClean: true }); // 7652ae: call 0x66a360
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7652b3: mov cx, word ptr [0xaebdea]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7652ba: mov dx, word ptr [0xaebdec]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7652c1: mov ax, word ptr [0xae31aa]
        R.push((R.ebx >>> 0)); // 7652c7: push ebx
        R.push(0x0); // 7652c8: push 0
        R.push(0x0); // 7652ca: push 0
        R.push(0x0); // 7652cc: push 0
        R.push(0xde1f64); // 7652ce: push 0xde1f64
        R.push((R.ecx >>> 0)); // 7652d3: push ecx
        R.push(0x1); // 7652d4: push 1
        R.push(0x1); // 7652d6: push 1
        R.push((R.edx >>> 0)); // 7652d8: push edx
        R.push((R.eax >>> 0)); // 7652d9: push eax
        R.push(0x10); // 7652da: push 0x10
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7652dc: movsx eax, word ptr [0xb77c7a]
        R.push(0x0); // 7652e3: push 0
        R.push(0x0); // 7652e5: push 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7652e7: lea ecx, [eax + eax*2]
        R.push(0x0); // 7652ea: push 0
        R.push(0x0); // 7652ec: push 0
        R.push(0x0); // 7652ee: push 0
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 7652f0: shl ecx, 8
        R.push(0x0); // 7652f3: push 0
        R.push(0x2); // 7652f5: push 2
        R.ecx = (R.m.u32(((R.ecx + 0xb74c4c) | 0) >>> 0)) | 0; // 7652f7: mov ecx, dword ptr [ecx + 0xb74c4c]
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 7652fd: call 0x55f990
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 765302: mov dx, word ptr [0xae31aa]
        R.push((R.eax >>> 0)); // 765309: push eax
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 76530a: movsx eax, word ptr [0xb77c7a]
        R.push((R.edx >>> 0)); // 765311: push edx
        R.push(0x30); // 765312: push 0x30
        R.push(0x0); // 765314: push 0
        R.push(0x0); // 765316: push 0
        R.push(0x0); // 765318: push 0
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 76531a: lea eax, [eax + eax*2]
        R.push(0x0); // 76531d: push 0
        R.push(0x0); // 76531f: push 0
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 765321: shl eax, 8
        R.push(0x0); // 765324: push 0
        R.push(0x0); // 765326: push 0
        R.ecx = (R.m.u32(((R.eax + 0xb74c4c) | 0) >>> 0)) | 0; // 765328: mov ecx, dword ptr [eax + 0xb74c4c]
        R.push(0x0); // 76532e: push 0
        R.call(0x55fba0, { n: 11, thisEcx: true, calleeClean: true }); // 765330: call 0x55fba0
        R.edi = ((R.eax >>> 0)) | 0; // 765335: mov edi, eax
        pc = 0x765348; continue; // 765337: jmp 0x765348
      case 0x765339:
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 765339: lea ecx, [esp + 0x1c]
        R.call(0x66a350, { n: 0, thisEcx: true, calleeClean: false }); // 76533d: call 0x66a350
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 765342: cmp al, 1
        if (!R.zf) { pc = 0x765348; continue; } // 765344: jne 0x765348
        pc = 0x765346; continue;
      case 0x765346:
        R.edi = ((R.ebx >>> 0)) | 0; // 765346: mov edi, ebx
        pc = 0x765348; continue;
      case 0x765348:
        R.eax = (R.m.u32(((R.esp + 0x1c8) | 0) >>> 0)) | 0; // 765348: mov eax, dword ptr [esp + 0x1c8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76534f: test eax, eax
        if (R.zf) { pc = 0x765411; continue; } // 765351: je 0x765411
        pc = 0x765357; continue;
      case 0x765357:
        R.ecx = (((R.esp + 0xf4) | 0)) | 0; // 765357: lea ecx, [esp + 0xf4]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 76535e: lea edx, [esp + 0x2c]
        R.push((R.ecx >>> 0)); // 765362: push ecx
        R.push(0x98ed14); // 765363: push 0x98ed14
        R.push((R.edx >>> 0)); // 765368: push edx
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 765369: call 0x944c9f
        R.eax = (R.m.u32(((R.esp + 0x1d4) | 0) >>> 0)) | 0; // 76536e: mov eax, dword ptr [esp + 0x1d4]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 765375: add esp, 0xc
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 765378: cmp esi, eax
        R.push((R.edi >>> 0)); // 76537a: push edi
        R.push((R.esi >>> 0)); // 76537b: push esi
        R.push((R.ebp >>> 0)); // 76537c: push ebp
        R.push(0x0); // 76537d: push 0
        if (!R.zf) { pc = 0x7653cc; continue; } // 76537f: jne 0x7653cc
        pc = 0x765381; continue;
      case 0x765381:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 765381: mov cx, word ptr [0xaebdea]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 765388: mov dx, word ptr [0xaebdec]
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 76538f: lea eax, [esp + 0x3c]
        R.push((R.eax >>> 0)); // 765393: push eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 765394: mov ax, word ptr [0xae31aa]
        R.push((R.ecx >>> 0)); // 76539a: push ecx
        R.push(0x1); // 76539b: push 1
        R.push(0x1); // 76539d: push 1
        R.push((R.edx >>> 0)); // 76539f: push edx
        R.push((R.eax >>> 0)); // 7653a0: push eax
        R.push(0x10); // 7653a1: push 0x10
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7653a3: movsx eax, word ptr [0xb77c7a]
        R.push(0x0); // 7653aa: push 0
        R.push(0x0); // 7653ac: push 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7653ae: lea ecx, [eax + eax*2]
        R.push(0x0); // 7653b1: push 0
        R.push(0x0); // 7653b3: push 0
        R.push(0x0); // 7653b5: push 0
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 7653b7: shl ecx, 8
        R.push(0x0); // 7653ba: push 0
        R.push(0x2002); // 7653bc: push 0x2002
        R.ecx = (R.m.u32(((R.ecx + 0xb74c4c) | 0) >>> 0)) | 0; // 7653c1: mov ecx, dword ptr [ecx + 0xb74c4c]
        pc = 0x76545c; continue; // 7653c7: jmp 0x76545c
      case 0x7653cc:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7653cc: mov ax, word ptr [0xaebdea]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7653d2: mov cx, word ptr [0xaebdec]
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 7653d9: lea edx, [esp + 0x3c]
        R.push((R.edx >>> 0)); // 7653dd: push edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7653de: mov dx, word ptr [0xae31aa]
        R.push((R.eax >>> 0)); // 7653e5: push eax
        R.push(0x1); // 7653e6: push 1
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7653e8: movsx eax, word ptr [0xb77c7a]
        R.push(0x1); // 7653ef: push 1
        R.push((R.ecx >>> 0)); // 7653f1: push ecx
        R.push((R.edx >>> 0)); // 7653f2: push edx
        R.push(0x10); // 7653f3: push 0x10
        R.push(0x0); // 7653f5: push 0
        R.push(0x0); // 7653f7: push 0
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7653f9: lea eax, [eax + eax*2]
        R.push(0x0); // 7653fc: push 0
        R.push(0x0); // 7653fe: push 0
        R.push(0x0); // 765400: push 0
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 765402: shl eax, 8
        R.push(0x0); // 765405: push 0
        R.push(0x2); // 765407: push 2
        R.ecx = (R.m.u32(((R.eax + 0xb74c4c) | 0) >>> 0)) | 0; // 765409: mov ecx, dword ptr [eax + 0xb74c4c]
        pc = 0x76545c; continue; // 76540f: jmp 0x76545c
      case 0x765411:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 765411: mov dx, word ptr [0xaebdea]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 765418: mov ax, word ptr [0xaebdec]
        R.push((R.edi >>> 0)); // 76541e: push edi
        R.push((R.esi >>> 0)); // 76541f: push esi
        R.push((R.ebp >>> 0)); // 765420: push ebp
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 765421: lea ecx, [esp + 0x100]
        R.push(0x0); // 765428: push 0
        R.push((R.ecx >>> 0)); // 76542a: push ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76542b: mov cx, word ptr [0xae31aa]
        R.push((R.edx >>> 0)); // 765432: push edx
        R.push(0x1); // 765433: push 1
        R.push(0x1); // 765435: push 1
        R.push((R.eax >>> 0)); // 765437: push eax
        R.push((R.ecx >>> 0)); // 765438: push ecx
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 765439: movsx eax, word ptr [0xb77c7a]
        R.push(0x10); // 765440: push 0x10
        R.push(0x0); // 765442: push 0
        R.push(0x0); // 765444: push 0
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 765446: lea edx, [eax + eax*2]
        R.push(0x0); // 765449: push 0
        R.push(0x0); // 76544b: push 0
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 76544d: shl edx, 8
        R.push(0x0); // 765450: push 0
        R.push(0x0); // 765452: push 0
        R.ecx = (R.m.u32(((R.edx + 0xb74c4c) | 0) >>> 0)) | 0; // 765454: mov ecx, dword ptr [edx + 0xb74c4c]
        R.push(0x2); // 76545a: push 2
        pc = 0x76545c; continue;
      case 0x76545c:
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 76545c: call 0x55f990
        pc = 0x765461; continue;
      case 0x765461:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 765461: mov eax, dword ptr [esp + 0x18]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 765465: inc eax
        R.sub((R.eax >>> 0), 0x23, 32); // 765466: cmp eax, 0x23
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 765469: mov dword ptr [esp + 0x18], eax
        if (R.cL) { pc = 0x765227; continue; } // 76546d: jl 0x765227
        pc = 0x765473; continue;
      case 0x765473:
        R.edi = (R.pop()) | 0; // 765473: pop edi
        R.esi = (R.pop()) | 0; // 765474: pop esi
        R.ebp = (R.pop()) | 0; // 765475: pop ebp
        R.ebx = (R.pop()) | 0; // 765476: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x1ac, 32)) | 0; // 765477: add esp, 0x1ac
        return R.ret(0); // 76547d: ret 
      default: throw new Error(`f_7651e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
