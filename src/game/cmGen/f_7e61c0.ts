// 0x7e61c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 48c580=0t, 944cf1=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7e61c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7e61c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7e61c0:
        R.push(0xffffffff); // 7e61c0: push -1
        R.push(0x960746); // 7e61c2: push 0x960746
        R.eax = (0) | 0; // 7e61c7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 7e61cd: push eax
        /* fs */ // 7e61ce: mov dword ptr fs:[0], esp
        R.push((R.ecx >>> 0)); // 7e61d5: push ecx
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 7e61d6: mov eax, dword ptr [0xadadfc]
        R.push((R.esi >>> 0)); // 7e61db: push esi
        R.push((R.edi >>> 0)); // 7e61dc: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 7e61dd: mov edi, ecx
        R.ecx = (R.m.u32(((0x9cf684) | 0) >>> 0)) | 0; // 7e61df: mov ecx, dword ptr [0x9cf684]
        R.push(0xa3); // 7e61e5: push 0xa3
        R.m.w32(((R.eax + R.ecx * 4) | 0) >>> 0, (R.edi >>> 0)); // 7e61ea: mov dword ptr [eax + ecx*4], edi
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 7e61ed: call 0x944cf1
        R.esi = ((R.eax >>> 0)) | 0; // 7e61f2: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7e61f4: add esp, 4
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.esi >>> 0)); // 7e61f7: mov dword ptr [esp + 8], esi
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7e61fb: test esi, esi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 7e61fd: mov dword ptr [esp + 0x14], 0
        if (R.zf) { pc = 0x7e6230; continue; } // 7e6205: je 0x7e6230
        pc = 0x7e6207; continue;
      case 0x7e6207:
        R.ecx = ((R.esi >>> 0)) | 0; // 7e6207: mov ecx, esi
        R.call(0x48c580, { n: 0, thisEcx: true, calleeClean: false }); // 7e6209: call 0x48c580
        R.m.w32(((R.esi) | 0) >>> 0, 0x96f074); // 7e620e: mov dword ptr [esi], 0x96f074
        R.eax = (R.m.u32(((0x9cf794) | 0) >>> 0)) | 0; // 7e6214: mov eax, dword ptr [0x9cf794]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7e6219: lea ecx, [eax + eax*2]
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 7e621c: lea edx, [ecx + ecx*8]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 7e621f: shl edx, 2
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7e6222: sub edx, eax
        R.eax = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 7e6224: mov eax, dword ptr [0xae23d0]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7e6229: add edx, eax
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 7e622b: mov dword ptr [esi + 4], edx
        pc = 0x7e6232; continue; // 7e622e: jmp 0x7e6232
      case 0x7e6230:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 7e6230: xor esi, esi
        pc = 0x7e6232; continue;
      case 0x7e6232:
        R.m.w32(((R.edi + 0xa3) | 0) >>> 0, (R.esi >>> 0)); // 7e6232: mov dword ptr [edi + 0xa3], esi
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 7e6238: mov eax, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((0x9cf794) | 0) >>> 0)) | 0; // 7e623d: mov ecx, dword ptr [0x9cf794]
        R.push(0xa3); // 7e6243: push 0xa3
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0xffffffff); // 7e6248: mov dword ptr [esp + 0x18], 0xffffffff
        R.m.w32(((R.eax + R.ecx * 4) | 0) >>> 0, (R.esi >>> 0)); // 7e6250: mov dword ptr [eax + ecx*4], esi
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 7e6253: call 0x944cf1
        R.esi = ((R.eax >>> 0)) | 0; // 7e6258: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7e625a: add esp, 4
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.esi >>> 0)); // 7e625d: mov dword ptr [esp + 8], esi
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7e6261: test esi, esi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x1); // 7e6263: mov dword ptr [esp + 0x14], 1
        if (R.zf) { pc = 0x7e6296; continue; } // 7e626b: je 0x7e6296
        pc = 0x7e626d; continue;
      case 0x7e626d:
        R.ecx = ((R.esi >>> 0)) | 0; // 7e626d: mov ecx, esi
        R.call(0x48c580, { n: 0, thisEcx: true, calleeClean: false }); // 7e626f: call 0x48c580
        R.m.w32(((R.esi) | 0) >>> 0, 0x96efe4); // 7e6274: mov dword ptr [esi], 0x96efe4
        R.eax = (R.m.u32(((0x9cf798) | 0) >>> 0)) | 0; // 7e627a: mov eax, dword ptr [0x9cf798]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7e627f: lea ecx, [eax + eax*2]
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 7e6282: lea edx, [ecx + ecx*8]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 7e6285: shl edx, 2
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7e6288: sub edx, eax
        R.eax = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 7e628a: mov eax, dword ptr [0xae23d0]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7e628f: add edx, eax
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 7e6291: mov dword ptr [esi + 4], edx
        pc = 0x7e6298; continue; // 7e6294: jmp 0x7e6298
      case 0x7e6296:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 7e6296: xor esi, esi
        pc = 0x7e6298; continue;
      case 0x7e6298:
        R.m.w32(((R.edi + 0xa7) | 0) >>> 0, (R.esi >>> 0)); // 7e6298: mov dword ptr [edi + 0xa7], esi
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 7e629e: mov eax, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((0x9cf798) | 0) >>> 0)) | 0; // 7e62a3: mov ecx, dword ptr [0x9cf798]
        R.edi = (R.pop()) | 0; // 7e62a9: pop edi
        R.m.w32(((R.eax + R.ecx * 4) | 0) >>> 0, (R.esi >>> 0)); // 7e62aa: mov dword ptr [eax + ecx*4], esi
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 7e62ad: mov eax, dword ptr [0xadadfc]
        R.edx = (R.m.u32(((0x9cf5cc) | 0) >>> 0)) | 0; // 7e62b2: mov edx, dword ptr [0x9cf5cc]
        R.esi = (R.pop()) | 0; // 7e62b8: pop esi
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 7e62b9: mov ecx, dword ptr [eax + edx*4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7e62bc: test ecx, ecx
        if (R.zf) { pc = 0x7e62f1; continue; } // 7e62be: je 0x7e62f1
        pc = 0x7e62c0; continue;
      case 0x7e62c0:
        R.edx = (R.m.u32(((0x9cf5d8) | 0) >>> 0)) | 0; // 7e62c0: mov edx, dword ptr [0x9cf5d8]
        R.ecx = (R.m.u32(((R.ecx + 0xee) | 0) >>> 0)) | 0; // 7e62c6: mov ecx, dword ptr [ecx + 0xee]
        R.m.w32(((R.eax + R.edx * 4) | 0) >>> 0, (R.ecx >>> 0)); // 7e62cc: mov dword ptr [eax + edx*4], ecx
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 7e62cf: mov eax, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((0x9cf5cc) | 0) >>> 0)) | 0; // 7e62d4: mov ecx, dword ptr [0x9cf5cc]
        R.edx = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 7e62da: mov edx, dword ptr [eax + ecx*4]
        R.ecx = (R.m.u32(((R.edx + 0xf2) | 0) >>> 0)) | 0; // 7e62dd: mov ecx, dword ptr [edx + 0xf2]
        R.edx = (R.m.u32(((0x9cf548) | 0) >>> 0)) | 0; // 7e62e3: mov edx, dword ptr [0x9cf548]
        R.m.w32(((R.eax + R.edx * 4) | 0) >>> 0, (R.ecx >>> 0)); // 7e62e9: mov dword ptr [eax + edx*4], ecx
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 7e62ec: mov eax, dword ptr [0xadadfc]
        pc = 0x7e62f1; continue;
      case 0x7e62f1:
        R.ecx = (R.m.u32(((0x9cf624) | 0) >>> 0)) | 0; // 7e62f1: mov ecx, dword ptr [0x9cf624]
        R.ecx = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 7e62f7: mov ecx, dword ptr [eax + ecx*4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7e62fa: test ecx, ecx
        if (R.zf) { pc = 0x7e630d; continue; } // 7e62fc: je 0x7e630d
        pc = 0x7e62fe; continue;
      case 0x7e62fe:
        R.edx = (R.m.u32(((R.ecx + 0xee) | 0) >>> 0)) | 0; // 7e62fe: mov edx, dword ptr [ecx + 0xee]
        R.ecx = (R.m.u32(((0x9cf6b0) | 0) >>> 0)) | 0; // 7e6304: mov ecx, dword ptr [0x9cf6b0]
        R.m.w32(((R.eax + R.ecx * 4) | 0) >>> 0, (R.edx >>> 0)); // 7e630a: mov dword ptr [eax + ecx*4], edx
        pc = 0x7e630d; continue;
      case 0x7e630d:
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 7e630d: mov ecx, dword ptr [esp + 4]
        /* fs */ // 7e6311: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7e6318: add esp, 0x10
        return R.ret(0); // 7e631b: ret 
      default: throw new Error(`f_7e61c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
