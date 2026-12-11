// 0x6beeb0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5c6710=1tc, 6c06b0=2tc, 6c07a0=2tc, 6c0890=2tc, 6c0980=2tc, 6c0a70=2tc, 6c0b70=2tc, 6c0c60=1tc, 6c2050=2tc, 6c2310=2tc, 6c23f0=2tc, 6c2750=1tc, 6c2880=1tc, 6cda20=2tc, 6d0980=4tc, 6d6f70=7tc, 717410=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';
import { ROT } from './x86';

const RO_6c069c_1u = [0x0, 0x1, 0x1, 0x1, 0x2, 0x2, 0x2, 0x3, 0x3, 0x3, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0xf, 0xbe, 0x54, 0x24, 0x4, 0x53, 0x56, 0x8d, 0x4, 0xd5, 0x0, 0x0, 0x0, 0x0, 0x57, 0x2b, 0xc2, 0x66, 0x8b, 0x7c, 0x24, 0x14, 0xc1, 0xe0, 0x5, 0x2b, 0xc2, 0xbb, 0x14, 0x0, 0x0, 0x0, 0x8d, 0x4, 0x80, 0x8d, 0xb4, 0xc1, 0x96, 0x47, 0x0, 0x0, 0x8a, 0x46, 0x19, 0x84, 0xc0, 0xf, 0x8c, 0xa0, 0x0, 0x0, 0x0, 0x8b, 0xce, 0xe8, 0x24, 0x6d, 0x5, 0x0, 0xa8, 0x1, 0xf, 0x85, 0x91, 0x0, 0x0, 0x0, 0xa8, 0x2, 0x74, 0x13, 0xf, 0xbf, 0xcf, 0x89, 0x4c, 0x24, 0x10, 0xdb, 0x44, 0x24, 0x10, 0xdc, 0xd, 0x18, 0x89, 0x96, 0x0, 0xeb, 0x71, 0xa8, 0x4, 0x74, 0x13, 0xf, 0xbf, 0xd7, 0x89, 0x54, 0x24, 0x10, 0xdb, 0x44, 0x24, 0x10, 0xdc, 0xd, 0x20, 0x8f, 0x96, 0x0, 0xeb, 0x5a, 0xa8, 0x8, 0x74, 0x13, 0xf, 0xbf, 0xc7, 0x89, 0x44, 0x24, 0x10, 0xdb, 0x44, 0x24, 0x10, 0xdc, 0xd, 0x28, 0xd3, 0x96, 0x0, 0xeb, 0x43, 0xa8, 0x10, 0x74, 0x13, 0xf, 0xbf, 0xcf, 0x89, 0x4c, 0x24, 0x10, 0xdb, 0x44, 0x24, 0x10, 0xdc, 0xd, 0x40, 0x90, 0x96, 0x0, 0xeb, 0x2c, 0xa8, 0x20, 0x74, 0x13, 0xf, 0xbf, 0xd7, 0x89, 0x54, 0x24, 0x10, 0xdb, 0x44, 0x24, 0x10, 0xdc, 0xd, 0x78, 0x89, 0x96, 0x0, 0xeb, 0x15, 0xa8, 0x40, 0x74, 0x1a, 0xf, 0xbf, 0xc7, 0x89, 0x44, 0x24, 0x10, 0xdb, 0x44, 0x24, 0x10, 0xdc, 0xd, 0x88, 0x8f, 0x96, 0x0, 0xe8, 0xbf, 0x4e, 0x28, 0x0, 0x66, 0x1, 0x46, 0x35, 0x81, 0xc6, 0xbe, 0x1, 0x0, 0x0, 0x4b, 0xf, 0x85, 0x48, 0xff, 0xff, 0xff, 0x5f, 0x5e, 0x5b, 0xc2, 0x8, 0x0, 0x90, 0x90, 0x90, 0x90];

