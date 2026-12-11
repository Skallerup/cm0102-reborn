// 0x6ebd70 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5f0=2tc, 53b900=1, 53ce90=2, 54cdb0=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6ebd70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6ebd70;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6ebd70:
        R.push((R.ebp >>> 0)); // 6ebd70: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 6ebd71: mov ebp, esp
        R.esp = (R.logic((R.esp >>> 0) & 0xfffffff8, 32)) | 0; // 6ebd73: and esp, 0xfffffff8
        R.esp = (R.sub((R.esp >>> 0), 0x28, 32)) | 0; // 6ebd76: sub esp, 0x28
        R.push((R.esi >>> 0)); // 6ebd79: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6ebd7a: mov esi, ecx
        R.push((R.edi >>> 0)); // 6ebd7c: push edi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 6ebd7d: mov dword ptr [esp + 0x20], 0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ebd85: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ebd88: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6ebd8e: test cl, cl
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x3ff00000); // 6ebd90: mov dword ptr [esp + 0x24], 0x3ff00000
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 6ebd98: mov dword ptr [esp + 0x10], 0
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 6ebda0: mov dword ptr [esp + 0x14], 0
        if (R.zf) { pc = 0x6ebdb5; continue; } // 6ebda8: je 0x6ebdb5
        pc = 0x6ebdaa; continue;
      case 0x6ebdaa:
        R.eax = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6ebdaa: mov eax, dword ptr [eax + 0x4792]
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6ebdb0: mov eax, dword ptr [eax + 0x20]
        pc = 0x6ebdbe; continue; // 6ebdb3: jmp 0x6ebdbe
      case 0x6ebdb5:
        R.ecx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6ebdb5: mov ecx, dword ptr [eax + 0x4792]
        R.eax = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6ebdbb: mov eax, dword ptr [ecx + 0x1c]
        pc = 0x6ebdbe; continue;
      case 0x6ebdbe:
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6ebdbe: mov edx, dword ptr [esi + 0x69]
        R.push((R.eax >>> 0)); // 6ebdc1: push eax
        R.push((R.edx >>> 0)); // 6ebdc2: push edx
        R.call(0x53ce90, { n: 2, thisEcx: false, calleeClean: false }); // 6ebdc3: call 0x53ce90
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ebdc8: mov ecx, dword ptr [esi + 0x19e]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ebdce: mov dl, byte ptr [esi + 0x27]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ebdd1: movsx eax, al
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6ebdd4: mov dword ptr [esp + 0x14], eax
        R.eax = (R.m.u32(((R.ecx + 0x4792) | 0) >>> 0)) | 0; // 6ebdd8: mov eax, dword ptr [ecx + 0x4792]
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6ebdde: fild dword ptr [esp + 0x14]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6ebde2: add esp, 8
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6ebde5: test dl, dl
        R.m.wf64(((R.esp + 0x28) | 0) >>> 0, R.st[0]); R.fpop(); // 6ebde7: fstp qword ptr [esp + 0x28]
        if (R.zf) { pc = 0x6ebdf2; continue; } // 6ebdeb: je 0x6ebdf2
        pc = 0x6ebded; continue;
      case 0x6ebded:
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6ebded: mov eax, dword ptr [eax + 0x20]
        pc = 0x6ebdf5; continue; // 6ebdf0: jmp 0x6ebdf5
      case 0x6ebdf2:
        R.eax = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6ebdf2: mov eax, dword ptr [eax + 0x1c]
        pc = 0x6ebdf5; continue;
      case 0x6ebdf5:
        R.edi = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6ebdf5: mov edi, dword ptr [esi + 0x6d]
        R.eax = (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6ebdf8: movsx eax, word ptr [eax + 0x80]
        R.edi = (((R.m.u16(((R.edi + 0xd) | 0) >>> 0)) << 16 >> 16)) | 0; // 6ebdff: movsx edi, word ptr [edi + 0xd]
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6ebe03: sub edi, eax
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edi >>> 0)); // 6ebe05: mov dword ptr [esp + 0xc], edi
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 6ebe09: fild dword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.002; // 6ebe0d: fmul qword ptr [0x969048]
        R.st[0] = R.st[0] + 1.5; // 6ebe13: fadd qword ptr [0x968940]
        R.m.wf64(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 6ebe19: fstp qword ptr [esp + 0x18]
        R.fpush(-4.0); // 6ebe1d: fld qword ptr [0x96d220]
        R.fcom(R.st[0], R.f64(((R.esp + 0x18) | 0))); R.fpop(); // 6ebe23: fcomp qword ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ebe27: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6ebe29: test ah, 0x41
        if (!R.zf) { pc = 0x6ebe40; continue; } // 6ebe2c: jne 0x6ebe40
        pc = 0x6ebe2e; continue;
      case 0x6ebe2e:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 6ebe2e: mov dword ptr [esp + 0x18], 0
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0xc0100000); // 6ebe36: mov dword ptr [esp + 0x1c], 0xc0100000
        pc = 0x6ebe61; continue; // 6ebe3e: jmp 0x6ebe61
      case 0x6ebe40:
        R.fpush(4.0); // 6ebe40: fld qword ptr [0x968938]
        R.fcom(R.st[0], R.f64(((R.esp + 0x18) | 0))); R.fpop(); // 6ebe46: fcomp qword ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ebe4a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6ebe4c: test ah, 1
        if (R.zf) { pc = 0x6ebe61; continue; } // 6ebe4f: je 0x6ebe61
        pc = 0x6ebe51; continue;
      case 0x6ebe51:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 6ebe51: mov dword ptr [esp + 0x18], 0
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x40100000); // 6ebe59: mov dword ptr [esp + 0x1c], 0x40100000
        pc = 0x6ebe61; continue;
      case 0x6ebe61:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6ebe61: test dl, dl
        if (R.zf) { pc = 0x6ebe70; continue; } // 6ebe63: je 0x6ebe70
        pc = 0x6ebe65; continue;
      case 0x6ebe65:
        R.ecx = (R.m.u32(((R.ecx + 0x4792) | 0) >>> 0)) | 0; // 6ebe65: mov ecx, dword ptr [ecx + 0x4792]
        R.eax = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 6ebe6b: mov eax, dword ptr [ecx + 0x20]
        pc = 0x6ebe79; continue; // 6ebe6e: jmp 0x6ebe79
      case 0x6ebe70:
        R.edx = (R.m.u32(((R.ecx + 0x4792) | 0) >>> 0)) | 0; // 6ebe70: mov edx, dword ptr [ecx + 0x4792]
        R.eax = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 6ebe76: mov eax, dword ptr [edx + 0x1c]
        pc = 0x6ebe79; continue;
      case 0x6ebe79:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 6ebe79: mov ecx, dword ptr [0xae1050]
        R.push((R.eax >>> 0)); // 6ebe7f: push eax
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6ebe80: mov eax, dword ptr [esi + 0x69]
        R.push((R.eax >>> 0)); // 6ebe83: push eax
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 6ebe84: call 0x4cf5f0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ebe89: test eax, eax
        if (R.zf) { pc = 0x6ebf18; continue; } // 6ebe8b: je 0x6ebf18
        pc = 0x6ebe91; continue;
      case 0x6ebe91:
        R.ecx = (((R.m.u8(((R.eax + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ebe91: movsx ecx, byte ptr [eax + 0x44]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ebe95: mov dl, byte ptr [eax + 0x4f]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 6ebe98: mov dword ptr [esp + 0xc], ecx
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 6ebe9c: fild dword ptr [esp + 0xc]
        R.edx = ((R.edx & 0xffffff00) | (((R.shr(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 6ebea0: shr dl, 4
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ebea3: movsx eax, dl
        R.st[0] = R.st[0] * 0.013333333333333334; // 6ebea6: fmul qword ptr [0x968ef8]
        R.sub((R.eax >>> 0), 0x8, 32); // 6ebeac: cmp eax, 8
        R.st[0] = R.st[0] + 0.5; // 6ebeaf: fadd qword ptr [0x968968]
        R.m.wf64(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6ebeb5: fstp qword ptr [esp + 0x10]
        if (!R.cBE) { pc = 0x6ebf18; continue; } // 6ebeb9: ja 0x6ebf18
        pc = 0x6ebebb; continue;
      case 0x6ebebb:
        pc = [0x6ebec2, 0x6ebece, 0x6ebeda, 0x6ebf18, 0x6ebee6, 0x6ebec2, 0x6ebef2, 0x6ebefe, 0x6ebf0a][R.eax >>> 0]; continue; // 6ebebb: jmp dword ptr [eax*4 + 0x6ebfe4]
      case 0x6ebec2:
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 6ebec2: fld qword ptr [esp + 0x10]
        R.st[0] = R.st[0] - 10.0; // 6ebec6: fsub qword ptr [0x9688b0]
        pc = 0x6ebf14; continue; // 6ebecc: jmp 0x6ebf14
      case 0x6ebece:
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 6ebece: fld qword ptr [esp + 0x10]
        R.st[0] = R.st[0] + 2.5; // 6ebed2: fadd qword ptr [0x968e18]
        pc = 0x6ebf14; continue; // 6ebed8: jmp 0x6ebf14
      case 0x6ebeda:
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 6ebeda: fld qword ptr [esp + 0x10]
        R.st[0] = R.st[0] + 2.0; // 6ebede: fadd qword ptr [0x968950]
        pc = 0x6ebf14; continue; // 6ebee4: jmp 0x6ebf14
      case 0x6ebee6:
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 6ebee6: fld qword ptr [esp + 0x10]
        R.st[0] = R.st[0] - 3.0; // 6ebeea: fsub qword ptr [0x968930]
        pc = 0x6ebf14; continue; // 6ebef0: jmp 0x6ebf14
      case 0x6ebef2:
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 6ebef2: fld qword ptr [esp + 0x10]
        R.st[0] = R.st[0] - 15.0; // 6ebef6: fsub qword ptr [0x968e08]
        pc = 0x6ebf14; continue; // 6ebefc: jmp 0x6ebf14
      case 0x6ebefe:
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 6ebefe: fld qword ptr [esp + 0x10]
        R.st[0] = R.st[0] - 20.0; // 6ebf02: fsub qword ptr [0x968ea8]
        pc = 0x6ebf14; continue; // 6ebf08: jmp 0x6ebf14
      case 0x6ebf0a:
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 6ebf0a: fld qword ptr [esp + 0x10]
        R.st[0] = R.st[0] - 50.0; // 6ebf0e: fsub qword ptr [0x968ff8]
        pc = 0x6ebf14; continue;
      case 0x6ebf14:
        R.m.wf64(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6ebf14: fstp qword ptr [esp + 0x10]
        pc = 0x6ebf18; continue;
      case 0x6ebf18:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ebf18: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ebf1b: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6ebf21: test cl, cl
        if (R.zf) { pc = 0x6ebf30; continue; } // 6ebf23: je 0x6ebf30
        pc = 0x6ebf25; continue;
      case 0x6ebf25:
        R.eax = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6ebf25: mov eax, dword ptr [eax + 0x4792]
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6ebf2b: mov eax, dword ptr [eax + 0x20]
        pc = 0x6ebf39; continue; // 6ebf2e: jmp 0x6ebf39
      case 0x6ebf30:
        R.ecx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6ebf30: mov ecx, dword ptr [eax + 0x4792]
        R.eax = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6ebf36: mov eax, dword ptr [ecx + 0x1c]
        pc = 0x6ebf39; continue;
      case 0x6ebf39:
        R.push((R.eax >>> 0)); // 6ebf39: push eax
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6ebf3a: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ebf3f: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ebf42: test eax, eax
        if (R.zf) { pc = 0x6ebf5e; continue; } // 6ebf44: je 0x6ebf5e
        pc = 0x6ebf46; continue;
      case 0x6ebf46:
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6ebf46: mov edx, dword ptr [esi + 0x69]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ebf49: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ebf4b: mov al, byte ptr [edx + 0x22]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 6ebf4e: mov dword ptr [esp + 0xc], eax
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 6ebf52: fild dword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 75.0; // 6ebf56: fmul qword ptr [0x96d520]
        pc = 0x6ebf7b; continue; // 6ebf5c: jmp 0x6ebf7b
      case 0x6ebf5e:
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6ebf5e: mov ecx, dword ptr [esi + 0x69]
        R.edx = (R.m.u32(((R.ecx + 0x42) | 0) >>> 0)) | 0; // 6ebf61: mov edx, dword ptr [ecx + 0x42]
        R.push((R.edx >>> 0)); // 6ebf64: push edx
        R.eax = (R.m.u32(((R.ecx + 0x3e) | 0) >>> 0)) | 0; // 6ebf65: mov eax, dword ptr [ecx + 0x3e]
        R.ecx = (0xae2c90) | 0; // 6ebf68: mov ecx, 0xae2c90
        R.push((R.eax >>> 0)); // 6ebf6d: push eax
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 6ebf6e: call 0x54cdb0
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 6ebf73: mov dword ptr [esp + 0xc], eax
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 6ebf77: fild dword ptr [esp + 0xc]
        pc = 0x6ebf7b; continue;
      case 0x6ebf7b:
        R.fcom(R.st[0], 1000.0); // 6ebf7b: fcom qword ptr [0x968908]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ebf81: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6ebf83: test ah, 0x41
        if (!R.zf) { pc = 0x6ebf9c; continue; } // 6ebf86: jne 0x6ebf9c
        pc = 0x6ebf88; continue;
      case 0x6ebf88:
        R.st[0] = R.st[0] - 1000.0; // 6ebf88: fsub qword ptr [0x968908]
        R.st[0] = R.st[0] * 0.000125; // 6ebf8e: fmul qword ptr [0x96a6b8]
        R.st[0] = R.st[0] + 1.0; // 6ebf94: fadd qword ptr [0x967890]
        pc = 0x6ebfa2; continue; // 6ebf9a: jmp 0x6ebfa2
      case 0x6ebf9c:
        R.fpop(); // 6ebf9c: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 6ebf9e: fld qword ptr [esp + 0x20]
        pc = 0x6ebfa2; continue;
      case 0x6ebfa2:
        R.ecx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6ebfa2: mov ecx, dword ptr [esi + 0x6d]
        R.edx = (((R.m.u8(((R.ecx + 0x2f) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ebfa5: movsx edx, byte ptr [ecx + 0x2f]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 6ebfa9: mov dword ptr [esp + 0xc], edx
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 6ebfad: fild dword ptr [esp + 0xc]
        R.st[0] = R.st[0] * R.st[1]; // 6ebfb1: fmul st(1)
        R.fpush(R.f64(((R.esp + 0x28) | 0))); // 6ebfb3: fld qword ptr [esp + 0x28]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 6ebfb7: fmul qword ptr [esp + 0x28]
        R.st[0] = R.st[0] + 5.0; // 6ebfbb: fadd qword ptr [0x9688a0]
        R.st[0] = R.st[0] * 0.1; // 6ebfc1: fmul qword ptr [0x967880]
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 6ebfc7: fsubp st(1)
        R.st[0] = R.st[0] + R.f64(((R.esp + 0x18) | 0)); // 6ebfc9: fadd qword ptr [esp + 0x18]
        R.st[0] = R.st[0] + R.f64(((R.esp + 0x10) | 0)); // 6ebfcd: fadd qword ptr [esp + 0x10]
        R.st[0] = R.st[0] + 0.5; // 6ebfd1: fadd qword ptr [0x968968]
        R.ftol(); // 6ebfd7: call 0x945640
        R.edi = (R.pop()) | 0; // 6ebfdc: pop edi
        R.esi = (R.pop()) | 0; // 6ebfdd: pop esi
        R.fpop(); // 6ebfde: fstp st(0)
        R.esp = ((R.ebp >>> 0)) | 0; // 6ebfe0: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 6ebfe2: pop ebp
        return R.ret(0); // 6ebfe3: ret 
      default: throw new Error(`f_6ebd70: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
