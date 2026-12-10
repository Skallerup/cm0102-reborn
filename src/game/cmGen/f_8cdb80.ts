// 0x8cdb80 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 696b10=4tc, 8e7b50=5tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8cdb80(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8cdb80;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8cdb80:
        R.push((R.esi >>> 0)); // 8cdb80: push esi
        R.esi = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 8cdb81: mov esi, dword ptr [esp + 8]
        R.push((R.edi >>> 0)); // 8cdb85: push edi
        R.push(0x1); // 8cdb86: push 1
        R.push(0x0); // 8cdb88: push 0
        R.push(0x1); // 8cdb8a: push 1
        R.push(0x0); // 8cdb8c: push 0
        R.push(0x0); // 8cdb8e: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 8cdb90: mov ecx, esi
        R.call(0x8e7b50, { n: 5, thisEcx: true, calleeClean: true }); // 8cdb92: call 0x8e7b50
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8cdb97: mov edi, dword ptr [esp + 0x18]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8cdb9b: test esi, esi
        if (R.zf) { pc = 0x8cdbca; continue; } // 8cdb9d: je 0x8cdbca
        pc = 0x8cdb9f; continue;
      case 0x8cdb9f:
        R.esi = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8cdb9f: mov esi, dword ptr [esi + 4]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8cdba2: test esi, esi
        if (R.zf) { pc = 0x8cdbac; continue; } // 8cdba4: je 0x8cdbac
        pc = 0x8cdba6; continue;
      case 0x8cdba6:
        R.sub(R.m.u16(((R.esi) | 0) >>> 0), 0x0, 16); // 8cdba6: cmp word ptr [esi], 0
        if (!R.zf) { pc = 0x8cdbca; continue; } // 8cdbaa: jne 0x8cdbca
        pc = 0x8cdbac; continue;
      case 0x8cdbac:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8cdbac: mov ecx, dword ptr [esp + 0x1c]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8cdbb0: mov edx, dword ptr [esp + 0x10]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 8cdbb4: cmp ecx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 8cdbb6: sete dl
        R.push((R.edx >>> 0)); // 8cdbb9: push edx
        R.push((R.eax >>> 0)); // 8cdbba: push eax
        R.push((R.ecx >>> 0)); // 8cdbbb: push ecx
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 8cdbbc: mov ecx, dword ptr [0xb67a44]
        R.push((R.edi >>> 0)); // 8cdbc2: push edi
        R.call(0x696b10, { n: 4, thisEcx: true, calleeClean: true }); // 8cdbc3: call 0x696b10
        pc = 0x8cdbcc; continue; // 8cdbc8: jmp 0x8cdbcc
      case 0x8cdbca:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8cdbca: xor eax, eax
        pc = 0x8cdbcc; continue;
      case 0x8cdbcc:
        R.logic(((R.eax >>> 8) & 0xff) & 0x20, 8); // 8cdbcc: test ah, 0x20
        if (R.zf) { pc = 0x8cdc42; continue; } // 8cdbcf: je 0x8cdc42
        pc = 0x8cdbd1; continue;
      case 0x8cdbd1:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8cdbd1: mov eax, dword ptr [esp + 0x20]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cdbd5: test eax, eax
        if (R.zf) { pc = 0x8cdbde; continue; } // 8cdbd7: je 0x8cdbde
        pc = 0x8cdbd9; continue;
      case 0x8cdbd9:
        R.m.w16(((R.eax) | 0) >>> 0, 0x24); // 8cdbd9: mov word ptr [eax], 0x24
        pc = 0x8cdbde; continue;
      case 0x8cdbde:
        R.esi = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 8cdbde: mov esi, dword ptr [edi + 0x61]
        R.eax = (((R.m.u16(((R.esi + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 8cdbe1: movsx eax, word ptr [esi + 0xb]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 8cdbe5: mov dword ptr [esp + 0x20], eax
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 8cdbe9: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.9; // 8cdbed: fmul qword ptr [0x9689d8]
        R.ftol(); // 8cdbf3: call 0x945640
        R.m.w16(((R.esi + 0xb) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 8cdbf8: mov word ptr [esi + 0xb], ax
        R.esi = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 8cdbfc: mov esi, dword ptr [edi + 0x61]
        R.ecx = (((R.m.u16(((R.esi + 0x9) | 0) >>> 0)) << 16 >> 16)) | 0; // 8cdbff: movsx ecx, word ptr [esi + 9]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 8cdc03: mov dword ptr [esp + 0x20], ecx
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 8cdc07: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.9; // 8cdc0b: fmul qword ptr [0x9689d8]
        R.ftol(); // 8cdc11: call 0x945640
        R.m.w16(((R.esi + 0x9) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 8cdc16: mov word ptr [esi + 9], ax
        R.esi = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 8cdc1a: mov esi, dword ptr [edi + 0x61]
        R.edx = (((R.m.u16(((R.esi + 0xd) | 0) >>> 0)) << 16 >> 16)) | 0; // 8cdc1d: movsx edx, word ptr [esi + 0xd]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 8cdc21: mov dword ptr [esp + 0x20], edx
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 8cdc25: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.9; // 8cdc29: fmul qword ptr [0x9689d8]
        R.ftol(); // 8cdc2f: call 0x945640
        R.m.w16(((R.esi + 0xd) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 8cdc34: mov word ptr [esi + 0xd], ax
        R.edi = (R.pop()) | 0; // 8cdc38: pop edi
        R.eax = (0x1) | 0; // 8cdc39: mov eax, 1
        R.esi = (R.pop()) | 0; // 8cdc3e: pop esi
        return R.ret(6); // 8cdc3f: ret 0x18
      case 0x8cdc42:
        R.logic(((R.eax >>> 8) & 0xff) & 0x8, 8); // 8cdc42: test ah, 8
        if (R.zf) { pc = 0x8cdc5e; continue; } // 8cdc45: je 0x8cdc5e
        pc = 0x8cdc47; continue;
      case 0x8cdc47:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8cdc47: mov eax, dword ptr [esp + 0x20]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cdc4b: test eax, eax
        if (R.zf) { pc = 0x8cdc54; continue; } // 8cdc4d: je 0x8cdc54
        pc = 0x8cdc4f; continue;
      case 0x8cdc4f:
        R.m.w16(((R.eax) | 0) >>> 0, 0x17); // 8cdc4f: mov word ptr [eax], 0x17
        pc = 0x8cdc54; continue;
      case 0x8cdc54:
        R.edi = (R.pop()) | 0; // 8cdc54: pop edi
        R.eax = (0x1) | 0; // 8cdc55: mov eax, 1
        R.esi = (R.pop()) | 0; // 8cdc5a: pop esi
        return R.ret(6); // 8cdc5b: ret 0x18
      case 0x8cdc5e:
        R.logic(((R.eax >>> 8) & 0xff) & 0x2, 8); // 8cdc5e: test ah, 2
        if (R.zf) { pc = 0x8cdc7a; continue; } // 8cdc61: je 0x8cdc7a
        pc = 0x8cdc63; continue;
      case 0x8cdc63:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8cdc63: mov eax, dword ptr [esp + 0x20]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cdc67: test eax, eax
        if (R.zf) { pc = 0x8cdc70; continue; } // 8cdc69: je 0x8cdc70
        pc = 0x8cdc6b; continue;
      case 0x8cdc6b:
        R.m.w16(((R.eax) | 0) >>> 0, 0x18); // 8cdc6b: mov word ptr [eax], 0x18
        pc = 0x8cdc70; continue;
      case 0x8cdc70:
        R.edi = (R.pop()) | 0; // 8cdc70: pop edi
        R.eax = (0x1) | 0; // 8cdc71: mov eax, 1
        R.esi = (R.pop()) | 0; // 8cdc76: pop esi
        return R.ret(6); // 8cdc77: ret 0x18
      case 0x8cdc7a:
        R.edi = (R.pop()) | 0; // 8cdc7a: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8cdc7b: xor eax, eax
        R.esi = (R.pop()) | 0; // 8cdc7d: pop esi
        return R.ret(6); // 8cdc7e: ret 0x18
      default: throw new Error(`f_8cdb80: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
