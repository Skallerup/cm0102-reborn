// 0x58ccb0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4afd80=2, 53b3d0=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_58ccb0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x58ccb0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x58ccb0:
        R.esp = (R.sub((R.esp >>> 0), 0x20, 32)) | 0; // 58ccb0: sub esp, 0x20
        R.eax = (R.m.u32(((0x9cf260) | 0) >>> 0)) | 0; // 58ccb3: mov eax, dword ptr [0x9cf260]
        R.edx = (R.m.u32(((0x9cf360) | 0) >>> 0)) | 0; // 58ccb8: mov edx, dword ptr [0x9cf360]
        R.m.w32(((R.esp) | 0) >>> 0, (R.eax >>> 0)); // 58ccbe: mov dword ptr [esp], eax
        R.eax = (R.m.u32(((0x9cf488) | 0) >>> 0)) | 0; // 58ccc2: mov eax, dword ptr [0x9cf488]
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 58ccc7: mov dword ptr [esp + 8], eax
        R.eax = (R.m.u32(((0x9cf224) | 0) >>> 0)) | 0; // 58cccb: mov eax, dword ptr [0x9cf224]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 58ccd0: mov dword ptr [esp + 0x14], eax
        R.eax = (R.m.u32(((0x9cf300) | 0) >>> 0)) | 0; // 58ccd4: mov eax, dword ptr [0x9cf300]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 58ccd9: mov dword ptr [esp + 0x18], eax
        R.eax = (R.m.u32(((0x9cf314) | 0) >>> 0)) | 0; // 58ccdd: mov eax, dword ptr [0x9cf314]
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 58cce2: mov dword ptr [esp + 4], edx
        R.edx = (R.m.u32(((0x9cf218) | 0) >>> 0)) | 0; // 58cce6: mov edx, dword ptr [0x9cf218]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 58ccec: mov dword ptr [esp + 0x1c], eax
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 58ccf0: mov eax, dword ptr [esp + 0x24]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 58ccf4: mov dword ptr [esp + 0xc], edx
        R.edx = (R.m.u32(((0x9cf4f8) | 0) >>> 0)) | 0; // 58ccf8: mov edx, dword ptr [0x9cf4f8]
        R.push((R.ebx >>> 0)); // 58ccfe: push ebx
        R.push((R.esi >>> 0)); // 58ccff: push esi
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 58cd00: cmp eax, -1
        R.push((R.edi >>> 0)); // 58cd03: push edi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 58cd04: mov dword ptr [esp + 0x1c], edx
        if (!R.zf) { pc = 0x58cdc3; continue; } // 58cd08: jne 0x58cdc3
        pc = 0x58cd0e; continue;
      case 0x58cd0e:
        R.eax = (R.m.u32(((0x9cf280) | 0) >>> 0)) | 0; // 58cd0e: mov eax, dword ptr [0x9cf280]
        R.sub(R.m.u16(((R.ecx + 0x40) | 0) >>> 0), 0x7d2, 16); // 58cd13: cmp word ptr [ecx + 0x40], 0x7d2
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.esp + 0x38) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 58cd19: mov si, word ptr [esp + 0x38]
        R.edi = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 58cd1e: mov edi, dword ptr [esp + 0x34]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 58cd22: mov dword ptr [esp + 0xc], edx
        R.edx = (R.m.u32(((0x9cf3d0) | 0) >>> 0)) | 0; // 58cd26: mov edx, dword ptr [0x9cf3d0]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 58cd2c: mov dword ptr [esp + 0x14], edx
        R.edx = (R.m.u32(((0x9cf368) | 0) >>> 0)) | 0; // 58cd30: mov edx, dword ptr [0x9cf368]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 58cd36: mov dword ptr [esp + 0x10], eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 58cd3a: mov dword ptr [esp + 0x18], edx
        if (!R.cL) { pc = 0x58cd7c; continue; } // 58cd3e: jge 0x58cd7c
        pc = 0x58cd40; continue;
      case 0x58cd40:
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 58cd40: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 58cd46: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 58cd49: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 58cd4c: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 58cd4e: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 58cd51: push eax
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 58cd52: call 0x53b3d0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 58cd57: add esp, 4
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 58cd5a: xor ecx, ecx
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 58cd5c: test si, si
        if (R.cLE) { pc = 0x58ce88; continue; } // 58cd5f: jle 0x58ce88
        pc = 0x58cd65; continue;
      case 0x58cd65:
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 58cd65: movsx edx, cx
        R.sub(R.m.u32(((R.edi + R.edx * 4) | 0) >>> 0), (R.eax >>> 0), 32); // 58cd68: cmp dword ptr [edi + edx*4], eax
        if (R.zf) { pc = 0x58cd7c; continue; } // 58cd6b: je 0x58cd7c
        pc = 0x58cd6d; continue;
      case 0x58cd6d:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 58cd6d: inc ecx
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.esi >>> 0) & 0xffff), 16); // 58cd6e: cmp cx, si
        if (R.cL) { pc = 0x58cd65; continue; } // 58cd71: jl 0x58cd65
        pc = 0x58cd73; continue;
      case 0x58cd73:
        R.edi = (R.pop()) | 0; // 58cd73: pop edi
        R.esi = (R.pop()) | 0; // 58cd74: pop esi
        R.ebx = (R.pop()) | 0; // 58cd75: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 58cd76: add esp, 0x20
        return R.ret(3); // 58cd79: ret 0xc
      case 0x58cd7c:
        R.push(0x4); // 58cd7c: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 58cd7e: call 0x90cfc0
        R.eax = (R.m.u32(((R.esp + R.eax * 4 + 0x10) | 0) >>> 0)) | 0; // 58cd83: mov eax, dword ptr [esp + eax*4 + 0x10]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 58cd87: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 58cd8d: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 58cd90: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 58cd93: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 58cd95: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 58cd98: push eax
        R.call(0x53b3d0, { n: 2, thisEcx: false, calleeClean: false }); // 58cd99: call 0x53b3d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 58cd9e: add esp, 8
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 58cda1: xor ecx, ecx
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 58cda3: test si, si
        if (R.cLE) { pc = 0x58ce88; continue; } // 58cda6: jle 0x58ce88
        pc = 0x58cdac; continue;
      case 0x58cdac:
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 58cdac: movsx edx, cx
        R.sub(R.m.u32(((R.edi + R.edx * 4) | 0) >>> 0), (R.eax >>> 0), 32); // 58cdaf: cmp dword ptr [edi + edx*4], eax
        if (R.zf) { pc = 0x58cd7c; continue; } // 58cdb2: je 0x58cd7c
        pc = 0x58cdb4; continue;
      case 0x58cdb4:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 58cdb4: inc ecx
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.esi >>> 0) & 0xffff), 16); // 58cdb5: cmp cx, si
        if (R.cL) { pc = 0x58cdac; continue; } // 58cdb8: jl 0x58cdac
        pc = 0x58cdba; continue;
      case 0x58cdba:
        R.edi = (R.pop()) | 0; // 58cdba: pop edi
        R.esi = (R.pop()) | 0; // 58cdbb: pop esi
        R.ebx = (R.pop()) | 0; // 58cdbc: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 58cdbd: add esp, 0x20
        return R.ret(3); // 58cdc0: ret 0xc
      case 0x58cdc3:
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 58cdc3: lea ecx, [eax + eax*2]
        R.push((R.ebp >>> 0)); // 58cdc6: push ebp
        R.push(0x0); // 58cdc7: push 0
        R.esi = (((R.ecx + R.ecx * 8) | 0)) | 0; // 58cdc9: lea esi, [ecx + ecx*8]
        R.esi = (R.shl((R.esi >>> 0), 0x2, 32)) | 0; // 58cdcc: shl esi, 2
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 58cdcf: sub esi, eax
        R.eax = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 58cdd1: mov eax, dword ptr [0xae23d0]
        R.ecx = (((R.esi + R.eax) | 0)) | 0; // 58cdd6: lea ecx, [esi + eax]
        R.push((R.ecx >>> 0)); // 58cdd9: push ecx
        R.call(0x4afd80, { n: 2, thisEcx: false, calleeClean: false }); // 58cdda: call 0x4afd80
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esp + 0x44) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 58cddf: mov di, word ptr [esp + 0x44]
        R.ebp = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 58cde4: mov ebp, dword ptr [esp + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 58cde8: add esp, 8
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 58cdeb: xor ecx, ecx
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 58cded: test di, di
        if (R.cLE) { pc = 0x58ce16; continue; } // 58cdf0: jle 0x58ce16
        pc = 0x58cdf2; continue;
      case 0x58cdf2:
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 58cdf2: movsx edx, cx
        R.sub(R.m.u32(((R.ebp + R.edx * 4) | 0) >>> 0), (R.eax >>> 0), 32); // 58cdf5: cmp dword ptr [ebp + edx*4], eax
        if (R.zf) { pc = 0x58ce03; continue; } // 58cdf9: je 0x58ce03
        pc = 0x58cdfb; continue;
      case 0x58cdfb:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 58cdfb: inc ecx
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 58cdfc: cmp cx, di
        if (R.cL) { pc = 0x58cdf2; continue; } // 58cdff: jl 0x58cdf2
        pc = 0x58ce01; continue;
      case 0x58ce01:
        pc = 0x58ce16; continue; // 58ce01: jmp 0x58ce16
      case 0x58ce03:
        R.eax = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 58ce03: mov eax, dword ptr [0xae23d0]
        R.push(0x1); // 58ce08: push 1
        R.ecx = (((R.esi + R.eax) | 0)) | 0; // 58ce0a: lea ecx, [esi + eax]
        R.push((R.ecx >>> 0)); // 58ce0d: push ecx
        R.call(0x4afd80, { n: 2, thisEcx: false, calleeClean: false }); // 58ce0e: call 0x4afd80
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 58ce13: add esp, 8
        pc = 0x58ce16; continue;
      case 0x58ce16:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 58ce16: xor ecx, ecx
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 58ce18: test di, di
        if (R.cLE) { pc = 0x58ce40; continue; } // 58ce1b: jle 0x58ce40
        pc = 0x58ce1d; continue;
      case 0x58ce1d:
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 58ce1d: movsx edx, cx
        R.sub(R.m.u32(((R.ebp + R.edx * 4) | 0) >>> 0), (R.eax >>> 0), 32); // 58ce20: cmp dword ptr [ebp + edx*4], eax
        if (R.zf) { pc = 0x58ce2e; continue; } // 58ce24: je 0x58ce2e
        pc = 0x58ce26; continue;
      case 0x58ce26:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 58ce26: inc ecx
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 58ce27: cmp cx, di
        if (R.cL) { pc = 0x58ce1d; continue; } // 58ce2a: jl 0x58ce1d
        pc = 0x58ce2c; continue;
      case 0x58ce2c:
        pc = 0x58ce40; continue; // 58ce2c: jmp 0x58ce40
      case 0x58ce2e:
        R.eax = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 58ce2e: mov eax, dword ptr [0xae23d0]
        R.push(0x2); // 58ce33: push 2
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 58ce35: add esi, eax
        R.push((R.esi >>> 0)); // 58ce37: push esi
        R.call(0x4afd80, { n: 2, thisEcx: false, calleeClean: false }); // 58ce38: call 0x4afd80
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 58ce3d: add esp, 8
        pc = 0x58ce40; continue;
      case 0x58ce40:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 58ce40: xor bl, bl
        pc = 0x58ce42; continue;
      case 0x58ce42:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 58ce42: test eax, eax
        if (!R.zf) { pc = 0x58ce87; continue; } // 58ce44: jne 0x58ce87
        pc = 0x58ce46; continue;
      case 0x58ce46:
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 58ce46: movsx ecx, bl
        R.eax = (R.m.u32(((R.esp + R.ecx * 4 + 0x10) | 0) >>> 0)) | 0; // 58ce49: mov eax, dword ptr [esp + ecx*4 + 0x10]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 58ce4d: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 58ce50: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 58ce53: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 58ce55: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 58ce5a: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 58ce5d: push ecx
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 58ce5e: call 0x53b3d0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 58ce63: add esp, 4
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 58ce66: xor ecx, ecx
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 58ce68: test di, di
        if (R.cLE) { pc = 0x58ce80; continue; } // 58ce6b: jle 0x58ce80
        pc = 0x58ce6d; continue;
      case 0x58ce6d:
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 58ce6d: movsx edx, cx
        R.sub(R.m.u32(((R.ebp + R.edx * 4) | 0) >>> 0), (R.eax >>> 0), 32); // 58ce70: cmp dword ptr [ebp + edx*4], eax
        if (R.zf) { pc = 0x58ce7e; continue; } // 58ce74: je 0x58ce7e
        pc = 0x58ce76; continue;
      case 0x58ce76:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 58ce76: inc ecx
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 58ce77: cmp cx, di
        if (R.cL) { pc = 0x58ce6d; continue; } // 58ce7a: jl 0x58ce6d
        pc = 0x58ce7c; continue;
      case 0x58ce7c:
        pc = 0x58ce80; continue; // 58ce7c: jmp 0x58ce80
      case 0x58ce7e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 58ce7e: xor eax, eax
        pc = 0x58ce80; continue;
      case 0x58ce80:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 58ce80: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), 0x8, 8); // 58ce82: cmp bl, 8
        if (R.cL) { pc = 0x58ce42; continue; } // 58ce85: jl 0x58ce42
        pc = 0x58ce87; continue;
      case 0x58ce87:
        R.ebp = (R.pop()) | 0; // 58ce87: pop ebp
        pc = 0x58ce88; continue;
      case 0x58ce88:
        R.edi = (R.pop()) | 0; // 58ce88: pop edi
        R.esi = (R.pop()) | 0; // 58ce89: pop esi
        R.ebx = (R.pop()) | 0; // 58ce8a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 58ce8b: add esp, 0x20
        return R.ret(3); // 58ce8e: ret 0xc
      default: throw new Error(`f_58ccb0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
