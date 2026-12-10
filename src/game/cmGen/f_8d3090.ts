// 0x8d3090 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4486c0=2c, 4cf5a0=1tc, 53b620=1, 5409b0=1, 54a110=0t, 68d1b0=0t, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 8d0bb0=2c, 8d1130=4tc, 8e7a70=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8d3090(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8d3090;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8d3090:
        R.push(0xffffffff); // 8d3090: push -1
        R.push(0x9642c6); // 8d3092: push 0x9642c6
        R.eax = (0) | 0; // 8d3097: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 8d309d: push eax
        /* fs */ // 8d309e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x16c, 32)) | 0; // 8d30a5: sub esp, 0x16c
        R.push((R.ebx >>> 0)); // 8d30ab: push ebx
        R.push((R.ebp >>> 0)); // 8d30ac: push ebp
        R.push((R.esi >>> 0)); // 8d30ad: push esi
        R.push((R.edi >>> 0)); // 8d30ae: push edi
        R.edi = (R.m.u32(((R.esp + 0x18c) | 0) >>> 0)) | 0; // 8d30af: mov edi, dword ptr [esp + 0x18c]
        R.ebp = ((R.ecx >>> 0)) | 0; // 8d30b6: mov ebp, ecx
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0x0); // 8d30b8: mov byte ptr [esp + 0x11], 0
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 8d30bd: mov eax, dword ptr [edi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8d30c0: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8d30c3: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8d30c6: mov ecx, dword ptr [0xae1050]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8d30cc: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8d30cf: mov eax, dword ptr [0xae23bc]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 8d30d4: lea esi, [eax + edx*2]
        R.push((R.esi >>> 0)); // 8d30d7: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8d30d8: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d30dd: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8d30df: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8d3109; continue; } // 8d30e4: je 0x8d3109
        pc = 0x8d30e6; continue;
      case 0x8d30e6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d30e6: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8d30e9: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 8d30ec: cmp cl, 5
        if (R.zf) { pc = 0x8d3109; continue; } // 8d30ef: je 0x8d3109
        pc = 0x8d30f1; continue;
      case 0x8d30f1:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8d30f1: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8d30f4: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8d30fa: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8d30fd: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d3100: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d3102: add ecx, eax
        R.ebx = (((R.ecx + R.edx * 4) | 0)) | 0; // 8d3104: lea ebx, [ecx + edx*4]
        pc = 0x8d310b; continue; // 8d3107: jmp 0x8d310b
      case 0x8d3109:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 8d3109: xor ebx, ebx
        pc = 0x8d310b; continue;
      case 0x8d310b:
        R.edx = (((R.esp + 0x104) | 0)) | 0; // 8d310b: lea edx, [esp + 0x104]
        R.push(0x1e); // 8d3112: push 0x1e
        R.push((R.edx >>> 0)); // 8d3114: push edx
        R.push(0x3e); // 8d3115: push 0x3e
        R.push((R.edi >>> 0)); // 8d3117: push edi
        R.ecx = ((R.ebp >>> 0)) | 0; // 8d3118: mov ecx, ebp
        R.m.w8(((R.esp + 0x22) | 0) >>> 0, 0x0); // 8d311a: mov byte ptr [esp + 0x22], 0
        R.call(0x8d1130, { n: 4, thisEcx: true, calleeClean: true }); // 8d311f: call 0x8d1130
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8d3124: test al, al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8d3126: mov byte ptr [esp + 0x13], al
        if (R.zf) { pc = 0x8d34fb; continue; } // 8d312a: je 0x8d34fb
        pc = 0x8d3130; continue;
      case 0x8d3130:
        R.push(0x0); // 8d3130: push 0
        R.push(0xfa0); // 8d3132: push 0xfa0
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 8d3137: lea ecx, [esp + 0x2c]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 8d313b: call 0x77bbe0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8d3140: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8d3142: lea ecx, [esp + 0x24]
        R.push((R.eax >>> 0)); // 8d3146: push eax
        R.push(0x0); // 8d3147: push 0
        R.m.w32(((R.esp + 0x18c) | 0) >>> 0, 0x0); // 8d3149: mov dword ptr [esp + 0x18c], 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d3154: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8d3159: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8d315c: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8d315f: lea ecx, [esp + 0x24]
        R.push((R.edx >>> 0)); // 8d3163: push edx
        R.push(0x1); // 8d3164: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d3166: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8d316b: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 8d316e: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 8d3171: push ecx
        R.push(0x2); // 8d3172: push 2
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 8d3174: lea ecx, [esp + 0x2c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d3178: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8d317d: mov edx, dword ptr [esi + 0xc]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8d3180: lea ecx, [esp + 0x24]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 8d3184: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 8d3187: push eax
        R.push(0x3); // 8d3188: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d318a: call 0x785790
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 8d318f: mov ecx, dword ptr [edi + 8]
        R.push((R.ecx >>> 0)); // 8d3192: push ecx
        R.push(0x4); // 8d3193: push 4
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 8d3195: lea ecx, [esp + 0x2c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d3199: call 0x785790
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 8d319e: test ebx, ebx
        if (R.zf) { pc = 0x8d31a6; continue; } // 8d31a0: je 0x8d31a6
        pc = 0x8d31a2; continue;
      case 0x8d31a2:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8d31a2: mov eax, dword ptr [ebx]
        pc = 0x8d31a9; continue; // 8d31a4: jmp 0x8d31a9
      case 0x8d31a6:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 8d31a6: or eax, 0xffffffff
        pc = 0x8d31a9; continue;
      case 0x8d31a9:
        R.push((R.eax >>> 0)); // 8d31a9: push eax
        R.push(0x5); // 8d31aa: push 5
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 8d31ac: lea ecx, [esp + 0x2c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d31b0: call 0x785790
        R.edx = (R.m.u32(((R.edi + 0x20) | 0) >>> 0)) | 0; // 8d31b5: mov edx, dword ptr [edi + 0x20]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8d31b8: lea ecx, [esp + 0x24]
        R.push((R.edx >>> 0)); // 8d31bc: push edx
        R.push(0x6); // 8d31bd: push 6
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d31bf: call 0x785790
        R.eax = (R.m.u32(((R.edi + 0x24) | 0) >>> 0)) | 0; // 8d31c4: mov eax, dword ptr [edi + 0x24]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8d31c7: lea ecx, [esp + 0x24]
        R.push((R.eax >>> 0)); // 8d31cb: push eax
        R.push(0x7); // 8d31cc: push 7
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d31ce: call 0x785790
        R.ecx = (R.m.u32(((R.edi + 0x1b) | 0) >>> 0)) | 0; // 8d31d3: mov ecx, dword ptr [edi + 0x1b]
        R.push((R.ecx >>> 0)); // 8d31d6: push ecx
        R.push(0x8); // 8d31d7: push 8
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 8d31d9: lea ecx, [esp + 0x2c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d31dd: call 0x785790
        R.edx = (((R.m.u8(((R.edi + 0x2c) | 0) >>> 0)) << 24 >> 24)) | 0; // 8d31e2: movsx edx, byte ptr [edi + 0x2c]
        R.push((R.edx >>> 0)); // 8d31e6: push edx
        R.push(0x9); // 8d31e7: push 9
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 8d31e9: lea ecx, [esp + 0x2c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d31ed: call 0x785790
        R.push(0x1); // 8d31f2: push 1
        R.push(0x0); // 8d31f4: push 0
        R.push(0x1); // 8d31f6: push 1
        R.push(0x0); // 8d31f8: push 0
        R.ecx = ((R.edi >>> 0)) | 0; // 8d31fa: mov ecx, edi
        R.call(0x8e7a70, { n: 4, thisEcx: true, calleeClean: true }); // 8d31fc: call 0x8e7a70
        R.push((R.eax >>> 0)); // 8d3201: push eax
        R.push(0xa); // 8d3202: push 0xa
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 8d3204: lea ecx, [esp + 0x2c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d3208: call 0x785790
        R.eax = (((R.m.u8(((R.edi + 0x2f) | 0) >>> 0)) << 24 >> 24)) | 0; // 8d320d: movsx eax, byte ptr [edi + 0x2f]
        R.push((R.eax >>> 0)); // 8d3211: push eax
        R.push(0xb); // 8d3212: push 0xb
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 8d3214: lea ecx, [esp + 0x2c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d3218: call 0x785790
        R.ecx = (R.m.u32(((R.edi + 0x31) | 0) >>> 0)) | 0; // 8d321d: mov ecx, dword ptr [edi + 0x31]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xf, 32)) | 0; // 8d3220: and ecx, 0xf
        R.push((R.ecx >>> 0)); // 8d3223: push ecx
        R.push(0xe); // 8d3224: push 0xe
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 8d3226: lea ecx, [esp + 0x2c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d322a: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d322f: mov al, byte ptr [edi + 0x2f]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8d3232: test al, al
        if (R.zf) { pc = 0x8d3304; continue; } // 8d3234: je 0x8d3304
        pc = 0x8d323a; continue;
      case 0x8d323a:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 8d323a: test ebx, ebx
        if (R.zf) { pc = 0x8d3304; continue; } // 8d323c: je 0x8d3304
        pc = 0x8d3242; continue;
      case 0x8d3242:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d3242: mov dl, byte ptr [esi + 0x3d]
        R.push((R.edx >>> 0)); // 8d3245: push edx
        R.call(0x53b620, { n: 1, thisEcx: false, calleeClean: false }); // 8d3246: call 0x53b620
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8d324b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d324e: test eax, eax
        if (R.zf) { pc = 0x8d3304; continue; } // 8d3250: je 0x8d3304
        pc = 0x8d3256; continue;
      case 0x8d3256:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8d3256: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8d325c: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8d325d: call 0x4cf5a0
        R.ebx = ((R.eax >>> 0)) | 0; // 8d3262: mov ebx, eax
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 8d3264: test ebx, ebx
        if (R.zf) { pc = 0x8d32dd; continue; } // 8d3266: je 0x8d32dd
        pc = 0x8d3268; continue;
      case 0x8d3268:
        R.ecx = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 8d3268: mov ecx, dword ptr [0xae2c90]
        R.eax = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 8d326e: mov eax, dword ptr [0xae2c94]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 8d3273: mov dword ptr [esp + 0x14], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x16) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8d3277: mov dx, word ptr [esp + 0x16]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 8d327c: mov dword ptr [esp + 0x18], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x2f) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8d3280: mov ax, word ptr [ebx + 0x2f]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 8d3284: cmp dx, ax
        if (R.cf) { pc = 0x8d3298; continue; } // 8d3287: jb 0x8d3298
        pc = 0x8d3289; continue;
      case 0x8d3289:
        if (!R.cBE) { pc = 0x8d32b4; continue; } // 8d3289: ja 0x8d32b4
        pc = 0x8d328b; continue;
      case 0x8d328b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d328b: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.ebx + 0x2d) | 0) >>> 0), 16); // 8d328d: cmp cx, word ptr [ebx + 0x2d]
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 8d3291: setl al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d3294: test eax, eax
        if (R.zf) { pc = 0x8d32b4; continue; } // 8d3296: je 0x8d32b4
        pc = 0x8d3298; continue;
      case 0x8d3298:
        R.ecx = (((R.m.u16(((R.ebx + 0x2d) | 0) >>> 0)) << 16 >> 16)) | 0; // 8d3298: movsx ecx, word ptr [ebx + 0x2d]
        R.push((R.ecx >>> 0)); // 8d329c: push ecx
        R.push(0xc); // 8d329d: push 0xc
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 8d329f: lea ecx, [esp + 0x2c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d32a3: call 0x785790
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x2f) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8d32a8: mov ax, word ptr [ebx + 0x2f]
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 8d32ac: and eax, 0xffff
        R.push((R.eax >>> 0)); // 8d32b1: push eax
        pc = 0x8d32c3; continue; // 8d32b2: jmp 0x8d32c3
      case 0x8d32b4:
        R.push(0x0); // 8d32b4: push 0
        R.push(0xc); // 8d32b6: push 0xc
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 8d32b8: lea ecx, [esp + 0x2c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d32bc: call 0x785790
        R.push(0x0); // 8d32c1: push 0
        pc = 0x8d32c3; continue;
      case 0x8d32c3:
        R.push(0xd); // 8d32c3: push 0xd
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 8d32c5: lea ecx, [esp + 0x2c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d32c9: call 0x785790
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d32ce: mov dl, byte ptr [ebx + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.shl(((R.edx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 8d32d1: shl dl, 2
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8d32d4: movsx eax, dl
        R.eax = (R.sar((R.eax >>> 0), 0x2, 32)) | 0; // 8d32d7: sar eax, 2
        R.push((R.eax >>> 0)); // 8d32da: push eax
        pc = 0x8d32f9; continue; // 8d32db: jmp 0x8d32f9
      case 0x8d32dd:
        R.push(0x0); // 8d32dd: push 0
        R.push(0xc); // 8d32df: push 0xc
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 8d32e1: lea ecx, [esp + 0x2c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d32e5: call 0x785790
        R.push(0x0); // 8d32ea: push 0
        R.push(0xd); // 8d32ec: push 0xd
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 8d32ee: lea ecx, [esp + 0x2c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d32f2: call 0x785790
        R.push(0x0); // 8d32f7: push 0
        pc = 0x8d32f9; continue;
      case 0x8d32f9:
        R.push(0xf); // 8d32f9: push 0xf
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 8d32fb: lea ecx, [esp + 0x2c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d32ff: call 0x785790
        pc = 0x8d3304; continue;
      case 0x8d3304:
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8d3304: mov eax, dword ptr [edi + 4]
        R.ebx = ((R.ebx & 0xffffff00) | (((0x18) & 0xff) << 0)) | 0; // 8d3307: mov bl, 0x18
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d3309: test eax, eax
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8d330b: mov byte ptr [esp + 0x14], bl
        if (R.zf) { pc = 0x8d33b5; continue; } // 8d330f: je 0x8d33b5
        pc = 0x8d3315; continue;
      case 0x8d3315:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8d3315: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8d3318: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8d331b: mov ecx, dword ptr [edi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8d331e: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d3323: test eax, eax
        if (R.zf) { pc = 0x8d33b5; continue; } // 8d3325: je 0x8d33b5
        pc = 0x8d332b; continue;
      case 0x8d332b:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8d332b: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8d332d: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8d3333: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8d3336: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8d3339: lea eax, [eax + eax*4]
        R.esi = (((R.ecx + R.eax * 2) | 0)) | 0; // 8d333c: lea esi, [ecx + eax*2]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d333f: mov al, byte ptr [esp + 0x11]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 8d3343: cmp al, 3
        if (!R.cL) { pc = 0x8d3397; continue; } // 8d3345: jge 0x8d3397
        pc = 0x8d3347; continue;
      case 0x8d3347:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8d3347: mov edx, dword ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8d3349: mov al, bl
        R.push((R.edx >>> 0)); // 8d334b: push edx
        R.push((R.eax >>> 0)); // 8d334c: push eax
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 8d334d: lea ecx, [esp + 0x2c]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8d3351: inc bl
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d3353: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8d3358: mov ecx, dword ptr [esi + 4]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8d335b: mov al, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8d335d: inc bl
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8d335f: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8d3362: lea ecx, [esp + 0x24]
        R.push((R.edx >>> 0)); // 8d3366: push edx
        R.push((R.eax >>> 0)); // 8d3367: push eax
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d3368: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8d336d: mov ecx, dword ptr [esi + 8]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8d3370: mov al, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8d3372: inc bl
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8d3374: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8d3377: lea ecx, [esp + 0x24]
        R.push((R.edx >>> 0)); // 8d337b: push edx
        R.push((R.eax >>> 0)); // 8d337c: push eax
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d337d: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8d3382: mov ecx, dword ptr [esi + 0xc]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8d3385: mov al, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8d3387: inc bl
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8d3389: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8d338c: lea ecx, [esp + 0x24]
        R.push((R.edx >>> 0)); // 8d3390: push edx
        R.push((R.eax >>> 0)); // 8d3391: push eax
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d3392: call 0x785790
        pc = 0x8d3397; continue;
      case 0x8d3397:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d3397: mov dl, byte ptr [esp + 0x11]
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8d339b: mov ecx, dword ptr [edi + 4]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8d339e: inc dl
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8d33a0: mov byte ptr [esp + 0x11], dl
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8d33a4: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d33a9: test eax, eax
        if (!R.zf) { pc = 0x8d332b; continue; } // 8d33ab: jne 0x8d332b
        pc = 0x8d33b1; continue;
      case 0x8d33b1:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8d33b1: mov byte ptr [esp + 0x14], bl
        pc = 0x8d33b5; continue;
      case 0x8d33b5:
        R.eax = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 8d33b5: movsx eax, byte ptr [esp + 0x11]
        R.push((R.eax >>> 0)); // 8d33ba: push eax
        R.push(0x17); // 8d33bb: push 0x17
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 8d33bd: lea ecx, [esp + 0x2c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d33c1: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 8d33c6: mov eax, dword ptr [esi + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d33c9: test eax, eax
        if (R.zf) { pc = 0x8d33ef; continue; } // 8d33cb: je 0x8d33ef
        pc = 0x8d33cd; continue;
      case 0x8d33cd:
        R.push((R.eax >>> 0)); // 8d33cd: push eax
        R.call(0x5409b0, { n: 1, thisEcx: false, calleeClean: false }); // 8d33ce: call 0x5409b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8d33d3: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d33d6: test eax, eax
        if (R.zf) { pc = 0x8d33ef; continue; } // 8d33d8: je 0x8d33ef
        pc = 0x8d33da; continue;
      case 0x8d33da:
        R.ecx = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 8d33da: mov ecx, dword ptr [esi + 0x24]
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 8d33dd: mov bl, 1
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8d33df: mov edx, dword ptr [ecx]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8d33e1: lea ecx, [esp + 0x24]
        R.push((R.edx >>> 0)); // 8d33e5: push edx
        R.push(0x11); // 8d33e6: push 0x11
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d33e8: call 0x785790
        pc = 0x8d3400; continue; // 8d33ed: jmp 0x8d3400
      case 0x8d33ef:
        R.push(0xffffffff); // 8d33ef: push -1
        R.push(0x11); // 8d33f1: push 0x11
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 8d33f3: lea ecx, [esp + 0x2c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d33f7: call 0x785790
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d33fc: mov bl, byte ptr [esp + 0x12]
        pc = 0x8d3400; continue;
      case 0x8d3400:
        R.ecx = (R.m.u32(((0xad9dac) | 0) >>> 0)) | 0; // 8d3400: mov ecx, dword ptr [0xad9dac]
        R.push(0x1); // 8d3406: push 1
        R.push((R.edi >>> 0)); // 8d3408: push edi
        R.call(0x4486c0, { n: 2, thisEcx: false, calleeClean: true }); // 8d3409: call 0x4486c0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8d340e: test al, al
        if (R.zf) { pc = 0x8d3415; continue; } // 8d3410: je 0x8d3415
        pc = 0x8d3412; continue;
      case 0x8d3412:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) | 0x2, 8)) & 0xff) << 0)) | 0; // 8d3412: or bl, 2
        pc = 0x8d3415; continue;
      case 0x8d3415:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8d3415: movsx eax, bl
        R.push((R.eax >>> 0)); // 8d3418: push eax
        R.push(0x10); // 8d3419: push 0x10
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 8d341b: lea ecx, [esp + 0x2c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d341f: call 0x785790
        R.ecx = (((R.m.u8(((R.edi + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 8d3424: movsx ecx, byte ptr [edi + 0x11]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8d3428: mov edx, dword ptr [esp + 0x14]
        R.push((R.ecx >>> 0)); // 8d342c: push ecx
        R.push((R.edx >>> 0)); // 8d342d: push edx
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 8d342e: lea ecx, [esp + 0x2c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d3432: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d3437: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8d343b: test al, al
        if (R.cLE) { pc = 0x8d3462; continue; } // 8d343d: jle 0x8d3462
        pc = 0x8d343f; continue;
      case 0x8d343f:
        R.esi = (((R.esp + 0x104) | 0)) | 0; // 8d343f: lea esi, [esp + 0x104]
        R.ebx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8d3446: movsx ebx, al
        pc = 0x8d3449; continue;
      case 0x8d3449:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8d3449: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8d344b: lea ecx, [esp + 0x24]
        R.push((R.eax >>> 0)); // 8d344f: push eax
        R.push((R.ecx >>> 0)); // 8d3450: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8d3451: mov ecx, dword ptr [0xb7431c]
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 8d3457: call 0x7861e0
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 8d345c: add esi, 4
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 8d345f: dec ebx
        if (!R.zf) { pc = 0x8d3449; continue; } // 8d3460: jne 0x8d3449
        pc = 0x8d3462; continue;
      case 0x8d3462:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d3462: mov al, byte ptr [edi + 0x2f]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8d3465: test al, al
        if (R.zf) { pc = 0x8d34fb; continue; } // 8d3467: je 0x8d34fb
        pc = 0x8d346d; continue;
      case 0x8d346d:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d346d: mov dl, byte ptr [edi + 0x30]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 8d3470: and dl, 0xf
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 8d3473: cmp dl, 5
        if (!R.zf) { pc = 0x8d34ee; continue; } // 8d3476: jne 0x8d34ee
        pc = 0x8d3478; continue;
      case 0x8d3478:
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8d3478: lea ecx, [esp + 0x14]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 8d347c: call 0x54a110
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 8d3481: lea eax, [esp + 0x14]
        R.push(0x0); // 8d3485: push 0
        R.push((R.eax >>> 0)); // 8d3487: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 8d3488: mov ecx, ebp
        R.m.w8(((R.esp + 0x18c) | 0) >>> 0, 0x1); // 8d348a: mov byte ptr [esp + 0x18c], 1
        R.call(0x8d0bb0, { n: 2, thisEcx: false, calleeClean: true }); // 8d3492: call 0x8d0bb0
        R.eax = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 8d3497: mov eax, dword ptr [0xae2c90]
        R.ecx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 8d349c: mov ecx, dword ptr [0xae2c94]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 8d34a2: mov dword ptr [esp + 0x1c], eax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8d34a6: mov dx, word ptr [esp + 0x1e]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x16) | 0) >>> 0), 16); // 8d34ab: cmp dx, word ptr [esp + 0x16]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 8d34b0: mov dword ptr [esp + 0x20], ecx
        if (!R.zf) { pc = 0x8d34c1; continue; } // 8d34b4: jne 0x8d34c1
        pc = 0x8d34b6; continue;
      case 0x8d34b6:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x14) | 0) >>> 0), 16); // 8d34b6: cmp ax, word ptr [esp + 0x14]
        if (!R.zf) { pc = 0x8d34c1; continue; } // 8d34bb: jne 0x8d34c1
        pc = 0x8d34bd; continue;
      case 0x8d34bd:
        R.push(0x0); // 8d34bd: push 0
        pc = 0x8d34c3; continue; // 8d34bf: jmp 0x8d34c3
      case 0x8d34c1:
        R.push(0x5); // 8d34c1: push 5
        pc = 0x8d34c3; continue;
      case 0x8d34c3:
        R.push(0x12); // 8d34c3: push 0x12
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 8d34c5: lea ecx, [esp + 0x2c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d34c9: call 0x785790
        R.eax = (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) << 16 >> 16)) | 0; // 8d34ce: movsx eax, word ptr [esp + 0x14]
        R.push((R.eax >>> 0)); // 8d34d3: push eax
        R.push(0xc); // 8d34d4: push 0xc
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 8d34d6: lea ecx, [esp + 0x2c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d34da: call 0x785790
        R.ecx = (R.m.u32(((R.esp + 0x16) | 0) >>> 0)) | 0; // 8d34df: mov ecx, dword ptr [esp + 0x16]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 8d34e3: and ecx, 0xffff
        R.push((R.ecx >>> 0)); // 8d34e9: push ecx
        R.push(0xd); // 8d34ea: push 0xd
        pc = 0x8d34f2; continue; // 8d34ec: jmp 0x8d34f2
      case 0x8d34ee:
        R.push(0x3); // 8d34ee: push 3
        R.push(0x12); // 8d34f0: push 0x12
        pc = 0x8d34f2; continue;
      case 0x8d34f2:
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 8d34f2: lea ecx, [esp + 0x2c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d34f6: call 0x785790
        pc = 0x8d34fb; continue;
      case 0x8d34fb:
        R.ecx = (R.m.u32(((R.esp + 0x17c) | 0) >>> 0)) | 0; // 8d34fb: mov ecx, dword ptr [esp + 0x17c]
        R.edi = (R.pop()) | 0; // 8d3502: pop edi
        R.esi = (R.pop()) | 0; // 8d3503: pop esi
        R.ebp = (R.pop()) | 0; // 8d3504: pop ebp
        R.ebx = (R.pop()) | 0; // 8d3505: pop ebx
        /* fs */ // 8d3506: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x178, 32)) | 0; // 8d350d: add esp, 0x178
        return R.ret(1); // 8d3513: ret 4
      default: throw new Error(`f_8d3090: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
