// 0x767150 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 7671c0=4tc, 768130=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_767150(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x767150;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x767150:
        R.push((R.esi >>> 0)); // 767150: push esi
        R.push((R.edi >>> 0)); // 767151: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 767152: mov edi, ecx
        R.eax = (R.m.u32(((R.edi + 0x9) | 0) >>> 0)) | 0; // 767154: mov eax, dword ptr [edi + 9]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 767157: test eax, eax
        if (R.zf) { pc = 0x76715f; continue; } // 767159: je 0x76715f
        pc = 0x76715b; continue;
      case 0x76715b:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76715b: mov eax, dword ptr [eax]
        pc = 0x767162; continue; // 76715d: jmp 0x767162
      case 0x76715f:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 76715f: or eax, 0xffffffff
        pc = 0x767162; continue;
      case 0x767162:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 767162: mov ecx, dword ptr [esp + 0x10]
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 767166: mov esi, dword ptr [esp + 0xc]
        R.push((R.ecx >>> 0)); // 76716a: push ecx
        R.push((R.eax >>> 0)); // 76716b: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 76716c: mov ecx, esi
        R.call(0x768130, { n: 2, thisEcx: true, calleeClean: true }); // 76716e: call 0x768130
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 767173: test eax, eax
        if (R.zf) { pc = 0x7671b7; continue; } // 767175: je 0x7671b7
        pc = 0x767177; continue;
      case 0x767177:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 767177: mov eax, dword ptr [eax]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 767179: lea edx, [eax + eax*4]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 76717c: lea ecx, [eax + edx*2]
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 76717f: mov edx, dword ptr [0xae23bc]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 767185: lea ecx, [ecx + ecx*4]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 2 + 0x39) | 0) >>> 0)) | 0; // 767188: mov ecx, dword ptr [edx + ecx*2 + 0x39]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0xd) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76718c: mov dx, word ptr [esi + 0xd]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 767190: test ecx, ecx
        R.push((R.edx >>> 0)); // 767192: push edx
        if (R.zf) { pc = 0x7671a9; continue; } // 767193: je 0x7671a9
        pc = 0x767195; continue;
      case 0x767195:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 767195: mov dl, byte ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 767198: mov ecx, dword ptr [ecx]
        R.push((R.edx >>> 0)); // 76719a: push edx
        R.push((R.ecx >>> 0)); // 76719b: push ecx
        R.push((R.eax >>> 0)); // 76719c: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 76719d: mov ecx, edi
        R.call(0x7671c0, { n: 4, thisEcx: true, calleeClean: true }); // 76719f: call 0x7671c0
        R.edi = (R.pop()) | 0; // 7671a4: pop edi
        R.esi = (R.pop()) | 0; // 7671a5: pop esi
        return R.ret(2); // 7671a6: ret 8
      case 0x7671a9:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7671a9: mov cl, byte ptr [esi + 0xc]
        R.push((R.ecx >>> 0)); // 7671ac: push ecx
        R.push(0xffffffff); // 7671ad: push -1
        R.push((R.eax >>> 0)); // 7671af: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 7671b0: mov ecx, edi
        R.call(0x7671c0, { n: 4, thisEcx: true, calleeClean: true }); // 7671b2: call 0x7671c0
        pc = 0x7671b7; continue;
      case 0x7671b7:
        R.edi = (R.pop()) | 0; // 7671b7: pop edi
        R.esi = (R.pop()) | 0; // 7671b8: pop esi
        return R.ret(2); // 7671b9: ret 8
      default: throw new Error(`f_767150: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
