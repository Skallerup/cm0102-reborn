// 0x8c3310 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf560=1tc, 54a110=0t, 68d020=0t, 68d040=0t, 68d1b0=0t, 8c41c0=4tc, 8c47d0=1tc, 8c6220=3tc, 8cb9a0=2tc, 8cee70=2tc, 8e05d0=2c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8c3310(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8c3310;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8c3310:
        R.push(0xffffffff); // 8c3310: push -1
        R.push(0x963c10); // 8c3312: push 0x963c10
        R.eax = (0) | 0; // 8c3317: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 8c331d: push eax
        /* fs */ // 8c331e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x18, 32)) | 0; // 8c3325: sub esp, 0x18
        R.push((R.ebp >>> 0)); // 8c3328: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 8c3329: mov ebp, ecx
        R.push((R.esi >>> 0)); // 8c332b: push esi
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 8c332c: lea ecx, [esp + 8]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 8c3330: call 0x54a110
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 8c3335: mov eax, dword ptr [esp + 0x34]
        R.esi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 8c3339: mov esi, dword ptr [esp + 0x30]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c333d: test eax, eax
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x0); // 8c333f: mov dword ptr [esp + 0x28], 0
        R.ecx = ((R.ecx & 0xffffff00) | (((0xe) & 0xff) << 0)) | 0; // 8c3347: mov cl, 0xe
        if (R.zf) { pc = 0x8c3367; continue; } // 8c3349: je 0x8c3367
        pc = 0x8c334b; continue;
      case 0x8c334b:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c334b: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8c334d: mov edx, dword ptr [esi + 8]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 8c3350: cmp eax, edx
        if (!R.zf) { pc = 0x8c3367; continue; } // 8c3352: jne 0x8c3367
        pc = 0x8c3354; continue;
      case 0x8c3354:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c3354: mov al, byte ptr [esi + 0x2c]
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 8c3357: cmp al, 0xb
        if (!R.zf) { pc = 0x8c3361; continue; } // 8c3359: jne 0x8c3361
        pc = 0x8c335b; continue;
      case 0x8c335b:
        R.m.w8(((R.esi + 0x2c) | 0) >>> 0, 0xd); // 8c335b: mov byte ptr [esi + 0x2c], 0xd
        pc = 0x8c337b; continue; // 8c335f: jmp 0x8c337b
      case 0x8c3361:
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 8c3361: cmp al, 0xc
        if (!R.zf) { pc = 0x8c337b; continue; } // 8c3363: jne 0x8c337b
        pc = 0x8c3365; continue;
      case 0x8c3365:
        pc = 0x8c3378; continue; // 8c3365: jmp 0x8c3378
      case 0x8c3367:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c3367: mov al, byte ptr [esi + 0x2c]
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 8c336a: cmp al, 0xb
        if (!R.zf) { pc = 0x8c3374; continue; } // 8c336c: jne 0x8c3374
        pc = 0x8c336e; continue;
      case 0x8c336e:
        R.m.w8(((R.esi + 0x2c) | 0) >>> 0, 0xc); // 8c336e: mov byte ptr [esi + 0x2c], 0xc
        pc = 0x8c337b; continue; // 8c3372: jmp 0x8c337b
      case 0x8c3374:
        R.sub(((R.eax >>> 0) & 0xff), 0xd, 8); // 8c3374: cmp al, 0xd
        if (!R.zf) { pc = 0x8c337b; continue; } // 8c3376: jne 0x8c337b
        pc = 0x8c3378; continue;
      case 0x8c3378:
        R.m.w8(((R.esi + 0x2c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8c3378: mov byte ptr [esi + 0x2c], cl
        pc = 0x8c337b; continue;
      case 0x8c337b:
        R.sub(R.m.u8(((R.esi + 0x2c) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 8c337b: cmp byte ptr [esi + 0x2c], cl
        if (!R.zf) { pc = 0x8c34c5; continue; } // 8c337e: jne 0x8c34c5
        pc = 0x8c3384; continue;
      case 0x8c3384:
        R.logic(R.m.u8(((R.esi + 0x30) | 0) >>> 0) & 0xf, 8); // 8c3384: test byte ptr [esi + 0x30], 0xf
        if (R.zf) { pc = 0x8c34b9; continue; } // 8c3388: je 0x8c34b9
        pc = 0x8c338e; continue;
      case 0x8c338e:
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 8c338e: lea ecx, [esp + 8]
        R.push((R.ecx >>> 0)); // 8c3392: push ecx
        R.push((R.esi >>> 0)); // 8c3393: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c3394: mov ecx, ebp
        R.call(0x8cee70, { n: 2, thisEcx: true, calleeClean: true }); // 8c3396: call 0x8cee70
        R.eax = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 8c339b: mov eax, dword ptr [0xae2c90]
        R.edx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 8c33a0: mov edx, dword ptr [0xae2c94]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8c33a6: mov dword ptr [esp + 0x10], eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8c33aa: mov cx, word ptr [esp + 0x12]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 8c33af: mov dword ptr [esp + 0x14], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8c33b3: mov dx, word ptr [esp + 0xa]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 8c33b8: cmp cx, dx
        if (R.cf) { pc = 0x8c33d7; continue; } // 8c33bb: jb 0x8c33d7
        pc = 0x8c33bd; continue;
      case 0x8c33bd:
        if (!R.cBE) { pc = 0x8c34b9; continue; } // 8c33bd: ja 0x8c34b9
        pc = 0x8c33c3; continue;
      case 0x8c33c3:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 8c33c3: xor ecx, ecx
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x8) | 0) >>> 0), 16); // 8c33c5: cmp ax, word ptr [esp + 8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 8c33ca: setl cl
        R.eax = ((R.ecx >>> 0)) | 0; // 8c33cd: mov eax, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c33cf: test eax, eax
        if (R.zf) { pc = 0x8c34b9; continue; } // 8c33d1: je 0x8c34b9
        pc = 0x8c33d7; continue;
      case 0x8c33d7:
        R.push((R.edi >>> 0)); // 8c33d7: push edi
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8c33d8: lea ecx, [esp + 0x14]
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 8c33dc: call 0x68d020
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c33e1: mov eax, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c33e4: mov ecx, dword ptr [0xae23bc]
        R.push(0x0); // 8c33ea: push 0
        R.push(0x0); // 8c33ec: push 0
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c33ee: lea edx, [eax + eax*4]
        R.push((R.esi >>> 0)); // 8c33f1: push esi
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, 0x1); // 8c33f2: mov byte ptr [esp + 0x38], 1
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8c33f7: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c33fa: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8c33fd: lea edx, [ecx + eax*2]
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c3400: mov ecx, ebp
        R.push((R.edx >>> 0)); // 8c3402: push edx
        R.call(0x8c41c0, { n: 4, thisEcx: true, calleeClean: true }); // 8c3403: call 0x8c41c0
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c3408: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c340b: test eax, eax
        if (R.zf) { pc = 0x8c346e; continue; } // 8c340d: je 0x8c346e
        pc = 0x8c340f; continue;
      case 0x8c340f:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8c340f: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8c3412: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c3415: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c3418: call 0x68d1b0
        R.edi = ((R.eax >>> 0)) | 0; // 8c341d: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8c341f: test edi, edi
        if (R.zf) { pc = 0x8c346e; continue; } // 8c3421: je 0x8c346e
        pc = 0x8c3423; continue;
      case 0x8c3423:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8c3423: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c3425: mov ecx, dword ptr [0xae23bc]
        R.push(0x0); // 8c342b: push 0
        R.push(0x0); // 8c342d: push 0
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c342f: lea edx, [eax + eax*4]
        R.push((R.esi >>> 0)); // 8c3432: push esi
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8c3433: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c3436: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8c3439: lea edx, [ecx + eax*2]
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c343c: mov ecx, ebp
        R.push((R.edx >>> 0)); // 8c343e: push edx
        R.call(0x8c41c0, { n: 4, thisEcx: true, calleeClean: true }); // 8c343f: call 0x8c41c0
        R.edi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8c3444: mov edi, dword ptr [edi]
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c3446: mov edx, dword ptr [0xae23bc]
        R.eax = (((R.edi + R.edi * 4) | 0)) | 0; // 8c344c: lea eax, [edi + edi*4]
        R.eax = (((R.edi + R.eax * 2) | 0)) | 0; // 8c344f: lea eax, [edi + eax*2]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c3452: lea ecx, [eax + eax*4]
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 8c3455: lea eax, [edx + ecx*2]
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c3458: mov ecx, ebp
        R.push((R.eax >>> 0)); // 8c345a: push eax
        R.call(0x8c47d0, { n: 1, thisEcx: true, calleeClean: true }); // 8c345b: call 0x8c47d0
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c3460: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c3463: call 0x68d1b0
        R.edi = ((R.eax >>> 0)) | 0; // 8c3468: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8c346a: test edi, edi
        if (!R.zf) { pc = 0x8c3423; continue; } // 8c346c: jne 0x8c3423
        pc = 0x8c346e; continue;
      case 0x8c346e:
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8c346e: lea ecx, [esp + 0x14]
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, 0x0); // 8c3472: mov byte ptr [esp + 0x2c], 0
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 8c3477: call 0x68d040
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c347c: mov ecx, dword ptr [esi + 0xc]
        R.push((R.ecx >>> 0)); // 8c347f: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c3480: mov ecx, dword ptr [0xae1050]
        R.call(0x4cf560, { n: 1, thisEcx: true, calleeClean: true }); // 8c3486: call 0x4cf560
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 8c348b: lea edx, [esp + 0xc]
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c348f: mov ecx, ebp
        R.push((R.edx >>> 0)); // 8c3491: push edx
        R.push((R.esi >>> 0)); // 8c3492: push esi
        R.call(0x8e05d0, { n: 2, thisEcx: false, calleeClean: true }); // 8c3493: call 0x8e05d0
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 8c3498: lea eax, [esp + 0xc]
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c349c: mov ecx, ebp
        R.push((R.eax >>> 0)); // 8c349e: push eax
        R.push((R.esi >>> 0)); // 8c349f: push esi
        R.call(0x8cb9a0, { n: 2, thisEcx: true, calleeClean: true }); // 8c34a0: call 0x8cb9a0
        R.edi = (R.pop()) | 0; // 8c34a5: pop edi
        R.esi = (R.pop()) | 0; // 8c34a6: pop esi
        R.ebp = (R.pop()) | 0; // 8c34a7: pop ebp
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8c34a8: mov ecx, dword ptr [esp + 0x18]
        /* fs */ // 8c34ac: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8c34b3: add esp, 0x24
        return R.ret(2); // 8c34b6: ret 8
      case 0x8c34b9:
        R.push(0x1); // 8c34b9: push 1
        R.push(0x0); // 8c34bb: push 0
        R.push((R.esi >>> 0)); // 8c34bd: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c34be: mov ecx, ebp
        R.call(0x8c6220, { n: 3, thisEcx: true, calleeClean: true }); // 8c34c0: call 0x8c6220
        pc = 0x8c34c5; continue;
      case 0x8c34c5:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8c34c5: mov ecx, dword ptr [esp + 0x20]
        R.esi = (R.pop()) | 0; // 8c34c9: pop esi
        R.ebp = (R.pop()) | 0; // 8c34ca: pop ebp
        /* fs */ // 8c34cb: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8c34d2: add esp, 0x24
        return R.ret(2); // 8c34d5: ret 8
      default: throw new Error(`f_8c3310: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
