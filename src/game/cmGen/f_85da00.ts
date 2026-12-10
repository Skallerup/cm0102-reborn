// 0x85da00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b900=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_85da00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x85da00;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x85da00:
        R.esp = (R.sub((R.esp >>> 0), 0xc, 32)) | 0; // 85da00: sub esp, 0xc
        R.eax = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 85da03: mov eax, dword ptr [0x9cf2e4]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 85da08: mov ecx, dword ptr [esp + 0x10]
        R.push((R.esi >>> 0)); // 85da0c: push esi
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, 0x186a0); // 85da0d: mov dword ptr [esp + 4], 0x186a0
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 85da15: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 85da18: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 85da1b: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 85da1d: mov eax, dword ptr [0xae23a8]
        R.sub((R.ecx >>> 0), R.m.u32(((R.eax + R.edx * 2 + 0x80) | 0) >>> 0), 32); // 85da22: cmp ecx, dword ptr [eax + edx*2 + 0x80]
        if (!R.zf) { pc = 0x85da3f; continue; } // 85da29: jne 0x85da3f
        pc = 0x85da2b; continue;
      case 0x85da2b:
        R.sub(R.m.u16(((0xae2c92) | 0) >>> 0), 0x7d4, 16); // 85da2b: cmp word ptr [0xae2c92], 0x7d4
        if (!R.cf) { pc = 0x85da3f; continue; } // 85da34: jae 0x85da3f
        pc = 0x85da36; continue;
      case 0x85da36:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 85da36: xor eax, eax
        R.esi = (R.pop()) | 0; // 85da38: pop esi
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 85da39: add esp, 0xc
        return R.ret(5); // 85da3c: ret 0x14
      case 0x85da3f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85da3f: mov al, byte ptr [esp + 0x18]
        R.push((R.ebp >>> 0)); // 85da43: push ebp
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 85da44: test al, 8
        R.push((R.edi >>> 0)); // 85da46: push edi
        if (R.zf) { pc = 0x85dbe5; continue; } // 85da47: je 0x85dbe5
        pc = 0x85da4d; continue;
      case 0x85da4d:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 85da4d: mov edx, dword ptr [esp + 0x24]
        R.eax = (R.m.u32(((R.edx + 0x69) | 0) >>> 0)) | 0; // 85da51: mov eax, dword ptr [edx + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85da54: test eax, eax
        if (R.zf) { pc = 0x85dbe5; continue; } // 85da56: je 0x85dbe5
        pc = 0x85da5c; continue;
      case 0x85da5c:
        R.ebp = (R.m.u32(((R.eax + 0x38) | 0) >>> 0)) | 0; // 85da5c: mov ebp, dword ptr [eax + 0x38]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 85da5f: test ebp, ebp
        if (R.zf) { pc = 0x85dbe5; continue; } // 85da61: je 0x85dbe5
        pc = 0x85da67; continue;
      case 0x85da67:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 85da67: mov eax, dword ptr [esp + 0x28]
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 85da6b: mov eax, dword ptr [eax + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85da6e: test eax, eax
        if (R.zf) { pc = 0x85dbe5; continue; } // 85da70: je 0x85dbe5
        pc = 0x85da76; continue;
      case 0x85da76:
        R.edi = (R.m.u32(((R.eax + 0x38) | 0) >>> 0)) | 0; // 85da76: mov edi, dword ptr [eax + 0x38]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 85da79: test edi, edi
        if (R.zf) { pc = 0x85dbe5; continue; } // 85da7b: je 0x85dbe5
        pc = 0x85da81; continue;
      case 0x85da81:
        R.esi = (R.m.u32(((R.ecx + 0x38) | 0) >>> 0)) | 0; // 85da81: mov esi, dword ptr [ecx + 0x38]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 85da84: test esi, esi
        if (R.zf) { pc = 0x85dbe5; continue; } // 85da86: je 0x85dbe5
        pc = 0x85da8c; continue;
      case 0x85da8c:
        R.sub(R.m.u32(((R.ecx + 0x3c) | 0) >>> 0), 0x2710, 32); // 85da8c: cmp dword ptr [ecx + 0x3c], 0x2710
        if (R.cLE) { pc = 0x85dbe5; continue; } // 85da93: jle 0x85dbe5
        pc = 0x85da99; continue;
      case 0x85da99:
        R.fpush(R.f64(((R.ebp + 0x23) | 0))); // 85da99: fld qword ptr [ebp + 0x23]
        R.st[0] = R.st[0] - R.f64(((R.edi + 0x23) | 0)); // 85da9c: fsub qword ptr [edi + 0x23]
        R.push((R.ebx >>> 0)); // 85da9f: push ebx
        R.st[0] = Math.abs(R.st[0]); // 85daa0: fabs 
        R.fpush(R.f64(((R.ebp + 0x2b) | 0))); // 85daa2: fld qword ptr [ebp + 0x2b]
        R.st[0] = R.st[0] - R.f64(((R.edi + 0x2b) | 0)); // 85daa5: fsub qword ptr [edi + 0x2b]
        R.st[0] = Math.abs(R.st[0]); // 85daa8: fabs 
        R.fpush(R.st[0]); // 85daaa: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 85daac: fmul st(1)
        R.fpush(R.st[2]); // 85daae: fld st(2)
        R.st[0] = R.st[0] * R.st[3]; // 85dab0: fmul st(3)
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 85dab2: faddp st(1)
        R.st[0] = Math.sqrt(R.st[0]); // 85dab4: fsqrt 
        R.st[0] = R.st[0] * 44.44444444444444; // 85dab6: fmul qword ptr [0x96fe40]
        R.ftol(); // 85dabc: call 0x945640
        R.fpop(); // 85dac1: fstp st(0)
        R.fpop(); // 85dac3: fstp st(0)
        R.fpush(R.f64(((R.ebp + 0x23) | 0))); // 85dac5: fld qword ptr [ebp + 0x23]
        R.st[0] = R.st[0] - R.f64(((R.esi + 0x23) | 0)); // 85dac8: fsub qword ptr [esi + 0x23]
        R.ebx = ((R.eax >>> 0)) | 0; // 85dacb: mov ebx, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 85dacd: mov dword ptr [esp + 0x14], ebx
        R.st[0] = Math.abs(R.st[0]); // 85dad1: fabs 
        R.fpush(R.f64(((R.ebp + 0x2b) | 0))); // 85dad3: fld qword ptr [ebp + 0x2b]
        R.st[0] = R.st[0] - R.f64(((R.esi + 0x2b) | 0)); // 85dad6: fsub qword ptr [esi + 0x2b]
        R.st[0] = Math.abs(R.st[0]); // 85dad9: fabs 
        R.fpush(R.st[0]); // 85dadb: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 85dadd: fmul st(1)
        R.fpush(R.st[2]); // 85dadf: fld st(2)
        R.st[0] = R.st[0] * R.st[3]; // 85dae1: fmul st(3)
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 85dae3: faddp st(1)
        R.st[0] = Math.sqrt(R.st[0]); // 85dae5: fsqrt 
        R.st[0] = R.st[0] * 44.44444444444444; // 85dae7: fmul qword ptr [0x96fe40]
        R.ftol(); // 85daed: call 0x945640
        R.fpop(); // 85daf2: fstp st(0)
        R.fpop(); // 85daf4: fstp st(0)
        R.fpush(R.f64(((R.edi + 0x23) | 0))); // 85daf6: fld qword ptr [edi + 0x23]
        R.st[0] = R.st[0] - R.f64(((R.esi + 0x23) | 0)); // 85daf9: fsub qword ptr [esi + 0x23]
        R.ebp = ((R.eax >>> 0)) | 0; // 85dafc: mov ebp, eax
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ebp >>> 0)); // 85dafe: mov dword ptr [esp + 0x2c], ebp
        R.st[0] = Math.abs(R.st[0]); // 85db02: fabs 
        R.fpush(R.f64(((R.edi + 0x2b) | 0))); // 85db04: fld qword ptr [edi + 0x2b]
        R.st[0] = R.st[0] - R.f64(((R.esi + 0x2b) | 0)); // 85db07: fsub qword ptr [esi + 0x2b]
        R.st[0] = Math.abs(R.st[0]); // 85db0a: fabs 
        R.fpush(R.st[0]); // 85db0c: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 85db0e: fmul st(1)
        R.fpush(R.st[2]); // 85db10: fld st(2)
        R.st[0] = R.st[0] * R.st[3]; // 85db12: fmul st(3)
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 85db14: faddp st(1)
        R.st[0] = Math.sqrt(R.st[0]); // 85db16: fsqrt 
        R.st[0] = R.st[0] * 44.44444444444444; // 85db18: fmul qword ptr [0x96fe40]
        R.ftol(); // 85db1e: call 0x945640
        R.fpop(); // 85db23: fstp st(0)
        R.sub((R.ebx >>> 0), 0x1e, 32); // 85db25: cmp ebx, 0x1e
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 85db28: mov dword ptr [esp + 0x28], eax
        R.fpop(); // 85db2c: fstp st(0)
        R.ebx = (R.pop()) | 0; // 85db2e: pop ebx
        if (!R.cL) { pc = 0x85db7f; continue; } // 85db2f: jge 0x85db7f
        pc = 0x85db31; continue;
      case 0x85db31:
        R.sub((R.ebp >>> 0), 0xf, 32); // 85db31: cmp ebp, 0xf
        if (!R.cL) { pc = 0x85db48; continue; } // 85db34: jge 0x85db48
        pc = 0x85db36; continue;
      case 0x85db36:
        R.sub((R.eax >>> 0), 0xf, 32); // 85db36: cmp eax, 0xf
        if (!R.cL) { pc = 0x85db48; continue; } // 85db39: jge 0x85db48
        pc = 0x85db3b; continue;
      case 0x85db3b:
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, 0x30d40); // 85db3b: mov dword ptr [esp + 0xc], 0x30d40
        pc = 0x85dbe5; continue; // 85db43: jmp 0x85dbe5
      case 0x85db48:
        R.sub((R.ebp >>> 0), 0x1e, 32); // 85db48: cmp ebp, 0x1e
        if (!R.cL) { pc = 0x85db5f; continue; } // 85db4b: jge 0x85db5f
        pc = 0x85db4d; continue;
      case 0x85db4d:
        R.sub((R.eax >>> 0), 0x1e, 32); // 85db4d: cmp eax, 0x1e
        if (!R.cL) { pc = 0x85db5f; continue; } // 85db50: jge 0x85db5f
        pc = 0x85db52; continue;
      case 0x85db52:
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, 0x2bf20); // 85db52: mov dword ptr [esp + 0xc], 0x2bf20
        pc = 0x85dbe5; continue; // 85db5a: jmp 0x85dbe5
      case 0x85db5f:
        R.sub((R.ebp >>> 0), 0x32, 32); // 85db5f: cmp ebp, 0x32
        if (!R.cL) { pc = 0x85db73; continue; } // 85db62: jge 0x85db73
        pc = 0x85db64; continue;
      case 0x85db64:
        R.sub((R.eax >>> 0), 0x32, 32); // 85db64: cmp eax, 0x32
        if (!R.cL) { pc = 0x85db73; continue; } // 85db67: jge 0x85db73
        pc = 0x85db69; continue;
      case 0x85db69:
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, 0x222e0); // 85db69: mov dword ptr [esp + 0xc], 0x222e0
        pc = 0x85dbe5; continue; // 85db71: jmp 0x85dbe5
      case 0x85db73:
        R.sub((R.ebp >>> 0), 0x64, 32); // 85db73: cmp ebp, 0x64
        if (!R.cL) { pc = 0x85dbdd; continue; } // 85db76: jge 0x85dbdd
        pc = 0x85db78; continue;
      case 0x85db78:
        R.sub((R.eax >>> 0), 0x64, 32); // 85db78: cmp eax, 0x64
        if (R.cL) { pc = 0x85dbe5; continue; } // 85db7b: jl 0x85dbe5
        pc = 0x85db7d; continue;
      case 0x85db7d:
        pc = 0x85dbdd; continue; // 85db7d: jmp 0x85dbdd
      case 0x85db7f:
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 85db7f: fild dword ptr [esp + 0x28]
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 85db83: fild dword ptr [esp + 0x10]
        R.fpush(R.st[0]); // 85db87: fld st(0)
        R.st[0] = R.st[0] * 0.5882352941176471; // 85db89: fmul qword ptr [0x96fe38]
        R.fpush(R.st[2]); // 85db8f: fld st(2)
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 85db91: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85db93: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 85db95: test ah, 1
        if (R.zf) { pc = 0x85dbb7; continue; } // 85db98: je 0x85dbb7
        pc = 0x85db9a; continue;
      case 0x85db9a:
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 85db9a: fild dword ptr [esp + 0x24]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 85db9e: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85dba0: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 85dba2: test ah, 1
        R.fpop(); // 85dba5: fstp st(0)
        if (R.zf) { pc = 0x85dbb9; continue; } // 85dba7: je 0x85dbb9
        pc = 0x85dba9; continue;
      case 0x85dba9:
        R.fpop(); // 85dba9: fstp st(0)
        R.fpop(); // 85dbab: fstp st(0)
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, 0x30d40); // 85dbad: mov dword ptr [esp + 0xc], 0x30d40
        pc = 0x85dbe5; continue; // 85dbb5: jmp 0x85dbe5
      case 0x85dbb7:
        R.fpop(); // 85dbb7: fstp st(0)
        pc = 0x85dbb9; continue;
      case 0x85dbb9:
        R.st[0] = R.st[0] * 0.8333333333333334; // 85dbb9: fmul qword ptr [0x969088]
        R.m.wf64(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 85dbbf: fstp qword ptr [esp + 0x10]
        R.fcom(R.st[0], R.f64(((R.esp + 0x10) | 0))); R.fpop(); // 85dbc3: fcomp qword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85dbc7: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 85dbc9: test ah, 1
        if (R.zf) { pc = 0x85dbdd; continue; } // 85dbcc: je 0x85dbdd
        pc = 0x85dbce; continue;
      case 0x85dbce:
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 85dbce: fild dword ptr [esp + 0x24]
        R.fcom(R.st[0], R.f64(((R.esp + 0x10) | 0))); R.fpop(); // 85dbd2: fcomp qword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85dbd6: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 85dbd8: test ah, 1
        if (!R.zf) { pc = 0x85dbe5; continue; } // 85dbdb: jne 0x85dbe5
        pc = 0x85dbdd; continue;
      case 0x85dbdd:
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, 0xc350); // 85dbdd: mov dword ptr [esp + 0xc], 0xc350
        pc = 0x85dbe5; continue;
      case 0x85dbe5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85dbe5: mov al, byte ptr [esp + 0x20]
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 85dbe9: test al, 0x20
        if (R.zf) { pc = 0x85dd62; continue; } // 85dbeb: je 0x85dd62
        pc = 0x85dbf1; continue;
      case 0x85dbf1:
        R.esi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 85dbf1: mov esi, dword ptr [esp + 0x2c]
        R.eax = (0x2710) | 0; // 85dbf5: mov eax, 0x2710
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 85dbfa: test esi, esi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 85dbfc: mov dword ptr [esp + 0x20], eax
        if (R.zf) { pc = 0x85dc5e; continue; } // 85dc00: je 0x85dc5e
        pc = 0x85dc02; continue;
      case 0x85dc02:
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 85dc02: mov ecx, dword ptr [esi + 0x1c]
        R.push((R.ecx >>> 0)); // 85dc05: push ecx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 85dc06: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 85dc0b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85dc0e: test eax, eax
        if (R.zf) { pc = 0x85dc19; continue; } // 85dc10: je 0x85dc19
        pc = 0x85dc12; continue;
      case 0x85dc12:
        R.eax = (0xea60) | 0; // 85dc12: mov eax, 0xea60
        pc = 0x85dc5a; continue; // 85dc17: jmp 0x85dc5a
      case 0x85dc19:
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 85dc19: mov edx, dword ptr [esi + 0x20]
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 85dc1c: mov eax, dword ptr [esi + 0x1c]
        R.edi = (R.m.u32(((R.edx + 0x73) | 0) >>> 0)) | 0; // 85dc1f: mov edi, dword ptr [edx + 0x73]
        R.ecx = (R.m.u32(((R.eax + 0x73) | 0) >>> 0)) | 0; // 85dc22: mov ecx, dword ptr [eax + 0x73]
        R.eax = (((R.ecx + R.edi) | 0)) | 0; // 85dc25: lea eax, [ecx + edi]
        R.sub((R.eax >>> 0), 0x1388, 32); // 85dc28: cmp eax, 0x1388
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 85dc2d: mov dword ptr [esp + 0x20], eax
        if (!R.cL) { pc = 0x85dc3a; continue; } // 85dc31: jge 0x85dc3a
        pc = 0x85dc33; continue;
      case 0x85dc33:
        R.eax = (0x1388) | 0; // 85dc33: mov eax, 0x1388
        pc = 0x85dc5a; continue; // 85dc38: jmp 0x85dc5a
      case 0x85dc3a:
        R.sub((R.eax >>> 0), 0x9c40, 32); // 85dc3a: cmp eax, 0x9c40
        if (R.cLE) { pc = 0x85dc5e; continue; } // 85dc3f: jle 0x85dc5e
        pc = 0x85dc41; continue;
      case 0x85dc41:
        R.edx = R.eax < 0 ? -1 : 0; // 85dc41: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 85dc42: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 85dc44: sar eax, 1
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 85dc46: cmp eax, ecx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 85dc48: mov dword ptr [esp + 0x20], eax
        if (!R.cLE) { pc = 0x85dc54; continue; } // 85dc4c: jg 0x85dc54
        pc = 0x85dc4e; continue;
      case 0x85dc4e:
        R.eax = ((R.ecx >>> 0)) | 0; // 85dc4e: mov eax, ecx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 85dc50: mov dword ptr [esp + 0x20], eax
        pc = 0x85dc54; continue;
      case 0x85dc54:
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 85dc54: cmp eax, edi
        if (!R.cLE) { pc = 0x85dc5e; continue; } // 85dc56: jg 0x85dc5e
        pc = 0x85dc58; continue;
      case 0x85dc58:
        R.eax = ((R.edi >>> 0)) | 0; // 85dc58: mov eax, edi
        pc = 0x85dc5a; continue;
      case 0x85dc5a:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 85dc5a: mov dword ptr [esp + 0x20], eax
        pc = 0x85dc5e; continue;
      case 0x85dc5e:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 85dc5e: mov ecx, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((R.ecx + 0x3c) | 0) >>> 0)) | 0; // 85dc62: mov ecx, dword ptr [ecx + 0x3c]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 85dc65: cmp ecx, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 85dc67: mov dword ptr [esp + 0x1c], ecx
        if (R.cLE) { pc = 0x85dc80; continue; } // 85dc6b: jle 0x85dc80
        pc = 0x85dc6d; continue;
      case 0x85dc6d:
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 85dc6d: fild dword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 1.2; // 85dc71: fmul qword ptr [0x968978]
        R.ftol(); // 85dc77: call 0x945640
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 85dc7c: mov dword ptr [esp + 0xc], eax
        pc = 0x85dc80; continue;
      case 0x85dc80:
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 85dc80: fild dword ptr [esp + 0x1c]
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 85dc84: fild dword ptr [esp + 0x20]
        R.fpush(R.st[0]); // 85dc88: fld st(0)
        R.st[0] = R.st[0] * 1.5; // 85dc8a: fmul qword ptr [0x968940]
        R.m.wf64(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 85dc90: fstp qword ptr [esp + 0x10]
        R.fpush(R.st[1]); // 85dc94: fld st(1)
        R.fcom(R.st[0], R.f64(((R.esp + 0x10) | 0))); R.fpop(); // 85dc96: fcomp qword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85dc9a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 85dc9c: test ah, 0x41
        if (!R.zf) { pc = 0x85dcc5; continue; } // 85dc9f: jne 0x85dcc5
        pc = 0x85dca1; continue;
      case 0x85dca1:
        R.fpop(); // 85dca1: fstp st(0)
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 85dca3: fild dword ptr [esp + 0xc]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 85dca7: fxch st(1)
        R.st[0] = R.st[0] - R.f64(((R.esp + 0x10) | 0)); // 85dca9: fsub qword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 8.333333333333333e-05; // 85dcad: fmul qword ptr [0x96fe30]
        R.st[0] = R.st[0] + 1.0; // 85dcb3: fadd qword ptr [0x967890]
        R.st[1] = R.st[1] / R.st[0]; R.fpop(); // 85dcb9: fdivp st(1)
        R.ftol(); // 85dcbb: call 0x945640
        pc = 0x85dd76; continue; // 85dcc0: jmp 0x85dd76
      case 0x85dcc5:
        R.fpush(R.st[0]); // 85dcc5: fld st(0)
        R.st[0] = R.st[0] * 0.3; // 85dcc7: fmul qword ptr [0x968e80]
        R.fpush(R.st[2]); // 85dccd: fld st(2)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 85dccf: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85dcd1: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 85dcd3: test ah, 1
        if (R.zf) { pc = 0x85dcf0; continue; } // 85dcd6: je 0x85dcf0
        pc = 0x85dcd8; continue;
      case 0x85dcd8:
        R.fpop(); // 85dcd8: fstp st(0)
        R.fpop(); // 85dcda: fstp st(0)
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 85dcdc: fild dword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.1; // 85dce0: fmul qword ptr [0x967880]
        R.ftol(); // 85dce6: call 0x945640
        pc = 0x85dd76; continue; // 85dceb: jmp 0x85dd76
      case 0x85dcf0:
        R.fpush(R.st[0]); // 85dcf0: fld st(0)
        R.st[0] = R.st[0] * 0.5; // 85dcf2: fmul qword ptr [0x968968]
        R.fpush(R.st[2]); // 85dcf8: fld st(2)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 85dcfa: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85dcfc: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 85dcfe: test ah, 1
        if (R.zf) { pc = 0x85dd18; continue; } // 85dd01: je 0x85dd18
        pc = 0x85dd03; continue;
      case 0x85dd03:
        R.fpop(); // 85dd03: fstp st(0)
        R.fpop(); // 85dd05: fstp st(0)
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 85dd07: fild dword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.3; // 85dd0b: fmul qword ptr [0x968e80]
        R.ftol(); // 85dd11: call 0x945640
        pc = 0x85dd76; continue; // 85dd16: jmp 0x85dd76
      case 0x85dd18:
        R.fpush(R.st[0]); // 85dd18: fld st(0)
        R.st[0] = R.st[0] * 0.7; // 85dd1a: fmul qword ptr [0x968e40]
        R.fpush(R.st[2]); // 85dd20: fld st(2)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 85dd22: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85dd24: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 85dd26: test ah, 1
        if (R.zf) { pc = 0x85dd40; continue; } // 85dd29: je 0x85dd40
        pc = 0x85dd2b; continue;
      case 0x85dd2b:
        R.fpop(); // 85dd2b: fstp st(0)
        R.fpop(); // 85dd2d: fstp st(0)
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 85dd2f: fild dword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.7; // 85dd33: fmul qword ptr [0x968e40]
        R.ftol(); // 85dd39: call 0x945640
        pc = 0x85dd76; continue; // 85dd3e: jmp 0x85dd76
      case 0x85dd40:
        R.st[0] = R.st[0] * 0.9; // 85dd40: fmul qword ptr [0x9689d8]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 85dd46: fxch st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 85dd48: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85dd4a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 85dd4c: test ah, 1
        if (R.zf) { pc = 0x85dd7a; continue; } // 85dd4f: je 0x85dd7a
        pc = 0x85dd51; continue;
      case 0x85dd51:
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 85dd51: fild dword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.9; // 85dd55: fmul qword ptr [0x9689d8]
        R.ftol(); // 85dd5b: call 0x945640
        pc = 0x85dd76; continue; // 85dd60: jmp 0x85dd76
      case 0x85dd62:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 85dd62: test al, 4
        if (R.zf) { pc = 0x85dd7a; continue; } // 85dd64: je 0x85dd7a
        pc = 0x85dd66; continue;
      case 0x85dd66:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 85dd66: mov edx, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.edx + 0x3c) | 0) >>> 0)) | 0; // 85dd6a: mov eax, dword ptr [edx + 0x3c]
        R.push((R.eax >>> 0)); // 85dd6d: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 85dd6e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 85dd73: add esp, 4
        pc = 0x85dd76; continue;
      case 0x85dd76:
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 85dd76: mov dword ptr [esp + 0xc], eax
        pc = 0x85dd7a; continue;
      case 0x85dd7a:
        R.push(0x64); // 85dd7a: push 0x64
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 85dd7c: call 0x90cfc0
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 85dd81: mov dword ptr [esp + 0x20], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 85dd85: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 85dd88: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.004; // 85dd8c: fmul qword ptr [0x968d60]
        R.st[0] = R.st[0] + 0.8; // 85dd92: fadd qword ptr [0x9689b0]
        R.st[0] = R.st[0] * R.m.s32(((R.esp + 0xc) | 0) >>> 0); // 85dd98: fimul dword ptr [esp + 0xc]
        R.ftol(); // 85dd9c: call 0x945640
        R.edi = (R.pop()) | 0; // 85dda1: pop edi
        R.ebp = (R.pop()) | 0; // 85dda2: pop ebp
        R.esi = (R.pop()) | 0; // 85dda3: pop esi
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 85dda4: add esp, 0xc
        return R.ret(5); // 85dda7: ret 0x14
      default: throw new Error(`f_85da00: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
