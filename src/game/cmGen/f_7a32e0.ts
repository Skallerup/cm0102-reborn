// 0x7a32e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 946fa0=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7a32e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7a32e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7a32e0:
        R.push((R.esi >>> 0)); // 7a32e0: push esi
        R.esi = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 7a32e1: mov esi, dword ptr [esp + 8]
        R.push(0x4); // 7a32e5: push 4
        R.push(0xa6b840); // 7a32e7: push 0xa6b840
        R.push((R.esi >>> 0)); // 7a32ec: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a32ed: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a32f2: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a32f5: test eax, eax
        if (!R.zf) { pc = 0x7a32fd; continue; } // 7a32f7: jne 0x7a32fd
        pc = 0x7a32f9; continue;
      case 0x7a32f9:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7a32f9: xor al, al
        R.esi = (R.pop()) | 0; // 7a32fb: pop esi
        return R.ret(0); // 7a32fc: ret 
      case 0x7a32fd:
        R.push(0x3); // 7a32fd: push 3
        R.push(0xa6b83c); // 7a32ff: push 0xa6b83c
        R.push((R.esi >>> 0)); // 7a3304: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a3305: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a330a: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a330d: test eax, eax
        if (!R.zf) { pc = 0x7a3315; continue; } // 7a330f: jne 0x7a3315
        pc = 0x7a3311; continue;
      case 0x7a3311:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7a3311: mov al, 1
        R.esi = (R.pop()) | 0; // 7a3313: pop esi
        return R.ret(0); // 7a3314: ret 
      case 0x7a3315:
        R.push(0x5); // 7a3315: push 5
        R.push(0xa6b834); // 7a3317: push 0xa6b834
        R.push((R.esi >>> 0)); // 7a331c: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a331d: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a3322: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a3325: test eax, eax
        if (!R.zf) { pc = 0x7a332d; continue; } // 7a3327: jne 0x7a332d
        pc = 0x7a3329; continue;
      case 0x7a3329:
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 7a3329: mov al, 2
        R.esi = (R.pop()) | 0; // 7a332b: pop esi
        return R.ret(0); // 7a332c: ret 
      case 0x7a332d:
        R.push(0xa); // 7a332d: push 0xa
        R.push(0xa6b824); // 7a332f: push 0xa6b824
        R.push((R.esi >>> 0)); // 7a3334: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a3335: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a333a: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a333d: test eax, eax
        if (!R.zf) { pc = 0x7a3345; continue; } // 7a333f: jne 0x7a3345
        pc = 0x7a3341; continue;
      case 0x7a3341:
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 7a3341: mov al, 3
        R.esi = (R.pop()) | 0; // 7a3343: pop esi
        return R.ret(0); // 7a3344: ret 
      case 0x7a3345:
        R.push(0xa); // 7a3345: push 0xa
        R.push(0xa6b80c); // 7a3347: push 0xa6b80c
        R.push((R.esi >>> 0)); // 7a334c: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a334d: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a3352: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a3355: test eax, eax
        if (!R.zf) { pc = 0x7a335d; continue; } // 7a3357: jne 0x7a335d
        pc = 0x7a3359; continue;
      case 0x7a3359:
        R.eax = ((R.eax & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 7a3359: mov al, 4
        R.esi = (R.pop()) | 0; // 7a335b: pop esi
        return R.ret(0); // 7a335c: ret 
      case 0x7a335d:
        R.push(0xa); // 7a335d: push 0xa
        R.push(0xa6b7fc); // 7a335f: push 0xa6b7fc
        R.push((R.esi >>> 0)); // 7a3364: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a3365: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a336a: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a336d: test eax, eax
        if (!R.zf) { pc = 0x7a3375; continue; } // 7a336f: jne 0x7a3375
        pc = 0x7a3371; continue;
      case 0x7a3371:
        R.eax = ((R.eax & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 7a3371: mov al, 5
        R.esi = (R.pop()) | 0; // 7a3373: pop esi
        return R.ret(0); // 7a3374: ret 
      case 0x7a3375:
        R.push(0xa); // 7a3375: push 0xa
        R.push(0xa6b7ec); // 7a3377: push 0xa6b7ec
        R.push((R.esi >>> 0)); // 7a337c: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a337d: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a3382: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a3385: test eax, eax
        if (!R.zf) { pc = 0x7a338d; continue; } // 7a3387: jne 0x7a338d
        pc = 0x7a3389; continue;
      case 0x7a3389:
        R.eax = ((R.eax & 0xffffff00) | (((0x6) & 0xff) << 0)) | 0; // 7a3389: mov al, 6
        R.esi = (R.pop()) | 0; // 7a338b: pop esi
        return R.ret(0); // 7a338c: ret 
      case 0x7a338d:
        R.push(0xa); // 7a338d: push 0xa
        R.push(0xa6b7dc); // 7a338f: push 0xa6b7dc
        R.push((R.esi >>> 0)); // 7a3394: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a3395: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a339a: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a339d: test eax, eax
        if (!R.zf) { pc = 0x7a33a5; continue; } // 7a339f: jne 0x7a33a5
        pc = 0x7a33a1; continue;
      case 0x7a33a1:
        R.eax = ((R.eax & 0xffffff00) | (((0x7) & 0xff) << 0)) | 0; // 7a33a1: mov al, 7
        R.esi = (R.pop()) | 0; // 7a33a3: pop esi
        return R.ret(0); // 7a33a4: ret 
      case 0x7a33a5:
        R.push(0xa); // 7a33a5: push 0xa
        R.push(0xa6b7d0); // 7a33a7: push 0xa6b7d0
        R.push((R.esi >>> 0)); // 7a33ac: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a33ad: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a33b2: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a33b5: test eax, eax
        if (!R.zf) { pc = 0x7a33bd; continue; } // 7a33b7: jne 0x7a33bd
        pc = 0x7a33b9; continue;
      case 0x7a33b9:
        R.eax = ((R.eax & 0xffffff00) | (((0x8) & 0xff) << 0)) | 0; // 7a33b9: mov al, 8
        R.esi = (R.pop()) | 0; // 7a33bb: pop esi
        return R.ret(0); // 7a33bc: ret 
      case 0x7a33bd:
        R.push(0xa); // 7a33bd: push 0xa
        R.push(0xa6b7c0); // 7a33bf: push 0xa6b7c0
        R.push((R.esi >>> 0)); // 7a33c4: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a33c5: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a33ca: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a33cd: test eax, eax
        if (!R.zf) { pc = 0x7a33d5; continue; } // 7a33cf: jne 0x7a33d5
        pc = 0x7a33d1; continue;
      case 0x7a33d1:
        R.eax = ((R.eax & 0xffffff00) | (((0x9) & 0xff) << 0)) | 0; // 7a33d1: mov al, 9
        R.esi = (R.pop()) | 0; // 7a33d3: pop esi
        return R.ret(0); // 7a33d4: ret 
      case 0x7a33d5:
        R.push(0xa); // 7a33d5: push 0xa
        R.push(0xa6b7b4); // 7a33d7: push 0xa6b7b4
        R.push((R.esi >>> 0)); // 7a33dc: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a33dd: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a33e2: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a33e5: test eax, eax
        if (!R.zf) { pc = 0x7a33ed; continue; } // 7a33e7: jne 0x7a33ed
        pc = 0x7a33e9; continue;
      case 0x7a33e9:
        R.eax = ((R.eax & 0xffffff00) | (((0xa) & 0xff) << 0)) | 0; // 7a33e9: mov al, 0xa
        R.esi = (R.pop()) | 0; // 7a33eb: pop esi
        return R.ret(0); // 7a33ec: ret 
      case 0x7a33ed:
        R.push(0xf); // 7a33ed: push 0xf
        R.push(0xa6b7a0); // 7a33ef: push 0xa6b7a0
        R.push((R.esi >>> 0)); // 7a33f4: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a33f5: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a33fa: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a33fd: test eax, eax
        if (!R.zf) { pc = 0x7a3405; continue; } // 7a33ff: jne 0x7a3405
        pc = 0x7a3401; continue;
      case 0x7a3401:
        R.eax = ((R.eax & 0xffffff00) | (((0xb) & 0xff) << 0)) | 0; // 7a3401: mov al, 0xb
        R.esi = (R.pop()) | 0; // 7a3403: pop esi
        return R.ret(0); // 7a3404: ret 
      case 0x7a3405:
        R.push(0xf); // 7a3405: push 0xf
        R.push(0xa6b788); // 7a3407: push 0xa6b788
        R.push((R.esi >>> 0)); // 7a340c: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a340d: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a3412: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a3415: test eax, eax
        if (!R.zf) { pc = 0x7a341d; continue; } // 7a3417: jne 0x7a341d
        pc = 0x7a3419; continue;
      case 0x7a3419:
        R.eax = ((R.eax & 0xffffff00) | (((0xc) & 0xff) << 0)) | 0; // 7a3419: mov al, 0xc
        R.esi = (R.pop()) | 0; // 7a341b: pop esi
        return R.ret(0); // 7a341c: ret 
      case 0x7a341d:
        R.push(0xa); // 7a341d: push 0xa
        R.push(0xa6b778); // 7a341f: push 0xa6b778
        R.push((R.esi >>> 0)); // 7a3424: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a3425: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a342a: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a342d: test eax, eax
        if (!R.zf) { pc = 0x7a3435; continue; } // 7a342f: jne 0x7a3435
        pc = 0x7a3431; continue;
      case 0x7a3431:
        R.eax = ((R.eax & 0xffffff00) | (((0x50) & 0xff) << 0)) | 0; // 7a3431: mov al, 0x50
        R.esi = (R.pop()) | 0; // 7a3433: pop esi
        return R.ret(0); // 7a3434: ret 
      case 0x7a3435:
        R.push(0xa); // 7a3435: push 0xa
        R.push(0xa6b768); // 7a3437: push 0xa6b768
        R.push((R.esi >>> 0)); // 7a343c: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a343d: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a3442: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a3445: test eax, eax
        if (!R.zf) { pc = 0x7a344d; continue; } // 7a3447: jne 0x7a344d
        pc = 0x7a3449; continue;
      case 0x7a3449:
        R.eax = ((R.eax & 0xffffff00) | (((0xd) & 0xff) << 0)) | 0; // 7a3449: mov al, 0xd
        R.esi = (R.pop()) | 0; // 7a344b: pop esi
        return R.ret(0); // 7a344c: ret 
      case 0x7a344d:
        R.push(0xa); // 7a344d: push 0xa
        R.push(0xa6b758); // 7a344f: push 0xa6b758
        R.push((R.esi >>> 0)); // 7a3454: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a3455: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a345a: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a345d: test eax, eax
        if (!R.zf) { pc = 0x7a3465; continue; } // 7a345f: jne 0x7a3465
        pc = 0x7a3461; continue;
      case 0x7a3461:
        R.eax = ((R.eax & 0xffffff00) | (((0xe) & 0xff) << 0)) | 0; // 7a3461: mov al, 0xe
        R.esi = (R.pop()) | 0; // 7a3463: pop esi
        return R.ret(0); // 7a3464: ret 
      case 0x7a3465:
        R.push(0xa); // 7a3465: push 0xa
        R.push(0xa6b74c); // 7a3467: push 0xa6b74c
        R.push((R.esi >>> 0)); // 7a346c: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a346d: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a3472: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a3475: test eax, eax
        if (!R.zf) { pc = 0x7a347d; continue; } // 7a3477: jne 0x7a347d
        pc = 0x7a3479; continue;
      case 0x7a3479:
        R.eax = ((R.eax & 0xffffff00) | (((0xf) & 0xff) << 0)) | 0; // 7a3479: mov al, 0xf
        R.esi = (R.pop()) | 0; // 7a347b: pop esi
        return R.ret(0); // 7a347c: ret 
      case 0x7a347d:
        R.push(0xa); // 7a347d: push 0xa
        R.push(0xa6b73c); // 7a347f: push 0xa6b73c
        R.push((R.esi >>> 0)); // 7a3484: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a3485: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a348a: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a348d: test eax, eax
        if (!R.zf) { pc = 0x7a3495; continue; } // 7a348f: jne 0x7a3495
        pc = 0x7a3491; continue;
      case 0x7a3491:
        R.eax = ((R.eax & 0xffffff00) | (((0x10) & 0xff) << 0)) | 0; // 7a3491: mov al, 0x10
        R.esi = (R.pop()) | 0; // 7a3493: pop esi
        return R.ret(0); // 7a3494: ret 
      case 0x7a3495:
        R.push(0xa); // 7a3495: push 0xa
        R.push(0xa6b730); // 7a3497: push 0xa6b730
        R.push((R.esi >>> 0)); // 7a349c: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a349d: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a34a2: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a34a5: test eax, eax
        if (!R.zf) { pc = 0x7a34ad; continue; } // 7a34a7: jne 0x7a34ad
        pc = 0x7a34a9; continue;
      case 0x7a34a9:
        R.eax = ((R.eax & 0xffffff00) | (((0x11) & 0xff) << 0)) | 0; // 7a34a9: mov al, 0x11
        R.esi = (R.pop()) | 0; // 7a34ab: pop esi
        return R.ret(0); // 7a34ac: ret 
      case 0x7a34ad:
        R.push(0xa); // 7a34ad: push 0xa
        R.push(0xa6b71c); // 7a34af: push 0xa6b71c
        R.push((R.esi >>> 0)); // 7a34b4: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a34b5: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a34ba: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a34bd: test eax, eax
        if (!R.zf) { pc = 0x7a34c5; continue; } // 7a34bf: jne 0x7a34c5
        pc = 0x7a34c1; continue;
      case 0x7a34c1:
        R.eax = ((R.eax & 0xffffff00) | (((0x12) & 0xff) << 0)) | 0; // 7a34c1: mov al, 0x12
        R.esi = (R.pop()) | 0; // 7a34c3: pop esi
        return R.ret(0); // 7a34c4: ret 
      case 0x7a34c5:
        R.push(0xa); // 7a34c5: push 0xa
        R.push(0xa6b70c); // 7a34c7: push 0xa6b70c
        R.push((R.esi >>> 0)); // 7a34cc: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a34cd: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a34d2: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a34d5: test eax, eax
        if (!R.zf) { pc = 0x7a34dd; continue; } // 7a34d7: jne 0x7a34dd
        pc = 0x7a34d9; continue;
      case 0x7a34d9:
        R.eax = ((R.eax & 0xffffff00) | (((0x13) & 0xff) << 0)) | 0; // 7a34d9: mov al, 0x13
        R.esi = (R.pop()) | 0; // 7a34db: pop esi
        return R.ret(0); // 7a34dc: ret 
      case 0x7a34dd:
        R.push(0xa); // 7a34dd: push 0xa
        R.push(0xa6b6fc); // 7a34df: push 0xa6b6fc
        R.push((R.esi >>> 0)); // 7a34e4: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a34e5: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a34ea: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a34ed: test eax, eax
        if (!R.zf) { pc = 0x7a34f5; continue; } // 7a34ef: jne 0x7a34f5
        pc = 0x7a34f1; continue;
      case 0x7a34f1:
        R.eax = ((R.eax & 0xffffff00) | (((0x14) & 0xff) << 0)) | 0; // 7a34f1: mov al, 0x14
        R.esi = (R.pop()) | 0; // 7a34f3: pop esi
        return R.ret(0); // 7a34f4: ret 
      case 0x7a34f5:
        R.push(0xa); // 7a34f5: push 0xa
        R.push(0xa6b6ec); // 7a34f7: push 0xa6b6ec
        R.push((R.esi >>> 0)); // 7a34fc: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a34fd: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a3502: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a3505: test eax, eax
        if (!R.zf) { pc = 0x7a350d; continue; } // 7a3507: jne 0x7a350d
        pc = 0x7a3509; continue;
      case 0x7a3509:
        R.eax = ((R.eax & 0xffffff00) | (((0x15) & 0xff) << 0)) | 0; // 7a3509: mov al, 0x15
        R.esi = (R.pop()) | 0; // 7a350b: pop esi
        return R.ret(0); // 7a350c: ret 
      case 0x7a350d:
        R.push(0xa); // 7a350d: push 0xa
        R.push(0xa6b6dc); // 7a350f: push 0xa6b6dc
        R.push((R.esi >>> 0)); // 7a3514: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a3515: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a351a: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a351d: test eax, eax
        if (!R.zf) { pc = 0x7a3525; continue; } // 7a351f: jne 0x7a3525
        pc = 0x7a3521; continue;
      case 0x7a3521:
        R.eax = ((R.eax & 0xffffff00) | (((0x16) & 0xff) << 0)) | 0; // 7a3521: mov al, 0x16
        R.esi = (R.pop()) | 0; // 7a3523: pop esi
        return R.ret(0); // 7a3524: ret 
      case 0x7a3525:
        R.push(0xa); // 7a3525: push 0xa
        R.push(0xa6b6c8); // 7a3527: push 0xa6b6c8
        R.push((R.esi >>> 0)); // 7a352c: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a352d: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a3532: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a3535: test eax, eax
        if (!R.zf) { pc = 0x7a353d; continue; } // 7a3537: jne 0x7a353d
        pc = 0x7a3539; continue;
      case 0x7a3539:
        R.eax = ((R.eax & 0xffffff00) | (((0x17) & 0xff) << 0)) | 0; // 7a3539: mov al, 0x17
        R.esi = (R.pop()) | 0; // 7a353b: pop esi
        return R.ret(0); // 7a353c: ret 
      case 0x7a353d:
        R.push(0xa); // 7a353d: push 0xa
        R.push(0xa6b6b4); // 7a353f: push 0xa6b6b4
        R.push((R.esi >>> 0)); // 7a3544: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a3545: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a354a: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a354d: test eax, eax
        if (!R.zf) { pc = 0x7a3555; continue; } // 7a354f: jne 0x7a3555
        pc = 0x7a3551; continue;
      case 0x7a3551:
        R.eax = ((R.eax & 0xffffff00) | (((0x18) & 0xff) << 0)) | 0; // 7a3551: mov al, 0x18
        R.esi = (R.pop()) | 0; // 7a3553: pop esi
        return R.ret(0); // 7a3554: ret 
      case 0x7a3555:
        R.push(0xa); // 7a3555: push 0xa
        R.push(0xa6b6a0); // 7a3557: push 0xa6b6a0
        R.push((R.esi >>> 0)); // 7a355c: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a355d: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a3562: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a3565: test eax, eax
        if (!R.zf) { pc = 0x7a356d; continue; } // 7a3567: jne 0x7a356d
        pc = 0x7a3569; continue;
      case 0x7a3569:
        R.eax = ((R.eax & 0xffffff00) | (((0x19) & 0xff) << 0)) | 0; // 7a3569: mov al, 0x19
        R.esi = (R.pop()) | 0; // 7a356b: pop esi
        return R.ret(0); // 7a356c: ret 
      case 0x7a356d:
        R.push(0xa); // 7a356d: push 0xa
        R.push(0xa6b690); // 7a356f: push 0xa6b690
        R.push((R.esi >>> 0)); // 7a3574: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a3575: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a357a: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a357d: test eax, eax
        if (!R.zf) { pc = 0x7a3585; continue; } // 7a357f: jne 0x7a3585
        pc = 0x7a3581; continue;
      case 0x7a3581:
        R.eax = ((R.eax & 0xffffff00) | (((0x1a) & 0xff) << 0)) | 0; // 7a3581: mov al, 0x1a
        R.esi = (R.pop()) | 0; // 7a3583: pop esi
        return R.ret(0); // 7a3584: ret 
      case 0x7a3585:
        R.push(0xa); // 7a3585: push 0xa
        R.push(0xa6b678); // 7a3587: push 0xa6b678
        R.push((R.esi >>> 0)); // 7a358c: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a358d: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a3592: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a3595: test eax, eax
        if (!R.zf) { pc = 0x7a359d; continue; } // 7a3597: jne 0x7a359d
        pc = 0x7a3599; continue;
      case 0x7a3599:
        R.eax = ((R.eax & 0xffffff00) | (((0x1b) & 0xff) << 0)) | 0; // 7a3599: mov al, 0x1b
        R.esi = (R.pop()) | 0; // 7a359b: pop esi
        return R.ret(0); // 7a359c: ret 
      case 0x7a359d:
        R.push(0xa); // 7a359d: push 0xa
        R.push(0xa6b664); // 7a359f: push 0xa6b664
        R.push((R.esi >>> 0)); // 7a35a4: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a35a5: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a35aa: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a35ad: test eax, eax
        if (!R.zf) { pc = 0x7a35b5; continue; } // 7a35af: jne 0x7a35b5
        pc = 0x7a35b1; continue;
      case 0x7a35b1:
        R.eax = ((R.eax & 0xffffff00) | (((0x1c) & 0xff) << 0)) | 0; // 7a35b1: mov al, 0x1c
        R.esi = (R.pop()) | 0; // 7a35b3: pop esi
        return R.ret(0); // 7a35b4: ret 
      case 0x7a35b5:
        R.push(0xa); // 7a35b5: push 0xa
        R.push(0xa6b654); // 7a35b7: push 0xa6b654
        R.push((R.esi >>> 0)); // 7a35bc: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a35bd: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a35c2: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a35c5: test eax, eax
        if (!R.zf) { pc = 0x7a35cd; continue; } // 7a35c7: jne 0x7a35cd
        pc = 0x7a35c9; continue;
      case 0x7a35c9:
        R.eax = ((R.eax & 0xffffff00) | (((0x1d) & 0xff) << 0)) | 0; // 7a35c9: mov al, 0x1d
        R.esi = (R.pop()) | 0; // 7a35cb: pop esi
        return R.ret(0); // 7a35cc: ret 
      case 0x7a35cd:
        R.push(0xa); // 7a35cd: push 0xa
        R.push(0xa6b644); // 7a35cf: push 0xa6b644
        R.push((R.esi >>> 0)); // 7a35d4: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a35d5: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a35da: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a35dd: test eax, eax
        if (!R.zf) { pc = 0x7a35e5; continue; } // 7a35df: jne 0x7a35e5
        pc = 0x7a35e1; continue;
      case 0x7a35e1:
        R.eax = ((R.eax & 0xffffff00) | (((0x1e) & 0xff) << 0)) | 0; // 7a35e1: mov al, 0x1e
        R.esi = (R.pop()) | 0; // 7a35e3: pop esi
        return R.ret(0); // 7a35e4: ret 
      case 0x7a35e5:
        R.push(0xa); // 7a35e5: push 0xa
        R.push(0xa6b634); // 7a35e7: push 0xa6b634
        R.push((R.esi >>> 0)); // 7a35ec: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a35ed: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a35f2: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a35f5: test eax, eax
        if (!R.zf) { pc = 0x7a35fd; continue; } // 7a35f7: jne 0x7a35fd
        pc = 0x7a35f9; continue;
      case 0x7a35f9:
        R.eax = ((R.eax & 0xffffff00) | (((0x1f) & 0xff) << 0)) | 0; // 7a35f9: mov al, 0x1f
        R.esi = (R.pop()) | 0; // 7a35fb: pop esi
        return R.ret(0); // 7a35fc: ret 
      case 0x7a35fd:
        R.push(0xa); // 7a35fd: push 0xa
        R.push(0xa6b628); // 7a35ff: push 0xa6b628
        R.push((R.esi >>> 0)); // 7a3604: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a3605: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a360a: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a360d: test eax, eax
        if (!R.zf) { pc = 0x7a3615; continue; } // 7a360f: jne 0x7a3615
        pc = 0x7a3611; continue;
      case 0x7a3611:
        R.eax = ((R.eax & 0xffffff00) | (((0x20) & 0xff) << 0)) | 0; // 7a3611: mov al, 0x20
        R.esi = (R.pop()) | 0; // 7a3613: pop esi
        return R.ret(0); // 7a3614: ret 
      case 0x7a3615:
        R.push(0xa); // 7a3615: push 0xa
        R.push(0xa6b618); // 7a3617: push 0xa6b618
        R.push((R.esi >>> 0)); // 7a361c: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a361d: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a3622: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a3625: test eax, eax
        if (!R.zf) { pc = 0x7a362d; continue; } // 7a3627: jne 0x7a362d
        pc = 0x7a3629; continue;
      case 0x7a3629:
        R.eax = ((R.eax & 0xffffff00) | (((0x21) & 0xff) << 0)) | 0; // 7a3629: mov al, 0x21
        R.esi = (R.pop()) | 0; // 7a362b: pop esi
        return R.ret(0); // 7a362c: ret 
      case 0x7a362d:
        R.push(0xa); // 7a362d: push 0xa
        R.push(0xa6b608); // 7a362f: push 0xa6b608
        R.push((R.esi >>> 0)); // 7a3634: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a3635: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a363a: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a363d: test eax, eax
        if (!R.zf) { pc = 0x7a3645; continue; } // 7a363f: jne 0x7a3645
        pc = 0x7a3641; continue;
      case 0x7a3641:
        R.eax = ((R.eax & 0xffffff00) | (((0x22) & 0xff) << 0)) | 0; // 7a3641: mov al, 0x22
        R.esi = (R.pop()) | 0; // 7a3643: pop esi
        return R.ret(0); // 7a3644: ret 
      case 0x7a3645:
        R.push(0xa); // 7a3645: push 0xa
        R.push(0xa6b5f8); // 7a3647: push 0xa6b5f8
        R.push((R.esi >>> 0)); // 7a364c: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a364d: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a3652: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a3655: test eax, eax
        if (!R.zf) { pc = 0x7a365d; continue; } // 7a3657: jne 0x7a365d
        pc = 0x7a3659; continue;
      case 0x7a3659:
        R.eax = ((R.eax & 0xffffff00) | (((0x23) & 0xff) << 0)) | 0; // 7a3659: mov al, 0x23
        R.esi = (R.pop()) | 0; // 7a365b: pop esi
        return R.ret(0); // 7a365c: ret 
      case 0x7a365d:
        R.push(0xa); // 7a365d: push 0xa
        R.push(0xa6b5e4); // 7a365f: push 0xa6b5e4
        R.push((R.esi >>> 0)); // 7a3664: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a3665: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a366a: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a366d: test eax, eax
        if (!R.zf) { pc = 0x7a3675; continue; } // 7a366f: jne 0x7a3675
        pc = 0x7a3671; continue;
      case 0x7a3671:
        R.eax = ((R.eax & 0xffffff00) | (((0x24) & 0xff) << 0)) | 0; // 7a3671: mov al, 0x24
        R.esi = (R.pop()) | 0; // 7a3673: pop esi
        return R.ret(0); // 7a3674: ret 
      case 0x7a3675:
        R.push(0x5); // 7a3675: push 5
        R.push(0xa6b5d8); // 7a3677: push 0xa6b5d8
        R.push((R.esi >>> 0)); // 7a367c: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a367d: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a3682: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a3685: test eax, eax
        if (!R.zf) { pc = 0x7a368d; continue; } // 7a3687: jne 0x7a368d
        pc = 0x7a3689; continue;
      case 0x7a3689:
        R.eax = ((R.eax & 0xffffff00) | (((0x25) & 0xff) << 0)) | 0; // 7a3689: mov al, 0x25
        R.esi = (R.pop()) | 0; // 7a368b: pop esi
        return R.ret(0); // 7a368c: ret 
      case 0x7a368d:
        R.push(0xa); // 7a368d: push 0xa
        R.push(0xa6b5c8); // 7a368f: push 0xa6b5c8
        R.push((R.esi >>> 0)); // 7a3694: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a3695: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a369a: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a369d: test eax, eax
        if (!R.zf) { pc = 0x7a36a5; continue; } // 7a369f: jne 0x7a36a5
        pc = 0x7a36a1; continue;
      case 0x7a36a1:
        R.eax = ((R.eax & 0xffffff00) | (((0x26) & 0xff) << 0)) | 0; // 7a36a1: mov al, 0x26
        R.esi = (R.pop()) | 0; // 7a36a3: pop esi
        return R.ret(0); // 7a36a4: ret 
      case 0x7a36a5:
        R.push(0xa); // 7a36a5: push 0xa
        R.push(0xa6b5bc); // 7a36a7: push 0xa6b5bc
        R.push((R.esi >>> 0)); // 7a36ac: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a36ad: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a36b2: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a36b5: test eax, eax
        if (!R.zf) { pc = 0x7a36bd; continue; } // 7a36b7: jne 0x7a36bd
        pc = 0x7a36b9; continue;
      case 0x7a36b9:
        R.eax = ((R.eax & 0xffffff00) | (((0x27) & 0xff) << 0)) | 0; // 7a36b9: mov al, 0x27
        R.esi = (R.pop()) | 0; // 7a36bb: pop esi
        return R.ret(0); // 7a36bc: ret 
      case 0x7a36bd:
        R.push(0xa); // 7a36bd: push 0xa
        R.push(0xa6b5ac); // 7a36bf: push 0xa6b5ac
        R.push((R.esi >>> 0)); // 7a36c4: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a36c5: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a36ca: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a36cd: test eax, eax
        if (!R.zf) { pc = 0x7a36d5; continue; } // 7a36cf: jne 0x7a36d5
        pc = 0x7a36d1; continue;
      case 0x7a36d1:
        R.eax = ((R.eax & 0xffffff00) | (((0x28) & 0xff) << 0)) | 0; // 7a36d1: mov al, 0x28
        R.esi = (R.pop()) | 0; // 7a36d3: pop esi
        return R.ret(0); // 7a36d4: ret 
      case 0x7a36d5:
        R.push(0xa); // 7a36d5: push 0xa
        R.push(0xa6b5a0); // 7a36d7: push 0xa6b5a0
        R.push((R.esi >>> 0)); // 7a36dc: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a36dd: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a36e2: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a36e5: test eax, eax
        if (!R.zf) { pc = 0x7a36ed; continue; } // 7a36e7: jne 0x7a36ed
        pc = 0x7a36e9; continue;
      case 0x7a36e9:
        R.eax = ((R.eax & 0xffffff00) | (((0x29) & 0xff) << 0)) | 0; // 7a36e9: mov al, 0x29
        R.esi = (R.pop()) | 0; // 7a36eb: pop esi
        return R.ret(0); // 7a36ec: ret 
      case 0x7a36ed:
        R.push(0xe); // 7a36ed: push 0xe
        R.push(0xa6b590); // 7a36ef: push 0xa6b590
        R.push((R.esi >>> 0)); // 7a36f4: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a36f5: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a36fa: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a36fd: test eax, eax
        if (!R.zf) { pc = 0x7a3705; continue; } // 7a36ff: jne 0x7a3705
        pc = 0x7a3701; continue;
      case 0x7a3701:
        R.eax = ((R.eax & 0xffffff00) | (((0x2a) & 0xff) << 0)) | 0; // 7a3701: mov al, 0x2a
        R.esi = (R.pop()) | 0; // 7a3703: pop esi
        return R.ret(0); // 7a3704: ret 
      case 0x7a3705:
        R.push(0xa); // 7a3705: push 0xa
        R.push(0xa6b584); // 7a3707: push 0xa6b584
        R.push((R.esi >>> 0)); // 7a370c: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a370d: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a3712: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a3715: test eax, eax
        if (!R.zf) { pc = 0x7a371d; continue; } // 7a3717: jne 0x7a371d
        pc = 0x7a3719; continue;
      case 0x7a3719:
        R.eax = ((R.eax & 0xffffff00) | (((0x2b) & 0xff) << 0)) | 0; // 7a3719: mov al, 0x2b
        R.esi = (R.pop()) | 0; // 7a371b: pop esi
        return R.ret(0); // 7a371c: ret 
      case 0x7a371d:
        R.push(0xa); // 7a371d: push 0xa
        R.push(0xa6b574); // 7a371f: push 0xa6b574
        R.push((R.esi >>> 0)); // 7a3724: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a3725: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a372a: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a372d: test eax, eax
        if (!R.zf) { pc = 0x7a3735; continue; } // 7a372f: jne 0x7a3735
        pc = 0x7a3731; continue;
      case 0x7a3731:
        R.eax = ((R.eax & 0xffffff00) | (((0x2c) & 0xff) << 0)) | 0; // 7a3731: mov al, 0x2c
        R.esi = (R.pop()) | 0; // 7a3733: pop esi
        return R.ret(0); // 7a3734: ret 
      case 0x7a3735:
        R.push(0xa); // 7a3735: push 0xa
        R.push(0xa6b564); // 7a3737: push 0xa6b564
        R.push((R.esi >>> 0)); // 7a373c: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a373d: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a3742: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a3745: test eax, eax
        if (!R.zf) { pc = 0x7a374d; continue; } // 7a3747: jne 0x7a374d
        pc = 0x7a3749; continue;
      case 0x7a3749:
        R.eax = ((R.eax & 0xffffff00) | (((0x2d) & 0xff) << 0)) | 0; // 7a3749: mov al, 0x2d
        R.esi = (R.pop()) | 0; // 7a374b: pop esi
        return R.ret(0); // 7a374c: ret 
      case 0x7a374d:
        R.push(0xa); // 7a374d: push 0xa
        R.push(0xa6b554); // 7a374f: push 0xa6b554
        R.push((R.esi >>> 0)); // 7a3754: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a3755: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a375a: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a375d: test eax, eax
        if (!R.zf) { pc = 0x7a3765; continue; } // 7a375f: jne 0x7a3765
        pc = 0x7a3761; continue;
      case 0x7a3761:
        R.eax = ((R.eax & 0xffffff00) | (((0x2e) & 0xff) << 0)) | 0; // 7a3761: mov al, 0x2e
        R.esi = (R.pop()) | 0; // 7a3763: pop esi
        return R.ret(0); // 7a3764: ret 
      case 0x7a3765:
        R.push(0x5); // 7a3765: push 5
        R.push(0xa6b548); // 7a3767: push 0xa6b548
        R.push((R.esi >>> 0)); // 7a376c: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a376d: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a3772: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a3775: test eax, eax
        if (!R.zf) { pc = 0x7a377d; continue; } // 7a3777: jne 0x7a377d
        pc = 0x7a3779; continue;
      case 0x7a3779:
        R.eax = ((R.eax & 0xffffff00) | (((0x2f) & 0xff) << 0)) | 0; // 7a3779: mov al, 0x2f
        R.esi = (R.pop()) | 0; // 7a377b: pop esi
        return R.ret(0); // 7a377c: ret 
      case 0x7a377d:
        R.push(0xa); // 7a377d: push 0xa
        R.push(0xa6b538); // 7a377f: push 0xa6b538
        R.push((R.esi >>> 0)); // 7a3784: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a3785: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a378a: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a378d: test eax, eax
        if (!R.zf) { pc = 0x7a3795; continue; } // 7a378f: jne 0x7a3795
        pc = 0x7a3791; continue;
      case 0x7a3791:
        R.eax = ((R.eax & 0xffffff00) | (((0x30) & 0xff) << 0)) | 0; // 7a3791: mov al, 0x30
        R.esi = (R.pop()) | 0; // 7a3793: pop esi
        return R.ret(0); // 7a3794: ret 
      case 0x7a3795:
        R.push(0xa); // 7a3795: push 0xa
        R.push(0xa6b52c); // 7a3797: push 0xa6b52c
        R.push((R.esi >>> 0)); // 7a379c: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a379d: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a37a2: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a37a5: test eax, eax
        if (!R.zf) { pc = 0x7a37ad; continue; } // 7a37a7: jne 0x7a37ad
        pc = 0x7a37a9; continue;
      case 0x7a37a9:
        R.eax = ((R.eax & 0xffffff00) | (((0x31) & 0xff) << 0)) | 0; // 7a37a9: mov al, 0x31
        R.esi = (R.pop()) | 0; // 7a37ab: pop esi
        return R.ret(0); // 7a37ac: ret 
      case 0x7a37ad:
        R.push(0xa); // 7a37ad: push 0xa
        R.push(0xa6b51c); // 7a37af: push 0xa6b51c
        R.push((R.esi >>> 0)); // 7a37b4: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a37b5: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a37ba: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a37bd: test eax, eax
        if (!R.zf) { pc = 0x7a37c5; continue; } // 7a37bf: jne 0x7a37c5
        pc = 0x7a37c1; continue;
      case 0x7a37c1:
        R.eax = ((R.eax & 0xffffff00) | (((0x32) & 0xff) << 0)) | 0; // 7a37c1: mov al, 0x32
        R.esi = (R.pop()) | 0; // 7a37c3: pop esi
        return R.ret(0); // 7a37c4: ret 
      case 0x7a37c5:
        R.push(0xa); // 7a37c5: push 0xa
        R.push(0xa6b50c); // 7a37c7: push 0xa6b50c
        R.push((R.esi >>> 0)); // 7a37cc: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a37cd: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a37d2: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a37d5: test eax, eax
        if (!R.zf) { pc = 0x7a37dd; continue; } // 7a37d7: jne 0x7a37dd
        pc = 0x7a37d9; continue;
      case 0x7a37d9:
        R.eax = ((R.eax & 0xffffff00) | (((0x34) & 0xff) << 0)) | 0; // 7a37d9: mov al, 0x34
        R.esi = (R.pop()) | 0; // 7a37db: pop esi
        return R.ret(0); // 7a37dc: ret 
      case 0x7a37dd:
        R.push(0xf); // 7a37dd: push 0xf
        R.push(0xa6b4fc); // 7a37df: push 0xa6b4fc
        R.push((R.esi >>> 0)); // 7a37e4: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a37e5: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a37ea: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a37ed: test eax, eax
        if (!R.zf) { pc = 0x7a37f5; continue; } // 7a37ef: jne 0x7a37f5
        pc = 0x7a37f1; continue;
      case 0x7a37f1:
        R.eax = ((R.eax & 0xffffff00) | (((0x35) & 0xff) << 0)) | 0; // 7a37f1: mov al, 0x35
        R.esi = (R.pop()) | 0; // 7a37f3: pop esi
        return R.ret(0); // 7a37f4: ret 
      case 0x7a37f5:
        R.push(0x5); // 7a37f5: push 5
        R.push(0xa6b4f0); // 7a37f7: push 0xa6b4f0
        R.push((R.esi >>> 0)); // 7a37fc: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a37fd: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a3802: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a3805: test eax, eax
        if (!R.zf) { pc = 0x7a380d; continue; } // 7a3807: jne 0x7a380d
        pc = 0x7a3809; continue;
      case 0x7a3809:
        R.eax = ((R.eax & 0xffffff00) | (((0x36) & 0xff) << 0)) | 0; // 7a3809: mov al, 0x36
        R.esi = (R.pop()) | 0; // 7a380b: pop esi
        return R.ret(0); // 7a380c: ret 
      case 0x7a380d:
        R.push(0xd); // 7a380d: push 0xd
        R.push(0xa6b4e0); // 7a380f: push 0xa6b4e0
        R.push((R.esi >>> 0)); // 7a3814: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a3815: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a381a: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a381d: test eax, eax
        if (!R.zf) { pc = 0x7a3825; continue; } // 7a381f: jne 0x7a3825
        pc = 0x7a3821; continue;
      case 0x7a3821:
        R.eax = ((R.eax & 0xffffff00) | (((0x37) & 0xff) << 0)) | 0; // 7a3821: mov al, 0x37
        R.esi = (R.pop()) | 0; // 7a3823: pop esi
        return R.ret(0); // 7a3824: ret 
      case 0x7a3825:
        R.push(0xa); // 7a3825: push 0xa
        R.push(0xa6b4d0); // 7a3827: push 0xa6b4d0
        R.push((R.esi >>> 0)); // 7a382c: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a382d: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a3832: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a3835: test eax, eax
        if (!R.zf) { pc = 0x7a383d; continue; } // 7a3837: jne 0x7a383d
        pc = 0x7a3839; continue;
      case 0x7a3839:
        R.eax = ((R.eax & 0xffffff00) | (((0x38) & 0xff) << 0)) | 0; // 7a3839: mov al, 0x38
        R.esi = (R.pop()) | 0; // 7a383b: pop esi
        return R.ret(0); // 7a383c: ret 
      case 0x7a383d:
        R.push(0xa); // 7a383d: push 0xa
        R.push(0xa6b4c4); // 7a383f: push 0xa6b4c4
        R.push((R.esi >>> 0)); // 7a3844: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a3845: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a384a: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a384d: test eax, eax
        if (!R.zf) { pc = 0x7a3855; continue; } // 7a384f: jne 0x7a3855
        pc = 0x7a3851; continue;
      case 0x7a3851:
        R.eax = ((R.eax & 0xffffff00) | (((0x39) & 0xff) << 0)) | 0; // 7a3851: mov al, 0x39
        R.esi = (R.pop()) | 0; // 7a3853: pop esi
        return R.ret(0); // 7a3854: ret 
      case 0x7a3855:
        R.push(0xa); // 7a3855: push 0xa
        R.push(0xa6b4b0); // 7a3857: push 0xa6b4b0
        R.push((R.esi >>> 0)); // 7a385c: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a385d: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a3862: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a3865: test eax, eax
        if (!R.zf) { pc = 0x7a386d; continue; } // 7a3867: jne 0x7a386d
        pc = 0x7a3869; continue;
      case 0x7a3869:
        R.eax = ((R.eax & 0xffffff00) | (((0x3a) & 0xff) << 0)) | 0; // 7a3869: mov al, 0x3a
        R.esi = (R.pop()) | 0; // 7a386b: pop esi
        return R.ret(0); // 7a386c: ret 
      case 0x7a386d:
        R.push(0xa); // 7a386d: push 0xa
        R.push(0xa6b49c); // 7a386f: push 0xa6b49c
        R.push((R.esi >>> 0)); // 7a3874: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a3875: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a387a: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a387d: test eax, eax
        if (!R.zf) { pc = 0x7a3885; continue; } // 7a387f: jne 0x7a3885
        pc = 0x7a3881; continue;
      case 0x7a3881:
        R.eax = ((R.eax & 0xffffff00) | (((0x3b) & 0xff) << 0)) | 0; // 7a3881: mov al, 0x3b
        R.esi = (R.pop()) | 0; // 7a3883: pop esi
        return R.ret(0); // 7a3884: ret 
      case 0x7a3885:
        R.push(0xa); // 7a3885: push 0xa
        R.push(0xa6b48c); // 7a3887: push 0xa6b48c
        R.push((R.esi >>> 0)); // 7a388c: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a388d: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a3892: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a3895: test eax, eax
        if (!R.zf) { pc = 0x7a389d; continue; } // 7a3897: jne 0x7a389d
        pc = 0x7a3899; continue;
      case 0x7a3899:
        R.eax = ((R.eax & 0xffffff00) | (((0x3c) & 0xff) << 0)) | 0; // 7a3899: mov al, 0x3c
        R.esi = (R.pop()) | 0; // 7a389b: pop esi
        return R.ret(0); // 7a389c: ret 
      case 0x7a389d:
        R.push(0xa); // 7a389d: push 0xa
        R.push(0xa6b47c); // 7a389f: push 0xa6b47c
        R.push((R.esi >>> 0)); // 7a38a4: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a38a5: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a38aa: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a38ad: test eax, eax
        if (!R.zf) { pc = 0x7a38b5; continue; } // 7a38af: jne 0x7a38b5
        pc = 0x7a38b1; continue;
      case 0x7a38b1:
        R.eax = ((R.eax & 0xffffff00) | (((0x3d) & 0xff) << 0)) | 0; // 7a38b1: mov al, 0x3d
        R.esi = (R.pop()) | 0; // 7a38b3: pop esi
        return R.ret(0); // 7a38b4: ret 
      case 0x7a38b5:
        R.push(0xa); // 7a38b5: push 0xa
        R.push(0xa6b46c); // 7a38b7: push 0xa6b46c
        R.push((R.esi >>> 0)); // 7a38bc: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a38bd: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a38c2: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a38c5: test eax, eax
        if (!R.zf) { pc = 0x7a38cd; continue; } // 7a38c7: jne 0x7a38cd
        pc = 0x7a38c9; continue;
      case 0x7a38c9:
        R.eax = ((R.eax & 0xffffff00) | (((0x3e) & 0xff) << 0)) | 0; // 7a38c9: mov al, 0x3e
        R.esi = (R.pop()) | 0; // 7a38cb: pop esi
        return R.ret(0); // 7a38cc: ret 
      case 0x7a38cd:
        R.push(0xa); // 7a38cd: push 0xa
        R.push(0xa6b458); // 7a38cf: push 0xa6b458
        R.push((R.esi >>> 0)); // 7a38d4: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a38d5: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a38da: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a38dd: test eax, eax
        if (!R.zf) { pc = 0x7a38e5; continue; } // 7a38df: jne 0x7a38e5
        pc = 0x7a38e1; continue;
      case 0x7a38e1:
        R.eax = ((R.eax & 0xffffff00) | (((0x3f) & 0xff) << 0)) | 0; // 7a38e1: mov al, 0x3f
        R.esi = (R.pop()) | 0; // 7a38e3: pop esi
        return R.ret(0); // 7a38e4: ret 
      case 0x7a38e5:
        R.push(0xa); // 7a38e5: push 0xa
        R.push(0xa6b448); // 7a38e7: push 0xa6b448
        R.push((R.esi >>> 0)); // 7a38ec: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a38ed: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a38f2: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a38f5: test eax, eax
        if (!R.zf) { pc = 0x7a38fd; continue; } // 7a38f7: jne 0x7a38fd
        pc = 0x7a38f9; continue;
      case 0x7a38f9:
        R.eax = ((R.eax & 0xffffff00) | (((0x40) & 0xff) << 0)) | 0; // 7a38f9: mov al, 0x40
        R.esi = (R.pop()) | 0; // 7a38fb: pop esi
        return R.ret(0); // 7a38fc: ret 
      case 0x7a38fd:
        R.push(0xa); // 7a38fd: push 0xa
        R.push(0xa6b438); // 7a38ff: push 0xa6b438
        R.push((R.esi >>> 0)); // 7a3904: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a3905: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a390a: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a390d: test eax, eax
        if (!R.zf) { pc = 0x7a3915; continue; } // 7a390f: jne 0x7a3915
        pc = 0x7a3911; continue;
      case 0x7a3911:
        R.eax = ((R.eax & 0xffffff00) | (((0x41) & 0xff) << 0)) | 0; // 7a3911: mov al, 0x41
        R.esi = (R.pop()) | 0; // 7a3913: pop esi
        return R.ret(0); // 7a3914: ret 
      case 0x7a3915:
        R.push(0x5); // 7a3915: push 5
        R.push(0xa6b42c); // 7a3917: push 0xa6b42c
        R.push((R.esi >>> 0)); // 7a391c: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a391d: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a3922: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a3925: test eax, eax
        if (!R.zf) { pc = 0x7a392d; continue; } // 7a3927: jne 0x7a392d
        pc = 0x7a3929; continue;
      case 0x7a3929:
        R.eax = ((R.eax & 0xffffff00) | (((0x42) & 0xff) << 0)) | 0; // 7a3929: mov al, 0x42
        R.esi = (R.pop()) | 0; // 7a392b: pop esi
        return R.ret(0); // 7a392c: ret 
      case 0x7a392d:
        R.push(0xa); // 7a392d: push 0xa
        R.push(0xa6b420); // 7a392f: push 0xa6b420
        R.push((R.esi >>> 0)); // 7a3934: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a3935: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a393a: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a393d: test eax, eax
        if (!R.zf) { pc = 0x7a3945; continue; } // 7a393f: jne 0x7a3945
        pc = 0x7a3941; continue;
      case 0x7a3941:
        R.eax = ((R.eax & 0xffffff00) | (((0x43) & 0xff) << 0)) | 0; // 7a3941: mov al, 0x43
        R.esi = (R.pop()) | 0; // 7a3943: pop esi
        return R.ret(0); // 7a3944: ret 
      case 0x7a3945:
        R.push(0x5); // 7a3945: push 5
        R.push(0xa6b414); // 7a3947: push 0xa6b414
        R.push((R.esi >>> 0)); // 7a394c: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a394d: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a3952: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a3955: test eax, eax
        if (!R.zf) { pc = 0x7a395d; continue; } // 7a3957: jne 0x7a395d
        pc = 0x7a3959; continue;
      case 0x7a3959:
        R.eax = ((R.eax & 0xffffff00) | (((0x44) & 0xff) << 0)) | 0; // 7a3959: mov al, 0x44
        R.esi = (R.pop()) | 0; // 7a395b: pop esi
        return R.ret(0); // 7a395c: ret 
      case 0x7a395d:
        R.push(0x5); // 7a395d: push 5
        R.push(0xa6b408); // 7a395f: push 0xa6b408
        R.push((R.esi >>> 0)); // 7a3964: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a3965: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a396a: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a396d: test eax, eax
        if (!R.zf) { pc = 0x7a3975; continue; } // 7a396f: jne 0x7a3975
        pc = 0x7a3971; continue;
      case 0x7a3971:
        R.eax = ((R.eax & 0xffffff00) | (((0x45) & 0xff) << 0)) | 0; // 7a3971: mov al, 0x45
        R.esi = (R.pop()) | 0; // 7a3973: pop esi
        return R.ret(0); // 7a3974: ret 
      case 0x7a3975:
        R.push(0xd); // 7a3975: push 0xd
        R.push(0xa6b3f8); // 7a3977: push 0xa6b3f8
        R.push((R.esi >>> 0)); // 7a397c: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a397d: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a3982: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a3985: test eax, eax
        if (!R.zf) { pc = 0x7a398d; continue; } // 7a3987: jne 0x7a398d
        pc = 0x7a3989; continue;
      case 0x7a3989:
        R.eax = ((R.eax & 0xffffff00) | (((0x46) & 0xff) << 0)) | 0; // 7a3989: mov al, 0x46
        R.esi = (R.pop()) | 0; // 7a398b: pop esi
        return R.ret(0); // 7a398c: ret 
      case 0x7a398d:
        R.push(0xa); // 7a398d: push 0xa
        R.push(0xa6b3e8); // 7a398f: push 0xa6b3e8
        R.push((R.esi >>> 0)); // 7a3994: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a3995: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a399a: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a399d: test eax, eax
        if (!R.zf) { pc = 0x7a39a5; continue; } // 7a399f: jne 0x7a39a5
        pc = 0x7a39a1; continue;
      case 0x7a39a1:
        R.eax = ((R.eax & 0xffffff00) | (((0x47) & 0xff) << 0)) | 0; // 7a39a1: mov al, 0x47
        R.esi = (R.pop()) | 0; // 7a39a3: pop esi
        return R.ret(0); // 7a39a4: ret 
      case 0x7a39a5:
        R.push(0x13); // 7a39a5: push 0x13
        R.push(0xa6b3d4); // 7a39a7: push 0xa6b3d4
        R.push((R.esi >>> 0)); // 7a39ac: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a39ad: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a39b2: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a39b5: test eax, eax
        if (!R.zf) { pc = 0x7a39bd; continue; } // 7a39b7: jne 0x7a39bd
        pc = 0x7a39b9; continue;
      case 0x7a39b9:
        R.eax = ((R.eax & 0xffffff00) | (((0x48) & 0xff) << 0)) | 0; // 7a39b9: mov al, 0x48
        R.esi = (R.pop()) | 0; // 7a39bb: pop esi
        return R.ret(0); // 7a39bc: ret 
      case 0x7a39bd:
        R.push(0xa); // 7a39bd: push 0xa
        R.push(0xa6b3c0); // 7a39bf: push 0xa6b3c0
        R.push((R.esi >>> 0)); // 7a39c4: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a39c5: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a39ca: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a39cd: test eax, eax
        if (!R.zf) { pc = 0x7a39d5; continue; } // 7a39cf: jne 0x7a39d5
        pc = 0x7a39d1; continue;
      case 0x7a39d1:
        R.eax = ((R.eax & 0xffffff00) | (((0x49) & 0xff) << 0)) | 0; // 7a39d1: mov al, 0x49
        R.esi = (R.pop()) | 0; // 7a39d3: pop esi
        return R.ret(0); // 7a39d4: ret 
      case 0x7a39d5:
        R.push(0xa); // 7a39d5: push 0xa
        R.push(0xa6b3b4); // 7a39d7: push 0xa6b3b4
        R.push((R.esi >>> 0)); // 7a39dc: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a39dd: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a39e2: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a39e5: test eax, eax
        if (!R.zf) { pc = 0x7a39ed; continue; } // 7a39e7: jne 0x7a39ed
        pc = 0x7a39e9; continue;
      case 0x7a39e9:
        R.eax = ((R.eax & 0xffffff00) | (((0x4a) & 0xff) << 0)) | 0; // 7a39e9: mov al, 0x4a
        R.esi = (R.pop()) | 0; // 7a39eb: pop esi
        return R.ret(0); // 7a39ec: ret 
      case 0x7a39ed:
        R.push(0x8); // 7a39ed: push 8
        R.push(0xa6b3a8); // 7a39ef: push 0xa6b3a8
        R.push((R.esi >>> 0)); // 7a39f4: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a39f5: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a39fa: add esp, 0xc
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 7a39fd: neg eax
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 7a39ff: sbb al, al
        R.esi = (R.pop()) | 0; // 7a3a01: pop esi
        R.eax = (R.add((R.eax >>> 0), 0x4c, 32)) | 0; // 7a3a02: add eax, 0x4c
        return R.ret(0); // 7a3a05: ret 
      default: throw new Error(`f_7a32e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
