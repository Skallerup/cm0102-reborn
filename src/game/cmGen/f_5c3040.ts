// 0x5c3040 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54cab0=2tc, 5c3be0=3tc, 5c4040=3tc, 5c4680=1tc, 5c4cb0=5tc, 5c5040=5tc, 600a50=5, 68d020=0t, 68d0d0=2tc, 944cf1=1, 946464=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5c3040(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5c3040;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5c3040:
        R.push(0xffffffff); // 5c3040: push -1
        R.push(0x959f24); // 5c3042: push 0x959f24
        R.eax = (0) | 0; // 5c3047: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5c304d: push eax
        /* fs */ // 5c304e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xb0, 32)) | 0; // 5c3055: sub esp, 0xb0
        R.push((R.ebx >>> 0)); // 5c305b: push ebx
        R.push((R.ebp >>> 0)); // 5c305c: push ebp
        R.push((R.esi >>> 0)); // 5c305d: push esi
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c305e: mov si, word ptr [0xae2c92]
        R.sub(((R.esi >>> 0) & 0xffff), 0x7d1, 16); // 5c3065: cmp si, 0x7d1
        R.push((R.edi >>> 0)); // 5c306a: push edi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 5c306b: mov dword ptr [esp + 0x1c], ecx
        if (R.zf) { pc = 0x5c37d2; continue; } // 5c306f: je 0x5c37d2
        pc = 0x5c3075; continue;
      case 0x5c3075:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5c3075: xor al, al
        R.m.w8(((R.esp + 0x1a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5c3077: mov byte ptr [esp + 0x1a], al
        pc = 0x5c307b; continue;
      case 0x5c307b:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5c307b: movsx eax, al
        R.edi = (((R.eax + R.eax * 8) | 0)) | 0; // 5c307e: lea edi, [eax + eax*8]
        R.edi = (R.shl((R.edi >>> 0), 0x3, 32)) | 0; // 5c3081: shl edi, 3
        R.eax = (R.m.u32(((R.edi + 0xb63d60) | 0) >>> 0)) | 0; // 5c3084: mov eax, dword ptr [edi + 0xb63d60]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c308a: test eax, eax
        if (R.zf) { pc = 0x5c37b9; continue; } // 5c308c: je 0x5c37b9
        pc = 0x5c3092; continue;
      case 0x5c3092:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c3092: mov cl, byte ptr [eax + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5c3098: test cl, cl
        if (R.zf) { pc = 0x5c37b9; continue; } // 5c309a: je 0x5c37b9
        pc = 0x5c30a0; continue;
      case 0x5c30a0:
        R.eax = (R.m.u32(((R.edi + 0xb63d8a) | 0) >>> 0)) | 0; // 5c30a0: mov eax, dword ptr [edi + 0xb63d8a]
        R.ecx = (R.m.u32(((R.edi + 0xb63d8e) | 0) >>> 0)) | 0; // 5c30a6: mov ecx, dword ptr [edi + 0xb63d8e]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 5c30ac: mov dword ptr [esp + 0x48], eax
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.ecx >>> 0)); // 5c30b0: mov dword ptr [esp + 0x4c], ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x4a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c30b4: mov cx, word ptr [esp + 0x4a]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.esi >>> 0) & 0xffff), 16); // 5c30b9: cmp cx, si
        if (R.cf) { pc = 0x5c37b9; continue; } // 5c30bc: jb 0x5c37b9
        pc = 0x5c30c2; continue;
      case 0x5c30c2:
        if (!R.cBE) { pc = 0x5c30da; continue; } // 5c30c2: ja 0x5c30da
        pc = 0x5c30c4; continue;
      case 0x5c30c4:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5c30c4: xor edx, edx
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((0xae2c90) | 0) >>> 0), 16); // 5c30c6: cmp ax, word ptr [0xae2c90]
        R.edx = ((R.edx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 5c30cd: setl dl
        R.eax = ((R.edx >>> 0)) | 0; // 5c30d0: mov eax, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c30d2: test eax, eax
        if (!R.zf) { pc = 0x5c37b9; continue; } // 5c30d4: jne 0x5c37b9
        pc = 0x5c30da; continue;
      case 0x5c30da:
        R.eax = (((R.esp + 0x58) | 0)) | 0; // 5c30da: lea eax, [esp + 0x58]
        R.push(0x34); // 5c30de: push 0x34
        R.push((R.eax >>> 0)); // 5c30e0: push eax
        R.ecx = (((R.edi + 0xb63d99) | 0)) | 0; // 5c30e1: lea ecx, [edi + 0xb63d99]
        R.call(0x54cab0, { n: 2, thisEcx: true, calleeClean: true }); // 5c30e7: call 0x54cab0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5c30ec: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5c30ee: mov edx, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.ecx >>> 0)); // 5c30f1: mov dword ptr [esp + 0x50], ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x52) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c30f5: mov ax, word ptr [esp + 0x52]
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.edx >>> 0)); // 5c30fa: mov dword ptr [esp + 0x54], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c30fe: mov dx, word ptr [0xae2c92]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 5c3105: cmp ax, dx
        if (!R.cBE) { pc = 0x5c37b9; continue; } // 5c3108: ja 0x5c37b9
        pc = 0x5c310e; continue;
      case 0x5c310e:
        if (R.cf) { pc = 0x5c3124; continue; } // 5c310e: jb 0x5c3124
        pc = 0x5c3110; continue;
      case 0x5c3110:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c3110: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((0xae2c90) | 0) >>> 0), 16); // 5c3112: cmp cx, word ptr [0xae2c90]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 5c3119: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c311c: test eax, eax
        if (!R.zf) { pc = 0x5c37b9; continue; } // 5c311e: jne 0x5c37b9
        pc = 0x5c3124; continue;
      case 0x5c3124:
        R.eax = (R.m.u32(((R.edi + 0xb63d60) | 0) >>> 0)) | 0; // 5c3124: mov eax, dword ptr [edi + 0xb63d60]
        R.m.w32(((R.esp + 0x80) | 0) >>> 0, 0x0); // 5c312a: mov dword ptr [esp + 0x80], 0
        R.m.w8(((R.esp + 0x84) | 0) >>> 0, 0x0); // 5c3135: mov byte ptr [esp + 0x84], 0
        R.m.w8(((R.esp + 0x85) | 0) >>> 0, 0xff); // 5c313d: mov byte ptr [esp + 0x85], 0xff
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5c3145: mov ecx, dword ptr [eax]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5c3147: xor edx, edx
        R.m.w32(((R.esp + 0x8a) | 0) >>> 0, (R.edx >>> 0)); // 5c3149: mov dword ptr [esp + 0x8a], edx
        R.m.w32(((R.esp + 0x86) | 0) >>> 0, (R.ecx >>> 0)); // 5c3150: mov dword ptr [esp + 0x86], ecx
        R.ecx = (R.m.u32(((R.esp + 0xd8) | 0) >>> 0)) | 0; // 5c3157: mov ecx, dword ptr [esp + 0xd8]
        R.m.w32(((R.esp + 0x8e) | 0) >>> 0, (R.edx >>> 0)); // 5c315e: mov dword ptr [esp + 0x8e], edx
        R.eax = (((R.esp + 0x80) | 0)) | 0; // 5c3165: lea eax, [esp + 0x80]
        R.m.w32(((R.esp + 0x92) | 0) >>> 0, (R.edx >>> 0)); // 5c316c: mov dword ptr [esp + 0x92], edx
        R.edx = (R.m.u32(((R.esp + 0xd4) | 0) >>> 0)) | 0; // 5c3173: mov edx, dword ptr [esp + 0xd4]
        R.push(0x5c5290); // 5c317a: push 0x5c5290
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 5c317f: mov dword ptr [esp + 0x3c], eax
        R.push(0x4); // 5c3183: push 4
        R.push((R.ecx >>> 0)); // 5c3185: push ecx
        R.eax = (((R.esp + 0x44) | 0)) | 0; // 5c3186: lea eax, [esp + 0x44]
        R.push((R.edx >>> 0)); // 5c318a: push edx
        R.push((R.eax >>> 0)); // 5c318b: push eax
        R.call(0x946464, { n: 5, thisEcx: false, calleeClean: false }); // 5c318c: call 0x946464
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5c3191: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c3194: test eax, eax
        if (R.zf) { pc = 0x5c37b9; continue; } // 5c3196: je 0x5c37b9
        pc = 0x5c319c; continue;
      case 0x5c319c:
        R.edx = (R.m.u32(((R.esp + 0xd4) | 0) >>> 0)) | 0; // 5c319c: mov edx, dword ptr [esp + 0xd4]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5c31a3: cmp eax, edx
        if (R.cBE) { pc = 0x5c31c3; continue; } // 5c31a5: jbe 0x5c31c3
        pc = 0x5c31a7; continue;
      case 0x5c31a7:
        R.ecx = (R.m.u32(((R.edi + 0xb63d60) | 0) >>> 0)) | 0; // 5c31a7: mov ecx, dword ptr [edi + 0xb63d60]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5c31ad: mov ecx, dword ptr [ecx]
        pc = 0x5c31af; continue;
      case 0x5c31af:
        R.esi = (R.m.u32(((R.eax + -0x4) | 0) >>> 0)) | 0; // 5c31af: mov esi, dword ptr [eax - 4]
        R.eax = (R.sub((R.eax >>> 0), 0x4, 32)) | 0; // 5c31b2: sub eax, 4
        R.sub(R.m.u32(((R.esi + 0x6) | 0) >>> 0), (R.ecx >>> 0), 32); // 5c31b5: cmp dword ptr [esi + 6], ecx
        if (!R.zf) { pc = 0x5c31c0; continue; } // 5c31b8: jne 0x5c31c0
        pc = 0x5c31ba; continue;
      case 0x5c31ba:
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5c31ba: cmp eax, edx
        if (!R.cBE) { pc = 0x5c31af; continue; } // 5c31bc: ja 0x5c31af
        pc = 0x5c31be; continue;
      case 0x5c31be:
        pc = 0x5c31c3; continue; // 5c31be: jmp 0x5c31c3
      case 0x5c31c0:
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 5c31c0: add eax, 4
        pc = 0x5c31c3; continue;
      case 0x5c31c3:
        R.ecx = (R.m.u32(((R.edi + 0xb63d60) | 0) >>> 0)) | 0; // 5c31c3: mov ecx, dword ptr [edi + 0xb63d60]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 5c31c9: xor ebp, ebp
        R.esi = ((R.eax >>> 0)) | 0; // 5c31cb: mov esi, eax
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, 0xff); // 5c31cd: mov byte ptr [esp + 0x1b], 0xff
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c31d2: mov cl, byte ptr [ecx + 0x8e]
        R.m.w8(((R.esp + 0x23) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5c31d8: mov byte ptr [esp + 0x23], cl
        R.ecx = (R.m.u32(((R.esp + 0xd8) | 0) >>> 0)) | 0; // 5c31dc: mov ecx, dword ptr [esp + 0xd8]
        R.ecx = (((R.edx + R.ecx * 4 + -0x4) | 0)) | 0; // 5c31e3: lea ecx, [edx + ecx*4 - 4]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5c31e7: cmp eax, ecx
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.ecx >>> 0)); // 5c31e9: mov dword ptr [esp + 0x40], ecx
        if (!R.cf) { pc = 0x5c37b9; continue; } // 5c31ed: jae 0x5c37b9
        pc = 0x5c31f3; continue;
      case 0x5c31f3:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5c31f3: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5c31f5: mov eax, dword ptr [edx]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5c31f7: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c31fd: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5c31ff: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5c3202: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c3205: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 5c3207: lea eax, [edx + ecx*4]
        R.edx = (R.m.u32(((R.edi + 0xb63d60) | 0) >>> 0)) | 0; // 5c320a: mov edx, dword ptr [edi + 0xb63d60]
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 5c3210: mov ecx, dword ptr [eax + 0x53]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5c3213: cmp ecx, edx
        if (!R.zf) { pc = 0x5c32ae; continue; } // 5c3215: jne 0x5c32ae
        pc = 0x5c321b; continue;
      case 0x5c321b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x23) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c321b: mov dl, byte ptr [esp + 0x23]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c321f: mov cl, byte ptr [esp + 0x13]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 5c3223: cmp cl, dl
        if (!R.cL) { pc = 0x5c32ae; continue; } // 5c3225: jge 0x5c32ae
        pc = 0x5c322b; continue;
      case 0x5c322b:
        R.push(0x0); // 5c322b: push 0
        R.push(0x0); // 5c322d: push 0
        R.push(0x1); // 5c322f: push 1
        R.push(0x1); // 5c3231: push 1
        R.push((R.eax >>> 0)); // 5c3233: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 5c3234: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5c3239: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c323c: test eax, eax
        if (!R.zf) { pc = 0x5c329f; continue; } // 5c323e: jne 0x5c329f
        pc = 0x5c3240; continue;
      case 0x5c3240:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5c3240: mov ecx, dword ptr [esi]
        R.eax = (R.m.u32(((R.ecx + 0x12) | 0) >>> 0)) | 0; // 5c3242: mov eax, dword ptr [ecx + 0x12]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c3245: test eax, eax
        if (!R.zf) { pc = 0x5c329f; continue; } // 5c3247: jne 0x5c329f
        pc = 0x5c3249; continue;
      case 0x5c3249:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5c3249: mov edx, dword ptr [esp + 0x1c]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c324d: xor eax, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0x34e8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c324f: mov ax, word ptr [edx + 0x34e8]
        R.edx = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 5c3256: movsx edx, word ptr [0xae2c90]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5c325d: cmp edx, eax
        if (!R.zf) { pc = 0x5c3284; continue; } // 5c325f: jne 0x5c3284
        pc = 0x5c3261; continue;
      case 0x5c3261:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5c3261: mov eax, dword ptr [ecx]
        R.ebx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5c3263: mov ebx, dword ptr [0xae23b4]
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c3269: add ebx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 5c326b: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 5c326e: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c3271: add edx, eax
        R.eax = (R.m.u32(((R.ebx + R.edx * 4 + 0x1db) | 0) >>> 0)) | 0; // 5c3273: mov eax, dword ptr [ebx + edx*4 + 0x1db]
        R.edx = (R.m.u32(((0x9cf6f8) | 0) >>> 0)) | 0; // 5c327a: mov edx, dword ptr [0x9cf6f8]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5c3280: cmp eax, edx
        if (R.zf) { pc = 0x5c329f; continue; } // 5c3282: je 0x5c329f
        pc = 0x5c3284; continue;
      case 0x5c3284:
        R.ecx = (((R.m.u8(((R.ecx + 0x5) | 0) >>> 0)) << 24 >> 24)) | 0; // 5c3284: movsx ecx, byte ptr [ecx + 5]
        R.push((R.ecx >>> 0)); // 5c3288: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5c3289: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c328e: mov cl, byte ptr [esp + 0x1f]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c3292: add esp, 4
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 5c3295: cmp al, cl
        if (R.cLE) { pc = 0x5c329f; continue; } // 5c3297: jle 0x5c329f
        pc = 0x5c3299; continue;
      case 0x5c3299:
        R.ebp = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5c3299: mov ebp, dword ptr [esi]
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5c329b: mov byte ptr [esp + 0x1b], al
        pc = 0x5c329f; continue;
      case 0x5c329f:
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5c329f: mov eax, dword ptr [esp + 0x40]
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 5c32a3: add esi, 4
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 5c32a6: cmp esi, eax
        if (R.cf) { pc = 0x5c31f3; continue; } // 5c32a8: jb 0x5c31f3
        pc = 0x5c32ae; continue;
      case 0x5c32ae:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5c32ae: test ebp, ebp
        if (R.zf) { pc = 0x5c37b9; continue; } // 5c32b0: je 0x5c37b9
        pc = 0x5c32b6; continue;
      case 0x5c32b6:
        R.push(0xa); // 5c32b6: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5c32b8: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c32bd: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c32c0: test eax, eax
        if (R.zf) { pc = 0x5c37b9; continue; } // 5c32c2: je 0x5c37b9
        pc = 0x5c32c8; continue;
      case 0x5c32c8:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5c32c8: mov edi, dword ptr [esp + 0x1c]
        R.esi = (R.m.u32(((R.esp + 0xd0) | 0) >>> 0)) | 0; // 5c32cc: mov esi, dword ptr [esp + 0xd0]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c32d3: xor eax, eax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebp >>> 0)); // 5c32d5: mov dword ptr [esp + 0x24], ebp
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 5c32d9: mov dword ptr [esp + 0x28], eax
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 5c32dd: mov dword ptr [esp + 0x2c], eax
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 5c32e1: mov dword ptr [esp + 0x30], eax
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5c32e5: xor bl, bl
        pc = 0x5c32e7; continue;
      case 0x5c32e7:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c32e7: test eax, eax
        if (R.zf) { pc = 0x5c32f2; continue; } // 5c32e9: je 0x5c32f2
        pc = 0x5c32eb; continue;
      case 0x5c32eb:
        R.ecx = (R.m.u32(((R.eax + 0x12) | 0) >>> 0)) | 0; // 5c32eb: mov ecx, dword ptr [eax + 0x12]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5c32ee: test ecx, ecx
        if (R.zf) { pc = 0x5c3319; continue; } // 5c32f0: je 0x5c3319
        pc = 0x5c32f2; continue;
      case 0x5c32f2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c32f2: mov al, byte ptr [ebp + 5]
        R.ecx = (R.m.u32(((R.esp + 0xd8) | 0) >>> 0)) | 0; // 5c32f5: mov ecx, dword ptr [esp + 0xd8]
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 5c32fc: lea edx, [esp + 0x24]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5c3300: inc al
        R.push((R.edx >>> 0)); // 5c3302: push edx
        R.push((R.eax >>> 0)); // 5c3303: push eax
        R.push((R.ecx >>> 0)); // 5c3304: push ecx
        R.push((R.esi >>> 0)); // 5c3305: push esi
        R.push((R.ebp >>> 0)); // 5c3306: push ebp
        R.ecx = ((R.edi >>> 0)) | 0; // 5c3307: mov ecx, edi
        R.call(0x5c4cb0, { n: 5, thisEcx: true, calleeClean: true }); // 5c3309: call 0x5c4cb0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5c330e: inc bl
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 5c3310: mov dword ptr [esp + 0x28], eax
        R.sub(((R.ebx >>> 0) & 0xff), 0x32, 8); // 5c3314: cmp bl, 0x32
        if (R.cL) { pc = 0x5c32e7; continue; } // 5c3317: jl 0x5c32e7
        pc = 0x5c3319; continue;
      case 0x5c3319:
        R.esi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5c3319: mov esi, dword ptr [esp + 0x24]
        R.edi = ((R.eax >>> 0)) | 0; // 5c331d: mov edi, eax
        R.ebx = ((R.esi >>> 0)) | 0; // 5c331f: mov ebx, esi
        R.esi = (R.add((R.esi >>> 0), 0xa, 32)) | 0; // 5c3321: add esi, 0xa
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), 0x0, 32); // 5c3324: cmp dword ptr [esi], 0
        if (!R.zf) { pc = 0x5c335e; continue; } // 5c3327: jne 0x5c335e
        pc = 0x5c3329; continue;
      case 0x5c3329:
        R.push(0xe); // 5c3329: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5c332b: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c3330: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5c3333: mov dword ptr [esp + 0x14], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c3337: test eax, eax
        R.m.w32(((R.esp + 0xc8) | 0) >>> 0, 0x0); // 5c3339: mov dword ptr [esp + 0xc8], 0
        if (R.zf) { pc = 0x5c334f; continue; } // 5c3344: je 0x5c334f
        pc = 0x5c3346; continue;
      case 0x5c3346:
        R.ecx = ((R.eax >>> 0)) | 0; // 5c3346: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5c3348: call 0x68d020
        pc = 0x5c3351; continue; // 5c334d: jmp 0x5c3351
      case 0x5c334f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c334f: xor eax, eax
        pc = 0x5c3351; continue;
      case 0x5c3351:
        R.m.w32(((R.esp + 0xc8) | 0) >>> 0, 0xffffffff); // 5c3351: mov dword ptr [esp + 0xc8], 0xffffffff
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 5c335c: mov dword ptr [esi], eax
        pc = 0x5c335e; continue;
      case 0x5c335e:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5c335e: mov ecx, dword ptr [esi]
        R.push(0x4); // 5c3360: push 4
        R.push((R.edi >>> 0)); // 5c3362: push edi
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5c3363: call 0x68d0d0
        R.eax = (R.m.u32(((R.edi + 0xa) | 0) >>> 0)) | 0; // 5c3368: mov eax, dword ptr [edi + 0xa]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c336b: test eax, eax
        if (!R.zf) { pc = 0x5c33a5; continue; } // 5c336d: jne 0x5c33a5
        pc = 0x5c336f; continue;
      case 0x5c336f:
        R.push(0xe); // 5c336f: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5c3371: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c3376: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5c3379: mov dword ptr [esp + 0x14], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c337d: test eax, eax
        R.m.w32(((R.esp + 0xc8) | 0) >>> 0, 0x1); // 5c337f: mov dword ptr [esp + 0xc8], 1
        if (R.zf) { pc = 0x5c3395; continue; } // 5c338a: je 0x5c3395
        pc = 0x5c338c; continue;
      case 0x5c338c:
        R.ecx = ((R.eax >>> 0)) | 0; // 5c338c: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5c338e: call 0x68d020
        pc = 0x5c3397; continue; // 5c3393: jmp 0x5c3397
      case 0x5c3395:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c3395: xor eax, eax
        pc = 0x5c3397; continue;
      case 0x5c3397:
        R.m.w32(((R.esp + 0xc8) | 0) >>> 0, 0xffffffff); // 5c3397: mov dword ptr [esp + 0xc8], 0xffffffff
        R.m.w32(((R.edi + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 5c33a2: mov dword ptr [edi + 0xa], eax
        pc = 0x5c33a5; continue;
      case 0x5c33a5:
        R.ecx = (R.m.u32(((R.edi + 0xa) | 0) >>> 0)) | 0; // 5c33a5: mov ecx, dword ptr [edi + 0xa]
        R.push(0x4); // 5c33a8: push 4
        R.push((R.ebx >>> 0)); // 5c33aa: push ebx
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5c33ab: call 0x68d0d0
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5c33b0: mov eax, dword ptr [esp + 0x2c]
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5c33b4: mov edi, dword ptr [esp + 0x1c]
        R.esi = (R.m.u32(((R.esp + 0xd0) | 0) >>> 0)) | 0; // 5c33b8: mov esi, dword ptr [esp + 0xd0]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5c33bf: xor bl, bl
        pc = 0x5c33c1; continue;
      case 0x5c33c1:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c33c1: test eax, eax
        if (R.zf) { pc = 0x5c33cc; continue; } // 5c33c3: je 0x5c33cc
        pc = 0x5c33c5; continue;
      case 0x5c33c5:
        R.ecx = (R.m.u32(((R.eax + 0x12) | 0) >>> 0)) | 0; // 5c33c5: mov ecx, dword ptr [eax + 0x12]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5c33c8: test ecx, ecx
        if (R.zf) { pc = 0x5c33f3; continue; } // 5c33ca: je 0x5c33f3
        pc = 0x5c33cc; continue;
      case 0x5c33cc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c33cc: mov al, byte ptr [ebp + 5]
        R.ecx = (R.m.u32(((R.esp + 0xd8) | 0) >>> 0)) | 0; // 5c33cf: mov ecx, dword ptr [esp + 0xd8]
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 5c33d6: lea edx, [esp + 0x24]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5c33da: inc al
        R.push((R.edx >>> 0)); // 5c33dc: push edx
        R.push((R.eax >>> 0)); // 5c33dd: push eax
        R.push((R.ecx >>> 0)); // 5c33de: push ecx
        R.push((R.esi >>> 0)); // 5c33df: push esi
        R.push((R.ebp >>> 0)); // 5c33e0: push ebp
        R.ecx = ((R.edi >>> 0)) | 0; // 5c33e1: mov ecx, edi
        R.call(0x5c4cb0, { n: 5, thisEcx: true, calleeClean: true }); // 5c33e3: call 0x5c4cb0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5c33e8: inc bl
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 5c33ea: mov dword ptr [esp + 0x2c], eax
        R.sub(((R.ebx >>> 0) & 0xff), 0x32, 8); // 5c33ee: cmp bl, 0x32
        if (R.cL) { pc = 0x5c33c1; continue; } // 5c33f1: jl 0x5c33c1
        pc = 0x5c33f3; continue;
      case 0x5c33f3:
        R.esi = ((R.eax >>> 0)) | 0; // 5c33f3: mov esi, eax
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5c33f5: mov eax, dword ptr [esp + 0x24]
        R.ebx = ((R.eax >>> 0)) | 0; // 5c33f9: mov ebx, eax
        R.edi = (((R.eax + 0xa) | 0)) | 0; // 5c33fb: lea edi, [eax + 0xa]
        R.eax = (R.m.u32(((R.eax + 0xa) | 0) >>> 0)) | 0; // 5c33fe: mov eax, dword ptr [eax + 0xa]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c3401: test eax, eax
        if (!R.zf) { pc = 0x5c343a; continue; } // 5c3403: jne 0x5c343a
        pc = 0x5c3405; continue;
      case 0x5c3405:
        R.push(0xe); // 5c3405: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5c3407: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c340c: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5c340f: mov dword ptr [esp + 0x14], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c3413: test eax, eax
        R.m.w32(((R.esp + 0xc8) | 0) >>> 0, 0x2); // 5c3415: mov dword ptr [esp + 0xc8], 2
        if (R.zf) { pc = 0x5c342b; continue; } // 5c3420: je 0x5c342b
        pc = 0x5c3422; continue;
      case 0x5c3422:
        R.ecx = ((R.eax >>> 0)) | 0; // 5c3422: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5c3424: call 0x68d020
        pc = 0x5c342d; continue; // 5c3429: jmp 0x5c342d
      case 0x5c342b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c342b: xor eax, eax
        pc = 0x5c342d; continue;
      case 0x5c342d:
        R.m.w32(((R.esp + 0xc8) | 0) >>> 0, 0xffffffff); // 5c342d: mov dword ptr [esp + 0xc8], 0xffffffff
        R.m.w32(((R.edi) | 0) >>> 0, (R.eax >>> 0)); // 5c3438: mov dword ptr [edi], eax
        pc = 0x5c343a; continue;
      case 0x5c343a:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5c343a: mov ecx, dword ptr [edi]
        R.push(0x4); // 5c343c: push 4
        R.push((R.esi >>> 0)); // 5c343e: push esi
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5c343f: call 0x68d0d0
        R.eax = (R.m.u32(((R.esi + 0xa) | 0) >>> 0)) | 0; // 5c3444: mov eax, dword ptr [esi + 0xa]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c3447: test eax, eax
        if (!R.zf) { pc = 0x5c3481; continue; } // 5c3449: jne 0x5c3481
        pc = 0x5c344b; continue;
      case 0x5c344b:
        R.push(0xe); // 5c344b: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5c344d: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c3452: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5c3455: mov dword ptr [esp + 0x14], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c3459: test eax, eax
        R.m.w32(((R.esp + 0xc8) | 0) >>> 0, 0x3); // 5c345b: mov dword ptr [esp + 0xc8], 3
        if (R.zf) { pc = 0x5c3471; continue; } // 5c3466: je 0x5c3471
        pc = 0x5c3468; continue;
      case 0x5c3468:
        R.ecx = ((R.eax >>> 0)) | 0; // 5c3468: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5c346a: call 0x68d020
        pc = 0x5c3473; continue; // 5c346f: jmp 0x5c3473
      case 0x5c3471:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c3471: xor eax, eax
        pc = 0x5c3473; continue;
      case 0x5c3473:
        R.m.w32(((R.esp + 0xc8) | 0) >>> 0, 0xffffffff); // 5c3473: mov dword ptr [esp + 0xc8], 0xffffffff
        R.m.w32(((R.esi + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 5c347e: mov dword ptr [esi + 0xa], eax
        pc = 0x5c3481; continue;
      case 0x5c3481:
        R.ecx = (R.m.u32(((R.esi + 0xa) | 0) >>> 0)) | 0; // 5c3481: mov ecx, dword ptr [esi + 0xa]
        R.push(0x4); // 5c3484: push 4
        R.push((R.ebx >>> 0)); // 5c3486: push ebx
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5c3487: call 0x68d0d0
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5c348c: mov eax, dword ptr [esp + 0x28]
        R.edi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5c3490: mov edi, dword ptr [esp + 0x2c]
        R.ebx = ((R.eax >>> 0)) | 0; // 5c3494: mov ebx, eax
        R.esi = (((R.eax + 0xa) | 0)) | 0; // 5c3496: lea esi, [eax + 0xa]
        R.eax = (R.m.u32(((R.eax + 0xa) | 0) >>> 0)) | 0; // 5c3499: mov eax, dword ptr [eax + 0xa]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c349c: test eax, eax
        if (!R.zf) { pc = 0x5c34d5; continue; } // 5c349e: jne 0x5c34d5
        pc = 0x5c34a0; continue;
      case 0x5c34a0:
        R.push(0xe); // 5c34a0: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5c34a2: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c34a7: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5c34aa: mov dword ptr [esp + 0x14], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c34ae: test eax, eax
        R.m.w32(((R.esp + 0xc8) | 0) >>> 0, 0x4); // 5c34b0: mov dword ptr [esp + 0xc8], 4
        if (R.zf) { pc = 0x5c34c6; continue; } // 5c34bb: je 0x5c34c6
        pc = 0x5c34bd; continue;
      case 0x5c34bd:
        R.ecx = ((R.eax >>> 0)) | 0; // 5c34bd: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5c34bf: call 0x68d020
        pc = 0x5c34c8; continue; // 5c34c4: jmp 0x5c34c8
      case 0x5c34c6:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c34c6: xor eax, eax
        pc = 0x5c34c8; continue;
      case 0x5c34c8:
        R.m.w32(((R.esp + 0xc8) | 0) >>> 0, 0xffffffff); // 5c34c8: mov dword ptr [esp + 0xc8], 0xffffffff
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 5c34d3: mov dword ptr [esi], eax
        pc = 0x5c34d5; continue;
      case 0x5c34d5:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5c34d5: mov ecx, dword ptr [esi]
        R.push(0x4); // 5c34d7: push 4
        R.push((R.edi >>> 0)); // 5c34d9: push edi
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5c34da: call 0x68d0d0
        R.eax = (R.m.u32(((R.edi + 0xa) | 0) >>> 0)) | 0; // 5c34df: mov eax, dword ptr [edi + 0xa]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c34e2: test eax, eax
        if (!R.zf) { pc = 0x5c351c; continue; } // 5c34e4: jne 0x5c351c
        pc = 0x5c34e6; continue;
      case 0x5c34e6:
        R.push(0xe); // 5c34e6: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5c34e8: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c34ed: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5c34f0: mov dword ptr [esp + 0x14], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c34f4: test eax, eax
        R.m.w32(((R.esp + 0xc8) | 0) >>> 0, 0x5); // 5c34f6: mov dword ptr [esp + 0xc8], 5
        if (R.zf) { pc = 0x5c350c; continue; } // 5c3501: je 0x5c350c
        pc = 0x5c3503; continue;
      case 0x5c3503:
        R.ecx = ((R.eax >>> 0)) | 0; // 5c3503: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5c3505: call 0x68d020
        pc = 0x5c350e; continue; // 5c350a: jmp 0x5c350e
      case 0x5c350c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c350c: xor eax, eax
        pc = 0x5c350e; continue;
      case 0x5c350e:
        R.m.w32(((R.esp + 0xc8) | 0) >>> 0, 0xffffffff); // 5c350e: mov dword ptr [esp + 0xc8], 0xffffffff
        R.m.w32(((R.edi + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 5c3519: mov dword ptr [edi + 0xa], eax
        pc = 0x5c351c; continue;
      case 0x5c351c:
        R.ecx = (R.m.u32(((R.edi + 0xa) | 0) >>> 0)) | 0; // 5c351c: mov ecx, dword ptr [edi + 0xa]
        R.push(0x4); // 5c351f: push 4
        R.push((R.ebx >>> 0)); // 5c3521: push ebx
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5c3522: call 0x68d0d0
        R.esi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5c3527: mov esi, dword ptr [esp + 0x30]
        R.edi = (R.m.u32(((R.esp + 0xd0) | 0) >>> 0)) | 0; // 5c352b: mov edi, dword ptr [esp + 0xd0]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5c3532: xor bl, bl
        pc = 0x5c3534; continue;
      case 0x5c3534:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5c3534: test esi, esi
        if (R.zf) { pc = 0x5c353f; continue; } // 5c3536: je 0x5c353f
        pc = 0x5c3538; continue;
      case 0x5c3538:
        R.eax = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 5c3538: mov eax, dword ptr [esi + 0x12]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c353b: test eax, eax
        if (R.zf) { pc = 0x5c356a; continue; } // 5c353d: je 0x5c356a
        pc = 0x5c353f; continue;
      case 0x5c353f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c353f: mov al, byte ptr [ebp + 5]
        R.ecx = (R.m.u32(((R.esp + 0xd8) | 0) >>> 0)) | 0; // 5c3542: mov ecx, dword ptr [esp + 0xd8]
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 5c3549: lea edx, [esp + 0x24]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5c354d: inc al
        R.push((R.edx >>> 0)); // 5c354f: push edx
        R.push((R.eax >>> 0)); // 5c3550: push eax
        R.push((R.ecx >>> 0)); // 5c3551: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5c3552: mov ecx, dword ptr [esp + 0x28]
        R.push((R.edi >>> 0)); // 5c3556: push edi
        R.push((R.ebp >>> 0)); // 5c3557: push ebp
        R.call(0x5c4cb0, { n: 5, thisEcx: true, calleeClean: true }); // 5c3558: call 0x5c4cb0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5c355d: inc bl
        R.esi = ((R.eax >>> 0)) | 0; // 5c355f: mov esi, eax
        R.sub(((R.ebx >>> 0) & 0xff), 0x32, 8); // 5c3561: cmp bl, 0x32
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.esi >>> 0)); // 5c3564: mov dword ptr [esp + 0x30], esi
        if (R.cL) { pc = 0x5c3534; continue; } // 5c3568: jl 0x5c3534
        pc = 0x5c356a; continue;
      case 0x5c356a:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5c356a: xor al, al
        R.edi = (((R.esp + 0x24) | 0)) | 0; // 5c356c: lea edi, [esp + 0x24]
        pc = 0x5c3570; continue;
      case 0x5c3570:
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5c3570: xor dl, dl
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 5c3572: lea ecx, [esp + 0x24]
        pc = 0x5c3576; continue;
      case 0x5c3576:
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 5c3576: cmp al, dl
        if (R.zf) { pc = 0x5c358c; continue; } // 5c3578: je 0x5c358c
        pc = 0x5c357a; continue;
      case 0x5c357a:
        R.ebx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5c357a: mov ebx, dword ptr [edi]
        R.ebp = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5c357c: mov ebp, dword ptr [ecx]
        R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32); // 5c357e: cmp ebx, ebp
        if (!R.zf) { pc = 0x5c358c; continue; } // 5c3580: jne 0x5c358c
        pc = 0x5c3582; continue;
      case 0x5c3582:
        R.m.w32(((R.ecx) | 0) >>> 0, 0x0); // 5c3582: mov dword ptr [ecx], 0
        R.esi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5c3588: mov esi, dword ptr [esp + 0x30]
        pc = 0x5c358c; continue;
      case 0x5c358c:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5c358c: inc dl
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 5c358e: add ecx, 4
        R.sub(((R.edx >>> 0) & 0xff), 0x4, 8); // 5c3591: cmp dl, 4
        if (R.cL) { pc = 0x5c3576; continue; } // 5c3594: jl 0x5c3576
        pc = 0x5c3596; continue;
      case 0x5c3596:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5c3596: inc al
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 5c3598: add edi, 4
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 5c359b: cmp al, 4
        if (R.cL) { pc = 0x5c3570; continue; } // 5c359d: jl 0x5c3570
        pc = 0x5c359f; continue;
      case 0x5c359f:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5c359f: mov byte ptr [esp + 0x13], al
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5c35a3: mov eax, dword ptr [esp + 0x28]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c35a7: test eax, eax
        if (R.zf) { pc = 0x5c37b9; continue; } // 5c35a9: je 0x5c37b9
        pc = 0x5c35af; continue;
      case 0x5c35af:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5c35af: mov eax, dword ptr [esp + 0x2c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c35b3: test eax, eax
        if (R.zf) { pc = 0x5c37b9; continue; } // 5c35b5: je 0x5c37b9
        pc = 0x5c35bb; continue;
      case 0x5c35bb:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5c35bb: test esi, esi
        if (R.zf) { pc = 0x5c37b9; continue; } // 5c35bd: je 0x5c37b9
        pc = 0x5c35c3; continue;
      case 0x5c35c3:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5c35c3: mov eax, dword ptr [esp + 0x24]
        R.ebp = ((R.eax >>> 0)) | 0; // 5c35c7: mov ebp, eax
        R.edi = (((R.eax + 0xa) | 0)) | 0; // 5c35c9: lea edi, [eax + 0xa]
        R.eax = (R.m.u32(((R.eax + 0xa) | 0) >>> 0)) | 0; // 5c35cc: mov eax, dword ptr [eax + 0xa]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c35cf: test eax, eax
        if (!R.zf) { pc = 0x5c3615; continue; } // 5c35d1: jne 0x5c3615
        pc = 0x5c35d3; continue;
      case 0x5c35d3:
        R.push(0xe); // 5c35d3: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5c35d5: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c35da: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5c35dd: mov dword ptr [esp + 0x14], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c35e1: test eax, eax
        R.m.w32(((R.esp + 0xc8) | 0) >>> 0, 0x6); // 5c35e3: mov dword ptr [esp + 0xc8], 6
        if (R.zf) { pc = 0x5c3605; continue; } // 5c35ee: je 0x5c3605
        pc = 0x5c35f0; continue;
      case 0x5c35f0:
        R.ecx = ((R.eax >>> 0)) | 0; // 5c35f0: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5c35f2: call 0x68d020
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 5c35f7: or ebx, 0xffffffff
        R.m.w32(((R.edi) | 0) >>> 0, (R.eax >>> 0)); // 5c35fa: mov dword ptr [edi], eax
        R.m.w32(((R.esp + 0xc8) | 0) >>> 0, (R.ebx >>> 0)); // 5c35fc: mov dword ptr [esp + 0xc8], ebx
        pc = 0x5c3618; continue; // 5c3603: jmp 0x5c3618
      case 0x5c3605:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c3605: xor eax, eax
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 5c3607: or ebx, 0xffffffff
        R.m.w32(((R.esp + 0xc8) | 0) >>> 0, (R.ebx >>> 0)); // 5c360a: mov dword ptr [esp + 0xc8], ebx
        R.m.w32(((R.edi) | 0) >>> 0, (R.eax >>> 0)); // 5c3611: mov dword ptr [edi], eax
        pc = 0x5c3618; continue; // 5c3613: jmp 0x5c3618
      case 0x5c3615:
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 5c3615: or ebx, 0xffffffff
        pc = 0x5c3618; continue;
      case 0x5c3618:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5c3618: mov ecx, dword ptr [edi]
        R.push(0x4); // 5c361a: push 4
        R.push((R.esi >>> 0)); // 5c361c: push esi
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5c361d: call 0x68d0d0
        R.eax = (R.m.u32(((R.esi + 0xa) | 0) >>> 0)) | 0; // 5c3622: mov eax, dword ptr [esi + 0xa]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c3625: test eax, eax
        if (!R.zf) { pc = 0x5c365b; continue; } // 5c3627: jne 0x5c365b
        pc = 0x5c3629; continue;
      case 0x5c3629:
        R.push(0xe); // 5c3629: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5c362b: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c3630: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5c3633: mov dword ptr [esp + 0x14], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c3637: test eax, eax
        R.m.w32(((R.esp + 0xc8) | 0) >>> 0, 0x7); // 5c3639: mov dword ptr [esp + 0xc8], 7
        if (R.zf) { pc = 0x5c364f; continue; } // 5c3644: je 0x5c364f
        pc = 0x5c3646; continue;
      case 0x5c3646:
        R.ecx = ((R.eax >>> 0)) | 0; // 5c3646: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5c3648: call 0x68d020
        pc = 0x5c3651; continue; // 5c364d: jmp 0x5c3651
      case 0x5c364f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c364f: xor eax, eax
        pc = 0x5c3651; continue;
      case 0x5c3651:
        R.m.w32(((R.esp + 0xc8) | 0) >>> 0, (R.ebx >>> 0)); // 5c3651: mov dword ptr [esp + 0xc8], ebx
        R.m.w32(((R.esi + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 5c3658: mov dword ptr [esi + 0xa], eax
        pc = 0x5c365b; continue;
      case 0x5c365b:
        R.ecx = (R.m.u32(((R.esi + 0xa) | 0) >>> 0)) | 0; // 5c365b: mov ecx, dword ptr [esi + 0xa]
        R.push(0x4); // 5c365e: push 4
        R.push((R.ebp >>> 0)); // 5c3660: push ebp
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5c3661: call 0x68d0d0
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5c3666: mov eax, dword ptr [esp + 0x28]
        R.edi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5c366a: mov edi, dword ptr [esp + 0x30]
        R.ebp = ((R.eax >>> 0)) | 0; // 5c366e: mov ebp, eax
        R.esi = (((R.eax + 0xa) | 0)) | 0; // 5c3670: lea esi, [eax + 0xa]
        R.eax = (R.m.u32(((R.eax + 0xa) | 0) >>> 0)) | 0; // 5c3673: mov eax, dword ptr [eax + 0xa]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c3676: test eax, eax
        if (!R.zf) { pc = 0x5c36ab; continue; } // 5c3678: jne 0x5c36ab
        pc = 0x5c367a; continue;
      case 0x5c367a:
        R.push(0xe); // 5c367a: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5c367c: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c3681: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5c3684: mov dword ptr [esp + 0x14], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c3688: test eax, eax
        R.m.w32(((R.esp + 0xc8) | 0) >>> 0, 0x8); // 5c368a: mov dword ptr [esp + 0xc8], 8
        if (R.zf) { pc = 0x5c36a0; continue; } // 5c3695: je 0x5c36a0
        pc = 0x5c3697; continue;
      case 0x5c3697:
        R.ecx = ((R.eax >>> 0)) | 0; // 5c3697: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5c3699: call 0x68d020
        pc = 0x5c36a2; continue; // 5c369e: jmp 0x5c36a2
      case 0x5c36a0:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c36a0: xor eax, eax
        pc = 0x5c36a2; continue;
      case 0x5c36a2:
        R.m.w32(((R.esp + 0xc8) | 0) >>> 0, (R.ebx >>> 0)); // 5c36a2: mov dword ptr [esp + 0xc8], ebx
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 5c36a9: mov dword ptr [esi], eax
        pc = 0x5c36ab; continue;
      case 0x5c36ab:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5c36ab: mov ecx, dword ptr [esi]
        R.push(0x4); // 5c36ad: push 4
        R.push((R.edi >>> 0)); // 5c36af: push edi
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5c36b0: call 0x68d0d0
        R.eax = (R.m.u32(((R.edi + 0xa) | 0) >>> 0)) | 0; // 5c36b5: mov eax, dword ptr [edi + 0xa]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c36b8: test eax, eax
        if (!R.zf) { pc = 0x5c36ee; continue; } // 5c36ba: jne 0x5c36ee
        pc = 0x5c36bc; continue;
      case 0x5c36bc:
        R.push(0xe); // 5c36bc: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5c36be: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c36c3: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5c36c6: mov dword ptr [esp + 0x14], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c36ca: test eax, eax
        R.m.w32(((R.esp + 0xc8) | 0) >>> 0, 0x9); // 5c36cc: mov dword ptr [esp + 0xc8], 9
        if (R.zf) { pc = 0x5c36e2; continue; } // 5c36d7: je 0x5c36e2
        pc = 0x5c36d9; continue;
      case 0x5c36d9:
        R.ecx = ((R.eax >>> 0)) | 0; // 5c36d9: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5c36db: call 0x68d020
        pc = 0x5c36e4; continue; // 5c36e0: jmp 0x5c36e4
      case 0x5c36e2:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c36e2: xor eax, eax
        pc = 0x5c36e4; continue;
      case 0x5c36e4:
        R.m.w32(((R.esp + 0xc8) | 0) >>> 0, (R.ebx >>> 0)); // 5c36e4: mov dword ptr [esp + 0xc8], ebx
        R.m.w32(((R.edi + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 5c36eb: mov dword ptr [edi + 0xa], eax
        pc = 0x5c36ee; continue;
      case 0x5c36ee:
        R.ecx = (R.m.u32(((R.edi + 0xa) | 0) >>> 0)) | 0; // 5c36ee: mov ecx, dword ptr [edi + 0xa]
        R.push(0x4); // 5c36f1: push 4
        R.push((R.ebp >>> 0)); // 5c36f3: push ebp
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5c36f4: call 0x68d0d0
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5c36f9: mov eax, dword ptr [esp + 0x2c]
        R.edi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5c36fd: mov edi, dword ptr [esp + 0x30]
        R.ebp = ((R.eax >>> 0)) | 0; // 5c3701: mov ebp, eax
        R.esi = (((R.eax + 0xa) | 0)) | 0; // 5c3703: lea esi, [eax + 0xa]
        R.eax = (R.m.u32(((R.eax + 0xa) | 0) >>> 0)) | 0; // 5c3706: mov eax, dword ptr [eax + 0xa]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c3709: test eax, eax
        if (!R.zf) { pc = 0x5c373e; continue; } // 5c370b: jne 0x5c373e
        pc = 0x5c370d; continue;
      case 0x5c370d:
        R.push(0xe); // 5c370d: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5c370f: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c3714: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5c3717: mov dword ptr [esp + 0x14], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c371b: test eax, eax
        R.m.w32(((R.esp + 0xc8) | 0) >>> 0, 0xa); // 5c371d: mov dword ptr [esp + 0xc8], 0xa
        if (R.zf) { pc = 0x5c3733; continue; } // 5c3728: je 0x5c3733
        pc = 0x5c372a; continue;
      case 0x5c372a:
        R.ecx = ((R.eax >>> 0)) | 0; // 5c372a: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5c372c: call 0x68d020
        pc = 0x5c3735; continue; // 5c3731: jmp 0x5c3735
      case 0x5c3733:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c3733: xor eax, eax
        pc = 0x5c3735; continue;
      case 0x5c3735:
        R.m.w32(((R.esp + 0xc8) | 0) >>> 0, (R.ebx >>> 0)); // 5c3735: mov dword ptr [esp + 0xc8], ebx
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 5c373c: mov dword ptr [esi], eax
        pc = 0x5c373e; continue;
      case 0x5c373e:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5c373e: mov ecx, dword ptr [esi]
        R.push(0x4); // 5c3740: push 4
        R.push((R.edi >>> 0)); // 5c3742: push edi
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5c3743: call 0x68d0d0
        R.eax = (R.m.u32(((R.edi + 0xa) | 0) >>> 0)) | 0; // 5c3748: mov eax, dword ptr [edi + 0xa]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c374b: test eax, eax
        if (!R.zf) { pc = 0x5c3781; continue; } // 5c374d: jne 0x5c3781
        pc = 0x5c374f; continue;
      case 0x5c374f:
        R.push(0xe); // 5c374f: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5c3751: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c3756: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5c3759: mov dword ptr [esp + 0x14], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c375d: test eax, eax
        R.m.w32(((R.esp + 0xc8) | 0) >>> 0, 0xb); // 5c375f: mov dword ptr [esp + 0xc8], 0xb
        if (R.zf) { pc = 0x5c3775; continue; } // 5c376a: je 0x5c3775
        pc = 0x5c376c; continue;
      case 0x5c376c:
        R.ecx = ((R.eax >>> 0)) | 0; // 5c376c: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5c376e: call 0x68d020
        pc = 0x5c3777; continue; // 5c3773: jmp 0x5c3777
      case 0x5c3775:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c3775: xor eax, eax
        pc = 0x5c3777; continue;
      case 0x5c3777:
        R.m.w32(((R.esp + 0xc8) | 0) >>> 0, (R.ebx >>> 0)); // 5c3777: mov dword ptr [esp + 0xc8], ebx
        R.m.w32(((R.edi + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 5c377e: mov dword ptr [edi + 0xa], eax
        pc = 0x5c3781; continue;
      case 0x5c3781:
        R.ecx = (R.m.u32(((R.edi + 0xa) | 0) >>> 0)) | 0; // 5c3781: mov ecx, dword ptr [edi + 0xa]
        R.push(0x4); // 5c3784: push 4
        R.push((R.ebp >>> 0)); // 5c3786: push ebp
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5c3787: call 0x68d0d0
        R.push(0x2); // 5c378c: push 2
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, 0x1); // 5c378e: mov byte ptr [esp + 0x38], 1
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5c3793: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c3798: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c379b: test eax, eax
        if (!R.zf) { pc = 0x5c37a4; continue; } // 5c379d: jne 0x5c37a4
        pc = 0x5c379f; continue;
      case 0x5c379f:
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, 0x2); // 5c379f: mov byte ptr [esp + 0x34], 2
        pc = 0x5c37a4; continue;
      case 0x5c37a4:
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5c37a4: mov edx, dword ptr [esp + 0x34]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5c37a8: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.edx >>> 0)); // 5c37ac: push edx
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 5c37ad: lea eax, [esp + 0x28]
        R.push(0x4); // 5c37b1: push 4
        R.push((R.eax >>> 0)); // 5c37b3: push eax
        R.call(0x5c3be0, { n: 3, thisEcx: true, calleeClean: true }); // 5c37b4: call 0x5c3be0
        pc = 0x5c37b9; continue;
      case 0x5c37b9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c37b9: mov al, byte ptr [esp + 0x1a]
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c37bd: mov si, word ptr [0xae2c92]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5c37c4: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x23, 8); // 5c37c6: cmp al, 0x23
        R.m.w8(((R.esp + 0x1a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5c37c8: mov byte ptr [esp + 0x1a], al
        if (R.cL) { pc = 0x5c307b; continue; } // 5c37cc: jl 0x5c307b
        pc = 0x5c37d2; continue;
      case 0x5c37d2:
        R.ebx = (0xb63d60) | 0; // 5c37d2: mov ebx, 0xb63d60
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, 0x23); // 5c37d7: mov dword ptr [esp + 0x38], 0x23
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.ebx >>> 0)); // 5c37df: mov dword ptr [esp + 0x44], ebx
        pc = 0x5c37ec; continue; // 5c37e3: jmp 0x5c37ec
      case 0x5c37e5:
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c37e5: mov si, word ptr [0xae2c92]
        pc = 0x5c37ec; continue;
      case 0x5c37ec:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5c37ec: mov eax, dword ptr [ebx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c37ee: test eax, eax
        if (R.zf) { pc = 0x5c3ba0; continue; } // 5c37f0: je 0x5c3ba0
        pc = 0x5c37f6; continue;
      case 0x5c37f6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c37f6: mov cl, byte ptr [eax + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5c37fc: test cl, cl
        if (R.zf) { pc = 0x5c3ba0; continue; } // 5c37fe: je 0x5c3ba0
        pc = 0x5c3804; continue;
      case 0x5c3804:
        R.eax = (R.m.u32(((R.ebx + 0x2a) | 0) >>> 0)) | 0; // 5c3804: mov eax, dword ptr [ebx + 0x2a]
        R.edx = (R.m.u32(((R.ebx + 0x2e) | 0) >>> 0)) | 0; // 5c3807: mov edx, dword ptr [ebx + 0x2e]
        R.ecx = (((R.ebx + 0x39) | 0)) | 0; // 5c380a: lea ecx, [ebx + 0x39]
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.eax >>> 0)); // 5c380d: mov dword ptr [esp + 0x60], eax
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.edx >>> 0)); // 5c3811: mov dword ptr [esp + 0x64], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x62) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c3815: mov dx, word ptr [esp + 0x62]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.esi >>> 0) & 0xffff), 16); // 5c381a: cmp dx, si
        if (R.cf) { pc = 0x5c3ba0; continue; } // 5c381d: jb 0x5c3ba0
        pc = 0x5c3823; continue;
      case 0x5c3823:
        if (!R.cBE) { pc = 0x5c383b; continue; } // 5c3823: ja 0x5c383b
        pc = 0x5c3825; continue;
      case 0x5c3825:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5c3825: xor edx, edx
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((0xae2c90) | 0) >>> 0), 16); // 5c3827: cmp ax, word ptr [0xae2c90]
        R.edx = ((R.edx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 5c382e: setl dl
        R.eax = ((R.edx >>> 0)) | 0; // 5c3831: mov eax, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c3833: test eax, eax
        if (!R.zf) { pc = 0x5c3ba0; continue; } // 5c3835: jne 0x5c3ba0
        pc = 0x5c383b; continue;
      case 0x5c383b:
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 5c383b: lea eax, [esp + 0x24]
        R.push(0x34); // 5c383f: push 0x34
        R.push((R.eax >>> 0)); // 5c3841: push eax
        R.call(0x54cab0, { n: 2, thisEcx: true, calleeClean: true }); // 5c3842: call 0x54cab0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5c3847: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5c3849: mov edx, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.ecx >>> 0)); // 5c384c: mov dword ptr [esp + 0x58], ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x5a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c3850: mov ax, word ptr [esp + 0x5a]
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.edx >>> 0)); // 5c3855: mov dword ptr [esp + 0x5c], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c3859: mov dx, word ptr [0xae2c92]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 5c3860: cmp ax, dx
        if (!R.cBE) { pc = 0x5c3ba0; continue; } // 5c3863: ja 0x5c3ba0
        pc = 0x5c3869; continue;
      case 0x5c3869:
        if (R.cf) { pc = 0x5c387f; continue; } // 5c3869: jb 0x5c387f
        pc = 0x5c386b; continue;
      case 0x5c386b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c386b: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((0xae2c90) | 0) >>> 0), 16); // 5c386d: cmp cx, word ptr [0xae2c90]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 5c3874: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c3877: test eax, eax
        if (!R.zf) { pc = 0x5c3ba0; continue; } // 5c3879: jne 0x5c3ba0
        pc = 0x5c387f; continue;
      case 0x5c387f:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5c387f: mov eax, dword ptr [ebx]
        R.edi = (R.m.u32(((R.esp + 0xd8) | 0) >>> 0)) | 0; // 5c3881: mov edi, dword ptr [esp + 0xd8]
        R.esi = (R.m.u32(((R.esp + 0xd4) | 0) >>> 0)) | 0; // 5c3888: mov esi, dword ptr [esp + 0xd4]
        R.m.w32(((R.esp + 0x68) | 0) >>> 0, 0x0); // 5c388f: mov dword ptr [esp + 0x68], 0
        R.m.w8(((R.esp + 0x6c) | 0) >>> 0, 0x0); // 5c3897: mov byte ptr [esp + 0x6c], 0
        R.m.w8(((R.esp + 0x6d) | 0) >>> 0, 0xff); // 5c389c: mov byte ptr [esp + 0x6d], 0xff
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5c38a1: mov ecx, dword ptr [eax]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5c38a3: xor edx, edx
        R.push(0x5c5290); // 5c38a5: push 0x5c5290
        R.m.w32(((R.esp + 0x72) | 0) >>> 0, (R.ecx >>> 0)); // 5c38aa: mov dword ptr [esp + 0x72], ecx
        R.m.w32(((R.esp + 0x76) | 0) >>> 0, (R.edx >>> 0)); // 5c38ae: mov dword ptr [esp + 0x76], edx
        R.push(0x4); // 5c38b2: push 4
        R.push((R.edi >>> 0)); // 5c38b4: push edi
        R.ecx = (((R.esp + 0x5c) | 0)) | 0; // 5c38b5: lea ecx, [esp + 0x5c]
        R.m.w32(((R.esp + 0x82) | 0) >>> 0, (R.edx >>> 0)); // 5c38b9: mov dword ptr [esp + 0x82], edx
        R.eax = (((R.esp + 0x74) | 0)) | 0; // 5c38c0: lea eax, [esp + 0x74]
        R.push((R.esi >>> 0)); // 5c38c4: push esi
        R.push((R.ecx >>> 0)); // 5c38c5: push ecx
        R.m.w32(((R.esp + 0x8e) | 0) >>> 0, (R.edx >>> 0)); // 5c38c6: mov dword ptr [esp + 0x8e], edx
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.eax >>> 0)); // 5c38cd: mov dword ptr [esp + 0x64], eax
        R.call(0x946464, { n: 5, thisEcx: false, calleeClean: false }); // 5c38d1: call 0x946464
        R.ebp = ((R.eax >>> 0)) | 0; // 5c38d6: mov ebp, eax
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5c38d8: add esp, 0x14
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5c38db: test ebp, ebp
        if (R.zf) { pc = 0x5c3ba0; continue; } // 5c38dd: je 0x5c3ba0
        pc = 0x5c38e3; continue;
      case 0x5c38e3:
        R.sub((R.ebp >>> 0), (R.esi >>> 0), 32); // 5c38e3: cmp ebp, esi
        if (R.cBE) { pc = 0x5c38ff; continue; } // 5c38e5: jbe 0x5c38ff
        pc = 0x5c38e7; continue;
      case 0x5c38e7:
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5c38e7: mov edx, dword ptr [ebx]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5c38e9: mov eax, dword ptr [edx]
        pc = 0x5c38eb; continue;
      case 0x5c38eb:
        R.ecx = (R.m.u32(((R.ebp + -0x4) | 0) >>> 0)) | 0; // 5c38eb: mov ecx, dword ptr [ebp - 4]
        R.ebp = (R.sub((R.ebp >>> 0), 0x4, 32)) | 0; // 5c38ee: sub ebp, 4
        R.sub(R.m.u32(((R.ecx + 0x6) | 0) >>> 0), (R.eax >>> 0), 32); // 5c38f1: cmp dword ptr [ecx + 6], eax
        if (!R.zf) { pc = 0x5c38fc; continue; } // 5c38f4: jne 0x5c38fc
        pc = 0x5c38f6; continue;
      case 0x5c38f6:
        R.sub((R.ebp >>> 0), (R.esi >>> 0), 32); // 5c38f6: cmp ebp, esi
        if (!R.cBE) { pc = 0x5c38eb; continue; } // 5c38f8: ja 0x5c38eb
        pc = 0x5c38fa; continue;
      case 0x5c38fa:
        pc = 0x5c38ff; continue; // 5c38fa: jmp 0x5c38ff
      case 0x5c38fc:
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 5c38fc: add ebp, 4
        pc = 0x5c38ff; continue;
      case 0x5c38ff:
        R.eax = (((R.esi + R.edi * 4 + -0x4) | 0)) | 0; // 5c38ff: lea eax, [esi + edi*4 - 4]
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 5c3903: cmp ebp, eax
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 5c3905: mov dword ptr [esp + 0x40], eax
        if (!R.cf) { pc = 0x5c3ba0; continue; } // 5c3909: jae 0x5c3ba0
        pc = 0x5c390f; continue;
      case 0x5c390f:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5c390f: mov ecx, dword ptr [ebp]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5c3912: mov edx, dword ptr [0xae23b4]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5c3918: mov eax, dword ptr [ecx]
        R.esi = (((R.eax + R.eax * 8) | 0)) | 0; // 5c391a: lea esi, [eax + eax*8]
        R.esi = (R.shl((R.esi >>> 0), 0x4, 32)) | 0; // 5c391d: shl esi, 4
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 5c3920: add esi, eax
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5c3922: add eax, edx
        R.eax = (R.m.u32(((R.eax + R.esi * 4 + 0x53) | 0) >>> 0)) | 0; // 5c3924: mov eax, dword ptr [eax + esi*4 + 0x53]
        R.esi = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5c3928: mov esi, dword ptr [ebx]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 5c392a: cmp eax, esi
        if (!R.zf) { pc = 0x5c3ba0; continue; } // 5c392c: jne 0x5c3ba0
        pc = 0x5c3932; continue;
      case 0x5c3932:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5c3932: mov eax, dword ptr [ecx]
        R.push(0x0); // 5c3934: push 0
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c3936: add edx, eax
        R.push(0x0); // 5c3938: push 0
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5c393a: lea ecx, [eax + eax*8]
        R.push(0x1); // 5c393d: push 1
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5c393f: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c3942: add ecx, eax
        R.push(0x1); // 5c3944: push 1
        R.edx = (((R.edx + R.ecx * 4) | 0)) | 0; // 5c3946: lea edx, [edx + ecx*4]
        R.push((R.edx >>> 0)); // 5c3949: push edx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 5c394a: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5c394f: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c3952: test eax, eax
        if (!R.zf) { pc = 0x5c3b93; continue; } // 5c3954: jne 0x5c3b93
        pc = 0x5c395a; continue;
      case 0x5c395a:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5c395a: mov ecx, dword ptr [esp + 0x1c]
        R.edx = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 5c395e: movsx edx, word ptr [0xae2c90]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x34e8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c3965: mov ax, word ptr [ecx + 0x34e8]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5c396c: mov ecx, dword ptr [0xae23b4]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5c3972: cmp edx, eax
        if (!R.zf) { pc = 0x5c3999; continue; } // 5c3974: jne 0x5c3999
        pc = 0x5c3976; continue;
      case 0x5c3976:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5c3976: mov eax, dword ptr [ebp]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5c3979: mov eax, dword ptr [eax]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 5c397b: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 5c397e: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c3981: add edx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5c3983: add eax, ecx
        R.edx = (R.m.u32(((R.eax + R.edx * 4 + 0x1db) | 0) >>> 0)) | 0; // 5c3985: mov edx, dword ptr [eax + edx*4 + 0x1db]
        R.eax = (R.m.u32(((0x9cf6f8) | 0) >>> 0)) | 0; // 5c398c: mov eax, dword ptr [0x9cf6f8]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5c3991: cmp edx, eax
        if (R.zf) { pc = 0x5c3b93; continue; } // 5c3993: je 0x5c3b93
        pc = 0x5c3999; continue;
      case 0x5c3999:
        R.esi = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5c3999: mov esi, dword ptr [ebp]
        R.eax = (R.m.u32(((R.esi + 0xa) | 0) >>> 0)) | 0; // 5c399c: mov eax, dword ptr [esi + 0xa]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c399f: test eax, eax
        if (!R.zf) { pc = 0x5c3b93; continue; } // 5c39a1: jne 0x5c3b93
        pc = 0x5c39a7; continue;
      case 0x5c39a7:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5c39a7: mov eax, dword ptr [esi]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c39a9: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 5c39ab: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 5c39ae: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c39b1: add edx, eax
        R.eax = (R.m.u32(((R.ecx + R.edx * 4 + 0x57) | 0) >>> 0)) | 0; // 5c39b3: mov eax, dword ptr [ecx + edx*4 + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c39b7: test eax, eax
        R.edi = (((R.ecx + R.edx * 4) | 0)) | 0; // 5c39b9: lea edi, [ecx + edx*4]
        if (R.zf) { pc = 0x5c3b93; continue; } // 5c39bc: je 0x5c3b93
        pc = 0x5c39c2; continue;
      case 0x5c39c2:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5c39c2: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 5c39c4: mov ecx, dword ptr [0xadadfc]
        R.sub(R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0), 0x0, 32); // 5c39ca: cmp dword ptr [ecx + eax*4], 0
        if (R.zf) { pc = 0x5c3b93; continue; } // 5c39ce: je 0x5c3b93
        pc = 0x5c39d4; continue;
      case 0x5c39d4:
        R.sub(R.m.u8(((R.esi + 0x4) | 0) >>> 0), 0x4, 8); // 5c39d4: cmp byte ptr [esi + 4], 4
        if (!R.cLE) { pc = 0x5c3b93; continue; } // 5c39d8: jg 0x5c3b93
        pc = 0x5c39de; continue;
      case 0x5c39de:
        R.push(0x3); // 5c39de: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5c39e0: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c39e5: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c39e8: test eax, eax
        if (R.zf) { pc = 0x5c3b93; continue; } // 5c39ea: je 0x5c3b93
        pc = 0x5c39f0; continue;
      case 0x5c39f0:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5c39f0: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.edi >>> 0)); // 5c39f4: push edi
        R.call(0x5c4680, { n: 1, thisEcx: true, calleeClean: true }); // 5c39f5: call 0x5c4680
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c39fa: test eax, eax
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 5c39fc: mov dword ptr [esp + 0x48], eax
        if (R.zf) { pc = 0x5c3b93; continue; } // 5c3a00: je 0x5c3b93
        pc = 0x5c3a06; continue;
      case 0x5c3a06:
        R.push(0x2); // 5c3a06: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5c3a08: call 0x90cfc0
        R.edx = (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 5c3a0d: movsx edx, word ptr [edi + 0x80]
        R.ecx = ((R.eax >>> 0)) | 0; // 5c3a14: mov ecx, eax
        R.eax = (0x10624dd3) | 0; // 5c3a16: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5c3a1b: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 5c3a1d: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 5c3a20: mov eax, edx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5c3a22: inc cl
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5c3a24: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c3a27: add edx, eax
        R.push(0x2); // 5c3a29: push 2
        R.ebx = ((R.edx >>> 0)) | 0; // 5c3a2b: mov ebx, edx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5c3a2d: add bl, cl
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5c3a2f: mov byte ptr [esp + 0x3c], bl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5c3a33: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c3a38: mov cl, byte ptr [esi + 4]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 5c3a3b: add al, 3
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5c3a3d: add esp, 8
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 5c3a40: cmp cl, al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5c3a42: mov byte ptr [esp + 0x13], al
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, 0x0); // 5c3a46: mov byte ptr [esp + 0x3c], 0
        if (!R.cL) { pc = 0x5c3b8a; continue; } // 5c3a4b: jge 0x5c3b8a
        pc = 0x5c3a51; continue;
      case 0x5c3a51:
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 5c3a51: mov ecx, dword ptr [esp + 0x48]
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5c3a55: mov edx, dword ptr [esp + 0x34]
        R.eax = (R.m.u32(((R.esp + 0xd8) | 0) >>> 0)) | 0; // 5c3a59: mov eax, dword ptr [esp + 0xd8]
        R.push((R.ecx >>> 0)); // 5c3a60: push ecx
        R.ecx = (R.m.u32(((R.esp + 0xd8) | 0) >>> 0)) | 0; // 5c3a61: mov ecx, dword ptr [esp + 0xd8]
        R.push((R.edx >>> 0)); // 5c3a68: push edx
        R.push((R.eax >>> 0)); // 5c3a69: push eax
        R.push((R.ecx >>> 0)); // 5c3a6a: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5c3a6b: mov ecx, dword ptr [esp + 0x2c]
        R.push((R.esi >>> 0)); // 5c3a6f: push esi
        R.call(0x5c5040, { n: 5, thisEcx: true, calleeClean: true }); // 5c3a70: call 0x5c5040
        R.edi = ((R.eax >>> 0)) | 0; // 5c3a75: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5c3a77: test edi, edi
        if (R.zf) { pc = 0x5c3b69; continue; } // 5c3a79: je 0x5c3b69
        pc = 0x5c3a7f; continue;
      case 0x5c3a7f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c3a7f: mov al, byte ptr [esp + 0x3c]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5c3a83: movsx edx, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5c3a86: inc al
        R.m.w32(((R.esp + R.edx * 4 + 0x98) | 0) >>> 0, (R.edi >>> 0)); // 5c3a88: mov dword ptr [esp + edx*4 + 0x98], edi
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5c3a8f: mov byte ptr [esp + 0x3c], al
        R.eax = (R.m.u32(((R.esi + 0xa) | 0) >>> 0)) | 0; // 5c3a93: mov eax, dword ptr [esi + 0xa]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c3a96: test eax, eax
        if (!R.zf) { pc = 0x5c3ad0; continue; } // 5c3a98: jne 0x5c3ad0
        pc = 0x5c3a9a; continue;
      case 0x5c3a9a:
        R.push(0xe); // 5c3a9a: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5c3a9c: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c3aa1: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5c3aa4: mov dword ptr [esp + 0x14], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c3aa8: test eax, eax
        R.m.w32(((R.esp + 0xc8) | 0) >>> 0, 0xc); // 5c3aaa: mov dword ptr [esp + 0xc8], 0xc
        if (R.zf) { pc = 0x5c3ac0; continue; } // 5c3ab5: je 0x5c3ac0
        pc = 0x5c3ab7; continue;
      case 0x5c3ab7:
        R.ecx = ((R.eax >>> 0)) | 0; // 5c3ab7: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5c3ab9: call 0x68d020
        pc = 0x5c3ac2; continue; // 5c3abe: jmp 0x5c3ac2
      case 0x5c3ac0:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c3ac0: xor eax, eax
        pc = 0x5c3ac2; continue;
      case 0x5c3ac2:
        R.m.w32(((R.esp + 0xc8) | 0) >>> 0, 0xffffffff); // 5c3ac2: mov dword ptr [esp + 0xc8], 0xffffffff
        R.m.w32(((R.esi + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 5c3acd: mov dword ptr [esi + 0xa], eax
        pc = 0x5c3ad0; continue;
      case 0x5c3ad0:
        R.ecx = (R.m.u32(((R.esi + 0xa) | 0) >>> 0)) | 0; // 5c3ad0: mov ecx, dword ptr [esi + 0xa]
        R.push(0x4); // 5c3ad3: push 4
        R.push((R.edi >>> 0)); // 5c3ad5: push edi
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5c3ad6: call 0x68d0d0
        R.eax = (R.m.u32(((R.edi + 0xa) | 0) >>> 0)) | 0; // 5c3adb: mov eax, dword ptr [edi + 0xa]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c3ade: test eax, eax
        if (!R.zf) { pc = 0x5c3b18; continue; } // 5c3ae0: jne 0x5c3b18
        pc = 0x5c3ae2; continue;
      case 0x5c3ae2:
        R.push(0xe); // 5c3ae2: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5c3ae4: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c3ae9: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5c3aec: mov dword ptr [esp + 0x14], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c3af0: test eax, eax
        R.m.w32(((R.esp + 0xc8) | 0) >>> 0, 0xd); // 5c3af2: mov dword ptr [esp + 0xc8], 0xd
        if (R.zf) { pc = 0x5c3b08; continue; } // 5c3afd: je 0x5c3b08
        pc = 0x5c3aff; continue;
      case 0x5c3aff:
        R.ecx = ((R.eax >>> 0)) | 0; // 5c3aff: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5c3b01: call 0x68d020
        pc = 0x5c3b0a; continue; // 5c3b06: jmp 0x5c3b0a
      case 0x5c3b08:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c3b08: xor eax, eax
        pc = 0x5c3b0a; continue;
      case 0x5c3b0a:
        R.m.w32(((R.esp + 0xc8) | 0) >>> 0, 0xffffffff); // 5c3b0a: mov dword ptr [esp + 0xc8], 0xffffffff
        R.m.w32(((R.edi + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 5c3b15: mov dword ptr [edi + 0xa], eax
        pc = 0x5c3b18; continue;
      case 0x5c3b18:
        R.ecx = (R.m.u32(((R.edi + 0xa) | 0) >>> 0)) | 0; // 5c3b18: mov ecx, dword ptr [edi + 0xa]
        R.push(0x4); // 5c3b1b: push 4
        R.push((R.esi >>> 0)); // 5c3b1d: push esi
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5c3b1e: call 0x68d0d0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c3b23: mov dl, byte ptr [esi + 4]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5c3b26: movsx eax, bl
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5c3b29: mov dword ptr [esp + 0x14], eax
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5c3b2d: inc dl
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5c3b2f: fild dword ptr [esp + 0x14]
        R.m.w8(((R.esi + 0x4) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5c3b33: mov byte ptr [esi + 4], dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c3b36: mov cl, byte ptr [edi + 4]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5c3b39: inc cl
        R.st[0] = R.st[0] * 0.8; // 5c3b3b: fmul qword ptr [0x9689b0]
        R.m.w8(((R.edi + 0x4) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5c3b41: mov byte ptr [edi + 4], cl
        R.ftol(); // 5c3b44: call 0x945640
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5c3b49: mov bl, al
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 5c3b4b: cmp bl, 1
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5c3b4e: mov byte ptr [esp + 0x34], bl
        if (!R.cL) { pc = 0x5c3b5a; continue; } // 5c3b52: jge 0x5c3b5a
        pc = 0x5c3b54; continue;
      case 0x5c3b54:
        R.ebx = ((R.ebx & 0xffffff00) | (((0xa) & 0xff) << 0)) | 0; // 5c3b54: mov bl, 0xa
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5c3b56: mov byte ptr [esp + 0x34], bl
        pc = 0x5c3b5a; continue;
      case 0x5c3b5a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c3b5a: mov cl, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c3b5e: mov al, byte ptr [esi + 4]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 5c3b61: cmp al, cl
        if (R.cL) { pc = 0x5c3a51; continue; } // 5c3b63: jl 0x5c3a51
        pc = 0x5c3b69; continue;
      case 0x5c3b69:
        R.sub(R.m.u8(((R.esp + 0x3c) | 0) >>> 0), 0x1, 8); // 5c3b69: cmp byte ptr [esp + 0x3c], 1
        if (R.cLE) { pc = 0x5c3b8a; continue; } // 5c3b6e: jle 0x5c3b8a
        pc = 0x5c3b70; continue;
      case 0x5c3b70:
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5c3b70: mov edx, dword ptr [esp + 0x3c]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5c3b74: mov ecx, dword ptr [ebp]
        R.eax = (((R.esp + 0x98) | 0)) | 0; // 5c3b77: lea eax, [esp + 0x98]
        R.push((R.edx >>> 0)); // 5c3b7e: push edx
        R.push((R.eax >>> 0)); // 5c3b7f: push eax
        R.push((R.ecx >>> 0)); // 5c3b80: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5c3b81: mov ecx, dword ptr [esp + 0x28]
        R.call(0x5c4040, { n: 3, thisEcx: true, calleeClean: true }); // 5c3b85: call 0x5c4040
        pc = 0x5c3b8a; continue;
      case 0x5c3b8a:
        R.ebx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 5c3b8a: mov ebx, dword ptr [esp + 0x44]
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 5c3b8e: add ebp, 4
        pc = 0x5c3b96; continue; // 5c3b91: jmp 0x5c3b96
      case 0x5c3b93:
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 5c3b93: add ebp, 4
        pc = 0x5c3b96; continue;
      case 0x5c3b96:
        R.sub((R.ebp >>> 0), R.m.u32(((R.esp + 0x40) | 0) >>> 0), 32); // 5c3b96: cmp ebp, dword ptr [esp + 0x40]
        if (R.cf) { pc = 0x5c390f; continue; } // 5c3b9a: jb 0x5c390f
        pc = 0x5c3ba0; continue;
      case 0x5c3ba0:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5c3ba0: mov eax, dword ptr [esp + 0x38]
        R.ebx = (R.add((R.ebx >>> 0), 0x48, 32)) | 0; // 5c3ba4: add ebx, 0x48
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5c3ba7: dec eax
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.ebx >>> 0)); // 5c3ba8: mov dword ptr [esp + 0x44], ebx
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 5c3bac: mov dword ptr [esp + 0x38], eax
        if (!R.zf) { pc = 0x5c37e5; continue; } // 5c3bb0: jne 0x5c37e5
        pc = 0x5c3bb6; continue;
      case 0x5c3bb6:
        R.ecx = (R.m.u32(((R.esp + 0xc0) | 0) >>> 0)) | 0; // 5c3bb6: mov ecx, dword ptr [esp + 0xc0]
        R.edi = (R.pop()) | 0; // 5c3bbd: pop edi
        R.esi = (R.pop()) | 0; // 5c3bbe: pop esi
        R.ebp = (R.pop()) | 0; // 5c3bbf: pop ebp
        R.ebx = (R.pop()) | 0; // 5c3bc0: pop ebx
        /* fs */ // 5c3bc1: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xbc, 32)) | 0; // 5c3bc8: add esp, 0xbc
        return R.ret(3); // 5c3bce: ret 0xc
      default: throw new Error(`f_5c3040: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
