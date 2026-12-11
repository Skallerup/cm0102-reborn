// 0x942200 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 944840=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_942200(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x942200;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x942200:
        R.push((R.ebx >>> 0)); // 942200: push ebx
        R.ebx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 942201: mov ebx, dword ptr [esp + 0xc]
        R.push((R.ebp >>> 0)); // 942205: push ebp
        R.push((R.esi >>> 0)); // 942206: push esi
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 942207: mov esi, dword ptr [esp + 0x10]
        R.push((R.edi >>> 0)); // 94220b: push edi
        R.esi = (R.shl((R.esi >>> 0), 0x6, 32)) | 0; // 94220c: shl esi, 6
        R.eax = ((R.esi >>> 0)) | 0; // 94220f: mov eax, esi
        R.eax = (R.logic((R.eax >>> 0) | (R.ebx >>> 0), 32)) | 0; // 942211: or eax, ebx
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 942213: test al, 1
        if (!R.zf) { pc = 0x942224; continue; } // 942215: jne 0x942224
        pc = 0x942217; continue;
      case 0x942217:
        R.ebx = (R.sar((R.ebx >>> 0), 0x1, 32)) | 0; // 942217: sar ebx, 1
        R.esi = (R.sar((R.esi >>> 0), 0x1, 32)) | 0; // 942219: sar esi, 1
        R.ecx = ((R.ebx >>> 0)) | 0; // 94221b: mov ecx, ebx
        R.ecx = (R.logic((R.ecx >>> 0) | (R.esi >>> 0), 32)) | 0; // 94221d: or ecx, esi
        R.logic(((R.ecx >>> 0) & 0xff) & 0x1, 8); // 94221f: test cl, 1
        if (R.zf) { pc = 0x942217; continue; } // 942222: je 0x942217
        pc = 0x942224; continue;
      case 0x942224:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 942224: mov edi, dword ptr [esp + 0x1c]
        R.ebp = ((R.ebx >>> 0)) | 0; // 942228: mov ebp, ebx
        R.push((R.ebx >>> 0)); // 94222a: push ebx
        R.push((R.esi >>> 0)); // 94222b: push esi
        R.ebp = (R.sar((R.ebp >>> 0), 0x1, 32)) | 0; // 94222c: sar ebp, 1
        R.m.w16(((R.edi + 0x10) | 0) >>> 0, 0x2); // 94222e: mov word ptr [edi + 0x10], 2
        R.call(0x944840, { n: 2, thisEcx: false, calleeClean: false }); // 942234: call 0x944840
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 942239: add esp, 8
        R.sub((R.esi >>> 0), 0xffff8000, 32); // 94223c: cmp esi, 0xffff8000
        R.m.w32(((R.edi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 942242: mov dword ptr [edi + 0xc], eax
        if (R.cLE) { pc = 0x942280; continue; } // 942245: jle 0x942280
        pc = 0x942247; continue;
      case 0x942247:
        R.sub((R.esi >>> 0), 0x8000, 32); // 942247: cmp esi, 0x8000
        if (!R.cL) { pc = 0x942280; continue; } // 94224d: jge 0x942280
        pc = 0x94224f; continue;
      case 0x94224f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 94224f: xor eax, eax
        R.m.w16(((R.edi) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 942251: mov word ptr [edi], si
        R.logic(((R.ebx >>> 0) & 0xff) & 0x1, 8); // 942254: test bl, 1
        if (!R.zf) { pc = 0x942265; continue; } // 942257: jne 0x942265
        pc = 0x942259; continue;
      case 0x942259:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 942259: inc eax
        R.edx = ((R.ebx >>> 0)) | 0; // 94225a: mov edx, ebx
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 94225c: mov cl, al
        R.edx = (R.sar((R.edx >>> 0), ((R.ecx >>> 0) & 0xff), 32)) | 0; // 94225e: sar edx, cl
        R.logic(((R.edx >>> 0) & 0xff) & 0x1, 8); // 942260: test dl, 1
        if (R.zf) { pc = 0x942259; continue; } // 942263: je 0x942259
        pc = 0x942265; continue;
      case 0x942265:
        R.edx = ((R.ebx >>> 0)) | 0; // 942265: mov edx, ebx
        R.ecx = ((R.eax >>> 0)) | 0; // 942267: mov ecx, eax
        R.edx = (R.sar((R.edx >>> 0), ((R.ecx >>> 0) & 0xff), 32)) | 0; // 942269: sar edx, cl
        R.m.w16(((R.edi + 0x2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 94226b: mov word ptr [edi + 2], ax
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.ebx >>> 0)); // 94226f: mov dword ptr [edi + 4], ebx
        R.m.w32(((R.edi + 0x8) | 0) >>> 0, (R.ebp >>> 0)); // 942272: mov dword ptr [edi + 8], ebp
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 942275: dec edx
        R.edx = (R.neg((R.edx >>> 0), 32)) | 0; // 942276: neg edx
        R.edx = (R.sub((R.edx >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 942278: sbb edx, edx
        R.edx = (R.neg((R.edx >>> 0), 32)) | 0; // 94227a: neg edx
        R.m.w16(((R.edi + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 94227c: mov word ptr [edi + 0x10], dx
        pc = 0x942280; continue;
      case 0x942280:
        R.edi = (R.pop()) | 0; // 942280: pop edi
        R.esi = (R.pop()) | 0; // 942281: pop esi
        R.ebp = (R.pop()) | 0; // 942282: pop ebp
        R.ebx = (R.pop()) | 0; // 942283: pop ebx
        return R.ret(0); // 942284: ret 
      default: throw new Error(`f_942200: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
