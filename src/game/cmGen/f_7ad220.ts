// 0x7ad220 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 544410=2, 600a50=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7ad220(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7ad220;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7ad220:
        R.push((R.ebx >>> 0)); // 7ad220: push ebx
        R.push((R.ebp >>> 0)); // 7ad221: push ebp
        R.ebp = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 7ad222: mov ebp, dword ptr [esp + 0xc]
        R.push((R.esi >>> 0)); // 7ad226: push esi
        R.push((R.edi >>> 0)); // 7ad227: push edi
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7ad228: mov edi, dword ptr [esp + 0x18]
        R.esi = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 7ad22c: mov esi, dword ptr [ebp + 0x61]
        R.push(0x14); // 7ad22f: push 0x14
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7ad231: mov cx, word ptr [edi + 0x80]
        R.eax = (((R.m.u16(((R.esi + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 7ad238: movsx eax, word ptr [esi + 0xb]
        R.ebx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7ad23c: movsx ebx, cx
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 7ad23f: sub eax, ebx
        R.edx = R.eax < 0 ? -1 : 0; // 7ad241: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7ad242: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7ad244: sub eax, edx
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7ad246: sub ecx, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x7) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7ad248: mov ax, word ptr [esi + 7]
        { const p = BigInt(((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) * BigInt(50); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = ((R.eax & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 7ad24c: imul ax, ax, 0x32
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7ad250: movsx eax, ax
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 7ad253: sub eax, ebx
        R.edx = R.eax < 0 ? -1 : 0; // 7ad255: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7ad256: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7ad258: sub eax, edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x5) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7ad25a: mov dx, word ptr [esi + 5]
        { const p = BigInt(((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) * BigInt(50); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = ((R.edx & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 7ad25e: imul dx, dx, 0x32
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7ad262: sub ecx, eax
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7ad264: movsx eax, dx
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 7ad267: sub eax, ebx
        R.edx = R.eax < 0 ? -1 : 0; // 7ad269: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7ad26a: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7ad26c: sub eax, edx
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7ad26e: sub ecx, eax
        R.ecx = (R.add((R.ecx >>> 0), 0x1388, 32)) | 0; // 7ad270: add ecx, 0x1388
        R.esi = ((R.ecx >>> 0)) | 0; // 7ad276: mov esi, ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ad278: call 0x90cfc0
        R.ecx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 7ad27d: mov ecx, dword ptr [ebp + 0x61]
        R.eax = (R.add((R.eax >>> 0), 0x64, 32)) | 0; // 7ad280: add eax, 0x64
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ad283: add esp, 4
        R.edx = (((R.m.u16(((R.ecx + 0x7) | 0) >>> 0)) << 16 >> 16)) | 0; // 7ad286: movsx edx, word ptr [ecx + 7]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 7ad28a: cmp edx, eax
        if (R.cLE) { pc = 0x7ad2e4; continue; } // 7ad28c: jle 0x7ad2e4
        pc = 0x7ad28e; continue;
      case 0x7ad28e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x7f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7ad28e: mov al, byte ptr [edi + 0x7f]
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 7ad291: cmp al, 0x14
        if (!R.zf) { pc = 0x7ad2aa; continue; } // 7ad293: jne 0x7ad2aa
        pc = 0x7ad295; continue;
      case 0x7ad295:
        R.eax = (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 7ad295: movsx eax, word ptr [edi + 0x80]
        R.edx = R.eax < 0 ? -1 : 0; // 7ad29c: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7ad29d: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 7ad29f: sar eax, 1
        R.esi = (((R.esi + R.eax + 0x1b58) | 0)) | 0; // 7ad2a1: lea esi, [esi + eax + 0x1b58]
        pc = 0x7ad2e4; continue; // 7ad2a8: jmp 0x7ad2e4
      case 0x7ad2aa:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7ad2aa: movsx eax, al
        R.push((R.eax >>> 0)); // 7ad2ad: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ad2ae: call 0x90cfc0
        R.push(0x14); // 7ad2b3: push 0x14
        R.ebx = ((R.eax >>> 0)) | 0; // 7ad2b5: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ad2b7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7ad2bc: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 7ad2bf: cmp ebx, eax
        if (R.cLE) { pc = 0x7ad2e4; continue; } // 7ad2c1: jle 0x7ad2e4
        pc = 0x7ad2c3; continue;
      case 0x7ad2c3:
        R.eax = (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 7ad2c3: movsx eax, word ptr [edi + 0x80]
        R.edx = R.eax < 0 ? -1 : 0; // 7ad2ca: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7ad2cb: sub eax, edx
        R.ecx = ((R.eax >>> 0)) | 0; // 7ad2cd: mov ecx, eax
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.edi + 0x7f) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 7ad2cf: movsx ax, byte ptr [edi + 0x7f]
        R.eax = (R.add((R.eax >>> 0), 0x64, 32)) | 0; // 7ad2d4: add eax, 0x64
        R.ecx = (R.sar((R.ecx >>> 0), 0x1, 32)) | 0; // 7ad2d7: sar ecx, 1
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 7ad2d9: lea eax, [eax + eax*4]
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 7ad2dc: add ecx, esi
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7ad2de: lea edx, [eax + eax*4]
        R.esi = (((R.ecx + R.edx * 2) | 0)) | 0; // 7ad2e1: lea esi, [ecx + edx*2]
        pc = 0x7ad2e4; continue;
      case 0x7ad2e4:
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 7ad2e4: mov eax, dword ptr [ebp + 0x61]
        R.ebx = (0x78) | 0; // 7ad2e7: mov ebx, 0x78
        R.sub(R.m.u16(((R.eax + 0x7) | 0) >>> 0), 0x32, 16); // 7ad2ec: cmp word ptr [eax + 7], 0x32
        if (R.cLE) { pc = 0x7ad3aa; continue; } // 7ad2f1: jle 0x7ad3aa
        pc = 0x7ad2f7; continue;
      case 0x7ad2f7:
        R.eax = (R.m.u32(((R.edi + 0x57) | 0) >>> 0)) | 0; // 7ad2f7: mov eax, dword ptr [edi + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7ad2fa: test eax, eax
        if (R.zf) { pc = 0x7ad3aa; continue; } // 7ad2fc: je 0x7ad3aa
        pc = 0x7ad302; continue;
      case 0x7ad302:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7ad302: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 7ad304: mov edx, dword ptr [0xadadfc]
        R.sub(R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0), 0x0, 32); // 7ad30a: cmp dword ptr [edx + ecx*4], 0
        if (R.zf) { pc = 0x7ad3aa; continue; } // 7ad30e: je 0x7ad3aa
        pc = 0x7ad314; continue;
      case 0x7ad314:
        R.push(0x0); // 7ad314: push 0
        R.push(0x0); // 7ad316: push 0
        R.push(0x1); // 7ad318: push 1
        R.push(0x1); // 7ad31a: push 1
        R.push((R.edi >>> 0)); // 7ad31c: push edi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 7ad31d: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7ad322: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7ad325: test eax, eax
        if (R.zf) { pc = 0x7ad359; continue; } // 7ad327: je 0x7ad359
        pc = 0x7ad329; continue;
      case 0x7ad329:
        R.ecx = (R.m.u32(((0xae2d14) | 0) >>> 0)) | 0; // 7ad329: mov ecx, dword ptr [0xae2d14]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7ad32f: test ecx, ecx
        if (R.zf) { pc = 0x7ad359; continue; } // 7ad331: je 0x7ad359
        pc = 0x7ad333; continue;
      case 0x7ad333:
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 7ad333: mov eax, dword ptr [ebp + 0x61]
        R.sub(R.m.u16(((R.eax + 0x7) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 7ad336: cmp word ptr [eax + 7], bx
        if (R.cLE) { pc = 0x7ad359; continue; } // 7ad33a: jle 0x7ad359
        pc = 0x7ad33c; continue;
      case 0x7ad33c:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7ad33c: mov eax, dword ptr [edi]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 7ad33e: lea edx, [eax + eax*2]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx * 2 + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7ad341: mov al, byte ptr [ecx + edx*2 + 4]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7ad345: test al, al
        if (!R.cL) { pc = 0x7ad351; continue; } // 7ad347: jge 0x7ad351
        pc = 0x7ad349; continue;
      case 0x7ad349:
        R.esi = (R.add((R.esi >>> 0), 0x1f4, 32)) | 0; // 7ad349: add esi, 0x1f4
        pc = 0x7ad359; continue; // 7ad34f: jmp 0x7ad359
      case 0x7ad351:
        if (!R.zf) { pc = 0x7ad359; continue; } // 7ad351: jne 0x7ad359
        pc = 0x7ad353; continue;
      case 0x7ad353:
        R.esi = (R.add((R.esi >>> 0), 0xfa, 32)) | 0; // 7ad353: add esi, 0xfa
        pc = 0x7ad359; continue;
      case 0x7ad359:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7ad359: mov ax, word ptr [edi + 0x80]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1676, 16); // 7ad360: cmp ax, 0x1676
        if (R.cLE) { pc = 0x7ad382; continue; } // 7ad364: jle 0x7ad382
        pc = 0x7ad366; continue;
      case 0x7ad366:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7ad366: mov al, byte ptr [esp + 0x1c]
        R.sub(((R.eax >>> 0) & 0xff), 0x28, 8); // 7ad36a: cmp al, 0x28
        if (!R.cL) { pc = 0x7ad376; continue; } // 7ad36c: jge 0x7ad376
        pc = 0x7ad36e; continue;
      case 0x7ad36e:
        R.esi = (R.add((R.esi >>> 0), 0x3e8, 32)) | 0; // 7ad36e: add esi, 0x3e8
        pc = 0x7ad3aa; continue; // 7ad374: jmp 0x7ad3aa
      case 0x7ad376:
        R.sub(((R.eax >>> 0) & 0xff), 0x2d, 8); // 7ad376: cmp al, 0x2d
        if (!R.cL) { pc = 0x7ad3a4; continue; } // 7ad378: jge 0x7ad3a4
        pc = 0x7ad37a; continue;
      case 0x7ad37a:
        R.esi = (R.add((R.esi >>> 0), 0x2ee, 32)) | 0; // 7ad37a: add esi, 0x2ee
        pc = 0x7ad3aa; continue; // 7ad380: jmp 0x7ad3aa
      case 0x7ad382:
        R.sub(((R.eax >>> 0) & 0xffff), 0x109a, 16); // 7ad382: cmp ax, 0x109a
        if (R.cLE) { pc = 0x7ad3a4; continue; } // 7ad386: jle 0x7ad3a4
        pc = 0x7ad388; continue;
      case 0x7ad388:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7ad388: mov al, byte ptr [esp + 0x1c]
        R.sub(((R.eax >>> 0) & 0xff), 0x23, 8); // 7ad38c: cmp al, 0x23
        if (!R.cL) { pc = 0x7ad398; continue; } // 7ad38e: jge 0x7ad398
        pc = 0x7ad390; continue;
      case 0x7ad390:
        R.esi = (R.add((R.esi >>> 0), 0x2ee, 32)) | 0; // 7ad390: add esi, 0x2ee
        pc = 0x7ad3aa; continue; // 7ad396: jmp 0x7ad3aa
      case 0x7ad398:
        R.sub(((R.eax >>> 0) & 0xff), 0x28, 8); // 7ad398: cmp al, 0x28
        if (!R.cL) { pc = 0x7ad3a4; continue; } // 7ad39a: jge 0x7ad3a4
        pc = 0x7ad39c; continue;
      case 0x7ad39c:
        R.esi = (R.add((R.esi >>> 0), 0x1f4, 32)) | 0; // 7ad39c: add esi, 0x1f4
        pc = 0x7ad3aa; continue; // 7ad3a2: jmp 0x7ad3aa
      case 0x7ad3a4:
        R.esi = (R.add((R.esi >>> 0), 0xfa, 32)) | 0; // 7ad3a4: add esi, 0xfa
        pc = 0x7ad3aa; continue;
      case 0x7ad3aa:
        R.eax = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 7ad3aa: mov eax, dword ptr [edi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7ad3b0: test eax, eax
        if (R.zf) { pc = 0x7ad48f; continue; } // 7ad3b2: je 0x7ad48f
        pc = 0x7ad3b8; continue;
      case 0x7ad3b8:
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 7ad3b8: mov ecx, dword ptr [eax + 0x69]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7ad3bb: test ecx, ecx
        if (R.zf) { pc = 0x7ad48f; continue; } // 7ad3bd: je 0x7ad48f
        pc = 0x7ad3c3; continue;
      case 0x7ad3c3:
        R.push(0x0); // 7ad3c3: push 0
        R.push(0x0); // 7ad3c5: push 0
        R.push(0x1); // 7ad3c7: push 1
        R.push(0x1); // 7ad3c9: push 1
        R.push((R.edi >>> 0)); // 7ad3cb: push edi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 7ad3cc: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7ad3d1: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7ad3d4: test eax, eax
        if (!R.zf) { pc = 0x7ad48f; continue; } // 7ad3d6: jne 0x7ad48f
        pc = 0x7ad3dc; continue;
      case 0x7ad3dc:
        R.eax = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 7ad3dc: mov eax, dword ptr [edi + 0xcf]
        R.push(0x4b); // 7ad3e2: push 0x4b
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 7ad3e4: mov ecx, dword ptr [eax + 0x69]
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x22) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 7ad3e7: movsx ax, byte ptr [ecx + 0x22]
        R.eax = (R.sub((R.eax >>> 0), 0xa, 32)) | 0; // 7ad3ec: sub eax, 0xa
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7ad3ef: lea eax, [eax + eax*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7ad3f2: lea edx, [eax + eax*4]
        R.esi = (((R.esi + R.edx * 2) | 0)) | 0; // 7ad3f5: lea esi, [esi + edx*2]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ad3f8: call 0x90cfc0
        R.ecx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 7ad3fd: mov ecx, dword ptr [ebp + 0x61]
        R.eax = (R.add((R.eax >>> 0), 0x64, 32)) | 0; // 7ad400: add eax, 0x64
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ad403: add esp, 4
        R.edx = (((R.m.u16(((R.ecx + 0x7) | 0) >>> 0)) << 16 >> 16)) | 0; // 7ad406: movsx edx, word ptr [ecx + 7]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 7ad40a: cmp edx, eax
        if (R.cLE) { pc = 0x7ad434; continue; } // 7ad40c: jle 0x7ad434
        pc = 0x7ad40e; continue;
      case 0x7ad40e:
        R.eax = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 7ad40e: mov eax, dword ptr [edi + 0xcf]
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 7ad414: mov eax, dword ptr [eax + 0x69]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7ad417: mov cl, byte ptr [eax + 0x18]
        R.push((R.ecx >>> 0)); // 7ad41a: push ecx
        R.push((R.eax >>> 0)); // 7ad41b: push eax
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 7ad41c: call 0x544410
        R.eax = ((R.eax & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 7ad421: movsx ax, al
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7ad425: add esp, 8
        R.eax = (R.sub((R.eax >>> 0), 0xa, 32)) | 0; // 7ad428: sub eax, 0xa
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7ad42b: lea eax, [eax + eax*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7ad42e: lea edx, [eax + eax*4]
        R.esi = (((R.esi + R.edx * 4) | 0)) | 0; // 7ad431: lea esi, [esi + edx*4]
        pc = 0x7ad434; continue;
      case 0x7ad434:
        R.eax = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 7ad434: mov eax, dword ptr [edi + 0xcf]
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 7ad43a: mov eax, dword ptr [eax + 0x69]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7ad43d: mov cl, byte ptr [eax + 0x18]
        R.push((R.ecx >>> 0)); // 7ad440: push ecx
        R.push((R.eax >>> 0)); // 7ad441: push eax
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 7ad442: call 0x544410
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7ad447: movsx edx, al
        R.eax = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 7ad44a: mov eax, dword ptr [edi + 0xcf]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7ad450: add esp, 8
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 7ad453: mov ecx, dword ptr [eax + 0x69]
        R.eax = (((R.m.u8(((R.ecx + 0x22) | 0) >>> 0)) << 24 >> 24)) | 0; // 7ad456: movsx eax, byte ptr [ecx + 0x22]
        R.ecx = (((R.m.u8(((R.edi + 0x7f) | 0) >>> 0)) << 24 >> 24)) | 0; // 7ad45a: movsx ecx, byte ptr [edi + 0x7f]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7ad45e: add edx, eax
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 7ad460: add edx, ecx
        R.sub((R.edx >>> 0), 0x28, 32); // 7ad462: cmp edx, 0x28
        if (R.cLE) { pc = 0x7ad4d6; continue; } // 7ad465: jle 0x7ad4d6
        pc = 0x7ad467; continue;
      case 0x7ad467:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7ad467: mov ax, word ptr [edi + 0x80]
        R.sub(((R.eax >>> 0) & 0xffff), 0x109a, 16); // 7ad46e: cmp ax, 0x109a
        if (R.cLE) { pc = 0x7ad4d6; continue; } // 7ad472: jle 0x7ad4d6
        pc = 0x7ad474; continue;
      case 0x7ad474:
        R.edx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 7ad474: mov edx, dword ptr [ebp + 0x61]
        R.sub(R.m.u16(((R.edx + 0x7) | 0) >>> 0), 0x50, 16); // 7ad477: cmp word ptr [edx + 7], 0x50
        if (R.cLE) { pc = 0x7ad4d6; continue; } // 7ad47c: jle 0x7ad4d6
        pc = 0x7ad47e; continue;
      case 0x7ad47e:
        R.sub(((R.esi >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 7ad47e: cmp si, ax
        if (!R.cL) { pc = 0x7ad487; continue; } // 7ad481: jge 0x7ad487
        pc = 0x7ad483; continue;
      case 0x7ad483:
        R.esi = ((R.eax >>> 0)) | 0; // 7ad483: mov esi, eax
        pc = 0x7ad4d6; continue; // 7ad485: jmp 0x7ad4d6
      case 0x7ad487:
        R.esi = (R.add((R.esi >>> 0), 0xfa, 32)) | 0; // 7ad487: add esi, 0xfa
        pc = 0x7ad4d6; continue; // 7ad48d: jmp 0x7ad4d6
      case 0x7ad48f:
        R.push(0x0); // 7ad48f: push 0
        R.push(0x0); // 7ad491: push 0
        R.push(0x1); // 7ad493: push 1
        R.push(0x1); // 7ad495: push 1
        R.push((R.edi >>> 0)); // 7ad497: push edi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 7ad498: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7ad49d: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7ad4a0: test eax, eax
        if (R.zf) { pc = 0x7ad4d6; continue; } // 7ad4a2: je 0x7ad4d6
        pc = 0x7ad4a4; continue;
      case 0x7ad4a4:
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 7ad4a4: mov eax, dword ptr [ebp + 0x61]
        R.esi = (R.add((R.esi >>> 0), 0xc8, 32)) | 0; // 7ad4a7: add esi, 0xc8
        R.sub(R.m.u16(((R.eax + 0x7) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 7ad4ad: cmp word ptr [eax + 7], bx
        if (R.cLE) { pc = 0x7ad4d6; continue; } // 7ad4b1: jle 0x7ad4d6
        pc = 0x7ad4b3; continue;
      case 0x7ad4b3:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x7f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7ad4b3: mov cl, byte ptr [edi + 0x7f]
        R.sub(((R.ecx >>> 0) & 0xff), 0x14, 8); // 7ad4b6: cmp cl, 0x14
        if (!R.zf) { pc = 0x7ad4c9; continue; } // 7ad4b9: jne 0x7ad4c9
        pc = 0x7ad4bb; continue;
      case 0x7ad4bb:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7ad4bb: mov ax, word ptr [edi + 0x80]
        R.sub(((R.esi >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 7ad4c2: cmp si, ax
        if (!R.cL) { pc = 0x7ad4c9; continue; } // 7ad4c5: jge 0x7ad4c9
        pc = 0x7ad4c7; continue;
      case 0x7ad4c7:
        R.esi = ((R.eax >>> 0)) | 0; // 7ad4c7: mov esi, eax
        pc = 0x7ad4c9; continue;
      case 0x7ad4c9:
        R.eax = ((R.eax & 0xffff0000) | (((((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 7ad4c9: movsx ax, cl
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 7ad4cd: lea eax, [eax + eax*4]
        R.ecx = (((R.eax + R.esi) | 0)) | 0; // 7ad4d0: lea ecx, [eax + esi]
        R.esi = (((R.ecx + R.eax * 4) | 0)) | 0; // 7ad4d3: lea esi, [ecx + eax*4]
        pc = 0x7ad4d6; continue;
      case 0x7ad4d6:
        R.ecx = (R.m.u32(((R.ebp + 0x1a) | 0) >>> 0)) | 0; // 7ad4d6: mov ecx, dword ptr [ebp + 0x1a]
        R.ebx = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 7ad4d9: mov ebx, dword ptr [edi + 0x53]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 7ad4dc: cmp ecx, ebx
        if (!R.zf) { pc = 0x7ad4e6; continue; } // 7ad4de: jne 0x7ad4e6
        pc = 0x7ad4e0; continue;
      case 0x7ad4e0:
        R.esi = (R.add((R.esi >>> 0), 0x3e8, 32)) | 0; // 7ad4e0: add esi, 0x3e8
        pc = 0x7ad4e6; continue;
      case 0x7ad4e6:
        R.edi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7ad4e6: mov edi, dword ptr [edi]
        R.eax = (R.m.u32(((0x9d0430) | 0) >>> 0)) | 0; // 7ad4e8: mov eax, dword ptr [0x9d0430]
        R.ebp = (R.m.u32(((0x9cf510) | 0) >>> 0)) | 0; // 7ad4ed: mov ebp, dword ptr [0x9cf510]
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 7ad4f3: cmp edi, eax
        if (R.zf) { pc = 0x7ad50b; continue; } // 7ad4f5: je 0x7ad50b
        pc = 0x7ad4f7; continue;
      case 0x7ad4f7:
        R.sub((R.edi >>> 0), R.m.u32(((0x9d0434) | 0) >>> 0), 32); // 7ad4f7: cmp edi, dword ptr [0x9d0434]
        if (R.zf) { pc = 0x7ad50b; continue; } // 7ad4fd: je 0x7ad50b
        pc = 0x7ad4ff; continue;
      case 0x7ad4ff:
        R.sub((R.edi >>> 0), R.m.u32(((0x9d043c) | 0) >>> 0), 32); // 7ad4ff: cmp edi, dword ptr [0x9d043c]
        if (!R.zf) { pc = 0x7ad527; continue; } // 7ad505: jne 0x7ad527
        pc = 0x7ad507; continue;
      case 0x7ad507:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7ad507: test ecx, ecx
        if (R.zf) { pc = 0x7ad527; continue; } // 7ad509: je 0x7ad527
        pc = 0x7ad50b; continue;
      case 0x7ad50b:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7ad50b: mov eax, dword ptr [ecx]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 7ad50d: cmp eax, ebp
        if (!R.zf) { pc = 0x7ad519; continue; } // 7ad50f: jne 0x7ad519
        pc = 0x7ad511; continue;
      case 0x7ad511:
        R.esi = (R.add((R.esi >>> 0), 0x3e8, 32)) | 0; // 7ad511: add esi, 0x3e8
        pc = 0x7ad527; continue; // 7ad517: jmp 0x7ad527
      case 0x7ad519:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2e4) | 0) >>> 0), 32); // 7ad519: cmp eax, dword ptr [0x9cf2e4]
        if (!R.zf) { pc = 0x7ad527; continue; } // 7ad51f: jne 0x7ad527
        pc = 0x7ad521; continue;
      case 0x7ad521:
        R.esi = (R.sub((R.esi >>> 0), 0x2ee, 32)) | 0; // 7ad521: sub esi, 0x2ee
        pc = 0x7ad527; continue;
      case 0x7ad527:
        R.edx = (R.m.u32(((0x9cf45c) | 0) >>> 0)) | 0; // 7ad527: mov edx, dword ptr [0x9cf45c]
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 7ad52d: mov eax, dword ptr [ebx]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 7ad52f: cmp eax, edx
        if (!R.zf) { pc = 0x7ad57d; continue; } // 7ad531: jne 0x7ad57d
        pc = 0x7ad533; continue;
      case 0x7ad533:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7ad533: mov eax, dword ptr [ecx]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 7ad535: cmp eax, ebp
        if (!R.zf) { pc = 0x7ad552; continue; } // 7ad537: jne 0x7ad552
        pc = 0x7ad539; continue;
      case 0x7ad539:
        R.esi = (R.sub((R.esi >>> 0), 0x2ee, 32)) | 0; // 7ad539: sub esi, 0x2ee
        R.edx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7ad53f: movsx edx, si
        R.push((R.edx >>> 0)); // 7ad542: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ad543: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ad548: add esp, 4
        R.edi = (R.pop()) | 0; // 7ad54b: pop edi
        R.esi = (R.pop()) | 0; // 7ad54c: pop esi
        R.ebp = (R.pop()) | 0; // 7ad54d: pop ebp
        R.ebx = (R.pop()) | 0; // 7ad54e: pop ebx
        return R.ret(3); // 7ad54f: ret 0xc
      case 0x7ad552:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2e4) | 0) >>> 0), 32); // 7ad552: cmp eax, dword ptr [0x9cf2e4]
        if (!R.zf) { pc = 0x7ad573; continue; } // 7ad558: jne 0x7ad573
        pc = 0x7ad55a; continue;
      case 0x7ad55a:
        R.esi = (R.sub((R.esi >>> 0), 0x2ee, 32)) | 0; // 7ad55a: sub esi, 0x2ee
        R.edx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7ad560: movsx edx, si
        R.push((R.edx >>> 0)); // 7ad563: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ad564: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ad569: add esp, 4
        R.edi = (R.pop()) | 0; // 7ad56c: pop edi
        R.esi = (R.pop()) | 0; // 7ad56d: pop esi
        R.ebp = (R.pop()) | 0; // 7ad56e: pop ebp
        R.ebx = (R.pop()) | 0; // 7ad56f: pop ebx
        return R.ret(3); // 7ad570: ret 0xc
      case 0x7ad573:
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 7ad573: cmp eax, edx
        if (!R.zf) { pc = 0x7ad57d; continue; } // 7ad575: jne 0x7ad57d
        pc = 0x7ad577; continue;
      case 0x7ad577:
        R.esi = (R.add((R.esi >>> 0), 0x3e8, 32)) | 0; // 7ad577: add esi, 0x3e8
        pc = 0x7ad57d; continue;
      case 0x7ad57d:
        R.edx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7ad57d: movsx edx, si
        R.push((R.edx >>> 0)); // 7ad580: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7ad581: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7ad586: add esp, 4
        R.edi = (R.pop()) | 0; // 7ad589: pop edi
        R.esi = (R.pop()) | 0; // 7ad58a: pop esi
        R.ebp = (R.pop()) | 0; // 7ad58b: pop ebp
        R.ebx = (R.pop()) | 0; // 7ad58c: pop ebx
        return R.ret(3); // 7ad58d: ret 0xc
      default: throw new Error(`f_7ad220: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
