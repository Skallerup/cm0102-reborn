// 0x9342c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9342c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9342c0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x9342c0:
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 9342c0: mov ecx, dword ptr [esp + 4]
        R.push((R.ebx >>> 0)); // 9342c4: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 9342c5: mov ebx, dword ptr [esp + 0x2c]
        R.push((R.esi >>> 0)); // 9342c9: push esi
        R.eax = (R.m.u32(((R.ecx + 0x12) | 0) >>> 0)) | 0; // 9342ca: mov eax, dword ptr [ecx + 0x12]
        R.push((R.edi >>> 0)); // 9342cd: push edi
        R.edi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 9342ce: mov edi, dword ptr [esp + 0x30]
        R.esi = (((R.m.u16(((R.ecx + 0x29c) | 0) >>> 0)) << 16 >> 16)) | 0; // 9342d2: movsx esi, word ptr [ecx + 0x29c]
        R.edx = (((R.m.u16(((R.eax + R.edi * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 9342d9: movsx edx, word ptr [eax + edi*2]
        R.eax = (((R.m.u16(((R.eax + R.ebx * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 9342dd: movsx eax, word ptr [eax + ebx*2]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 9342e1: sub eax, edx
        R.edx = ((R.esi >>> 0)) | 0; // 9342e3: mov edx, esi
        { const p = BigInt(((R.m.u32(((R.ecx + 0x29e) | 0) >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 9342e5: imul eax, dword ptr [ecx + 0x29e]
        R.eax = (R.shl((R.eax >>> 0), 0x6, 32)) | 0; // 9342ec: shl eax, 6
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 9342ef: sar edx, 1
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 9342f1: add eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 9342f3: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.esi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 9342f4: idiv esi
        R.esi = (0x1) | 0; // 9342f6: mov esi, 1
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9342fb: test eax, eax
        if (!R.cL) { pc = 0x934304; continue; } // 9342fd: jge 0x934304
        pc = 0x9342ff; continue;
      case 0x9342ff:
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 9342ff: neg eax
        R.esi = (R.logic((R.esi >>> 0) | 0xffffffff, 32)) | 0; // 934301: or esi, 0xffffffff
        pc = 0x934304; continue;
      case 0x934304:
        R.edx = (R.m.u32(((R.ecx + 0x448) | 0) >>> 0)) | 0; // 934304: mov edx, dword ptr [ecx + 0x448]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 93430a: test edx, edx
        if (R.zf) { pc = 0x934329; continue; } // 93430c: je 0x934329
        pc = 0x93430e; continue;
      case 0x93430e:
        R.sub((R.eax >>> 0), 0x20, 32); // 93430e: cmp eax, 0x20
        if (!R.cL) { pc = 0x934365; continue; } // 934311: jge 0x934365
        pc = 0x934313; continue;
      case 0x934313:
        R.sub(R.m.u16(((R.esp + 0x20) | 0) >>> 0), 0x0, 16); // 934313: cmp word ptr [esp + 0x20], 0
        if (R.zf) { pc = 0x934365; continue; } // 934319: je 0x934365
        pc = 0x93431b; continue;
      case 0x93431b:
        R.eax = (R.add((R.eax >>> 0), (R.eax >>> 0), 32)) | 0; // 93431b: add eax, eax
        R.sub((R.eax >>> 0), 0x20, 32); // 93431d: cmp eax, 0x20
        if (R.cLE) { pc = 0x934365; continue; } // 934320: jle 0x934365
        pc = 0x934322; continue;
      case 0x934322:
        R.eax = (0x20) | 0; // 934322: mov eax, 0x20
        pc = 0x934365; continue; // 934327: jmp 0x934365
      case 0x934329:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 934329: mov dx, word ptr [esp + 0x18]
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 93432e: test dx, dx
        if (R.cL) { pc = 0x934350; continue; } // 934331: jl 0x934350
        pc = 0x934333; continue;
      case 0x934333:
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 934333: movsx edx, dx
        R.ecx = (R.m.u32(((R.ecx + R.edx * 4 + 0x5c) | 0) >>> 0)) | 0; // 934336: mov ecx, dword ptr [ecx + edx*4 + 0x5c]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 93433a: cmp eax, ecx
        if (R.cLE) { pc = 0x934347; continue; } // 93433c: jle 0x934347
        pc = 0x93433e; continue;
      case 0x93433e:
        R.eax = (R.add((R.eax >>> 0), 0xffffffd6, 32)) | 0; // 93433e: add eax, -0x2a
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 934341: cmp ecx, eax
        if (R.cLE) { pc = 0x934350; continue; } // 934343: jle 0x934350
        pc = 0x934345; continue;
      case 0x934345:
        pc = 0x93434e; continue; // 934345: jmp 0x93434e
      case 0x934347:
        R.eax = (R.add((R.eax >>> 0), 0x2a, 32)) | 0; // 934347: add eax, 0x2a
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 93434a: cmp ecx, eax
        if (!R.cL) { pc = 0x934350; continue; } // 93434c: jge 0x934350
        pc = 0x93434e; continue;
      case 0x93434e:
        R.eax = ((R.ecx >>> 0)) | 0; // 93434e: mov eax, ecx
        pc = 0x934350; continue;
      case 0x934350:
        R.eax = (R.add((R.eax >>> 0), 0x20, 32)) | 0; // 934350: add eax, 0x20
        R.eax = (R.logic((R.eax >>> 0) & 0xffffffc0, 32)) | 0; // 934353: and eax, 0xffffffc0
        if (!R.zf) { pc = 0x934365; continue; } // 934356: jne 0x934365
        pc = 0x934358; continue;
      case 0x934358:
        R.sub(R.m.u16(((R.esp + 0x20) | 0) >>> 0), 0x0, 16); // 934358: cmp word ptr [esp + 0x20], 0
        if (R.zf) { pc = 0x934365; continue; } // 93435e: je 0x934365
        pc = 0x934360; continue;
      case 0x934360:
        R.eax = (0x40) | 0; // 934360: mov eax, 0x40
        pc = 0x934365; continue;
      case 0x934365:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 934365: mov ecx, dword ptr [esp + 0x14]
        R.edx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 934369: movsx edx, si
        R.ecx = (R.m.u32(((R.ecx + 0x18) | 0) >>> 0)) | 0; // 93436c: mov ecx, dword ptr [ecx + 0x18]
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 93436f: imul edx, eax
        R.eax = (R.m.u32(((R.ecx + R.edi * 4) | 0) >>> 0)) | 0; // 934372: mov eax, dword ptr [ecx + edi*4]
        R.edi = (R.pop()) | 0; // 934375: pop edi
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 934376: add edx, eax
        R.esi = (R.pop()) | 0; // 934378: pop esi
        R.m.w32(((R.ecx + R.ebx * 4) | 0) >>> 0, (R.edx >>> 0)); // 934379: mov dword ptr [ecx + ebx*4], edx
        R.ebx = (R.pop()) | 0; // 93437c: pop ebx
        return R.ret(0); // 93437d: ret 
      default: throw new Error(`f_9342c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
