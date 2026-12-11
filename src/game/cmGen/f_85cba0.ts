// 0x85cba0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a4850=1tc, 5c6710=1tc, 7e6f20=1c, 85d8a0=5cf
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_85cba0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x85cba0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x85cba0:
        R.push((R.ebp >>> 0)); // 85cba0: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 85cba1: mov ebp, esp
        R.esp = (R.logic((R.esp >>> 0) & 0xfffffff8, 32)) | 0; // 85cba3: and esp, 0xfffffff8
        R.esp = (R.sub((R.esp >>> 0), 0x34, 32)) | 0; // 85cba6: sub esp, 0x34
        R.push((R.ebx >>> 0)); // 85cba9: push ebx
        R.push((R.esi >>> 0)); // 85cbaa: push esi
        R.esi = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 85cbab: mov esi, dword ptr [ebp + 8]
        R.push((R.edi >>> 0)); // 85cbae: push edi
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 85cbaf: test esi, esi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 85cbb1: mov dword ptr [esp + 0x18], ecx
        if (!R.zf) { pc = 0x85cbc5; continue; } // 85cbb5: jne 0x85cbc5
        pc = 0x85cbb7; continue;
      case 0x85cbb7:
        R.eax = (R.m.u32(((0xa835ac) | 0) >>> 0)) | 0; // 85cbb7: mov eax, dword ptr [0xa835ac]
        R.edi = (R.pop()) | 0; // 85cbbc: pop edi
        R.esi = (R.pop()) | 0; // 85cbbd: pop esi
        R.ebx = (R.pop()) | 0; // 85cbbe: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 85cbbf: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 85cbc1: pop ebp
        return R.ret(2); // 85cbc2: ret 8
      case 0x85cbc5:
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 85cbc5: mov eax, dword ptr [esi + 0x1c]
        R.ecx = (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 85cbc8: movsx ecx, word ptr [eax + 0x80]
        R.eax = (0x10624dd3) | 0; // 85cbcf: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 85cbd4: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 85cbd6: sar edx, 5
        R.ecx = ((R.edx >>> 0)) | 0; // 85cbd9: mov ecx, edx
        R.ebx = ((R.edx >>> 0)) | 0; // 85cbdb: mov ebx, edx
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 85cbdd: mov edx, dword ptr [esi + 0x20]
        R.eax = (0x10624dd3) | 0; // 85cbe0: mov eax, 0x10624dd3
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 85cbe5: shr ecx, 0x1f
        R.ebx = (R.add((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 85cbe8: add ebx, ecx
        R.ecx = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 85cbea: movsx ecx, word ptr [edx + 0x80]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 85cbf1: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 85cbf3: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 85cbf6: mov eax, edx
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 85cbf8: mov byte ptr [esp + 0x12], bl
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 85cbfc: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 85cbff: add edx, eax
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 85cc01: cmp bl, 1
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 85cc04: mov byte ptr [esp + 0x13], dl
        if (!R.cL) { pc = 0x85cc0f; continue; } // 85cc08: jge 0x85cc0f
        pc = 0x85cc0a; continue;
      case 0x85cc0a:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x1); // 85cc0a: mov byte ptr [esp + 0x12], 1
        pc = 0x85cc0f; continue;
      case 0x85cc0f:
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 85cc0f: cmp dl, 1
        if (!R.cL) { pc = 0x85cc19; continue; } // 85cc12: jge 0x85cc19
        pc = 0x85cc14; continue;
      case 0x85cc14:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1); // 85cc14: mov byte ptr [esp + 0x13], 1
        pc = 0x85cc19; continue;
      case 0x85cc19:
        R.ebx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 85cc19: mov ebx, dword ptr [ebp + 8]
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0x0); // 85cc1c: mov byte ptr [esp + 0x11], 0
        pc = 0x85cc21; continue;
      case 0x85cc21:
        R.ecx = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 85cc21: mov ecx, dword ptr [ebx + 0x14]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 85cc24: test ecx, ecx
        if (R.zf) { pc = 0x85cc4e; continue; } // 85cc26: je 0x85cc4e
        pc = 0x85cc28; continue;
      case 0x85cc28:
        R.edx = (((R.m.u16(((R.ecx + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 85cc28: movsx edx, word ptr [ecx + 0x69]
        R.edi = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 85cc2c: movsx edi, byte ptr [esp + 0x11]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 85cc31: mov dword ptr [esp + 0x28], edx
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 85cc35: fild dword ptr [esp + 0x28]
        R.esi = (((R.esp + R.edi * 8 + 0x30) | 0)) | 0; // 85cc39: lea esi, [esp + edi*8 + 0x30]
        R.m.wf64(((R.esi) | 0) >>> 0, R.st[0]); // 85cc3d: fst qword ptr [esi]
        R.fcom(R.st[0], 1.0); R.fpop(); // 85cc3f: fcomp qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85cc45: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 85cc47: test ah, 1
        if (R.zf) { pc = 0x85cc64; continue; } // 85cc4a: je 0x85cc64
        pc = 0x85cc4c; continue;
      case 0x85cc4c:
        pc = 0x85cc57; continue; // 85cc4c: jmp 0x85cc57
      case 0x85cc4e:
        R.edi = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 85cc4e: movsx edi, byte ptr [esp + 0x11]
        R.esi = (((R.esp + R.edi * 8 + 0x30) | 0)) | 0; // 85cc53: lea esi, [esp + edi*8 + 0x30]
        pc = 0x85cc57; continue;
      case 0x85cc57:
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 85cc57: mov dword ptr [esi], 0
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, 0x3ff00000); // 85cc5d: mov dword ptr [esi + 4], 0x3ff00000
        pc = 0x85cc64; continue;
      case 0x85cc64:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85cc64: mov al, byte ptr [ebx + 0x3a]
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 85cc67: cmp al, 8
        if (R.zf) { pc = 0x85cc73; continue; } // 85cc69: je 0x85cc73
        pc = 0x85cc6b; continue;
      case 0x85cc6b:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 85cc6b: cmp al, 0xa
        if (R.zf) { pc = 0x85cc73; continue; } // 85cc6d: je 0x85cc73
        pc = 0x85cc6f; continue;
      case 0x85cc6f:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 85cc6f: cmp al, 6
        if (!R.zf) { pc = 0x85cc7d; continue; } // 85cc71: jne 0x85cc7d
        pc = 0x85cc73; continue;
      case 0x85cc73:
        R.fpush(R.f64(((R.esi) | 0))); // 85cc73: fld qword ptr [esi]
        R.st[0] = R.st[0] + 2.0; // 85cc75: fadd qword ptr [0x968950]
        R.m.wf64(((R.esi) | 0) >>> 0, R.st[0]); R.fpop(); // 85cc7b: fstp qword ptr [esi]
        pc = 0x85cc7d; continue;
      case 0x85cc7d:
        R.push((R.ecx >>> 0)); // 85cc7d: push ecx
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 85cc7e: mov ecx, dword ptr [0xae2c74]
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 85cc84: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85cc89: test eax, eax
        if (!R.zf) { pc = 0x85cd0b; continue; } // 85cc8b: jne 0x85cd0b
        pc = 0x85cc8d; continue;
      case 0x85cc8d:
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 85cc8d: mov ecx, dword ptr [0xadadfc]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 85cc93: test ecx, ecx
        if (R.zf) { pc = 0x85cd0b; continue; } // 85cc95: je 0x85cd0b
        pc = 0x85cc97; continue;
      case 0x85cc97:
        R.eax = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 85cc97: mov eax, dword ptr [ebx + 0x14]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 85cc9a: mov edx, dword ptr [eax]
        R.sub(R.m.u32(((R.ecx + R.edx * 4) | 0) >>> 0), 0x0, 32); // 85cc9c: cmp dword ptr [ecx + edx*4], 0
        if (R.zf) { pc = 0x85cd0b; continue; } // 85cca0: je 0x85cd0b
        pc = 0x85cca2; continue;
      case 0x85cca2:
        R.ecx = (R.m.u32(((0xb74434) | 0) >>> 0)) | 0; // 85cca2: mov ecx, dword ptr [0xb74434]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 85cca8: test ecx, ecx
        if (R.zf) { pc = 0x85cd0b; continue; } // 85ccaa: je 0x85cd0b
        pc = 0x85ccac; continue;
      case 0x85ccac:
        R.push((R.eax >>> 0)); // 85ccac: push eax
        R.call(0x7e6f20, { n: 1, thisEcx: false, calleeClean: true }); // 85ccad: call 0x7e6f20
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85ccb2: test eax, eax
        if (!R.zf) { pc = 0x85cd0b; continue; } // 85ccb4: jne 0x85cd0b
        pc = 0x85ccb6; continue;
      case 0x85ccb6:
        R.eax = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 85ccb6: mov eax, dword ptr [ebx + 0x14]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 85ccb9: mov edx, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 85ccbf: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 85ccc1: mov eax, dword ptr [edx + ecx*4]
        R.sub(R.m.u8(((R.eax + 0x43) | 0) >>> 0), 0x2, 8); // 85ccc4: cmp byte ptr [eax + 0x43], 2
        if (R.zf) { pc = 0x85cd0b; continue; } // 85ccc8: je 0x85cd0b
        pc = 0x85ccca; continue;
      case 0x85ccca:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85ccca: mov al, byte ptr [eax + 0x3c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85cccd: mov cl, byte ptr [ebx + 0x34]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 85ccd0: sub cl, al
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 85ccd2: movsx edx, cl
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 85ccd5: mov dword ptr [esp + 0x28], edx
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 85ccd9: fild dword ptr [esp + 0x28]
        R.fcom(R.st[0], -6.0); // 85ccdd: fcom qword ptr [0x96fe28]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85cce3: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 85cce5: test ah, 1
        if (R.zf) { pc = 0x85ccf4; continue; } // 85cce8: je 0x85ccf4
        pc = 0x85ccea; continue;
      case 0x85ccea:
        R.fpop(); // 85ccea: fstp st(0)
        R.fpush(-6.0); // 85ccec: fld qword ptr [0x96fe28]
        pc = 0x85cd11; continue; // 85ccf2: jmp 0x85cd11
      case 0x85ccf4:
        R.fcom(R.st[0], 5.0); // 85ccf4: fcom qword ptr [0x9688a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85ccfa: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 85ccfc: test ah, 0x41
        if (!R.zf) { pc = 0x85cd11; continue; } // 85ccff: jne 0x85cd11
        pc = 0x85cd01; continue;
      case 0x85cd01:
        R.fpop(); // 85cd01: fstp st(0)
        R.fpush(5.0); // 85cd03: fld qword ptr [0x9688a0]
        pc = 0x85cd11; continue; // 85cd09: jmp 0x85cd11
      case 0x85cd0b:
        R.fpush(0.0); // 85cd0b: fld qword ptr [0x9689a0]
        pc = 0x85cd11; continue;
      case 0x85cd11:
        R.st[0] = R.st[0] + R.f64(((R.esi) | 0)); // 85cd11: fadd qword ptr [esi]
        R.m.wf64(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 85cd13: fstp qword ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 85cd17: mov eax, dword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 85cd1b: mov ecx, dword ptr [esp + 0x24]
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 85cd1f: mov dword ptr [esi], eax
        R.eax = ((R.edi >>> 0)) | 0; // 85cd21: mov eax, edi
        R.eax = (R.sub((R.eax >>> 0), 0x0, 32)) | 0; // 85cd23: sub eax, 0
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 85cd26: mov dword ptr [esi + 4], ecx
        if (R.zf) { pc = 0x85cdbb; continue; } // 85cd29: je 0x85cdbb
        pc = 0x85cd2f; continue;
      case 0x85cd2f:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 85cd2f: dec eax
        if (!R.zf) { pc = 0x85ce4e; continue; } // 85cd30: jne 0x85ce4e
        pc = 0x85cd36; continue;
      case 0x85cd36:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85cd36: mov cl, byte ptr [esp + 0x13]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 85cd3a: test cl, cl
        if (R.zf) { pc = 0x85cd69; continue; } // 85cd3c: je 0x85cd69
        pc = 0x85cd3e; continue;
      case 0x85cd3e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85cd3e: mov al, byte ptr [esp + 0x12]
        R.sub(((R.ecx >>> 0) & 0xff), 0xf, 8); // 85cd42: cmp cl, 0xf
        if (R.cL) { pc = 0x85cd4b; continue; } // 85cd45: jl 0x85cd4b
        pc = 0x85cd47; continue;
      case 0x85cd47:
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 85cd47: cmp cl, al
        if (!R.cL) { pc = 0x85cd6d; continue; } // 85cd49: jge 0x85cd6d
        pc = 0x85cd4b; continue;
      case 0x85cd4b:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 85cd4b: movsx edx, al
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 85cd4e: mov dword ptr [esp + 0x28], edx
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 85cd52: fild dword ptr [esp + 0x28]
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 85cd56: movsx edx, cl
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 85cd59: mov dword ptr [esp + 0x28], edx
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x28) | 0) >>> 0); // 85cd5d: fidiv dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x20) | 0)); // 85cd61: fmul qword ptr [esp + 0x20]
        R.m.wf64(((R.esi) | 0) >>> 0, R.st[0]); R.fpop(); // 85cd65: fstp qword ptr [esi]
        pc = 0x85cd6d; continue; // 85cd67: jmp 0x85cd6d
      case 0x85cd69:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85cd69: mov al, byte ptr [esp + 0x12]
        pc = 0x85cd6d; continue;
      case 0x85cd6d:
        R.sub(((R.eax >>> 0) & 0xff), 0x11, 8); // 85cd6d: cmp al, 0x11
        if (R.cLE) { pc = 0x85cd7b; continue; } // 85cd6f: jle 0x85cd7b
        pc = 0x85cd71; continue;
      case 0x85cd71:
        R.fpush(R.f64(((R.esi) | 0))); // 85cd71: fld qword ptr [esi]
        R.st[0] = R.st[0] * 1.1; // 85cd73: fmul qword ptr [0x9689c0]
        R.m.wf64(((R.esi) | 0) >>> 0, R.st[0]); R.fpop(); // 85cd79: fstp qword ptr [esi]
        pc = 0x85cd7b; continue;
      case 0x85cd7b:
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 85cd7b: cmp al, 0xc
        if (R.cLE) { pc = 0x85cd8e; continue; } // 85cd7d: jle 0x85cd8e
        pc = 0x85cd7f; continue;
      case 0x85cd7f:
        R.sub(((R.ecx >>> 0) & 0xff), 0xe, 8); // 85cd7f: cmp cl, 0xe
        if (!R.cL) { pc = 0x85cd8e; continue; } // 85cd82: jge 0x85cd8e
        pc = 0x85cd84; continue;
      case 0x85cd84:
        R.fpush(R.f64(((R.esi) | 0))); // 85cd84: fld qword ptr [esi]
        R.st[0] = R.st[0] * 1.25; // 85cd86: fmul qword ptr [0x968928]
        R.m.wf64(((R.esi) | 0) >>> 0, R.st[0]); R.fpop(); // 85cd8c: fstp qword ptr [esi]
        pc = 0x85cd8e; continue;
      case 0x85cd8e:
        R.eax = (R.m.u32(((R.ebx + 0x20) | 0) >>> 0)) | 0; // 85cd8e: mov eax, dword ptr [ebx + 0x20]
        R.eax = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 85cd91: mov eax, dword ptr [eax + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85cd94: test eax, eax
        if (R.zf) { pc = 0x85ce35; continue; } // 85cd96: je 0x85ce35
        pc = 0x85cd9c; continue;
      case 0x85cd9c:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 85cd9c: mov ax, word ptr [eax + 0x69]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 85cda0: test ax, ax
        if (R.zf) { pc = 0x85ce35; continue; } // 85cda3: je 0x85ce35
        pc = 0x85cda9; continue;
      case 0x85cda9:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 85cda9: movsx ecx, ax
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 85cdac: mov dword ptr [esp + 0x28], ecx
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 85cdb0: fild dword ptr [esp + 0x28]
        R.st[0] = R.f64(((R.esi) | 0)) / R.st[0]; // 85cdb4: fdivr qword ptr [esi]
        pc = 0x85ce4c; continue; // 85cdb6: jmp 0x85ce4c
      case 0x85cdbb:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85cdbb: mov cl, byte ptr [esp + 0x12]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 85cdbf: test cl, cl
        if (R.zf) { pc = 0x85cdee; continue; } // 85cdc1: je 0x85cdee
        pc = 0x85cdc3; continue;
      case 0x85cdc3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85cdc3: mov al, byte ptr [esp + 0x13]
        R.sub(((R.ecx >>> 0) & 0xff), 0xf, 8); // 85cdc7: cmp cl, 0xf
        if (R.cL) { pc = 0x85cdd0; continue; } // 85cdca: jl 0x85cdd0
        pc = 0x85cdcc; continue;
      case 0x85cdcc:
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 85cdcc: cmp cl, al
        if (!R.cL) { pc = 0x85cdf2; continue; } // 85cdce: jge 0x85cdf2
        pc = 0x85cdd0; continue;
      case 0x85cdd0:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 85cdd0: movsx edx, al
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 85cdd3: mov dword ptr [esp + 0x28], edx
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 85cdd7: fild dword ptr [esp + 0x28]
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 85cddb: movsx edx, cl
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 85cdde: mov dword ptr [esp + 0x28], edx
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x28) | 0) >>> 0); // 85cde2: fidiv dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x20) | 0)); // 85cde6: fmul qword ptr [esp + 0x20]
        R.m.wf64(((R.esi) | 0) >>> 0, R.st[0]); R.fpop(); // 85cdea: fstp qword ptr [esi]
        pc = 0x85cdf2; continue; // 85cdec: jmp 0x85cdf2
      case 0x85cdee:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85cdee: mov al, byte ptr [esp + 0x13]
        pc = 0x85cdf2; continue;
      case 0x85cdf2:
        R.sub(((R.eax >>> 0) & 0xff), 0x11, 8); // 85cdf2: cmp al, 0x11
        if (R.cLE) { pc = 0x85ce00; continue; } // 85cdf4: jle 0x85ce00
        pc = 0x85cdf6; continue;
      case 0x85cdf6:
        R.fpush(R.f64(((R.esi) | 0))); // 85cdf6: fld qword ptr [esi]
        R.st[0] = R.st[0] * 1.1; // 85cdf8: fmul qword ptr [0x9689c0]
        R.m.wf64(((R.esi) | 0) >>> 0, R.st[0]); R.fpop(); // 85cdfe: fstp qword ptr [esi]
        pc = 0x85ce00; continue;
      case 0x85ce00:
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 85ce00: cmp al, 0xc
        if (R.cLE) { pc = 0x85ce13; continue; } // 85ce02: jle 0x85ce13
        pc = 0x85ce04; continue;
      case 0x85ce04:
        R.sub(((R.ecx >>> 0) & 0xff), 0xe, 8); // 85ce04: cmp cl, 0xe
        if (!R.cL) { pc = 0x85ce13; continue; } // 85ce07: jge 0x85ce13
        pc = 0x85ce09; continue;
      case 0x85ce09:
        R.fpush(R.f64(((R.esi) | 0))); // 85ce09: fld qword ptr [esi]
        R.st[0] = R.st[0] * 1.25; // 85ce0b: fmul qword ptr [0x968928]
        R.m.wf64(((R.esi) | 0) >>> 0, R.st[0]); R.fpop(); // 85ce11: fstp qword ptr [esi]
        pc = 0x85ce13; continue;
      case 0x85ce13:
        R.eax = (R.m.u32(((R.ebx + 0x1c) | 0) >>> 0)) | 0; // 85ce13: mov eax, dword ptr [ebx + 0x1c]
        R.eax = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 85ce16: mov eax, dword ptr [eax + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85ce19: test eax, eax
        if (R.zf) { pc = 0x85ce35; continue; } // 85ce1b: je 0x85ce35
        pc = 0x85ce1d; continue;
      case 0x85ce1d:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 85ce1d: mov ax, word ptr [eax + 0x69]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 85ce21: test ax, ax
        if (R.zf) { pc = 0x85ce35; continue; } // 85ce24: je 0x85ce35
        pc = 0x85ce26; continue;
      case 0x85ce26:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 85ce26: movsx ecx, ax
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 85ce29: mov dword ptr [esp + 0x28], ecx
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 85ce2d: fild dword ptr [esp + 0x28]
        R.st[0] = R.f64(((R.esi) | 0)) / R.st[0]; // 85ce31: fdivr qword ptr [esi]
        pc = 0x85ce4c; continue; // 85ce33: jmp 0x85ce4c
      case 0x85ce35:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85ce35: mov al, byte ptr [ebx + 0x3a]
        R.fpush(R.f64(((R.esi) | 0))); // 85ce38: fld qword ptr [esi]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 85ce3a: cmp al, 0xa
        if (!R.zf) { pc = 0x85ce46; continue; } // 85ce3c: jne 0x85ce46
        pc = 0x85ce3e; continue;
      case 0x85ce3e:
        R.st[0] = R.st[0] * 0.2; // 85ce3e: fmul qword ptr [0x968918]
        pc = 0x85ce4c; continue; // 85ce44: jmp 0x85ce4c
      case 0x85ce46:
        R.st[0] = R.st[0] * 0.05; // 85ce46: fmul qword ptr [0x967888]
        pc = 0x85ce4c; continue;
      case 0x85ce4c:
        R.m.wf64(((R.esi) | 0) >>> 0, R.st[0]); R.fpop(); // 85ce4c: fstp qword ptr [esi]
        pc = 0x85ce4e; continue;
      case 0x85ce4e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85ce4e: mov cl, byte ptr [ebx + 0x3a]
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 85ce51: cmp cl, 8
        if (!R.zf) { pc = 0x85cff8; continue; } // 85ce54: jne 0x85cff8
        pc = 0x85ce5a; continue;
      case 0x85ce5a:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x30) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 85ce5a: mov ax, word ptr [ebx + 0x30]
        R.sub(((R.eax >>> 0) & 0xffff), 0x96, 16); // 85ce5e: cmp ax, 0x96
        if (!R.zf) { pc = 0x85ced7; continue; } // 85ce62: jne 0x85ced7
        pc = 0x85ce64; continue;
      case 0x85ce64:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85ce64: mov dl, byte ptr [esp + 0x11]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 85ce68: test dl, dl
        if (!R.zf) { pc = 0x85ce9f; continue; } // 85ce6a: jne 0x85ce9f
        pc = 0x85ce6c; continue;
      case 0x85ce6c:
        R.eax = (R.m.u32(((R.ebx + 0x1c) | 0) >>> 0)) | 0; // 85ce6c: mov eax, dword ptr [ebx + 0x1c]
        R.sub(R.m.u16(((R.eax + 0x80) | 0) >>> 0), 0x1676, 16); // 85ce6f: cmp word ptr [eax + 0x80], 0x1676
        if (R.cL) { pc = 0x85ceb2; continue; } // 85ce78: jl 0x85ceb2
        pc = 0x85ce7a; continue;
      case 0x85ce7a:
        R.fpush(R.f64(((R.esi) | 0))); // 85ce7a: fld qword ptr [esi]
        R.fcom(R.st[0], 2.75); R.fpop(); // 85ce7c: fcomp qword ptr [0x9690a8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85ce82: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 85ce84: test ah, 1
        if (R.zf) { pc = 0x85cffc; continue; } // 85ce87: je 0x85cffc
        pc = 0x85ce8d; continue;
      case 0x85ce8d:
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 85ce8d: mov dword ptr [esi], 0
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, 0x40060000); // 85ce93: mov dword ptr [esi + 4], 0x40060000
        pc = 0x85cffc; continue; // 85ce9a: jmp 0x85cffc
      case 0x85ce9f:
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 85ce9f: cmp dl, 1
        if (!R.zf) { pc = 0x85ce7a; continue; } // 85cea2: jne 0x85ce7a
        pc = 0x85cea4; continue;
      case 0x85cea4:
        R.eax = (R.m.u32(((R.ebx + 0x20) | 0) >>> 0)) | 0; // 85cea4: mov eax, dword ptr [ebx + 0x20]
        R.sub(R.m.u16(((R.eax + 0x80) | 0) >>> 0), 0x1676, 16); // 85cea7: cmp word ptr [eax + 0x80], 0x1676
        if (!R.cL) { pc = 0x85ce7a; continue; } // 85ceb0: jge 0x85ce7a
        pc = 0x85ceb2; continue;
      case 0x85ceb2:
        R.fpush(R.f64(((R.esi) | 0))); // 85ceb2: fld qword ptr [esi]
        R.fcom(R.st[0], 3.5); R.fpop(); // 85ceb4: fcomp qword ptr [0x968e38]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85ceba: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 85cebc: test ah, 1
        if (R.zf) { pc = 0x85cffc; continue; } // 85cebf: je 0x85cffc
        pc = 0x85cec5; continue;
      case 0x85cec5:
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 85cec5: mov dword ptr [esi], 0
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, 0x400c0000); // 85cecb: mov dword ptr [esi + 4], 0x400c0000
        pc = 0x85cffc; continue; // 85ced2: jmp 0x85cffc
      case 0x85ced7:
        R.sub(((R.eax >>> 0) & 0xffff), 0x82, 16); // 85ced7: cmp ax, 0x82
        if (!R.zf) { pc = 0x85cf63; continue; } // 85cedb: jne 0x85cf63
        pc = 0x85cee1; continue;
      case 0x85cee1:
        R.fpush(R.f64(((R.esi) | 0))); // 85cee1: fld qword ptr [esi]
        R.fcom(R.st[0], 2.5); R.fpop(); // 85cee3: fcomp qword ptr [0x968e18]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85cee9: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 85ceeb: test ah, 1
        if (R.zf) { pc = 0x85cf63; continue; } // 85ceee: je 0x85cf63
        pc = 0x85cef0; continue;
      case 0x85cef0:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85cef0: mov dl, byte ptr [esp + 0x11]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 85cef4: test dl, dl
        if (!R.zf) { pc = 0x85cf2b; continue; } // 85cef6: jne 0x85cf2b
        pc = 0x85cef8; continue;
      case 0x85cef8:
        R.eax = (R.m.u32(((R.ebx + 0x1c) | 0) >>> 0)) | 0; // 85cef8: mov eax, dword ptr [ebx + 0x1c]
        R.sub(R.m.u16(((R.eax + 0x80) | 0) >>> 0), 0x1676, 16); // 85cefb: cmp word ptr [eax + 0x80], 0x1676
        if (R.cL) { pc = 0x85cf3e; continue; } // 85cf04: jl 0x85cf3e
        pc = 0x85cf06; continue;
      case 0x85cf06:
        R.fpush(R.f64(((R.esi) | 0))); // 85cf06: fld qword ptr [esi]
        R.fcom(R.st[0], 2.25); R.fpop(); // 85cf08: fcomp qword ptr [0x968ec8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85cf0e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 85cf10: test ah, 1
        if (R.zf) { pc = 0x85cffc; continue; } // 85cf13: je 0x85cffc
        pc = 0x85cf19; continue;
      case 0x85cf19:
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 85cf19: mov dword ptr [esi], 0
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, 0x40020000); // 85cf1f: mov dword ptr [esi + 4], 0x40020000
        pc = 0x85cffc; continue; // 85cf26: jmp 0x85cffc
      case 0x85cf2b:
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 85cf2b: cmp dl, 1
        if (!R.zf) { pc = 0x85cf06; continue; } // 85cf2e: jne 0x85cf06
        pc = 0x85cf30; continue;
      case 0x85cf30:
        R.eax = (R.m.u32(((R.ebx + 0x20) | 0) >>> 0)) | 0; // 85cf30: mov eax, dword ptr [ebx + 0x20]
        R.sub(R.m.u16(((R.eax + 0x80) | 0) >>> 0), 0x1676, 16); // 85cf33: cmp word ptr [eax + 0x80], 0x1676
        if (!R.cL) { pc = 0x85cf06; continue; } // 85cf3c: jge 0x85cf06
        pc = 0x85cf3e; continue;
      case 0x85cf3e:
        R.fpush(R.f64(((R.esi) | 0))); // 85cf3e: fld qword ptr [esi]
        R.fcom(R.st[0], 3.0); R.fpop(); // 85cf40: fcomp qword ptr [0x968930]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85cf46: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 85cf48: test ah, 1
        if (R.zf) { pc = 0x85cffc; continue; } // 85cf4b: je 0x85cffc
        pc = 0x85cf51; continue;
      case 0x85cf51:
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 85cf51: mov dword ptr [esi], 0
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, 0x40080000); // 85cf57: mov dword ptr [esi + 4], 0x40080000
        pc = 0x85cffc; continue; // 85cf5e: jmp 0x85cffc
      case 0x85cf63:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85cf63: mov dl, byte ptr [esp + 0x11]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 85cf67: test dl, dl
        if (!R.zf) { pc = 0x85cf83; continue; } // 85cf69: jne 0x85cf83
        pc = 0x85cf6b; continue;
      case 0x85cf6b:
        R.eax = (R.m.u32(((R.ebx + 0x1c) | 0) >>> 0)) | 0; // 85cf6b: mov eax, dword ptr [ebx + 0x1c]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 85cf6e: mov ax, word ptr [eax + 0x80]
        R.sub(((R.eax >>> 0) & 0xffff), 0x109a, 16); // 85cf75: cmp ax, 0x109a
        if (R.cL) { pc = 0x85cf98; continue; } // 85cf79: jl 0x85cf98
        pc = 0x85cf7b; continue;
      case 0x85cf7b:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1676, 16); // 85cf7b: cmp ax, 0x1676
        if (R.cL) { pc = 0x85cfbc; continue; } // 85cf7f: jl 0x85cfbc
        pc = 0x85cf81; continue;
      case 0x85cf81:
        pc = 0x85cfda; continue; // 85cf81: jmp 0x85cfda
      case 0x85cf83:
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 85cf83: cmp dl, 1
        if (!R.zf) { pc = 0x85cfda; continue; } // 85cf86: jne 0x85cfda
        pc = 0x85cf88; continue;
      case 0x85cf88:
        R.eax = (R.m.u32(((R.ebx + 0x20) | 0) >>> 0)) | 0; // 85cf88: mov eax, dword ptr [ebx + 0x20]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 85cf8b: mov ax, word ptr [eax + 0x80]
        R.sub(((R.eax >>> 0) & 0xffff), 0x109a, 16); // 85cf92: cmp ax, 0x109a
        if (!R.cL) { pc = 0x85cfb6; continue; } // 85cf96: jge 0x85cfb6
        pc = 0x85cf98; continue;
      case 0x85cf98:
        R.fpush(R.f64(((R.esi) | 0))); // 85cf98: fld qword ptr [esi]
        R.fcom(R.st[0], 1.75); R.fpop(); // 85cf9a: fcomp qword ptr [0x968f98]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85cfa0: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 85cfa2: test ah, 1
        if (R.zf) { pc = 0x85cffc; continue; } // 85cfa5: je 0x85cffc
        pc = 0x85cfa7; continue;
      case 0x85cfa7:
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 85cfa7: mov dword ptr [esi], 0
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, 0x3ffc0000); // 85cfad: mov dword ptr [esi + 4], 0x3ffc0000
        pc = 0x85cffc; continue; // 85cfb4: jmp 0x85cffc
      case 0x85cfb6:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1676, 16); // 85cfb6: cmp ax, 0x1676
        if (!R.cL) { pc = 0x85cfda; continue; } // 85cfba: jge 0x85cfda
        pc = 0x85cfbc; continue;
      case 0x85cfbc:
        R.fpush(R.f64(((R.esi) | 0))); // 85cfbc: fld qword ptr [esi]
        R.fcom(R.st[0], 1.25); R.fpop(); // 85cfbe: fcomp qword ptr [0x968928]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85cfc4: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 85cfc6: test ah, 1
        if (R.zf) { pc = 0x85cffc; continue; } // 85cfc9: je 0x85cffc
        pc = 0x85cfcb; continue;
      case 0x85cfcb:
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 85cfcb: mov dword ptr [esi], 0
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, 0x3ff40000); // 85cfd1: mov dword ptr [esi + 4], 0x3ff40000
        pc = 0x85cffc; continue; // 85cfd8: jmp 0x85cffc
      case 0x85cfda:
        R.fpush(R.f64(((R.esi) | 0))); // 85cfda: fld qword ptr [esi]
        R.fcom(R.st[0], 1.05); R.fpop(); // 85cfdc: fcomp qword ptr [0x9689b8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85cfe2: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 85cfe4: test ah, 1
        if (R.zf) { pc = 0x85cffc; continue; } // 85cfe7: je 0x85cffc
        pc = 0x85cfe9; continue;
      case 0x85cfe9:
        R.m.w32(((R.esi) | 0) >>> 0, 0xcccccccd); // 85cfe9: mov dword ptr [esi], 0xcccccccd
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, 0x3ff0cccc); // 85cfef: mov dword ptr [esi + 4], 0x3ff0cccc
        pc = 0x85cffc; continue; // 85cff6: jmp 0x85cffc
      case 0x85cff8:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85cff8: mov dl, byte ptr [esp + 0x11]
        pc = 0x85cffc; continue;
      case 0x85cffc:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 85cffc: cmp cl, 6
        if (!R.zf) { pc = 0x85d0af; continue; } // 85cfff: jne 0x85d0af
        pc = 0x85d005; continue;
      case 0x85d005:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x30) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 85d005: mov ax, word ptr [ebx + 0x30]
        R.sub(((R.eax >>> 0) & 0xffff), 0x96, 16); // 85d009: cmp ax, 0x96
        if (!R.zf) { pc = 0x85d063; continue; } // 85d00d: jne 0x85d063
        pc = 0x85d00f; continue;
      case 0x85d00f:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 85d00f: test dl, dl
        if (!R.zf) { pc = 0x85d027; continue; } // 85d011: jne 0x85d027
        pc = 0x85d013; continue;
      case 0x85d013:
        R.ecx = (R.m.u32(((R.ebx + 0x1c) | 0) >>> 0)) | 0; // 85d013: mov ecx, dword ptr [ebx + 0x1c]
        R.sub(R.m.u16(((R.ecx + 0x80) | 0) >>> 0), 0x109a, 16); // 85d016: cmp word ptr [ecx + 0x80], 0x109a
        if (R.cL) { pc = 0x85d0df; continue; } // 85d01f: jl 0x85d0df
        pc = 0x85d025; continue;
      case 0x85d025:
        pc = 0x85d03e; continue; // 85d025: jmp 0x85d03e
      case 0x85d027:
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 85d027: cmp dl, 1
        if (!R.zf) { pc = 0x85d03e; continue; } // 85d02a: jne 0x85d03e
        pc = 0x85d02c; continue;
      case 0x85d02c:
        R.eax = (R.m.u32(((R.ebx + 0x20) | 0) >>> 0)) | 0; // 85d02c: mov eax, dword ptr [ebx + 0x20]
        R.sub(R.m.u16(((R.eax + 0x80) | 0) >>> 0), 0x109a, 16); // 85d02f: cmp word ptr [eax + 0x80], 0x109a
        if (R.cL) { pc = 0x85d0df; continue; } // 85d038: jl 0x85d0df
        pc = 0x85d03e; continue;
      case 0x85d03e:
        R.fpush(R.f64(((R.esi) | 0))); // 85d03e: fld qword ptr [esi]
        R.fcom(R.st[0], 2.75); R.fpop(); // 85d040: fcomp qword ptr [0x9690a8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85d046: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 85d048: test ah, 1
        if (R.zf) { pc = 0x85d1fb; continue; } // 85d04b: je 0x85d1fb
        pc = 0x85d051; continue;
      case 0x85d051:
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 85d051: mov dword ptr [esi], 0
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, 0x40060000); // 85d057: mov dword ptr [esi + 4], 0x40060000
        pc = 0x85d1fb; continue; // 85d05e: jmp 0x85d1fb
      case 0x85d063:
        R.sub(((R.eax >>> 0) & 0xffff), 0x82, 16); // 85d063: cmp ax, 0x82
        if (!R.zf) { pc = 0x85d08a; continue; } // 85d067: jne 0x85d08a
        pc = 0x85d069; continue;
      case 0x85d069:
        R.fpush(R.f64(((R.esi) | 0))); // 85d069: fld qword ptr [esi]
        R.fcom(R.st[0], 2.5); R.fpop(); // 85d06b: fcomp qword ptr [0x968e18]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85d071: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 85d073: test ah, 1
        if (R.zf) { pc = 0x85d08a; continue; } // 85d076: je 0x85d08a
        pc = 0x85d078; continue;
      case 0x85d078:
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 85d078: mov dword ptr [esi], 0
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, 0x40040000); // 85d07e: mov dword ptr [esi + 4], 0x40040000
        pc = 0x85d1fb; continue; // 85d085: jmp 0x85d1fb
      case 0x85d08a:
        R.fpush(R.f64(((R.esi) | 0))); // 85d08a: fld qword ptr [esi]
        R.fcom(R.st[0], 1.25); R.fpop(); // 85d08c: fcomp qword ptr [0x968928]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85d092: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 85d094: test ah, 1
        if (R.zf) { pc = 0x85d1fb; continue; } // 85d097: je 0x85d1fb
        pc = 0x85d09d; continue;
      case 0x85d09d:
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 85d09d: mov dword ptr [esi], 0
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, 0x3ff40000); // 85d0a3: mov dword ptr [esi + 4], 0x3ff40000
        pc = 0x85d1fb; continue; // 85d0aa: jmp 0x85d1fb
      case 0x85d0af:
        R.sub(R.m.u16(((R.ebx + 0x30) | 0) >>> 0), 0x96, 16); // 85d0af: cmp word ptr [ebx + 0x30], 0x96
        if (!R.zf) { pc = 0x85d104; continue; } // 85d0b5: jne 0x85d104
        pc = 0x85d0b7; continue;
      case 0x85d0b7:
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 85d0b7: cmp cl, 5
        if (!R.zf) { pc = 0x85d104; continue; } // 85d0ba: jne 0x85d104
        pc = 0x85d0bc; continue;
      case 0x85d0bc:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 85d0bc: test dl, dl
        if (R.zf) { pc = 0x85d013; continue; } // 85d0be: je 0x85d013
        pc = 0x85d0c4; continue;
      case 0x85d0c4:
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 85d0c4: cmp dl, 1
        if (!R.zf) { pc = 0x85d03e; continue; } // 85d0c7: jne 0x85d03e
        pc = 0x85d0cd; continue;
      case 0x85d0cd:
        R.eax = (R.m.u32(((R.ebx + 0x20) | 0) >>> 0)) | 0; // 85d0cd: mov eax, dword ptr [ebx + 0x20]
        R.sub(R.m.u16(((R.eax + 0x80) | 0) >>> 0), 0x109a, 16); // 85d0d0: cmp word ptr [eax + 0x80], 0x109a
        if (!R.cL) { pc = 0x85d03e; continue; } // 85d0d9: jge 0x85d03e
        pc = 0x85d0df; continue;
      case 0x85d0df:
        R.fpush(R.f64(((R.esi) | 0))); // 85d0df: fld qword ptr [esi]
        R.fcom(R.st[0], 3.5); R.fpop(); // 85d0e1: fcomp qword ptr [0x968e38]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85d0e7: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 85d0e9: test ah, 1
        if (R.zf) { pc = 0x85d1fb; continue; } // 85d0ec: je 0x85d1fb
        pc = 0x85d0f2; continue;
      case 0x85d0f2:
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 85d0f2: mov dword ptr [esi], 0
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, 0x400c0000); // 85d0f8: mov dword ptr [esi + 4], 0x400c0000
        pc = 0x85d1fb; continue; // 85d0ff: jmp 0x85d1fb
      case 0x85d104:
        R.sub(R.m.u16(((R.ebx + 0x32) | 0) >>> 0), 0xa0, 16); // 85d104: cmp word ptr [ebx + 0x32], 0xa0
        if (!R.zf) { pc = 0x85d199; continue; } // 85d10a: jne 0x85d199
        pc = 0x85d110; continue;
      case 0x85d110:
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 85d110: cmp cl, 5
        if (!R.zf) { pc = 0x85d199; continue; } // 85d113: jne 0x85d199
        pc = 0x85d119; continue;
      case 0x85d119:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 85d119: test dl, dl
        if (!R.zf) { pc = 0x85d17b; continue; } // 85d11b: jne 0x85d17b
        pc = 0x85d11d; continue;
      case 0x85d11d:
        R.ecx = (R.m.u32(((R.ebx + 0x1c) | 0) >>> 0)) | 0; // 85d11d: mov ecx, dword ptr [ebx + 0x1c]
        R.sub(R.m.u16(((R.ecx + 0x80) | 0) >>> 0), 0x109a, 16); // 85d120: cmp word ptr [ecx + 0x80], 0x109a
        if (!R.cL) { pc = 0x85d151; continue; } // 85d129: jge 0x85d151
        pc = 0x85d12b; continue;
      case 0x85d12b:
        R.fpush(R.f64(((R.esp + 0x30) | 0))); // 85d12b: fld qword ptr [esp + 0x30]
        R.fcom(R.st[0], 3.25); R.fpop(); // 85d12f: fcomp qword ptr [0x96fe20]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85d135: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 85d137: test ah, 1
        if (R.zf) { pc = 0x85d151; continue; } // 85d13a: je 0x85d151
        pc = 0x85d13c; continue;
      case 0x85d13c:
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, 0x0); // 85d13c: mov dword ptr [esp + 0x30], 0
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, 0x400a0000); // 85d144: mov dword ptr [esp + 0x34], 0x400a0000
        pc = 0x85d1fb; continue; // 85d14c: jmp 0x85d1fb
      case 0x85d151:
        R.fpush(R.f64(((R.esp + 0x30) | 0))); // 85d151: fld qword ptr [esp + 0x30]
        R.fcom(R.st[0], 2.5); R.fpop(); // 85d155: fcomp qword ptr [0x968e18]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85d15b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 85d15d: test ah, 1
        if (R.zf) { pc = 0x85d1fb; continue; } // 85d160: je 0x85d1fb
        pc = 0x85d166; continue;
      case 0x85d166:
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, 0x0); // 85d166: mov dword ptr [esp + 0x30], 0
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, 0x40040000); // 85d16e: mov dword ptr [esp + 0x34], 0x40040000
        pc = 0x85d1fb; continue; // 85d176: jmp 0x85d1fb
      case 0x85d17b:
        R.fpush(R.f64(((R.esi) | 0))); // 85d17b: fld qword ptr [esi]
        R.fcom(R.st[0], 2.5); R.fpop(); // 85d17d: fcomp qword ptr [0x968e18]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85d183: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 85d185: test ah, 1
        if (R.zf) { pc = 0x85d1fb; continue; } // 85d188: je 0x85d1fb
        pc = 0x85d18a; continue;
      case 0x85d18a:
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 85d18a: mov dword ptr [esi], 0
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, 0x40040000); // 85d190: mov dword ptr [esi + 4], 0x40040000
        pc = 0x85d1fb; continue; // 85d197: jmp 0x85d1fb
      case 0x85d199:
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 85d199: cmp cl, 0xa
        if (!R.zf) { pc = 0x85d1bc; continue; } // 85d19c: jne 0x85d1bc
        pc = 0x85d19e; continue;
      case 0x85d19e:
        R.fpush(R.f64(((R.esi) | 0))); // 85d19e: fld qword ptr [esi]
        R.fcom(R.st[0], 1.25); R.fpop(); // 85d1a0: fcomp qword ptr [0x968928]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85d1a6: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 85d1a8: test ah, 1
        if (R.zf) { pc = 0x85d1bc; continue; } // 85d1ab: je 0x85d1bc
        pc = 0x85d1ad; continue;
      case 0x85d1ad:
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 85d1ad: mov dword ptr [esi], 0
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, 0x3ff40000); // 85d1b3: mov dword ptr [esi + 4], 0x3ff40000
        pc = 0x85d1fb; continue; // 85d1ba: jmp 0x85d1fb
      case 0x85d1bc:
        R.sub(((R.ecx >>> 0) & 0xff), 0x9, 8); // 85d1bc: cmp cl, 9
        if (!R.zf) { pc = 0x85d1df; continue; } // 85d1bf: jne 0x85d1df
        pc = 0x85d1c1; continue;
      case 0x85d1c1:
        R.fpush(R.f64(((R.esi) | 0))); // 85d1c1: fld qword ptr [esi]
        R.fcom(R.st[0], 0.8); R.fpop(); // 85d1c3: fcomp qword ptr [0x9689b0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85d1c9: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 85d1cb: test ah, 1
        if (R.zf) { pc = 0x85d1df; continue; } // 85d1ce: je 0x85d1df
        pc = 0x85d1d0; continue;
      case 0x85d1d0:
        R.m.w32(((R.esi) | 0) >>> 0, 0x9999999a); // 85d1d0: mov dword ptr [esi], 0x9999999a
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, 0x3fe99999); // 85d1d6: mov dword ptr [esi + 4], 0x3fe99999
        pc = 0x85d1fb; continue; // 85d1dd: jmp 0x85d1fb
      case 0x85d1df:
        R.fpush(R.f64(((R.esi) | 0))); // 85d1df: fld qword ptr [esi]
        R.fcom(R.st[0], 0.1); R.fpop(); // 85d1e1: fcomp qword ptr [0x967880]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85d1e7: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 85d1e9: test ah, 1
        if (R.zf) { pc = 0x85d1fb; continue; } // 85d1ec: je 0x85d1fb
        pc = 0x85d1ee; continue;
      case 0x85d1ee:
        R.m.w32(((R.esi) | 0) >>> 0, 0x9999999a); // 85d1ee: mov dword ptr [esi], 0x9999999a
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, 0x3fb99999); // 85d1f4: mov dword ptr [esi + 4], 0x3fb99999
        pc = 0x85d1fb; continue;
      case 0x85d1fb:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 85d1fb: inc dl
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 85d1fd: cmp dl, 2
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 85d200: mov byte ptr [esp + 0x11], dl
        if (R.cL) { pc = 0x85cc21; continue; } // 85d204: jl 0x85cc21
        pc = 0x85d20a; continue;
      case 0x85d20a:
        R.eax = (R.m.u32(((R.ebx + 0x18) | 0) >>> 0)) | 0; // 85d20a: mov eax, dword ptr [ebx + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85d20d: test eax, eax
        if (R.zf) { pc = 0x85d567; continue; } // 85d20f: je 0x85d567
        pc = 0x85d215; continue;
      case 0x85d215:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85d215: mov cl, byte ptr [ebx + 0x3c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 85d218: test cl, cl
        if (!R.zf) { pc = 0x85d567; continue; } // 85d21a: jne 0x85d567
        pc = 0x85d220; continue;
      case 0x85d220:
        R.eax = (R.m.u32(((R.eax + 0x38) | 0) >>> 0)) | 0; // 85d220: mov eax, dword ptr [eax + 0x38]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85d223: test eax, eax
        if (!R.zf) { pc = 0x85d24a; continue; } // 85d225: jne 0x85d24a
        pc = 0x85d227; continue;
      case 0x85d227:
        R.edx = (R.m.u32(((0xae2354) | 0) >>> 0)) | 0; // 85d227: mov edx, dword ptr [0xae2354]
        R.push((R.edx >>> 0)); // 85d22d: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 85d22e: call 0x90cfc0
        R.edx = (R.m.u32(((0xae23ac) | 0) >>> 0)) | 0; // 85d233: mov edx, dword ptr [0xae23ac]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 85d239: lea ecx, [eax*8]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 85d240: add esp, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 85d243: sub ecx, eax
        R.edi = (((R.edx + R.ecx * 8) | 0)) | 0; // 85d245: lea edi, [edx + ecx*8]
        pc = 0x85d24c; continue; // 85d248: jmp 0x85d24c
      case 0x85d24a:
        R.edi = ((R.eax >>> 0)) | 0; // 85d24a: mov edi, eax
        pc = 0x85d24c; continue;
      case 0x85d24c:
        R.eax = (R.m.u32(((R.ebx + 0x1c) | 0) >>> 0)) | 0; // 85d24c: mov eax, dword ptr [ebx + 0x1c]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 85d24f: mov dword ptr [esp + 0x1c], edi
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 85d253: mov eax, dword ptr [eax + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85d256: test eax, eax
        if (R.zf) { pc = 0x85d265; continue; } // 85d258: je 0x85d265
        pc = 0x85d25a; continue;
      case 0x85d25a:
        R.eax = (R.m.u32(((R.eax + 0x38) | 0) >>> 0)) | 0; // 85d25a: mov eax, dword ptr [eax + 0x38]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85d25d: test eax, eax
        if (R.zf) { pc = 0x85d265; continue; } // 85d25f: je 0x85d265
        pc = 0x85d261; continue;
      case 0x85d261:
        R.esi = ((R.eax >>> 0)) | 0; // 85d261: mov esi, eax
        pc = 0x85d285; continue; // 85d263: jmp 0x85d285
      case 0x85d265:
        R.ecx = (R.m.u32(((0xae2354) | 0) >>> 0)) | 0; // 85d265: mov ecx, dword ptr [0xae2354]
        R.push((R.ecx >>> 0)); // 85d26b: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 85d26c: call 0x90cfc0
        R.edx = (((R.eax * 8) | 0)) | 0; // 85d271: lea edx, [eax*8]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 85d278: add esp, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 85d27b: sub edx, eax
        R.eax = (R.m.u32(((0xae23ac) | 0) >>> 0)) | 0; // 85d27d: mov eax, dword ptr [0xae23ac]
        R.esi = (((R.eax + R.edx * 8) | 0)) | 0; // 85d282: lea esi, [eax + edx*8]
        pc = 0x85d285; continue;
      case 0x85d285:
        R.ecx = (R.m.u32(((R.ebx + 0x20) | 0) >>> 0)) | 0; // 85d285: mov ecx, dword ptr [ebx + 0x20]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.esi >>> 0)); // 85d288: mov dword ptr [esp + 0x28], esi
        R.eax = (R.m.u32(((R.ecx + 0x69) | 0) >>> 0)) | 0; // 85d28c: mov eax, dword ptr [ecx + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85d28f: test eax, eax
        if (R.zf) { pc = 0x85d29a; continue; } // 85d291: je 0x85d29a
        pc = 0x85d293; continue;
      case 0x85d293:
        R.eax = (R.m.u32(((R.eax + 0x38) | 0) >>> 0)) | 0; // 85d293: mov eax, dword ptr [eax + 0x38]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85d296: test eax, eax
        if (!R.zf) { pc = 0x85d2bb; continue; } // 85d298: jne 0x85d2bb
        pc = 0x85d29a; continue;
      case 0x85d29a:
        R.edx = (R.m.u32(((0xae2354) | 0) >>> 0)) | 0; // 85d29a: mov edx, dword ptr [0xae2354]
        R.push((R.edx >>> 0)); // 85d2a0: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 85d2a1: call 0x90cfc0
        R.edx = (R.m.u32(((0xae23ac) | 0) >>> 0)) | 0; // 85d2a6: mov edx, dword ptr [0xae23ac]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 85d2ac: lea ecx, [eax*8]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 85d2b3: add esp, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 85d2b6: sub ecx, eax
        R.eax = (((R.edx + R.ecx * 8) | 0)) | 0; // 85d2b8: lea eax, [edx + ecx*8]
        pc = 0x85d2bb; continue;
      case 0x85d2bb:
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 85d2bb: mov ecx, dword ptr [esp + 0x34]
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 85d2bf: mov edx, dword ptr [esp + 0x30]
        R.push((R.ecx >>> 0)); // 85d2c3: push ecx
        R.push((R.edx >>> 0)); // 85d2c4: push edx
        R.push((R.esi >>> 0)); // 85d2c5: push esi
        R.push((R.edi >>> 0)); // 85d2c6: push edi
        R.edi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 85d2c7: mov edi, dword ptr [esp + 0x28]
        R.push((R.ebx >>> 0)); // 85d2cb: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 85d2cc: mov ecx, edi
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 85d2ce: mov dword ptr [esp + 0x34], eax
        R.call(0x85d8a0, { n: 5, thisEcx: false, calleeClean: true, float: true }); // 85d2d2: call 0x85d8a0
        R.fcom(R.st[0], 0.15); // 85d2d7: fcom qword ptr [0x968f20]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85d2dd: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 85d2df: test ah, 1
        if (R.zf) { pc = 0x85d2ec; continue; } // 85d2e2: je 0x85d2ec
        pc = 0x85d2e4; continue;
      case 0x85d2e4:
        R.fpop(); // 85d2e4: fstp st(0)
        R.fpush(0.15); // 85d2e6: fld qword ptr [0x968f20]
        pc = 0x85d2ec; continue;
      case 0x85d2ec:
        R.eax = (R.m.u32(((R.ebx + 0x1c) | 0) >>> 0)) | 0; // 85d2ec: mov eax, dword ptr [ebx + 0x1c]
        R.fpush(R.m.s32(((R.eax + 0x73) | 0) >>> 0)); // 85d2ef: fild dword ptr [eax + 0x73]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x30) | 0)); // 85d2f2: fmul qword ptr [esp + 0x30]
        R.st[0] = R.st[0] * R.st[1]; // 85d2f6: fmul st(1)
        R.ftol(); // 85d2f8: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 85d2fd: mov ecx, dword ptr [esp + 0x3c]
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 85d301: mov edx, dword ptr [esp + 0x38]
        R.esi = ((R.eax >>> 0)) | 0; // 85d305: mov esi, eax
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 85d307: mov eax, dword ptr [esp + 0x20]
        R.push((R.ecx >>> 0)); // 85d30b: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 85d30c: mov ecx, dword ptr [esp + 0x20]
        R.push((R.edx >>> 0)); // 85d310: push edx
        R.push((R.eax >>> 0)); // 85d311: push eax
        R.push((R.ecx >>> 0)); // 85d312: push ecx
        R.push((R.ebx >>> 0)); // 85d313: push ebx
        R.fpop(); // 85d314: fstp st(0)
        R.ecx = ((R.edi >>> 0)) | 0; // 85d316: mov ecx, edi
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.esi >>> 0)); // 85d318: mov dword ptr [esp + 0x28], esi
        R.call(0x85d8a0, { n: 5, thisEcx: false, calleeClean: true, float: true }); // 85d31c: call 0x85d8a0
        R.fcom(R.st[0], 0.15); // 85d321: fcom qword ptr [0x968f20]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85d327: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 85d329: test ah, 1
        if (R.zf) { pc = 0x85d336; continue; } // 85d32c: je 0x85d336
        pc = 0x85d32e; continue;
      case 0x85d32e:
        R.fpop(); // 85d32e: fstp st(0)
        R.fpush(0.15); // 85d330: fld qword ptr [0x968f20]
        pc = 0x85d336; continue;
      case 0x85d336:
        R.eax = (R.m.u32(((R.ebx + 0x20) | 0) >>> 0)) | 0; // 85d336: mov eax, dword ptr [ebx + 0x20]
        R.edx = (R.m.u32(((R.eax + 0x77) | 0) >>> 0)) | 0; // 85d339: mov edx, dword ptr [eax + 0x77]
        R.edi = (R.m.u32(((R.eax + 0x73) | 0) >>> 0)) | 0; // 85d33c: mov edi, dword ptr [eax + 0x73]
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 85d33f: add edx, edi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 85d341: mov dword ptr [esp + 0x18], edx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 85d345: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x38) | 0)); // 85d349: fmul qword ptr [esp + 0x38]
        R.st[0] = R.st[0] * R.st[1]; // 85d34d: fmul st(1)
        R.st[0] = R.st[0] * 0.5; // 85d34f: fmul qword ptr [0x968968]
        R.ftol(); // 85d355: call 0x945640
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 85d35a: mov dword ptr [esp + 0x18], eax
        R.eax = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 85d35e: mov eax, dword ptr [ebx + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85d361: test eax, eax
        R.fpop(); // 85d363: fstp st(0)
        if (R.zf) { pc = 0x85d51d; continue; } // 85d365: je 0x85d51d
        pc = 0x85d36b; continue;
      case 0x85d36b:
        R.edx = (R.m.u32(((R.ebx + 0x1c) | 0) >>> 0)) | 0; // 85d36b: mov edx, dword ptr [ebx + 0x1c]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 85d36e: test edx, edx
        if (R.zf) { pc = 0x85d51d; continue; } // 85d370: je 0x85d51d
        pc = 0x85d376; continue;
      case 0x85d376:
        R.ecx = (R.m.u32(((R.edx + 0x57) | 0) >>> 0)) | 0; // 85d376: mov ecx, dword ptr [edx + 0x57]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 85d379: cmp eax, ecx
        if (!R.zf) { pc = 0x85d51d; continue; } // 85d37b: jne 0x85d51d
        pc = 0x85d381; continue;
      case 0x85d381:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 85d381: mov eax, dword ptr [ecx]
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 85d383: mov ecx, dword ptr [0xadadfc]
        R.eax = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 85d389: mov eax, dword ptr [ecx + eax*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85d38c: test eax, eax
        if (R.zf) { pc = 0x85d51d; continue; } // 85d38e: je 0x85d51d
        pc = 0x85d394; continue;
      case 0x85d394:
        R.ecx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 85d394: mov ecx, dword ptr [eax + 8]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 85d397: test ecx, ecx
        if (R.zf) { pc = 0x85d51d; continue; } // 85d399: je 0x85d51d
        pc = 0x85d39f; continue;
      case 0x85d39f:
        R.push((R.edx >>> 0)); // 85d39f: push edx
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 85d3a0: call 0x4a4850
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85d3a5: test eax, eax
        if (R.zf) { pc = 0x85d51d; continue; } // 85d3a7: je 0x85d51d
        pc = 0x85d3ad; continue;
      case 0x85d3ad:
        R.edx = (R.m.u32(((R.eax + 0x19) | 0) >>> 0)) | 0; // 85d3ad: mov edx, dword ptr [eax + 0x19]
        R.sub((R.edx >>> 0), 0x1, 32); // 85d3b0: cmp edx, 1
        if (R.cLE) { pc = 0x85d400; continue; } // 85d3b3: jle 0x85d400
        pc = 0x85d3b5; continue;
      case 0x85d3b5:
        R.sub((R.edx >>> 0), 0x4, 32); // 85d3b5: cmp edx, 4
        if (R.cL) { pc = 0x85d3ee; continue; } // 85d3b8: jl 0x85d3ee
        pc = 0x85d3ba; continue;
      case 0x85d3ba:
        R.ecx = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 85d3ba: mov ecx, dword ptr [ebx + 0x14]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 85d3bd: mov cx, word ptr [ecx + 0x69]
        R.sub(((R.ecx >>> 0) & 0xffff), 0xc, 16); // 85d3c1: cmp cx, 0xc
        if (R.cL) { pc = 0x85d3ee; continue; } // 85d3c5: jl 0x85d3ee
        pc = 0x85d3c7; continue;
      case 0x85d3c7:
        R.sub((R.edx >>> 0), 0x7, 32); // 85d3c7: cmp edx, 7
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 85d3ca: movsx ecx, cx
        if (!R.cL) { pc = 0x85d3dd; continue; } // 85d3cd: jge 0x85d3dd
        pc = 0x85d3cf; continue;
      case 0x85d3cf:
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 85d3cf: lea ecx, [ecx + ecx*4]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 85d3d2: lea edx, [ecx + ecx*4]
        R.esi = (((R.esi + R.edx * 4) | 0)) | 0; // 85d3d5: lea esi, [esi + edx*4]
        pc = 0x85d471; continue; // 85d3d8: jmp 0x85d471
      case 0x85d3dd:
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 85d3dd: lea ecx, [ecx + ecx*2]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 85d3e0: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 85d3e3: lea ecx, [ecx + ecx*4]
        R.esi = (((R.esi + R.ecx * 2) | 0)) | 0; // 85d3e6: lea esi, [esi + ecx*2]
        pc = 0x85d471; continue; // 85d3e9: jmp 0x85d471
      case 0x85d3ee:
        R.edx = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 85d3ee: mov edx, dword ptr [ebx + 0x14]
        R.ecx = (((R.m.u16(((R.edx + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 85d3f1: movsx ecx, word ptr [edx + 0x69]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 85d3f5: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 85d3f8: lea ecx, [ecx + ecx*4]
        R.esi = (((R.esi + R.ecx * 2) | 0)) | 0; // 85d3fb: lea esi, [esi + ecx*2]
        pc = 0x85d471; continue; // 85d3fe: jmp 0x85d471
      case 0x85d400:
        R.ecx = (R.m.u32(((R.eax + 0x41) | 0) >>> 0)) | 0; // 85d400: mov ecx, dword ptr [eax + 0x41]
        R.sub((R.ecx >>> 0), 0x2, 32); // 85d403: cmp ecx, 2
        if (R.cLE) { pc = 0x85d43a; continue; } // 85d406: jle 0x85d43a
        pc = 0x85d408; continue;
      case 0x85d408:
        R.sub((R.ecx >>> 0), 0x4, 32); // 85d408: cmp ecx, 4
        if (R.cL) { pc = 0x85d428; continue; } // 85d40b: jl 0x85d428
        pc = 0x85d40d; continue;
      case 0x85d40d:
        R.edx = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 85d40d: mov edx, dword ptr [ebx + 0x14]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edx + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 85d410: mov cx, word ptr [edx + 0x69]
        R.sub(((R.ecx >>> 0) & 0xffff), 0xc, 16); // 85d414: cmp cx, 0xc
        if (R.cL) { pc = 0x85d428; continue; } // 85d418: jl 0x85d428
        pc = 0x85d41a; continue;
      case 0x85d41a:
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 85d41a: movsx ecx, cx
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 85d41d: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 85d420: lea ecx, [ecx + ecx*4]
        R.esi = (((R.esi + R.ecx * 2) | 0)) | 0; // 85d423: lea esi, [esi + ecx*2]
        pc = 0x85d471; continue; // 85d426: jmp 0x85d471
      case 0x85d428:
        R.edx = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 85d428: mov edx, dword ptr [ebx + 0x14]
        R.ecx = (((R.m.u16(((R.edx + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 85d42b: movsx ecx, word ptr [edx + 0x69]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 85d42f: lea ecx, [ecx + ecx*4]
        R.edx = (((R.ecx + R.esi) | 0)) | 0; // 85d432: lea edx, [ecx + esi]
        R.esi = (((R.edx + R.ecx * 4) | 0)) | 0; // 85d435: lea esi, [edx + ecx*4]
        pc = 0x85d471; continue; // 85d438: jmp 0x85d471
      case 0x85d43a:
        R.sub(R.m.u32(((R.eax + 0x2d) | 0) >>> 0), 0x2, 32); // 85d43a: cmp dword ptr [eax + 0x2d], 2
        if (R.cLE) { pc = 0x85d458; continue; } // 85d43e: jle 0x85d458
        pc = 0x85d440; continue;
      case 0x85d440:
        R.ecx = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 85d440: mov ecx, dword ptr [ebx + 0x14]
        R.edx = (((R.m.u16(((R.ecx + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 85d443: movsx edx, word ptr [ecx + 0x69]
        R.ecx = ((R.edx >>> 0)) | 0; // 85d447: mov ecx, edx
        R.ecx = (R.neg((R.ecx >>> 0), 32)) | 0; // 85d449: neg ecx
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 85d44b: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 85d44e: sub ecx, edx
        R.edx = (((R.ecx + R.esi) | 0)) | 0; // 85d450: lea edx, [ecx + esi]
        R.esi = (((R.edx + R.ecx * 4) | 0)) | 0; // 85d453: lea esi, [edx + ecx*4]
        pc = 0x85d471; continue; // 85d456: jmp 0x85d471
      case 0x85d458:
        R.sub(R.m.u32(((R.eax + 0x55) | 0) >>> 0), 0x3, 32); // 85d458: cmp dword ptr [eax + 0x55], 3
        if (R.cLE) { pc = 0x85d475; continue; } // 85d45c: jle 0x85d475
        pc = 0x85d45e; continue;
      case 0x85d45e:
        R.ecx = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 85d45e: mov ecx, dword ptr [ebx + 0x14]
        R.ecx = (((R.m.u16(((R.ecx + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 85d461: movsx ecx, word ptr [ecx + 0x69]
        R.edx = ((R.ecx >>> 0)) | 0; // 85d465: mov edx, ecx
        R.edx = (R.neg((R.edx >>> 0), 32)) | 0; // 85d467: neg edx
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 85d469: shl edx, 2
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 85d46c: sub edx, ecx
        R.esi = (((R.esi + R.edx * 2) | 0)) | 0; // 85d46e: lea esi, [esi + edx*2]
        pc = 0x85d471; continue;
      case 0x85d471:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 85d471: mov dword ptr [esp + 0x14], esi
        pc = 0x85d475; continue;
      case 0x85d475:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x74) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85d475: mov dl, byte ptr [eax + 0x74]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x75) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85d478: mov cl, byte ptr [eax + 0x75]
        R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 85d47b: cmp dl, cl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 85d47d: mov byte ptr [esp + 0x13], dl
        if (R.zf) { pc = 0x85d51d; continue; } // 85d481: je 0x85d51d
        pc = 0x85d487; continue;
      case 0x85d487:
        R.sub(R.m.u8(((R.eax + 0x4) | 0) >>> 0), 0x4, 8); // 85d487: cmp byte ptr [eax + 4], 4
        if (R.cBE) { pc = 0x85d51d; continue; } // 85d48b: jbe 0x85d51d
        pc = 0x85d491; continue;
      case 0x85d491:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x73) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85d491: mov cl, byte ptr [eax + 0x73]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x72) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85d494: mov bl, byte ptr [eax + 0x72]
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) ^ ((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 85d497: xor ax, ax
        R.edi = ((R.edi & 0xffff0000) | (((((R.ecx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 85d49a: movzx di, cl
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 85d49e: mov al, bl
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 85d4a0: sub eax, edi
        R.sub(((R.ebx >>> 0) & 0xff), 0x4, 8); // 85d4a2: cmp bl, 4
        if (!R.cf) { pc = 0x85d4fd; continue; } // 85d4a5: jae 0x85d4fd
        pc = 0x85d4a7; continue;
      case 0x85d4a7:
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 85d4a7: test ax, ax
        if (!R.cLE) { pc = 0x85d4de; continue; } // 85d4aa: jg 0x85d4de
        pc = 0x85d4ac; continue;
      case 0x85d4ac:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 85d4ac: cmp cl, 1
        if (!R.zf) { pc = 0x85d4b8; continue; } // 85d4af: jne 0x85d4b8
        pc = 0x85d4b1; continue;
      case 0x85d4b1:
        R.eax = (0x4) | 0; // 85d4b1: mov eax, 4
        pc = 0x85d4de; continue; // 85d4b6: jmp 0x85d4de
      case 0x85d4b8:
        R.sub(((R.ecx >>> 0) & 0xff), 0x4, 8); // 85d4b8: cmp cl, 4
        if (!R.cf) { pc = 0x85d4c4; continue; } // 85d4bb: jae 0x85d4c4
        pc = 0x85d4bd; continue;
      case 0x85d4bd:
        R.eax = (0x2) | 0; // 85d4bd: mov eax, 2
        pc = 0x85d4de; continue; // 85d4c2: jmp 0x85d4de
      case 0x85d4c4:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 85d4c4: movsx eax, ax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 85d4c7: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 85d4cb: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.25; // 85d4cf: fmul qword ptr [0x9689e0]
        R.ftol(); // 85d4d5: call 0x945640
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85d4da: mov dl, byte ptr [esp + 0x13]
        pc = 0x85d4de; continue;
      case 0x85d4de:
        R.sub(((R.ebx >>> 0) & 0xff), 0x4, 8); // 85d4de: cmp bl, 4
        if (!R.cf) { pc = 0x85d4fd; continue; } // 85d4e1: jae 0x85d4fd
        pc = 0x85d4e3; continue;
      case 0x85d4e3:
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 85d4e3: cmp dl, 1
        if (!R.zf) { pc = 0x85d4fd; continue; } // 85d4e6: jne 0x85d4fd
        pc = 0x85d4e8; continue;
      case 0x85d4e8:
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 85d4e8: mov ecx, dword ptr [ebp + 8]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 85d4eb: movsx eax, ax
        R.edx = (R.m.u32(((R.ecx + 0x14) | 0) >>> 0)) | 0; // 85d4ee: mov edx, dword ptr [ecx + 0x14]
        R.ecx = (((R.m.u16(((R.edx + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 85d4f1: movsx ecx, word ptr [edx + 0x69]
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 85d4f5: imul ecx, eax
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 85d4f8: lea ecx, [ecx + ecx*4]
        pc = 0x85d510; continue; // 85d4fb: jmp 0x85d510
      case 0x85d4fd:
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 85d4fd: mov ecx, dword ptr [ebp + 8]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 85d500: movsx eax, ax
        R.edx = (R.m.u32(((R.ecx + 0x14) | 0) >>> 0)) | 0; // 85d503: mov edx, dword ptr [ecx + 0x14]
        R.ecx = (((R.m.u16(((R.edx + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 85d506: movsx ecx, word ptr [edx + 0x69]
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 85d50a: imul ecx, eax
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 85d50d: lea ecx, [ecx + ecx*2]
        pc = 0x85d510; continue;
      case 0x85d510:
        R.ebx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 85d510: mov ebx, dword ptr [ebp + 8]
        R.edx = (((R.ecx + R.esi) | 0)) | 0; // 85d513: lea edx, [ecx + esi]
        R.esi = (((R.edx + R.ecx * 4) | 0)) | 0; // 85d516: lea esi, [edx + ecx*4]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 85d519: mov dword ptr [esp + 0x14], esi
        pc = 0x85d51d; continue;
      case 0x85d51d:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 85d51d: mov edx, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 85d521: mov eax, dword ptr [esp + 0x28]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 85d525: cmp edx, eax
        if (!R.zf) { pc = 0x85d544; continue; } // 85d527: jne 0x85d544
        pc = 0x85d529; continue;
      case 0x85d529:
        R.eax = (R.m.u32(((R.ebx + 0x1c) | 0) >>> 0)) | 0; // 85d529: mov eax, dword ptr [ebx + 0x1c]
        R.ecx = (R.m.u32(((R.eax + 0x7b) | 0) >>> 0)) | 0; // 85d52c: mov ecx, dword ptr [eax + 0x7b]
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 85d52f: cmp esi, ecx
        if (R.cLE) { pc = 0x85d537; continue; } // 85d531: jle 0x85d537
        pc = 0x85d533; continue;
      case 0x85d533:
        R.esi = ((R.ecx >>> 0)) | 0; // 85d533: mov esi, ecx
        pc = 0x85d540; continue; // 85d535: jmp 0x85d540
      case 0x85d537:
        R.eax = (R.m.u32(((R.eax + 0x77) | 0) >>> 0)) | 0; // 85d537: mov eax, dword ptr [eax + 0x77]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 85d53a: cmp esi, eax
        if (!R.cL) { pc = 0x85d544; continue; } // 85d53c: jge 0x85d544
        pc = 0x85d53e; continue;
      case 0x85d53e:
        R.esi = ((R.eax >>> 0)) | 0; // 85d53e: mov esi, eax
        pc = 0x85d540; continue;
      case 0x85d540:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 85d540: mov dword ptr [esp + 0x14], esi
        pc = 0x85d544; continue;
      case 0x85d544:
        R.sub((R.edx >>> 0), R.m.u32(((R.esp + 0x20) | 0) >>> 0), 32); // 85d544: cmp edx, dword ptr [esp + 0x20]
        if (!R.zf) { pc = 0x85d58f; continue; } // 85d548: jne 0x85d58f
        pc = 0x85d54a; continue;
      case 0x85d54a:
        R.eax = (R.m.u32(((R.ebx + 0x20) | 0) >>> 0)) | 0; // 85d54a: mov eax, dword ptr [ebx + 0x20]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 85d54d: mov edx, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.eax + 0x7b) | 0) >>> 0)) | 0; // 85d551: mov ecx, dword ptr [eax + 0x7b]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 85d554: cmp edx, ecx
        if (R.cLE) { pc = 0x85d55e; continue; } // 85d556: jle 0x85d55e
        pc = 0x85d558; continue;
      case 0x85d558:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 85d558: mov dword ptr [esp + 0x18], ecx
        pc = 0x85d58f; continue; // 85d55c: jmp 0x85d58f
      case 0x85d55e:
        R.eax = (R.m.u32(((R.eax + 0x77) | 0) >>> 0)) | 0; // 85d55e: mov eax, dword ptr [eax + 0x77]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 85d561: cmp edx, eax
        if (!R.cL) { pc = 0x85d58f; continue; } // 85d563: jge 0x85d58f
        pc = 0x85d565; continue;
      case 0x85d565:
        pc = 0x85d58b; continue; // 85d565: jmp 0x85d58b
      case 0x85d567:
        R.eax = (R.m.u32(((R.ebx + 0x1c) | 0) >>> 0)) | 0; // 85d567: mov eax, dword ptr [ebx + 0x1c]
        R.fpush(R.m.s32(((R.eax + 0x73) | 0) >>> 0)); // 85d56a: fild dword ptr [eax + 0x73]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x30) | 0)); // 85d56d: fmul qword ptr [esp + 0x30]
        R.ftol(); // 85d571: call 0x945640
        R.ecx = (R.m.u32(((R.ebx + 0x20) | 0) >>> 0)) | 0; // 85d576: mov ecx, dword ptr [ebx + 0x20]
        R.esi = ((R.eax >>> 0)) | 0; // 85d579: mov esi, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 85d57b: mov dword ptr [esp + 0x14], esi
        R.fpush(R.m.s32(((R.ecx + 0x73) | 0) >>> 0)); // 85d57f: fild dword ptr [ecx + 0x73]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x38) | 0)); // 85d582: fmul qword ptr [esp + 0x38]
        R.ftol(); // 85d586: call 0x945640
        pc = 0x85d58b; continue;
      case 0x85d58b:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 85d58b: mov dword ptr [esp + 0x18], eax
        pc = 0x85d58f; continue;
      case 0x85d58f:
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 85d58f: mov edx, dword ptr [ebp + 8]
        R.edi = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 85d592: mov edi, dword ptr [edx + 0x1c]
        R.ebx = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 85d595: mov ebx, dword ptr [edx + 0x20]
        R.sub(R.m.u32(((R.edi + 0xb3) | 0) >>> 0), (R.ebx >>> 0), 32); // 85d598: cmp dword ptr [edi + 0xb3], ebx
        if (R.zf) { pc = 0x85d5d2; continue; } // 85d59e: je 0x85d5d2
        pc = 0x85d5a0; continue;
      case 0x85d5a0:
        R.sub(R.m.u32(((R.edi + 0xb7) | 0) >>> 0), (R.ebx >>> 0), 32); // 85d5a0: cmp dword ptr [edi + 0xb7], ebx
        if (R.zf) { pc = 0x85d5d2; continue; } // 85d5a6: je 0x85d5d2
        pc = 0x85d5a8; continue;
      case 0x85d5a8:
        R.sub(R.m.u32(((R.edi + 0xbb) | 0) >>> 0), (R.ebx >>> 0), 32); // 85d5a8: cmp dword ptr [edi + 0xbb], ebx
        if (R.zf) { pc = 0x85d5d2; continue; } // 85d5ae: je 0x85d5d2
        pc = 0x85d5b0; continue;
      case 0x85d5b0:
        R.ecx = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 85d5b0: mov ecx, dword ptr [edi + 0x69]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 85d5b3: test ecx, ecx
        if (R.zf) { pc = 0x85d5ea; continue; } // 85d5b5: je 0x85d5ea
        pc = 0x85d5b7; continue;
      case 0x85d5b7:
        R.eax = (R.m.u32(((R.ebx + 0x69) | 0) >>> 0)) | 0; // 85d5b7: mov eax, dword ptr [ebx + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85d5ba: test eax, eax
        if (R.zf) { pc = 0x85d5ea; continue; } // 85d5bc: je 0x85d5ea
        pc = 0x85d5be; continue;
      case 0x85d5be:
        R.ecx = (R.m.u32(((R.ecx + 0x38) | 0) >>> 0)) | 0; // 85d5be: mov ecx, dword ptr [ecx + 0x38]
        R.sub((R.ecx >>> 0), R.m.u32(((R.eax + 0x38) | 0) >>> 0), 32); // 85d5c1: cmp ecx, dword ptr [eax + 0x38]
        if (!R.zf) { pc = 0x85d5ea; continue; } // 85d5c4: jne 0x85d5ea
        pc = 0x85d5c6; continue;
      case 0x85d5c6:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 85d5c6: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.35; // 85d5ca: fmul qword ptr [0x969588]
        pc = 0x85d5dc; continue; // 85d5d0: jmp 0x85d5dc
      case 0x85d5d2:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 85d5d2: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.5; // 85d5d6: fmul qword ptr [0x968940]
        pc = 0x85d5dc; continue;
      case 0x85d5dc:
        R.ftol(); // 85d5dc: call 0x945640
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 85d5e1: mov edx, dword ptr [ebp + 8]
        R.esi = ((R.eax >>> 0)) | 0; // 85d5e4: mov esi, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 85d5e6: mov dword ptr [esp + 0x14], esi
        pc = 0x85d5ea; continue;
      case 0x85d5ea:
        R.sub(R.m.u32(((R.ebx + 0xb3) | 0) >>> 0), (R.edi >>> 0), 32); // 85d5ea: cmp dword ptr [ebx + 0xb3], edi
        if (R.zf) { pc = 0x85d602; continue; } // 85d5f0: je 0x85d602
        pc = 0x85d5f2; continue;
      case 0x85d5f2:
        R.sub(R.m.u32(((R.ebx + 0xb7) | 0) >>> 0), (R.edi >>> 0), 32); // 85d5f2: cmp dword ptr [ebx + 0xb7], edi
        if (R.zf) { pc = 0x85d602; continue; } // 85d5f8: je 0x85d602
        pc = 0x85d5fa; continue;
      case 0x85d5fa:
        R.sub(R.m.u32(((R.ebx + 0xbb) | 0) >>> 0), (R.edi >>> 0), 32); // 85d5fa: cmp dword ptr [ebx + 0xbb], edi
        if (!R.zf) { pc = 0x85d618; continue; } // 85d600: jne 0x85d618
        pc = 0x85d602; continue;
      case 0x85d602:
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 85d602: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.35; // 85d606: fmul qword ptr [0x969588]
        R.ftol(); // 85d60c: call 0x945640
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 85d611: mov edx, dword ptr [ebp + 8]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 85d614: mov dword ptr [esp + 0x18], eax
        pc = 0x85d618; continue;
      case 0x85d618:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85d618: mov al, byte ptr [edx + 0x3c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 85d61b: test al, al
        if (!R.zf) { pc = 0x85d64c; continue; } // 85d61d: jne 0x85d64c
        pc = 0x85d61f; continue;
      case 0x85d61f:
        R.sub(R.m.u8(((R.edx + 0x3b) | 0) >>> 0), 0xff, 8); // 85d61f: cmp byte ptr [edx + 0x3b], 0xff
        if (R.zf) { pc = 0x85d64c; continue; } // 85d623: je 0x85d64c
        pc = 0x85d625; continue;
      case 0x85d625:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 85d625: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.05; // 85d629: fmul qword ptr [0x9689b8]
        R.ftol(); // 85d62f: call 0x945640
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 85d634: fild dword ptr [esp + 0x18]
        R.esi = ((R.eax >>> 0)) | 0; // 85d638: mov esi, eax
        R.st[0] = R.st[0] * 0.85; // 85d63a: fmul qword ptr [0x969520]
        R.ftol(); // 85d640: call 0x945640
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 85d645: mov edx, dword ptr [ebp + 8]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 85d648: mov dword ptr [esp + 0x18], eax
        pc = 0x85d64c; continue;
      case 0x85d64c:
        R.ecx = (R.m.u32(((R.edx + 0x14) | 0) >>> 0)) | 0; // 85d64c: mov ecx, dword ptr [edx + 0x14]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 85d64f: test ecx, ecx
        if (R.zf) { pc = 0x85d730; continue; } // 85d651: je 0x85d730
        pc = 0x85d657; continue;
      case 0x85d657:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 85d657: test edi, edi
        if (R.zf) { pc = 0x85d730; continue; } // 85d659: je 0x85d730
        pc = 0x85d65f; continue;
      case 0x85d65f:
        R.eax = (R.m.u32(((R.edi + 0x57) | 0) >>> 0)) | 0; // 85d65f: mov eax, dword ptr [edi + 0x57]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 85d662: cmp ecx, eax
        if (!R.zf) { pc = 0x85d730; continue; } // 85d664: jne 0x85d730
        pc = 0x85d66a; continue;
      case 0x85d66a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85d66a: mov cl, byte ptr [edi + 0x6d]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 85d66d: test cl, cl
        if (R.zf) { pc = 0x85d730; continue; } // 85d66f: je 0x85d730
        pc = 0x85d675; continue;
      case 0x85d675:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 85d675: mov ax, word ptr [eax + 0x69]
        R.sub(((R.eax >>> 0) & 0xffff), 0xc, 16); // 85d679: cmp ax, 0xc
        if (R.cLE) { pc = 0x85d6a3; continue; } // 85d67d: jle 0x85d6a3
        pc = 0x85d67f; continue;
      case 0x85d67f:
        R.eax = (R.add((R.eax >>> 0), 0xfffffff4, 32)) | 0; // 85d67f: add eax, -0xc
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 85d682: movsx eax, ax
        R.eax = (R.add((R.eax >>> 0), 0x3, 32)) | 0; // 85d685: add eax, 3
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 85d688: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 85d68b: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 85d68e: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 85d691: shl eax, 4
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 85d694: cmp esi, eax
        if (!R.cL) { pc = 0x85d730; continue; } // 85d696: jge 0x85d730
        pc = 0x85d69c; continue;
      case 0x85d69c:
        R.esi = ((R.eax >>> 0)) | 0; // 85d69c: mov esi, eax
        pc = 0x85d730; continue; // 85d69e: jmp 0x85d730
      case 0x85d6a3:
        R.sub(((R.eax >>> 0) & 0xffff), 0x8, 16); // 85d6a3: cmp ax, 8
        if (R.cLE) { pc = 0x85d6c8; continue; } // 85d6a7: jle 0x85d6c8
        pc = 0x85d6a9; continue;
      case 0x85d6a9:
        R.eax = (R.add((R.eax >>> 0), 0xfffffff8, 32)) | 0; // 85d6a9: add eax, -8
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 85d6ac: movsx eax, ax
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 85d6af: add eax, 4
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 85d6b2: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 85d6b5: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 85d6b8: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 85d6bb: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 85d6be: shl eax, 1
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 85d6c0: cmp esi, eax
        if (!R.cL) { pc = 0x85d730; continue; } // 85d6c2: jge 0x85d730
        pc = 0x85d6c4; continue;
      case 0x85d6c4:
        R.esi = ((R.eax >>> 0)) | 0; // 85d6c4: mov esi, eax
        pc = 0x85d730; continue; // 85d6c6: jmp 0x85d730
      case 0x85d6c8:
        R.sub(((R.eax >>> 0) & 0xffff), 0x4, 16); // 85d6c8: cmp ax, 4
        if (R.cLE) { pc = 0x85d6eb; continue; } // 85d6cc: jle 0x85d6eb
        pc = 0x85d6ce; continue;
      case 0x85d6ce:
        R.eax = (R.add((R.eax >>> 0), 0xfffffffc, 32)) | 0; // 85d6ce: add eax, -4
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 85d6d1: movsx eax, ax
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 85d6d4: add eax, 2
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 85d6d7: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 85d6da: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 85d6dd: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 85d6e0: shl eax, 2
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 85d6e3: cmp esi, eax
        if (!R.cL) { pc = 0x85d730; continue; } // 85d6e5: jge 0x85d730
        pc = 0x85d6e7; continue;
      case 0x85d6e7:
        R.esi = ((R.eax >>> 0)) | 0; // 85d6e7: mov esi, eax
        pc = 0x85d730; continue; // 85d6e9: jmp 0x85d730
      case 0x85d6eb:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 85d6eb: movsx eax, ax
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 85d6ee: lea ecx, [eax + eax*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 85d6f1: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 85d6f4: lea ecx, [ecx + ecx*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 85d6f7: shl ecx, 1
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 85d6f9: cmp esi, ecx
        if (!R.cL) { pc = 0x85d701; continue; } // 85d6fb: jge 0x85d701
        pc = 0x85d6fd; continue;
      case 0x85d6fd:
        R.esi = ((R.ecx >>> 0)) | 0; // 85d6fd: mov esi, ecx
        pc = 0x85d730; continue; // 85d6ff: jmp 0x85d730
      case 0x85d701:
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 85d701: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 85d704: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 85d707: lea eax, [eax + eax*4]
        R.edi = (((R.eax + R.eax * 4) | 0)) | 0; // 85d70a: lea edi, [eax + eax*4]
        R.edi = (R.shl((R.edi >>> 0), 0x2, 32)) | 0; // 85d70d: shl edi, 2
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 85d710: cmp esi, edi
        if (R.cLE) { pc = 0x85d730; continue; } // 85d712: jle 0x85d730
        pc = 0x85d714; continue;
      case 0x85d714:
        R.esi = (R.sub((R.esi >>> 0), (R.edi >>> 0), 32)) | 0; // 85d714: sub esi, edi
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.esi >>> 0)); // 85d716: mov dword ptr [esp + 0x28], esi
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 85d71a: fild dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * -0.2; // 85d71e: fmul qword ptr [0x968f30]
        R.ftol(); // 85d724: call 0x945640
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 85d729: mov edx, dword ptr [ebp + 8]
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 85d72c: sub edi, eax
        R.esi = ((R.edi >>> 0)) | 0; // 85d72e: mov esi, edi
        pc = 0x85d730; continue;
      case 0x85d730:
        R.ecx = (R.m.u32(((R.edx + 0x18) | 0) >>> 0)) | 0; // 85d730: mov ecx, dword ptr [edx + 0x18]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 85d733: test ecx, ecx
        if (R.zf) { pc = 0x85d762; continue; } // 85d735: je 0x85d762
        pc = 0x85d737; continue;
      case 0x85d737:
        R.eax = (R.m.u32(((R.ecx + 0x3c) | 0) >>> 0)) | 0; // 85d737: mov eax, dword ptr [ecx + 0x3c]
        R.edi = (0x5dc) | 0; // 85d73a: mov edi, 0x5dc
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 85d73f: cmp eax, edi
        if (!R.cL) { pc = 0x85d762; continue; } // 85d741: jge 0x85d762
        pc = 0x85d743; continue;
      case 0x85d743:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 85d743: movsx eax, byte ptr [esp + 0x12]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 85d748: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 85d74b: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 85d74e: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 85d751: shl eax, 3
        R.m.w32(((R.ecx + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 85d754: mov dword ptr [ecx + 0x3c], eax
        R.eax = (R.m.u32(((R.edx + 0x18) | 0) >>> 0)) | 0; // 85d757: mov eax, dword ptr [edx + 0x18]
        R.sub(R.m.u32(((R.eax + 0x3c) | 0) >>> 0), (R.edi >>> 0), 32); // 85d75a: cmp dword ptr [eax + 0x3c], edi
        if (!R.cL) { pc = 0x85d762; continue; } // 85d75d: jge 0x85d762
        pc = 0x85d75f; continue;
      case 0x85d75f:
        R.m.w32(((R.eax + 0x3c) | 0) >>> 0, (R.edi >>> 0)); // 85d75f: mov dword ptr [eax + 0x3c], edi
        pc = 0x85d762; continue;
      case 0x85d762:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 85d762: mov ecx, dword ptr [esp + 0x18]
        R.eax = (((R.ecx + R.esi) | 0)) | 0; // 85d766: lea eax, [ecx + esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85d769: test eax, eax
        if (R.zf) { pc = 0x85d837; continue; } // 85d76b: je 0x85d837
        pc = 0x85d771; continue;
      case 0x85d771:
        R.eax = (R.m.u32(((R.edx + 0x18) | 0) >>> 0)) | 0; // 85d771: mov eax, dword ptr [edx + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85d774: test eax, eax
        if (R.zf) { pc = 0x85d818; continue; } // 85d776: je 0x85d818
        pc = 0x85d77c; continue;
      case 0x85d77c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85d77c: mov cl, byte ptr [edx + 0x3c]
        R.edi = (R.m.u32(((R.eax + 0x3c) | 0) >>> 0)) | 0; // 85d77f: mov edi, dword ptr [eax + 0x3c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 85d782: test cl, cl
        if (!R.zf) { pc = 0x85d7ff; continue; } // 85d784: jne 0x85d7ff
        pc = 0x85d786; continue;
      case 0x85d786:
        R.ecx = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 85d786: mov ecx, dword ptr [edx + 0x20]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edi >>> 0)); // 85d789: mov dword ptr [esp + 0x28], edi
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 85d78d: fild dword ptr [esp + 0x28]
        R.m.wf64(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 85d791: fstp qword ptr [esp + 0x20]
        R.fpush(R.m.s32(((R.ecx + 0x73) | 0) >>> 0)); // 85d795: fild dword ptr [ecx + 0x73]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x30) | 0)); // 85d798: fmul qword ptr [esp + 0x30]
        R.st[0] = R.f64(((R.esp + 0x20) | 0)) - R.st[0]; // 85d79c: fsubr qword ptr [esp + 0x20]
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 85d7a0: fld qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.15; // 85d7a4: fmul qword ptr [0x968f20]
        R.m.wf64(((R.esp + 0x28) | 0) >>> 0, R.st[0]); R.fpop(); // 85d7aa: fstp qword ptr [esp + 0x28]
        R.fcom(R.st[0], R.f64(((R.esp + 0x28) | 0))); // 85d7ae: fcom qword ptr [esp + 0x28]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85d7b2: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 85d7b4: test ah, 1
        if (R.zf) { pc = 0x85d7bd; continue; } // 85d7b7: je 0x85d7bd
        pc = 0x85d7b9; continue;
      case 0x85d7b9:
        R.fpush(R.st[0]); // 85d7b9: fld st(0)
        pc = 0x85d7c1; continue; // 85d7bb: jmp 0x85d7c1
      case 0x85d7bd:
        R.fpush(R.f64(((R.esp + 0x28) | 0))); // 85d7bd: fld qword ptr [esp + 0x28]
        pc = 0x85d7c1; continue;
      case 0x85d7c1:
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 85d7c1: fld qword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.05; // 85d7c5: fmul qword ptr [0x967888]
        R.m.wf64(((R.esp + 0x20) | 0) >>> 0, R.st[0]); // 85d7cb: fst qword ptr [esp + 0x20]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 85d7cf: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85d7d1: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 85d7d3: test ah, 0x41
        R.fpop(); // 85d7d6: fstp st(0)
        if (!R.zf) { pc = 0x85d7e7; continue; } // 85d7d8: jne 0x85d7e7
        pc = 0x85d7da; continue;
      case 0x85d7da:
        R.fpop(); // 85d7da: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x20) | 0))); // 85d7dc: fld qword ptr [esp + 0x20]
        R.ftol(); // 85d7e0: call 0x945640
        pc = 0x85d806; continue; // 85d7e5: jmp 0x85d806
      case 0x85d7e7:
        R.fcom(R.st[0], R.f64(((R.esp + 0x28) | 0))); // 85d7e7: fcom qword ptr [esp + 0x28]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 85d7eb: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 85d7ed: test ah, 1
        if (!R.zf) { pc = 0x85d7f8; continue; } // 85d7f0: jne 0x85d7f8
        pc = 0x85d7f2; continue;
      case 0x85d7f2:
        R.fpop(); // 85d7f2: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x28) | 0))); // 85d7f4: fld qword ptr [esp + 0x28]
        pc = 0x85d7f8; continue;
      case 0x85d7f8:
        R.ftol(); // 85d7f8: call 0x945640
        pc = 0x85d806; continue; // 85d7fd: jmp 0x85d806
      case 0x85d7ff:
        R.eax = ((R.edi >>> 0)) | 0; // 85d7ff: mov eax, edi
        R.edx = R.eax < 0 ? -1 : 0; // 85d801: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 85d802: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 85d804: sar eax, 1
        pc = 0x85d806; continue;
      case 0x85d806:
        R.ecx = ((R.edi >>> 0)) | 0; // 85d806: mov ecx, edi
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 85d808: sub ecx, eax
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 85d80a: cmp esi, ecx
        if (R.cLE) { pc = 0x85d810; continue; } // 85d80c: jle 0x85d810
        pc = 0x85d80e; continue;
      case 0x85d80e:
        R.esi = ((R.ecx >>> 0)) | 0; // 85d80e: mov esi, ecx
        pc = 0x85d810; continue;
      case 0x85d810:
        R.sub(R.m.u32(((R.esp + 0x18) | 0) >>> 0), (R.eax >>> 0), 32); // 85d810: cmp dword ptr [esp + 0x18], eax
        if (R.cLE) { pc = 0x85d850; continue; } // 85d814: jle 0x85d850
        pc = 0x85d816; continue;
      case 0x85d816:
        pc = 0x85d84c; continue; // 85d816: jmp 0x85d84c
      case 0x85d818:
        R.sub((R.esi >>> 0), 0x9c40, 32); // 85d818: cmp esi, 0x9c40
        if (R.cLE) { pc = 0x85d825; continue; } // 85d81e: jle 0x85d825
        pc = 0x85d820; continue;
      case 0x85d820:
        R.esi = (0x9c40) | 0; // 85d820: mov esi, 0x9c40
        pc = 0x85d825; continue;
      case 0x85d825:
        R.sub((R.ecx >>> 0), 0x61a8, 32); // 85d825: cmp ecx, 0x61a8
        if (R.cLE) { pc = 0x85d850; continue; } // 85d82b: jle 0x85d850
        pc = 0x85d82d; continue;
      case 0x85d82d:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x61a8); // 85d82d: mov dword ptr [esp + 0x18], 0x61a8
        pc = 0x85d850; continue; // 85d835: jmp 0x85d850
      case 0x85d837:
        R.push(0x32); // 85d837: push 0x32
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 85d839: call 0x90cfc0
        R.esi = ((R.eax >>> 0)) | 0; // 85d83e: mov esi, eax
        R.push(0xf); // 85d840: push 0xf
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 85d842: inc esi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 85d843: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 85d848: add esp, 8
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 85d84b: inc eax
        pc = 0x85d84c; continue;
      case 0x85d84c:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 85d84c: mov dword ptr [esp + 0x18], eax
        pc = 0x85d850; continue;
      case 0x85d850:
        R.push(0x32); // 85d850: push 0x32
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 85d852: call 0x90cfc0
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 85d857: mov edi, dword ptr [esp + 0x1c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 85d85b: add esp, 4
        R.ecx = (((R.edi + R.esi) | 0)) | 0; // 85d85e: lea ecx, [edi + esi]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 85d861: sub ecx, eax
        if (!R.sf) { pc = 0x85d877; continue; } // 85d863: jns 0x85d877
        pc = 0x85d865; continue;
      case 0x85d865:
        R.push(0x96); // 85d865: push 0x96
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 85d86a: call 0x90cfc0
        R.ecx = ((R.eax >>> 0)) | 0; // 85d86f: mov ecx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 85d871: add esp, 4
        R.ecx = (R.add((R.ecx >>> 0), 0x2d, 32)) | 0; // 85d874: add ecx, 0x2d
        pc = 0x85d877; continue;
      case 0x85d877:
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 85d877: mov eax, dword ptr [ebp + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85d87a: test eax, eax
        if (R.zf) { pc = 0x85d886; continue; } // 85d87c: je 0x85d886
        pc = 0x85d87e; continue;
      case 0x85d87e:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ecx >>> 0)); // 85d87e: mov dword ptr [eax], ecx
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.esi >>> 0)); // 85d880: mov dword ptr [eax + 4], esi
        R.m.w32(((R.eax + 0x8) | 0) >>> 0, (R.edi >>> 0)); // 85d883: mov dword ptr [eax + 8], edi
        pc = 0x85d886; continue;
      case 0x85d886:
        R.edi = (R.pop()) | 0; // 85d886: pop edi
        R.esi = (R.pop()) | 0; // 85d887: pop esi
        R.eax = ((R.ecx >>> 0)) | 0; // 85d888: mov eax, ecx
        R.ebx = (R.pop()) | 0; // 85d88a: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 85d88b: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 85d88d: pop ebp
        return R.ret(2); // 85d88e: ret 8
      default: throw new Error(`f_85cba0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
