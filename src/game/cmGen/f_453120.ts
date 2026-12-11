// 0x453120 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 785790=2tc, 7e4de0=6, 7e5160=3, 7e5420=3, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_453120(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x453120;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x453120:
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 453120: sub esp, 0x204
        R.push((R.ebx >>> 0)); // 453126: push ebx
        R.push((R.esi >>> 0)); // 453127: push esi
        R.push((R.edi >>> 0)); // 453128: push edi
        R.edi = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 453129: mov edi, dword ptr [esp + 0x218]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 453130: test edi, edi
        if (!R.zf) { pc = 0x453167; continue; } // 453132: jne 0x453167
        pc = 0x453134; continue;
      case 0x453134:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 453134: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 453138: lea ecx, [esp + 0x110]
        R.push((R.eax >>> 0)); // 45313f: push eax
        R.push((R.ecx >>> 0)); // 453140: push ecx
        R.push((R.edi >>> 0)); // 453141: push edi
        R.push((R.edi >>> 0)); // 453142: push edi
        R.push(0x98b6a0); // 453143: push 0x98b6a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 453148: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 45314d: add esp, 0x14
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 453150: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 453154: lea eax, [esp + 0x110]
        R.push(0x1829); // 45315b: push 0x1829
        R.push((R.edx >>> 0)); // 453160: push edx
        R.push((R.eax >>> 0)); // 453161: push eax
        pc = 0x453acc; continue; // 453162: jmp 0x453acc
      case 0x453167:
        R.esi = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 453167: mov esi, dword ptr [esp + 0x220]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 45316e: test esi, esi
        if (!R.zf) { pc = 0x4531a5; continue; } // 453170: jne 0x4531a5
        pc = 0x453172; continue;
      case 0x453172:
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 453172: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 453179: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 45317d: push ecx
        R.push((R.edx >>> 0)); // 45317e: push edx
        R.push((R.esi >>> 0)); // 45317f: push esi
        R.push((R.esi >>> 0)); // 453180: push esi
        R.push(0x98b6a0); // 453181: push 0x98b6a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 453186: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 45318b: add esp, 0x14
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 45318e: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 453195: lea ecx, [esp + 0x10]
        R.push(0x1831); // 453199: push 0x1831
        R.push((R.eax >>> 0)); // 45319e: push eax
        R.push((R.ecx >>> 0)); // 45319f: push ecx
        pc = 0x453acc; continue; // 4531a0: jmp 0x453acc
      case 0x4531a5:
        R.edx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 4531a5: mov edx, dword ptr [esp + 0x214]
        R.ecx = ((R.esi >>> 0)) | 0; // 4531ac: mov ecx, esi
        R.push((R.edx >>> 0)); // 4531ae: push edx
        R.push(0x0); // 4531af: push 0
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, 0x1); // 4531b1: mov byte ptr [esp + 0x17], 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4531b6: call 0x785790
        R.ebx = (((R.m.u8(((R.esp + 0x21c) | 0) >>> 0)) << 24 >> 24)) | 0; // 4531bb: movsx ebx, byte ptr [esp + 0x21c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4531c3: mov al, byte ptr [esp + 0xf]
        R.push((R.ebx >>> 0)); // 4531c7: push ebx
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4531c8: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4531ca: inc al
        R.push((R.ecx >>> 0)); // 4531cc: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4531cd: mov ecx, esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4531cf: mov byte ptr [esp + 0x17], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4531d3: call 0x785790
        R.eax = (((R.ebx + -0x1) | 0)) | 0; // 4531d8: lea eax, [ebx - 1]
        R.sub((R.eax >>> 0), 0x1f, 32); // 4531db: cmp eax, 0x1f
        if (!R.cBE) { pc = 0x453a9c; continue; } // 4531de: ja 0x453a9c
        pc = 0x4531e4; continue;
      case 0x4531e4:
        pc = [0x4531eb, 0x453246, 0x4532a2, 0x4532db, 0x453314, 0x45334d, 0x45338f, 0x4533b0, 0x4533d4, 0x4533f8, 0x45341c, 0x453440, 0x453464, 0x453488, 0x4534ac, 0x4534d0, 0x45352e, 0x45358c, 0x4535de, 0x45363c, 0x4536c0, 0x45371e, 0x453798, 0x4537d8, 0x453818, 0x453888, 0x4538f8, 0x453938, 0x4539ae, 0x453a24, 0x453a4e, 0x453a78][R.eax >>> 0]; continue; // 4531e4: jmp dword ptr [eax*4 + 0x453b0c]
      case 0x4531eb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4531eb: mov al, byte ptr [esp + 0xf]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4531ef: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4531f1: inc al
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4531f3: mov byte ptr [esp + 0xf], al
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4531f7: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4531f9: mov al, byte ptr [edi]
        R.push((R.eax >>> 0)); // 4531fb: push eax
        R.push((R.ecx >>> 0)); // 4531fc: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4531fd: mov ecx, esi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4531ff: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 453204: mov al, byte ptr [esp + 0xf]
        R.edx = (R.m.u32(((R.edi + 0x1) | 0) >>> 0)) | 0; // 453208: mov edx, dword ptr [edi + 1]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 45320b: mov cl, al
        R.push((R.edx >>> 0)); // 45320d: push edx
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 45320e: inc al
        R.push((R.ecx >>> 0)); // 453210: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 453211: mov ecx, esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 453213: mov byte ptr [esp + 0x17], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 453217: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 45321c: mov al, byte ptr [esp + 0xf]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 453220: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 453222: inc al
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 453224: mov byte ptr [esp + 0xf], al
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 453228: xor eax, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x5) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 45322a: mov ax, word ptr [edi + 5]
        R.push((R.eax >>> 0)); // 45322e: push eax
        R.push((R.ecx >>> 0)); // 45322f: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 453230: mov ecx, esi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 453232: call 0x785790
        R.edi = (R.pop()) | 0; // 453237: pop edi
        R.esi = (R.pop()) | 0; // 453238: pop esi
        R.eax = (0x1) | 0; // 453239: mov eax, 1
        R.ebx = (R.pop()) | 0; // 45323e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 45323f: add esp, 0x204
        return R.ret(0); // 453245: ret 
      case 0x453246:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 453246: mov al, byte ptr [esp + 0xf]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 45324a: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 45324c: mov dl, byte ptr [edi + 7]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 45324f: mov cl, al
        R.push((R.edx >>> 0)); // 453251: push edx
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 453252: inc al
        R.push((R.ecx >>> 0)); // 453254: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 453255: mov ecx, esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 453257: mov byte ptr [esp + 0x17], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 45325b: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 453260: mov al, byte ptr [esp + 0xf]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 453264: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 453266: inc al
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 453268: mov byte ptr [esp + 0xf], al
        R.eax = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 45326c: mov eax, dword ptr [edi + 8]
        R.push((R.eax >>> 0)); // 45326f: push eax
        R.push((R.ecx >>> 0)); // 453270: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 453271: mov ecx, esi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 453273: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 453278: mov al, byte ptr [esp + 0xf]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 45327c: xor edx, edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 45327e: mov dx, word ptr [edi + 0xc]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 453282: mov cl, al
        R.push((R.edx >>> 0)); // 453284: push edx
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 453285: inc al
        R.push((R.ecx >>> 0)); // 453287: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 453288: mov ecx, esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 45328a: mov byte ptr [esp + 0x17], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 45328e: call 0x785790
        R.edi = (R.pop()) | 0; // 453293: pop edi
        R.esi = (R.pop()) | 0; // 453294: pop esi
        R.eax = (0x1) | 0; // 453295: mov eax, 1
        R.ebx = (R.pop()) | 0; // 45329a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 45329b: add esp, 0x204
        return R.ret(0); // 4532a1: ret 
      case 0x4532a2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4532a2: mov al, byte ptr [esp + 0xf]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4532a6: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4532a8: inc al
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4532aa: mov byte ptr [esp + 0xf], al
        R.eax = (R.m.u32(((R.edi + 0xe) | 0) >>> 0)) | 0; // 4532ae: mov eax, dword ptr [edi + 0xe]
        R.push((R.eax >>> 0)); // 4532b1: push eax
        R.push((R.ecx >>> 0)); // 4532b2: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4532b3: mov ecx, esi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4532b5: call 0x785790
        R.ecx = (((R.esp + 0xf) | 0)) | 0; // 4532ba: lea ecx, [esp + 0xf]
        R.edi = (R.add((R.edi >>> 0), 0x12, 32)) | 0; // 4532be: add edi, 0x12
        R.push((R.ecx >>> 0)); // 4532c1: push ecx
        R.push((R.esi >>> 0)); // 4532c2: push esi
        R.push((R.edi >>> 0)); // 4532c3: push edi
        R.call(0x7e4de0, { n: 3, thisEcx: false, calleeClean: false }); // 4532c4: call 0x7e4de0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4532c9: add esp, 0xc
        R.eax = (0x1) | 0; // 4532cc: mov eax, 1
        R.edi = (R.pop()) | 0; // 4532d1: pop edi
        R.esi = (R.pop()) | 0; // 4532d2: pop esi
        R.ebx = (R.pop()) | 0; // 4532d3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4532d4: add esp, 0x204
        return R.ret(0); // 4532da: ret 
      case 0x4532db:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4532db: mov al, byte ptr [esp + 0xf]
        R.edx = (R.m.u32(((R.edi + 0x31) | 0) >>> 0)) | 0; // 4532df: mov edx, dword ptr [edi + 0x31]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4532e2: mov cl, al
        R.push((R.edx >>> 0)); // 4532e4: push edx
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4532e5: inc al
        R.push((R.ecx >>> 0)); // 4532e7: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4532e8: mov ecx, esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4532ea: mov byte ptr [esp + 0x17], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4532ee: call 0x785790
        R.eax = (((R.esp + 0xf) | 0)) | 0; // 4532f3: lea eax, [esp + 0xf]
        R.edi = (R.add((R.edi >>> 0), 0x35, 32)) | 0; // 4532f7: add edi, 0x35
        R.push((R.eax >>> 0)); // 4532fa: push eax
        R.push((R.esi >>> 0)); // 4532fb: push esi
        R.push((R.edi >>> 0)); // 4532fc: push edi
        R.call(0x7e4de0, { n: 3, thisEcx: false, calleeClean: false }); // 4532fd: call 0x7e4de0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 453302: add esp, 0xc
        R.eax = (0x1) | 0; // 453305: mov eax, 1
        R.edi = (R.pop()) | 0; // 45330a: pop edi
        R.esi = (R.pop()) | 0; // 45330b: pop esi
        R.ebx = (R.pop()) | 0; // 45330c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 45330d: add esp, 0x204
        return R.ret(0); // 453313: ret 
      case 0x453314:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 453314: mov al, byte ptr [esp + 0xf]
        R.edx = (R.m.u32(((R.edi + 0x54) | 0) >>> 0)) | 0; // 453318: mov edx, dword ptr [edi + 0x54]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 45331b: mov cl, al
        R.push((R.edx >>> 0)); // 45331d: push edx
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 45331e: inc al
        R.push((R.ecx >>> 0)); // 453320: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 453321: mov ecx, esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 453323: mov byte ptr [esp + 0x17], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 453327: call 0x785790
        R.eax = (((R.esp + 0xf) | 0)) | 0; // 45332c: lea eax, [esp + 0xf]
        R.edi = (R.add((R.edi >>> 0), 0x58, 32)) | 0; // 453330: add edi, 0x58
        R.push((R.eax >>> 0)); // 453333: push eax
        R.push((R.esi >>> 0)); // 453334: push esi
        R.push((R.edi >>> 0)); // 453335: push edi
        R.call(0x7e4de0, { n: 3, thisEcx: false, calleeClean: false }); // 453336: call 0x7e4de0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 45333b: add esp, 0xc
        R.eax = (0x1) | 0; // 45333e: mov eax, 1
        R.edi = (R.pop()) | 0; // 453343: pop edi
        R.esi = (R.pop()) | 0; // 453344: pop esi
        R.ebx = (R.pop()) | 0; // 453345: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 453346: add esp, 0x204
        return R.ret(0); // 45334c: ret 
      case 0x45334d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 45334d: mov al, byte ptr [esp + 0xf]
        R.edx = (R.m.u32(((R.edi + 0x77) | 0) >>> 0)) | 0; // 453351: mov edx, dword ptr [edi + 0x77]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 453354: mov cl, al
        R.push((R.edx >>> 0)); // 453356: push edx
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 453357: inc al
        R.push((R.ecx >>> 0)); // 453359: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 45335a: mov ecx, esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 45335c: mov byte ptr [esp + 0x17], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 453360: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 453365: mov al, byte ptr [esp + 0xf]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 453369: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 45336b: inc al
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 45336d: mov byte ptr [esp + 0xf], al
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 453371: xor eax, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x7b) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 453373: mov ax, word ptr [edi + 0x7b]
        R.push((R.eax >>> 0)); // 453377: push eax
        R.push((R.ecx >>> 0)); // 453378: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 453379: mov ecx, esi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 45337b: call 0x785790
        R.edi = (R.pop()) | 0; // 453380: pop edi
        R.esi = (R.pop()) | 0; // 453381: pop esi
        R.eax = (0x1) | 0; // 453382: mov eax, 1
        R.ebx = (R.pop()) | 0; // 453387: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 453388: add esp, 0x204
        return R.ret(0); // 45338e: ret 
      case 0x45338f:
        R.ecx = (((R.esp + 0xf) | 0)) | 0; // 45338f: lea ecx, [esp + 0xf]
        R.edi = (R.add((R.edi >>> 0), 0x7d, 32)) | 0; // 453393: add edi, 0x7d
        R.push((R.ecx >>> 0)); // 453396: push ecx
        R.push((R.esi >>> 0)); // 453397: push esi
        R.push((R.edi >>> 0)); // 453398: push edi
        R.call(0x7e4de0, { n: 3, thisEcx: false, calleeClean: false }); // 453399: call 0x7e4de0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 45339e: add esp, 0xc
        R.eax = (0x1) | 0; // 4533a1: mov eax, 1
        R.edi = (R.pop()) | 0; // 4533a6: pop edi
        R.esi = (R.pop()) | 0; // 4533a7: pop esi
        R.ebx = (R.pop()) | 0; // 4533a8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4533a9: add esp, 0x204
        return R.ret(0); // 4533af: ret 
      case 0x4533b0:
        R.edx = (((R.esp + 0xf) | 0)) | 0; // 4533b0: lea edx, [esp + 0xf]
        R.edi = (R.add((R.edi >>> 0), 0x9c, 32)) | 0; // 4533b4: add edi, 0x9c
        R.push((R.edx >>> 0)); // 4533ba: push edx
        R.push((R.esi >>> 0)); // 4533bb: push esi
        R.push((R.edi >>> 0)); // 4533bc: push edi
        R.call(0x7e4de0, { n: 3, thisEcx: false, calleeClean: false }); // 4533bd: call 0x7e4de0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4533c2: add esp, 0xc
        R.eax = (0x1) | 0; // 4533c5: mov eax, 1
        R.edi = (R.pop()) | 0; // 4533ca: pop edi
        R.esi = (R.pop()) | 0; // 4533cb: pop esi
        R.ebx = (R.pop()) | 0; // 4533cc: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4533cd: add esp, 0x204
        return R.ret(0); // 4533d3: ret 
      case 0x4533d4:
        R.eax = (((R.esp + 0xf) | 0)) | 0; // 4533d4: lea eax, [esp + 0xf]
        R.edi = (R.add((R.edi >>> 0), 0xbb, 32)) | 0; // 4533d8: add edi, 0xbb
        R.push((R.eax >>> 0)); // 4533de: push eax
        R.push((R.esi >>> 0)); // 4533df: push esi
        R.push((R.edi >>> 0)); // 4533e0: push edi
        R.call(0x7e4de0, { n: 3, thisEcx: false, calleeClean: false }); // 4533e1: call 0x7e4de0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4533e6: add esp, 0xc
        R.eax = (0x1) | 0; // 4533e9: mov eax, 1
        R.edi = (R.pop()) | 0; // 4533ee: pop edi
        R.esi = (R.pop()) | 0; // 4533ef: pop esi
        R.ebx = (R.pop()) | 0; // 4533f0: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4533f1: add esp, 0x204
        return R.ret(0); // 4533f7: ret 
      case 0x4533f8:
        R.ecx = (((R.esp + 0xf) | 0)) | 0; // 4533f8: lea ecx, [esp + 0xf]
        R.edi = (R.add((R.edi >>> 0), 0xda, 32)) | 0; // 4533fc: add edi, 0xda
        R.push((R.ecx >>> 0)); // 453402: push ecx
        R.push((R.esi >>> 0)); // 453403: push esi
        R.push((R.edi >>> 0)); // 453404: push edi
        R.call(0x7e4de0, { n: 3, thisEcx: false, calleeClean: false }); // 453405: call 0x7e4de0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 45340a: add esp, 0xc
        R.eax = (0x1) | 0; // 45340d: mov eax, 1
        R.edi = (R.pop()) | 0; // 453412: pop edi
        R.esi = (R.pop()) | 0; // 453413: pop esi
        R.ebx = (R.pop()) | 0; // 453414: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 453415: add esp, 0x204
        return R.ret(0); // 45341b: ret 
      case 0x45341c:
        R.edx = (((R.esp + 0xf) | 0)) | 0; // 45341c: lea edx, [esp + 0xf]
        R.edi = (R.add((R.edi >>> 0), 0xf9, 32)) | 0; // 453420: add edi, 0xf9
        R.push((R.edx >>> 0)); // 453426: push edx
        R.push((R.esi >>> 0)); // 453427: push esi
        R.push((R.edi >>> 0)); // 453428: push edi
        R.call(0x7e4de0, { n: 3, thisEcx: false, calleeClean: false }); // 453429: call 0x7e4de0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 45342e: add esp, 0xc
        R.eax = (0x1) | 0; // 453431: mov eax, 1
        R.edi = (R.pop()) | 0; // 453436: pop edi
        R.esi = (R.pop()) | 0; // 453437: pop esi
        R.ebx = (R.pop()) | 0; // 453438: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 453439: add esp, 0x204
        return R.ret(0); // 45343f: ret 
      case 0x453440:
        R.eax = (((R.esp + 0xf) | 0)) | 0; // 453440: lea eax, [esp + 0xf]
        R.edi = (R.add((R.edi >>> 0), 0x118, 32)) | 0; // 453444: add edi, 0x118
        R.push((R.eax >>> 0)); // 45344a: push eax
        R.push((R.esi >>> 0)); // 45344b: push esi
        R.push((R.edi >>> 0)); // 45344c: push edi
        R.call(0x7e5420, { n: 3, thisEcx: false, calleeClean: false }); // 45344d: call 0x7e5420
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 453452: add esp, 0xc
        R.eax = (0x1) | 0; // 453455: mov eax, 1
        R.edi = (R.pop()) | 0; // 45345a: pop edi
        R.esi = (R.pop()) | 0; // 45345b: pop esi
        R.ebx = (R.pop()) | 0; // 45345c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 45345d: add esp, 0x204
        return R.ret(0); // 453463: ret 
      case 0x453464:
        R.ecx = (((R.esp + 0xf) | 0)) | 0; // 453464: lea ecx, [esp + 0xf]
        R.edi = (R.add((R.edi >>> 0), 0x12c, 32)) | 0; // 453468: add edi, 0x12c
        R.push((R.ecx >>> 0)); // 45346e: push ecx
        R.push((R.esi >>> 0)); // 45346f: push esi
        R.push((R.edi >>> 0)); // 453470: push edi
        R.call(0x7e5420, { n: 3, thisEcx: false, calleeClean: false }); // 453471: call 0x7e5420
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 453476: add esp, 0xc
        R.eax = (0x1) | 0; // 453479: mov eax, 1
        R.edi = (R.pop()) | 0; // 45347e: pop edi
        R.esi = (R.pop()) | 0; // 45347f: pop esi
        R.ebx = (R.pop()) | 0; // 453480: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 453481: add esp, 0x204
        return R.ret(0); // 453487: ret 
      case 0x453488:
        R.edx = (((R.esp + 0xf) | 0)) | 0; // 453488: lea edx, [esp + 0xf]
        R.edi = (R.add((R.edi >>> 0), 0x140, 32)) | 0; // 45348c: add edi, 0x140
        R.push((R.edx >>> 0)); // 453492: push edx
        R.push((R.esi >>> 0)); // 453493: push esi
        R.push((R.edi >>> 0)); // 453494: push edi
        R.call(0x7e5420, { n: 3, thisEcx: false, calleeClean: false }); // 453495: call 0x7e5420
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 45349a: add esp, 0xc
        R.eax = (0x1) | 0; // 45349d: mov eax, 1
        R.edi = (R.pop()) | 0; // 4534a2: pop edi
        R.esi = (R.pop()) | 0; // 4534a3: pop esi
        R.ebx = (R.pop()) | 0; // 4534a4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4534a5: add esp, 0x204
        return R.ret(0); // 4534ab: ret 
      case 0x4534ac:
        R.eax = (((R.esp + 0xf) | 0)) | 0; // 4534ac: lea eax, [esp + 0xf]
        R.edi = (R.add((R.edi >>> 0), 0x154, 32)) | 0; // 4534b0: add edi, 0x154
        R.push((R.eax >>> 0)); // 4534b6: push eax
        R.push((R.esi >>> 0)); // 4534b7: push esi
        R.push((R.edi >>> 0)); // 4534b8: push edi
        R.call(0x7e5420, { n: 3, thisEcx: false, calleeClean: false }); // 4534b9: call 0x7e5420
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4534be: add esp, 0xc
        R.eax = (0x1) | 0; // 4534c1: mov eax, 1
        R.edi = (R.pop()) | 0; // 4534c6: pop edi
        R.esi = (R.pop()) | 0; // 4534c7: pop esi
        R.ebx = (R.pop()) | 0; // 4534c8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4534c9: add esp, 0x204
        return R.ret(0); // 4534cf: ret 
      case 0x4534d0:
        R.edx = (((R.m.u8(((R.edi + 0x168) | 0) >>> 0)) << 24 >> 24)) | 0; // 4534d0: movsx edx, byte ptr [edi + 0x168]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4534d7: mov al, byte ptr [esp + 0xf]
        R.push((R.edx >>> 0)); // 4534db: push edx
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4534dc: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4534de: inc al
        R.push((R.ecx >>> 0)); // 4534e0: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4534e1: mov ecx, esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4534e3: mov byte ptr [esp + 0x17], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4534e7: call 0x785790
        R.eax = (((R.esp + 0xf) | 0)) | 0; // 4534ec: lea eax, [esp + 0xf]
        R.ecx = (((R.edi + 0x169) | 0)) | 0; // 4534f0: lea ecx, [edi + 0x169]
        R.push((R.eax >>> 0)); // 4534f6: push eax
        R.push((R.esi >>> 0)); // 4534f7: push esi
        R.push((R.ecx >>> 0)); // 4534f8: push ecx
        R.call(0x7e5160, { n: 3, thisEcx: false, calleeClean: false }); // 4534f9: call 0x7e5160
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4534fe: mov al, byte ptr [esp + 0x1b]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 453502: xor edx, edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x181) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 453504: mov dx, word ptr [edi + 0x181]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 45350b: add esp, 0xc
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 45350e: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 453510: inc al
        R.push((R.edx >>> 0)); // 453512: push edx
        R.push((R.ecx >>> 0)); // 453513: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 453514: mov ecx, esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 453516: mov byte ptr [esp + 0x17], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 45351a: call 0x785790
        R.edi = (R.pop()) | 0; // 45351f: pop edi
        R.esi = (R.pop()) | 0; // 453520: pop esi
        R.eax = (0x1) | 0; // 453521: mov eax, 1
        R.ebx = (R.pop()) | 0; // 453526: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 453527: add esp, 0x204
        return R.ret(0); // 45352d: ret 
      case 0x45352e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 45352e: mov al, byte ptr [esp + 0xf]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 453532: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 453534: inc al
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 453536: mov byte ptr [esp + 0xf], al
        R.eax = (((R.m.u8(((R.edi + 0x183) | 0) >>> 0)) << 24 >> 24)) | 0; // 45353a: movsx eax, byte ptr [edi + 0x183]
        R.push((R.eax >>> 0)); // 453541: push eax
        R.push((R.ecx >>> 0)); // 453542: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 453543: mov ecx, esi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 453545: call 0x785790
        R.ecx = (((R.esp + 0xf) | 0)) | 0; // 45354a: lea ecx, [esp + 0xf]
        R.edx = (((R.edi + 0x184) | 0)) | 0; // 45354e: lea edx, [edi + 0x184]
        R.push((R.ecx >>> 0)); // 453554: push ecx
        R.push((R.esi >>> 0)); // 453555: push esi
        R.push((R.edx >>> 0)); // 453556: push edx
        R.call(0x7e5160, { n: 3, thisEcx: false, calleeClean: false }); // 453557: call 0x7e5160
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 45355c: mov al, byte ptr [esp + 0x1b]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 453560: add esp, 0xc
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 453563: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 453565: inc al
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 453567: mov byte ptr [esp + 0xf], al
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 45356b: xor eax, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x19c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 45356d: mov ax, word ptr [edi + 0x19c]
        R.push((R.eax >>> 0)); // 453574: push eax
        R.push((R.ecx >>> 0)); // 453575: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 453576: mov ecx, esi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 453578: call 0x785790
        R.edi = (R.pop()) | 0; // 45357d: pop edi
        R.esi = (R.pop()) | 0; // 45357e: pop esi
        R.eax = (0x1) | 0; // 45357f: mov eax, 1
        R.ebx = (R.pop()) | 0; // 453584: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 453585: add esp, 0x204
        return R.ret(0); // 45358b: ret 
      case 0x45358c:
        R.edx = (((R.m.u8(((R.edi + 0x19e) | 0) >>> 0)) << 24 >> 24)) | 0; // 45358c: movsx edx, byte ptr [edi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 453593: mov al, byte ptr [esp + 0xf]
        R.push((R.edx >>> 0)); // 453597: push edx
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 453598: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 45359a: inc al
        R.push((R.ecx >>> 0)); // 45359c: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 45359d: mov ecx, esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 45359f: mov byte ptr [esp + 0x17], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4535a3: call 0x785790
        R.eax = (((R.esp + 0xf) | 0)) | 0; // 4535a8: lea eax, [esp + 0xf]
        R.ecx = (((R.edi + 0x19f) | 0)) | 0; // 4535ac: lea ecx, [edi + 0x19f]
        R.push((R.eax >>> 0)); // 4535b2: push eax
        R.push((R.esi >>> 0)); // 4535b3: push esi
        R.push((R.ecx >>> 0)); // 4535b4: push ecx
        R.call(0x7e5160, { n: 0, thisEcx: false, calleeClean: false }); // 4535b5: call 0x7e5160
        R.edx = (((R.esp + 0x1b) | 0)) | 0; // 4535ba: lea edx, [esp + 0x1b]
        R.edi = (R.add((R.edi >>> 0), 0x1b7, 32)) | 0; // 4535be: add edi, 0x1b7
        R.push((R.edx >>> 0)); // 4535c4: push edx
        R.push((R.esi >>> 0)); // 4535c5: push esi
        R.push((R.edi >>> 0)); // 4535c6: push edi
        R.call(0x7e4de0, { n: 6, thisEcx: false, calleeClean: false }); // 4535c7: call 0x7e4de0
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 4535cc: add esp, 0x18
        R.eax = (0x1) | 0; // 4535cf: mov eax, 1
        R.edi = (R.pop()) | 0; // 4535d4: pop edi
        R.esi = (R.pop()) | 0; // 4535d5: pop esi
        R.ebx = (R.pop()) | 0; // 4535d6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4535d7: add esp, 0x204
        return R.ret(0); // 4535dd: ret 
      case 0x4535de:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4535de: mov al, byte ptr [esp + 0xf]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4535e2: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4535e4: inc al
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4535e6: mov byte ptr [esp + 0xf], al
        R.eax = (((R.m.u8(((R.edi + 0x1d6) | 0) >>> 0)) << 24 >> 24)) | 0; // 4535ea: movsx eax, byte ptr [edi + 0x1d6]
        R.push((R.eax >>> 0)); // 4535f1: push eax
        R.push((R.ecx >>> 0)); // 4535f2: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4535f3: mov ecx, esi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4535f5: call 0x785790
        R.ecx = (((R.esp + 0xf) | 0)) | 0; // 4535fa: lea ecx, [esp + 0xf]
        R.edx = (((R.edi + 0x1d7) | 0)) | 0; // 4535fe: lea edx, [edi + 0x1d7]
        R.push((R.ecx >>> 0)); // 453604: push ecx
        R.push((R.esi >>> 0)); // 453605: push esi
        R.push((R.edx >>> 0)); // 453606: push edx
        R.call(0x7e5160, { n: 3, thisEcx: false, calleeClean: false }); // 453607: call 0x7e5160
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 45360c: mov al, byte ptr [esp + 0x1b]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 453610: add esp, 0xc
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 453613: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 453615: inc al
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 453617: mov byte ptr [esp + 0xf], al
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 45361b: xor eax, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x1ef) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 45361d: mov ax, word ptr [edi + 0x1ef]
        R.push((R.eax >>> 0)); // 453624: push eax
        R.push((R.ecx >>> 0)); // 453625: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 453626: mov ecx, esi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 453628: call 0x785790
        R.edi = (R.pop()) | 0; // 45362d: pop edi
        R.esi = (R.pop()) | 0; // 45362e: pop esi
        R.eax = (0x1) | 0; // 45362f: mov eax, 1
        R.ebx = (R.pop()) | 0; // 453634: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 453635: add esp, 0x204
        return R.ret(0); // 45363b: ret 
      case 0x45363c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 45363c: mov al, byte ptr [esp + 0xf]
        R.fpush(R.f32(((R.edi + 0x1f1) | 0))); // 453640: fld dword ptr [edi + 0x1f1]
        R.st[0] = R.st[0] * 100.0; // 453646: fmul dword ptr [0x968960]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 45364c: mov bl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 45364e: inc al
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 453650: mov byte ptr [esp + 0xf], al
        R.ftol(); // 453654: call 0x945640
        R.push((R.eax >>> 0)); // 453659: push eax
        R.push((R.ebx >>> 0)); // 45365a: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 45365b: mov ecx, esi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 45365d: call 0x785790
        R.ecx = (((R.esp + 0xf) | 0)) | 0; // 453662: lea ecx, [esp + 0xf]
        R.edx = (((R.edi + 0x1f5) | 0)) | 0; // 453666: lea edx, [edi + 0x1f5]
        R.push((R.ecx >>> 0)); // 45366c: push ecx
        R.push((R.esi >>> 0)); // 45366d: push esi
        R.push((R.edx >>> 0)); // 45366e: push edx
        R.call(0x7e5160, { n: 3, thisEcx: false, calleeClean: false }); // 45366f: call 0x7e5160
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 453674: mov al, byte ptr [esp + 0x1b]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 453678: add esp, 0xc
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 45367b: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 45367d: inc al
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 45367f: mov byte ptr [esp + 0xf], al
        R.eax = (((R.m.u8(((R.edi + 0x20d) | 0) >>> 0)) << 24 >> 24)) | 0; // 453683: movsx eax, byte ptr [edi + 0x20d]
        R.push((R.eax >>> 0)); // 45368a: push eax
        R.push((R.ecx >>> 0)); // 45368b: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 45368c: mov ecx, esi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 45368e: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 453693: mov al, byte ptr [esp + 0xf]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 453697: xor edx, edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x20e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 453699: mov dx, word ptr [edi + 0x20e]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4536a0: mov cl, al
        R.push((R.edx >>> 0)); // 4536a2: push edx
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4536a3: inc al
        R.push((R.ecx >>> 0)); // 4536a5: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4536a6: mov ecx, esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4536a8: mov byte ptr [esp + 0x17], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4536ac: call 0x785790
        R.edi = (R.pop()) | 0; // 4536b1: pop edi
        R.esi = (R.pop()) | 0; // 4536b2: pop esi
        R.eax = (0x1) | 0; // 4536b3: mov eax, 1
        R.ebx = (R.pop()) | 0; // 4536b8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4536b9: add esp, 0x204
        return R.ret(0); // 4536bf: ret 
      case 0x4536c0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4536c0: mov al, byte ptr [esp + 0xf]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4536c4: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4536c6: inc al
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4536c8: mov byte ptr [esp + 0xf], al
        R.eax = (((R.m.u8(((R.edi + 0x210) | 0) >>> 0)) << 24 >> 24)) | 0; // 4536cc: movsx eax, byte ptr [edi + 0x210]
        R.push((R.eax >>> 0)); // 4536d3: push eax
        R.push((R.ecx >>> 0)); // 4536d4: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4536d5: mov ecx, esi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4536d7: call 0x785790
        R.ecx = (((R.esp + 0xf) | 0)) | 0; // 4536dc: lea ecx, [esp + 0xf]
        R.edx = (((R.edi + 0x211) | 0)) | 0; // 4536e0: lea edx, [edi + 0x211]
        R.push((R.ecx >>> 0)); // 4536e6: push ecx
        R.push((R.esi >>> 0)); // 4536e7: push esi
        R.push((R.edx >>> 0)); // 4536e8: push edx
        R.call(0x7e5160, { n: 3, thisEcx: false, calleeClean: false }); // 4536e9: call 0x7e5160
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4536ee: mov al, byte ptr [esp + 0x1b]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4536f2: add esp, 0xc
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4536f5: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4536f7: inc al
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4536f9: mov byte ptr [esp + 0xf], al
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4536fd: xor eax, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x229) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4536ff: mov ax, word ptr [edi + 0x229]
        R.push((R.eax >>> 0)); // 453706: push eax
        R.push((R.ecx >>> 0)); // 453707: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 453708: mov ecx, esi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 45370a: call 0x785790
        R.edi = (R.pop()) | 0; // 45370f: pop edi
        R.esi = (R.pop()) | 0; // 453710: pop esi
        R.eax = (0x1) | 0; // 453711: mov eax, 1
        R.ebx = (R.pop()) | 0; // 453716: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 453717: add esp, 0x204
        return R.ret(0); // 45371d: ret 
      case 0x45371e:
        R.edx = (((R.m.u8(((R.edi + 0x22b) | 0) >>> 0)) << 24 >> 24)) | 0; // 45371e: movsx edx, byte ptr [edi + 0x22b]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 453725: mov al, byte ptr [esp + 0xf]
        R.push((R.edx >>> 0)); // 453729: push edx
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 45372a: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 45372c: inc al
        R.push((R.ecx >>> 0)); // 45372e: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 45372f: mov ecx, esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 453731: mov byte ptr [esp + 0x17], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 453735: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 45373a: mov al, byte ptr [esp + 0xf]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 45373e: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 453740: inc al
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 453742: mov byte ptr [esp + 0xf], al
        R.eax = (((R.m.u8(((R.edi + 0x22c) | 0) >>> 0)) << 24 >> 24)) | 0; // 453746: movsx eax, byte ptr [edi + 0x22c]
        R.push((R.eax >>> 0)); // 45374d: push eax
        R.push((R.ecx >>> 0)); // 45374e: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 45374f: mov ecx, esi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 453751: call 0x785790
        R.ecx = (((R.esp + 0xf) | 0)) | 0; // 453756: lea ecx, [esp + 0xf]
        R.edx = (((R.edi + 0x22d) | 0)) | 0; // 45375a: lea edx, [edi + 0x22d]
        R.push((R.ecx >>> 0)); // 453760: push ecx
        R.push((R.esi >>> 0)); // 453761: push esi
        R.push((R.edx >>> 0)); // 453762: push edx
        R.call(0x7e5160, { n: 3, thisEcx: false, calleeClean: false }); // 453763: call 0x7e5160
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 453768: mov al, byte ptr [esp + 0x1b]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 45376c: add esp, 0xc
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 45376f: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 453771: inc al
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 453773: mov byte ptr [esp + 0xf], al
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 453777: xor eax, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x245) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 453779: mov ax, word ptr [edi + 0x245]
        R.push((R.eax >>> 0)); // 453780: push eax
        R.push((R.ecx >>> 0)); // 453781: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 453782: mov ecx, esi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 453784: call 0x785790
        R.edi = (R.pop()) | 0; // 453789: pop edi
        R.esi = (R.pop()) | 0; // 45378a: pop esi
        R.eax = (0x1) | 0; // 45378b: mov eax, 1
        R.ebx = (R.pop()) | 0; // 453790: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 453791: add esp, 0x204
        return R.ret(0); // 453797: ret 
      case 0x453798:
        R.edx = (((R.m.u16(((R.edi + 0x247) | 0) >>> 0)) << 16 >> 16)) | 0; // 453798: movsx edx, word ptr [edi + 0x247]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 45379f: mov al, byte ptr [esp + 0xf]
        R.push((R.edx >>> 0)); // 4537a3: push edx
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4537a4: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4537a6: inc al
        R.push((R.ecx >>> 0)); // 4537a8: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4537a9: mov ecx, esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4537ab: mov byte ptr [esp + 0x17], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4537af: call 0x785790
        R.eax = (((R.esp + 0xf) | 0)) | 0; // 4537b4: lea eax, [esp + 0xf]
        R.edi = (R.add((R.edi >>> 0), 0x249, 32)) | 0; // 4537b8: add edi, 0x249
        R.push((R.eax >>> 0)); // 4537be: push eax
        R.push((R.esi >>> 0)); // 4537bf: push esi
        R.push((R.edi >>> 0)); // 4537c0: push edi
        R.call(0x7e5160, { n: 3, thisEcx: false, calleeClean: false }); // 4537c1: call 0x7e5160
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4537c6: add esp, 0xc
        R.eax = (0x1) | 0; // 4537c9: mov eax, 1
        R.edi = (R.pop()) | 0; // 4537ce: pop edi
        R.esi = (R.pop()) | 0; // 4537cf: pop esi
        R.ebx = (R.pop()) | 0; // 4537d0: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4537d1: add esp, 0x204
        return R.ret(0); // 4537d7: ret 
      case 0x4537d8:
        R.edx = (((R.m.u16(((R.edi + 0x261) | 0) >>> 0)) << 16 >> 16)) | 0; // 4537d8: movsx edx, word ptr [edi + 0x261]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4537df: mov al, byte ptr [esp + 0xf]
        R.push((R.edx >>> 0)); // 4537e3: push edx
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4537e4: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4537e6: inc al
        R.push((R.ecx >>> 0)); // 4537e8: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4537e9: mov ecx, esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4537eb: mov byte ptr [esp + 0x17], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4537ef: call 0x785790
        R.eax = (((R.esp + 0xf) | 0)) | 0; // 4537f4: lea eax, [esp + 0xf]
        R.edi = (R.add((R.edi >>> 0), 0x263, 32)) | 0; // 4537f8: add edi, 0x263
        R.push((R.eax >>> 0)); // 4537fe: push eax
        R.push((R.esi >>> 0)); // 4537ff: push esi
        R.push((R.edi >>> 0)); // 453800: push edi
        R.call(0x7e5160, { n: 3, thisEcx: false, calleeClean: false }); // 453801: call 0x7e5160
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 453806: add esp, 0xc
        R.eax = (0x1) | 0; // 453809: mov eax, 1
        R.edi = (R.pop()) | 0; // 45380e: pop edi
        R.esi = (R.pop()) | 0; // 45380f: pop esi
        R.ebx = (R.pop()) | 0; // 453810: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 453811: add esp, 0x204
        return R.ret(0); // 453817: ret 
      case 0x453818:
        R.edx = (((R.m.u16(((R.edi + 0x27b) | 0) >>> 0)) << 16 >> 16)) | 0; // 453818: movsx edx, word ptr [edi + 0x27b]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 45381f: mov al, byte ptr [esp + 0xf]
        R.push((R.edx >>> 0)); // 453823: push edx
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 453824: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 453826: inc al
        R.push((R.ecx >>> 0)); // 453828: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 453829: mov ecx, esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 45382b: mov byte ptr [esp + 0x17], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 45382f: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 453834: mov al, byte ptr [esp + 0xf]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 453838: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 45383a: inc al
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 45383c: mov byte ptr [esp + 0xf], al
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 453840: xor eax, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x27d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 453842: mov ax, word ptr [edi + 0x27d]
        R.push((R.eax >>> 0)); // 453849: push eax
        R.push((R.ecx >>> 0)); // 45384a: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 45384b: mov ecx, esi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 45384d: call 0x785790
        R.ecx = (((R.esp + 0xf) | 0)) | 0; // 453852: lea ecx, [esp + 0xf]
        R.edx = (((R.edi + 0x283) | 0)) | 0; // 453856: lea edx, [edi + 0x283]
        R.push((R.ecx >>> 0)); // 45385c: push ecx
        R.push((R.esi >>> 0)); // 45385d: push esi
        R.push((R.edx >>> 0)); // 45385e: push edx
        R.call(0x7e5160, { n: 0, thisEcx: false, calleeClean: false }); // 45385f: call 0x7e5160
        R.eax = (((R.esp + 0x1b) | 0)) | 0; // 453864: lea eax, [esp + 0x1b]
        R.edi = (R.add((R.edi >>> 0), 0x29b, 32)) | 0; // 453868: add edi, 0x29b
        R.push((R.eax >>> 0)); // 45386e: push eax
        R.push((R.esi >>> 0)); // 45386f: push esi
        R.push((R.edi >>> 0)); // 453870: push edi
        R.call(0x7e4de0, { n: 6, thisEcx: false, calleeClean: false }); // 453871: call 0x7e4de0
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 453876: add esp, 0x18
        R.eax = (0x1) | 0; // 453879: mov eax, 1
        R.edi = (R.pop()) | 0; // 45387e: pop edi
        R.esi = (R.pop()) | 0; // 45387f: pop esi
        R.ebx = (R.pop()) | 0; // 453880: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 453881: add esp, 0x204
        return R.ret(0); // 453887: ret 
      case 0x453888:
        R.edx = (((R.m.u16(((R.edi + 0x2ba) | 0) >>> 0)) << 16 >> 16)) | 0; // 453888: movsx edx, word ptr [edi + 0x2ba]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 45388f: mov al, byte ptr [esp + 0xf]
        R.push((R.edx >>> 0)); // 453893: push edx
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 453894: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 453896: inc al
        R.push((R.ecx >>> 0)); // 453898: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 453899: mov ecx, esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 45389b: mov byte ptr [esp + 0x17], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 45389f: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4538a4: mov al, byte ptr [esp + 0xf]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4538a8: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4538aa: inc al
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4538ac: mov byte ptr [esp + 0xf], al
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4538b0: xor eax, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x2bc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4538b2: mov ax, word ptr [edi + 0x2bc]
        R.push((R.eax >>> 0)); // 4538b9: push eax
        R.push((R.ecx >>> 0)); // 4538ba: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4538bb: mov ecx, esi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4538bd: call 0x785790
        R.ecx = (((R.esp + 0xf) | 0)) | 0; // 4538c2: lea ecx, [esp + 0xf]
        R.edx = (((R.edi + 0x2c2) | 0)) | 0; // 4538c6: lea edx, [edi + 0x2c2]
        R.push((R.ecx >>> 0)); // 4538cc: push ecx
        R.push((R.esi >>> 0)); // 4538cd: push esi
        R.push((R.edx >>> 0)); // 4538ce: push edx
        R.call(0x7e5160, { n: 0, thisEcx: false, calleeClean: false }); // 4538cf: call 0x7e5160
        R.eax = (((R.esp + 0x1b) | 0)) | 0; // 4538d4: lea eax, [esp + 0x1b]
        R.edi = (R.add((R.edi >>> 0), 0x2da, 32)) | 0; // 4538d8: add edi, 0x2da
        R.push((R.eax >>> 0)); // 4538de: push eax
        R.push((R.esi >>> 0)); // 4538df: push esi
        R.push((R.edi >>> 0)); // 4538e0: push edi
        R.call(0x7e4de0, { n: 6, thisEcx: false, calleeClean: false }); // 4538e1: call 0x7e4de0
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 4538e6: add esp, 0x18
        R.eax = (0x1) | 0; // 4538e9: mov eax, 1
        R.edi = (R.pop()) | 0; // 4538ee: pop edi
        R.esi = (R.pop()) | 0; // 4538ef: pop esi
        R.ebx = (R.pop()) | 0; // 4538f0: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4538f1: add esp, 0x204
        return R.ret(0); // 4538f7: ret 
      case 0x4538f8:
        R.edx = (((R.m.u16(((R.edi + 0x2f9) | 0) >>> 0)) << 16 >> 16)) | 0; // 4538f8: movsx edx, word ptr [edi + 0x2f9]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4538ff: mov al, byte ptr [esp + 0xf]
        R.push((R.edx >>> 0)); // 453903: push edx
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 453904: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 453906: inc al
        R.push((R.ecx >>> 0)); // 453908: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 453909: mov ecx, esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 45390b: mov byte ptr [esp + 0x17], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 45390f: call 0x785790
        R.eax = (((R.esp + 0xf) | 0)) | 0; // 453914: lea eax, [esp + 0xf]
        R.edi = (R.add((R.edi >>> 0), 0x2fb, 32)) | 0; // 453918: add edi, 0x2fb
        R.push((R.eax >>> 0)); // 45391e: push eax
        R.push((R.esi >>> 0)); // 45391f: push esi
        R.push((R.edi >>> 0)); // 453920: push edi
        R.call(0x7e5160, { n: 3, thisEcx: false, calleeClean: false }); // 453921: call 0x7e5160
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 453926: add esp, 0xc
        R.eax = (0x1) | 0; // 453929: mov eax, 1
        R.edi = (R.pop()) | 0; // 45392e: pop edi
        R.esi = (R.pop()) | 0; // 45392f: pop esi
        R.ebx = (R.pop()) | 0; // 453930: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 453931: add esp, 0x204
        return R.ret(0); // 453937: ret 
      case 0x453938:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 453938: mov al, byte ptr [esp + 0xf]
        R.edx = (R.m.u32(((R.edi + 0x313) | 0) >>> 0)) | 0; // 45393c: mov edx, dword ptr [edi + 0x313]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 453942: mov cl, al
        R.push((R.edx >>> 0)); // 453944: push edx
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 453945: inc al
        R.push((R.ecx >>> 0)); // 453947: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 453948: mov ecx, esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 45394a: mov byte ptr [esp + 0x17], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 45394e: call 0x785790
        R.eax = (((R.esp + 0xf) | 0)) | 0; // 453953: lea eax, [esp + 0xf]
        R.ecx = (((R.edi + 0x317) | 0)) | 0; // 453957: lea ecx, [edi + 0x317]
        R.push((R.eax >>> 0)); // 45395d: push eax
        R.push((R.esi >>> 0)); // 45395e: push esi
        R.push((R.ecx >>> 0)); // 45395f: push ecx
        R.call(0x7e5160, { n: 3, thisEcx: false, calleeClean: false }); // 453960: call 0x7e5160
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 453965: mov al, byte ptr [esp + 0x1b]
        R.edx = (R.m.u32(((R.edi + 0x32f) | 0) >>> 0)) | 0; // 453969: mov edx, dword ptr [edi + 0x32f]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 45396f: add esp, 0xc
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 453972: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 453974: inc al
        R.push((R.edx >>> 0)); // 453976: push edx
        R.push((R.ecx >>> 0)); // 453977: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 453978: mov ecx, esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 45397a: mov byte ptr [esp + 0x17], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 45397e: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 453983: mov al, byte ptr [esp + 0xf]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 453987: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 453989: inc al
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 45398b: mov byte ptr [esp + 0xf], al
        R.eax = (((R.m.u8(((R.edi + 0x33b) | 0) >>> 0)) << 24 >> 24)) | 0; // 45398f: movsx eax, byte ptr [edi + 0x33b]
        R.push((R.eax >>> 0)); // 453996: push eax
        R.push((R.ecx >>> 0)); // 453997: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 453998: mov ecx, esi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 45399a: call 0x785790
        R.edi = (R.pop()) | 0; // 45399f: pop edi
        R.esi = (R.pop()) | 0; // 4539a0: pop esi
        R.eax = (0x1) | 0; // 4539a1: mov eax, 1
        R.ebx = (R.pop()) | 0; // 4539a6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4539a7: add esp, 0x204
        return R.ret(0); // 4539ad: ret 
      case 0x4539ae:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4539ae: mov al, byte ptr [esp + 0xf]
        R.edx = (R.m.u32(((R.edi + 0x33c) | 0) >>> 0)) | 0; // 4539b2: mov edx, dword ptr [edi + 0x33c]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4539b8: mov cl, al
        R.push((R.edx >>> 0)); // 4539ba: push edx
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4539bb: inc al
        R.push((R.ecx >>> 0)); // 4539bd: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4539be: mov ecx, esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4539c0: mov byte ptr [esp + 0x17], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4539c4: call 0x785790
        R.eax = (((R.esp + 0xf) | 0)) | 0; // 4539c9: lea eax, [esp + 0xf]
        R.ecx = (((R.edi + 0x340) | 0)) | 0; // 4539cd: lea ecx, [edi + 0x340]
        R.push((R.eax >>> 0)); // 4539d3: push eax
        R.push((R.esi >>> 0)); // 4539d4: push esi
        R.push((R.ecx >>> 0)); // 4539d5: push ecx
        R.call(0x7e5160, { n: 3, thisEcx: false, calleeClean: false }); // 4539d6: call 0x7e5160
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4539db: mov al, byte ptr [esp + 0x1b]
        R.edx = (R.m.u32(((R.edi + 0x358) | 0) >>> 0)) | 0; // 4539df: mov edx, dword ptr [edi + 0x358]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4539e5: add esp, 0xc
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4539e8: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4539ea: inc al
        R.push((R.edx >>> 0)); // 4539ec: push edx
        R.push((R.ecx >>> 0)); // 4539ed: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4539ee: mov ecx, esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4539f0: mov byte ptr [esp + 0x17], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 4539f4: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4539f9: mov al, byte ptr [esp + 0xf]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4539fd: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4539ff: inc al
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 453a01: mov byte ptr [esp + 0xf], al
        R.eax = (((R.m.u8(((R.edi + 0x364) | 0) >>> 0)) << 24 >> 24)) | 0; // 453a05: movsx eax, byte ptr [edi + 0x364]
        R.push((R.eax >>> 0)); // 453a0c: push eax
        R.push((R.ecx >>> 0)); // 453a0d: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 453a0e: mov ecx, esi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 453a10: call 0x785790
        R.edi = (R.pop()) | 0; // 453a15: pop edi
        R.esi = (R.pop()) | 0; // 453a16: pop esi
        R.eax = (0x1) | 0; // 453a17: mov eax, 1
        R.ebx = (R.pop()) | 0; // 453a1c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 453a1d: add esp, 0x204
        return R.ret(0); // 453a23: ret 
      case 0x453a24:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 453a24: mov al, byte ptr [esp + 0xf]
        R.edx = (R.m.u32(((R.edi + 0x365) | 0) >>> 0)) | 0; // 453a28: mov edx, dword ptr [edi + 0x365]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 453a2e: mov cl, al
        R.push((R.edx >>> 0)); // 453a30: push edx
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 453a31: inc al
        R.push((R.ecx >>> 0)); // 453a33: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 453a34: mov ecx, esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 453a36: mov byte ptr [esp + 0x17], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 453a3a: call 0x785790
        R.edi = (R.pop()) | 0; // 453a3f: pop edi
        R.esi = (R.pop()) | 0; // 453a40: pop esi
        R.eax = (0x1) | 0; // 453a41: mov eax, 1
        R.ebx = (R.pop()) | 0; // 453a46: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 453a47: add esp, 0x204
        return R.ret(0); // 453a4d: ret 
      case 0x453a4e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 453a4e: mov al, byte ptr [esp + 0xf]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 453a52: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 453a54: inc al
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 453a56: mov byte ptr [esp + 0xf], al
        R.eax = (R.m.u32(((R.edi + 0x36b) | 0) >>> 0)) | 0; // 453a5a: mov eax, dword ptr [edi + 0x36b]
        R.push((R.eax >>> 0)); // 453a60: push eax
        R.push((R.ecx >>> 0)); // 453a61: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 453a62: mov ecx, esi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 453a64: call 0x785790
        R.edi = (R.pop()) | 0; // 453a69: pop edi
        R.esi = (R.pop()) | 0; // 453a6a: pop esi
        R.eax = (0x1) | 0; // 453a6b: mov eax, 1
        R.ebx = (R.pop()) | 0; // 453a70: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 453a71: add esp, 0x204
        return R.ret(0); // 453a77: ret 
      case 0x453a78:
        R.ecx = (((R.esp + 0xf) | 0)) | 0; // 453a78: lea ecx, [esp + 0xf]
        R.edi = (R.add((R.edi >>> 0), 0x371, 32)) | 0; // 453a7c: add edi, 0x371
        R.push((R.ecx >>> 0)); // 453a82: push ecx
        R.push((R.esi >>> 0)); // 453a83: push esi
        R.push((R.edi >>> 0)); // 453a84: push edi
        R.call(0x7e5160, { n: 3, thisEcx: false, calleeClean: false }); // 453a85: call 0x7e5160
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 453a8a: add esp, 0xc
        R.eax = (0x1) | 0; // 453a8d: mov eax, 1
        R.edi = (R.pop()) | 0; // 453a92: pop edi
        R.esi = (R.pop()) | 0; // 453a93: pop esi
        R.ebx = (R.pop()) | 0; // 453a94: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 453a95: add esp, 0x204
        return R.ret(0); // 453a9b: ret 
      case 0x453a9c:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 453a9c: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 453aa3: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 453aa7: push edx
        R.push((R.eax >>> 0)); // 453aa8: push eax
        R.push(0x0); // 453aa9: push 0
        R.push(0x0); // 453aab: push 0
        R.push(0x98b6a0); // 453aad: push 0x98b6a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 453ab2: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 453ab7: add esp, 0x14
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 453aba: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 453ac1: lea edx, [esp + 0x10]
        R.push(0x1989); // 453ac5: push 0x1989
        R.push((R.ecx >>> 0)); // 453aca: push ecx
        R.push((R.edx >>> 0)); // 453acb: push edx
        pc = 0x453acc; continue;
      case 0x453acc:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 453acc: call 0x90d130
        R.push((R.eax >>> 0)); // 453ad1: push eax
        R.push(0x9870e8); // 453ad2: push 0x9870e8
        R.push(0xae24d0); // 453ad7: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 453adc: call 0x944c9f
        R.push(0x0); // 453ae1: push 0
        R.push(0xae24d0); // 453ae3: push 0xae24d0
        R.push(0x9870e0); // 453ae8: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 453aed: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 453af2: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 453af5: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 453aff: xor eax, eax
        R.edi = (R.pop()) | 0; // 453b01: pop edi
        R.esi = (R.pop()) | 0; // 453b02: pop esi
        R.ebx = (R.pop()) | 0; // 453b03: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 453b04: add esp, 0x204
        return R.ret(0); // 453b0a: ret 
      default: throw new Error(`f_453120: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
