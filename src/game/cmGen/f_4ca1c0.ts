// 0x4ca1c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4ca1c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4ca1c0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4ca1c0:
        R.push((R.ecx >>> 0)); // 4ca1c0: push ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 4ca1c1: mov eax, ecx
        R.push((R.ebx >>> 0)); // 4ca1c3: push ebx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 4ca1c4: xor ebx, ebx
        R.ecx = (R.m.u32(((R.eax + 0x2c) | 0) >>> 0)) | 0; // 4ca1c6: mov ecx, dword ptr [eax + 0x2c]
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.ebx >>> 0)); // 4ca1c9: mov dword ptr [esp + 4], ebx
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 4ca1cd: cmp ecx, ebx
        if (R.cLE) { pc = 0x4ca272; continue; } // 4ca1cf: jle 0x4ca272
        pc = 0x4ca1d5; continue;
      case 0x4ca1d5:
        R.push((R.ebp >>> 0)); // 4ca1d5: push ebp
        R.push((R.esi >>> 0)); // 4ca1d6: push esi
        R.push((R.edi >>> 0)); // 4ca1d7: push edi
        pc = 0x4ca1d8; continue;
      case 0x4ca1d8:
        R.esi = (R.m.u32(((R.eax + 0x28) | 0) >>> 0)) | 0; // 4ca1d8: mov esi, dword ptr [eax + 0x28]
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4ca1db: mov ebp, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.ebx + R.esi) | 0) >>> 0)) | 0; // 4ca1df: mov edx, dword ptr [ebx + esi]
        R.edi = (((R.ebx + R.esi) | 0)) | 0; // 4ca1e2: lea edi, [ebx + esi]
        R.sub((R.edx >>> 0), R.m.u32(((R.ebp) | 0) >>> 0), 32); // 4ca1e5: cmp edx, dword ptr [ebp]
        if (!R.zf) { pc = 0x4ca258; continue; } // 4ca1e8: jne 0x4ca258
        pc = 0x4ca1ea; continue;
      case 0x4ca1ea:
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 4ca1ea: mov ebp, dword ptr [esp + 0x1c]
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 4ca1ee: mov edx, dword ptr [esp + 0x20]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 4ca1f2: test ebp, ebp
        if (!R.zf) { pc = 0x4ca205; continue; } // 4ca1f4: jne 0x4ca205
        pc = 0x4ca1f6; continue;
      case 0x4ca1f6:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 4ca1f6: test edx, edx
        if (R.zf) { pc = 0x4ca22d; continue; } // 4ca1f8: je 0x4ca22d
        pc = 0x4ca1fa; continue;
      case 0x4ca1fa:
        R.ebp = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 4ca1fa: mov ebp, dword ptr [edi + 4]
        R.sub((R.ebp >>> 0), R.m.u32(((R.edx) | 0) >>> 0), 32); // 4ca1fd: cmp ebp, dword ptr [edx]
        if (R.zf) { pc = 0x4ca22d; continue; } // 4ca1ff: je 0x4ca22d
        pc = 0x4ca201; continue;
      case 0x4ca201:
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 4ca201: mov ebp, dword ptr [esp + 0x1c]
        pc = 0x4ca205; continue;
      case 0x4ca205:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 4ca205: test edx, edx
        if (!R.zf) { pc = 0x4ca217; continue; } // 4ca207: jne 0x4ca217
        pc = 0x4ca209; continue;
      case 0x4ca209:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 4ca209: test ebp, ebp
        if (R.zf) { pc = 0x4ca258; continue; } // 4ca20b: je 0x4ca258
        pc = 0x4ca20d; continue;
      case 0x4ca20d:
        R.edx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 4ca20d: mov edx, dword ptr [edi + 8]
        R.sub((R.edx >>> 0), R.m.u32(((R.ebp) | 0) >>> 0), 32); // 4ca210: cmp edx, dword ptr [ebp]
        if (!R.zf) { pc = 0x4ca258; continue; } // 4ca213: jne 0x4ca258
        pc = 0x4ca215; continue;
      case 0x4ca215:
        pc = 0x4ca22d; continue; // 4ca215: jmp 0x4ca22d
      case 0x4ca217:
        R.ebp = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 4ca217: mov ebp, dword ptr [edi + 4]
        R.sub((R.ebp >>> 0), R.m.u32(((R.edx) | 0) >>> 0), 32); // 4ca21a: cmp ebp, dword ptr [edx]
        if (!R.zf) { pc = 0x4ca258; continue; } // 4ca21c: jne 0x4ca258
        pc = 0x4ca21e; continue;
      case 0x4ca21e:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 4ca21e: mov edx, dword ptr [esp + 0x1c]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 4ca222: test edx, edx
        if (R.zf) { pc = 0x4ca258; continue; } // 4ca224: je 0x4ca258
        pc = 0x4ca226; continue;
      case 0x4ca226:
        R.ebp = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 4ca226: mov ebp, dword ptr [edi + 8]
        R.sub((R.ebp >>> 0), R.m.u32(((R.edx) | 0) >>> 0), 32); // 4ca229: cmp ebp, dword ptr [edx]
        if (!R.zf) { pc = 0x4ca258; continue; } // 4ca22b: jne 0x4ca258
        pc = 0x4ca22d; continue;
      case 0x4ca22d:
        R.edx = (((R.ecx * 8) | 0)) | 0; // 4ca22d: lea edx, [ecx*8]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 4ca234: sub edx, ecx
        R.ecx = (((R.esi + R.edx * 2) | 0)) | 0; // 4ca236: lea ecx, [esi + edx*2]
        R.esi = (((R.edx + R.ecx + -0x15) | 0)) | 0; // 4ca239: lea esi, [edx + ecx - 0x15]
        R.ecx = (0x5) | 0; // 4ca23d: mov ecx, 5
        R.str('rep movsd'); // 4ca242: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4ca244: mov edx, dword ptr [esp + 0x10]
        R.str('movsb'); // 4ca248: movsb byte ptr es:[edi], byte ptr [esi]
        R.esi = (R.m.u32(((R.eax + 0x2c) | 0) >>> 0)) | 0; // 4ca249: mov esi, dword ptr [eax + 0x2c]
        R.esi = (R.incdec((R.esi >>> 0), -1, 32)) | 0; // 4ca24c: dec esi
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 4ca24d: dec edx
        R.m.w32(((R.eax + 0x2c) | 0) >>> 0, (R.esi >>> 0)); // 4ca24e: mov dword ptr [eax + 0x2c], esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 4ca251: mov dword ptr [esp + 0x10], edx
        R.ebx = (R.sub((R.ebx >>> 0), 0x15, 32)) | 0; // 4ca255: sub ebx, 0x15
        pc = 0x4ca258; continue;
      case 0x4ca258:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4ca258: mov edx, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.eax + 0x2c) | 0) >>> 0)) | 0; // 4ca25c: mov ecx, dword ptr [eax + 0x2c]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 4ca25f: inc edx
        R.ebx = (R.add((R.ebx >>> 0), 0x15, 32)) | 0; // 4ca260: add ebx, 0x15
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 4ca263: cmp edx, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 4ca265: mov dword ptr [esp + 0x10], edx
        if (R.cL) { pc = 0x4ca1d8; continue; } // 4ca269: jl 0x4ca1d8
        pc = 0x4ca26f; continue;
      case 0x4ca26f:
        R.edi = (R.pop()) | 0; // 4ca26f: pop edi
        R.esi = (R.pop()) | 0; // 4ca270: pop esi
        R.ebp = (R.pop()) | 0; // 4ca271: pop ebp
        pc = 0x4ca272; continue;
      case 0x4ca272:
        R.ecx = (R.m.u32(((R.eax + 0x2c) | 0) >>> 0)) | 0; // 4ca272: mov ecx, dword ptr [eax + 0x2c]
        R.ebx = (R.pop()) | 0; // 4ca275: pop ebx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 4ca276: test ecx, ecx
        if (R.zf) { pc = 0x4ca28e; continue; } // 4ca278: je 0x4ca28e
        pc = 0x4ca27a; continue;
      case 0x4ca27a:
        R.edx = (R.m.u32(((R.eax + 0x28) | 0) >>> 0)) | 0; // 4ca27a: mov edx, dword ptr [eax + 0x28]
        R.push(0x4dc970); // 4ca27d: push 0x4dc970
        R.push(0x15); // 4ca282: push 0x15
        R.push((R.ecx >>> 0)); // 4ca284: push ecx
        R.push((R.edx >>> 0)); // 4ca285: push edx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 4ca286: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 4ca28b: add esp, 0x10
        pc = 0x4ca28e; continue;
      case 0x4ca28e:
        R.ecx = (R.pop()) | 0; // 4ca28e: pop ecx
        return R.ret(3); // 4ca28f: ret 0xc
      default: throw new Error(`f_4ca1c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
