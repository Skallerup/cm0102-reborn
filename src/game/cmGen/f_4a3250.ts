// 0x4a3250 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a2ec0=2cf, 4a3250=2tc, 4a4850=1tc, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4a3250(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4a3250;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4a3250:
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 4a3250: sub esp, 0x204
        R.push((R.ebx >>> 0)); // 4a3256: push ebx
        R.push((R.esi >>> 0)); // 4a3257: push esi
        R.esi = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 4a3258: mov esi, dword ptr [esp + 0x210]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 4a325f: xor ebx, ebx
        R.push((R.edi >>> 0)); // 4a3261: push edi
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 4a3262: cmp esi, ebx
        R.edi = ((R.ecx >>> 0)) | 0; // 4a3264: mov edi, ecx
        if (!R.zf) { pc = 0x4a329a; continue; } // 4a3266: jne 0x4a329a
        pc = 0x4a3268; continue;
      case 0x4a3268:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 4a3268: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 4a326c: lea ecx, [esp + 0x110]
        R.push((R.eax >>> 0)); // 4a3273: push eax
        R.push((R.ecx >>> 0)); // 4a3274: push ecx
        R.push((R.ebx >>> 0)); // 4a3275: push ebx
        R.push((R.ebx >>> 0)); // 4a3276: push ebx
        R.push(0x99ca94); // 4a3277: push 0x99ca94
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4a327c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4a3281: add esp, 0x14
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 4a3284: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 4a3288: lea eax, [esp + 0x110]
        R.push(0x9d2); // 4a328f: push 0x9d2
        R.push((R.edx >>> 0)); // 4a3294: push edx
        pc = 0x4a392c; continue; // 4a3295: jmp 0x4a392c
      case 0x4a329a:
        R.eax = (((R.m.u8(((R.esp + 0x218) | 0) >>> 0)) << 24 >> 24)) | 0; // 4a329a: movsx eax, byte ptr [esp + 0x218]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 4a32a2: dec eax
        R.sub((R.eax >>> 0), 0x11, 32); // 4a32a3: cmp eax, 0x11
        if (!R.cBE) { pc = 0x4a38ff; continue; } // 4a32a6: ja 0x4a38ff
        pc = 0x4a32ac; continue;
      case 0x4a32ac:
        pc = [0x4a32b3, 0x4a32cc, 0x4a32e5, 0x4a32fe, 0x4a3317, 0x4a3330, 0x4a3349, 0x4a3362, 0x4a337b, 0x4a3394, 0x4a33ad, 0x4a33c6, 0x4a34ce, 0x4a35e1, 0x4a36ca, 0x4a37b3, 0x4a33df, 0x4a38ce][R.eax >>> 0]; continue; // 4a32ac: jmp dword ptr [eax*4 + 0x4a3970]
      case 0x4a32b3:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4a32b3: xor ecx, ecx
        R.edi = (R.pop()) | 0; // 4a32b5: pop edi
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a32b6: mov cl, byte ptr [esi + 0xc]
        R.esi = (R.pop()) | 0; // 4a32b9: pop esi
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 4a32ba: mov dword ptr [esp + 4], ecx
        R.ebx = (R.pop()) | 0; // 4a32be: pop ebx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 4a32bf: fild dword ptr [esp]
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4a32c3: add esp, 0x204
        return R.ret(2); // 4a32c9: ret 8
      case 0x4a32cc:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4a32cc: xor edx, edx
        R.edi = (R.pop()) | 0; // 4a32ce: pop edi
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a32cf: mov dl, byte ptr [esi + 0xe]
        R.esi = (R.pop()) | 0; // 4a32d2: pop esi
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 4a32d3: mov dword ptr [esp + 4], edx
        R.ebx = (R.pop()) | 0; // 4a32d7: pop ebx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 4a32d8: fild dword ptr [esp]
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4a32dc: add esp, 0x204
        return R.ret(2); // 4a32e2: ret 8
      case 0x4a32e5:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4a32e5: xor eax, eax
        R.edi = (R.pop()) | 0; // 4a32e7: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a32e8: mov al, byte ptr [esi + 0xf]
        R.esi = (R.pop()) | 0; // 4a32eb: pop esi
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 4a32ec: mov dword ptr [esp + 4], eax
        R.ebx = (R.pop()) | 0; // 4a32f0: pop ebx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 4a32f1: fild dword ptr [esp]
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4a32f5: add esp, 0x204
        return R.ret(2); // 4a32fb: ret 8
      case 0x4a32fe:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4a32fe: xor ecx, ecx
        R.edi = (R.pop()) | 0; // 4a3300: pop edi
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a3301: mov cl, byte ptr [esi + 0x11]
        R.esi = (R.pop()) | 0; // 4a3304: pop esi
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 4a3305: mov dword ptr [esp + 4], ecx
        R.ebx = (R.pop()) | 0; // 4a3309: pop ebx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 4a330a: fild dword ptr [esp]
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4a330e: add esp, 0x204
        return R.ret(2); // 4a3314: ret 8
      case 0x4a3317:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4a3317: xor edx, edx
        R.edi = (R.pop()) | 0; // 4a3319: pop edi
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a331a: mov dl, byte ptr [esi + 0x12]
        R.esi = (R.pop()) | 0; // 4a331d: pop esi
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 4a331e: mov dword ptr [esp + 4], edx
        R.ebx = (R.pop()) | 0; // 4a3322: pop ebx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 4a3323: fild dword ptr [esp]
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4a3327: add esp, 0x204
        return R.ret(2); // 4a332d: ret 8
      case 0x4a3330:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4a3330: xor eax, eax
        R.edi = (R.pop()) | 0; // 4a3332: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a3333: mov al, byte ptr [esi + 0x13]
        R.esi = (R.pop()) | 0; // 4a3336: pop esi
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 4a3337: mov dword ptr [esp + 4], eax
        R.ebx = (R.pop()) | 0; // 4a333b: pop ebx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 4a333c: fild dword ptr [esp]
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4a3340: add esp, 0x204
        return R.ret(2); // 4a3346: ret 8
      case 0x4a3349:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4a3349: xor ecx, ecx
        R.edi = (R.pop()) | 0; // 4a334b: pop edi
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a334c: mov cl, byte ptr [esi + 0x14]
        R.esi = (R.pop()) | 0; // 4a334f: pop esi
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 4a3350: mov dword ptr [esp + 4], ecx
        R.ebx = (R.pop()) | 0; // 4a3354: pop ebx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 4a3355: fild dword ptr [esp]
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4a3359: add esp, 0x204
        return R.ret(2); // 4a335f: ret 8
      case 0x4a3362:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4a3362: xor edx, edx
        R.edi = (R.pop()) | 0; // 4a3364: pop edi
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a3365: mov dl, byte ptr [esi + 0x15]
        R.esi = (R.pop()) | 0; // 4a3368: pop esi
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 4a3369: mov dword ptr [esp + 4], edx
        R.ebx = (R.pop()) | 0; // 4a336d: pop ebx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 4a336e: fild dword ptr [esp]
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4a3372: add esp, 0x204
        return R.ret(2); // 4a3378: ret 8
      case 0x4a337b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4a337b: xor eax, eax
        R.edi = (R.pop()) | 0; // 4a337d: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a337e: mov al, byte ptr [esi + 0x16]
        R.esi = (R.pop()) | 0; // 4a3381: pop esi
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 4a3382: mov dword ptr [esp + 4], eax
        R.ebx = (R.pop()) | 0; // 4a3386: pop ebx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 4a3387: fild dword ptr [esp]
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4a338b: add esp, 0x204
        return R.ret(2); // 4a3391: ret 8
      case 0x4a3394:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4a3394: xor ecx, ecx
        R.edi = (R.pop()) | 0; // 4a3396: pop edi
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a3397: mov cl, byte ptr [esi + 0x17]
        R.esi = (R.pop()) | 0; // 4a339a: pop esi
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 4a339b: mov dword ptr [esp + 4], ecx
        R.ebx = (R.pop()) | 0; // 4a339f: pop ebx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 4a33a0: fild dword ptr [esp]
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4a33a4: add esp, 0x204
        return R.ret(2); // 4a33aa: ret 8
      case 0x4a33ad:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4a33ad: xor edx, edx
        R.edi = (R.pop()) | 0; // 4a33af: pop edi
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a33b0: mov dl, byte ptr [esi + 0x18]
        R.esi = (R.pop()) | 0; // 4a33b3: pop esi
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 4a33b4: mov dword ptr [esp + 4], edx
        R.ebx = (R.pop()) | 0; // 4a33b8: pop ebx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 4a33b9: fild dword ptr [esp]
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4a33bd: add esp, 0x204
        return R.ret(2); // 4a33c3: ret 8
      case 0x4a33c6:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4a33c6: xor eax, eax
        R.edi = (R.pop()) | 0; // 4a33c8: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a33c9: mov al, byte ptr [esi + 0x19]
        R.esi = (R.pop()) | 0; // 4a33cc: pop esi
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 4a33cd: mov dword ptr [esp + 4], eax
        R.ebx = (R.pop()) | 0; // 4a33d1: pop ebx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 4a33d2: fild dword ptr [esp]
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4a33d6: add esp, 0x204
        return R.ret(2); // 4a33dc: ret 8
      case 0x4a33df:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4a33df: mov eax, dword ptr [esi + 8]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4a33e2: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4a33e8: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 4a33ea: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4a33ed: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4a33f0: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 4a33f2: lea eax, [edx + ecx*4]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 4a33f5: cmp eax, ebx
        if (!R.zf) { pc = 0x4a34b2; continue; } // 4a33f7: jne 0x4a34b2
        pc = 0x4a33fd; continue;
      case 0x4a33fd:
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 4a33fd: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 4a3404: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 4a3408: push eax
        R.push((R.ecx >>> 0)); // 4a3409: push ecx
        R.push((R.ebx >>> 0)); // 4a340a: push ebx
        R.push((R.ebx >>> 0)); // 4a340b: push ebx
        R.push(0x99ca94); // 4a340c: push 0x99ca94
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4a3411: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4a3416: add esp, 0x14
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 4a3419: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 4a3420: lea eax, [esp + 0x10]
        R.push(0x8e2); // 4a3424: push 0x8e2
        R.push((R.edx >>> 0)); // 4a3429: push edx
        R.push((R.eax >>> 0)); // 4a342a: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4a342b: call 0x90d130
        R.push((R.eax >>> 0)); // 4a3430: push eax
        R.push(0x9870e8); // 4a3431: push 0x9870e8
        R.push(0xae24d0); // 4a3436: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4a343b: call 0x944c9f
        R.push((R.ebx >>> 0)); // 4a3440: push ebx
        R.push(0xae24d0); // 4a3441: push 0xae24d0
        R.push(0x9870e0); // 4a3446: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4a344b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4a3450: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 4a3453: mov dword ptr [0xb67a34], ebx
        pc = 0x4a3459; continue;
      case 0x4a3459:
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, 0x0); // 4a3459: mov dword ptr [esp + 0xc], 0
        pc = 0x4a3461; continue;
      case 0x4a3461:
        R.push(0x1); // 4a3461: push 1
        R.push((R.esi >>> 0)); // 4a3463: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 4a3464: mov ecx, edi
        R.call(0x4a3250, { n: 2, thisEcx: true, calleeClean: true }); // 4a3466: call 0x4a3250
        R.fpush(R.f32(((R.esp + 0xc) | 0))); // 4a346b: fld dword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.5; // 4a346f: fmul qword ptr [0x968968]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 4a3475: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4a3477: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4a3479: test ah, 0x41
        if (R.zf) { pc = 0x4a395b; continue; } // 4a347c: je 0x4a395b
        pc = 0x4a3482; continue;
      case 0x4a3482:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a3482: mov al, byte ptr [esi + 0xc]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 4a3485: cmp al, bl
        if (R.zf) { pc = 0x4a395b; continue; } // 4a3487: je 0x4a395b
        pc = 0x4a348d; continue;
      case 0x4a348d:
        R.ecx = (((R.m.u16(((R.esi + 0x1a) | 0) >>> 0)) << 16 >> 16)) | 0; // 4a348d: movsx ecx, word ptr [esi + 0x1a]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 4a3491: mov dword ptr [esp + 0xc], ecx
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 4a3495: and eax, 0xff
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 4a349a: fild dword ptr [esp + 0xc]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 4a349e: mov dword ptr [esp + 0xc], eax
        R.edi = (R.pop()) | 0; // 4a34a2: pop edi
        R.esi = (R.pop()) | 0; // 4a34a3: pop esi
        R.ebx = (R.pop()) | 0; // 4a34a4: pop ebx
        R.st[0] = R.st[0] / R.m.s32(((R.esp) | 0) >>> 0); // 4a34a5: fidiv dword ptr [esp]
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4a34a9: add esp, 0x204
        return R.ret(2); // 4a34af: ret 8
      case 0x4a34b2:
        R.push((R.eax >>> 0)); // 4a34b2: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 4a34b3: mov ecx, edi
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 4a34b5: call 0x4a4850
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 4a34ba: cmp eax, ebx
        if (R.zf) { pc = 0x4a3459; continue; } // 4a34bc: je 0x4a3459
        pc = 0x4a34be; continue;
      case 0x4a34be:
        R.push(0x1); // 4a34be: push 1
        R.push((R.eax >>> 0)); // 4a34c0: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 4a34c1: mov ecx, edi
        R.call(0x4a2ec0, { n: 2, thisEcx: false, calleeClean: true, float: true }); // 4a34c3: call 0x4a2ec0
        R.m.wf32(((R.esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 4a34c8: fstp dword ptr [esp + 0xc]
        pc = 0x4a3461; continue; // 4a34cc: jmp 0x4a3461
      case 0x4a34ce:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4a34ce: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4a34d1: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4a34d7: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4a34d9: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4a34dc: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4a34df: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 4a34e1: lea eax, [ecx + edx*4]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 4a34e4: cmp eax, ebx
        if (!R.zf) { pc = 0x4a35c2; continue; } // 4a34e6: jne 0x4a35c2
        pc = 0x4a34ec; continue;
      case 0x4a34ec:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 4a34ec: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 4a34f3: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 4a34f7: push edx
        R.push((R.eax >>> 0)); // 4a34f8: push eax
        R.push((R.ebx >>> 0)); // 4a34f9: push ebx
        R.push((R.ebx >>> 0)); // 4a34fa: push ebx
        R.push(0x99ca94); // 4a34fb: push 0x99ca94
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4a3500: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4a3505: add esp, 0x14
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 4a3508: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 4a350f: lea edx, [esp + 0x10]
        R.push(0x8e2); // 4a3513: push 0x8e2
        R.push((R.ecx >>> 0)); // 4a3518: push ecx
        R.push((R.edx >>> 0)); // 4a3519: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4a351a: call 0x90d130
        R.push((R.eax >>> 0)); // 4a351f: push eax
        R.push(0x9870e8); // 4a3520: push 0x9870e8
        R.push(0xae24d0); // 4a3525: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4a352a: call 0x944c9f
        R.push((R.ebx >>> 0)); // 4a352f: push ebx
        R.push(0xae24d0); // 4a3530: push 0xae24d0
        R.push(0x9870e0); // 4a3535: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4a353a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4a353f: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 4a3542: mov dword ptr [0xb67a34], ebx
        pc = 0x4a3548; continue;
      case 0x4a3548:
        R.fpush(0.0); // 4a3548: fld dword ptr [0x968970]
        pc = 0x4a354e; continue;
      case 0x4a354e:
        R.edx = (R.m.u32(((R.esi + 0x29) | 0) >>> 0)) | 0; // 4a354e: mov edx, dword ptr [esi + 0x29]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 4a3551: mov dword ptr [esp + 0xc], edx
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 4a3555: fild dword ptr [esp + 0xc]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 4a3559: fxch st(1)
        R.st[0] = R.st[0] * 35.0; // 4a355b: fmul dword ptr [0x968a7c]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 4a3561: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4a3563: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4a3565: test ah, 0x41
        if (R.zf) { pc = 0x4a395b; continue; } // 4a3568: je 0x4a395b
        pc = 0x4a356e; continue;
      case 0x4a356e:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x1d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a356e: mov cx, word ptr [esi + 0x1d]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x14, 16); // 4a3572: cmp cx, 0x14
        if (R.cLE) { pc = 0x4a395b; continue; } // 4a3576: jle 0x4a395b
        pc = 0x4a357c; continue;
      case 0x4a357c:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1f4, 16); // 4a357c: cmp cx, 0x1f4
        if (!R.cLE) { pc = 0x4a3599; continue; } // 4a3581: jg 0x4a3599
        pc = 0x4a3583; continue;
      case 0x4a3583:
        R.eax = ((R.edx >>> 0)) | 0; // 4a3583: mov eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 4a3585: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 4a3586: and edx, 3
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 4a3589: add eax, edx
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4a358b: movsx edx, cx
        R.eax = (R.sar((R.eax >>> 0), 0x2, 32)) | 0; // 4a358e: sar eax, 2
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 4a3591: cmp edx, eax
        if (R.cLE) { pc = 0x4a395b; continue; } // 4a3593: jle 0x4a395b
        pc = 0x4a3599; continue;
      case 0x4a3599:
        R.eax = (((R.m.u16(((R.esi + 0x1f) | 0) >>> 0)) << 16 >> 16)) | 0; // 4a3599: movsx eax, word ptr [esi + 0x1f]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 4a359d: mov dword ptr [esp + 0xc], eax
        R.edi = (R.pop()) | 0; // 4a35a1: pop edi
        R.fpush(R.m.s32(((R.esp + 0x8) | 0) >>> 0)); // 4a35a2: fild dword ptr [esp + 8]
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4a35a6: movsx ecx, cx
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 4a35a9: mov dword ptr [esp + 8], ecx
        R.esi = (R.pop()) | 0; // 4a35ad: pop esi
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x4) | 0) >>> 0); // 4a35ae: fidiv dword ptr [esp + 4]
        R.ebx = (R.pop()) | 0; // 4a35b2: pop ebx
        R.st[0] = R.st[0] * 100.0; // 4a35b3: fmul dword ptr [0x968960]
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4a35b9: add esp, 0x204
        return R.ret(2); // 4a35bf: ret 8
      case 0x4a35c2:
        R.push((R.eax >>> 0)); // 4a35c2: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 4a35c3: mov ecx, edi
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 4a35c5: call 0x4a4850
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 4a35ca: cmp eax, ebx
        if (R.zf) { pc = 0x4a3548; continue; } // 4a35cc: je 0x4a3548
        pc = 0x4a35d2; continue;
      case 0x4a35d2:
        R.push(0x1); // 4a35d2: push 1
        R.push((R.eax >>> 0)); // 4a35d4: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 4a35d5: mov ecx, edi
        R.call(0x4a2ec0, { n: 2, thisEcx: false, calleeClean: true, float: true }); // 4a35d7: call 0x4a2ec0
        pc = 0x4a354e; continue; // 4a35dc: jmp 0x4a354e
      case 0x4a35e1:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4a35e1: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4a35e4: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4a35ea: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4a35ec: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4a35ef: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4a35f2: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 4a35f4: lea eax, [ecx + edx*4]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 4a35f7: cmp eax, ebx
        if (!R.zf) { pc = 0x4a36b2; continue; } // 4a35f9: jne 0x4a36b2
        pc = 0x4a35ff; continue;
      case 0x4a35ff:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 4a35ff: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 4a3606: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 4a360a: push edx
        R.push((R.eax >>> 0)); // 4a360b: push eax
        R.push((R.ebx >>> 0)); // 4a360c: push ebx
        R.push((R.ebx >>> 0)); // 4a360d: push ebx
        R.push(0x99ca94); // 4a360e: push 0x99ca94
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4a3613: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4a3618: add esp, 0x14
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 4a361b: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 4a3622: lea edx, [esp + 0x10]
        R.push(0x8e2); // 4a3626: push 0x8e2
        R.push((R.ecx >>> 0)); // 4a362b: push ecx
        R.push((R.edx >>> 0)); // 4a362c: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4a362d: call 0x90d130
        R.push((R.eax >>> 0)); // 4a3632: push eax
        R.push(0x9870e8); // 4a3633: push 0x9870e8
        R.push(0xae24d0); // 4a3638: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4a363d: call 0x944c9f
        R.push((R.ebx >>> 0)); // 4a3642: push ebx
        R.push(0xae24d0); // 4a3643: push 0xae24d0
        R.push(0x9870e0); // 4a3648: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4a364d: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4a3652: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 4a3655: mov dword ptr [0xb67a34], ebx
        pc = 0x4a365b; continue;
      case 0x4a365b:
        R.fpush(0.0); // 4a365b: fld dword ptr [0x968970]
        pc = 0x4a3661; continue;
      case 0x4a3661:
        R.ecx = (R.m.u32(((R.esi + 0x29) | 0) >>> 0)) | 0; // 4a3661: mov ecx, dword ptr [esi + 0x29]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 4a3664: mov dword ptr [esp + 0xc], ecx
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 4a3668: fild dword ptr [esp + 0xc]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 4a366c: fxch st(1)
        R.st[0] = R.st[0] * 35.0; // 4a366e: fmul dword ptr [0x968a7c]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 4a3674: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4a3676: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4a3678: test ah, 0x41
        if (R.zf) { pc = 0x4a395b; continue; } // 4a367b: je 0x4a395b
        pc = 0x4a3681; continue;
      case 0x4a3681:
        R.sub((R.ecx >>> 0), 0x96, 32); // 4a3681: cmp ecx, 0x96
        if (R.cL) { pc = 0x4a395b; continue; } // 4a3687: jl 0x4a395b
        pc = 0x4a368d; continue;
      case 0x4a368d:
        R.eax = (((R.m.u16(((R.esi + 0x21) | 0) >>> 0)) << 16 >> 16)) | 0; // 4a368d: movsx eax, word ptr [esi + 0x21]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 4a3691: mov dword ptr [esp + 0xc], eax
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4a3695: xor ecx, ecx
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 4a3697: fild dword ptr [esp + 0xc]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a369b: mov cl, byte ptr [esi + 0xc]
        R.edi = (R.pop()) | 0; // 4a369e: pop edi
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 4a369f: mov dword ptr [esp + 8], ecx
        R.esi = (R.pop()) | 0; // 4a36a3: pop esi
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x4) | 0) >>> 0); // 4a36a4: fidiv dword ptr [esp + 4]
        R.ebx = (R.pop()) | 0; // 4a36a8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4a36a9: add esp, 0x204
        return R.ret(2); // 4a36af: ret 8
      case 0x4a36b2:
        R.push((R.eax >>> 0)); // 4a36b2: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 4a36b3: mov ecx, edi
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 4a36b5: call 0x4a4850
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 4a36ba: cmp eax, ebx
        if (R.zf) { pc = 0x4a365b; continue; } // 4a36bc: je 0x4a365b
        pc = 0x4a36be; continue;
      case 0x4a36be:
        R.push(0x1); // 4a36be: push 1
        R.push((R.eax >>> 0)); // 4a36c0: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 4a36c1: mov ecx, edi
        R.call(0x4a2ec0, { n: 2, thisEcx: false, calleeClean: true, float: true }); // 4a36c3: call 0x4a2ec0
        pc = 0x4a3661; continue; // 4a36c8: jmp 0x4a3661
      case 0x4a36ca:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4a36ca: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4a36cd: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4a36d3: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4a36d5: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4a36d8: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4a36db: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 4a36dd: lea eax, [ecx + edx*4]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 4a36e0: cmp eax, ebx
        if (!R.zf) { pc = 0x4a379b; continue; } // 4a36e2: jne 0x4a379b
        pc = 0x4a36e8; continue;
      case 0x4a36e8:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 4a36e8: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 4a36ef: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 4a36f3: push edx
        R.push((R.eax >>> 0)); // 4a36f4: push eax
        R.push((R.ebx >>> 0)); // 4a36f5: push ebx
        R.push((R.ebx >>> 0)); // 4a36f6: push ebx
        R.push(0x99ca94); // 4a36f7: push 0x99ca94
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4a36fc: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4a3701: add esp, 0x14
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 4a3704: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 4a370b: lea edx, [esp + 0x10]
        R.push(0x8e2); // 4a370f: push 0x8e2
        R.push((R.ecx >>> 0)); // 4a3714: push ecx
        R.push((R.edx >>> 0)); // 4a3715: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4a3716: call 0x90d130
        R.push((R.eax >>> 0)); // 4a371b: push eax
        R.push(0x9870e8); // 4a371c: push 0x9870e8
        R.push(0xae24d0); // 4a3721: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4a3726: call 0x944c9f
        R.push((R.ebx >>> 0)); // 4a372b: push ebx
        R.push(0xae24d0); // 4a372c: push 0xae24d0
        R.push(0x9870e0); // 4a3731: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4a3736: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4a373b: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 4a373e: mov dword ptr [0xb67a34], ebx
        pc = 0x4a3744; continue;
      case 0x4a3744:
        R.fpush(0.0); // 4a3744: fld dword ptr [0x968970]
        pc = 0x4a374a; continue;
      case 0x4a374a:
        R.ecx = (R.m.u32(((R.esi + 0x29) | 0) >>> 0)) | 0; // 4a374a: mov ecx, dword ptr [esi + 0x29]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 4a374d: mov dword ptr [esp + 0xc], ecx
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 4a3751: fild dword ptr [esp + 0xc]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 4a3755: fxch st(1)
        R.st[0] = R.st[0] * 35.0; // 4a3757: fmul dword ptr [0x968a7c]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 4a375d: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4a375f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4a3761: test ah, 0x41
        if (R.zf) { pc = 0x4a395b; continue; } // 4a3764: je 0x4a395b
        pc = 0x4a376a; continue;
      case 0x4a376a:
        R.sub((R.ecx >>> 0), 0x96, 32); // 4a376a: cmp ecx, 0x96
        if (R.cL) { pc = 0x4a395b; continue; } // 4a3770: jl 0x4a395b
        pc = 0x4a3776; continue;
      case 0x4a3776:
        R.eax = (((R.m.u16(((R.esi + 0x23) | 0) >>> 0)) << 16 >> 16)) | 0; // 4a3776: movsx eax, word ptr [esi + 0x23]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 4a377a: mov dword ptr [esp + 0xc], eax
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4a377e: xor ecx, ecx
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 4a3780: fild dword ptr [esp + 0xc]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a3784: mov cl, byte ptr [esi + 0xc]
        R.edi = (R.pop()) | 0; // 4a3787: pop edi
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 4a3788: mov dword ptr [esp + 8], ecx
        R.esi = (R.pop()) | 0; // 4a378c: pop esi
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x4) | 0) >>> 0); // 4a378d: fidiv dword ptr [esp + 4]
        R.ebx = (R.pop()) | 0; // 4a3791: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4a3792: add esp, 0x204
        return R.ret(2); // 4a3798: ret 8
      case 0x4a379b:
        R.push((R.eax >>> 0)); // 4a379b: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 4a379c: mov ecx, edi
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 4a379e: call 0x4a4850
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 4a37a3: cmp eax, ebx
        if (R.zf) { pc = 0x4a3744; continue; } // 4a37a5: je 0x4a3744
        pc = 0x4a37a7; continue;
      case 0x4a37a7:
        R.push(0x1); // 4a37a7: push 1
        R.push((R.eax >>> 0)); // 4a37a9: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 4a37aa: mov ecx, edi
        R.call(0x4a2ec0, { n: 2, thisEcx: false, calleeClean: true, float: true }); // 4a37ac: call 0x4a2ec0
        pc = 0x4a374a; continue; // 4a37b1: jmp 0x4a374a
      case 0x4a37b3:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4a37b3: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4a37b6: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4a37bc: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4a37be: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4a37c1: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4a37c4: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 4a37c6: lea eax, [ecx + edx*4]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 4a37c9: cmp eax, ebx
        if (!R.zf) { pc = 0x4a38af; continue; } // 4a37cb: jne 0x4a38af
        pc = 0x4a37d1; continue;
      case 0x4a37d1:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 4a37d1: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 4a37d8: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 4a37dc: push edx
        R.push((R.eax >>> 0)); // 4a37dd: push eax
        R.push((R.ebx >>> 0)); // 4a37de: push ebx
        R.push((R.ebx >>> 0)); // 4a37df: push ebx
        R.push(0x99ca94); // 4a37e0: push 0x99ca94
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4a37e5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4a37ea: add esp, 0x14
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 4a37ed: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 4a37f4: lea edx, [esp + 0x10]
        R.push(0x8e2); // 4a37f8: push 0x8e2
        R.push((R.ecx >>> 0)); // 4a37fd: push ecx
        R.push((R.edx >>> 0)); // 4a37fe: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4a37ff: call 0x90d130
        R.push((R.eax >>> 0)); // 4a3804: push eax
        R.push(0x9870e8); // 4a3805: push 0x9870e8
        R.push(0xae24d0); // 4a380a: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4a380f: call 0x944c9f
        R.push((R.ebx >>> 0)); // 4a3814: push ebx
        R.push(0xae24d0); // 4a3815: push 0xae24d0
        R.push(0x9870e0); // 4a381a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4a381f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4a3824: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 4a3827: mov dword ptr [0xb67a34], ebx
        pc = 0x4a382d; continue;
      case 0x4a382d:
        R.fpush(0.0); // 4a382d: fld dword ptr [0x968970]
        pc = 0x4a3833; continue;
      case 0x4a3833:
        R.edi = (R.m.u32(((R.esi + 0x29) | 0) >>> 0)) | 0; // 4a3833: mov edi, dword ptr [esi + 0x29]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edi >>> 0)); // 4a3836: mov dword ptr [esp + 0xc], edi
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 4a383a: fild dword ptr [esp + 0xc]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 4a383e: fxch st(1)
        R.st[0] = R.st[0] * 35.0; // 4a3840: fmul dword ptr [0x968a7c]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 4a3846: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4a3848: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4a384a: test ah, 0x41
        if (R.zf) { pc = 0x4a395b; continue; } // 4a384d: je 0x4a395b
        pc = 0x4a3853; continue;
      case 0x4a3853:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x25) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a3853: mov cx, word ptr [esi + 0x25]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x18, 16); // 4a3857: cmp cx, 0x18
        if (!R.cLE) { pc = 0x4a3886; continue; } // 4a385b: jg 0x4a3886
        pc = 0x4a385d; continue;
      case 0x4a385d:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x4, 16); // 4a385d: cmp cx, 4
        if (R.cLE) { pc = 0x4a3870; continue; } // 4a3861: jle 0x4a3870
        pc = 0x4a3863; continue;
      case 0x4a3863:
        R.eax = ((R.edi >>> 0)) | 0; // 4a3863: mov eax, edi
        R.ebx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4a3865: movsx ebx, cx
        R.edx = R.eax < 0 ? -1 : 0; // 4a3868: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ebx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 4a3869: idiv ebx
        R.sub((R.eax >>> 0), 0x2d, 32); // 4a386b: cmp eax, 0x2d
        if (R.cLE) { pc = 0x4a3886; continue; } // 4a386e: jle 0x4a3886
        pc = 0x4a3870; continue;
      case 0x4a3870:
        R.sub((R.edi >>> 0), 0x21c, 32); // 4a3870: cmp edi, 0x21c
        if (R.cLE) { pc = 0x4a395b; continue; } // 4a3876: jle 0x4a395b
        pc = 0x4a387c; continue;
      case 0x4a387c:
        R.sub(((R.ecx >>> 0) & 0xffff), 0xa, 16); // 4a387c: cmp cx, 0xa
        if (R.cLE) { pc = 0x4a395b; continue; } // 4a3880: jle 0x4a395b
        pc = 0x4a3886; continue;
      case 0x4a3886:
        R.eax = (((R.m.u16(((R.esi + 0x27) | 0) >>> 0)) << 16 >> 16)) | 0; // 4a3886: movsx eax, word ptr [esi + 0x27]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 4a388a: mov dword ptr [esp + 0xc], eax
        R.edi = (R.pop()) | 0; // 4a388e: pop edi
        R.fpush(R.m.s32(((R.esp + 0x8) | 0) >>> 0)); // 4a388f: fild dword ptr [esp + 8]
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4a3893: movsx ecx, cx
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 4a3896: mov dword ptr [esp + 8], ecx
        R.esi = (R.pop()) | 0; // 4a389a: pop esi
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x4) | 0) >>> 0); // 4a389b: fidiv dword ptr [esp + 4]
        R.ebx = (R.pop()) | 0; // 4a389f: pop ebx
        R.st[0] = R.st[0] * 100.0; // 4a38a0: fmul dword ptr [0x968960]
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4a38a6: add esp, 0x204
        return R.ret(2); // 4a38ac: ret 8
      case 0x4a38af:
        R.push((R.eax >>> 0)); // 4a38af: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 4a38b0: mov ecx, edi
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 4a38b2: call 0x4a4850
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 4a38b7: cmp eax, ebx
        if (R.zf) { pc = 0x4a382d; continue; } // 4a38b9: je 0x4a382d
        pc = 0x4a38bf; continue;
      case 0x4a38bf:
        R.push(0x1); // 4a38bf: push 1
        R.push((R.eax >>> 0)); // 4a38c1: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 4a38c2: mov ecx, edi
        R.call(0x4a2ec0, { n: 2, thisEcx: false, calleeClean: true, float: true }); // 4a38c4: call 0x4a2ec0
        pc = 0x4a3833; continue; // 4a38c9: jmp 0x4a3833
      case 0x4a38ce:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a38ce: mov al, byte ptr [esi + 0xc]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 4a38d1: cmp al, bl
        if (R.zf) { pc = 0x4a395b; continue; } // 4a38d3: je 0x4a395b
        pc = 0x4a38d9; continue;
      case 0x4a38d9:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4a38d9: xor edx, edx
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 4a38db: and eax, 0xff
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a38e0: mov dl, byte ptr [esi + 0xf]
        R.edi = (R.pop()) | 0; // 4a38e3: pop edi
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 4a38e4: mov dword ptr [esp + 8], edx
        R.esi = (R.pop()) | 0; // 4a38e8: pop esi
        R.fpush(R.m.s32(((R.esp + 0x4) | 0) >>> 0)); // 4a38e9: fild dword ptr [esp + 4]
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 4a38ed: mov dword ptr [esp + 4], eax
        R.ebx = (R.pop()) | 0; // 4a38f1: pop ebx
        R.st[0] = R.st[0] / R.m.s32(((R.esp) | 0) >>> 0); // 4a38f2: fidiv dword ptr [esp]
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4a38f6: add esp, 0x204
        return R.ret(2); // 4a38fc: ret 8
      case 0x4a38ff:
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 4a38ff: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 4a3906: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 4a390a: push eax
        R.push((R.ecx >>> 0)); // 4a390b: push ecx
        R.push((R.ebx >>> 0)); // 4a390c: push ebx
        R.push((R.ebx >>> 0)); // 4a390d: push ebx
        R.push(0x99ca94); // 4a390e: push 0x99ca94
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4a3913: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4a3918: add esp, 0x14
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 4a391b: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 4a3922: lea eax, [esp + 0x10]
        R.push(0xa7f); // 4a3926: push 0xa7f
        R.push((R.edx >>> 0)); // 4a392b: push edx
        pc = 0x4a392c; continue;
      case 0x4a392c:
        R.push((R.eax >>> 0)); // 4a392c: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4a392d: call 0x90d130
        R.push((R.eax >>> 0)); // 4a3932: push eax
        R.push(0x9870e8); // 4a3933: push 0x9870e8
        R.push(0xae24d0); // 4a3938: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4a393d: call 0x944c9f
        R.push((R.ebx >>> 0)); // 4a3942: push ebx
        R.push(0xae24d0); // 4a3943: push 0xae24d0
        R.push(0x9870e0); // 4a3948: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4a394d: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4a3952: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 4a3955: mov dword ptr [0xb67a34], ebx
        pc = 0x4a395b; continue;
      case 0x4a395b:
        R.fpush(0.0); // 4a395b: fld dword ptr [0x968970]
        R.edi = (R.pop()) | 0; // 4a3961: pop edi
        R.esi = (R.pop()) | 0; // 4a3962: pop esi
        R.ebx = (R.pop()) | 0; // 4a3963: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4a3964: add esp, 0x204
        return R.ret(2); // 4a396a: ret 8
      default: throw new Error(`f_4a3250: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
