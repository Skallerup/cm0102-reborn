// 0x923010 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9232c0=2c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_923010(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x923010;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x923010:
        R.push((R.ecx >>> 0)); // 923010: push ecx
        R.push((R.ebx >>> 0)); // 923011: push ebx
        R.push((R.ebp >>> 0)); // 923012: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 923013: mov ebp, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 923015: xor ebx, ebx
        R.push((R.esi >>> 0)); // 923017: push esi
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ebx >>> 0)); // 923018: mov dword ptr [esp + 0xc], ebx
        R.sub(R.m.u32(((R.ebp) | 0) >>> 0), 0x0, 32); // 92301c: cmp dword ptr [ebp], 0
        if (R.zf) { pc = 0x9232af; continue; } // 923020: je 0x9232af
        pc = 0x923026; continue;
      case 0x923026:
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 923026: mov eax, dword ptr [ebp + 8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 923029: test eax, eax
        if (R.zf) { pc = 0x9232af; continue; } // 92302b: je 0x9232af
        pc = 0x923031; continue;
      case 0x923031:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 923031: mov edx, dword ptr [esp + 0x18]
        R.push((R.edi >>> 0)); // 923035: push edi
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 923036: test edx, edx
        if (R.zf) { pc = 0x92304c; continue; } // 923038: je 0x92304c
        pc = 0x92303a; continue;
      case 0x92303a:
        R.eax = (R.m.u32(((R.edx + 0x18) | 0) >>> 0)) | 0; // 92303a: mov eax, dword ptr [edx + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92303d: test eax, eax
        if (R.zf) { pc = 0x92304c; continue; } // 92303f: je 0x92304c
        pc = 0x923041; continue;
      case 0x923041:
        R.ebx = (R.m.u32(((R.eax + 0x38) | 0) >>> 0)) | 0; // 923041: mov ebx, dword ptr [eax + 0x38]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 923044: test ebx, ebx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 923046: mov dword ptr [esp + 0x10], ebx
        if (!R.zf) { pc = 0x923092; continue; } // 92304a: jne 0x923092
        pc = 0x92304c; continue;
      case 0x92304c:
        R.eax = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 92304c: mov eax, dword ptr [edx + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92304f: test eax, eax
        if (R.zf) { pc = 0x92307d; continue; } // 923051: je 0x92307d
        pc = 0x923053; continue;
      case 0x923053:
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 923053: mov ecx, dword ptr [eax + 0x69]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 923056: test ecx, ecx
        if (R.zf) { pc = 0x923065; continue; } // 923058: je 0x923065
        pc = 0x92305a; continue;
      case 0x92305a:
        R.ecx = (R.m.u32(((R.ecx + 0x38) | 0) >>> 0)) | 0; // 92305a: mov ecx, dword ptr [ecx + 0x38]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 92305d: test ecx, ecx
        if (R.zf) { pc = 0x923065; continue; } // 92305f: je 0x923065
        pc = 0x923061; continue;
      case 0x923061:
        R.ebx = ((R.ecx >>> 0)) | 0; // 923061: mov ebx, ecx
        pc = 0x923075; continue; // 923063: jmp 0x923075
      case 0x923065:
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 923065: mov eax, dword ptr [eax + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 923068: test eax, eax
        if (R.zf) { pc = 0x92307d; continue; } // 92306a: je 0x92307d
        pc = 0x92306c; continue;
      case 0x92306c:
        R.eax = (R.m.u32(((R.eax + 0x7a) | 0) >>> 0)) | 0; // 92306c: mov eax, dword ptr [eax + 0x7a]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92306f: test eax, eax
        if (R.zf) { pc = 0x92307d; continue; } // 923071: je 0x92307d
        pc = 0x923073; continue;
      case 0x923073:
        R.ebx = ((R.eax >>> 0)) | 0; // 923073: mov ebx, eax
        pc = 0x923075; continue;
      case 0x923075:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 923075: test ebx, ebx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 923077: mov dword ptr [esp + 0x10], ebx
        if (!R.zf) { pc = 0x923092; continue; } // 92307b: jne 0x923092
        pc = 0x92307d; continue;
      case 0x92307d:
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 92307d: mov esi, dword ptr [esp + 0x18]
        R.m.w8(((R.esi + 0x3) | 0) >>> 0, 0x0); // 923081: mov byte ptr [esi + 3], 0
        pc = 0x923085; continue;
      case 0x923085:
        R.edi = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 923085: mov edi, dword ptr [ebp]
        pc = 0x923088; continue;
      case 0x923088:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 923088: test edx, edx
        if (R.zf) { pc = 0x9230ee; continue; } // 92308a: je 0x9230ee
        pc = 0x92308c; continue;
      case 0x92308c:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92308c: mov ax, word ptr [edx + 0x2a]
        pc = 0x9230f3; continue; // 923090: jmp 0x9230f3
      case 0x923092:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 923092: mov eax, dword ptr [ebx]
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 923094: mov ecx, dword ptr [ebp + 4]
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 923097: mov esi, dword ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax * 4 + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 92309b: mov al, byte ptr [ecx + eax*4 + 3]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 92309f: test ebx, ebx
        R.m.w8(((R.esi + 0x3) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 9230a1: mov byte ptr [esi + 3], al
        if (R.zf) { pc = 0x923085; continue; } // 9230a4: je 0x923085
        pc = 0x9230a6; continue;
      case 0x9230a6:
        R.eax = (R.m.u32(((R.ebx + 0x34) | 0) >>> 0)) | 0; // 9230a6: mov eax, dword ptr [ebx + 0x34]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9230a9: test eax, eax
        if (R.cL) { pc = 0x9230c3; continue; } // 9230ab: jl 0x9230c3
        pc = 0x9230ad; continue;
      case 0x9230ad:
        R.sub((R.eax >>> 0), R.m.u32(((R.ebp + 0x8) | 0) >>> 0), 32); // 9230ad: cmp eax, dword ptr [ebp + 8]
        if (!R.cL) { pc = 0x9230c3; continue; } // 9230b0: jge 0x9230c3
        pc = 0x9230b2; continue;
      case 0x9230b2:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 9230b2: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 9230b5: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 9230b8: mov ecx, dword ptr [ebp]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 9230bb: lea eax, [eax + eax*4]
        R.edi = (((R.ecx + R.eax * 2) | 0)) | 0; // 9230be: lea edi, [ecx + eax*2]
        pc = 0x923088; continue; // 9230c1: jmp 0x923088
      case 0x9230c3:
        R.eax = (R.m.u32(((R.ebx + 0x1f) | 0) >>> 0)) | 0; // 9230c3: mov eax, dword ptr [ebx + 0x1f]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9230c6: test eax, eax
        if (R.zf) { pc = 0x923085; continue; } // 9230c8: je 0x923085
        pc = 0x9230ca; continue;
      case 0x9230ca:
        R.eax = (R.m.u32(((R.eax + 0x7a) | 0) >>> 0)) | 0; // 9230ca: mov eax, dword ptr [eax + 0x7a]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9230cd: test eax, eax
        if (R.zf) { pc = 0x923085; continue; } // 9230cf: je 0x923085
        pc = 0x9230d1; continue;
      case 0x9230d1:
        R.eax = (R.m.u32(((R.eax + 0x34) | 0) >>> 0)) | 0; // 9230d1: mov eax, dword ptr [eax + 0x34]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9230d4: test eax, eax
        if (R.cL) { pc = 0x923085; continue; } // 9230d6: jl 0x923085
        pc = 0x9230d8; continue;
      case 0x9230d8:
        R.sub((R.eax >>> 0), R.m.u32(((R.ebp + 0x8) | 0) >>> 0), 32); // 9230d8: cmp eax, dword ptr [ebp + 8]
        if (!R.cL) { pc = 0x923085; continue; } // 9230db: jge 0x923085
        pc = 0x9230dd; continue;
      case 0x9230dd:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 9230dd: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 9230e0: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 9230e3: mov ecx, dword ptr [ebp]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 9230e6: lea eax, [eax + eax*4]
        R.edi = (((R.ecx + R.eax * 2) | 0)) | 0; // 9230e9: lea edi, [ecx + eax*2]
        pc = 0x923088; continue; // 9230ec: jmp 0x923088
      case 0x9230ee:
        R.eax = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 9230ee: mov eax, dword ptr [0xae2c90]
        pc = 0x9230f3; continue;
      case 0x9230f3:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.edi + 0x1e) | 0) >>> 0), 16); // 9230f3: cmp ax, word ptr [edi + 0x1e]
        if (!R.cL) { pc = 0x9230fd; continue; } // 9230f7: jge 0x9230fd
        pc = 0x9230f9; continue;
      case 0x9230f9:
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 9230f9: mov al, 3
        pc = 0x92311b; continue; // 9230fb: jmp 0x92311b
      case 0x9230fd:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.edi + 0x31) | 0) >>> 0), 16); // 9230fd: cmp ax, word ptr [edi + 0x31]
        if (!R.cL) { pc = 0x923107; continue; } // 923101: jge 0x923107
        pc = 0x923103; continue;
      case 0x923103:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 923103: xor al, al
        pc = 0x92311b; continue; // 923105: jmp 0x92311b
      case 0x923107:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.edi + 0x44) | 0) >>> 0), 16); // 923107: cmp ax, word ptr [edi + 0x44]
        if (!R.cL) { pc = 0x923111; continue; } // 92310b: jge 0x923111
        pc = 0x92310d; continue;
      case 0x92310d:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 92310d: mov al, 1
        pc = 0x92311b; continue; // 92310f: jmp 0x92311b
      case 0x923111:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.edi + 0x57) | 0) >>> 0), 16); // 923111: cmp ax, word ptr [edi + 0x57]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 923115: setge al
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 923118: add eax, 2
        pc = 0x92311b; continue;
      case 0x92311b:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 92311b: test ebx, ebx
        if (!R.zf) { pc = 0x92312c; continue; } // 92311d: jne 0x92312c
        pc = 0x92311f; continue;
      case 0x92311f:
        R.push((R.edx >>> 0)); // 92311f: push edx
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 923120: mov byte ptr [esi], bl
        R.m.w8(((R.esi + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 923122: mov byte ptr [esi + 1], bl
        R.push(0x2); // 923125: push 2
        pc = 0x923239; continue; // 923127: jmp 0x923239
      case 0x92312c:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 92312c: movsx edx, al
        R.eax = (((R.edx + R.edx * 8) | 0)) | 0; // 92312f: lea eax, [edx + edx*8]
        R.ecx = (((R.edi + R.edx) | 0)) | 0; // 923132: lea ecx, [edi + edx]
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 923135: lea eax, [ecx + eax*2]
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 923138: mov ecx, dword ptr [ebx]
        R.ebx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 92313a: mov ebx, dword ptr [ebp + 4]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + R.ecx * 4 + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 92313d: mov cl, byte ptr [ebx + ecx*4 + 2]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 923141: mov bl, byte ptr [eax + 0x20]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 923144: cmp cl, bl
        if (!R.cL) { pc = 0x923165; continue; } // 923146: jge 0x923165
        pc = 0x923148; continue;
      case 0x923148:
        R.m.w8(((R.esi) | 0) >>> 0, 0x0); // 923148: mov byte ptr [esi], 0
        pc = 0x92314b; continue;
      case 0x92314b:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 92314b: mov ecx, dword ptr [esp + 0x10]
        R.ebx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 92314f: mov ebx, dword ptr [ebp + 4]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 923152: mov ecx, dword ptr [ecx]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + R.ecx * 4 + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 923154: mov cl, byte ptr [ebx + ecx*4 + 1]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x25) | 0) >>> 0)) & 0xff) << 0)) | 0; // 923158: mov bl, byte ptr [eax + 0x25]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 92315b: cmp cl, bl
        if (!R.cL) { pc = 0x923191; continue; } // 92315d: jge 0x923191
        pc = 0x92315f; continue;
      case 0x92315f:
        R.m.w8(((R.esi + 0x1) | 0) >>> 0, 0x0); // 92315f: mov byte ptr [esi + 1], 0
        pc = 0x9231a2; continue; // 923163: jmp 0x9231a2
      case 0x923165:
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.eax + 0x21) | 0) >>> 0), 8); // 923165: cmp cl, byte ptr [eax + 0x21]
        if (!R.cL) { pc = 0x92316f; continue; } // 923168: jge 0x92316f
        pc = 0x92316a; continue;
      case 0x92316a:
        R.m.w8(((R.esi) | 0) >>> 0, 0x1); // 92316a: mov byte ptr [esi], 1
        pc = 0x92314b; continue; // 92316d: jmp 0x92314b
      case 0x92316f:
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.eax + 0x22) | 0) >>> 0), 8); // 92316f: cmp cl, byte ptr [eax + 0x22]
        if (!R.cL) { pc = 0x923179; continue; } // 923172: jge 0x923179
        pc = 0x923174; continue;
      case 0x923174:
        R.m.w8(((R.esi) | 0) >>> 0, 0x2); // 923174: mov byte ptr [esi], 2
        pc = 0x92314b; continue; // 923177: jmp 0x92314b
      case 0x923179:
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.eax + 0x23) | 0) >>> 0), 8); // 923179: cmp cl, byte ptr [eax + 0x23]
        if (!R.cL) { pc = 0x923183; continue; } // 92317c: jge 0x923183
        pc = 0x92317e; continue;
      case 0x92317e:
        R.m.w8(((R.esi) | 0) >>> 0, 0x3); // 92317e: mov byte ptr [esi], 3
        pc = 0x92314b; continue; // 923181: jmp 0x92314b
      case 0x923183:
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.eax + 0x24) | 0) >>> 0), 8); // 923183: cmp cl, byte ptr [eax + 0x24]
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 923186: setge cl
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 923189: dec ecx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x4, 32)) | 0; // 92318a: and ecx, 4
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 92318d: mov byte ptr [esi], cl
        pc = 0x92314b; continue; // 92318f: jmp 0x92314b
      case 0x923191:
        R.ebx = (((R.edx + R.edx * 8 + 0x12) | 0)) | 0; // 923191: lea ebx, [edx + edx*8 + 0x12]
        R.edx = (((R.edi + R.edx + 0x2) | 0)) | 0; // 923195: lea edx, [edi + edx + 2]
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.edx + R.ebx * 2) | 0) >>> 0), 8); // 923199: cmp cl, byte ptr [edx + ebx*2]
        if (!R.cL) { pc = 0x9231bf; continue; } // 92319c: jge 0x9231bf
        pc = 0x92319e; continue;
      case 0x92319e:
        R.m.w8(((R.esi + 0x1) | 0) >>> 0, 0x1); // 92319e: mov byte ptr [esi + 1], 1
        pc = 0x9231a2; continue;
      case 0x9231a2:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 9231a2: mov ecx, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 9231a6: mov edx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 9231a8: mov ecx, dword ptr [ebp + 4]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx * 4 + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9231ab: mov cl, byte ptr [ecx + edx*4 + 2]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x2a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9231af: mov dl, byte ptr [eax + 0x2a]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 9231b2: cmp cl, dl
        if (!R.cL) { pc = 0x9231e0; continue; } // 9231b4: jge 0x9231e0
        pc = 0x9231b6; continue;
      case 0x9231b6:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 9231b6: mov edx, dword ptr [esp + 0x1c]
        R.push((R.edx >>> 0)); // 9231ba: push edx
        R.push(0x1); // 9231bb: push 1
        pc = 0x923239; continue; // 9231bd: jmp 0x923239
      case 0x9231bf:
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.eax + 0x27) | 0) >>> 0), 8); // 9231bf: cmp cl, byte ptr [eax + 0x27]
        if (!R.cL) { pc = 0x9231ca; continue; } // 9231c2: jge 0x9231ca
        pc = 0x9231c4; continue;
      case 0x9231c4:
        R.m.w8(((R.esi + 0x1) | 0) >>> 0, 0x2); // 9231c4: mov byte ptr [esi + 1], 2
        pc = 0x9231a2; continue; // 9231c8: jmp 0x9231a2
      case 0x9231ca:
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.eax + 0x28) | 0) >>> 0), 8); // 9231ca: cmp cl, byte ptr [eax + 0x28]
        if (!R.cL) { pc = 0x9231d5; continue; } // 9231cd: jge 0x9231d5
        pc = 0x9231cf; continue;
      case 0x9231cf:
        R.m.w8(((R.esi + 0x1) | 0) >>> 0, 0x3); // 9231cf: mov byte ptr [esi + 1], 3
        pc = 0x9231a2; continue; // 9231d3: jmp 0x9231a2
      case 0x9231d5:
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.eax + 0x29) | 0) >>> 0), 8); // 9231d5: cmp cl, byte ptr [eax + 0x29]
        if (!R.cL) { pc = 0x92315f; continue; } // 9231d8: jge 0x92315f
        pc = 0x9231da; continue;
      case 0x9231da:
        R.m.w8(((R.esi + 0x1) | 0) >>> 0, 0x5); // 9231da: mov byte ptr [esi + 1], 5
        pc = 0x9231a2; continue; // 9231de: jmp 0x9231a2
      case 0x9231e0:
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.eax + 0x2b) | 0) >>> 0), 8); // 9231e0: cmp cl, byte ptr [eax + 0x2b]
        if (!R.cL) { pc = 0x9231ee; continue; } // 9231e3: jge 0x9231ee
        pc = 0x9231e5; continue;
      case 0x9231e5:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 9231e5: mov eax, dword ptr [esp + 0x1c]
        R.push((R.eax >>> 0)); // 9231e9: push eax
        R.push(0x0); // 9231ea: push 0
        pc = 0x923239; continue; // 9231ec: jmp 0x923239
      case 0x9231ee:
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.eax + 0x2c) | 0) >>> 0), 8); // 9231ee: cmp cl, byte ptr [eax + 0x2c]
        if (!R.cL) { pc = 0x9231fc; continue; } // 9231f1: jge 0x9231fc
        pc = 0x9231f3; continue;
      case 0x9231f3:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 9231f3: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 9231f7: push ecx
        R.push(0x2); // 9231f8: push 2
        pc = 0x923239; continue; // 9231fa: jmp 0x923239
      case 0x9231fc:
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.eax + 0x2d) | 0) >>> 0), 8); // 9231fc: cmp cl, byte ptr [eax + 0x2d]
        if (!R.cL) { pc = 0x923208; continue; } // 9231ff: jge 0x923208
        pc = 0x923201; continue;
      case 0x923201:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 923201: mov edx, dword ptr [esp + 0x1c]
        R.push((R.edx >>> 0)); // 923205: push edx
        pc = 0x923237; continue; // 923206: jmp 0x923237
      case 0x923208:
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.eax + 0x2e) | 0) >>> 0), 8); // 923208: cmp cl, byte ptr [eax + 0x2e]
        if (!R.cL) { pc = 0x923216; continue; } // 92320b: jge 0x923216
        pc = 0x92320d; continue;
      case 0x92320d:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 92320d: mov eax, dword ptr [esp + 0x1c]
        R.push((R.eax >>> 0)); // 923211: push eax
        R.push(0x4); // 923212: push 4
        pc = 0x923239; continue; // 923214: jmp 0x923239
      case 0x923216:
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.eax + 0x2f) | 0) >>> 0), 8); // 923216: cmp cl, byte ptr [eax + 0x2f]
        if (!R.cL) { pc = 0x923224; continue; } // 923219: jge 0x923224
        pc = 0x92321b; continue;
      case 0x92321b:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 92321b: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 92321f: push ecx
        R.push(0x5); // 923220: push 5
        pc = 0x923239; continue; // 923222: jmp 0x923239
      case 0x923224:
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.eax + 0x30) | 0) >>> 0), 8); // 923224: cmp cl, byte ptr [eax + 0x30]
        if (!R.cL) { pc = 0x923232; continue; } // 923227: jge 0x923232
        pc = 0x923229; continue;
      case 0x923229:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 923229: mov edx, dword ptr [esp + 0x1c]
        R.push((R.edx >>> 0)); // 92322d: push edx
        R.push(0x6); // 92322e: push 6
        pc = 0x923239; continue; // 923230: jmp 0x923239
      case 0x923232:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 923232: mov eax, dword ptr [esp + 0x1c]
        R.push((R.eax >>> 0)); // 923236: push eax
        pc = 0x923237; continue;
      case 0x923237:
        R.push(0x3); // 923237: push 3
        pc = 0x923239; continue;
      case 0x923239:
        R.ecx = ((R.ebp >>> 0)) | 0; // 923239: mov ecx, ebp
        R.call(0x9232c0, { n: 2, thisEcx: false, calleeClean: true }); // 92323b: call 0x9232c0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 923240: test al, al
        R.m.w8(((R.esi + 0x2) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 923242: mov byte ptr [esi + 2], al
        R.edi = (R.pop()) | 0; // 923245: pop edi
        if (!R.cL) { pc = 0x9232af; continue; } // 923246: jge 0x9232af
        pc = 0x923248; continue;
      case 0x923248:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 923248: mov al, byte ptr [esi + 1]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 92324b: cmp al, 1
        if (!R.zf) { pc = 0x92325a; continue; } // 92324d: jne 0x92325a
        pc = 0x92324f; continue;
      case 0x92324f:
        R.m.w8(((R.esi + 0x1) | 0) >>> 0, 0x6); // 92324f: mov byte ptr [esi + 1], 6
        R.esi = (R.pop()) | 0; // 923253: pop esi
        R.ebp = (R.pop()) | 0; // 923254: pop ebp
        R.ebx = (R.pop()) | 0; // 923255: pop ebx
        R.ecx = (R.pop()) | 0; // 923256: pop ecx
        return R.ret(2); // 923257: ret 8
      case 0x92325a:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 92325a: cmp al, 2
        if (!R.zf) { pc = 0x923275; continue; } // 92325c: jne 0x923275
        pc = 0x92325e; continue;
      case 0x92325e:
        R.eax = (((R.m.u8(((R.esi + 0x3) | 0) >>> 0)) << 24 >> 24)) | 0; // 92325e: movsx eax, byte ptr [esi + 3]
        R.eax = (R.sub((R.eax >>> 0), 0x0, 32)) | 0; // 923262: sub eax, 0
        if (R.zf) { pc = 0x92324f; continue; } // 923265: je 0x92324f
        pc = 0x923267; continue;
      case 0x923267:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 923267: dec eax
        if (!R.zf) { pc = 0x9232ab; continue; } // 923268: jne 0x9232ab
        pc = 0x92326a; continue;
      case 0x92326a:
        R.m.w8(((R.esi + 0x1) | 0) >>> 0, 0x7); // 92326a: mov byte ptr [esi + 1], 7
        R.esi = (R.pop()) | 0; // 92326e: pop esi
        R.ebp = (R.pop()) | 0; // 92326f: pop ebp
        R.ebx = (R.pop()) | 0; // 923270: pop ebx
        R.ecx = (R.pop()) | 0; // 923271: pop ecx
        return R.ret(2); // 923272: ret 8
      case 0x923275:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 923275: cmp al, 3
        if (!R.zf) { pc = 0x923290; continue; } // 923277: jne 0x923290
        pc = 0x923279; continue;
      case 0x923279:
        R.eax = (((R.m.u8(((R.esi + 0x3) | 0) >>> 0)) << 24 >> 24)) | 0; // 923279: movsx eax, byte ptr [esi + 3]
        R.eax = (R.sub((R.eax >>> 0), 0x0, 32)) | 0; // 92327d: sub eax, 0
        if (R.zf) { pc = 0x92324f; continue; } // 923280: je 0x92324f
        pc = 0x923282; continue;
      case 0x923282:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 923282: dec eax
        if (!R.zf) { pc = 0x9232ab; continue; } // 923283: jne 0x9232ab
        pc = 0x923285; continue;
      case 0x923285:
        R.m.w8(((R.esi + 0x1) | 0) >>> 0, 0x7); // 923285: mov byte ptr [esi + 1], 7
        R.esi = (R.pop()) | 0; // 923289: pop esi
        R.ebp = (R.pop()) | 0; // 92328a: pop ebp
        R.ebx = (R.pop()) | 0; // 92328b: pop ebx
        R.ecx = (R.pop()) | 0; // 92328c: pop ecx
        return R.ret(2); // 92328d: ret 8
      case 0x923290:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 923290: cmp al, 5
        if (!R.zf) { pc = 0x9232af; continue; } // 923292: jne 0x9232af
        pc = 0x923294; continue;
      case 0x923294:
        R.eax = (((R.m.u8(((R.esi + 0x3) | 0) >>> 0)) << 24 >> 24)) | 0; // 923294: movsx eax, byte ptr [esi + 3]
        R.eax = (R.sub((R.eax >>> 0), 0x0, 32)) | 0; // 923298: sub eax, 0
        if (R.zf) { pc = 0x9232ab; continue; } // 92329b: je 0x9232ab
        pc = 0x92329d; continue;
      case 0x92329d:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 92329d: dec eax
        if (R.zf) { pc = 0x923285; continue; } // 92329e: je 0x923285
        pc = 0x9232a0; continue;
      case 0x9232a0:
        R.m.w8(((R.esi + 0x1) | 0) >>> 0, 0x9); // 9232a0: mov byte ptr [esi + 1], 9
        R.esi = (R.pop()) | 0; // 9232a4: pop esi
        R.ebp = (R.pop()) | 0; // 9232a5: pop ebp
        R.ebx = (R.pop()) | 0; // 9232a6: pop ebx
        R.ecx = (R.pop()) | 0; // 9232a7: pop ecx
        return R.ret(2); // 9232a8: ret 8
      case 0x9232ab:
        R.m.w8(((R.esi + 0x1) | 0) >>> 0, 0x8); // 9232ab: mov byte ptr [esi + 1], 8
        pc = 0x9232af; continue;
      case 0x9232af:
        R.esi = (R.pop()) | 0; // 9232af: pop esi
        R.ebp = (R.pop()) | 0; // 9232b0: pop ebp
        R.ebx = (R.pop()) | 0; // 9232b1: pop ebx
        R.ecx = (R.pop()) | 0; // 9232b2: pop ecx
        return R.ret(2); // 9232b3: ret 8
      default: throw new Error(`f_923010: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
