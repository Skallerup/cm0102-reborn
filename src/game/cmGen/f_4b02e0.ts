// 0x4b02e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a4850=1tc, 7e6f20=1c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE, type X86 } from './x86';

// (delt af scripts/split-cmgen.py)
const AD = new Int32Array([0x4b02e0, 0x4b02fa, 0x4b0306, 0x4b031a, 0x4b0330, 0x4b033b, 0x4b0358, 0x4b0360, 0x4b036a, 0x4b0374, 0x4b03b1, 0x4b03e4, 0x4b0429, 0x4b04b1, 0x4b04f6, 0x4b0555, 0x4b0574, 0x4b0583, 0x4b059b, 0x4b05b3, 0x4b05bc, 0x4b05be, 0x4b05cc, 0x4b05fc, 0x4b060b, 0x4b0623, 0x4b063b, 0x4b0644, 0x4b0646, 0x4b0658, 0x4b0666, 0x4b06a3, 0x4b06b2, 0x4b06ca, 0x4b06e2, 0x4b06eb, 0x4b06ed]);
const CH = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 3, 3, 3, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 7]);
function f_4b02e0_0(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 0: // 4b02e0
        R.push((R.ebp >>> 0)); // 4b02e0: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 4b02e1: mov ebp, esp
        R.esp = (R.logic((R.esp >>> 0) & 0xfffffff8, 32)) | 0; // 4b02e3: and esp, 0xfffffff8
        R.esp = (R.sub((R.esp >>> 0), 0x24, 32)) | 0; // 4b02e6: sub esp, 0x24
        R.push((R.ebx >>> 0)); // 4b02e9: push ebx
        R.push((R.esi >>> 0)); // 4b02ea: push esi
        R.push((R.edi >>> 0)); // 4b02eb: push edi
        R.edi = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 4b02ec: mov edi, dword ptr [ebp + 8]
        R.eax = (R.m.u32(((R.edi + 0x57) | 0) >>> 0)) | 0; // 4b02ef: mov eax, dword ptr [edi + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4b02f2: test eax, eax
        if (R.zf) { pc = 36; continue; } // 4b02f4: je 0x4b06ed
        pc = 1; continue;
      case 1: // 4b02fa
        R.ebx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 4b02fa: mov ebx, dword ptr [ebp + 0xc]
        R.sub((R.eax >>> 0), R.m.u32(((R.ebx + 0x57) | 0) >>> 0), 32); // 4b02fd: cmp eax, dword ptr [ebx + 0x57]
        if (!R.zf) { pc = 36; continue; } // 4b0300: jne 0x4b06ed
        pc = 2; continue;
      case 2: // 4b0306
        R.ecx = (R.m.u32(((0xb74434) | 0) >>> 0)) | 0; // 4b0306: mov ecx, dword ptr [0xb74434]
        R.push((R.eax >>> 0)); // 4b030c: push eax
        R.call(0x7e6f20, { n: 1, thisEcx: false, calleeClean: true }); // 4b030d: call 0x7e6f20
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4b0312: test eax, eax
        if (!R.zf) { pc = 36; continue; } // 4b0314: jne 0x4b06ed
        pc = 3; continue;
      case 3: // 4b031a
        R.eax = (R.m.u32(((R.edi + 0x57) | 0) >>> 0)) | 0; // 4b031a: mov eax, dword ptr [edi + 0x57]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 4b031d: mov edx, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4b0323: mov ecx, dword ptr [eax]
        R.esi = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 4b0325: mov esi, dword ptr [edx + ecx*4]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4b0328: test esi, esi
        if (R.zf) { pc = 36; continue; } // 4b032a: je 0x4b06ed
        pc = 4; continue;
      case 4: // 4b0330
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4b0330: mov ecx, dword ptr [esi + 8]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 4b0333: test ecx, ecx
        if (R.zf) { pc = 36; continue; } // 4b0335: je 0x4b06ed
        pc = 5; continue;
      case 5: // 4b033b
        R.push((R.edi >>> 0)); // 4b033b: push edi
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 4b033c: call 0x4a4850
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4b0341: mov ecx, dword ptr [esi + 8]
        R.push((R.ebx >>> 0)); // 4b0344: push ebx
        R.edi = ((R.eax >>> 0)) | 0; // 4b0345: mov edi, eax
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 4b0347: call 0x4a4850
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 4b034c: test edi, edi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 4b034e: mov dword ptr [esp + 0x18], eax
        if (R.zf) { pc = 36; continue; } // 4b0352: je 0x4b06ed
        pc = 6; continue;
      case 6: // 4b0358
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4b0358: test eax, eax
        if (R.zf) { pc = 36; continue; } // 4b035a: je 0x4b06ed
        pc = 7; continue;
      case 7: // 4b0360
        R.sub(R.m.u32(((R.esi + 0x30) | 0) >>> 0), 0xffffffff, 32); // 4b0360: cmp dword ptr [esi + 0x30], -1
        if (!R.zf) { pc = 36; continue; } // 4b0364: jne 0x4b06ed
        pc = 8; continue;
      default: return pc;
    }
  }
}
function f_4b02e0_1(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 8: // 4b036a
        R.sub(R.m.u8(((R.esi + 0x43) | 0) >>> 0), 0x2, 8); // 4b036a: cmp byte ptr [esi + 0x43], 2
        if (!R.zf) { pc = 36; continue; } // 4b036e: jne 0x4b06ed
        pc = 9; continue;
      case 9: // 4b0374
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4b0374: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x73) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4b0376: mov cl, byte ptr [eax + 0x73]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4b0379: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x73) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4b037b: mov al, byte ptr [edi + 0x73]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 4b037e: mov dword ptr [esp + 0x1c], ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 4b0382: mov dword ptr [esp + 0x10], eax
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 4b0386: sub eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 4b0388: cdq 
        R.ebx = ((R.eax >>> 0)) | 0; // 4b0389: mov ebx, eax
        R.eax = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 4b038b: movsx eax, word ptr [esi + 0x3e]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 4b038f: mov dword ptr [esp + 0xc], eax
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4b0393: xor ebx, edx
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 4b0395: fild dword ptr [esp + 0xc]
        R.ebx = (R.sub((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 4b0399: sub ebx, edx
        R.st[0] = R.st[0] * 0.25; // 4b039b: fmul qword ptr [0x9689e0]
        R.ftol(); // 4b03a1: call 0x945640
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4b03a6: movsx ecx, ax
        R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32); // 4b03a9: cmp ebx, ecx
        if (!R.cLE) { pc = 36; continue; } // 4b03ab: jg 0x4b06ed
        pc = 10; continue;
      case 10: // 4b03b1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4b03b1: mov al, byte ptr [edi + 4]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x0); // 4b03b4: mov dword ptr [esp + 0x28], 0
        R.fpush(0.5); // 4b03bc: fld qword ptr [0x968968]
        R.fpush(0.5); // 4b03c2: fld qword ptr [0x968968]
        R.sub(((R.eax >>> 0) & 0xff), 0x19, 8); // 4b03c8: cmp al, 0x19
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x3ff00000); // 4b03ca: mov dword ptr [esp + 0x2c], 0x3ff00000
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 4b03d2: mov dword ptr [esp + 0x20], 0
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x3ff00000); // 4b03da: mov dword ptr [esp + 0x24], 0x3ff00000
        if (!R.cf) { pc = 12; continue; } // 4b03e2: jae 0x4b0429
        pc = 11; continue;
      case 11: // 4b03e4
        R.fpop(); // 4b03e4: fstp st(0)
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 4b03e6: and eax, 0xff
        R.fpop(); // 4b03eb: fstp st(0)
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 4b03ed: mov dword ptr [esp + 0xc], eax
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 4b03f1: fild dword ptr [esp + 0xc]
        R.m.wf64(((R.esp + 0x20) | 0) >>> 0, R.st[0]); // 4b03f5: fst qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.02; // 4b03f9: fmul qword ptr [0x968a98]
        R.m.wf64(((R.esp + 0x28) | 0) >>> 0, R.st[0]); // 4b03ff: fst qword ptr [esp + 0x28]
        R.fpush(R.f64(((R.esp + 0x28) | 0))); // 4b0403: fld qword ptr [esp + 0x28]
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 4b0407: fld qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.04; // 4b040b: fmul qword ptr [0x968a90]
        R.m.wf64(((R.esp + 0x28) | 0) >>> 0, R.st[0]); R.fpop(); // 4b0411: fstp qword ptr [esp + 0x28]
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 4b0415: fld qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.12004801920768307; // 4b0419: fmul qword ptr [0x968a88]
        R.st[0] = 4.0 - R.st[0]; // 4b041f: fsubr qword ptr [0x968938]
        R.m.wf64(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 4b0425: fstp qword ptr [esp + 0x20]
        pc = 12; continue;
      default: return pc;
    }
  }
}
function f_4b02e0_2(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 12: // 4b0429
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4b0429: xor edx, edx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4b042b: xor eax, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x75) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4b042d: mov dl, byte ptr [edi + 0x75]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x72) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4b0430: mov al, byte ptr [edi + 0x72]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 4b0433: mov dword ptr [esp + 0xc], edx
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4b0437: xor ecx, ecx
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 4b0439: fild dword ptr [esp + 0xc]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 4b043d: mov dword ptr [esp + 0xc], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x74) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4b0441: mov cl, byte ptr [edi + 0x74]
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4b0444: mov ebx, dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * R.st[2]; // 4b0448: fmul st(2)
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 4b044a: fild dword ptr [esp + 0xc]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4b044e: mov al, byte ptr [ebx + 4]
        R.sub(((R.eax >>> 0) & 0xff), 0x19, 8); // 4b0451: cmp al, 0x19
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x20) | 0)); // 4b0453: fmul qword ptr [esp + 0x20]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 4b0457: faddp st(1)
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 4b0459: fild dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 4b045d: mov dword ptr [esp + 0x10], ecx
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 4b0461: fmul qword ptr [esp + 0x28]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 4b0465: faddp st(1)
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 4b0467: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * R.st[2]; // 4b046b: fmul st(2)
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 4b046d: faddp st(1)
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 4b046f: fxch st(1)
        R.st[0] = R.st[0] + R.st[2]; // 4b0471: fadd st(2)
        R.st[0] = R.st[0] + R.f64(((R.esp + 0x20) | 0)); // 4b0473: fadd qword ptr [esp + 0x20]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 4b0477: mov dword ptr [esp + 0x20], 0
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x3ff00000); // 4b047f: mov dword ptr [esp + 0x24], 0x3ff00000
        R.st[0] = R.st[0] + R.f64(((R.esp + 0x28) | 0)); // 4b0487: fadd qword ptr [esp + 0x28]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x0); // 4b048b: mov dword ptr [esp + 0x28], 0
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x3ff00000); // 4b0493: mov dword ptr [esp + 0x2c], 0x3ff00000
        R.st[1] = R.st[1] / R.st[0]; R.fpop(); // 4b049b: fdivp st(1)
        R.m.wf64(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 4b049d: fstp qword ptr [esp + 0x10]
        R.fpop(); // 4b04a1: fstp st(0)
        R.fpush(0.5); // 4b04a3: fld qword ptr [0x968968]
        R.fpush(0.5); // 4b04a9: fld qword ptr [0x968968]
        if (!R.cf) { pc = 14; continue; } // 4b04af: jae 0x4b04f6
        pc = 13; continue;
      case 13: // 4b04b1
        R.fpop(); // 4b04b1: fstp st(0)
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 4b04b3: and eax, 0xff
        R.fpop(); // 4b04b8: fstp st(0)
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 4b04ba: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 4b04be: fild dword ptr [esp + 0x18]
        R.m.wf64(((R.esp + 0x20) | 0) >>> 0, R.st[0]); // 4b04c2: fst qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.02; // 4b04c6: fmul qword ptr [0x968a98]
        R.m.wf64(((R.esp + 0x28) | 0) >>> 0, R.st[0]); // 4b04cc: fst qword ptr [esp + 0x28]
        R.fpush(R.f64(((R.esp + 0x28) | 0))); // 4b04d0: fld qword ptr [esp + 0x28]
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 4b04d4: fld qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.04; // 4b04d8: fmul qword ptr [0x968a90]
        R.m.wf64(((R.esp + 0x28) | 0) >>> 0, R.st[0]); R.fpop(); // 4b04de: fstp qword ptr [esp + 0x28]
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 4b04e2: fld qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.12004801920768307; // 4b04e6: fmul qword ptr [0x968a88]
        R.st[0] = 4.0 - R.st[0]; // 4b04ec: fsubr qword ptr [0x968938]
        R.m.wf64(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 4b04f2: fstp qword ptr [esp + 0x20]
        pc = 14; continue;
      default: return pc;
    }
  }
}
function f_4b02e0_3(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 14: // 4b04f6
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4b04f6: xor edx, edx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4b04f8: xor eax, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x75) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4b04fa: mov dl, byte ptr [ebx + 0x75]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x72) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4b04fd: mov al, byte ptr [ebx + 0x72]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 4b0500: mov dword ptr [esp + 0x18], edx
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4b0504: xor ecx, ecx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 4b0506: fild dword ptr [esp + 0x18]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 4b050a: mov dword ptr [esp + 0x18], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x74) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4b050e: mov cl, byte ptr [ebx + 0x74]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4b0511: mov edx, dword ptr [esi]
        R.st[0] = R.st[0] * R.st[2]; // 4b0513: fmul st(2)
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 4b0515: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x20) | 0)); // 4b0519: fmul qword ptr [esp + 0x20]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 4b051d: faddp st(1)
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 4b051f: fild dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 4b0523: mov dword ptr [esp + 0x1c], ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4b0527: mov ecx, esi
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 4b0529: fmul qword ptr [esp + 0x28]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 4b052d: faddp st(1)
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 4b052f: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * R.st[2]; // 4b0533: fmul st(2)
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 4b0535: faddp st(1)
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 4b0537: fxch st(1)
        R.st[0] = R.st[0] + R.st[2]; // 4b0539: fadd st(2)
        R.st[0] = R.st[0] + R.f64(((R.esp + 0x20) | 0)); // 4b053b: fadd qword ptr [esp + 0x20]
        R.st[0] = R.st[0] + R.f64(((R.esp + 0x28) | 0)); // 4b053f: fadd qword ptr [esp + 0x28]
        R.st[1] = R.st[1] / R.st[0]; R.fpop(); // 4b0543: fdivp st(1)
        R.m.wf64(((R.esp + 0x28) | 0) >>> 0, R.st[0]); R.fpop(); // 4b0545: fstp qword ptr [esp + 0x28]
        R.fpop(); // 4b0549: fstp st(0)
        R.callInd(R.m.u32(((R.edx + 0x98) | 0) >>> 0)); // 4b054b: call dword ptr [edx + 0x98]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4b0551: test eax, eax
        if (!R.zf) { pc = 21; continue; } // 4b0553: jne 0x4b05be
        pc = 15; continue;
      case 15: // 4b0555
        R.eax = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 4b0555: movsx eax, word ptr [esi + 0x3e]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 4b0559: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 4b055d: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.3333333333333333; // 4b0561: fmul qword ptr [0x968a80]
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 4b0567: fld qword ptr [esp + 0x10]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 4b056b: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4b056d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 4b056f: test ah, 1
        if (R.zf) { pc = 20; continue; } // 4b0572: je 0x4b05bc
        pc = 16; continue;
      case 16: // 4b0574
        R.fpush(R.f64(((R.esp + 0x28) | 0))); // 4b0574: fld qword ptr [esp + 0x28]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 4b0578: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4b057a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 4b057c: test ah, 1
        R.fpop(); // 4b057f: fstp st(0)
        if (R.zf) { pc = 21; continue; } // 4b0581: je 0x4b05be
        pc = 17; continue;
      default: return pc;
    }
  }
}
function f_4b02e0_4(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 17: // 4b0583
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4b0583: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x74) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4b0585: mov cl, byte ptr [edi + 0x74]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 4b0588: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 4b058c: fild dword ptr [esp + 0x1c]
        R.fcom(R.st[0], R.f64(((R.esp + 0x28) | 0))); R.fpop(); // 4b0590: fcomp qword ptr [esp + 0x28]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4b0594: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4b0596: test ah, 0x41
        if (R.zf) { pc = 21; continue; } // 4b0599: je 0x4b05be
        pc = 18; continue;
      case 18: // 4b059b
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4b059b: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x74) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4b059d: mov dl, byte ptr [ebx + 0x74]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 4b05a0: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 4b05a4: fild dword ptr [esp + 0x1c]
        R.fcom(R.st[0], R.f64(((R.esp + 0x10) | 0))); R.fpop(); // 4b05a8: fcomp qword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4b05ac: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4b05ae: test ah, 0x41
        if (R.zf) { pc = 21; continue; } // 4b05b1: je 0x4b05be
        pc = 19; continue;
      case 19: // 4b05b3
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 4b05b3: mov al, 1
        R.edi = (R.pop()) | 0; // 4b05b5: pop edi
        R.esi = (R.pop()) | 0; // 4b05b6: pop esi
        R.ebx = (R.pop()) | 0; // 4b05b7: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 4b05b8: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 4b05ba: pop ebp
        R.rv = R.ret(0); return -1; // 4b05bb: ret 
      case 20: // 4b05bc
        R.fpop(); // 4b05bc: fstp st(0)
        pc = 21; continue;
      case 21: // 4b05be
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4b05be: mov eax, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 4b05c0: mov ecx, esi
        R.callInd(R.m.u32(((R.eax + 0x98) | 0) >>> 0)); // 4b05c2: call dword ptr [eax + 0x98]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4b05c8: test eax, eax
        if (R.zf) { pc = 28; continue; } // 4b05ca: je 0x4b0646
        pc = 22; continue;
      case 22: // 4b05cc
        R.ecx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 4b05cc: movsx ecx, word ptr [esi + 0x3e]
        R.edx = (((R.m.u8(((R.esi + 0xbe) | 0) >>> 0)) << 24 >> 24)) | 0; // 4b05d0: movsx edx, byte ptr [esi + 0xbe]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 4b05d7: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 4b05db: fild dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 4b05df: mov dword ptr [esp + 0x1c], edx
        R.st[0] = R.st[0] * 0.2; // 4b05e3: fmul qword ptr [0x968918]
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 4b05e9: fild dword ptr [esp + 0x1c]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 4b05ed: faddp st(1)
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 4b05ef: fld qword ptr [esp + 0x10]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 4b05f3: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4b05f5: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4b05f7: test ah, 0x41
        if (R.zf) { pc = 27; continue; } // 4b05fa: je 0x4b0644
        pc = 23; continue;
      default: return pc;
    }
  }
}
function f_4b02e0_5(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 23: // 4b05fc
        R.fpush(R.f64(((R.esp + 0x28) | 0))); // 4b05fc: fld qword ptr [esp + 0x28]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 4b0600: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4b0602: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4b0604: test ah, 0x41
        R.fpop(); // 4b0607: fstp st(0)
        if (R.zf) { pc = 28; continue; } // 4b0609: je 0x4b0646
        pc = 24; continue;
      case 24: // 4b060b
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4b060b: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x74) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4b060d: mov al, byte ptr [edi + 0x74]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 4b0610: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 4b0614: fild dword ptr [esp + 0x1c]
        R.fcom(R.st[0], R.f64(((R.esp + 0x28) | 0))); R.fpop(); // 4b0618: fcomp qword ptr [esp + 0x28]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4b061c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4b061e: test ah, 0x41
        if (R.zf) { pc = 28; continue; } // 4b0621: je 0x4b0646
        pc = 25; continue;
      case 25: // 4b0623
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4b0623: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x74) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4b0625: mov cl, byte ptr [ebx + 0x74]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 4b0628: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 4b062c: fild dword ptr [esp + 0x1c]
        R.fcom(R.st[0], R.f64(((R.esp + 0x10) | 0))); R.fpop(); // 4b0630: fcomp qword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4b0634: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4b0636: test ah, 0x41
        if (R.zf) { pc = 28; continue; } // 4b0639: je 0x4b0646
        pc = 26; continue;
      case 26: // 4b063b
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 4b063b: mov al, 3
        R.edi = (R.pop()) | 0; // 4b063d: pop edi
        R.esi = (R.pop()) | 0; // 4b063e: pop esi
        R.ebx = (R.pop()) | 0; // 4b063f: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 4b0640: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 4b0642: pop ebp
        R.rv = R.ret(0); return -1; // 4b0643: ret 
      case 27: // 4b0644
        R.fpop(); // 4b0644: fstp st(0)
        pc = 28; continue;
      case 28: // 4b0646
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4b0646: mov edx, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 4b0648: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x98) | 0) >>> 0)); // 4b064a: call dword ptr [edx + 0x98]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4b0650: test eax, eax
        if (R.zf) { pc = 36; continue; } // 4b0652: je 0x4b06ed
        pc = 29; continue;
      case 29: // 4b0658
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xbf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4b0658: mov al, byte ptr [esi + 0xbf]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4b065e: test al, al
        if (R.zf) { pc = 36; continue; } // 4b0660: je 0x4b06ed
        pc = 30; continue;
      default: return pc;
    }
  }
}
function f_4b02e0_6(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 30: // 4b0666
        R.ecx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 4b0666: movsx ecx, word ptr [esi + 0x3e]
        R.edx = (((R.m.u8(((R.esi + 0xbe) | 0) >>> 0)) << 24 >> 24)) | 0; // 4b066a: movsx edx, byte ptr [esi + 0xbe]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 4b0671: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 4b0675: fild dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 4b0679: mov dword ptr [esp + 0x1c], edx
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4b067d: movsx eax, al
        R.st[0] = R.st[0] * 0.2; // 4b0680: fmul qword ptr [0x968918]
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 4b0686: fild dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 4b068a: mov dword ptr [esp + 0x1c], eax
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 4b068e: faddp st(1)
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 4b0690: fild dword ptr [esp + 0x1c]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 4b0694: faddp st(1)
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 4b0696: fld qword ptr [esp + 0x10]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 4b069a: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4b069c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4b069e: test ah, 0x41
        if (R.zf) { pc = 35; continue; } // 4b06a1: je 0x4b06eb
        pc = 31; continue;
      case 31: // 4b06a3
        R.fpush(R.f64(((R.esp + 0x28) | 0))); // 4b06a3: fld qword ptr [esp + 0x28]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 4b06a7: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4b06a9: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4b06ab: test ah, 0x41
        R.fpop(); // 4b06ae: fstp st(0)
        if (R.zf) { pc = 36; continue; } // 4b06b0: je 0x4b06ed
        pc = 32; continue;
      case 32: // 4b06b2
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4b06b2: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x74) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4b06b4: mov cl, byte ptr [edi + 0x74]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 4b06b7: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 4b06bb: fild dword ptr [esp + 0x1c]
        R.fcom(R.st[0], R.f64(((R.esp + 0x28) | 0))); R.fpop(); // 4b06bf: fcomp qword ptr [esp + 0x28]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4b06c3: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4b06c5: test ah, 0x41
        if (R.zf) { pc = 36; continue; } // 4b06c8: je 0x4b06ed
        pc = 33; continue;
      case 33: // 4b06ca
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4b06ca: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x74) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4b06cc: mov dl, byte ptr [ebx + 0x74]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 4b06cf: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 4b06d3: fild dword ptr [esp + 0x1c]
        R.fcom(R.st[0], R.f64(((R.esp + 0x10) | 0))); R.fpop(); // 4b06d7: fcomp qword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4b06db: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4b06dd: test ah, 0x41
        if (R.zf) { pc = 36; continue; } // 4b06e0: je 0x4b06ed
        pc = 34; continue;
      case 34: // 4b06e2
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 4b06e2: mov al, 3
        R.edi = (R.pop()) | 0; // 4b06e4: pop edi
        R.esi = (R.pop()) | 0; // 4b06e5: pop esi
        R.ebx = (R.pop()) | 0; // 4b06e6: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 4b06e7: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 4b06e9: pop ebp
        R.rv = R.ret(0); return -1; // 4b06ea: ret 
      case 35: // 4b06eb
        R.fpop(); // 4b06eb: fstp st(0)
        pc = 36; continue;
      default: return pc;
    }
  }
}
function f_4b02e0_7(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 36: // 4b06ed
        R.edi = (R.pop()) | 0; // 4b06ed: pop edi
        R.esi = (R.pop()) | 0; // 4b06ee: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4b06ef: xor al, al
        R.ebx = (R.pop()) | 0; // 4b06f1: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 4b06f2: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 4b06f4: pop ebp
        R.rv = R.ret(0); return -1; // 4b06f5: ret 
      default: return pc;
    }
  }
}
export function f_4b02e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0;
  for (;;) {
    let np: number;
    if (pc < 0 || pc >= 37) throw new Error(`f_4b02e0: ukendt adresse (spring nr. ${pc})`);
    switch (CH[pc]) {
      case 0: np = f_4b02e0_0(R, pc); break;
      case 1: np = f_4b02e0_1(R, pc); break;
      case 2: np = f_4b02e0_2(R, pc); break;
      case 3: np = f_4b02e0_3(R, pc); break;
      case 4: np = f_4b02e0_4(R, pc); break;
      case 5: np = f_4b02e0_5(R, pc); break;
      case 6: np = f_4b02e0_6(R, pc); break;
      case 7: np = f_4b02e0_7(R, pc); break;
      default: throw new Error(`f_4b02e0: ukendt stykke`);
    }
    if (np === -1) return R.rv;
    if (CH[np] === CH[pc]) throw new Error(`f_4b02e0: ukendt adresse ${AD[np].toString(16)}`);
    pc = np;
  }
}
f_4b02e0.shared = true;
