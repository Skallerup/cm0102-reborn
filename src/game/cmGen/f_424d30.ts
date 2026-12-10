// 0x424d30 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 8e8560=5tc, 8e8c40=2c, 8e8e50=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_424d30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x424d30;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x424d30:
        R.push((R.ecx >>> 0)); // 424d30: push ecx
        R.push((R.ebx >>> 0)); // 424d31: push ebx
        R.push((R.esi >>> 0)); // 424d32: push esi
        R.push((R.edi >>> 0)); // 424d33: push edi
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 424d34: mov edi, dword ptr [esp + 0x20]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 424d38: lea eax, [esp + 0xc]
        R.esi = ((R.ecx >>> 0)) | 0; // 424d3c: mov esi, ecx
        R.push((R.eax >>> 0)); // 424d3e: push eax
        R.push((R.edi >>> 0)); // 424d3f: push edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 424d40: mov dword ptr [esp + 0x14], 0
        R.call(0x8e8e50, { n: 2, thisEcx: true, calleeClean: true }); // 424d48: call 0x8e8e50
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 424d4d: test eax, eax
        if (R.zf) { pc = 0x424e8d; continue; } // 424d4f: je 0x424e8d
        pc = 0x424d55; continue;
      case 0x424d55:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 424d55: mov ecx, dword ptr [esi + 4]
        R.push((R.ecx >>> 0)); // 424d58: push ecx
        R.push((R.edi >>> 0)); // 424d59: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 424d5a: mov ecx, esi
        R.call(0x8e8c40, { n: 2, thisEcx: false, calleeClean: true }); // 424d5c: call 0x8e8c40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 424d61: test eax, eax
        if (R.zf) { pc = 0x424d88; continue; } // 424d63: je 0x424d88
        pc = 0x424d65; continue;
      case 0x424d65:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 424d65: mov edx, dword ptr [esp + 0x24]
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 424d69: mov eax, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 424d6d: mov ecx, dword ptr [esp + 0x18]
        R.push((R.edx >>> 0)); // 424d71: push edx
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 424d72: mov edx, dword ptr [esp + 0x18]
        R.push((R.edi >>> 0)); // 424d76: push edi
        R.push((R.eax >>> 0)); // 424d77: push eax
        R.push((R.ecx >>> 0)); // 424d78: push ecx
        R.push((R.edx >>> 0)); // 424d79: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 424d7a: mov ecx, esi
        R.call(0x8e8560, { n: 5, thisEcx: true, calleeClean: true }); // 424d7c: call 0x8e8560
        R.edi = (R.pop()) | 0; // 424d81: pop edi
        R.esi = (R.pop()) | 0; // 424d82: pop esi
        R.ebx = (R.pop()) | 0; // 424d83: pop ebx
        R.ecx = (R.pop()) | 0; // 424d84: pop ecx
        return R.ret(5); // 424d85: ret 0x14
      case 0x424d88:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 424d88: mov eax, dword ptr [esi + 4]
        R.ecx = ((R.esi >>> 0)) | 0; // 424d8b: mov ecx, esi
        R.eax = (R.add((R.eax >>> 0), 0xc, 32)) | 0; // 424d8d: add eax, 0xc
        R.push((R.eax >>> 0)); // 424d90: push eax
        R.push((R.edi >>> 0)); // 424d91: push edi
        R.call(0x8e8c40, { n: 2, thisEcx: false, calleeClean: true }); // 424d92: call 0x8e8c40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 424d97: test eax, eax
        if (R.zf) { pc = 0x424e33; continue; } // 424d99: je 0x424e33
        pc = 0x424d9f; continue;
      case 0x424d9f:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 424d9f: mov eax, dword ptr [esp + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 424da3: test eax, eax
        if (R.zf) { pc = 0x424e14; continue; } // 424da5: je 0x424e14
        pc = 0x424da7; continue;
      case 0x424da7:
        R.ecx = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 424da7: mov ecx, dword ptr [eax + 0x57]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 424daa: test ecx, ecx
        if (R.zf) { pc = 0x424dba; continue; } // 424dac: je 0x424dba
        pc = 0x424dae; continue;
      case 0x424dae:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 424dae: mov edx, dword ptr [ecx]
        R.ebx = (R.m.u32(((0x9cf59c) | 0) >>> 0)) | 0; // 424db0: mov ebx, dword ptr [0x9cf59c]
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 424db6: cmp edx, ebx
        if (R.zf) { pc = 0x424e14; continue; } // 424db8: je 0x424e14
        pc = 0x424dba; continue;
      case 0x424dba:
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 424dba: mov ebx, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 424dbe: mov edx, dword ptr [eax + 0x53]
        R.push((R.ebp >>> 0)); // 424dc1: push ebp
        R.ebp = (R.m.u32(((R.ebx + 0x53) | 0) >>> 0)) | 0; // 424dc2: mov ebp, dword ptr [ebx + 0x53]
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 424dc5: cmp edx, ebp
        R.ebp = (R.pop()) | 0; // 424dc7: pop ebp
        if (!R.zf) { pc = 0x424df9; continue; } // 424dc8: jne 0x424df9
        pc = 0x424dca; continue;
      case 0x424dca:
        R.edx = (R.m.u32(((R.ebx + 0x57) | 0) >>> 0)) | 0; // 424dca: mov edx, dword ptr [ebx + 0x57]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 424dcd: test edx, edx
        if (R.zf) { pc = 0x424df9; continue; } // 424dcf: je 0x424df9
        pc = 0x424dd1; continue;
      case 0x424dd1:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 424dd1: test ecx, ecx
        if (R.zf) { pc = 0x424ddf; continue; } // 424dd3: je 0x424ddf
        pc = 0x424dd5; continue;
      case 0x424dd5:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 424dd5: mov cx, word ptr [ecx + 0x69]
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.edx + 0x69) | 0) >>> 0), 16); // 424dd9: cmp cx, word ptr [edx + 0x69]
        if (!R.cLE) { pc = 0x424df9; continue; } // 424ddd: jg 0x424df9
        pc = 0x424ddf; continue;
      case 0x424ddf:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 424ddf: mov eax, dword ptr [esp + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 424de3: test eax, eax
        if (R.zf) { pc = 0x424e9a; continue; } // 424de5: je 0x424e9a
        pc = 0x424deb; continue;
      case 0x424deb:
        R.edi = (R.pop()) | 0; // 424deb: pop edi
        R.m.w16(((R.eax) | 0) >>> 0, 0x9); // 424dec: mov word ptr [eax], 9
        R.esi = (R.pop()) | 0; // 424df1: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 424df2: xor eax, eax
        R.ebx = (R.pop()) | 0; // 424df4: pop ebx
        R.ecx = (R.pop()) | 0; // 424df5: pop ecx
        return R.ret(5); // 424df6: ret 0x14
      case 0x424df9:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 424df9: mov edx, dword ptr [esp + 0x24]
        R.ecx = ((R.esi >>> 0)) | 0; // 424dfd: mov ecx, esi
        R.push((R.edx >>> 0)); // 424dff: push edx
        R.push((R.edi >>> 0)); // 424e00: push edi
        R.push((R.eax >>> 0)); // 424e01: push eax
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 424e02: mov eax, dword ptr [esp + 0x24]
        R.push((R.eax >>> 0)); // 424e06: push eax
        R.push((R.ebx >>> 0)); // 424e07: push ebx
        R.call(0x8e8560, { n: 5, thisEcx: true, calleeClean: true }); // 424e08: call 0x8e8560
        R.edi = (R.pop()) | 0; // 424e0d: pop edi
        R.esi = (R.pop()) | 0; // 424e0e: pop esi
        R.ebx = (R.pop()) | 0; // 424e0f: pop ebx
        R.ecx = (R.pop()) | 0; // 424e10: pop ecx
        return R.ret(5); // 424e11: ret 0x14
      case 0x424e14:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 424e14: mov ecx, dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 424e18: mov edx, dword ptr [esp + 0x18]
        R.push((R.ecx >>> 0)); // 424e1c: push ecx
        R.push((R.edi >>> 0)); // 424e1d: push edi
        R.push((R.eax >>> 0)); // 424e1e: push eax
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 424e1f: mov eax, dword ptr [esp + 0x20]
        R.push((R.edx >>> 0)); // 424e23: push edx
        R.push((R.eax >>> 0)); // 424e24: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 424e25: mov ecx, esi
        R.call(0x8e8560, { n: 5, thisEcx: true, calleeClean: true }); // 424e27: call 0x8e8560
        R.edi = (R.pop()) | 0; // 424e2c: pop edi
        R.esi = (R.pop()) | 0; // 424e2d: pop esi
        R.ebx = (R.pop()) | 0; // 424e2e: pop ebx
        R.ecx = (R.pop()) | 0; // 424e2f: pop ecx
        return R.ret(5); // 424e30: ret 0x14
      case 0x424e33:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 424e33: mov ecx, dword ptr [esi + 4]
        R.ecx = (R.add((R.ecx >>> 0), 0x18, 32)) | 0; // 424e36: add ecx, 0x18
        R.push((R.ecx >>> 0)); // 424e39: push ecx
        R.push((R.edi >>> 0)); // 424e3a: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 424e3b: mov ecx, esi
        R.call(0x8e8c40, { n: 2, thisEcx: false, calleeClean: true }); // 424e3d: call 0x8e8c40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 424e42: test eax, eax
        if (R.zf) { pc = 0x424e8d; continue; } // 424e44: je 0x424e8d
        pc = 0x424e46; continue;
      case 0x424e46:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 424e46: mov ecx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.ecx + 0x57) | 0) >>> 0)) | 0; // 424e4a: mov eax, dword ptr [ecx + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 424e4d: test eax, eax
        if (R.zf) { pc = 0x424ddf; continue; } // 424e4f: je 0x424ddf
        pc = 0x424e51; continue;
      case 0x424e51:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 424e51: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cf59c) | 0) >>> 0)) | 0; // 424e53: mov eax, dword ptr [0x9cf59c]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 424e58: cmp edx, eax
        if (!R.zf) { pc = 0x424ddf; continue; } // 424e5a: jne 0x424ddf
        pc = 0x424e5c; continue;
      case 0x424e5c:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 424e5c: mov eax, dword ptr [esp + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 424e60: test eax, eax
        if (R.zf) { pc = 0x424e72; continue; } // 424e62: je 0x424e72
        pc = 0x424e64; continue;
      case 0x424e64:
        R.edx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 424e64: mov edx, dword ptr [eax + 0x53]
        R.ebx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 424e67: mov ebx, dword ptr [ecx + 0x53]
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 424e6a: cmp edx, ebx
        if (R.zf) { pc = 0x424ddf; continue; } // 424e6c: je 0x424ddf
        pc = 0x424e72; continue;
      case 0x424e72:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 424e72: mov edx, dword ptr [esp + 0x24]
        R.push((R.edx >>> 0)); // 424e76: push edx
        R.push((R.edi >>> 0)); // 424e77: push edi
        R.push((R.eax >>> 0)); // 424e78: push eax
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 424e79: mov eax, dword ptr [esp + 0x24]
        R.push((R.eax >>> 0)); // 424e7d: push eax
        R.push((R.ecx >>> 0)); // 424e7e: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 424e7f: mov ecx, esi
        R.call(0x8e8560, { n: 5, thisEcx: true, calleeClean: true }); // 424e81: call 0x8e8560
        R.edi = (R.pop()) | 0; // 424e86: pop edi
        R.esi = (R.pop()) | 0; // 424e87: pop esi
        R.ebx = (R.pop()) | 0; // 424e88: pop ebx
        R.ecx = (R.pop()) | 0; // 424e89: pop ecx
        return R.ret(5); // 424e8a: ret 0x14
      case 0x424e8d:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 424e8d: mov eax, dword ptr [esp + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 424e91: test eax, eax
        if (R.zf) { pc = 0x424e9a; continue; } // 424e93: je 0x424e9a
        pc = 0x424e95; continue;
      case 0x424e95:
        R.m.w16(((R.eax) | 0) >>> 0, 0x9); // 424e95: mov word ptr [eax], 9
        pc = 0x424e9a; continue;
      case 0x424e9a:
        R.edi = (R.pop()) | 0; // 424e9a: pop edi
        R.esi = (R.pop()) | 0; // 424e9b: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 424e9c: xor eax, eax
        R.ebx = (R.pop()) | 0; // 424e9e: pop ebx
        R.ecx = (R.pop()) | 0; // 424e9f: pop ecx
        return R.ret(5); // 424ea0: ret 0x14
      default: throw new Error(`f_424d30: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
