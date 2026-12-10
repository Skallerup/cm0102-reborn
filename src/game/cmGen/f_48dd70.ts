// 0x48dd70 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b900=1, 5c6710=1tc, 669470=1t, 669a10=1, 669ae0=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_48dd70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x48dd70;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x48dd70:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 48dd70: mov ecx, dword ptr [0xae2c74]
        R.push((R.ebx >>> 0)); // 48dd76: push ebx
        R.push((R.esi >>> 0)); // 48dd77: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 48dd78: mov esi, dword ptr [esp + 0xc]
        R.push((R.edi >>> 0)); // 48dd7c: push edi
        R.push((R.esi >>> 0)); // 48dd7d: push esi
        R.ebx = (R.m.u32(((R.esi + 0x5d) | 0) >>> 0)) | 0; // 48dd7e: mov ebx, dword ptr [esi + 0x5d]
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 48dd81: call 0x5c6710
        R.ecx = (R.m.u32(((0x9cf684) | 0) >>> 0)) | 0; // 48dd86: mov ecx, dword ptr [0x9cf684]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 48dd8c: test eax, eax
        if (!R.zf) { pc = 0x48dd98; continue; } // 48dd8e: jne 0x48dd98
        pc = 0x48dd90; continue;
      case 0x48dd90:
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), (R.ecx >>> 0), 32); // 48dd90: cmp dword ptr [esi], ecx
        if (!R.zf) { pc = 0x48de5c; continue; } // 48dd92: jne 0x48de5c
        pc = 0x48dd98; continue;
      case 0x48dd98:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 48dd98: mov edi, dword ptr [esp + 0x14]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 48dd9c: test edi, edi
        if (R.zf) { pc = 0x48de5c; continue; } // 48dd9e: je 0x48de5c
        pc = 0x48dda4; continue;
      case 0x48dda4:
        R.edx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 48dda4: mov edx, dword ptr [0xae2c74]
        R.eax = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 48ddaa: mov eax, dword ptr [edi + 0x14]
        R.push((R.ebp >>> 0)); // 48ddad: push ebp
        R.ebp = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 48ddae: mov ebp, dword ptr [edx + 4]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 48ddb1: cmp eax, ebp
        R.ebp = (R.pop()) | 0; // 48ddb3: pop ebp
        if (R.zf) { pc = 0x48ddbe; continue; } // 48ddb4: je 0x48ddbe
        pc = 0x48ddb6; continue;
      case 0x48ddb6:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ecx >>> 0), 32); // 48ddb6: cmp dword ptr [eax], ecx
        if (!R.zf) { pc = 0x48de5c; continue; } // 48ddb8: jne 0x48de5c
        pc = 0x48ddbe; continue;
      case 0x48ddbe:
        R.eax = (R.m.u32(((R.edi + 0x1c) | 0) >>> 0)) | 0; // 48ddbe: mov eax, dword ptr [edi + 0x1c]
        R.push((R.eax >>> 0)); // 48ddc1: push eax
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 48ddc2: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 48ddc7: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 48ddca: test eax, eax
        if (!R.zf) { pc = 0x48dec2; continue; } // 48ddcc: jne 0x48dec2
        pc = 0x48ddd2; continue;
      case 0x48ddd2:
        R.ecx = (R.m.u32(((R.edi + 0x20) | 0) >>> 0)) | 0; // 48ddd2: mov ecx, dword ptr [edi + 0x20]
        R.push((R.ecx >>> 0)); // 48ddd5: push ecx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 48ddd6: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 48dddb: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 48ddde: test eax, eax
        if (!R.zf) { pc = 0x48dec2; continue; } // 48dde0: jne 0x48dec2
        pc = 0x48dde6; continue;
      case 0x48dde6:
        R.esi = (R.m.u32(((R.edi + 0x1c) | 0) >>> 0)) | 0; // 48dde6: mov esi, dword ptr [edi + 0x1c]
        R.edx = (R.m.u32(((R.edi + 0x20) | 0) >>> 0)) | 0; // 48dde9: mov edx, dword ptr [edi + 0x20]
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 48ddec: mov eax, dword ptr [esi + 0x53]
        R.ecx = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 48ddef: mov ecx, dword ptr [edx + 0x53]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 48ddf2: cmp eax, ecx
        if (!R.zf) { pc = 0x48de8b; continue; } // 48ddf4: jne 0x48de8b
        pc = 0x48ddfa; continue;
      case 0x48ddfa:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 48ddfa: mov cl, byte ptr [eax + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 48de00: test cl, cl
        if (R.zf) { pc = 0x48de8b; continue; } // 48de02: je 0x48de8b
        pc = 0x48de08; continue;
      case 0x48de08:
        R.edx = ((R.eax >>> 0)) | 0; // 48de08: mov edx, eax
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 48de0a: test edx, edx
        if (R.zf) { pc = 0x48de36; continue; } // 48de0c: je 0x48de36
        pc = 0x48de0e; continue;
      case 0x48de0e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 48de0e: xor cl, cl
        pc = 0x48de10; continue;
      case 0x48de10:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 48de10: movsx eax, cl
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 48de13: lea eax, [eax + eax*8]
        R.eax = (R.m.u32(((R.eax * 8 + 0xb63d60) | 0) >>> 0)) | 0; // 48de16: mov eax, dword ptr [eax*8 + 0xb63d60]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 48de1d: test eax, eax
        if (R.zf) { pc = 0x48de2f; continue; } // 48de1f: je 0x48de2f
        pc = 0x48de21; continue;
      case 0x48de21:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 48de21: mov bl, byte ptr [eax + 0x11c]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 48de27: test bl, bl
        if (R.zf) { pc = 0x48de2f; continue; } // 48de29: je 0x48de2f
        pc = 0x48de2b; continue;
      case 0x48de2b:
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 48de2b: cmp eax, edx
        if (R.zf) { pc = 0x48de4b; continue; } // 48de2d: je 0x48de4b
        pc = 0x48de2f; continue;
      case 0x48de2f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 48de2f: inc cl
        R.sub(((R.ecx >>> 0) & 0xff), 0x23, 8); // 48de31: cmp cl, 0x23
        if (R.cL) { pc = 0x48de10; continue; } // 48de34: jl 0x48de10
        pc = 0x48de36; continue;
      case 0x48de36:
        R.push((R.esi >>> 0)); // 48de36: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 48de37: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 48de3c: add esp, 4
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 48de3f: neg eax
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 48de41: sbb al, al
        R.edi = (R.pop()) | 0; // 48de43: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfd, 8)) & 0xff) << 0)) | 0; // 48de44: and al, 0xfd
        R.esi = (R.pop()) | 0; // 48de46: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 48de47: add al, 3
        R.ebx = (R.pop()) | 0; // 48de49: pop ebx
        return R.ret(0); // 48de4a: ret 
      case 0x48de4b:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 48de4b: movsx eax, cl
        R.edi = (R.pop()) | 0; // 48de4e: pop edi
        R.esi = (R.pop()) | 0; // 48de4f: pop esi
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 48de50: lea ecx, [eax + eax*8]
        R.ebx = (R.pop()) | 0; // 48de53: pop ebx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx * 8 + 0xb63d74) | 0) >>> 0)) & 0xff) << 0)) | 0; // 48de54: mov al, byte ptr [ecx*8 + 0xb63d74]
        return R.ret(0); // 48de5b: ret 
      case 0x48de5c:
        R.eax = (R.m.u32(((R.esi + 0x5d) | 0) >>> 0)) | 0; // 48de5c: mov eax, dword ptr [esi + 0x5d]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 48de5f: test eax, eax
        if (R.zf) { pc = 0x48dea2; continue; } // 48de61: je 0x48dea2
        pc = 0x48de63; continue;
      case 0x48de63:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 48de63: xor cl, cl
        pc = 0x48de65; continue;
      case 0x48de65:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 48de65: movsx eax, cl
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 48de68: lea edx, [eax + eax*8]
        R.eax = (R.m.u32(((R.edx * 8 + 0xb63d60) | 0) >>> 0)) | 0; // 48de6b: mov eax, dword ptr [edx*8 + 0xb63d60]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 48de72: test eax, eax
        if (R.zf) { pc = 0x48de84; continue; } // 48de74: je 0x48de84
        pc = 0x48de76; continue;
      case 0x48de76:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 48de76: mov dl, byte ptr [eax + 0x11c]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 48de7c: test dl, dl
        if (R.zf) { pc = 0x48de84; continue; } // 48de7e: je 0x48de84
        pc = 0x48de80; continue;
      case 0x48de80:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 48de80: cmp eax, ebx
        if (R.zf) { pc = 0x48de91; continue; } // 48de82: je 0x48de91
        pc = 0x48de84; continue;
      case 0x48de84:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 48de84: inc cl
        R.sub(((R.ecx >>> 0) & 0xff), 0x23, 8); // 48de86: cmp cl, 0x23
        if (R.cL) { pc = 0x48de65; continue; } // 48de89: jl 0x48de65
        pc = 0x48de8b; continue;
      case 0x48de8b:
        R.edi = (R.pop()) | 0; // 48de8b: pop edi
        R.esi = (R.pop()) | 0; // 48de8c: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 48de8d: mov al, 3
        R.ebx = (R.pop()) | 0; // 48de8f: pop ebx
        return R.ret(0); // 48de90: ret 
      case 0x48de91:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 48de91: movsx eax, cl
        R.edi = (R.pop()) | 0; // 48de94: pop edi
        R.esi = (R.pop()) | 0; // 48de95: pop esi
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 48de96: lea eax, [eax + eax*8]
        R.ebx = (R.pop()) | 0; // 48de99: pop ebx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax * 8 + 0xb63d74) | 0) >>> 0)) & 0xff) << 0)) | 0; // 48de9a: mov al, byte ptr [eax*8 + 0xb63d74]
        return R.ret(0); // 48dea1: ret 
      case 0x48dea2:
        R.push((R.esi >>> 0)); // 48dea2: push esi
        R.call(0x669a10, { n: 1, thisEcx: false, calleeClean: false }); // 48dea3: call 0x669a10
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 48dea8: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 48deab: test eax, eax
        if (R.zf) { pc = 0x48deb5; continue; } // 48dead: je 0x48deb5
        pc = 0x48deaf; continue;
      case 0x48deaf:
        R.edi = (R.pop()) | 0; // 48deaf: pop edi
        R.esi = (R.pop()) | 0; // 48deb0: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 48deb1: xor al, al
        R.ebx = (R.pop()) | 0; // 48deb3: pop ebx
        return R.ret(0); // 48deb4: ret 
      case 0x48deb5:
        R.push((R.esi >>> 0)); // 48deb5: push esi
        R.call(0x669ae0, { n: 1, thisEcx: false, calleeClean: false }); // 48deb6: call 0x669ae0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 48debb: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 48debe: test eax, eax
        if (R.zf) { pc = 0x48dec8; continue; } // 48dec0: je 0x48dec8
        pc = 0x48dec2; continue;
      case 0x48dec2:
        R.edi = (R.pop()) | 0; // 48dec2: pop edi
        R.esi = (R.pop()) | 0; // 48dec3: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 48dec4: mov al, 1
        R.ebx = (R.pop()) | 0; // 48dec6: pop ebx
        return R.ret(0); // 48dec7: ret 
      case 0x48dec8:
        R.push((R.esi >>> 0)); // 48dec8: push esi
        R.call(0x669470, { n: 1, thisEcx: true, calleeClean: false }); // 48dec9: call 0x669470
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 48dece: add esp, 4
        R.edi = (R.pop()) | 0; // 48ded1: pop edi
        R.esi = (R.pop()) | 0; // 48ded2: pop esi
        R.ebx = (R.pop()) | 0; // 48ded3: pop ebx
        return R.ret(0); // 48ded4: ret 
      default: throw new Error(`f_48dd70: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
