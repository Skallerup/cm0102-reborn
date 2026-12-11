// 0x6cc070 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6cd3d0=7tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6cc070(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6cc070;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6cc070:
        R.esp = (R.sub((R.esp >>> 0), 0xc, 32)) | 0; // 6cc070: sub esp, 0xc
        R.eax = (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cc073: movsx eax, byte ptr [esp + 0x18]
        R.push((R.ebx >>> 0)); // 6cc078: push ebx
        R.push((R.ebp >>> 0)); // 6cc079: push ebp
        R.push((R.esi >>> 0)); // 6cc07a: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6cc07b: mov esi, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc07d: mov cl, byte ptr [esp + 0x1c]
        R.push((R.edi >>> 0)); // 6cc081: push edi
        R.edi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cc082: movsx edi, cl
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6cc085: sub eax, edi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc087: mov bl, byte ptr [esp + 0x24]
        R.edx = R.eax < 0 ? -1 : 0; // 6cc08b: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6cc08c: xor eax, edx
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 6cc08e: mov byte ptr [esp + 0x13], 0
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6cc093: sub eax, edx
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cc095: mov byte ptr [esp + 0x16], al
        R.eax = (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cc099: movsx eax, byte ptr [esp + 0x2c]
        R.ebp = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cc09e: movsx ebp, bl
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 6cc0a1: sub eax, ebp
        R.edx = R.eax < 0 ? -1 : 0; // 6cc0a3: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6cc0a4: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6cc0a6: sub eax, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc0a8: mov dl, byte ptr [esp + 0x16]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6cc0ac: test dl, dl
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cc0ae: mov byte ptr [esp + 0x17], al
        if (!R.zf) { pc = 0x6cc17c; continue; } // 6cc0b2: jne 0x6cc17c
        pc = 0x6cc0b8; continue;
      case 0x6cc0b8:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc0b8: mov dl, byte ptr [esp + 0x2c]
        R.sub(((R.ebx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6cc0bc: cmp bl, dl
        if (R.cLE) { pc = 0x6cc0ce; continue; } // 6cc0be: jle 0x6cc0ce
        pc = 0x6cc0c0; continue;
      case 0x6cc0c0:
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6cc0c0: mov byte ptr [esp + 0x2c], bl
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6cc0c4: mov byte ptr [esp + 0x24], dl
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6cc0c8: mov bl, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc0ca: mov dl, byte ptr [esp + 0x2c]
        pc = 0x6cc0ce; continue;
      case 0x6cc0ce:
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6cc0ce: mov al, bl
        R.sub(((R.ebx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6cc0d0: cmp bl, dl
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cc0d2: mov byte ptr [esp + 0x28], al
        if (!R.cLE) { pc = 0x6cc4ce; continue; } // 6cc0d6: jg 0x6cc4ce
        pc = 0x6cc0dc; continue;
      case 0x6cc0dc:
        pc = 0x6cc0ea; continue; // 6cc0dc: jmp 0x6cc0ea
      case 0x6cc0de:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc0de: mov cl, byte ptr [esp + 0x20]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc0e2: mov bl, byte ptr [esp + 0x24]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc0e6: mov al, byte ptr [esp + 0x28]
        pc = 0x6cc0ea; continue;
      case 0x6cc0ea:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6cc0ea: test cl, cl
        if (R.cL) { pc = 0x6cc4ce; continue; } // 6cc0ec: jl 0x6cc4ce
        pc = 0x6cc0f2; continue;
      case 0x6cc0f2:
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 6cc0f2: cmp cl, 8
        if (!R.cLE) { pc = 0x6cc4ce; continue; } // 6cc0f5: jg 0x6cc4ce
        pc = 0x6cc0fb; continue;
      case 0x6cc0fb:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cc0fb: test al, al
        if (R.cL) { pc = 0x6cc4ce; continue; } // 6cc0fd: jl 0x6cc4ce
        pc = 0x6cc103; continue;
      case 0x6cc103:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6cc103: cmp al, 0xb
        if (!R.cLE) { pc = 0x6cc4ce; continue; } // 6cc105: jg 0x6cc4ce
        pc = 0x6cc10b; continue;
      case 0x6cc10b:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cc10b: movsx eax, al
        R.push(0x0); // 6cc10e: push 0
        R.push(0x6); // 6cc110: push 6
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cc112: movsx ecx, bl
        R.push(0x2); // 6cc115: push 2
        R.edx = ((R.eax >>> 0)) | 0; // 6cc117: mov edx, eax
        R.push(0x0); // 6cc119: push 0
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6cc11b: sub edx, ecx
        R.push((R.ecx >>> 0)); // 6cc11d: push ecx
        R.ecx = (((R.edi + R.edi * 2) | 0)) | 0; // 6cc11e: lea ecx, [edi + edi*2]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edx >>> 0)); // 6cc121: mov dword ptr [esp + 0x2c], edx
        R.fpush(R.m.s32(((R.esp + 0x2c) | 0) >>> 0)); // 6cc125: fild dword ptr [esp + 0x2c]
        R.eax = (((R.eax + R.ecx * 4) | 0)) | 0; // 6cc129: lea eax, [eax + ecx*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6cc12c: lea eax, [eax + eax*4]
        R.m.wf32(((R.esp) | 0) >>> 0, R.st[0]); R.fpop(); // 6cc12f: fstp dword ptr [esp]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6cc132: lea edx, [eax + eax*8]
        R.eax = (((R.esi + R.edx * 2 + 0x215e) | 0)) | 0; // 6cc135: lea eax, [esi + edx*2 + 0x215e]
        R.push((R.eax >>> 0)); // 6cc13c: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc13d: mov al, byte ptr [esi + 0x8eae]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cc143: test al, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6cc145: sete cl
        R.push((R.ecx >>> 0)); // 6cc148: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 6cc149: mov ecx, esi
        R.call(0x6cd3d0, { n: 7, thisEcx: true, calleeClean: true }); // 6cc14b: call 0x6cd3d0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc150: mov bl, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc154: mov cl, byte ptr [esp + 0x2c]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cc158: add bl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc15a: mov al, byte ptr [esp + 0x28]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6cc15e: inc al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6cc160: mov byte ptr [esp + 0x13], bl
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6cc164: cmp al, cl
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cc166: mov byte ptr [esp + 0x28], al
        if (R.cLE) { pc = 0x6cc0de; continue; } // 6cc16a: jle 0x6cc0de
        pc = 0x6cc170; continue;
      case 0x6cc170:
        R.edi = (R.pop()) | 0; // 6cc170: pop edi
        R.esi = (R.pop()) | 0; // 6cc171: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6cc172: mov al, bl
        R.ebp = (R.pop()) | 0; // 6cc174: pop ebp
        R.ebx = (R.pop()) | 0; // 6cc175: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6cc176: add esp, 0xc
        return R.ret(4); // 6cc179: ret 0x10
      case 0x6cc17c:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cc17c: test al, al
        if (!R.zf) { pc = 0x6cc239; continue; } // 6cc17e: jne 0x6cc239
        pc = 0x6cc184; continue;
      case 0x6cc184:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc184: mov al, byte ptr [esp + 0x28]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6cc188: cmp cl, al
        if (R.cLE) { pc = 0x6cc196; continue; } // 6cc18a: jle 0x6cc196
        pc = 0x6cc18c; continue;
      case 0x6cc18c:
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6cc18c: mov byte ptr [esp + 0x28], cl
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cc190: mov byte ptr [esp + 0x20], al
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6cc194: mov cl, al
        pc = 0x6cc196; continue;
      case 0x6cc196:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc196: mov al, byte ptr [esp + 0x28]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6cc19a: mov bl, cl
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6cc19c: cmp cl, al
        if (!R.cLE) { pc = 0x6cc4ce; continue; } // 6cc19e: jg 0x6cc4ce
        pc = 0x6cc1a4; continue;
      case 0x6cc1a4:
        pc = 0x6cc1aa; continue; // 6cc1a4: jmp 0x6cc1aa
      case 0x6cc1a6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc1a6: mov cl, byte ptr [esp + 0x20]
        pc = 0x6cc1aa; continue;
      case 0x6cc1aa:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6cc1aa: test bl, bl
        if (R.cL) { pc = 0x6cc4ce; continue; } // 6cc1ac: jl 0x6cc4ce
        pc = 0x6cc1b2; continue;
      case 0x6cc1b2:
        R.sub(((R.ebx >>> 0) & 0xff), 0xb, 8); // 6cc1b2: cmp bl, 0xb
        if (!R.cLE) { pc = 0x6cc4ce; continue; } // 6cc1b5: jg 0x6cc4ce
        pc = 0x6cc1bb; continue;
      case 0x6cc1bb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc1bb: mov al, byte ptr [esp + 0x24]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cc1bf: test al, al
        if (R.cL) { pc = 0x6cc4ce; continue; } // 6cc1c1: jl 0x6cc4ce
        pc = 0x6cc1c7; continue;
      case 0x6cc1c7:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6cc1c7: cmp al, 0xb
        if (!R.cLE) { pc = 0x6cc4ce; continue; } // 6cc1c9: jg 0x6cc4ce
        pc = 0x6cc1cf; continue;
      case 0x6cc1cf:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cc1cf: movsx eax, bl
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cc1d2: movsx edx, cl
        R.ecx = ((R.eax >>> 0)) | 0; // 6cc1d5: mov ecx, eax
        R.push(0x0); // 6cc1d7: push 0
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6cc1d9: sub ecx, edx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 6cc1db: lea edx, [eax + eax*2]
        R.push(0x6); // 6cc1de: push 6
        R.push(0x2); // 6cc1e0: push 2
        R.eax = (((R.ebp + R.edx * 4) | 0)) | 0; // 6cc1e2: lea eax, [ebp + edx*4]
        R.push(0x0); // 6cc1e6: push 0
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 6cc1e8: mov dword ptr [esp + 0x3c], ecx
        R.push((R.ecx >>> 0)); // 6cc1ec: push ecx
        R.fpush(R.m.s32(((R.esp + 0x40) | 0) >>> 0)); // 6cc1ed: fild dword ptr [esp + 0x40]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6cc1f1: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6cc1f4: lea eax, [eax + eax*8]
        R.m.wf32(((R.esp) | 0) >>> 0, R.st[0]); R.fpop(); // 6cc1f7: fstp dword ptr [esp]
        R.ecx = (((R.esi + R.eax * 2 + 0x215e) | 0)) | 0; // 6cc1fa: lea ecx, [esi + eax*2 + 0x215e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc201: mov al, byte ptr [esi + 0x8eae]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cc207: test al, al
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6cc209: sete dl
        R.push((R.ecx >>> 0)); // 6cc20c: push ecx
        R.push((R.edx >>> 0)); // 6cc20d: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 6cc20e: mov ecx, esi
        R.call(0x6cd3d0, { n: 7, thisEcx: true, calleeClean: true }); // 6cc210: call 0x6cd3d0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc215: mov dl, byte ptr [esp + 0x13]
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cc219: add dl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc21b: mov al, byte ptr [esp + 0x28]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6cc21f: inc bl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6cc221: mov byte ptr [esp + 0x13], dl
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6cc225: cmp bl, al
        if (R.cLE) { pc = 0x6cc1a6; continue; } // 6cc227: jle 0x6cc1a6
        pc = 0x6cc22d; continue;
      case 0x6cc22d:
        R.edi = (R.pop()) | 0; // 6cc22d: pop edi
        R.esi = (R.pop()) | 0; // 6cc22e: pop esi
        R.ebp = (R.pop()) | 0; // 6cc22f: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6cc230: mov al, dl
        R.ebx = (R.pop()) | 0; // 6cc232: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6cc233: add esp, 0xc
        return R.ret(4); // 6cc236: ret 0x10
      case 0x6cc239:
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6cc239: cmp dl, al
        if (R.cL) { pc = 0x6cc249; continue; } // 6cc23b: jl 0x6cc249
        pc = 0x6cc23d; continue;
      case 0x6cc23d:
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.esp + 0x28) | 0) >>> 0), 8); // 6cc23d: cmp cl, byte ptr [esp + 0x28]
        if (!R.cLE) { pc = 0x6cc24f; continue; } // 6cc241: jg 0x6cc24f
        pc = 0x6cc243; continue;
      case 0x6cc243:
        R.sub(((R.eax >>> 0) & 0xff), R.m.u8(((R.esp + 0x16) | 0) >>> 0), 8); // 6cc243: cmp al, byte ptr [esp + 0x16]
        if (R.cLE) { pc = 0x6cc277; continue; } // 6cc247: jle 0x6cc277
        pc = 0x6cc249; continue;
      case 0x6cc249:
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esp + 0x2c) | 0) >>> 0), 8); // 6cc249: cmp bl, byte ptr [esp + 0x2c]
        if (R.cLE) { pc = 0x6cc26d; continue; } // 6cc24d: jle 0x6cc26d
        pc = 0x6cc24f; continue;
      case 0x6cc24f:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc24f: mov dl, byte ptr [esp + 0x28]
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6cc253: mov byte ptr [esp + 0x28], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc257: mov cl, byte ptr [esp + 0x2c]
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6cc25b: mov byte ptr [esp + 0x2c], bl
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6cc25f: mov byte ptr [esp + 0x24], cl
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6cc263: mov byte ptr [esp + 0x20], dl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc267: mov bl, byte ptr [esp + 0x24]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6cc26b: mov cl, dl
        pc = 0x6cc26d; continue;
      case 0x6cc26d:
        R.sub(R.m.u8(((R.esp + 0x16) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 6cc26d: cmp byte ptr [esp + 0x16], al
        if (R.cL) { pc = 0x6cc3aa; continue; } // 6cc271: jl 0x6cc3aa
        pc = 0x6cc277; continue;
      case 0x6cc277:
        R.edx = (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cc277: movsx edx, byte ptr [esp + 0x2c]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cc27c: movsx eax, bl
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6cc27f: sub edx, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6cc281: mov dword ptr [esp + 0x18], eax
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc285: mov dl, byte ptr [esp + 0x28]
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6cc289: mov byte ptr [esp + 0x15], cl
        R.eax = ((R.eax & 0xffffff00) | (((!R.sf ? 1 : 0) & 0xff) << 0)) | 0; // 6cc28d: setns al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6cc290: dec eax
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x0); // 6cc291: mov byte ptr [esp + 0x14], 0
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 6cc296: and al, 0xfe
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6cc298: inc eax
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6cc299: cmp cl, dl
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cc29b: mov byte ptr [esp + 0x2c], al
        if (!R.cLE) { pc = 0x6cc4ce; continue; } // 6cc29f: jg 0x6cc4ce
        pc = 0x6cc2a5; continue;
      case 0x6cc2a5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc2a5: mov cl, byte ptr [esp + 0x16]
        pc = 0x6cc2b3; continue; // 6cc2a9: jmp 0x6cc2b3
      case 0x6cc2ab:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc2ab: mov cl, byte ptr [esp + 0x16]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc2af: mov al, byte ptr [esp + 0x2c]
        pc = 0x6cc2b3; continue;
      case 0x6cc2b3:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc2b3: mov dl, byte ptr [esp + 0x14]
        R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6cc2b7: cmp dl, cl
        if (R.cL) { pc = 0x6cc2c3; continue; } // 6cc2b9: jl 0x6cc2c3
        pc = 0x6cc2bb; continue;
      case 0x6cc2bb:
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cc2bb: sub dl, cl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cc2bd: add bl, al
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6cc2bf: mov byte ptr [esp + 0x14], dl
        pc = 0x6cc2c3; continue;
      case 0x6cc2c3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc2c3: mov al, byte ptr [esp + 0x15]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cc2c7: test al, al
        if (R.cL) { pc = 0x6cc4ce; continue; } // 6cc2c9: jl 0x6cc4ce
        pc = 0x6cc2cf; continue;
      case 0x6cc2cf:
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 6cc2cf: cmp al, 8
        if (!R.cLE) { pc = 0x6cc4ce; continue; } // 6cc2d1: jg 0x6cc4ce
        pc = 0x6cc2d7; continue;
      case 0x6cc2d7:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6cc2d7: test bl, bl
        if (R.cL) { pc = 0x6cc4ce; continue; } // 6cc2d9: jl 0x6cc4ce
        pc = 0x6cc2df; continue;
      case 0x6cc2df:
        R.sub(((R.ebx >>> 0) & 0xff), 0xb, 8); // 6cc2df: cmp bl, 0xb
        if (!R.cLE) { pc = 0x6cc4ce; continue; } // 6cc2e2: jg 0x6cc4ce
        pc = 0x6cc2e8; continue;
      case 0x6cc2e8:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cc2e8: movsx eax, al
        R.edi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cc2eb: movsx edi, bl
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 6cc2ee: lea ecx, [eax + eax*2]
        R.ecx = (((R.edi + R.ecx * 4) | 0)) | 0; // 6cc2f1: lea ecx, [edi + ecx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6cc2f4: lea ecx, [ecx + ecx*4]
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 6cc2f7: lea edx, [ecx + ecx*8]
        R.ecx = (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cc2fa: movsx ecx, byte ptr [esp + 0x20]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6cc2ff: sub eax, ecx
        R.ebp = (((R.esi + R.edx * 2 + 0x215e) | 0)) | 0; // 6cc301: lea ebp, [esi + edx*2 + 0x215e]
        R.edx = R.eax < 0 ? -1 : 0; // 6cc308: cdq 
        R.ecx = ((R.eax >>> 0)) | 0; // 6cc309: mov ecx, eax
        R.eax = ((R.edi >>> 0)) | 0; // 6cc30b: mov eax, edi
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6cc30d: xor ecx, edx
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6cc30f: sub ecx, edx
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6cc311: mov edx, dword ptr [esp + 0x18]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6cc315: sub eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6cc317: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6cc318: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6cc31a: sub eax, edx
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6cc31c: test cl, cl
        if (R.cL) { pc = 0x6cc345; continue; } // 6cc31e: jl 0x6cc345
        pc = 0x6cc320; continue;
      case 0x6cc320:
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 6cc320: cmp cl, 8
        if (!R.cLE) { pc = 0x6cc345; continue; } // 6cc323: jg 0x6cc345
        pc = 0x6cc325; continue;
      case 0x6cc325:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cc325: test al, al
        if (R.cL) { pc = 0x6cc345; continue; } // 6cc327: jl 0x6cc345
        pc = 0x6cc329; continue;
      case 0x6cc329:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6cc329: cmp al, 0xb
        if (!R.cLE) { pc = 0x6cc345; continue; } // 6cc32b: jg 0x6cc345
        pc = 0x6cc32d; continue;
      case 0x6cc32d:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cc32d: movsx eax, al
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6cc330: lea edx, [eax + eax*8]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cc333: movsx eax, cl
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6cc336: add edx, eax
        R.fpush(R.f32(((R.edx * 4 + 0xa15e44) | 0))); // 6cc338: fld dword ptr [edx*4 + 0xa15e44]
        R.m.wf32(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 6cc33f: fstp dword ptr [esp + 0x24]
        pc = 0x6cc34d; continue; // 6cc343: jmp 0x6cc34d
      case 0x6cc345:
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x447a0000); // 6cc345: mov dword ptr [esp + 0x24], 0x447a0000
        pc = 0x6cc34d; continue;
      case 0x6cc34d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc34d: mov al, byte ptr [esi + 0x8eae]
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6cc353: mov ecx, dword ptr [esp + 0x24]
        R.push(0x0); // 6cc357: push 0
        R.push(0x6); // 6cc359: push 6
        R.push(0x2); // 6cc35b: push 2
        R.push(0x0); // 6cc35d: push 0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cc35f: test al, al
        R.push((R.ecx >>> 0)); // 6cc361: push ecx
        R.push((R.ebp >>> 0)); // 6cc362: push ebp
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6cc363: sete dl
        R.push((R.edx >>> 0)); // 6cc366: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 6cc367: mov ecx, esi
        R.call(0x6cd3d0, { n: 7, thisEcx: true, calleeClean: true }); // 6cc369: call 0x6cd3d0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc36e: mov cl, byte ptr [esp + 0x13]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc372: mov dl, byte ptr [esp + 0x14]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cc376: add cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc378: mov al, byte ptr [esp + 0x15]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6cc37c: mov byte ptr [esp + 0x13], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc380: mov cl, byte ptr [esp + 0x17]
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cc384: add dl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc386: mov cl, byte ptr [esp + 0x28]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6cc38a: inc al
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6cc38c: mov byte ptr [esp + 0x14], dl
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6cc390: cmp al, cl
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cc392: mov byte ptr [esp + 0x15], al
        if (R.cLE) { pc = 0x6cc2ab; continue; } // 6cc396: jle 0x6cc2ab
        pc = 0x6cc39c; continue;
      case 0x6cc39c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc39c: mov al, byte ptr [esp + 0x13]
        R.edi = (R.pop()) | 0; // 6cc3a0: pop edi
        R.esi = (R.pop()) | 0; // 6cc3a1: pop esi
        R.ebp = (R.pop()) | 0; // 6cc3a2: pop ebp
        R.ebx = (R.pop()) | 0; // 6cc3a3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6cc3a4: add esp, 0xc
        return R.ret(4); // 6cc3a7: ret 0x10
      case 0x6cc3aa:
        R.edi = (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cc3aa: movsx edi, byte ptr [esp + 0x28]
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cc3af: movsx edx, cl
        R.edi = (R.sub((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 6cc3b2: sub edi, edx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 6cc3b4: mov dword ptr [esp + 0x18], edx
        R.edx = ((R.edx & 0xffffff00) | (((!R.sf ? 1 : 0) & 0xff) << 0)) | 0; // 6cc3b8: setns dl
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 6cc3bb: dec edx
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6cc3bc: mov byte ptr [esp + 0x15], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc3c0: mov cl, byte ptr [esp + 0x2c]
        R.edx = (R.logic((R.edx >>> 0) & 0xfffffffe, 32)) | 0; // 6cc3c4: and edx, 0xfffffffe
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 6cc3c7: inc edx
        R.sub(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6cc3c8: cmp bl, cl
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6cc3ca: mov byte ptr [esp + 0x28], dl
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x0); // 6cc3ce: mov byte ptr [esp + 0x14], 0
        if (!R.cLE) { pc = 0x6cc4ce; continue; } // 6cc3d3: jg 0x6cc4ce
        pc = 0x6cc3d9; continue;
      case 0x6cc3d9:
        pc = 0x6cc3e3; continue; // 6cc3d9: jmp 0x6cc3e3
      case 0x6cc3db:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc3db: mov al, byte ptr [esp + 0x17]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc3df: mov dl, byte ptr [esp + 0x28]
        pc = 0x6cc3e3; continue;
      case 0x6cc3e3:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc3e3: mov cl, byte ptr [esp + 0x14]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6cc3e7: cmp cl, al
        if (R.cL) { pc = 0x6cc3fd; continue; } // 6cc3e9: jl 0x6cc3fd
        pc = 0x6cc3eb; continue;
      case 0x6cc3eb:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cc3eb: sub cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc3ed: mov al, byte ptr [esp + 0x15]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cc3f1: add al, dl
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6cc3f3: mov byte ptr [esp + 0x14], cl
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cc3f7: mov byte ptr [esp + 0x15], al
        pc = 0x6cc401; continue; // 6cc3fb: jmp 0x6cc401
      case 0x6cc3fd:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc3fd: mov al, byte ptr [esp + 0x15]
        pc = 0x6cc401; continue;
      case 0x6cc401:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cc401: test al, al
        if (R.cL) { pc = 0x6cc4ce; continue; } // 6cc403: jl 0x6cc4ce
        pc = 0x6cc409; continue;
      case 0x6cc409:
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 6cc409: cmp al, 8
        if (!R.cLE) { pc = 0x6cc4ce; continue; } // 6cc40b: jg 0x6cc4ce
        pc = 0x6cc411; continue;
      case 0x6cc411:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6cc411: test bl, bl
        if (R.cL) { pc = 0x6cc4ce; continue; } // 6cc413: jl 0x6cc4ce
        pc = 0x6cc419; continue;
      case 0x6cc419:
        R.sub(((R.ebx >>> 0) & 0xff), 0xb, 8); // 6cc419: cmp bl, 0xb
        if (!R.cLE) { pc = 0x6cc4ce; continue; } // 6cc41c: jg 0x6cc4ce
        pc = 0x6cc422; continue;
      case 0x6cc422:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cc422: movsx eax, al
        R.edi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cc425: movsx edi, bl
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 6cc428: lea edx, [eax + eax*2]
        R.ecx = (((R.edi + R.edx * 4) | 0)) | 0; // 6cc42b: lea ecx, [edi + edx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6cc42e: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 6cc431: lea ecx, [ecx + ecx*8]
        R.ebp = (((R.esi + R.ecx * 2 + 0x215e) | 0)) | 0; // 6cc434: lea ebp, [esi + ecx*2 + 0x215e]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6cc43b: mov ecx, dword ptr [esp + 0x18]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6cc43f: sub eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 6cc441: cdq 
        R.ecx = ((R.eax >>> 0)) | 0; // 6cc442: mov ecx, eax
        R.eax = ((R.edi >>> 0)) | 0; // 6cc444: mov eax, edi
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6cc446: xor ecx, edx
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6cc448: sub ecx, edx
        R.edx = (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cc44a: movsx edx, byte ptr [esp + 0x24]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6cc44f: sub eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6cc451: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6cc452: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6cc454: sub eax, edx
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6cc456: test cl, cl
        if (R.cL) { pc = 0x6cc47f; continue; } // 6cc458: jl 0x6cc47f
        pc = 0x6cc45a; continue;
      case 0x6cc45a:
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 6cc45a: cmp cl, 8
        if (!R.cLE) { pc = 0x6cc47f; continue; } // 6cc45d: jg 0x6cc47f
        pc = 0x6cc45f; continue;
      case 0x6cc45f:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cc45f: test al, al
        if (R.cL) { pc = 0x6cc47f; continue; } // 6cc461: jl 0x6cc47f
        pc = 0x6cc463; continue;
      case 0x6cc463:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6cc463: cmp al, 0xb
        if (!R.cLE) { pc = 0x6cc47f; continue; } // 6cc465: jg 0x6cc47f
        pc = 0x6cc467; continue;
      case 0x6cc467:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cc467: movsx eax, al
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cc46a: movsx ecx, cl
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6cc46d: lea eax, [eax + eax*8]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6cc470: add eax, ecx
        R.fpush(R.f32(((R.eax * 4 + 0xa15e44) | 0))); // 6cc472: fld dword ptr [eax*4 + 0xa15e44]
        R.m.wf32(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 6cc479: fstp dword ptr [esp + 0x20]
        pc = 0x6cc487; continue; // 6cc47d: jmp 0x6cc487
      case 0x6cc47f:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x447a0000); // 6cc47f: mov dword ptr [esp + 0x20], 0x447a0000
        pc = 0x6cc487; continue;
      case 0x6cc487:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc487: mov al, byte ptr [esi + 0x8eae]
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6cc48d: mov edx, dword ptr [esp + 0x20]
        R.push(0x0); // 6cc491: push 0
        R.push(0x6); // 6cc493: push 6
        R.push(0x2); // 6cc495: push 2
        R.push(0x0); // 6cc497: push 0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cc499: test al, al
        R.push((R.edx >>> 0)); // 6cc49b: push edx
        R.push((R.ebp >>> 0)); // 6cc49c: push ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6cc49d: sete al
        R.push((R.eax >>> 0)); // 6cc4a0: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 6cc4a1: mov ecx, esi
        R.call(0x6cd3d0, { n: 7, thisEcx: true, calleeClean: true }); // 6cc4a3: call 0x6cd3d0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc4a8: mov cl, byte ptr [esp + 0x13]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc4ac: mov dl, byte ptr [esp + 0x14]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cc4b0: add cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc4b2: mov al, byte ptr [esp + 0x2c]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6cc4b6: mov byte ptr [esp + 0x13], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc4ba: mov cl, byte ptr [esp + 0x16]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6cc4be: inc bl
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cc4c0: add dl, cl
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6cc4c2: cmp bl, al
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6cc4c4: mov byte ptr [esp + 0x14], dl
        if (R.cLE) { pc = 0x6cc3db; continue; } // 6cc4c8: jle 0x6cc3db
        pc = 0x6cc4ce; continue;
      case 0x6cc4ce:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc4ce: mov al, byte ptr [esp + 0x13]
        R.edi = (R.pop()) | 0; // 6cc4d2: pop edi
        R.esi = (R.pop()) | 0; // 6cc4d3: pop esi
        R.ebp = (R.pop()) | 0; // 6cc4d4: pop ebp
        R.ebx = (R.pop()) | 0; // 6cc4d5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6cc4d6: add esp, 0xc
        return R.ret(4); // 6cc4d9: ret 0x10
      default: throw new Error(`f_6cc070: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