export function f_6beeb0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6beeb0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6beeb0:
        R.esp = (R.sub((R.esp >>> 0), 0x38, 32)) | 0; // 6beeb0: sub esp, 0x38
        R.push((R.ebx >>> 0)); // 6beeb3: push ebx
        R.push((R.ebp >>> 0)); // 6beeb4: push ebp
        R.push((R.esi >>> 0)); // 6beeb5: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6beeb6: mov esi, ecx
        R.push((R.edi >>> 0)); // 6beeb8: push edi
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x0); // 6beeb9: mov byte ptr [esp + 0x20], 0
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 6beebe: mov byte ptr [esp + 0x13], 0
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, 0x0); // 6beec3: mov byte ptr [esp + 0x15], 0
        R.m.w16(((R.esi + 0x8ed0) | 0) >>> 0, 0x0); // 6beec8: mov word ptr [esi + 0x8ed0], 0
        R.m.w16(((R.esi + 0x8ed4) | 0) >>> 0, 0x1ef); // 6beed1: mov word ptr [esi + 0x8ed4], 0x1ef
        pc = 0x6beeda; continue;
      case 0x6beeda:
        R.push(0x0); // 6beeda: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 6beedc: mov ecx, esi
        R.call(0x6c0c60, { n: 1, thisEcx: true, calleeClean: true }); // 6beede: call 0x6c0c60
        R.push(0x1); // 6beee3: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 6beee5: mov ecx, esi
        R.call(0x6c0c60, { n: 1, thisEcx: true, calleeClean: true }); // 6beee7: call 0x6c0c60
        R.eax = (((R.m.u16(((R.esi + 0x1da) | 0) >>> 0)) << 16 >> 16)) | 0; // 6beeec: movsx eax, word ptr [esi + 0x1da]
        R.ecx = (((R.m.u16(((R.esi + 0x1dc) | 0) >>> 0)) << 16 >> 16)) | 0; // 6beef3: movsx ecx, word ptr [esi + 0x1dc]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 6beefa: mov dword ptr [esp + 0x3c], eax
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 6beefe: fild dword ptr [esp + 0x3c]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 6bef02: mov dword ptr [esp + 0x3c], ecx
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 6bef06: fild dword ptr [esp + 0x3c]
        R.fpush(R.st[0]); // 6bef0a: fld st(0)
        R.st[0] = R.st[0] * 0.5; // 6bef0c: fmul qword ptr [0x968968]
        R.m.wf64(((R.esp + 0x3c) | 0) >>> 0, R.st[0]); R.fpop(); // 6bef12: fstp qword ptr [esp + 0x3c]
        R.fpush(R.st[1]); // 6bef16: fld st(1)
        R.fcom(R.st[0], R.f64(((R.esp + 0x3c) | 0))); R.fpop(); // 6bef18: fcomp qword ptr [esp + 0x3c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6bef1c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6bef1e: test ah, 1
        if (R.zf) { pc = 0x6bef2d; continue; } // 6bef21: je 0x6bef2d
        pc = 0x6bef23; continue;
      case 0x6bef23:
        R.fpop(); // 6bef23: fstp st(0)
        R.fpop(); // 6bef25: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x3c) | 0))); // 6bef27: fld qword ptr [esp + 0x3c]
        pc = 0x6bef42; continue; // 6bef2b: jmp 0x6bef42
      case 0x6bef2d:
        R.st[0] = R.st[0] + R.st[0]; // 6bef2d: fadd st(0), st(0)
        R.m.wf64(((R.esp + 0x3c) | 0) >>> 0, R.st[0]); R.fpop(); // 6bef2f: fstp qword ptr [esp + 0x3c]
        R.fcom(R.st[0], R.f64(((R.esp + 0x3c) | 0))); R.fpop(); // 6bef33: fcomp qword ptr [esp + 0x3c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6bef37: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6bef39: test ah, 0x41
        if (!R.zf) { pc = 0x6bef4e; continue; } // 6bef3c: jne 0x6bef4e
        pc = 0x6bef3e; continue;
      case 0x6bef3e:
        R.fpush(R.f64(((R.esp + 0x3c) | 0))); // 6bef3e: fld qword ptr [esp + 0x3c]
        pc = 0x6bef42; continue;
      case 0x6bef42:
        R.ftol(); // 6bef42: call 0x945640
        R.m.w16(((R.esi + 0x1da) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6bef47: mov word ptr [esi + 0x1da], ax
        pc = 0x6bef4e; continue;
      case 0x6bef4e:
        R.edx = (((R.m.u16(((R.esi + 0x1de) | 0) >>> 0)) << 16 >> 16)) | 0; // 6bef4e: movsx edx, word ptr [esi + 0x1de]
        R.eax = (((R.m.u16(((R.esi + 0x1e0) | 0) >>> 0)) << 16 >> 16)) | 0; // 6bef55: movsx eax, word ptr [esi + 0x1e0]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edx >>> 0)); // 6bef5c: mov dword ptr [esp + 0x3c], edx
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 6bef60: fild dword ptr [esp + 0x3c]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 6bef64: mov dword ptr [esp + 0x3c], eax
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 6bef68: fild dword ptr [esp + 0x3c]
        R.fpush(R.st[0]); // 6bef6c: fld st(0)
        R.st[0] = R.st[0] * 0.5; // 6bef6e: fmul qword ptr [0x968968]
        R.m.wf64(((R.esp + 0x3c) | 0) >>> 0, R.st[0]); R.fpop(); // 6bef74: fstp qword ptr [esp + 0x3c]
        R.fpush(R.st[1]); // 6bef78: fld st(1)
        R.fcom(R.st[0], R.f64(((R.esp + 0x3c) | 0))); R.fpop(); // 6bef7a: fcomp qword ptr [esp + 0x3c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6bef7e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6bef80: test ah, 1
        if (R.zf) { pc = 0x6bef8f; continue; } // 6bef83: je 0x6bef8f
        pc = 0x6bef85; continue;
      case 0x6bef85:
        R.fpop(); // 6bef85: fstp st(0)
        R.fpop(); // 6bef87: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x3c) | 0))); // 6bef89: fld qword ptr [esp + 0x3c]
        pc = 0x6befa4; continue; // 6bef8d: jmp 0x6befa4
      case 0x6bef8f:
        R.st[0] = R.st[0] + R.st[0]; // 6bef8f: fadd st(0), st(0)
        R.m.wf64(((R.esp + 0x3c) | 0) >>> 0, R.st[0]); R.fpop(); // 6bef91: fstp qword ptr [esp + 0x3c]
        R.fcom(R.st[0], R.f64(((R.esp + 0x3c) | 0))); R.fpop(); // 6bef95: fcomp qword ptr [esp + 0x3c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6bef99: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6bef9b: test ah, 0x41
        if (!R.zf) { pc = 0x6befb0; continue; } // 6bef9e: jne 0x6befb0
        pc = 0x6befa0; continue;
      case 0x6befa0:
        R.fpush(R.f64(((R.esp + 0x3c) | 0))); // 6befa0: fld qword ptr [esp + 0x3c]
        pc = 0x6befa4; continue;
      case 0x6befa4:
        R.ftol(); // 6befa4: call 0x945640
        R.m.w16(((R.esi + 0x1de) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6befa9: mov word ptr [esi + 0x1de], ax
        pc = 0x6befb0; continue;
      case 0x6befb0:
        R.ecx = (((R.m.u16(((R.esi + 0x1e2) | 0) >>> 0)) << 16 >> 16)) | 0; // 6befb0: movsx ecx, word ptr [esi + 0x1e2]
        R.edx = (((R.m.u16(((R.esi + 0x1e4) | 0) >>> 0)) << 16 >> 16)) | 0; // 6befb7: movsx edx, word ptr [esi + 0x1e4]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 6befbe: mov dword ptr [esp + 0x3c], ecx
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 6befc2: fild dword ptr [esp + 0x3c]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edx >>> 0)); // 6befc6: mov dword ptr [esp + 0x3c], edx
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 6befca: fild dword ptr [esp + 0x3c]
        R.fpush(R.st[0]); // 6befce: fld st(0)
        R.st[0] = R.st[0] * 0.5; // 6befd0: fmul qword ptr [0x968968]
        R.m.wf64(((R.esp + 0x3c) | 0) >>> 0, R.st[0]); R.fpop(); // 6befd6: fstp qword ptr [esp + 0x3c]
        R.fpush(R.st[1]); // 6befda: fld st(1)
        R.fcom(R.st[0], R.f64(((R.esp + 0x3c) | 0))); R.fpop(); // 6befdc: fcomp qword ptr [esp + 0x3c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6befe0: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6befe2: test ah, 1
        if (R.zf) { pc = 0x6beff1; continue; } // 6befe5: je 0x6beff1
        pc = 0x6befe7; continue;
      case 0x6befe7:
        R.fpop(); // 6befe7: fstp st(0)
        R.fpop(); // 6befe9: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x3c) | 0))); // 6befeb: fld qword ptr [esp + 0x3c]
        pc = 0x6bf006; continue; // 6befef: jmp 0x6bf006
      case 0x6beff1:
        R.st[0] = R.st[0] + R.st[0]; // 6beff1: fadd st(0), st(0)
        R.m.wf64(((R.esp + 0x3c) | 0) >>> 0, R.st[0]); R.fpop(); // 6beff3: fstp qword ptr [esp + 0x3c]
        R.fcom(R.st[0], R.f64(((R.esp + 0x3c) | 0))); R.fpop(); // 6beff7: fcomp qword ptr [esp + 0x3c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6beffb: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6beffd: test ah, 0x41
        if (!R.zf) { pc = 0x6bf012; continue; } // 6bf000: jne 0x6bf012
        pc = 0x6bf002; continue;
      case 0x6bf002:
        R.fpush(R.f64(((R.esp + 0x3c) | 0))); // 6bf002: fld qword ptr [esp + 0x3c]
        pc = 0x6bf006; continue;
      case 0x6bf006:
        R.ftol(); // 6bf006: call 0x945640
        R.m.w16(((R.esi + 0x1e2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6bf00b: mov word ptr [esi + 0x1e2], ax
        pc = 0x6bf012; continue;
      case 0x6bf012:
        R.eax = (((R.m.u16(((R.esi + 0x1e6) | 0) >>> 0)) << 16 >> 16)) | 0; // 6bf012: movsx eax, word ptr [esi + 0x1e6]
        R.ecx = (((R.m.u16(((R.esi + 0x1e8) | 0) >>> 0)) << 16 >> 16)) | 0; // 6bf019: movsx ecx, word ptr [esi + 0x1e8]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 6bf020: mov dword ptr [esp + 0x3c], eax
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 6bf024: fild dword ptr [esp + 0x3c]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 6bf028: mov dword ptr [esp + 0x3c], ecx
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 6bf02c: fild dword ptr [esp + 0x3c]
        R.fpush(R.st[0]); // 6bf030: fld st(0)
        R.st[0] = R.st[0] * 0.5; // 6bf032: fmul qword ptr [0x968968]
        R.m.wf64(((R.esp + 0x3c) | 0) >>> 0, R.st[0]); R.fpop(); // 6bf038: fstp qword ptr [esp + 0x3c]
        R.fpush(R.st[1]); // 6bf03c: fld st(1)
        R.fcom(R.st[0], R.f64(((R.esp + 0x3c) | 0))); R.fpop(); // 6bf03e: fcomp qword ptr [esp + 0x3c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6bf042: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6bf044: test ah, 1
        if (R.zf) { pc = 0x6bf053; continue; } // 6bf047: je 0x6bf053
        pc = 0x6bf049; continue;
      case 0x6bf049:
        R.fpop(); // 6bf049: fstp st(0)
        R.fpop(); // 6bf04b: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x3c) | 0))); // 6bf04d: fld qword ptr [esp + 0x3c]
        pc = 0x6bf068; continue; // 6bf051: jmp 0x6bf068
      case 0x6bf053:
        R.st[0] = R.st[0] + R.st[0]; // 6bf053: fadd st(0), st(0)
        R.m.wf64(((R.esp + 0x3c) | 0) >>> 0, R.st[0]); R.fpop(); // 6bf055: fstp qword ptr [esp + 0x3c]
        R.fcom(R.st[0], R.f64(((R.esp + 0x3c) | 0))); R.fpop(); // 6bf059: fcomp qword ptr [esp + 0x3c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6bf05d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6bf05f: test ah, 0x41
        if (!R.zf) { pc = 0x6bf074; continue; } // 6bf062: jne 0x6bf074
        pc = 0x6bf064; continue;
      case 0x6bf064:
        R.fpush(R.f64(((R.esp + 0x3c) | 0))); // 6bf064: fld qword ptr [esp + 0x3c]
        pc = 0x6bf068; continue;
      case 0x6bf068:
        R.ftol(); // 6bf068: call 0x945640
        R.m.w16(((R.esi + 0x1e6) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6bf06d: mov word ptr [esi + 0x1e6], ax
        pc = 0x6bf074; continue;
      case 0x6bf074:
        R.push(0x2); // 6bf074: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bf076: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6bf07b: add esp, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6bf07e: xor bl, bl
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bf080: mov byte ptr [esp + 0x17], al
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6bf084: mov byte ptr [esp + 0x16], bl
        pc = 0x6bf088; continue;
      case 0x6bf088:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1a8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bf088: mov al, byte ptr [esi + 0x1a8]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bf08e: test al, al
        if (!R.zf) { pc = 0x6bfdfd; continue; } // 6bf090: jne 0x6bfdfd
        pc = 0x6bf096; continue;
      case 0x6bf096:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bf096: mov al, byte ptr [esp + 0x17]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bf09a: test al, al
        if (R.zf) { pc = 0x6bf0a4; continue; } // 6bf09c: je 0x6bf0a4
        pc = 0x6bf09e; continue;
      case 0x6bf09e:
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6bf09e: mov byte ptr [esp + 0x18], bl
        pc = 0x6bf0af; continue; // 6bf0a2: jmp 0x6bf0af
      case 0x6bf0a4:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6bf0a4: test bl, bl
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, R.zf ? 1 : 0); // 6bf0a6: sete byte ptr [esp + 0x18]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bf0ab: mov bl, byte ptr [esp + 0x18]
        pc = 0x6bf0af; continue;
      case 0x6bf0af:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x0); // 6bf0af: mov byte ptr [esp + 0x14], 0
        pc = 0x6bf0b4; continue;
      case 0x6bf0b4:
        R.sub(R.m.u8(((R.esp + 0x14) | 0) >>> 0), 0x2, 8); // 6bf0b4: cmp byte ptr [esp + 0x14], 2
        if (R.cL) { pc = 0x6bf104; continue; } // 6bf0b9: jl 0x6bf104
        pc = 0x6bf0bb; continue;
      case 0x6bf0bb:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6bf0bb: xor edx, edx
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6bf0bd: test bl, bl
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bf0bf: movsx eax, bl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6bf0c2: sete dl
        R.ecx = (((R.m.u16(((R.esi + R.eax * 2 + 0x1de) | 0) >>> 0)) << 16 >> 16)) | 0; // 6bf0c5: movsx ecx, word ptr [esi + eax*2 + 0x1de]
        R.edi = ((R.edx >>> 0)) | 0; // 6bf0cd: mov edi, edx
        R.edx = (((R.m.u16(((R.esi + R.eax * 2 + 0x1da) | 0) >>> 0)) << 16 >> 16)) | 0; // 6bf0cf: movsx edx, word ptr [esi + eax*2 + 0x1da]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6bf0d7: add ecx, edx
        R.push((R.ecx >>> 0)); // 6bf0d9: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bf0da: call 0x90cfc0
        R.ecx = (((R.m.u16(((R.esi + R.edi * 2 + 0x1da) | 0) >>> 0)) << 16 >> 16)) | 0; // 6bf0df: movsx ecx, word ptr [esi + edi*2 + 0x1da]
        R.ebp = ((R.eax >>> 0)) | 0; // 6bf0e7: mov ebp, eax
        R.eax = (((R.m.u16(((R.esi + R.edi * 2 + 0x1de) | 0) >>> 0)) << 16 >> 16)) | 0; // 6bf0e9: movsx eax, word ptr [esi + edi*2 + 0x1de]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6bf0f1: add eax, ecx
        R.push((R.eax >>> 0)); // 6bf0f3: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bf0f4: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6bf0f9: add esp, 8
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 6bf0fc: cmp ebp, eax
        if (R.cLE) { pc = 0x6bf1e7; continue; } // 6bf0fe: jle 0x6bf1e7
        pc = 0x6bf104; continue;
      case 0x6bf104:
        R.edi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bf104: movsx edi, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6bf107: xor bl, bl
        R.eax = (((R.edi + R.edi * 2) | 0)) | 0; // 6bf109: lea eax, [edi + edi*2]
        R.edi = (((R.edi + R.edi * 4) | 0)) | 0; // 6bf10c: lea edi, [edi + edi*4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6bf10f: lea edx, [eax + eax*8]
        R.m.w16(((R.esi + R.edx * 2 + 0xf5e2) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + R.edx * 2 + 0xf5e2) | 0) >>> 0), 1, 16)); // 6bf112: inc word ptr [esi + edx*2 + 0xf5e2]
        R.ebp = (((R.esi + R.edx * 2) | 0)) | 0; // 6bf11a: lea ebp, [esi + edx*2]
        R.edi = (R.shl((R.edi >>> 0), 0x2, 32)) | 0; // 6bf11d: shl edi, 2
        pc = 0x6bf120; continue;
      case 0x6bf120:
        R.push(0x14); // 6bf120: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bf122: call 0x90cfc0
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bf127: movsx ecx, al
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 6bf12a: add ecx, edi
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6bf12c: add esp, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bf12f: inc bl
        R.edx = (((R.ecx * 8) | 0)) | 0; // 6bf131: lea edx, [ecx*8]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6bf138: sub edx, ecx
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 6bf13a: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6bf13d: sub edx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.edx * 2 + 0x47af) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bf13f: mov cl, byte ptr [esi + edx*2 + 0x47af]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6bf146: test cl, cl
        if (!R.cL) { pc = 0x6bf155; continue; } // 6bf148: jge 0x6bf155
        pc = 0x6bf14a; continue;
      case 0x6bf14a:
        R.sub(((R.ebx >>> 0) & 0xff), 0x78, 8); // 6bf14a: cmp bl, 0x78
        if (!R.cL) { pc = 0x6bf1fa; continue; } // 6bf14d: jge 0x6bf1fa
        pc = 0x6bf153; continue;
      case 0x6bf153:
        pc = 0x6bf120; continue; // 6bf153: jmp 0x6bf120
      case 0x6bf155:
        R.sub(((R.ebx >>> 0) & 0xff), 0x78, 8); // 6bf155: cmp bl, 0x78
        if (!R.cL) { pc = 0x6bf1fa; continue; } // 6bf158: jge 0x6bf1fa
        pc = 0x6bf15e; continue;
      case 0x6bf15e:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bf15e: movsx eax, al
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6bf161: add eax, edi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bf163: mov bl, byte ptr [esp + 0x18]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6bf167: xor edx, edx
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6bf169: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bf170: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6bf172: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bf175: sub ecx, eax
        R.eax = (0x6bca1af3) | 0; // 6bf177: mov eax, 0x6bca1af3
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6bf17c: test bl, bl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6bf17e: sete dl
        R.edi = (((R.esi + R.ecx * 2) | 0)) | 0; // 6bf181: lea edi, [esi + ecx*2]
        R.ecx = (((R.m.u16(((R.esi + R.edx * 2 + 0x1da) | 0) >>> 0)) << 16 >> 16)) | 0; // 6bf184: movsx ecx, word ptr [esi + edx*2 + 0x1da]
        R.fpush(R.f32(((R.edi + 0x485b) | 0))); // 6bf18c: fld dword ptr [edi + 0x485b]
        R.st[0] = R.st[0] + 20.0; // 6bf192: fadd dword ptr [0x96afb0]
        R.ecx = (R.add((R.ecx >>> 0), 0xc8, 32)) | 0; // 6bf198: add ecx, 0xc8
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6bf19e: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 6bf1a0: sar edx, 3
        R.eax = ((R.edx >>> 0)) | 0; // 6bf1a3: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6bf1a5: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bf1a8: add edx, eax
        R.m.wf32(((R.esp + 0x38) | 0) >>> 0, R.st[0]); R.fpop(); // 6bf1aa: fstp dword ptr [esp + 0x38]
        R.push((R.edx >>> 0)); // 6bf1ae: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bf1af: call 0x90cfc0
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 6bf1b4: mov dword ptr [esp + 0x40], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6bf1b8: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 6bf1bb: fild dword ptr [esp + 0x3c]
        R.fcom(R.st[0], R.f32(((R.esp + 0x38) | 0))); R.fpop(); // 6bf1bf: fcomp dword ptr [esp + 0x38]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6bf1c3: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6bf1c5: test ah, 1
        if (R.zf) { pc = 0x6bf1db; continue; } // 6bf1c8: je 0x6bf1db
        pc = 0x6bf1ca; continue;
      case 0x6bf1ca:
        R.m.w16(((R.ebp + 0xf5e4) | 0) >>> 0, R.incdec(R.m.u16(((R.ebp + 0xf5e4) | 0) >>> 0), 1, 16)); // 6bf1ca: inc word ptr [ebp + 0xf5e4]
        R.m.w16(((R.edi + 0x47cb) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x47cb) | 0) >>> 0), 0x28, 16)); // 6bf1d1: add word ptr [edi + 0x47cb], 0x28
        pc = 0x6bf1e3; continue; // 6bf1d9: jmp 0x6bf1e3
      case 0x6bf1db:
        R.m.w16(((R.edi + 0x47cb) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x47cb) | 0) >>> 0), 0xffe2, 16)); // 6bf1db: add word ptr [edi + 0x47cb], -0x1e
        pc = 0x6bf1e3; continue;
      case 0x6bf1e3:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bf1e3: mov bl, byte ptr [esp + 0x18]
        pc = 0x6bf1e7; continue;
      case 0x6bf1e7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bf1e7: mov al, byte ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bf1eb: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6bf1ed: cmp al, 3
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bf1ef: mov byte ptr [esp + 0x14], al
        if (!R.cL) { pc = 0x6bf203; continue; } // 6bf1f3: jge 0x6bf203
        pc = 0x6bf1f5; continue;
      case 0x6bf1f5:
        pc = 0x6bf0b4; continue; // 6bf1f5: jmp 0x6bf0b4
      case 0x6bf1fa:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bf1fa: mov bl, byte ptr [esp + 0x18]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1); // 6bf1fe: mov byte ptr [esp + 0x13], 1
        pc = 0x6bf203; continue;
      case 0x6bf203:
        R.edi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bf203: movsx edi, bl
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6bf206: xor ecx, ecx
        R.edx = (((R.m.u16(((R.esi + R.edi * 2 + 0x1de) | 0) >>> 0)) << 16 >> 16)) | 0; // 6bf208: movsx edx, word ptr [esi + edi*2 + 0x1de]
        R.eax = (((R.m.u16(((R.esi + R.edi * 2 + 0x1da) | 0) >>> 0)) << 16 >> 16)) | 0; // 6bf210: movsx eax, word ptr [esi + edi*2 + 0x1da]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6bf218: test bl, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6bf21a: sete cl
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bf21d: add edx, eax
        R.ebp = ((R.ecx >>> 0)) | 0; // 6bf21f: mov ebp, ecx
        R.push((R.edx >>> 0)); // 6bf221: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bf222: call 0x90cfc0
        R.ecx = (((R.m.u16(((R.esi + R.ebp * 2 + 0x1da) | 0) >>> 0)) << 16 >> 16)) | 0; // 6bf227: movsx ecx, word ptr [esi + ebp*2 + 0x1da]
        R.edx = (((R.m.u16(((R.esi + R.ebp * 2 + 0x1de) | 0) >>> 0)) << 16 >> 16)) | 0; // 6bf22f: movsx edx, word ptr [esi + ebp*2 + 0x1de]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6bf237: add ecx, edx
        R.ebx = ((R.eax >>> 0)) | 0; // 6bf239: mov ebx, eax
        R.push((R.ecx >>> 0)); // 6bf23b: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bf23c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6bf241: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 6bf244: cmp ebx, eax
        if (R.cLE) { pc = 0x6bf2f0; continue; } // 6bf246: jle 0x6bf2f0
        pc = 0x6bf24c; continue;
      case 0x6bf24c:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6bf24c: mov ecx, dword ptr [esp + 0x18]
        R.eax = (((R.edi + R.edi * 2) | 0)) | 0; // 6bf250: lea eax, [edi + edi*2]
        R.push((R.ecx >>> 0)); // 6bf253: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 6bf254: mov ecx, esi
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6bf256: lea eax, [eax + eax*8]
        R.m.w16(((R.esi + R.eax * 2 + 0xf5e6) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + R.eax * 2 + 0xf5e6) | 0) >>> 0), 1, 16)); // 6bf259: inc word ptr [esi + eax*2 + 0xf5e6]
        R.eax = (((R.esi + R.eax * 2) | 0)) | 0; // 6bf261: lea eax, [esi + eax*2]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 6bf264: mov dword ptr [esp + 0x28], eax
        R.call(0x6c2880, { n: 1, thisEcx: true, calleeClean: true }); // 6bf268: call 0x6c2880
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6bf26d: cmp al, 0xff
        if (R.zf) { pc = 0x6bfd3b; continue; } // 6bf26f: je 0x6bfd3b
        pc = 0x6bf275; continue;
      case 0x6bf275:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bf275: movsx eax, al
        R.edx = (((R.edi + R.edi * 4) | 0)) | 0; // 6bf278: lea edx, [edi + edi*4]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 6bf27b: lea eax, [eax + edx*4]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6bf27e: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bf285: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6bf287: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bf28a: sub ecx, eax
        R.eax = (0x66666667) | 0; // 6bf28c: mov eax, 0x66666667
        R.ebx = (((R.esi + R.ecx * 2) | 0)) | 0; // 6bf291: lea ebx, [esi + ecx*2]
        R.ecx = (((R.m.u16(((R.esi + R.ebp * 2 + 0x1de) | 0) >>> 0)) << 16 >> 16)) | 0; // 6bf294: movsx ecx, word ptr [esi + ebp*2 + 0x1de]
        R.fpush(R.f32(((R.ebx + 0x4873) | 0))); // 6bf29c: fld dword ptr [ebx + 0x4873]
        R.st[0] = R.st[0] + 15.0; // 6bf2a2: fadd dword ptr [0x96b020]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6bf2a8: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6bf2aa: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 6bf2ac: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6bf2ae: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bf2b1: add edx, eax
        R.m.wf32(((R.esp + 0x38) | 0) >>> 0, R.st[0]); R.fpop(); // 6bf2b3: fstp dword ptr [esp + 0x38]
        R.push((R.edx >>> 0)); // 6bf2b7: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bf2b8: call 0x90cfc0
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 6bf2bd: mov dword ptr [esp + 0x40], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6bf2c1: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 6bf2c4: fild dword ptr [esp + 0x3c]
        R.fcom(R.st[0], R.f32(((R.esp + 0x38) | 0))); R.fpop(); // 6bf2c8: fcomp dword ptr [esp + 0x38]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6bf2cc: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6bf2ce: test ah, 1
        if (R.zf) { pc = 0x6bf2e8; continue; } // 6bf2d1: je 0x6bf2e8
        pc = 0x6bf2d3; continue;
      case 0x6bf2d3:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6bf2d3: mov eax, dword ptr [esp + 0x24]
        R.m.w16(((R.ebx + 0x47cb) | 0) >>> 0, R.add(R.m.u16(((R.ebx + 0x47cb) | 0) >>> 0), 0x28, 16)); // 6bf2d7: add word ptr [ebx + 0x47cb], 0x28
        R.m.w16(((R.eax + 0xf5e8) | 0) >>> 0, R.incdec(R.m.u16(((R.eax + 0xf5e8) | 0) >>> 0), 1, 16)); // 6bf2df: inc word ptr [eax + 0xf5e8]
        pc = 0x6bf2f0; continue; // 6bf2e6: jmp 0x6bf2f0
      case 0x6bf2e8:
        R.m.w16(((R.ebx + 0x47cb) | 0) >>> 0, R.add(R.m.u16(((R.ebx + 0x47cb) | 0) >>> 0), 0xfff6, 16)); // 6bf2e8: add word ptr [ebx + 0x47cb], -0xa
        pc = 0x6bf2f0; continue;
      case 0x6bf2f0:
        R.ecx = (((R.m.u16(((R.esi + R.edi * 2 + 0x1de) | 0) >>> 0)) << 16 >> 16)) | 0; // 6bf2f0: movsx ecx, word ptr [esi + edi*2 + 0x1de]
        R.edx = (((R.m.u16(((R.esi + R.edi * 2 + 0x1da) | 0) >>> 0)) << 16 >> 16)) | 0; // 6bf2f8: movsx edx, word ptr [esi + edi*2 + 0x1da]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6bf300: add ecx, edx
        R.push((R.ecx >>> 0)); // 6bf302: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bf303: call 0x90cfc0
        R.ecx = (((R.m.u16(((R.esi + R.ebp * 2 + 0x1de) | 0) >>> 0)) << 16 >> 16)) | 0; // 6bf308: movsx ecx, word ptr [esi + ebp*2 + 0x1de]
        R.ebx = ((R.eax >>> 0)) | 0; // 6bf310: mov ebx, eax
        R.eax = (((R.m.u16(((R.esi + R.ebp * 2 + 0x1da) | 0) >>> 0)) << 16 >> 16)) | 0; // 6bf312: movsx eax, word ptr [esi + ebp*2 + 0x1da]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6bf31a: add eax, ecx
        R.push((R.eax >>> 0)); // 6bf31c: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bf31d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6bf322: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 6bf325: cmp ebx, eax
        if (R.cLE) { pc = 0x6bf414; continue; } // 6bf327: jle 0x6bf414
        pc = 0x6bf32d; continue;
      case 0x6bf32d:
        R.eax = (((R.edi + R.edi * 2) | 0)) | 0; // 6bf32d: lea eax, [edi + edi*2]
        R.ebx = (((R.edi + R.edi * 4) | 0)) | 0; // 6bf330: lea ebx, [edi + edi*4]
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x0); // 6bf333: mov byte ptr [esp + 0x14], 0
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6bf338: lea edx, [eax + eax*8]
        R.m.w16(((R.esi + R.edx * 2 + 0xf5ea) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + R.edx * 2 + 0xf5ea) | 0) >>> 0), 1, 16)); // 6bf33b: inc word ptr [esi + edx*2 + 0xf5ea]
        R.eax = (((R.esi + R.edx * 2) | 0)) | 0; // 6bf343: lea eax, [esi + edx*2]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 6bf346: mov dword ptr [esp + 0x24], eax
        R.ebx = (R.shl((R.ebx >>> 0), 0x2, 32)) | 0; // 6bf34a: shl ebx, 2
        pc = 0x6bf34d; continue;
      case 0x6bf34d:
        R.push(0x14); // 6bf34d: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bf34f: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bf354: mov cl, byte ptr [esp + 0x18]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6bf358: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bf35b: inc cl
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6bf35d: mov byte ptr [esp + 0x14], cl
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bf361: movsx ecx, al
        R.ecx = (R.add((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 6bf364: add ecx, ebx
        R.edx = (((R.ecx * 8) | 0)) | 0; // 6bf366: lea edx, [ecx*8]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6bf36d: sub edx, ecx
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 6bf36f: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6bf372: sub edx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.edx * 2 + 0x47af) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bf374: mov cl, byte ptr [esi + edx*2 + 0x47af]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6bf37b: test cl, cl
        if (!R.cL) { pc = 0x6bf38c; continue; } // 6bf37d: jge 0x6bf38c
        pc = 0x6bf37f; continue;
      case 0x6bf37f:
        R.sub(R.m.u8(((R.esp + 0x14) | 0) >>> 0), 0x78, 8); // 6bf37f: cmp byte ptr [esp + 0x14], 0x78
        if (!R.cL) { pc = 0x6bfd3b; continue; } // 6bf384: jge 0x6bfd3b
        pc = 0x6bf38a; continue;
      case 0x6bf38a:
        pc = 0x6bf34d; continue; // 6bf38a: jmp 0x6bf34d
      case 0x6bf38c:
        R.sub(R.m.u8(((R.esp + 0x14) | 0) >>> 0), 0x78, 8); // 6bf38c: cmp byte ptr [esp + 0x14], 0x78
        if (!R.cL) { pc = 0x6bfd3b; continue; } // 6bf391: jge 0x6bfd3b
        pc = 0x6bf397; continue;
      case 0x6bf397:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bf397: movsx eax, al
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 6bf39a: add eax, ebx
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6bf39c: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bf3a3: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6bf3a5: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bf3a8: sub ecx, eax
        R.eax = (0x92492493) | 0; // 6bf3aa: mov eax, 0x92492493
        R.ebx = (((R.esi + R.ecx * 2) | 0)) | 0; // 6bf3af: lea ebx, [esi + ecx*2]
        R.ecx = (((R.m.u16(((R.esi + R.ebp * 2 + 0x1f2) | 0) >>> 0)) << 16 >> 16)) | 0; // 6bf3b2: movsx ecx, word ptr [esi + ebp*2 + 0x1f2]
        R.fpush(R.f32(((R.ebx + 0x4843) | 0))); // 6bf3ba: fld dword ptr [ebx + 0x4843]
        R.st[0] = R.st[0] + 15.0; // 6bf3c0: fadd dword ptr [0x96b020]
        R.ecx = (R.add((R.ecx >>> 0), 0x64, 32)) | 0; // 6bf3c6: add ecx, 0x64
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6bf3c9: imul ecx
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6bf3cb: add edx, ecx
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 6bf3cd: sar edx, 2
        R.eax = ((R.edx >>> 0)) | 0; // 6bf3d0: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6bf3d2: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bf3d5: add edx, eax
        R.m.wf32(((R.esp + 0x38) | 0) >>> 0, R.st[0]); R.fpop(); // 6bf3d7: fstp dword ptr [esp + 0x38]
        R.push((R.edx >>> 0)); // 6bf3db: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bf3dc: call 0x90cfc0
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 6bf3e1: mov dword ptr [esp + 0x40], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6bf3e5: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 6bf3e8: fild dword ptr [esp + 0x3c]
        R.fcom(R.st[0], R.f32(((R.esp + 0x38) | 0))); R.fpop(); // 6bf3ec: fcomp dword ptr [esp + 0x38]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6bf3f0: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6bf3f2: test ah, 1
        if (R.zf) { pc = 0x6bf40c; continue; } // 6bf3f5: je 0x6bf40c
        pc = 0x6bf3f7; continue;
      case 0x6bf3f7:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6bf3f7: mov eax, dword ptr [esp + 0x24]
        R.m.w16(((R.eax + 0xf5ec) | 0) >>> 0, R.incdec(R.m.u16(((R.eax + 0xf5ec) | 0) >>> 0), 1, 16)); // 6bf3fb: inc word ptr [eax + 0xf5ec]
        R.m.w16(((R.ebx + 0x47cb) | 0) >>> 0, R.add(R.m.u16(((R.ebx + 0x47cb) | 0) >>> 0), 0x14, 16)); // 6bf402: add word ptr [ebx + 0x47cb], 0x14
        pc = 0x6bf414; continue; // 6bf40a: jmp 0x6bf414
      case 0x6bf40c:
        R.m.w16(((R.ebx + 0x47cb) | 0) >>> 0, R.add(R.m.u16(((R.ebx + 0x47cb) | 0) >>> 0), 0xfff8, 16)); // 6bf40c: add word ptr [ebx + 0x47cb], -8
        pc = 0x6bf414; continue;
      case 0x6bf414:
        R.push(0xa); // 6bf414: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bf416: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6bf41b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6bf41e: test eax, eax
        if (!R.zf) { pc = 0x6bf43a; continue; } // 6bf420: jne 0x6bf43a
        pc = 0x6bf422; continue;
      case 0x6bf422:
        R.eax = (((R.edi + R.edi * 2) | 0)) | 0; // 6bf422: lea eax, [edi + edi*2]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6bf425: lea ecx, [eax + eax*8]
        R.eax = (((R.esi + R.ecx * 2 + 0xf5c8) | 0)) | 0; // 6bf428: lea eax, [esi + ecx*2 + 0xf5c8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.ecx * 2 + 0xf5c8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bf42f: mov cl, byte ptr [esi + ecx*2 + 0xf5c8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bf436: inc cl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6bf438: mov byte ptr [eax], cl
        pc = 0x6bf43a; continue;
      case 0x6bf43a:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6bf43a: mov edx, dword ptr [esp + 0x18]
        R.ecx = ((R.esi >>> 0)) | 0; // 6bf43e: mov ecx, esi
        R.push((R.edx >>> 0)); // 6bf440: push edx
        R.call(0x6c2750, { n: 1, thisEcx: true, calleeClean: true }); // 6bf441: call 0x6c2750
        R.ecx = (((R.edi + R.edi * 4) | 0)) | 0; // 6bf446: lea ecx, [edi + edi*4]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bf449: movsx eax, al
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 6bf44c: shl ecx, 2
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6bf44f: add eax, ecx
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.ecx >>> 0)); // 6bf451: mov dword ptr [esp + 0x38], ecx
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6bf455: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bf45c: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6bf45e: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bf461: sub ecx, eax
        R.fpush(R.f32(((R.esi + R.ecx * 2 + 0x484f) | 0))); // 6bf463: fld dword ptr [esi + ecx*2 + 0x484f]
        R.st[0] = R.st[0] + 20.0; // 6bf46a: fadd dword ptr [0x96afb0]
        R.eax = (((R.esi + R.ecx * 2) | 0)) | 0; // 6bf470: lea eax, [esi + ecx*2]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 6bf473: mov dword ptr [esp + 0x3c], eax
        R.ftol(); // 6bf477: call 0x945640
        R.push((R.eax >>> 0)); // 6bf47c: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bf47d: call 0x90cfc0
        R.push(0x2); // 6bf482: push 2
        R.ebx = ((R.eax >>> 0)) | 0; // 6bf484: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bf486: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6bf48b: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 6bf48e: cmp ebx, eax
        if (!R.cL) { pc = 0x6bf4b6; continue; } // 6bf490: jge 0x6bf4b6
        pc = 0x6bf492; continue;
      case 0x6bf492:
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 6bf492: mov eax, dword ptr [esp + 0x3c]
        R.m.w16(((R.eax + 0x47cb) | 0) >>> 0, R.add(R.m.u16(((R.eax + 0x47cb) | 0) >>> 0), 0xfff1, 16)); // 6bf496: add word ptr [eax + 0x47cb], -0xf
        R.eax = (((R.edi + R.edi * 2) | 0)) | 0; // 6bf49e: lea eax, [edi + edi*2]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6bf4a1: lea edx, [eax + eax*8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.edx * 2 + 0xf5ca) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bf4a4: mov cl, byte ptr [esi + edx*2 + 0xf5ca]
        R.eax = (((R.esi + R.edx * 2 + 0xf5ca) | 0)) | 0; // 6bf4ab: lea eax, [esi + edx*2 + 0xf5ca]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bf4b2: inc cl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6bf4b4: mov byte ptr [eax], cl
        pc = 0x6bf4b6; continue;
      case 0x6bf4b6:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6bf4b6: xor al, al
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bf4b8: mov byte ptr [esp + 0x20], al
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bf4bc: mov byte ptr [esp + 0x28], al
        R.eax = (((R.m.u16(((R.esi + R.ebp * 2 + 0x1ea) | 0) >>> 0)) << 16 >> 16)) | 0; // 6bf4c0: movsx eax, word ptr [esi + ebp*2 + 0x1ea]
        R.push((R.eax >>> 0)); // 6bf4c8: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bf4c9: call 0x90cfc0
        R.push(0x640); // 6bf4ce: push 0x640
        R.ebx = ((R.eax >>> 0)) | 0; // 6bf4d3: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bf4d5: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6bf4da: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 6bf4dd: cmp ebx, eax
        if (R.cLE) { pc = 0x6bf6e2; continue; } // 6bf4df: jle 0x6bf6e2
        pc = 0x6bf4e5; continue;
      case 0x6bf4e5:
        R.eax = (((R.ebp + R.ebp * 2) | 0)) | 0; // 6bf4e5: lea eax, [ebp + ebp*2]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6bf4e9: lea ecx, [eax + eax*8]
        R.eax = (((R.esi + R.ecx * 2) | 0)) | 0; // 6bf4ec: lea eax, [esi + ecx*2]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 6bf4ef: mov dword ptr [esp + 0x30], eax
        R.m.w8(((R.eax + 0xf5c9) | 0) >>> 0, R.incdec(R.m.u8(((R.eax + 0xf5c9) | 0) >>> 0), 1, 8)); // 6bf4f3: inc byte ptr [eax + 0xf5c9]
        R.edx = (((R.m.u16(((R.esi + R.ebp * 2 + 0x1ea) | 0) >>> 0)) << 16 >> 16)) | 0; // 6bf4f9: movsx edx, word ptr [esi + ebp*2 + 0x1ea]
        R.push((R.edx >>> 0)); // 6bf501: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bf502: call 0x90cfc0
        R.push(0x61a8); // 6bf507: push 0x61a8
        R.ebx = ((R.eax >>> 0)) | 0; // 6bf50c: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bf50e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6bf513: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 6bf516: cmp ebx, eax
        if (R.cLE) { pc = 0x6bf5c0; continue; } // 6bf518: jle 0x6bf5c0
        pc = 0x6bf51e; continue;
      case 0x6bf51e:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bf51e: mov dl, byte ptr [esp + 0x18]
        R.push(0x4); // 6bf522: push 4
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6bf524: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6bf526: sete al
        R.push((R.eax >>> 0)); // 6bf529: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 6bf52a: mov ecx, esi
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bf52c: mov byte ptr [esp + 0x24], al
        R.call(0x6c2310, { n: 2, thisEcx: true, calleeClean: true }); // 6bf530: call 0x6c2310
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bf535: movsx edx, al
        R.ecx = (((R.ebp + R.ebp * 4) | 0)) | 0; // 6bf538: lea ecx, [ebp + ebp*4]
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bf53c: mov byte ptr [esp + 0x34], al
        R.ebx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6bf540: mov ebx, dword ptr [esp + 0x30]
        R.push(0x1); // 6bf544: push 1
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 6bf546: lea eax, [edx + ecx*4]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6bf549: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bf550: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6bf552: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bf555: sub ecx, eax
        R.m.w16(((R.esi + R.ecx * 2 + 0x47cb) | 0) >>> 0, R.add(R.m.u16(((R.esi + R.ecx * 2 + 0x47cb) | 0) >>> 0), 0xff06, 16)); // 6bf557: add word ptr [esi + ecx*2 + 0x47cb], 0xff06
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + R.ecx * 2 + 0x47b9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bf561: mov dl, byte ptr [esi + ecx*2 + 0x47b9]
        R.eax = (((R.esi + R.ecx * 2) | 0)) | 0; // 6bf568: lea eax, [esi + ecx*2]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bf56b: inc dl
        R.m.w8(((R.eax + 0x47b9) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6bf56d: mov byte ptr [eax + 0x47b9], dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0xf5cb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bf573: mov cl, byte ptr [ebx + 0xf5cb]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bf579: inc cl
        R.eax = (R.add((R.eax >>> 0), 0x4796, 32)) | 0; // 6bf57b: add eax, 0x4796
        R.m.w8(((R.ebx + 0xf5cb) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6bf580: mov byte ptr [ebx + 0xf5cb], cl
        R.push((R.eax >>> 0)); // 6bf586: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 6bf587: mov ecx, esi
        R.call(0x6cda20, { n: 2, thisEcx: true, calleeClean: true }); // 6bf589: call 0x6cda20
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6bf58e: mov edx, dword ptr [esp + 0x1c]
        R.ecx = ((R.esi >>> 0)) | 0; // 6bf592: mov ecx, esi
        R.push((R.edx >>> 0)); // 6bf594: push edx
        R.call(0x6c0c60, { n: 1, thisEcx: true, calleeClean: true }); // 6bf595: call 0x6c0c60
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6bf59a: mov eax, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6bf59e: mov ecx, dword ptr [esp + 0x34]
        R.push(0x0); // 6bf5a2: push 0
        R.push(0xffffffff); // 6bf5a4: push -1
        R.push(0xffffffff); // 6bf5a6: push -1
        R.push((R.eax >>> 0)); // 6bf5a8: push eax
        R.push((R.ecx >>> 0)); // 6bf5a9: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6bf5aa: mov ecx, dword ptr [esi + 0x8f7a]
        R.push((R.esi >>> 0)); // 6bf5b0: push esi
        R.push(0x1ff8); // 6bf5b1: push 0x1ff8
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6bf5b6: call 0x6d6f70
        pc = 0x6bf6b8; continue; // 6bf5bb: jmp 0x6bf6b8
      case 0x6bf5c0:
        R.edx = (((R.m.u16(((R.esi + R.ebp * 2 + 0x1ea) | 0) >>> 0)) << 16 >> 16)) | 0; // 6bf5c0: movsx edx, word ptr [esi + ebp*2 + 0x1ea]
        R.push((R.edx >>> 0)); // 6bf5c8: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bf5c9: call 0x90cfc0
        R.push(0x6a4); // 6bf5ce: push 0x6a4
        R.ebx = ((R.eax >>> 0)) | 0; // 6bf5d3: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bf5d5: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6bf5da: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 6bf5dd: cmp ebx, eax
        if (R.cLE) { pc = 0x6bf6b4; continue; } // 6bf5df: jle 0x6bf6b4
        pc = 0x6bf5e5; continue;
      case 0x6bf5e5:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bf5e5: mov dl, byte ptr [esp + 0x18]
        R.push(0x2); // 6bf5e9: push 2
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6bf5eb: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6bf5ed: sete al
        R.push((R.eax >>> 0)); // 6bf5f0: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 6bf5f1: mov ecx, esi
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bf5f3: mov byte ptr [esp + 0x24], al
        R.call(0x6c2310, { n: 2, thisEcx: true, calleeClean: true }); // 6bf5f7: call 0x6c2310
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bf5fc: movsx edx, al
        R.ecx = (((R.ebp + R.ebp * 4) | 0)) | 0; // 6bf5ff: lea ecx, [ebp + ebp*4]
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bf603: mov byte ptr [esp + 0x34], al
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 6bf607: lea eax, [edx + ecx*4]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6bf60a: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bf611: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6bf613: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bf616: sub ecx, eax
        R.m.w16(((R.esi + R.ecx * 2 + 0x47cb) | 0) >>> 0, R.add(R.m.u16(((R.esi + R.ecx * 2 + 0x47cb) | 0) >>> 0), 0xffce, 16)); // 6bf618: add word ptr [esi + ecx*2 + 0x47cb], -0x32
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + R.ecx * 2 + 0x47ba) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bf621: mov bl, byte ptr [esi + ecx*2 + 0x47ba]
        R.eax = (((R.esi + R.ecx * 2) | 0)) | 0; // 6bf628: lea eax, [esi + ecx*2]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bf62b: inc bl
        R.m.w8(((R.eax + 0x47ba) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6bf62d: mov byte ptr [eax + 0x47ba], bl
        R.ebx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6bf633: mov ebx, dword ptr [esp + 0x30]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0xf5cc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bf637: mov dl, byte ptr [ebx + 0xf5cc]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bf63d: inc dl
        R.m.w8(((R.ebx + 0xf5cc) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6bf63f: mov byte ptr [ebx + 0xf5cc], dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x47ba) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bf645: mov cl, byte ptr [eax + 0x47ba]
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 6bf64b: cmp cl, 2
        if (!R.zf) { pc = 0x6bf6a5; continue; } // 6bf64e: jne 0x6bf6a5
        pc = 0x6bf650; continue;
      case 0x6bf650:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x47b9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bf650: mov dl, byte ptr [eax + 0x47b9]
        R.eax = (R.add((R.eax >>> 0), 0x4796, 32)) | 0; // 6bf656: add eax, 0x4796
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bf65b: inc dl
        R.push(0x1); // 6bf65d: push 1
        R.m.w8(((R.eax + 0x23) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6bf65f: mov byte ptr [eax + 0x23], dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0xf5cb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bf662: mov cl, byte ptr [ebx + 0xf5cb]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bf668: inc cl
        R.push((R.eax >>> 0)); // 6bf66a: push eax
        R.m.w8(((R.ebx + 0xf5cb) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6bf66b: mov byte ptr [ebx + 0xf5cb], cl
        R.ecx = ((R.esi >>> 0)) | 0; // 6bf671: mov ecx, esi
        R.call(0x6cda20, { n: 2, thisEcx: true, calleeClean: true }); // 6bf673: call 0x6cda20
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6bf678: mov edx, dword ptr [esp + 0x1c]
        R.ecx = ((R.esi >>> 0)) | 0; // 6bf67c: mov ecx, esi
        R.push((R.edx >>> 0)); // 6bf67e: push edx
        R.call(0x6c0c60, { n: 1, thisEcx: true, calleeClean: true }); // 6bf67f: call 0x6c0c60
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6bf684: mov eax, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6bf688: mov ecx, dword ptr [esp + 0x34]
        R.push(0x0); // 6bf68c: push 0
        R.push(0xffffffff); // 6bf68e: push -1
        R.push(0xffffffff); // 6bf690: push -1
        R.push((R.eax >>> 0)); // 6bf692: push eax
        R.push((R.ecx >>> 0)); // 6bf693: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6bf694: mov ecx, dword ptr [esi + 0x8f7a]
        R.push((R.esi >>> 0)); // 6bf69a: push esi
        R.push(0x1ff8); // 6bf69b: push 0x1ff8
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6bf6a0: call 0x6d6f70
        pc = 0x6bf6a5; continue;
      case 0x6bf6a5:
        R.sub(R.m.u8(((R.ebx + 0xf5cb) | 0) >>> 0), 0x4, 8); // 6bf6a5: cmp byte ptr [ebx + 0xf5cb], 4
        if (!R.cBE) { pc = 0x6bfd45; continue; } // 6bf6ac: ja 0x6bfd45
        pc = 0x6bf6b2; continue;
      case 0x6bf6b2:
        pc = 0x6bf6b8; continue; // 6bf6b2: jmp 0x6bf6b8
      case 0x6bf6b4:
        R.ebx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6bf6b4: mov ebx, dword ptr [esp + 0x30]
        pc = 0x6bf6b8; continue;
      case 0x6bf6b8:
        R.push(0x1e); // 6bf6b8: push 0x1e
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bf6ba: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6bf6bf: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6bf6c2: test eax, eax
        if (R.zf) { pc = 0x6bf6db; continue; } // 6bf6c4: je 0x6bf6db
        pc = 0x6bf6c6; continue;
      case 0x6bf6c6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0xf5c6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bf6c6: mov al, byte ptr [ebx + 0xf5c6]
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, 0x1); // 6bf6cc: mov byte ptr [esp + 0x28], 1
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bf6d1: inc al
        R.m.w8(((R.ebx + 0xf5c6) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bf6d3: mov byte ptr [ebx + 0xf5c6], al
        pc = 0x6bf720; continue; // 6bf6d9: jmp 0x6bf720
      case 0x6bf6db:
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x1); // 6bf6db: mov byte ptr [esp + 0x20], 1
        pc = 0x6bf720; continue; // 6bf6e0: jmp 0x6bf720
      case 0x6bf6e2:
        R.edx = (((R.m.u16(((R.esi + R.edi * 2 + 0x1de) | 0) >>> 0)) << 16 >> 16)) | 0; // 6bf6e2: movsx edx, word ptr [esi + edi*2 + 0x1de]
        R.push((R.edx >>> 0)); // 6bf6ea: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bf6eb: call 0x90cfc0
        R.push(0xbb8); // 6bf6f0: push 0xbb8
        R.ebx = ((R.eax >>> 0)) | 0; // 6bf6f5: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bf6f7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6bf6fc: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 6bf6ff: cmp ebx, eax
        if (R.cLE) { pc = 0x6bf720; continue; } // 6bf701: jle 0x6bf720
        pc = 0x6bf703; continue;
      case 0x6bf703:
        R.eax = (((R.edi + R.edi * 2) | 0)) | 0; // 6bf703: lea eax, [edi + edi*2]
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, 0x1); // 6bf706: mov byte ptr [esp + 0x28], 1
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6bf70b: lea eax, [eax + eax*8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.eax * 2 + 0xf5c7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bf70e: mov cl, byte ptr [esi + eax*2 + 0xf5c7]
        R.eax = (((R.esi + R.eax * 2 + 0xf5c7) | 0)) | 0; // 6bf715: lea eax, [esi + eax*2 + 0xf5c7]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bf71c: inc cl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6bf71e: mov byte ptr [eax], cl
        pc = 0x6bf720; continue;
      case 0x6bf720:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bf720: mov al, byte ptr [esp + 0x18]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bf724: test al, al
        if (!R.zf) { pc = 0x6bf77e; continue; } // 6bf726: jne 0x6bf77e
        pc = 0x6bf728; continue;
      case 0x6bf728:
        R.ecx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6bf728: mov ecx, dword ptr [esi + 0x4792]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6bf72e: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xf5bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bf730: mov al, byte ptr [esi + 0xf5bd]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6bf736: xor edx, edx
        R.ebx = (((R.m.u8(((R.ecx + 0x4c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bf738: movsx ebx, byte ptr [ecx + 0x4c]
        R.ecx = (((R.m.u8(((R.ecx + 0x4b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bf73c: movsx ecx, byte ptr [ecx + 0x4b]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xf5f3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bf740: mov dl, byte ptr [esi + 0xf5f3]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 6bf746: mov dword ptr [esp + 0x30], eax
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6bf74a: sub eax, edx
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 6bf74c: sub ecx, ebx
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bf74e: add ecx, eax
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 6bf750: mov dword ptr [esp + 0x3c], eax
        R.sub((R.ecx >>> 0), 0x3, 32); // 6bf754: cmp ecx, 3
        if (R.cLE) { pc = 0x6bf762; continue; } // 6bf757: jle 0x6bf762
        pc = 0x6bf759; continue;
      case 0x6bf759:
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 6bf759: fild dword ptr [esp + 0x3c]
        pc = 0x6bf7f0; continue; // 6bf75d: jmp 0x6bf7f0
      case 0x6bf762:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6bf762: mov eax, dword ptr [esp + 0x30]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6bf766: add eax, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6bf768: test eax, eax
        if (!R.zf) { pc = 0x6bf7ea; continue; } // 6bf76a: jne 0x6bf7ea
        pc = 0x6bf76c; continue;
      case 0x6bf76c:
        R.sub(R.m.u16(((R.esi + 0x8ed0) | 0) >>> 0), 0x3c, 16); // 6bf76c: cmp word ptr [esi + 0x8ed0], 0x3c
        if (R.cLE) { pc = 0x6bf7e2; continue; } // 6bf774: jle 0x6bf7e2
        pc = 0x6bf776; continue;
      case 0x6bf776:
        R.fpush(0.6499999761581421); // 6bf776: fld dword ptr [0x96d320]
        pc = 0x6bf7f0; continue; // 6bf77c: jmp 0x6bf7f0
      case 0x6bf77e:
        R.eax = (((R.ebp + R.ebp * 2) | 0)) | 0; // 6bf77e: lea eax, [ebp + ebp*2]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6bf782: xor edx, edx
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6bf784: lea ecx, [eax + eax*8]
        R.eax = (((R.edi + R.edi * 2) | 0)) | 0; // 6bf787: lea eax, [edi + edi*2]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + R.ecx * 2 + 0xf5bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bf78a: mov dl, byte ptr [esi + ecx*2 + 0xf5bd]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6bf791: lea eax, [eax + eax*8]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6bf794: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.eax * 2 + 0xf5bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bf796: mov cl, byte ptr [esi + eax*2 + 0xf5bd]
        R.eax = ((R.ecx >>> 0)) | 0; // 6bf79d: mov eax, ecx
        R.ecx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6bf79f: mov ecx, dword ptr [esi + 0x4792]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 6bf7a5: mov dword ptr [esp + 0x30], eax
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6bf7a9: sub eax, edx
        R.ebx = (((R.m.u8(((R.ecx + 0x4c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bf7ab: movsx ebx, byte ptr [ecx + 0x4c]
        R.ecx = (((R.m.u8(((R.ecx + 0x4b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bf7af: movsx ecx, byte ptr [ecx + 0x4b]
        R.ebx = (R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6bf7b3: sub ebx, ecx
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 6bf7b5: mov dword ptr [esp + 0x3c], eax
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bf7b9: add ebx, eax
        R.sub((R.ebx >>> 0), 0x3, 32); // 6bf7bb: cmp ebx, 3
        if (R.cLE) { pc = 0x6bf7c6; continue; } // 6bf7be: jle 0x6bf7c6
        pc = 0x6bf7c0; continue;
      case 0x6bf7c0:
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 6bf7c0: fild dword ptr [esp + 0x3c]
        pc = 0x6bf7f0; continue; // 6bf7c4: jmp 0x6bf7f0
      case 0x6bf7c6:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6bf7c6: mov eax, dword ptr [esp + 0x30]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6bf7ca: add eax, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6bf7cc: test eax, eax
        if (!R.zf) { pc = 0x6bf7ea; continue; } // 6bf7ce: jne 0x6bf7ea
        pc = 0x6bf7d0; continue;
      case 0x6bf7d0:
        R.sub(R.m.u16(((R.esi + 0x8ed0) | 0) >>> 0), 0x3c, 16); // 6bf7d0: cmp word ptr [esi + 0x8ed0], 0x3c
        if (R.cLE) { pc = 0x6bf7e2; continue; } // 6bf7d8: jle 0x6bf7e2
        pc = 0x6bf7da; continue;
      case 0x6bf7da:
        R.fpush(0.6499999761581421); // 6bf7da: fld dword ptr [0x96d320]
        pc = 0x6bf7f0; continue; // 6bf7e0: jmp 0x6bf7f0
      case 0x6bf7e2:
        R.fpush(0.75); // 6bf7e2: fld dword ptr [0x96d248]
        pc = 0x6bf7f0; continue; // 6bf7e8: jmp 0x6bf7f0
      case 0x6bf7ea:
        R.fpush(1.0); // 6bf7ea: fld dword ptr [0x968e70]
        pc = 0x6bf7f0; continue;
      case 0x6bf7f0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bf7f0: mov al, byte ptr [esp + 0x28]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bf7f4: test al, al
        if (!R.zf) { pc = 0x6bf88f; continue; } // 6bf7f6: jne 0x6bf88f
        pc = 0x6bf7fc; continue;
      case 0x6bf7fc:
        R.ecx = (((R.m.u16(((R.esi + R.ebp * 2 + 0x1da) | 0) >>> 0)) << 16 >> 16)) | 0; // 6bf7fc: movsx ecx, word ptr [esi + ebp*2 + 0x1da]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 6bf804: mov dword ptr [esp + 0x3c], ecx
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 6bf808: fild dword ptr [esp + 0x3c]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 6bf80c: fxch st(1)
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6bf80e: fmulp st(1)
        R.st[0] = R.st[0] * 4.8; // 6bf810: fmul qword ptr [0x96d318]
        R.ftol(); // 6bf816: call 0x945640
        R.push((R.eax >>> 0)); // 6bf81b: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bf81c: call 0x90cfc0
        R.edx = (((R.m.u16(((R.esi + R.edi * 2 + 0x1de) | 0) >>> 0)) << 16 >> 16)) | 0; // 6bf821: movsx edx, word ptr [esi + edi*2 + 0x1de]
        R.push((R.edx >>> 0)); // 6bf829: push edx
        R.ebx = ((R.eax >>> 0)) | 0; // 6bf82a: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bf82c: call 0x90cfc0
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 6bf831: sub eax, ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6bf833: add esp, 8
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6bf836: test ax, ax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 6bf839: mov dword ptr [esp + 0x24], eax
        if (R.cLE) { pc = 0x6bf867; continue; } // 6bf83d: jle 0x6bf867
        pc = 0x6bf83f; continue;
      case 0x6bf83f:
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6bf83f: mov ebx, dword ptr [esp + 0x18]
        R.push(0x1c); // 6bf843: push 0x1c
        R.push((R.ebx >>> 0)); // 6bf845: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 6bf846: mov ecx, esi
        R.call(0x6c06b0, { n: 2, thisEcx: true, calleeClean: true }); // 6bf848: call 0x6c06b0
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6bf84d: mov al, bl
        R.push(0xffffffec); // 6bf84f: push -0x14
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bf851: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6bf853: sete al
        R.push((R.eax >>> 0)); // 6bf856: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 6bf857: mov ecx, esi
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bf859: mov byte ptr [esp + 0x24], al
        R.call(0x6c07a0, { n: 2, thisEcx: true, calleeClean: true }); // 6bf85d: call 0x6c07a0
        pc = 0x6bf912; continue; // 6bf862: jmp 0x6bf912
      case 0x6bf867:
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6bf867: mov ebx, dword ptr [esp + 0x18]
        R.push(0xfffffffa); // 6bf86b: push -6
        R.push((R.ebx >>> 0)); // 6bf86d: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 6bf86e: mov ecx, esi
        R.call(0x6c06b0, { n: 2, thisEcx: true, calleeClean: true }); // 6bf870: call 0x6c06b0
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6bf875: mov al, bl
        R.push(0x28); // 6bf877: push 0x28
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bf879: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6bf87b: sete al
        R.push((R.eax >>> 0)); // 6bf87e: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 6bf87f: mov ecx, esi
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bf881: mov byte ptr [esp + 0x24], al
        R.call(0x6c07a0, { n: 2, thisEcx: true, calleeClean: true }); // 6bf885: call 0x6c07a0
        pc = 0x6bf912; continue; // 6bf88a: jmp 0x6bf912
      case 0x6bf88f:
        R.eax = (((R.m.u16(((R.esi + R.ebp * 2 + 0x1f2) | 0) >>> 0)) << 16 >> 16)) | 0; // 6bf88f: movsx eax, word ptr [esi + ebp*2 + 0x1f2]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 6bf897: mov dword ptr [esp + 0x3c], eax
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 6bf89b: fild dword ptr [esp + 0x3c]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 6bf89f: fxch st(1)
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6bf8a1: fmulp st(1)
        R.st[0] = R.st[0] * 6.1; // 6bf8a3: fmul qword ptr [0x96d310]
        R.ftol(); // 6bf8a9: call 0x945640
        R.push((R.eax >>> 0)); // 6bf8ae: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bf8af: call 0x90cfc0
        R.ecx = (((R.m.u16(((R.esi + R.edi * 2 + 0x1de) | 0) >>> 0)) << 16 >> 16)) | 0; // 6bf8b4: movsx ecx, word ptr [esi + edi*2 + 0x1de]
        R.push((R.ecx >>> 0)); // 6bf8bc: push ecx
        R.ebx = ((R.eax >>> 0)) | 0; // 6bf8bd: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bf8bf: call 0x90cfc0
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 6bf8c4: sub eax, ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6bf8c6: add esp, 8
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6bf8c9: test ax, ax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 6bf8cc: mov dword ptr [esp + 0x24], eax
        if (R.cLE) { pc = 0x6bf8ef; continue; } // 6bf8d0: jle 0x6bf8ef
        pc = 0x6bf8d2; continue;
      case 0x6bf8d2:
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6bf8d2: mov ebx, dword ptr [esp + 0x18]
        R.push(0x1c); // 6bf8d6: push 0x1c
        R.push((R.ebx >>> 0)); // 6bf8d8: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 6bf8d9: mov ecx, esi
        R.call(0x6c06b0, { n: 2, thisEcx: true, calleeClean: true }); // 6bf8db: call 0x6c06b0
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6bf8e0: mov al, bl
        R.push(0xffffffec); // 6bf8e2: push -0x14
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bf8e4: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6bf8e6: sete al
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bf8e9: mov byte ptr [esp + 0x20], al
        pc = 0x6bf90a; continue; // 6bf8ed: jmp 0x6bf90a
      case 0x6bf8ef:
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6bf8ef: mov ebx, dword ptr [esp + 0x18]
        R.push(0xfffffffa); // 6bf8f3: push -6
        R.push((R.ebx >>> 0)); // 6bf8f5: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 6bf8f6: mov ecx, esi
        R.call(0x6c06b0, { n: 2, thisEcx: true, calleeClean: true }); // 6bf8f8: call 0x6c06b0
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6bf8fd: mov al, bl
        R.push(0x28); // 6bf8ff: push 0x28
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bf901: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6bf903: sete al
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bf906: mov byte ptr [esp + 0x20], al
        pc = 0x6bf90a; continue;
      case 0x6bf90a:
        R.push((R.eax >>> 0)); // 6bf90a: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 6bf90b: mov ecx, esi
        R.call(0x6c0a70, { n: 2, thisEcx: true, calleeClean: true }); // 6bf90d: call 0x6c0a70
        pc = 0x6bf912; continue;
      case 0x6bf912:
        R.sub(R.m.u16(((R.esp + 0x24) | 0) >>> 0), 0x0, 16); // 6bf912: cmp word ptr [esp + 0x24], 0
        if (R.cLE) { pc = 0x6bfd23; continue; } // 6bf918: jle 0x6bfd23
        pc = 0x6bf91e; continue;
      case 0x6bf91e:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6bf91e: xor edx, edx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6bf920: xor eax, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xf5f3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bf922: mov dl, byte ptr [esi + 0xf5f3]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xf5bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bf928: mov al, byte ptr [esi + 0xf5bd]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bf92e: add edx, eax
        R.push((R.edx >>> 0)); // 6bf930: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bf931: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6bf936: add esp, 4
        R.sub((R.eax >>> 0), 0x3, 32); // 6bf939: cmp eax, 3
        if (!R.cLE) { pc = 0x6bfd23; continue; } // 6bf93c: jg 0x6bfd23
        pc = 0x6bf942; continue;
      case 0x6bf942:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bf942: mov al, byte ptr [esp + 0x20]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bf946: test al, al
        if (R.zf) { pc = 0x6bf962; continue; } // 6bf948: je 0x6bf962
        pc = 0x6bf94a; continue;
      case 0x6bf94a:
        R.eax = (((R.edi + R.edi * 2) | 0)) | 0; // 6bf94a: lea eax, [edi + edi*2]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6bf94d: lea ecx, [eax + eax*8]
        R.eax = (((R.esi + R.ecx * 2 + 0xf5c0) | 0)) | 0; // 6bf950: lea eax, [esi + ecx*2 + 0xf5c0]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.ecx * 2 + 0xf5c0) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bf957: mov cl, byte ptr [esi + ecx*2 + 0xf5c0]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bf95e: inc cl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6bf960: mov byte ptr [eax], cl
        pc = 0x6bf962; continue;
      case 0x6bf962:
        R.eax = (((R.edi + R.edi * 2 + 0xda7) | 0)) | 0; // 6bf962: lea eax, [edi + edi*2 + 0xda7]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6bf969: lea edx, [eax + eax*8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.edx * 2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bf96c: mov cl, byte ptr [esi + edx*2]
        R.eax = (((R.esi + R.edx * 2) | 0)) | 0; // 6bf96f: lea eax, [esi + edx*2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bf972: inc cl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6bf974: mov byte ptr [eax], cl
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6bf976: mov eax, dword ptr [esp + 0x28]
        R.push((R.eax >>> 0)); // 6bf97a: push eax
        R.push((R.ebx >>> 0)); // 6bf97b: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 6bf97c: mov ecx, esi
        R.call(0x6c23f0, { n: 2, thisEcx: true, calleeClean: true }); // 6bf97e: call 0x6c23f0
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bf983: mov byte ptr [esp + 0x14], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bf987: mov al, byte ptr [esp + 0x28]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bf98b: test al, al
        if (R.zf) { pc = 0x6bf99a; continue; } // 6bf98d: je 0x6bf99a
        pc = 0x6bf98f; continue;
      case 0x6bf98f:
        R.ecx = (((R.m.u16(((R.esi + R.edi * 2 + 0x1ee) | 0) >>> 0)) << 16 >> 16)) | 0; // 6bf98f: movsx ecx, word ptr [esi + edi*2 + 0x1ee]
        R.push((R.ecx >>> 0)); // 6bf997: push ecx
        pc = 0x6bf9ac; continue; // 6bf998: jmp 0x6bf9ac
      case 0x6bf99a:
        R.eax = (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bf99a: movsx eax, byte ptr [esp + 0x20]
        R.edx = (((R.m.u16(((R.esi + R.edi * 2 + 0x1e2) | 0) >>> 0)) << 16 >> 16)) | 0; // 6bf99f: movsx edx, word ptr [esi + edi*2 + 0x1e2]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6bf9a7: inc eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 6bf9a8: imul edx, eax
        R.push((R.edx >>> 0)); // 6bf9ab: push edx
        pc = 0x6bf9ac; continue;
      case 0x6bf9ac:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bf9ac: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6bf9b1: add esp, 4
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 6bf9b4: mov dword ptr [esp + 0x30], eax
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6bf9b8: movsx ecx, ax
        R.push(0x172); // 6bf9bb: push 0x172
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.ecx >>> 0)); // 6bf9c0: mov dword ptr [esp + 0x40], ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bf9c4: call 0x90cfc0
        R.edx = (((R.m.u16(((R.esp + 0x28) | 0) >>> 0)) << 16 >> 16)) | 0; // 6bf9c9: movsx edx, word ptr [esp + 0x28]
        R.ecx = (0x168) | 0; // 6bf9ce: mov ecx, 0x168
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6bf9d3: add esp, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6bf9d6: sub ecx, edx
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 6bf9d8: mov edx, dword ptr [esp + 0x3c]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6bf9dc: add eax, ecx
        R.edx = (R.add((R.edx >>> 0), 0xa5, 32)) | 0; // 6bf9de: add edx, 0xa5
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6bf9e4: cmp edx, eax
        if (R.cLE) { pc = 0x6bfd23; continue; } // 6bf9e6: jle 0x6bfd23
        pc = 0x6bf9ec; continue;
      case 0x6bf9ec:
        R.eax = (((R.edi + R.edi * 2) | 0)) | 0; // 6bf9ec: lea eax, [edi + edi*2]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6bf9ef: lea eax, [eax + eax*8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.eax * 2 + 0xf5bf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bf9f2: mov cl, byte ptr [esi + eax*2 + 0xf5bf]
        R.eax = (((R.esi + R.eax * 2) | 0)) | 0; // 6bf9f9: lea eax, [esi + eax*2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bf9fc: inc cl
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 6bf9fe: mov dword ptr [esp + 0x24], eax
        R.m.w8(((R.eax + 0xf5bf) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6bfa02: mov byte ptr [eax + 0xf5bf], cl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bfa08: mov al, byte ptr [esp + 0x28]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bfa0c: test al, al
        if (R.zf) { pc = 0x6bfa1f; continue; } // 6bfa0e: je 0x6bfa1f
        pc = 0x6bfa10; continue;
      case 0x6bfa10:
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6bfa10: mov ecx, dword ptr [esp + 0x30]
        R.push((R.ecx >>> 0)); // 6bfa14: push ecx
        R.push((R.ebx >>> 0)); // 6bfa15: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 6bfa16: mov ecx, esi
        R.call(0x6c0890, { n: 2, thisEcx: true, calleeClean: true }); // 6bfa18: call 0x6c0890
        pc = 0x6bfa2c; continue; // 6bfa1d: jmp 0x6bfa2c
      case 0x6bfa1f:
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6bfa1f: mov edx, dword ptr [esp + 0x30]
        R.ecx = ((R.esi >>> 0)) | 0; // 6bfa23: mov ecx, esi
        R.push((R.edx >>> 0)); // 6bfa25: push edx
        R.push((R.ebx >>> 0)); // 6bfa26: push ebx
        R.call(0x6c0980, { n: 2, thisEcx: true, calleeClean: true }); // 6bfa27: call 0x6c0980
        pc = 0x6bfa2c; continue;
      case 0x6bfa2c:
        R.eax = (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bfa2c: movsx eax, byte ptr [esp + 0x20]
        R.edx = (((R.m.u16(((R.esi + R.ebp * 2 + 0x1e6) | 0) >>> 0)) << 16 >> 16)) | 0; // 6bfa31: movsx edx, word ptr [esi + ebp*2 + 0x1e6]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6bfa39: lea eax, [eax + eax*2]
        R.ecx = (0x7) | 0; // 6bfa3c: mov ecx, 7
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bfa41: sub ecx, eax
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 6bfa43: imul ecx, edx
        R.push((R.ecx >>> 0)); // 6bfa46: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bfa47: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 6bfa4c: mov ecx, dword ptr [esp + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6bfa50: add esp, 4
        R.ecx = (R.add((R.ecx >>> 0), 0x2d, 32)) | 0; // 6bfa53: add ecx, 0x2d
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6bfa56: cmp ecx, eax
        if (R.cLE) { pc = 0x6bfcaa; continue; } // 6bfa58: jle 0x6bfcaa
        pc = 0x6bfa5e; continue;
      case 0x6bfa5e:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6bfa5e: mov edx, dword ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6bfa62: mov eax, dword ptr [esp + 0x18]
        R.push((R.edx >>> 0)); // 6bfa66: push edx
        R.push((R.eax >>> 0)); // 6bfa67: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 6bfa68: mov ecx, esi
        R.call(0x6c2050, { n: 2, thisEcx: true, calleeClean: true }); // 6bfa6a: call 0x6c2050
        R.ebx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6bfa6f: mov ebx, dword ptr [esp + 0x38]
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bfa73: mov byte ptr [esp + 0x2c], al
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bfa77: movsx eax, al
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 6bfa7a: add eax, ebx
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, 0x14); // 6bfa7c: mov dword ptr [esp + 0x3c], 0x14
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6bfa84: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bfa8b: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6bfa8d: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bfa90: sub ecx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + R.ecx * 2 + 0x47a2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bfa92: mov al, byte ptr [esi + ecx*2 + 0x47a2]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bfa99: inc al
        R.ebx = (((R.esi + R.ecx * 2) | 0)) | 0; // 6bfa9b: lea ebx, [esi + ecx*2]
        R.m.w8(((R.ebx + 0x47a2) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bfa9e: mov byte ptr [ebx + 0x47a2], al
        R.m.w16(((R.ebx + 0x47cb) | 0) >>> 0, R.add(R.m.u16(((R.ebx + 0x47cb) | 0) >>> 0), 0x1db, 16)); // 6bfaa4: add word ptr [ebx + 0x47cb], 0x1db
        R.eax = (((R.ebp * 8) | 0)) | 0; // 6bfaad: lea eax, [ebp*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 6bfab4: sub eax, ebp
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6bfab6: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 6bfab9: sub eax, ebp
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6bfabb: lea edx, [eax + eax*4]
        R.eax = (((R.esi + R.edx * 8 + 0x47a5) | 0)) | 0; // 6bfabe: lea eax, [esi + edx*8 + 0x47a5]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 6bfac5: mov dword ptr [esp + 0x30], eax
        pc = 0x6bfac9; continue;
      case 0x6bfac9:
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6bfac9: mov ecx, dword ptr [esp + 0x30]
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffff1, 32)) | 0; // 6bfacd: add ecx, -0xf
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bfad0: mov al, byte ptr [ecx + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bfad3: test al, al
        if (R.cL) { pc = 0x6bfae8; continue; } // 6bfad5: jl 0x6bfae8
        pc = 0x6bfad7; continue;
      case 0x6bfad7:
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6bfad7: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6bfadc: cmp ax, 1
        if (!R.zf) { pc = 0x6bfae8; continue; } // 6bfae0: jne 0x6bfae8
        pc = 0x6bfae2; continue;
      case 0x6bfae2:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6bfae2: mov eax, dword ptr [esp + 0x30]
        R.m.w8(((R.eax) | 0) >>> 0, R.incdec(R.m.u8(((R.eax) | 0) >>> 0), 1, 8)); // 6bfae6: inc byte ptr [eax]
        pc = 0x6bfae8; continue;
      case 0x6bfae8:
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6bfae8: mov ecx, dword ptr [esp + 0x30]
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 6bfaec: mov eax, dword ptr [esp + 0x3c]
        R.ecx = (R.add((R.ecx >>> 0), 0x1be, 32)) | 0; // 6bfaf0: add ecx, 0x1be
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6bfaf6: dec eax
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ecx >>> 0)); // 6bfaf7: mov dword ptr [esp + 0x30], ecx
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 6bfafb: mov dword ptr [esp + 0x3c], eax
        if (!R.zf) { pc = 0x6bfac9; continue; } // 6bfaff: jne 0x6bfac9
        pc = 0x6bfb01; continue;
      case 0x6bfb01:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bfb01: mov al, byte ptr [esp + 0x20]
        R.push(0x0); // 6bfb05: push 0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bfb07: test al, al
        R.push(0xffffffff); // 6bfb09: push -1
        R.push(0xffffffff); // 6bfb0b: push -1
        if (R.zf) { pc = 0x6bfc3e; continue; } // 6bfb0d: je 0x6bfc3e
        pc = 0x6bfb13; continue;
      case 0x6bfb13:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6bfb13: mov edx, dword ptr [esp + 0x24]
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6bfb17: mov eax, dword ptr [esp + 0x38]
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6bfb1b: mov ecx, dword ptr [esi + 0x8f7a]
        R.push((R.edx >>> 0)); // 6bfb21: push edx
        R.push((R.eax >>> 0)); // 6bfb22: push eax
        R.push((R.esi >>> 0)); // 6bfb23: push esi
        R.push(0x1fcf); // 6bfb24: push 0x1fcf
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6bfb29: call 0x6d6f70
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6bfb2e: mov eax, dword ptr [esp + 0x24]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0xf5c1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bfb32: mov dl, byte ptr [eax + 0xf5c1]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bfb38: inc dl
        R.m.w8(((R.eax + 0xf5c1) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6bfb3a: mov byte ptr [eax + 0xf5c1], dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x47a3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bfb40: mov cl, byte ptr [ebx + 0x47a3]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bfb46: inc cl
        R.m.w8(((R.ebx + 0x47a3) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6bfb48: mov byte ptr [ebx + 0x47a3], cl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x47a4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bfb4e: mov al, byte ptr [ebx + 0x47a4]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bfb54: inc al
        R.m.w8(((R.ebx + 0x47a4) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bfb56: mov byte ptr [ebx + 0x47a4], al
        pc = 0x6bfb5c; continue;
      case 0x6bfb5c:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6bfb5c: mov ecx, dword ptr [esp + 0x24]
        pc = 0x6bfb60; continue;
      case 0x6bfb60:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bfb60: mov al, byte ptr [esp + 0x14]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6bfb64: cmp al, 0xff
        if (R.cLE) { pc = 0x6bfb9a; continue; } // 6bfb66: jle 0x6bfb9a
        pc = 0x6bfb68; continue;
      case 0x6bfb68:
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6bfb68: mov edx, dword ptr [esp + 0x38]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bfb6c: movsx eax, al
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6bfb6f: add eax, edx
        R.edx = (((R.eax * 8) | 0)) | 0; // 6bfb71: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bfb78: sub edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 6bfb7a: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bfb7d: sub edx, eax
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + R.edx * 2 + 0x47a6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bfb7f: mov bl, byte ptr [esi + edx*2 + 0x47a6]
        R.eax = (((R.esi + R.edx * 2) | 0)) | 0; // 6bfb86: lea eax, [esi + edx*2]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bfb89: inc bl
        R.m.w8(((R.eax + 0x47a6) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6bfb8b: mov byte ptr [eax + 0x47a6], bl
        R.m.w16(((R.eax + 0x47cb) | 0) >>> 0, R.add(R.m.u16(((R.eax + 0x47cb) | 0) >>> 0), 0x15e, 16)); // 6bfb91: add word ptr [eax + 0x47cb], 0x15e
        pc = 0x6bfb9a; continue;
      case 0x6bfb9a:
        R.ebp = (((R.ebp + R.ebp * 2) | 0)) | 0; // 6bfb9a: lea ebp, [ebp + ebp*2]
        R.eax = (((R.ebp + R.ebp * 8) | 0)) | 0; // 6bfb9e: lea eax, [ebp + ebp*8]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + R.eax * 2 + 0xf5c2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bfba2: mov dl, byte ptr [esi + eax*2 + 0xf5c2]
        R.eax = (((R.esi + R.eax * 2 + 0xf5c2) | 0)) | 0; // 6bfba9: lea eax, [esi + eax*2 + 0xf5c2]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bfbb0: inc dl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6bfbb2: mov byte ptr [eax], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0xf5bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bfbb4: mov al, byte ptr [ecx + 0xf5bd]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bfbba: inc al
        R.m.w8(((R.ecx + 0xf5bd) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bfbbc: mov byte ptr [ecx + 0xf5bd], al
        R.eax = (((R.edi * 8) | 0)) | 0; // 6bfbc2: lea eax, [edi*8]
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6bfbc9: sub eax, edi
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6bfbcb: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6bfbce: sub eax, edi
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6bfbd0: lea ecx, [eax + eax*4]
        R.eax = (((R.esi + R.ecx * 8 + 0x4796) | 0)) | 0; // 6bfbd3: lea eax, [esi + ecx*8 + 0x4796]
        R.ecx = (0x14) | 0; // 6bfbda: mov ecx, 0x14
        R.eax = (R.add((R.eax >>> 0), 0x35, 32)) | 0; // 6bfbdf: add eax, 0x35
        pc = 0x6bfbe2; continue;
      case 0x6bfbe2:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + -0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bfbe2: mov dl, byte ptr [eax - 0x1c]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6bfbe5: test dl, dl
        if (R.cL) { pc = 0x6bfbed; continue; } // 6bfbe7: jl 0x6bfbed
        pc = 0x6bfbe9; continue;
      case 0x6bfbe9:
        R.m.w16(((R.eax) | 0) >>> 0, R.add(R.m.u16(((R.eax) | 0) >>> 0), 0x4b, 16)); // 6bfbe9: add word ptr [eax], 0x4b
        pc = 0x6bfbed; continue;
      case 0x6bfbed:
        R.eax = (R.add((R.eax >>> 0), 0x1be, 32)) | 0; // 6bfbed: add eax, 0x1be
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 6bfbf2: dec ecx
        if (!R.zf) { pc = 0x6bfbe2; continue; } // 6bfbf3: jne 0x6bfbe2
        pc = 0x6bfbf5; continue;
      case 0x6bfbf5:
        R.ecx = (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bfbf5: movsx ecx, byte ptr [esp + 0x1c]
        R.eax = (((R.ecx * 8) | 0)) | 0; // 6bfbfa: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6bfc01: sub eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6bfc03: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6bfc06: sub eax, ecx
        R.ecx = (0x14) | 0; // 6bfc08: mov ecx, 0x14
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6bfc0d: lea edx, [eax + eax*4]
        R.eax = (((R.esi + R.edx * 8 + 0x4796) | 0)) | 0; // 6bfc10: lea eax, [esi + edx*8 + 0x4796]
        R.eax = (R.add((R.eax >>> 0), 0x35, 32)) | 0; // 6bfc17: add eax, 0x35
        pc = 0x6bfc1a; continue;
      case 0x6bfc1a:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + -0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bfc1a: mov dl, byte ptr [eax - 0x1c]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6bfc1d: test dl, dl
        if (R.cL) { pc = 0x6bfc25; continue; } // 6bfc1f: jl 0x6bfc25
        pc = 0x6bfc21; continue;
      case 0x6bfc21:
        R.m.w16(((R.eax) | 0) >>> 0, R.add(R.m.u16(((R.eax) | 0) >>> 0), 0xffbd, 16)); // 6bfc21: add word ptr [eax], -0x43
        pc = 0x6bfc25; continue;
      case 0x6bfc25:
        R.eax = (R.add((R.eax >>> 0), 0x1be, 32)) | 0; // 6bfc25: add eax, 0x1be
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 6bfc2a: dec ecx
        if (!R.zf) { pc = 0x6bfc1a; continue; } // 6bfc2b: jne 0x6bfc1a
        pc = 0x6bfc2d; continue;
      case 0x6bfc2d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bfc2d: mov al, byte ptr [esp + 0x15]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bfc31: test al, al
        if (!R.zf) { pc = 0x6bfdf6; continue; } // 6bfc33: jne 0x6bfdf6
        pc = 0x6bfc39; continue;
      case 0x6bfc39:
        pc = 0x6bfd23; continue; // 6bfc39: jmp 0x6bfd23
      case 0x6bfc3e:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6bfc3e: mov ecx, dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6bfc42: mov edx, dword ptr [esp + 0x38]
        R.push((R.ecx >>> 0)); // 6bfc46: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6bfc47: mov ecx, dword ptr [esi + 0x8f7a]
        R.push((R.edx >>> 0)); // 6bfc4d: push edx
        R.push((R.esi >>> 0)); // 6bfc4e: push esi
        R.push(0x1fcc); // 6bfc4f: push 0x1fcc
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6bfc54: call 0x6d6f70
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bfc59: mov al, byte ptr [esp + 0x28]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bfc5d: test al, al
        if (R.zf) { pc = 0x6bfb5c; continue; } // 6bfc5f: je 0x6bfb5c
        pc = 0x6bfc65; continue;
      case 0x6bfc65:
        R.push(0x4); // 6bfc65: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bfc67: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6bfc6c: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6bfc6f: test eax, eax
        if (R.cL) { pc = 0x6bfc9b; continue; } // 6bfc71: jl 0x6bfc9b
        pc = 0x6bfc73; continue;
      case 0x6bfc73:
        R.sub((R.eax >>> 0), 0x1, 32); // 6bfc73: cmp eax, 1
        if (R.cLE) { pc = 0x6bfc8c; continue; } // 6bfc76: jle 0x6bfc8c
        pc = 0x6bfc78; continue;
      case 0x6bfc78:
        R.sub((R.eax >>> 0), 0x2, 32); // 6bfc78: cmp eax, 2
        if (!R.zf) { pc = 0x6bfc9b; continue; } // 6bfc7b: jne 0x6bfc9b
        pc = 0x6bfc7d; continue;
      case 0x6bfc7d:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6bfc7d: mov ecx, dword ptr [esp + 0x24]
        R.m.w8(((R.ecx + 0xf5c5) | 0) >>> 0, R.incdec(R.m.u8(((R.ecx + 0xf5c5) | 0) >>> 0), 1, 8)); // 6bfc81: inc byte ptr [ecx + 0xf5c5]
        pc = 0x6bfb60; continue; // 6bfc87: jmp 0x6bfb60
      case 0x6bfc8c:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6bfc8c: mov ecx, dword ptr [esp + 0x24]
        R.m.w8(((R.ecx + 0xf5c3) | 0) >>> 0, R.incdec(R.m.u8(((R.ecx + 0xf5c3) | 0) >>> 0), 1, 8)); // 6bfc90: inc byte ptr [ecx + 0xf5c3]
        pc = 0x6bfb60; continue; // 6bfc96: jmp 0x6bfb60
      case 0x6bfc9b:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6bfc9b: mov ecx, dword ptr [esp + 0x24]
        R.m.w8(((R.ecx + 0xf5c4) | 0) >>> 0, R.incdec(R.m.u8(((R.ecx + 0xf5c4) | 0) >>> 0), 1, 8)); // 6bfc9f: inc byte ptr [ecx + 0xf5c4]
        pc = 0x6bfb60; continue; // 6bfca5: jmp 0x6bfb60
      case 0x6bfcaa:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6bfcaa: mov eax, dword ptr [esp + 0x1c]
        R.push(0xe1); // 6bfcae: push 0xe1
        R.push((R.eax >>> 0)); // 6bfcb3: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 6bfcb4: mov ecx, esi
        R.call(0x6c0b70, { n: 2, thisEcx: true, calleeClean: true }); // 6bfcb6: call 0x6c0b70
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bfcbb: mov al, byte ptr [esp + 0x20]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bfcbf: test al, al
        if (R.zf) { pc = 0x6bfd23; continue; } // 6bfcc1: je 0x6bfd23
        pc = 0x6bfcc3; continue;
      case 0x6bfcc3:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6bfcc3: mov ecx, dword ptr [esp + 0x20]
        R.push((R.ecx >>> 0)); // 6bfcc7: push ecx
        R.push((R.ebx >>> 0)); // 6bfcc8: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 6bfcc9: mov ecx, esi
        R.call(0x6c2050, { n: 2, thisEcx: true, calleeClean: true }); // 6bfccb: call 0x6c2050
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6bfcd0: mov ecx, dword ptr [esi + 0x8f7a]
        R.m.w8(((R.esp + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bfcd6: mov byte ptr [esp + 0x44], al
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 6bfcda: mov edx, dword ptr [esp + 0x44]
        R.push(0x0); // 6bfcde: push 0
        R.push(0xffffffff); // 6bfce0: push -1
        R.push(0xffffffff); // 6bfce2: push -1
        R.push((R.ebx >>> 0)); // 6bfce4: push ebx
        R.push((R.edx >>> 0)); // 6bfce5: push edx
        R.push((R.esi >>> 0)); // 6bfce6: push esi
        R.push(0x1fce); // 6bfce7: push 0x1fce
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6bfcec: call 0x6d6f70
        R.eax = (((R.m.u8(((R.esp + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bfcf1: movsx eax, byte ptr [esp + 0x44]
        R.eax = (R.add((R.eax >>> 0), R.m.u32(((R.esp + 0x38) | 0) >>> 0), 32)) | 0; // 6bfcf6: add eax, dword ptr [esp + 0x38]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6bfcfa: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bfd01: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6bfd03: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bfd06: sub ecx, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + R.ecx * 2 + 0x47a3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bfd08: mov dl, byte ptr [esi + ecx*2 + 0x47a3]
        R.eax = (((R.esi + R.ecx * 2) | 0)) | 0; // 6bfd0f: lea eax, [esi + ecx*2]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bfd12: inc dl
        R.m.w8(((R.eax + 0x47a3) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6bfd14: mov byte ptr [eax + 0x47a3], dl
        R.m.w16(((R.eax + 0x47cb) | 0) >>> 0, R.add(R.m.u16(((R.eax + 0x47cb) | 0) >>> 0), 0xfe0c, 16)); // 6bfd1a: add word ptr [eax + 0x47cb], 0xfe0c
        pc = 0x6bfd23; continue;
      case 0x6bfd23:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bfd23: mov bl, byte ptr [esp + 0x16]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bfd27: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 6bfd29: cmp bl, 2
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6bfd2c: mov byte ptr [esp + 0x16], bl
        if (!R.cL) { pc = 0x6bfdfd; continue; } // 6bfd30: jge 0x6bfdfd
        pc = 0x6bfd36; continue;
      case 0x6bfd36:
        pc = 0x6bf088; continue; // 6bfd36: jmp 0x6bf088
      case 0x6bfd3b:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1); // 6bfd3b: mov byte ptr [esp + 0x13], 1
        pc = 0x6bfdfd; continue; // 6bfd40: jmp 0x6bfdfd
      case 0x6bfd45:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bfd45: mov dl, byte ptr [esp + 0x18]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6bfd49: xor eax, eax
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6bfd4b: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6bfd4d: sete al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1); // 6bfd50: mov byte ptr [esp + 0x13], 1
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6bfd55: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6bfd58: lea eax, [eax + eax*8]
        R.m.w8(((R.esi + R.eax * 2 + 0xf5bd) | 0) >>> 0, 0x0); // 6bfd5b: mov byte ptr [esi + eax*2 + 0xf5bd], 0
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bfd63: movsx eax, dl
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6bfd66: lea eax, [eax + eax*2]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6bfd69: lea ecx, [eax + eax*8]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + R.ecx * 2 + 0xf5bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bfd6c: mov al, byte ptr [esi + ecx*2 + 0xf5bd]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6bfd73: cmp al, 3
        R.ecx = (((R.esi + R.ecx * 2 + 0xf5bd) | 0)) | 0; // 6bfd75: lea ecx, [esi + ecx*2 + 0xf5bd]
        if (R.cBE) { pc = 0x6bfd85; continue; } // 6bfd7c: jbe 0x6bfd85
        pc = 0x6bfd7e; continue;
      case 0x6bfd7e:
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 6bfd7e: and eax, 0xff
        pc = 0x6bfd8a; continue; // 6bfd83: jmp 0x6bfd8a
      case 0x6bfd85:
        R.eax = (0x3) | 0; // 6bfd85: mov eax, 3
        pc = 0x6bfd8a; continue;
      case 0x6bfd8a:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6bfd8a: test dl, dl
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bfd8c: mov byte ptr [ecx], al
        if (R.zf) { pc = 0x6bfda6; continue; } // 6bfd8e: je 0x6bfda6
        pc = 0x6bfd90; continue;
      case 0x6bfd90:
        R.edx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6bfd90: mov edx, dword ptr [esi + 0x4792]
        R.m.w8(((R.edx + 0x43) | 0) >>> 0, 0x3); // 6bfd96: mov byte ptr [edx + 0x43], 3
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6bfd9a: mov eax, dword ptr [esi + 0x4792]
        R.m.w8(((R.eax + 0x44) | 0) >>> 0, 0x0); // 6bfda0: mov byte ptr [eax + 0x44], 0
        pc = 0x6bfdba; continue; // 6bfda4: jmp 0x6bfdba
      case 0x6bfda6:
        R.ecx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6bfda6: mov ecx, dword ptr [esi + 0x4792]
        R.m.w8(((R.ecx + 0x43) | 0) >>> 0, 0x0); // 6bfdac: mov byte ptr [ecx + 0x43], 0
        R.edx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6bfdb0: mov edx, dword ptr [esi + 0x4792]
        R.m.w8(((R.edx + 0x44) | 0) >>> 0, 0x3); // 6bfdb6: mov byte ptr [edx + 0x44], 3
        pc = 0x6bfdba; continue;
      case 0x6bfdba:
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6bfdba: mov eax, dword ptr [esi + 0x4792]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bfdc0: mov dl, byte ptr [eax + 0x4b]
        R.sub(((R.edx >>> 0) & 0xff), 0xff, 8); // 6bfdc3: cmp dl, 0xff
        if (R.zf) { pc = 0x6bfdfd; continue; } // 6bfdc6: je 0x6bfdfd
        pc = 0x6bfdc8; continue;
      case 0x6bfdc8:
        R.edi = (((R.m.u8(((R.eax + 0x4c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bfdc8: movsx edi, byte ptr [eax + 0x4c]
        R.ebx = (((R.m.u8(((R.eax + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bfdcc: movsx ebx, byte ptr [eax + 0x44]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bfdd0: mov cl, byte ptr [eax + 0x43]
        R.edi = (R.add((R.edi >>> 0), (R.ebx >>> 0), 32)) | 0; // 6bfdd3: add edi, ebx
        R.ebx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bfdd5: movsx ebx, cl
        R.edx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bfdd8: movsx edx, dl
        R.ebx = (R.add((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 6bfddb: add ebx, edx
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 6bfddd: cmp ebx, edi
        if (!R.zf) { pc = 0x6bfdfd; continue; } // 6bfddf: jne 0x6bfdfd
        pc = 0x6bfde1; continue;
      case 0x6bfde1:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bfde1: inc cl
        R.m.w8(((R.eax + 0x43) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6bfde3: mov byte ptr [eax + 0x43], cl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xf5bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bfde6: mov al, byte ptr [esi + 0xf5bd]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bfdec: inc al
        R.m.w8(((R.esi + 0xf5bd) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bfdee: mov byte ptr [esi + 0xf5bd], al
        pc = 0x6bfdfd; continue; // 6bfdf4: jmp 0x6bfdfd
      case 0x6bfdf6:
        R.m.w8(((R.esi + 0x1a8) | 0) >>> 0, 0x1); // 6bfdf6: mov byte ptr [esi + 0x1a8], 1
        pc = 0x6bfdfd; continue;
      case 0x6bfdfd:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bfdfd: mov cl, byte ptr [esp + 0x13]
        R.m.w16(((R.esi + 0x8ed0) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x8ed0) | 0) >>> 0), 1, 16)); // 6bfe01: inc word ptr [esi + 0x8ed0]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x8ed0) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6bfe08: mov ax, word ptr [esi + 0x8ed0]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6bfe0f: test cl, cl
        if (!R.zf) { pc = 0x6bff20; continue; } // 6bfe11: jne 0x6bff20
        pc = 0x6bfe17; continue;
      case 0x6bfe17:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x1a8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bfe17: mov cl, byte ptr [esi + 0x1a8]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6bfe1d: test cl, cl
        if (!R.zf) { pc = 0x6bfff9; continue; } // 6bfe1f: jne 0x6bfff9
        pc = 0x6bfe25; continue;
      case 0x6bfe25:
        R.sub(((R.eax >>> 0) & 0xffff), 0x2d, 16); // 6bfe25: cmp ax, 0x2d
        if (!R.zf) { pc = 0x6bfe57; continue; } // 6bfe29: jne 0x6bfe57
        pc = 0x6bfe2b; continue;
      case 0x6bfe2b:
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6bfe2b: mov eax, dword ptr [esi + 0x4792]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xf5bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bfe31: mov cl, byte ptr [esi + 0xf5bd]
        R.m.w16(((R.esi + 0x8ed4) | 0) >>> 0, 0x3de); // 6bfe37: mov word ptr [esi + 0x8ed4], 0x3de
        R.m.w8(((R.eax + 0x45) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6bfe40: mov byte ptr [eax + 0x45], cl
        R.edx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6bfe43: mov edx, dword ptr [esi + 0x4792]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xf5f3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bfe49: mov al, byte ptr [esi + 0xf5f3]
        R.m.w8(((R.edx + 0x46) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bfe4f: mov byte ptr [edx + 0x46], al
        pc = 0x6beeda; continue; // 6bfe52: jmp 0x6beeda
      case 0x6bfe57:
        R.sub(((R.eax >>> 0) & 0xffff), 0x5a, 16); // 6bfe57: cmp ax, 0x5a
        if (!R.zf) { pc = 0x6bfefd; continue; } // 6bfe5b: jne 0x6bfefd
        pc = 0x6bfe61; continue;
      case 0x6bfe61:
        R.ecx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6bfe61: mov ecx, dword ptr [esi + 0x4792]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xf5bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bfe67: mov dl, byte ptr [esi + 0xf5bd]
        R.m.w8(((R.ecx + 0x43) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6bfe6d: mov byte ptr [ecx + 0x43], dl
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6bfe70: mov eax, dword ptr [esi + 0x4792]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xf5f3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bfe76: mov cl, byte ptr [esi + 0xf5f3]
        R.m.w8(((R.eax + 0x44) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6bfe7c: mov byte ptr [eax + 0x44], cl
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6bfe7f: mov eax, dword ptr [esi + 0x4792]
        R.m.w16(((R.esi + 0x8ed4) | 0) >>> 0, 0x483); // 6bfe85: mov word ptr [esi + 0x8ed4], 0x483
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bfe8e: mov cl, byte ptr [eax + 0x4b]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 6bfe91: cmp cl, 0xff
        if (R.zf) { pc = 0x6bfed0; continue; } // 6bfe94: je 0x6bfed0
        pc = 0x6bfe96; continue;
      case 0x6bfe96:
        R.edx = (((R.m.u8(((R.eax + 0x4c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bfe96: movsx edx, byte ptr [eax + 0x4c]
        R.edi = (((R.m.u8(((R.eax + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bfe9a: movsx edi, byte ptr [eax + 0x44]
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 6bfe9e: add edx, edi
        R.edi = (((R.m.u8(((R.eax + 0x43) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bfea0: movsx edi, byte ptr [eax + 0x43]
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bfea4: movsx ecx, cl
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 6bfea7: add edi, ecx
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 6bfea9: cmp edi, edx
        if (!R.zf) { pc = 0x6c0192; continue; } // 6bfeab: jne 0x6c0192
        pc = 0x6bfeb1; continue;
      case 0x6bfeb1:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x38) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6bfeb1: mov ax, word ptr [eax + 0x38]
        R.logic(((R.eax >>> 0) & 0xff) & 0x80, 8); // 6bfeb5: test al, 0x80
        if (R.zf) { pc = 0x6bfec3; continue; } // 6bfeb7: je 0x6bfec3
        pc = 0x6bfeb9; continue;
      case 0x6bfeb9:
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, 0x1); // 6bfeb9: mov byte ptr [esp + 0x15], 1
        pc = 0x6beeda; continue; // 6bfebe: jmp 0x6beeda
      case 0x6bfec3:
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 6bfec3: test al, 2
        if (R.zf) { pc = 0x6c001c; continue; } // 6bfec5: je 0x6c001c
        pc = 0x6bfecb; continue;
      case 0x6bfecb:
        pc = 0x6beeda; continue; // 6bfecb: jmp 0x6beeda
      case 0x6bfed0:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bfed0: mov dl, byte ptr [eax + 0x43]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bfed3: mov cl, byte ptr [eax + 0x44]
        R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6bfed6: cmp dl, cl
        if (!R.zf) { pc = 0x6c0192; continue; } // 6bfed8: jne 0x6c0192
        pc = 0x6bfede; continue;
      case 0x6bfede:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x38) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6bfede: mov ax, word ptr [eax + 0x38]
        R.logic(((R.eax >>> 0) & 0xff) & 0x80, 8); // 6bfee2: test al, 0x80
        if (R.zf) { pc = 0x6bfef0; continue; } // 6bfee4: je 0x6bfef0
        pc = 0x6bfee6; continue;
      case 0x6bfee6:
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, 0x1); // 6bfee6: mov byte ptr [esp + 0x15], 1
        pc = 0x6beeda; continue; // 6bfeeb: jmp 0x6beeda
      case 0x6bfef0:
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 6bfef0: test al, 2
        if (R.zf) { pc = 0x6c0060; continue; } // 6bfef2: je 0x6c0060
        pc = 0x6bfef8; continue;
      case 0x6bfef8:
        pc = 0x6beeda; continue; // 6bfef8: jmp 0x6beeda
      case 0x6bfefd:
        R.sub(((R.eax >>> 0) & 0xffff), 0x69, 16); // 6bfefd: cmp ax, 0x69
        if (!R.zf) { pc = 0x6bff11; continue; } // 6bff01: jne 0x6bff11
        pc = 0x6bff03; continue;
      case 0x6bff03:
        R.m.w16(((R.esi + 0x8ed4) | 0) >>> 0, 0x528); // 6bff03: mov word ptr [esi + 0x8ed4], 0x528
        pc = 0x6beeda; continue; // 6bff0c: jmp 0x6beeda
      case 0x6bff11:
        R.sub(((R.eax >>> 0) & 0xffff), 0x78, 16); // 6bff11: cmp ax, 0x78
        if (R.zf) { pc = 0x6c0079; continue; } // 6bff15: je 0x6c0079
        pc = 0x6bff1b; continue;
      case 0x6bff1b:
        pc = 0x6beeda; continue; // 6bff1b: jmp 0x6beeda
      case 0x6bff20:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xf5bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bff20: mov cl, byte ptr [esi + 0xf5bd]
        R.sub(((R.eax >>> 0) & 0xffff), 0x5a, 16); // 6bff26: cmp ax, 0x5a
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6bff2a: mov eax, dword ptr [esi + 0x4792]
        if (!R.cLE) { pc = 0x6bff96; continue; } // 6bff30: jg 0x6bff96
        pc = 0x6bff32; continue;
      case 0x6bff32:
        R.m.w8(((R.eax + 0x43) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6bff32: mov byte ptr [eax + 0x43], cl
        R.edx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6bff35: mov edx, dword ptr [esi + 0x4792]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xf5f3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bff3b: mov al, byte ptr [esi + 0xf5f3]
        R.m.w8(((R.edx + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bff41: mov byte ptr [edx + 0x44], al
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6bff44: mov eax, dword ptr [esi + 0x4792]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bff4a: mov dl, byte ptr [eax + 0x4b]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bff4d: mov cl, byte ptr [eax + 0x43]
        R.sub(((R.edx >>> 0) & 0xff), 0xff, 8); // 6bff50: cmp dl, 0xff
        if (R.zf) { pc = 0x6bff79; continue; } // 6bff53: je 0x6bff79
        pc = 0x6bff55; continue;
      case 0x6bff55:
        R.edi = (((R.m.u8(((R.eax + 0x4c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bff55: movsx edi, byte ptr [eax + 0x4c]
        R.ebx = (((R.m.u8(((R.eax + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bff59: movsx ebx, byte ptr [eax + 0x44]
        R.edi = (R.add((R.edi >>> 0), (R.ebx >>> 0), 32)) | 0; // 6bff5d: add edi, ebx
        R.ebx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bff5f: movsx ebx, cl
        R.edx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bff62: movsx edx, dl
        R.ebx = (R.add((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 6bff65: add ebx, edx
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 6bff67: cmp ebx, edi
        if (!R.zf) { pc = 0x6c0192; continue; } // 6bff69: jne 0x6c0192
        pc = 0x6bff6f; continue;
      case 0x6bff6f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bff6f: inc cl
        R.m.w8(((R.eax + 0x43) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6bff71: mov byte ptr [eax + 0x43], cl
        pc = 0x6c0192; continue; // 6bff74: jmp 0x6c0192
      case 0x6bff79:
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.eax + 0x44) | 0) >>> 0), 8); // 6bff79: cmp cl, byte ptr [eax + 0x44]
        if (!R.zf) { pc = 0x6c0192; continue; } // 6bff7c: jne 0x6c0192
        pc = 0x6bff82; continue;
      case 0x6bff82:
        R.logic(R.m.u8(((R.eax + 0x38) | 0) >>> 0) & 0xa3, 8); // 6bff82: test byte ptr [eax + 0x38], 0xa3
        if (R.zf) { pc = 0x6c0192; continue; } // 6bff86: je 0x6c0192
        pc = 0x6bff8c; continue;
      case 0x6bff8c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bff8c: inc cl
        R.m.w8(((R.eax + 0x43) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6bff8e: mov byte ptr [eax + 0x43], cl
        pc = 0x6c0192; continue; // 6bff91: jmp 0x6c0192
      case 0x6bff96:
        R.m.w8(((R.eax + 0x47) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6bff96: mov byte ptr [eax + 0x47], cl
        R.edx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6bff99: mov edx, dword ptr [esi + 0x4792]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xf5f3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bff9f: mov al, byte ptr [esi + 0xf5f3]
        R.m.w8(((R.edx + 0x48) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bffa5: mov byte ptr [edx + 0x48], al
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6bffa8: mov eax, dword ptr [esi + 0x4792]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bffae: mov cl, byte ptr [eax + 0x4b]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 6bffb1: cmp cl, 0xff
        if (R.zf) { pc = 0x6bffd9; continue; } // 6bffb4: je 0x6bffd9
        pc = 0x6bffb6; continue;
      case 0x6bffb6:
        R.edx = (((R.m.u8(((R.eax + 0x4c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bffb6: movsx edx, byte ptr [eax + 0x4c]
        R.edi = (((R.m.u8(((R.eax + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bffba: movsx edi, byte ptr [eax + 0x44]
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 6bffbe: add edx, edi
        R.edi = (((R.m.u8(((R.eax + 0x43) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bffc0: movsx edi, byte ptr [eax + 0x43]
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bffc4: movsx ecx, cl
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 6bffc7: add edi, ecx
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 6bffc9: cmp edi, edx
        if (!R.zf) { pc = 0x6c0192; continue; } // 6bffcb: jne 0x6c0192
        pc = 0x6bffd1; continue;
      case 0x6bffd1:
        R.m.w8(((R.eax + 0x47) | 0) >>> 0, R.incdec(R.m.u8(((R.eax + 0x47) | 0) >>> 0), 1, 8)); // 6bffd1: inc byte ptr [eax + 0x47]
        pc = 0x6c0192; continue; // 6bffd4: jmp 0x6c0192
      case 0x6bffd9:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bffd9: mov dl, byte ptr [eax + 0x43]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bffdc: mov cl, byte ptr [eax + 0x44]
        R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6bffdf: cmp dl, cl
        if (!R.zf) { pc = 0x6c0192; continue; } // 6bffe1: jne 0x6c0192
        pc = 0x6bffe7; continue;
      case 0x6bffe7:
        R.logic(R.m.u8(((R.eax + 0x38) | 0) >>> 0) & 0xa3, 8); // 6bffe7: test byte ptr [eax + 0x38], 0xa3
        if (R.zf) { pc = 0x6c0192; continue; } // 6bffeb: je 0x6c0192
        pc = 0x6bfff1; continue;
      case 0x6bfff1:
        R.m.w8(((R.eax + 0x47) | 0) >>> 0, R.incdec(R.m.u8(((R.eax + 0x47) | 0) >>> 0), 1, 8)); // 6bfff1: inc byte ptr [eax + 0x47]
        pc = 0x6c0192; continue; // 6bfff4: jmp 0x6c0192
      case 0x6bfff9:
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6bfff9: mov eax, dword ptr [esi + 0x4792]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xf5bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bffff: mov cl, byte ptr [esi + 0xf5bd]
        R.m.w8(((R.eax + 0x47) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6c0005: mov byte ptr [eax + 0x47], cl
        R.edx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6c0008: mov edx, dword ptr [esi + 0x4792]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xf5f3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c000e: mov al, byte ptr [esi + 0xf5f3]
        R.m.w8(((R.edx + 0x48) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c0014: mov byte ptr [edx + 0x48], al
        pc = 0x6c0192; continue; // 6c0017: jmp 0x6c0192
      case 0x6c001c:
        R.edi = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6c001c: mov edi, dword ptr [esi + 0x4792]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x38) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6c0022: mov cx, word ptr [edi + 0x38]
        R.eax = ((R.ecx >>> 0)) | 0; // 6c0026: mov eax, ecx
        R.eax = (R.logic((R.eax >>> 0) & 0x4, 32)) | 0; // 6c0028: and eax, 4
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6c002b: test ax, ax
        if (!R.zf) { pc = 0x6c004f; continue; } // 6c002e: jne 0x6c004f
        pc = 0x6c0030; continue;
      case 0x6c0030:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c0030: mov dl, byte ptr [edi + 0x44]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c0033: mov bl, byte ptr [edi + 0x4b]
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6c0036: cmp dl, bl
        if (R.zf) { pc = 0x6c004f; continue; } // 6c0038: je 0x6c004f
        pc = 0x6c003a; continue;
      case 0x6c003a:
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6c003a: test ax, ax
        if (!R.zf) { pc = 0x6c004f; continue; } // 6c003d: jne 0x6c004f
        pc = 0x6c003f; continue;
      case 0x6c003f:
        R.eax = ((R.ecx >>> 0)) | 0; // 6c003f: mov eax, ecx
        R.eax = (R.logic((R.eax >>> 0) & 0x4000, 32)) | 0; // 6c0041: and eax, 0x4000
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6c0046: test ax, ax
        if (R.zf) { pc = 0x6c0192; continue; } // 6c0049: je 0x6c0192
        pc = 0x6c004f; continue;
      case 0x6c004f:
        R.logic(((R.ecx >>> 0) & 0xff) & 0x1, 8); // 6c004f: test cl, 1
        if (!R.zf) { pc = 0x6c0116; continue; } // 6c0052: jne 0x6c0116
        pc = 0x6c0058; continue;
      case 0x6c0058:
        R.logic(((R.ecx >>> 0) & 0xff) & 0x20, 8); // 6c0058: test cl, 0x20
        pc = 0x6c00fa; continue; // 6c005b: jmp 0x6c00fa
      case 0x6c0060:
        R.ecx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6c0060: mov ecx, dword ptr [esi + 0x4792]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x38) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6c0066: mov ax, word ptr [ecx + 0x38]
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 6c006a: test al, 1
        if (!R.zf) { pc = 0x6c0116; continue; } // 6c006c: jne 0x6c0116
        pc = 0x6c0072; continue;
      case 0x6c0072:
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 6c0072: test al, 0x20
        pc = 0x6c00fa; continue; // 6c0074: jmp 0x6c00fa
      case 0x6c0079:
        R.edx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6c0079: mov edx, dword ptr [esi + 0x4792]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xf5bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c007f: mov al, byte ptr [esi + 0xf5bd]
        R.m.w8(((R.edx + 0x47) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c0085: mov byte ptr [edx + 0x47], al
        R.ecx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6c0088: mov ecx, dword ptr [esi + 0x4792]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xf5f3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c008e: mov dl, byte ptr [esi + 0xf5f3]
        R.m.w8(((R.ecx + 0x48) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6c0094: mov byte ptr [ecx + 0x48], dl
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6c0097: mov eax, dword ptr [esi + 0x4792]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c009d: mov cl, byte ptr [eax + 0x4b]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 6c00a0: cmp cl, 0xff
        if (R.zf) { pc = 0x6c0102; continue; } // 6c00a3: je 0x6c0102
        pc = 0x6c00a5; continue;
      case 0x6c00a5:
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.eax + 0x38) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6c00a5: mov bx, word ptr [eax + 0x38]
        R.edx = ((R.ebx >>> 0)) | 0; // 6c00a9: mov edx, ebx
        R.edx = (R.logic((R.edx >>> 0) & 0x4000, 32)) | 0; // 6c00ab: and edx, 0x4000
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 6c00b1: test dx, dx
        if (R.zf) { pc = 0x6c00d7; continue; } // 6c00b4: je 0x6c00d7
        pc = 0x6c00b6; continue;
      case 0x6c00b6:
        R.edi = (((R.m.u8(((R.eax + 0x47) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c00b6: movsx edi, byte ptr [eax + 0x47]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x48) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c00ba: mov dl, byte ptr [eax + 0x48]
        R.eax = (((R.m.u8(((R.eax + 0x4c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c00bd: movsx eax, byte ptr [eax + 0x4c]
        R.ebp = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c00c1: movsx ebp, cl
        R.edi = (R.add((R.edi >>> 0), (R.ebp >>> 0), 32)) | 0; // 6c00c4: add edi, ebp
        R.ebp = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c00c6: movsx ebp, dl
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 6c00c9: add eax, ebp
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 6c00cb: cmp edi, eax
        if (!R.zf) { pc = 0x6c0192; continue; } // 6c00cd: jne 0x6c0192
        pc = 0x6c00d3; continue;
      case 0x6c00d3:
        R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6c00d3: cmp dl, cl
        pc = 0x6c00ec; continue; // 6c00d5: jmp 0x6c00ec
      case 0x6c00d7:
        R.edx = (((R.m.u8(((R.eax + 0x4c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c00d7: movsx edx, byte ptr [eax + 0x4c]
        R.edi = (((R.m.u8(((R.eax + 0x48) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c00db: movsx edi, byte ptr [eax + 0x48]
        R.eax = (((R.m.u8(((R.eax + 0x47) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c00df: movsx eax, byte ptr [eax + 0x47]
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c00e3: movsx ecx, cl
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 6c00e6: add edx, edi
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c00e8: add eax, ecx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 6c00ea: cmp eax, edx
        pc = 0x6c00ec; continue;
      case 0x6c00ec:
        if (!R.zf) { pc = 0x6c0192; continue; } // 6c00ec: jne 0x6c0192
        pc = 0x6c00f2; continue;
      case 0x6c00f2:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x1, 8); // 6c00f2: test bl, 1
        if (!R.zf) { pc = 0x6c0116; continue; } // 6c00f5: jne 0x6c0116
        pc = 0x6c00f7; continue;
      case 0x6c00f7:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x20, 8); // 6c00f7: test bl, 0x20
        pc = 0x6c00fa; continue;
      case 0x6c00fa:
        if (R.zf) { pc = 0x6c0192; continue; } // 6c00fa: je 0x6c0192
        pc = 0x6c0100; continue;
      case 0x6c0100:
        pc = 0x6c0116; continue; // 6c0100: jmp 0x6c0116
      case 0x6c0102:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x47) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c0102: mov dl, byte ptr [eax + 0x47]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x48) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c0105: mov cl, byte ptr [eax + 0x48]
        R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6c0108: cmp dl, cl
        if (!R.zf) { pc = 0x6c0192; continue; } // 6c010a: jne 0x6c0192
        pc = 0x6c0110; continue;
      case 0x6c0110:
        R.logic(R.m.u8(((R.eax + 0x38) | 0) >>> 0) & 0x21, 8); // 6c0110: test byte ptr [eax + 0x38], 0x21
        if (R.zf) { pc = 0x6c0192; continue; } // 6c0114: je 0x6c0192
        pc = 0x6c0116; continue;
      case 0x6c0116:
        R.push(0x5); // 6c0116: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c0118: call 0x90cfc0
        R.push(0x5); // 6c011d: push 5
        R.edi = ((R.eax >>> 0)) | 0; // 6c011f: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c0121: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6c0126: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 6c0129: cmp edi, eax
        R.push(0x5); // 6c012b: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c012d: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6c0132: mov ecx, dword ptr [esi + 0x4792]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c0138: add esp, 4
        R.push(0x5); // 6c013b: push 5
        R.m.w8(((R.ecx + 0x49) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c013d: mov byte ptr [ecx + 0x49], al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c0140: call 0x90cfc0
        R.push(0x5); // 6c0145: push 5
        R.edi = ((R.eax >>> 0)) | 0; // 6c0147: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c0149: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6c014e: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 6c0151: cmp edi, eax
        R.push(0x5); // 6c0153: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c0155: call 0x90cfc0
        R.edx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6c015a: mov edx, dword ptr [esi + 0x4792]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c0160: add esp, 4
        R.m.w8(((R.edx + 0x4a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c0163: mov byte ptr [edx + 0x4a], al
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6c0166: mov eax, dword ptr [esi + 0x4792]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x49) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c016c: mov cl, byte ptr [eax + 0x49]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c016f: mov dl, byte ptr [eax + 0x4a]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6c0172: cmp cl, dl
        if (!R.zf) { pc = 0x6c0192; continue; } // 6c0174: jne 0x6c0192
        pc = 0x6c0176; continue;
      case 0x6c0176:
        R.push(0x2); // 6c0176: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c0178: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c017d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c0180: test eax, eax
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6c0182: mov eax, dword ptr [esi + 0x4792]
        if (R.zf) { pc = 0x6c018f; continue; } // 6c0188: je 0x6c018f
        pc = 0x6c018a; continue;
      case 0x6c018a:
        R.m.w8(((R.eax + 0x49) | 0) >>> 0, R.incdec(R.m.u8(((R.eax + 0x49) | 0) >>> 0), 1, 8)); // 6c018a: inc byte ptr [eax + 0x49]
        pc = 0x6c0192; continue; // 6c018d: jmp 0x6c0192
      case 0x6c018f:
        R.m.w8(((R.eax + 0x4a) | 0) >>> 0, R.incdec(R.m.u8(((R.eax + 0x4a) | 0) >>> 0), 1, 8)); // 6c018f: inc byte ptr [eax + 0x4a]
        pc = 0x6c0192; continue;
      case 0x6c0192:
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6c0192: mov eax, dword ptr [esi + 0x4792]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c0198: mov dl, byte ptr [eax + 0x4b]
        R.sub(((R.edx >>> 0) & 0xff), 0xff, 8); // 6c019b: cmp dl, 0xff
        if (R.zf) { pc = 0x6c01cc; continue; } // 6c019e: je 0x6c01cc
        pc = 0x6c01a0; continue;
      case 0x6c01a0:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x47) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c01a0: mov cl, byte ptr [eax + 0x47]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 6c01a3: cmp cl, 0xff
        if (R.zf) { pc = 0x6c01b8; continue; } // 6c01a6: je 0x6c01b8
        pc = 0x6c01a8; continue;
      case 0x6c01a8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c01a8: add cl, dl
        R.m.w8(((R.eax + 0x4b) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6c01aa: mov byte ptr [eax + 0x4b], cl
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6c01ad: mov eax, dword ptr [esi + 0x4792]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x48) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c01b3: mov dl, byte ptr [eax + 0x48]
        pc = 0x6c01c9; continue; // 6c01b6: jmp 0x6c01c9
      case 0x6c01b8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c01b8: mov cl, byte ptr [eax + 0x43]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c01bb: add cl, dl
        R.m.w8(((R.eax + 0x4b) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6c01bd: mov byte ptr [eax + 0x4b], cl
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6c01c0: mov eax, dword ptr [esi + 0x4792]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c01c6: mov dl, byte ptr [eax + 0x44]
        pc = 0x6c01c9; continue;
      case 0x6c01c9:
        R.m.w8(((R.eax + 0x4c) | 0) >>> 0, R.add(R.m.u8(((R.eax + 0x4c) | 0) >>> 0), ((R.edx >>> 0) & 0xff), 8)); // 6c01c9: add byte ptr [eax + 0x4c], dl
        pc = 0x6c01cc; continue;
      case 0x6c01cc:
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6c01cc: mov eax, dword ptr [esi + 0x4792]
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6c01d2: mov ecx, dword ptr [eax + 0x1c]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6c01d5: test ecx, ecx
        if (R.zf) { pc = 0x6c036c; continue; } // 6c01d7: je 0x6c036c
        pc = 0x6c01dd; continue;
      case 0x6c01dd:
        R.edx = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 6c01dd: mov edx, dword ptr [eax + 0x14]
        R.edi = (R.m.u32(((R.ecx + 0x57) | 0) >>> 0)) | 0; // 6c01e0: mov edi, dword ptr [ecx + 0x57]
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 6c01e3: cmp edx, edi
        if (!R.zf) { pc = 0x6c036c; continue; } // 6c01e5: jne 0x6c036c
        pc = 0x6c01eb; continue;
      case 0x6c01eb:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c01eb: mov cl, byte ptr [eax + 0x44]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c01ee: mov al, byte ptr [eax + 0x43]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c01f1: movsx edx, al
        R.edi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c01f4: movsx edi, cl
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 6c01f7: add edx, edi
        R.sub((R.edx >>> 0), 0x5, 32); // 6c01f9: cmp edx, 5
        if (!R.cL) { pc = 0x6c036c; continue; } // 6c01fc: jge 0x6c036c
        pc = 0x6c0202; continue;
      case 0x6c0202:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6c0202: cmp al, cl
        if (!R.zf) { pc = 0x6c036c; continue; } // 6c0204: jne 0x6c036c
        pc = 0x6c020a; continue;
      case 0x6c020a:
        R.push(0x4); // 6c020a: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c020c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c0211: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c0214: test eax, eax
        if (!R.zf) { pc = 0x6c036c; continue; } // 6c0216: jne 0x6c036c
        pc = 0x6c021c; continue;
      case 0x6c021c:
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6c021c: mov eax, dword ptr [esi + 0x4792]
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6c0222: mov ecx, dword ptr [eax + 0x1c]
        R.edx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6c0225: mov edx, dword ptr [eax + 0x20]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6c0228: mov cx, word ptr [ecx + 0x80]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6c022f: mov ax, word ptr [edx + 0x80]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 6c0236: cmp cx, ax
        if (R.cLE) { pc = 0x6c02c3; continue; } // 6c0239: jle 0x6c02c3
        pc = 0x6c023f; continue;
      case 0x6c023f:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xf5be) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c023f: mov dl, byte ptr [esi + 0xf5be]
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6c0245: mov eax, dword ptr [esp + 0x20]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6c0249: inc dl
        R.push((R.eax >>> 0)); // 6c024b: push eax
        R.push(0x0); // 6c024c: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 6c024e: mov ecx, esi
        R.m.w8(((R.esi + 0xf5be) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6c0250: mov byte ptr [esi + 0xf5be], dl
        R.call(0x6c2050, { n: 2, thisEcx: true, calleeClean: true }); // 6c0256: call 0x6c2050
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c025b: mov byte ptr [esp + 0x2c], al
        R.edi = (((R.esi + 0x6a7d) | 0)) | 0; // 6c025f: lea edi, [esi + 0x6a7d]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c0265: movsx eax, al
        R.ebx = (0x14) | 0; // 6c0268: mov ebx, 0x14
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6c026d: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c0274: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6c0276: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c0279: sub ecx, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + R.ecx * 2 + 0x47a2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c027b: mov dl, byte ptr [esi + ecx*2 + 0x47a2]
        R.eax = (((R.esi + R.ecx * 2) | 0)) | 0; // 6c0282: lea eax, [esi + ecx*2]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6c0285: inc dl
        R.m.w8(((R.eax + 0x47a2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6c0287: mov byte ptr [eax + 0x47a2], dl
        R.m.w16(((R.eax + 0x47cb) | 0) >>> 0, R.add(R.m.u16(((R.eax + 0x47cb) | 0) >>> 0), 0x1db, 16)); // 6c028d: add word ptr [eax + 0x47cb], 0x1db
        pc = 0x6c0296; continue;
      case 0x6c0296:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0xa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c0296: mov al, byte ptr [edi + 0xa]
        R.ecx = (((R.edi + -0xf) | 0)) | 0; // 6c0299: lea ecx, [edi - 0xf]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c029c: test al, al
        if (R.cL) { pc = 0x6c02ad; continue; } // 6c029e: jl 0x6c02ad
        pc = 0x6c02a0; continue;
      case 0x6c02a0:
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c02a0: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c02a5: cmp ax, 1
        if (!R.zf) { pc = 0x6c02ad; continue; } // 6c02a9: jne 0x6c02ad
        pc = 0x6c02ab; continue;
      case 0x6c02ab:
        R.m.w8(((R.edi) | 0) >>> 0, R.incdec(R.m.u8(((R.edi) | 0) >>> 0), 1, 8)); // 6c02ab: inc byte ptr [edi]
        pc = 0x6c02ad; continue;
      case 0x6c02ad:
        R.edi = (R.add((R.edi >>> 0), 0x1be, 32)) | 0; // 6c02ad: add edi, 0x1be
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 6c02b3: dec ebx
        if (!R.zf) { pc = 0x6c0296; continue; } // 6c02b4: jne 0x6c0296
        pc = 0x6c02b6; continue;
      case 0x6c02b6:
        R.push(0x0); // 6c02b6: push 0
        R.push(0xffffffff); // 6c02b8: push -1
        R.push(0xffffffff); // 6c02ba: push -1
        R.push(0x0); // 6c02bc: push 0
        pc = 0x6c0356; continue; // 6c02be: jmp 0x6c0356
      case 0x6c02c3:
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c02c3: movsx ecx, cx
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c02c6: movsx edx, ax
        R.ecx = (R.add((R.ecx >>> 0), 0xfa, 32)) | 0; // 6c02c9: add ecx, 0xfa
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 6c02cf: cmp ecx, edx
        if (!R.cL) { pc = 0x6c036c; continue; } // 6c02d1: jge 0x6c036c
        pc = 0x6c02d7; continue;
      case 0x6c02d7:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xf5f4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c02d7: mov dl, byte ptr [esi + 0xf5f4]
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6c02dd: mov eax, dword ptr [esp + 0x20]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6c02e1: inc dl
        R.push((R.eax >>> 0)); // 6c02e3: push eax
        R.push(0x1); // 6c02e4: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 6c02e6: mov ecx, esi
        R.m.w8(((R.esi + 0xf5f4) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6c02e8: mov byte ptr [esi + 0xf5f4], dl
        R.call(0x6c2050, { n: 2, thisEcx: true, calleeClean: true }); // 6c02ee: call 0x6c2050
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c02f3: mov byte ptr [esp + 0x2c], al
        R.edi = (((R.esi + 0x47a5) | 0)) | 0; // 6c02f7: lea edi, [esi + 0x47a5]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c02fd: movsx eax, al
        R.ebx = (0x14) | 0; // 6c0300: mov ebx, 0x14
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6c0305: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c030c: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6c030e: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c0311: sub ecx, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + R.ecx * 2 + 0x6a7a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c0313: mov dl, byte ptr [esi + ecx*2 + 0x6a7a]
        R.eax = (((R.esi + R.ecx * 2) | 0)) | 0; // 6c031a: lea eax, [esi + ecx*2]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6c031d: inc dl
        R.m.w8(((R.eax + 0x6a7a) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6c031f: mov byte ptr [eax + 0x6a7a], dl
        R.m.w16(((R.eax + 0x6aa3) | 0) >>> 0, R.add(R.m.u16(((R.eax + 0x6aa3) | 0) >>> 0), 0x1db, 16)); // 6c0325: add word ptr [eax + 0x6aa3], 0x1db
        pc = 0x6c032e; continue;
      case 0x6c032e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0xa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c032e: mov al, byte ptr [edi + 0xa]
        R.ecx = (((R.edi + -0xf) | 0)) | 0; // 6c0331: lea ecx, [edi - 0xf]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c0334: test al, al
        if (R.cL) { pc = 0x6c0345; continue; } // 6c0336: jl 0x6c0345
        pc = 0x6c0338; continue;
      case 0x6c0338:
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c0338: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c033d: cmp ax, 1
        if (!R.zf) { pc = 0x6c0345; continue; } // 6c0341: jne 0x6c0345
        pc = 0x6c0343; continue;
      case 0x6c0343:
        R.m.w8(((R.edi) | 0) >>> 0, R.incdec(R.m.u8(((R.edi) | 0) >>> 0), 1, 8)); // 6c0343: inc byte ptr [edi]
        pc = 0x6c0345; continue;
      case 0x6c0345:
        R.edi = (R.add((R.edi >>> 0), 0x1be, 32)) | 0; // 6c0345: add edi, 0x1be
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 6c034b: dec ebx
        if (!R.zf) { pc = 0x6c032e; continue; } // 6c034c: jne 0x6c032e
        pc = 0x6c034e; continue;
      case 0x6c034e:
        R.push(0x0); // 6c034e: push 0
        R.push(0xffffffff); // 6c0350: push -1
        R.push(0xffffffff); // 6c0352: push -1
        R.push(0x1); // 6c0354: push 1
        pc = 0x6c0356; continue;
      case 0x6c0356:
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 6c0356: mov edx, dword ptr [esp + 0x3c]
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6c035a: mov ecx, dword ptr [esi + 0x8f7a]
        R.push((R.edx >>> 0)); // 6c0360: push edx
        R.push((R.esi >>> 0)); // 6c0361: push esi
        R.push(0x1fcc); // 6c0362: push 0x1fcc
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6c0367: call 0x6d6f70
        pc = 0x6c036c; continue;
      case 0x6c036c:
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6c036c: mov eax, dword ptr [esi + 0x4792]
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), 0xfffffffe, 32); // 6c0372: cmp dword ptr [eax], -2
        if (R.zf) { pc = 0x6c04c3; continue; } // 6c0375: je 0x6c04c3
        pc = 0x6c037b; continue;
      case 0x6c037b:
        R.ebx = (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c037b: movsx ebx, byte ptr [esp + 0x18]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, 0x2); // 6c0380: mov dword ptr [esp + 0x3c], 2
        pc = 0x6c0388; continue;
      case 0x6c0388:
        R.eax = (((R.ebx * 8) | 0)) | 0; // 6c0388: lea eax, [ebx*8]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, 0x14); // 6c038f: mov dword ptr [esp + 0x44], 0x14
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 6c0397: sub eax, ebx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6c0399: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 6c039c: sub eax, ebx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6c039e: lea ecx, [eax + eax*4]
        R.edi = (((R.esi + R.ecx * 8 + 0x4803) | 0)) | 0; // 6c03a1: lea edi, [esi + ecx*8 + 0x4803]
        pc = 0x6c03a8; continue;
      case 0x6c03a8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + -0x54) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c03a8: mov al, byte ptr [edi - 0x54]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c03ab: test al, al
        if (R.cL) { pc = 0x6c049f; continue; } // 6c03ad: jl 0x6c049f
        pc = 0x6c03b3; continue;
      case 0x6c03b3:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6c03b3: mov eax, dword ptr [edi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c03b5: test eax, eax
        if (R.zf) { pc = 0x6c049f; continue; } // 6c03b7: je 0x6c049f
        pc = 0x6c03bd; continue;
      case 0x6c03bd:
        R.fpush(R.f32(((R.edi + -0x20) | 0))); // 6c03bd: fld dword ptr [edi - 0x20]
        R.fcom(R.st[0], 6750.0); R.fpop(); // 6c03c0: fcomp dword ptr [0x96d30c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x2d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c03c6: mov cl, byte ptr [eax + 0x2d]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shl(((R.ecx >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 6c03c9: shl cl, 1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 6c03cb: add cl, 5
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c03ce: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c03d0: test ah, 1
        if (R.zf) { pc = 0x6c03da; continue; } // 6c03d3: je 0x6c03da
        pc = 0x6c03d5; continue;
      case 0x6c03d5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), 0xf, 8)) & 0xff) << 0)) | 0; // 6c03d5: add cl, 0xf
        pc = 0x6c03ed; continue; // 6c03d8: jmp 0x6c03ed
      case 0x6c03da:
        R.fpush(R.f32(((R.edi + -0x20) | 0))); // 6c03da: fld dword ptr [edi - 0x20]
        R.fcom(R.st[0], 8000.0); R.fpop(); // 6c03dd: fcomp dword ptr [0x96d308]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c03e3: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c03e5: test ah, 1
        if (R.zf) { pc = 0x6c03ed; continue; } // 6c03e8: je 0x6c03ed
        pc = 0x6c03ea; continue;
      case 0x6c03ea:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 6c03ea: add cl, 5
        pc = 0x6c03ed; continue;
      case 0x6c03ed:
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c03ed: movsx edx, cl
        R.push((R.edx >>> 0)); // 6c03f0: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c03f1: call 0x90cfc0
        R.push(0x190); // 6c03f6: push 0x190
        R.ebp = ((R.eax >>> 0)) | 0; // 6c03fb: mov ebp, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c03fd: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6c0402: add esp, 8
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 6c0405: cmp ebp, eax
        if (R.cL) { pc = 0x6c049f; continue; } // 6c0407: jl 0x6c049f
        pc = 0x6c040d; continue;
      case 0x6c040d:
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6c040d: mov eax, dword ptr [esi + 0x4792]
        R.eax = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 6c0413: mov eax, dword ptr [eax + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c0416: test eax, eax
        if (R.zf) { pc = 0x6c0432; continue; } // 6c0418: je 0x6c0432
        pc = 0x6c041a; continue;
      case 0x6c041a:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 6c041a: mov ecx, dword ptr [0xae2c74]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6c0420: test ecx, ecx
        if (R.zf) { pc = 0x6c042e; continue; } // 6c0422: je 0x6c042e
        pc = 0x6c0424; continue;
      case 0x6c0424:
        R.push((R.eax >>> 0)); // 6c0424: push eax
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 6c0425: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c042a: test eax, eax
        if (!R.zf) { pc = 0x6c0432; continue; } // 6c042c: jne 0x6c0432
        pc = 0x6c042e; continue;
      case 0x6c042e:
        R.push(0x66); // 6c042e: push 0x66
        pc = 0x6c0434; continue; // 6c0430: jmp 0x6c0434
      case 0x6c0432:
        R.push(0x5b); // 6c0432: push 0x5b
        pc = 0x6c0434; continue;
      case 0x6c0434:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c0434: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c0439: add esp, 4
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c043c: mov byte ptr [esp + 0x2c], al
        R.push(0xa); // 6c0440: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c0442: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c0447: add esp, 4
        R.sub((R.eax >>> 0), 0x9, 32); // 6c044a: cmp eax, 9
        if (!R.cBE) { pc = 0x6c049f; continue; } // 6c044d: ja 0x6c049f
        pc = 0x6c044f; continue;
      case 0x6c044f:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6c044f: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_6c069c_1u, 0x6c069c, 1, ((R.eax + 0x6c069c) | 0))) & 0xff) << 0)) | 0; // 6c0451: mov cl, byte ptr [eax + 0x6c069c]
        pc = [0x6c045e, 0x6c046d, 0x6c047c, 0x6c048b][R.ecx >>> 0]; continue; // 6c0457: jmp dword ptr [ecx*4 + 0x6c068c]
      case 0x6c045e:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6c045e: mov eax, dword ptr [esp + 0x2c]
        R.edx = (((R.edi + -0x6d) | 0)) | 0; // 6c0462: lea edx, [edi - 0x6d]
        R.push(0x0); // 6c0465: push 0
        R.push((R.edx >>> 0)); // 6c0467: push edx
        R.push((R.eax >>> 0)); // 6c0468: push eax
        R.push(0x1); // 6c0469: push 1
        pc = 0x6c0498; continue; // 6c046b: jmp 0x6c0498
      case 0x6c046d:
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6c046d: mov edx, dword ptr [esp + 0x2c]
        R.ecx = (((R.edi + -0x6d) | 0)) | 0; // 6c0471: lea ecx, [edi - 0x6d]
        R.push(0x0); // 6c0474: push 0
        R.push((R.ecx >>> 0)); // 6c0476: push ecx
        R.push((R.edx >>> 0)); // 6c0477: push edx
        R.push(0x3); // 6c0478: push 3
        pc = 0x6c0498; continue; // 6c047a: jmp 0x6c0498
      case 0x6c047c:
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6c047c: mov ecx, dword ptr [esp + 0x2c]
        R.eax = (((R.edi + -0x6d) | 0)) | 0; // 6c0480: lea eax, [edi - 0x6d]
        R.push(0x0); // 6c0483: push 0
        R.push((R.eax >>> 0)); // 6c0485: push eax
        R.push((R.ecx >>> 0)); // 6c0486: push ecx
        R.push(0x4); // 6c0487: push 4
        pc = 0x6c0498; continue; // 6c0489: jmp 0x6c0498
      case 0x6c048b:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6c048b: mov eax, dword ptr [esp + 0x2c]
        R.edx = (((R.edi + -0x6d) | 0)) | 0; // 6c048f: lea edx, [edi - 0x6d]
        R.push(0x0); // 6c0492: push 0
        R.push((R.edx >>> 0)); // 6c0494: push edx
        R.push((R.eax >>> 0)); // 6c0495: push eax
        R.push(0x5); // 6c0496: push 5
        pc = 0x6c0498; continue;
      case 0x6c0498:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c0498: mov ecx, esi
        R.call(0x6d0980, { n: 4, thisEcx: true, calleeClean: true }); // 6c049a: call 0x6d0980
        pc = 0x6c049f; continue;
      case 0x6c049f:
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 6c049f: mov eax, dword ptr [esp + 0x44]
        R.edi = (R.add((R.edi >>> 0), 0x1be, 32)) | 0; // 6c04a3: add edi, 0x1be
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6c04a9: dec eax
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 6c04aa: mov dword ptr [esp + 0x44], eax
        if (!R.zf) { pc = 0x6c03a8; continue; } // 6c04ae: jne 0x6c03a8
        pc = 0x6c04b4; continue;
      case 0x6c04b4:
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 6c04b4: mov eax, dword ptr [esp + 0x3c]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6c04b8: dec eax
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 6c04b9: mov dword ptr [esp + 0x3c], eax
        if (!R.zf) { pc = 0x6c0388; continue; } // 6c04bd: jne 0x6c0388
        pc = 0x6c04c3; continue;
      case 0x6c04c3:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x0); // 6c04c3: mov byte ptr [esp + 0x14], 0
        pc = 0x6c04c8; continue;
      case 0x6c04c8:
        R.ecx = (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c04c8: movsx ecx, byte ptr [esp + 0x14]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c04cd: xor bl, bl
        R.eax = (((R.ecx * 8) | 0)) | 0; // 6c04cf: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c04d6: sub eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6c04d8: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c04db: sub eax, ecx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6c04dd: lea ecx, [eax + eax*4]
        R.edi = (((R.esi + R.ecx * 8 + 0x47cb) | 0)) | 0; // 6c04e0: lea edi, [esi + ecx*8 + 0x47cb]
        pc = 0x6c04e7; continue;
      case 0x6c04e7:
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6c04e7: mov eax, dword ptr [esi + 0x4792]
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), 0xfffffffe, 32); // 6c04ed: cmp dword ptr [eax], -2
        if (!R.zf) { pc = 0x6c0585; continue; } // 6c04f0: jne 0x6c0585
        pc = 0x6c04f6; continue;
      case 0x6c04f6:
        R.sub(((R.ebx >>> 0) & 0xff), 0xb, 8); // 6c04f6: cmp bl, 0xb
        if (!R.cL) { pc = 0x6c0585; continue; } // 6c04f9: jge 0x6c0585
        pc = 0x6c04ff; continue;
      case 0x6c04ff:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c04ff: mov cl, byte ptr [esp + 0x14]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6c0503: test cl, cl
        if (R.zf) { pc = 0x6c050c; continue; } // 6c0505: je 0x6c050c
        pc = 0x6c0507; continue;
      case 0x6c0507:
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6c0507: mov eax, dword ptr [eax + 0x20]
        pc = 0x6c050f; continue; // 6c050a: jmp 0x6c050f
      case 0x6c050c:
        R.eax = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6c050c: mov eax, dword ptr [eax + 0x1c]
        pc = 0x6c050f; continue;
      case 0x6c050f:
        R.edx = (((R.m.u16(((R.edi + 0x6) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c050f: movsx edx, word ptr [edi + 6]
        R.eax = (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c0513: movsx eax, word ptr [eax + 0x80]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.edx >>> 0)); // 6c051a: mov dword ptr [esp + 0x44], edx
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 6c051e: fild dword ptr [esp + 0x44]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 6c0522: mov dword ptr [esp + 0x44], eax
        R.ecx = (((R.m.u16(((R.edi) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c0526: movsx ecx, word ptr [edi]
        R.st[0] = R.st[0] - 40.0; // 6c0529: fsub qword ptr [0x968e30]
        R.st[0] = R.st[0] * 50.0; // 6c052f: fmul qword ptr [0x968ff8]
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 6c0535: fild dword ptr [esp + 0x44]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.ecx >>> 0)); // 6c0539: mov dword ptr [esp + 0x44], ecx
        R.st[0] = R.st[0] * 1.6; // 6c053d: fmul qword ptr [0x969018]
        R.st[0] = R.st[0] - 6000.0; // 6c0543: fsub qword ptr [0x96d300]
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 6c0549: fsubp st(1)
        R.st[0] = R.st[0] * 2e-05; // 6c054b: fmul qword ptr [0x96d2f8]
        R.st[0] = R.st[0] + 1.0; // 6c0551: fadd qword ptr [0x967890]
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 6c0557: fild dword ptr [esp + 0x44]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6c055b: fmulp st(1)
        R.ftol(); // 6c055d: call 0x945640
        R.sub(((R.eax >>> 0) & 0xffff), 0xdac, 16); // 6c0562: cmp ax, 0xdac
        R.m.w16(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6c0566: mov word ptr [edi], ax
        if (!R.cL) { pc = 0x6c0572; continue; } // 6c0569: jge 0x6c0572
        pc = 0x6c056b; continue;
      case 0x6c056b:
        R.eax = (0xdac) | 0; // 6c056b: mov eax, 0xdac
        pc = 0x6c0582; continue; // 6c0570: jmp 0x6c0582
      case 0x6c0572:
        R.sub(((R.eax >>> 0) & 0xffff), 0x2ee0, 16); // 6c0572: cmp ax, 0x2ee0
        if (R.cLE) { pc = 0x6c057f; continue; } // 6c0576: jle 0x6c057f
        pc = 0x6c0578; continue;
      case 0x6c0578:
        R.eax = (0x2ee0) | 0; // 6c0578: mov eax, 0x2ee0
        pc = 0x6c0582; continue; // 6c057d: jmp 0x6c0582
      case 0x6c057f:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c057f: movsx eax, ax
        pc = 0x6c0582; continue;
      case 0x6c0582:
        R.m.w16(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6c0582: mov word ptr [edi], ax
        pc = 0x6c0585; continue;
      case 0x6c0585:
        R.edx = (((R.m.u16(((R.edi) | 0) >>> 0)) << 16 >> 16)) | 0; // 6c0585: movsx edx, word ptr [edi]
        R.edx = (R.add((R.edx >>> 0), 0x1770, 32)) | 0; // 6c0588: add edx, 0x1770
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.edx >>> 0)); // 6c058e: mov dword ptr [esp + 0x44], edx
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 6c0592: fild dword ptr [esp + 0x44]
        R.st[0] = R.st[0] * 0.0004; // 6c0596: fmul qword ptr [0x96a608]
        R.st[0] = R.st[0] + 1.83; // 6c059c: fadd qword ptr [0x96d2f0]
        R.ftol(); // 6c05a2: call 0x945640
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6c05a7: cmp al, 0xa
        R.m.w8(((R.edi + -0x1a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c05a9: mov byte ptr [edi - 0x1a], al
        if (R.cLE) { pc = 0x6c05b2; continue; } // 6c05ac: jle 0x6c05b2
        pc = 0x6c05ae; continue;
      case 0x6c05ae:
        R.m.w8(((R.edi + -0x1a) | 0) >>> 0, 0xa); // 6c05ae: mov byte ptr [edi - 0x1a], 0xa
        pc = 0x6c05b2; continue;
      case 0x6c05b2:
        R.sub(R.m.u8(((R.edi + -0x1a) | 0) >>> 0), 0x1, 8); // 6c05b2: cmp byte ptr [edi - 0x1a], 1
        if (!R.cL) { pc = 0x6c05bc; continue; } // 6c05b6: jge 0x6c05bc
        pc = 0x6c05b8; continue;
      case 0x6c05b8:
        R.m.w8(((R.edi + -0x1a) | 0) >>> 0, 0x1); // 6c05b8: mov byte ptr [edi - 0x1a], 1
        pc = 0x6c05bc; continue;
      case 0x6c05bc:
        R.eax = (R.m.u32(((R.edi + 0x18) | 0) >>> 0)) | 0; // 6c05bc: mov eax, dword ptr [edi + 0x18]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6c05bf: inc bl
        R.m.w32(((R.edi + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 6c05c1: mov dword ptr [edi + 0x1c], eax
        R.edi = (R.add((R.edi >>> 0), 0x1be, 32)) | 0; // 6c05c4: add edi, 0x1be
        R.sub(((R.ebx >>> 0) & 0xff), 0x14, 8); // 6c05ca: cmp bl, 0x14
        if (R.cL) { pc = 0x6c04e7; continue; } // 6c05cd: jl 0x6c04e7
        pc = 0x6c05d3; continue;
      case 0x6c05d3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c05d3: mov al, byte ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6c05d7: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6c05d9: cmp al, 2
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c05db: mov byte ptr [esp + 0x14], al
        if (R.cL) { pc = 0x6c04c8; continue; } // 6c05df: jl 0x6c04c8
        pc = 0x6c05e5; continue;
      case 0x6c05e5:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0xf5e2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6c05e5: mov ax, word ptr [esi + 0xf5e2]
        R.sub(((R.eax >>> 0) & 0xffff), 0xa, 16); // 6c05ec: cmp ax, 0xa
        if (!R.cL) { pc = 0x6c0611; continue; } // 6c05f0: jge 0x6c0611
        pc = 0x6c05f2; continue;
      case 0x6c05f2:
        R.push(0x6); // 6c05f2: push 6
        R.m.w16(((R.esi + 0xf5e2) | 0) >>> 0, 0x14); // 6c05f4: mov word ptr [esi + 0xf5e2], 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c05fd: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c0602: add esp, 4
        R.eax = (R.add((R.eax >>> 0), 0xc, 32)) | 0; // 6c0605: add eax, 0xc
        R.m.w16(((R.esi + 0xf5e4) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6c0608: mov word ptr [esi + 0xf5e4], ax
        pc = 0x6c0630; continue; // 6c060f: jmp 0x6c0630
      case 0x6c0611:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + 0xf5e4) | 0) >>> 0), 16); // 6c0611: cmp ax, word ptr [esi + 0xf5e4]
        if (!R.zf) { pc = 0x6c0630; continue; } // 6c0618: jne 0x6c0630
        pc = 0x6c061a; continue;
      case 0x6c061a:
        R.push(0x3); // 6c061a: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c061c: call 0x90cfc0
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 6c0621: or ecx, 0xffffffff
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c0624: add esp, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c0627: sub ecx, eax
        R.m.w16(((R.esi + 0xf5e4) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0xf5e4) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16)); // 6c0629: add word ptr [esi + 0xf5e4], cx
        pc = 0x6c0630; continue;
      case 0x6c0630:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0xf618) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6c0630: mov ax, word ptr [esi + 0xf618]
        R.sub(((R.eax >>> 0) & 0xffff), 0xa, 16); // 6c0637: cmp ax, 0xa
        if (!R.cL) { pc = 0x6c0662; continue; } // 6c063b: jge 0x6c0662
        pc = 0x6c063d; continue;
      case 0x6c063d:
        R.push(0x6); // 6c063d: push 6
        R.m.w16(((R.esi + 0xf618) | 0) >>> 0, 0x14); // 6c063f: mov word ptr [esi + 0xf618], 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c0648: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c064d: add esp, 4
        R.eax = (R.add((R.eax >>> 0), 0xc, 32)) | 0; // 6c0650: add eax, 0xc
        R.m.w16(((R.esi + 0xf61a) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6c0653: mov word ptr [esi + 0xf61a], ax
        R.edi = (R.pop()) | 0; // 6c065a: pop edi
        R.esi = (R.pop()) | 0; // 6c065b: pop esi
        R.ebp = (R.pop()) | 0; // 6c065c: pop ebp
        R.ebx = (R.pop()) | 0; // 6c065d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x38, 32)) | 0; // 6c065e: add esp, 0x38
        return R.ret(0); // 6c0661: ret 
      case 0x6c0662:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + 0xf61a) | 0) >>> 0), 16); // 6c0662: cmp ax, word ptr [esi + 0xf61a]
        if (!R.zf) { pc = 0x6c0681; continue; } // 6c0669: jne 0x6c0681
        pc = 0x6c066b; continue;
      case 0x6c066b:
        R.push(0x3); // 6c066b: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c066d: call 0x90cfc0
        R.edx = (R.logic((R.edx >>> 0) | 0xffffffff, 32)) | 0; // 6c0672: or edx, 0xffffffff
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c0675: add esp, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c0678: sub edx, eax
        R.m.w16(((R.esi + 0xf61a) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0xf61a) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 6c067a: add word ptr [esi + 0xf61a], dx
        pc = 0x6c0681; continue;
      case 0x6c0681:
        R.edi = (R.pop()) | 0; // 6c0681: pop edi
        R.esi = (R.pop()) | 0; // 6c0682: pop esi
        R.ebp = (R.pop()) | 0; // 6c0683: pop ebp
        R.ebx = (R.pop()) | 0; // 6c0684: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x38, 32)) | 0; // 6c0685: add esp, 0x38
        return R.ret(0); // 6c0688: ret 
      default: throw new Error(`f_6beeb0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
