// 0x4486c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 452710=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4486c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4486c0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4486c0:
        R.push((R.ebx >>> 0)); // 4486c0: push ebx
        R.push((R.esi >>> 0)); // 4486c1: push esi
        R.push((R.edi >>> 0)); // 4486c2: push edi
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4486c3: mov edi, dword ptr [esp + 0x10]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 4486c7: test edi, edi
        if (R.zf) { pc = 0x44874a; continue; } // 4486c9: je 0x44874a
        pc = 0x4486cb; continue;
      case 0x4486cb:
        R.eax = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 4486cb: mov eax, dword ptr [edi + 8]
        R.esi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4486ce: mov esi, dword ptr [0xae23b4]
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 4486d4: add esi, eax
        R.push(0x1); // 4486d6: push 1
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4486d8: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4486db: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4486de: add edx, eax
        R.esi = (((R.esi + R.edx * 4) | 0)) | 0; // 4486e0: lea esi, [esi + edx*4]
        R.push((R.esi >>> 0)); // 4486e3: push esi
        R.call(0x452710, { n: 2, thisEcx: true, calleeClean: true }); // 4486e4: call 0x452710
        R.ebx = ((R.eax >>> 0)) | 0; // 4486e9: mov ebx, eax
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 4486eb: test ebx, ebx
        if (R.zf) { pc = 0x44874a; continue; } // 4486ed: je 0x44874a
        pc = 0x4486ef; continue;
      case 0x4486ef:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4486ef: test esi, esi
        if (R.zf) { pc = 0x44874a; continue; } // 4486f1: je 0x44874a
        pc = 0x4486f3; continue;
      case 0x4486f3:
        R.eax = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 4486f3: movsx eax, word ptr [esi + 0x80]
        R.edi = (R.m.u32(((R.edi + 0x1b) | 0) >>> 0)) | 0; // 4486fa: mov edi, dword ptr [edi + 0x1b]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 4486fd: mov dword ptr [esp + 0x10], eax
        R.ecx = (((R.eax + R.eax * 2 + 0x7530) | 0)) | 0; // 448701: lea ecx, [eax + eax*2 + 0x7530]
        R.edx = (((R.eax + R.ecx * 8 + 0x2710) | 0)) | 0; // 448708: lea edx, [eax + ecx*8 + 0x2710]
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 44870f: shl edx, 1
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 448711: cmp edi, edx
        if (R.cL) { pc = 0x44874a; continue; } // 448713: jl 0x44874a
        pc = 0x448715; continue;
      case 0x448715:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 448715: mov eax, dword ptr [esp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 448719: test eax, eax
        if (R.zf) { pc = 0x448736; continue; } // 44871b: je 0x448736
        pc = 0x44871d; continue;
      case 0x44871d:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 44871d: fild dword ptr [esp + 0x10]
        R.fpush(R.st[0]); // 448721: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 448723: fmul st(1)
        R.st[0] = R.st[0] * 0.1; // 448725: fmul qword ptr [0x967880]
        R.ftol(); // 44872b: call 0x945640
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 448730: cmp edi, eax
        R.fpop(); // 448732: fstp st(0)
        if (R.cL) { pc = 0x44874a; continue; } // 448734: jl 0x44874a
        pc = 0x448736; continue;
      case 0x448736:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 448736: test edi, edi
        if (R.zf) { pc = 0x44874a; continue; } // 448738: je 0x44874a
        pc = 0x44873a; continue;
      case 0x44873a:
        R.sub((R.edi >>> 0), R.m.u32(((R.ebx + 0x313) | 0) >>> 0), 32); // 44873a: cmp edi, dword ptr [ebx + 0x313]
        if (R.cLE) { pc = 0x44874a; continue; } // 448740: jle 0x44874a
        pc = 0x448742; continue;
      case 0x448742:
        R.edi = (R.pop()) | 0; // 448742: pop edi
        R.esi = (R.pop()) | 0; // 448743: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 448744: mov al, 1
        R.ebx = (R.pop()) | 0; // 448746: pop ebx
        return R.ret(2); // 448747: ret 8
      case 0x44874a:
        R.edi = (R.pop()) | 0; // 44874a: pop edi
        R.esi = (R.pop()) | 0; // 44874b: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 44874c: xor al, al
        R.ebx = (R.pop()) | 0; // 44874e: pop ebx
        return R.ret(2); // 44874f: ret 8
      default: throw new Error(`f_4486c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
