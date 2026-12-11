// 0x6f9f90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6cb9b0=3c, 6cbc00=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6f9f90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6f9f90;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6f9f90:
        R.push((R.ebx >>> 0)); // 6f9f90: push ebx
        R.push((R.ebp >>> 0)); // 6f9f91: push ebp
        R.push((R.esi >>> 0)); // 6f9f92: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6f9f93: mov esi, ecx
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6f9f95: mov ecx, dword ptr [esp + 0x10]
        R.push((R.edi >>> 0)); // 6f9f99: push edi
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9f9a: mov al, byte ptr [esi + 0x102]
        R.edx = ((R.edx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6f9fa0: mov dl, cl
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6f9fa2: sub dl, al
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9fa4: mov bl, byte ptr [esi + 0x103]
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f9faa: movsx eax, dl
        R.edi = (((R.eax + R.eax * 2) | 0)) | 0; // 6f9fad: lea edi, [eax + eax*2]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6f9fb0: mov eax, dword ptr [esp + 0x18]
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6f9fb4: mov dl, al
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6f9fb6: sub dl, bl
        R.edx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f9fb8: movsx edx, dl
        R.edx = (((R.edx + R.edi * 8) | 0)) | 0; // 6f9fbb: lea edx, [edx + edi*8]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.edx * 2 + 0xb67c30) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f9fbe: mov bp, word ptr [edx*2 + 0xb67c30]
        R.sub(R.m.u16(((R.esi + 0x19a) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 6f9fc6: cmp word ptr [esi + 0x19a], bp
        if (!R.zf) { pc = 0x6f9fd8; continue; } // 6f9fcd: jne 0x6f9fd8
        pc = 0x6f9fcf; continue;
      case 0x6f9fcf:
        R.edi = (R.pop()) | 0; // 6f9fcf: pop edi
        R.esi = (R.pop()) | 0; // 6f9fd0: pop esi
        R.ebp = (R.pop()) | 0; // 6f9fd1: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6f9fd2: mov al, 1
        R.ebx = (R.pop()) | 0; // 6f9fd4: pop ebx
        return R.ret(6); // 6f9fd5: ret 0x18
      case 0x6f9fd8:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9fd8: mov dl, byte ptr [esp + 0x1c]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f9fdc: test dl, dl
        if (R.zf) { pc = 0x6fa0b6; continue; } // 6f9fde: je 0x6fa0b6
        pc = 0x6f9fe4; continue;
      case 0x6f9fe4:
        R.push((R.eax >>> 0)); // 6f9fe4: push eax
        R.push((R.ecx >>> 0)); // 6f9fe5: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f9fe6: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 6f9fec: push esi
        R.call(0x6cb9b0, { n: 3, thisEcx: false, calleeClean: true }); // 6f9fed: call 0x6cb9b0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f9ff2: test al, al
        R.eax = (((R.m.u8(((R.esi + 0x10b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f9ff4: movsx eax, byte ptr [esi + 0x10b]
        if (R.zf) { pc = 0x6fa01c; continue; } // 6f9ffb: je 0x6fa01c
        pc = 0x6f9ffd; continue;
      case 0x6f9ffd:
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 6f9ffd: shl eax, 2
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 6fa000: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6fa004: fild dword ptr [esp + 0x1c]
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 6fa008: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 10.0; // 6fa00c: fmul dword ptr [0x968a78]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6fa012: faddp st(1)
        R.st[0] = R.st[0] + 60.0; // 6fa014: fadd dword ptr [0x96d7b0]
        pc = 0x6fa039; continue; // 6fa01a: jmp 0x6fa039
      case 0x6fa01c:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6fa01c: lea ecx, [eax + eax*4]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 6fa01f: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6fa023: fild dword ptr [esp + 0x1c]
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 6fa027: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 10.0; // 6fa02b: fmul dword ptr [0x968a78]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6fa031: faddp st(1)
        R.st[0] = R.st[0] + 40.0; // 6fa033: fadd dword ptr [0x96d664]
        pc = 0x6fa039; continue;
      case 0x6fa039:
        R.ftol(); // 6fa039: call 0x945640
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa03e: mov bl, byte ptr [esi + 0x103]
        R.edi = ((R.eax >>> 0)) | 0; // 6fa044: mov edi, eax
        R.edx = (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fa046: movsx edx, byte ptr [esp + 0x18]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fa04b: movsx eax, bl
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6fa04e: sub eax, edx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa050: mov cl, byte ptr [esi + 0x102]
        R.edx = R.eax < 0 ? -1 : 0; // 6fa056: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6fa057: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6fa059: sub eax, edx
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fa05b: movsx eax, al
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6fa05e: lea edx, [eax + eax*8]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fa061: movsx eax, cl
        R.ecx = (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fa064: movsx ecx, byte ptr [esp + 0x14]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6fa069: sub eax, ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6fa06b: mov dword ptr [esp + 0x1c], edx
        R.edx = R.eax < 0 ? -1 : 0; // 6fa06f: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6fa070: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6fa072: sub eax, edx
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fa074: movsx edx, al
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6fa077: mov eax, dword ptr [esp + 0x1c]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6fa07b: add eax, edx
        R.fpush(R.f32(((R.eax * 4 + 0xa15e44) | 0))); // 6fa07d: fld dword ptr [eax*4 + 0xa15e44]
        R.st[0] = R.st[0] - R.f32(((R.esp + 0x24) | 0)); // 6fa084: fsub dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 20.0; // 6fa088: fmul dword ptr [0x96afb0]
        R.st[0] = R.st[0] - 50.0; // 6fa08e: fsub dword ptr [0x969560]
        R.ftol(); // 6fa094: call 0x945640
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6fa099: sub edi, eax
        R.sub(((R.edi >>> 0) & 0xffff), 0x1e, 16); // 6fa09b: cmp di, 0x1e
        if (!R.cL) { pc = 0x6fa0a8; continue; } // 6fa09f: jge 0x6fa0a8
        pc = 0x6fa0a1; continue;
      case 0x6fa0a1:
        R.edi = (0x1e) | 0; // 6fa0a1: mov edi, 0x1e
        pc = 0x6fa0bb; continue; // 6fa0a6: jmp 0x6fa0bb
      case 0x6fa0a8:
        R.sub(((R.edi >>> 0) & 0xffff), 0x87, 16); // 6fa0a8: cmp di, 0x87
        if (R.cLE) { pc = 0x6fa0bb; continue; } // 6fa0ad: jle 0x6fa0bb
        pc = 0x6fa0af; continue;
      case 0x6fa0af:
        R.edi = (0x87) | 0; // 6fa0af: mov edi, 0x87
        pc = 0x6fa0bb; continue; // 6fa0b4: jmp 0x6fa0bb
      case 0x6fa0b6:
        R.edi = (0x4b) | 0; // 6fa0b6: mov edi, 0x4b
        pc = 0x6fa0bb; continue;
      case 0x6fa0bb:
        R.eax = (((R.m.u16(((R.esi + 0x19a) | 0) >>> 0)) << 16 >> 16)) | 0; // 6fa0bb: movsx eax, word ptr [esi + 0x19a]
        R.ecx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6fa0c2: movsx ecx, bp
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6fa0c5: sub eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 6fa0c7: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6fa0c8: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6fa0ca: sub eax, edx
        R.sub(((R.eax >>> 0) & 0xffff), 0xb4, 16); // 6fa0cc: cmp ax, 0xb4
        if (R.cLE) { pc = 0x6fa0db; continue; } // 6fa0d0: jle 0x6fa0db
        pc = 0x6fa0d2; continue;
      case 0x6fa0d2:
        R.edx = (0x168) | 0; // 6fa0d2: mov edx, 0x168
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6fa0d7: sub edx, eax
        R.eax = ((R.edx >>> 0)) | 0; // 6fa0d9: mov eax, edx
        pc = 0x6fa0db; continue;
      case 0x6fa0db:
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 6fa0db: cmp ax, di
        if (!R.cL) { pc = 0x6fa12e; continue; } // 6fa0de: jge 0x6fa12e
        pc = 0x6fa0e0; continue;
      case 0x6fa0e0:
        R.edi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6fa0e0: mov edi, dword ptr [esp + 0x28]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6fa0e4: test edi, edi
        if (R.zf) { pc = 0x6fa125; continue; } // 6fa0e6: je 0x6fa125
        pc = 0x6fa0e8; continue;
      case 0x6fa0e8:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6fa0e8: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6fa0ec: mov ecx, dword ptr [esp + 0x14]
        R.push((R.eax >>> 0)); // 6fa0f0: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa0f1: mov al, byte ptr [esi + 0x102]
        R.push((R.ecx >>> 0)); // 6fa0f7: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fa0f8: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.ebx >>> 0)); // 6fa0fe: push ebx
        R.push((R.eax >>> 0)); // 6fa0ff: push eax
        R.call(0x6cbc00, { n: 4, thisEcx: true, calleeClean: true }); // 6fa100: call 0x6cbc00
        R.m.w8(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6fa105: mov byte ptr [edi], al
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x10b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fa107: mov bl, byte ptr [esi + 0x10b]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fa10d: movsx eax, al
        R.edx = ((R.eax >>> 0)) | 0; // 6fa110: mov edx, eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 6fa112: imul edx, eax
        R.push((R.edx >>> 0)); // 6fa115: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fa116: call 0x90cfc0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fa11b: movsx ecx, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fa11e: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6fa121: cmp ecx, eax
        if (R.cL) { pc = 0x6fa12e; continue; } // 6fa123: jl 0x6fa12e
        pc = 0x6fa125; continue;
      case 0x6fa125:
        R.edi = (R.pop()) | 0; // 6fa125: pop edi
        R.esi = (R.pop()) | 0; // 6fa126: pop esi
        R.ebp = (R.pop()) | 0; // 6fa127: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6fa128: mov al, 1
        R.ebx = (R.pop()) | 0; // 6fa12a: pop ebx
        return R.ret(6); // 6fa12b: ret 0x18
      case 0x6fa12e:
        R.edi = (R.pop()) | 0; // 6fa12e: pop edi
        R.esi = (R.pop()) | 0; // 6fa12f: pop esi
        R.ebp = (R.pop()) | 0; // 6fa130: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fa131: xor al, al
        R.ebx = (R.pop()) | 0; // 6fa133: pop ebx
        return R.ret(6); // 6fa134: ret 0x18
      default: throw new Error(`f_6f9f90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
