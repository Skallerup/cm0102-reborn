// 0x713e90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6cb6c0=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_713e90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x713e90;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x713e90:
        R.push((R.ebx >>> 0)); // 713e90: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 713e91: mov ebx, dword ptr [esp + 0x20]
        R.push((R.esi >>> 0)); // 713e95: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 713e96: mov esi, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 713e98: mov cx, word ptr [esp + 0xc]
        R.push((R.edi >>> 0)); // 713e9d: push edi
        R.sub(((R.ecx >>> 0) & 0xffff), 0x5b, 16); // 713e9e: cmp cx, 0x5b
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 713ea2: mov al, 2
        R.m.w16(((R.ebx) | 0) >>> 0, 0x0); // 713ea4: mov word ptr [ebx], 0
        if (R.zf) { pc = 0x713fba; continue; } // 713ea9: je 0x713fba
        pc = 0x713eaf; continue;
      case 0x713eaf:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x5c, 16); // 713eaf: cmp cx, 0x5c
        if (R.zf) { pc = 0x713fba; continue; } // 713eb3: je 0x713fba
        pc = 0x713eb9; continue;
      case 0x713eb9:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x3d, 16); // 713eb9: cmp cx, 0x3d
        if (R.zf) { pc = 0x713fba; continue; } // 713ebd: je 0x713fba
        pc = 0x713ec3; continue;
      case 0x713ec3:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x36, 16); // 713ec3: cmp cx, 0x36
        if (R.zf) { pc = 0x713fba; continue; } // 713ec7: je 0x713fba
        pc = 0x713ecd; continue;
      case 0x713ecd:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x34, 16); // 713ecd: cmp cx, 0x34
        if (R.zf) { pc = 0x713fba; continue; } // 713ed1: je 0x713fba
        pc = 0x713ed7; continue;
      case 0x713ed7:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x37, 16); // 713ed7: cmp cx, 0x37
        if (R.zf) { pc = 0x713fba; continue; } // 713edb: je 0x713fba
        pc = 0x713ee1; continue;
      case 0x713ee1:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x5a, 16); // 713ee1: cmp cx, 0x5a
        if (R.zf) { pc = 0x713fba; continue; } // 713ee5: je 0x713fba
        pc = 0x713eeb; continue;
      case 0x713eeb:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x33, 16); // 713eeb: cmp cx, 0x33
        if (R.zf) { pc = 0x713fba; continue; } // 713eef: je 0x713fba
        pc = 0x713ef5; continue;
      case 0x713ef5:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x35, 16); // 713ef5: cmp cx, 0x35
        if (R.zf) { pc = 0x713fba; continue; } // 713ef9: je 0x713fba
        pc = 0x713eff; continue;
      case 0x713eff:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x39, 16); // 713eff: cmp cx, 0x39
        if (R.zf) { pc = 0x713fba; continue; } // 713f03: je 0x713fba
        pc = 0x713f09; continue;
      case 0x713f09:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x3, 16); // 713f09: cmp cx, 3
        if (R.zf) { pc = 0x713fba; continue; } // 713f0d: je 0x713fba
        pc = 0x713f13; continue;
      case 0x713f13:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 713f13: mov eax, dword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 713f17: mov ecx, dword ptr [esp + 0x1c]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 713f1b: mov edx, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 713f1f: push eax
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 713f20: mov eax, dword ptr [esp + 0x18]
        R.push((R.ecx >>> 0)); // 713f24: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 713f25: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 713f2b: push edx
        R.push((R.eax >>> 0)); // 713f2c: push eax
        R.call(0x6cb6c0, { n: 4, thisEcx: true, calleeClean: true }); // 713f2d: call 0x6cb6c0
        R.eax = ((R.eax & 0xffff0000) | (((R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + 0x19a) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 713f32: sub ax, word ptr [esi + 0x19a]
        R.edx = ((R.eax >>> 0)) | 0; // 713f39: mov edx, eax
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 713f3b: test dx, dx
        R.eax = ((R.eax & 0xffffff00) | (((!R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 713f3e: setge al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 713f41: dec eax
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 713f42: and al, 0xfe
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 713f44: inc eax
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 713f45: movsx cx, al
        R.eax = ((R.ecx >>> 0)) | 0; // 713f49: mov eax, ecx
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 713f4b: imul eax, edx
        R.sub(((R.eax >>> 0) & 0xffff), 0xb4, 16); // 713f4e: cmp ax, 0xb4
        if (R.cLE) { pc = 0x713f5d; continue; } // 713f52: jle 0x713f5d
        pc = 0x713f54; continue;
      case 0x713f54:
        R.edx = (0x168) | 0; // 713f54: mov edx, 0x168
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 713f59: sub edx, eax
        R.eax = ((R.edx >>> 0)) | 0; // 713f5b: mov eax, edx
        pc = 0x713f5d; continue;
      case 0x713f5d:
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 713f5d: fld dword ptr [esp + 0x24]
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 713f61: imul ecx, eax
        R.st[0] = R.st[0] * 18.0; // 713f64: fmul dword ptr [0x96d84c]
        R.st[0] = R.st[0] - R.f32(((R.esi + 0xe5) | 0)); // 713f6a: fsub dword ptr [esi + 0xe5]
        R.st[0] = 90.0 - R.st[0]; // 713f70: fsubr dword ptr [0x96d848]
        R.edi = ((R.ecx >>> 0)) | 0; // 713f76: mov edi, ecx
        R.ftol(); // 713f78: call 0x945640
        R.ecx = ((R.eax >>> 0)) | 0; // 713f7d: mov ecx, eax
        R.ecx = (R.neg((R.ecx >>> 0), 32)) | 0; // 713f7f: neg ecx
        R.sub(((R.edi >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 713f81: cmp di, ax
        if (!R.cLE) { pc = 0x713f94; continue; } // 713f84: jg 0x713f94
        pc = 0x713f86; continue;
      case 0x713f86:
        R.sub(((R.edi >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 713f86: cmp di, cx
        if (R.cL) { pc = 0x713fa0; continue; } // 713f89: jl 0x713fa0
        pc = 0x713f8b; continue;
      case 0x713f8b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 713f8b: mov al, byte ptr [esi + 0x2c]
        R.edi = (R.pop()) | 0; // 713f8e: pop edi
        R.esi = (R.pop()) | 0; // 713f8f: pop esi
        R.ebx = (R.pop()) | 0; // 713f90: pop ebx
        return R.ret(7); // 713f91: ret 0x1c
      case 0x713f94:
        R.ecx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 713f94: mov ecx, dword ptr [esi + 0x6d]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 713f97: xor al, al
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x30) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 713f99: movsx dx, byte ptr [ecx + 0x30]
        pc = 0x713faa; continue; // 713f9e: jmp 0x713faa
      case 0x713fa0:
        R.edx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 713fa0: mov edx, dword ptr [esi + 0x6d]
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 713fa3: mov al, 1
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.edx + 0x3b) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 713fa5: movsx dx, byte ptr [edx + 0x3b]
        pc = 0x713faa; continue;
      case 0x713faa:
        R.ecx = (0x14) | 0; // 713faa: mov ecx, 0x14
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 713faf: sub ecx, edx
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 713fb1: lea ecx, [ecx + ecx*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 713fb4: shl ecx, 2
        R.m.w16(((R.ebx) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 713fb7: mov word ptr [ebx], cx
        pc = 0x713fba; continue;
      case 0x713fba:
        R.edi = (R.pop()) | 0; // 713fba: pop edi
        R.esi = (R.pop()) | 0; // 713fbb: pop esi
        R.ebx = (R.pop()) | 0; // 713fbc: pop ebx
        return R.ret(7); // 713fbd: ret 0x1c
      default: throw new Error(`f_713e90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
