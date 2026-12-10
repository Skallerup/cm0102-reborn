// 0x5e00e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 8e8560=5tc, 8e8c40=2c, 8e8e50=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5e00e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5e00e0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5e00e0:
        R.push((R.ecx >>> 0)); // 5e00e0: push ecx
        R.push((R.ebx >>> 0)); // 5e00e1: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5e00e2: mov ebx, dword ptr [esp + 0x18]
        R.push((R.esi >>> 0)); // 5e00e6: push esi
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 5e00e7: lea eax, [esp + 8]
        R.push((R.edi >>> 0)); // 5e00eb: push edi
        R.push((R.eax >>> 0)); // 5e00ec: push eax
        R.esi = ((R.ecx >>> 0)) | 0; // 5e00ed: mov esi, ecx
        R.push((R.ebx >>> 0)); // 5e00ef: push ebx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 5e00f0: mov dword ptr [esp + 0x14], 0
        R.call(0x8e8e50, { n: 2, thisEcx: true, calleeClean: true }); // 5e00f8: call 0x8e8e50
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e00fd: test eax, eax
        if (R.zf) { pc = 0x5e01ed; continue; } // 5e00ff: je 0x5e01ed
        pc = 0x5e0105; continue;
      case 0x5e0105:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5e0105: mov ecx, dword ptr [esi + 4]
        R.push((R.ecx >>> 0)); // 5e0108: push ecx
        R.push((R.ebx >>> 0)); // 5e0109: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 5e010a: mov ecx, esi
        R.call(0x8e8c40, { n: 2, thisEcx: false, calleeClean: true }); // 5e010c: call 0x8e8c40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e0111: test eax, eax
        if (R.zf) { pc = 0x5e0138; continue; } // 5e0113: je 0x5e0138
        pc = 0x5e0115; continue;
      case 0x5e0115:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5e0115: mov edx, dword ptr [esp + 0x24]
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5e0119: mov eax, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5e011d: mov ecx, dword ptr [esp + 0x18]
        R.push((R.edx >>> 0)); // 5e0121: push edx
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5e0122: mov edx, dword ptr [esp + 0x18]
        R.push((R.ebx >>> 0)); // 5e0126: push ebx
        R.push((R.eax >>> 0)); // 5e0127: push eax
        R.push((R.ecx >>> 0)); // 5e0128: push ecx
        R.push((R.edx >>> 0)); // 5e0129: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 5e012a: mov ecx, esi
        R.call(0x8e8560, { n: 5, thisEcx: true, calleeClean: true }); // 5e012c: call 0x8e8560
        R.edi = (R.pop()) | 0; // 5e0131: pop edi
        R.esi = (R.pop()) | 0; // 5e0132: pop esi
        R.ebx = (R.pop()) | 0; // 5e0133: pop ebx
        R.ecx = (R.pop()) | 0; // 5e0134: pop ecx
        return R.ret(5); // 5e0135: ret 0x14
      case 0x5e0138:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5e0138: mov eax, dword ptr [esi + 4]
        R.ecx = ((R.esi >>> 0)) | 0; // 5e013b: mov ecx, esi
        R.eax = (R.add((R.eax >>> 0), 0xc, 32)) | 0; // 5e013d: add eax, 0xc
        R.push((R.eax >>> 0)); // 5e0140: push eax
        R.push((R.ebx >>> 0)); // 5e0141: push ebx
        R.call(0x8e8c40, { n: 2, thisEcx: false, calleeClean: true }); // 5e0142: call 0x8e8c40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e0147: test eax, eax
        if (R.zf) { pc = 0x5e01ed; continue; } // 5e0149: je 0x5e01ed
        pc = 0x5e014f; continue;
      case 0x5e014f:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e014f: mov eax, dword ptr [esp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e0153: test eax, eax
        if (R.zf) { pc = 0x5e0192; continue; } // 5e0155: je 0x5e0192
        pc = 0x5e0157; continue;
      case 0x5e0157:
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 5e0157: mov ecx, dword ptr [eax + 0x53]
        R.edx = (R.m.u32(((R.esi + 0xa) | 0) >>> 0)) | 0; // 5e015a: mov edx, dword ptr [esi + 0xa]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5e015d: cmp ecx, edx
        if (!R.zf) { pc = 0x5e0192; continue; } // 5e015f: jne 0x5e0192
        pc = 0x5e0161; continue;
      case 0x5e0161:
        R.ecx = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 5e0161: mov ecx, dword ptr [eax + 0x57]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5e0164: test ecx, ecx
        if (R.zf) { pc = 0x5e0192; continue; } // 5e0166: je 0x5e0192
        pc = 0x5e0168; continue;
      case 0x5e0168:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5e0168: mov ecx, dword ptr [ecx]
        R.edx = (R.m.u32(((0x9cf54c) | 0) >>> 0)) | 0; // 5e016a: mov edx, dword ptr [0x9cf54c]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5e0170: cmp ecx, edx
        if (R.zf) { pc = 0x5e0192; continue; } // 5e0172: je 0x5e0192
        pc = 0x5e0174; continue;
      case 0x5e0174:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf550) | 0) >>> 0), 32); // 5e0174: cmp ecx, dword ptr [0x9cf550]
        if (R.zf) { pc = 0x5e0192; continue; } // 5e017a: je 0x5e0192
        pc = 0x5e017c; continue;
      case 0x5e017c:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5e017c: mov eax, dword ptr [esp + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e0180: test eax, eax
        if (R.zf) { pc = 0x5e01fa; continue; } // 5e0182: je 0x5e01fa
        pc = 0x5e0184; continue;
      case 0x5e0184:
        R.edi = (R.pop()) | 0; // 5e0184: pop edi
        R.m.w16(((R.eax) | 0) >>> 0, 0x9); // 5e0185: mov word ptr [eax], 9
        R.esi = (R.pop()) | 0; // 5e018a: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e018b: xor eax, eax
        R.ebx = (R.pop()) | 0; // 5e018d: pop ebx
        R.ecx = (R.pop()) | 0; // 5e018e: pop ecx
        return R.ret(5); // 5e018f: ret 0x14
      case 0x5e0192:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5e0192: mov ecx, dword ptr [esp + 0x1c]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5e0196: test ecx, ecx
        if (R.zf) { pc = 0x5e01d2; continue; } // 5e0198: je 0x5e01d2
        pc = 0x5e019a; continue;
      case 0x5e019a:
        R.edx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 5e019a: mov edx, dword ptr [ecx + 0x53]
        R.edi = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 5e019d: mov edi, dword ptr [eax + 0x53]
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 5e01a0: cmp edx, edi
        if (!R.zf) { pc = 0x5e01d2; continue; } // 5e01a2: jne 0x5e01d2
        pc = 0x5e01a4; continue;
      case 0x5e01a4:
        R.edi = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 5e01a4: mov edi, dword ptr [eax + 0x57]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5e01a7: test edi, edi
        if (R.zf) { pc = 0x5e01d2; continue; } // 5e01a9: je 0x5e01d2
        pc = 0x5e01ab; continue;
      case 0x5e01ab:
        R.edx = (R.m.u32(((R.ecx + 0x57) | 0) >>> 0)) | 0; // 5e01ab: mov edx, dword ptr [ecx + 0x57]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5e01ae: test edx, edx
        if (R.zf) { pc = 0x5e01bc; continue; } // 5e01b0: je 0x5e01bc
        pc = 0x5e01b2; continue;
      case 0x5e01b2:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e01b2: mov dx, word ptr [edx + 0x69]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.edi + 0x69) | 0) >>> 0), 16); // 5e01b6: cmp dx, word ptr [edi + 0x69]
        if (!R.cL) { pc = 0x5e01d2; continue; } // 5e01ba: jge 0x5e01d2
        pc = 0x5e01bc; continue;
      case 0x5e01bc:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5e01bc: mov eax, dword ptr [esp + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e01c0: test eax, eax
        if (R.zf) { pc = 0x5e01fa; continue; } // 5e01c2: je 0x5e01fa
        pc = 0x5e01c4; continue;
      case 0x5e01c4:
        R.edi = (R.pop()) | 0; // 5e01c4: pop edi
        R.m.w16(((R.eax) | 0) >>> 0, 0x9); // 5e01c5: mov word ptr [eax], 9
        R.esi = (R.pop()) | 0; // 5e01ca: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e01cb: xor eax, eax
        R.ebx = (R.pop()) | 0; // 5e01cd: pop ebx
        R.ecx = (R.pop()) | 0; // 5e01ce: pop ecx
        return R.ret(5); // 5e01cf: ret 0x14
      case 0x5e01d2:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5e01d2: mov edx, dword ptr [esp + 0x24]
        R.push((R.edx >>> 0)); // 5e01d6: push edx
        R.push((R.ebx >>> 0)); // 5e01d7: push ebx
        R.push((R.ecx >>> 0)); // 5e01d8: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5e01d9: mov ecx, dword ptr [esp + 0x24]
        R.push((R.ecx >>> 0)); // 5e01dd: push ecx
        R.push((R.eax >>> 0)); // 5e01de: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 5e01df: mov ecx, esi
        R.call(0x8e8560, { n: 5, thisEcx: true, calleeClean: true }); // 5e01e1: call 0x8e8560
        R.edi = (R.pop()) | 0; // 5e01e6: pop edi
        R.esi = (R.pop()) | 0; // 5e01e7: pop esi
        R.ebx = (R.pop()) | 0; // 5e01e8: pop ebx
        R.ecx = (R.pop()) | 0; // 5e01e9: pop ecx
        return R.ret(5); // 5e01ea: ret 0x14
      case 0x5e01ed:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5e01ed: mov eax, dword ptr [esp + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e01f1: test eax, eax
        if (R.zf) { pc = 0x5e01fa; continue; } // 5e01f3: je 0x5e01fa
        pc = 0x5e01f5; continue;
      case 0x5e01f5:
        R.m.w16(((R.eax) | 0) >>> 0, 0x9); // 5e01f5: mov word ptr [eax], 9
        pc = 0x5e01fa; continue;
      case 0x5e01fa:
        R.edi = (R.pop()) | 0; // 5e01fa: pop edi
        R.esi = (R.pop()) | 0; // 5e01fb: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e01fc: xor eax, eax
        R.ebx = (R.pop()) | 0; // 5e01fe: pop ebx
        R.ecx = (R.pop()) | 0; // 5e01ff: pop ecx
        return R.ret(5); // 5e0200: ret 0x14
      default: throw new Error(`f_5e00e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
