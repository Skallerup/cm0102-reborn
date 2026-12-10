// 0x5986b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b900=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5986b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5986b0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5986b0:
        R.push((R.ebx >>> 0)); // 5986b0: push ebx
        R.push((R.esi >>> 0)); // 5986b1: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 5986b2: mov esi, ecx
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5986b4: mov edx, dword ptr [0xae23b4]
        R.push((R.edi >>> 0)); // 5986ba: push edi
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 5986bb: mov eax, dword ptr [esi + 8]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5986be: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5986c0: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5986c3: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5986c6: add ecx, eax
        R.edi = (((R.edx + R.ecx * 4) | 0)) | 0; // 5986c8: lea edi, [edx + ecx*4]
        R.push((R.edi >>> 0)); // 5986cb: push edi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 5986cc: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5986d1: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5986d4: test eax, eax
        if (!R.zf) { pc = 0x5987ac; continue; } // 5986d6: jne 0x5987ac
        pc = 0x5986dc; continue;
      case 0x5986dc:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5986dc: mov di, word ptr [edi + 0x80]
        R.ebx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5986e3: mov ebx, dword ptr [esi]
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5986e5: movsx ecx, di
        R.esi = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5986e8: mov esi, dword ptr [esi + 4]
        R.eax = (((R.ecx + R.ecx * 2 + 0x1770) | 0)) | 0; // 5986eb: lea eax, [ecx + ecx*2 + 0x1770]
        R.eax = (((R.ecx + R.eax * 8 + 0x7d0) | 0)) | 0; // 5986f2: lea eax, [ecx + eax*8 + 0x7d0]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 5986f9: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 5986fc: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 5986ff: shl eax, 2
        R.edx = R.eax < 0 ? -1 : 0; // 598702: cdq 
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 598703: cmp esi, edx
        if (R.cL) { pc = 0x598713; continue; } // 598705: jl 0x598713
        pc = 0x598707; continue;
      case 0x598707:
        if (!R.cLE) { pc = 0x59870d; continue; } // 598707: jg 0x59870d
        pc = 0x598709; continue;
      case 0x598709:
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 598709: cmp ebx, eax
        if (R.cBE) { pc = 0x598713; continue; } // 59870b: jbe 0x598713
        pc = 0x59870d; continue;
      case 0x59870d:
        R.edi = (R.pop()) | 0; // 59870d: pop edi
        R.esi = (R.pop()) | 0; // 59870e: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 59870f: mov al, 2
        R.ebx = (R.pop()) | 0; // 598711: pop ebx
        return R.ret(0); // 598712: ret 
      case 0x598713:
        R.edx = (((R.ecx + R.ecx * 2 + 0x2904) | 0)) | 0; // 598713: lea edx, [ecx + ecx*2 + 0x2904]
        R.eax = (((R.ecx + R.edx * 8 + 0xdac) | 0)) | 0; // 59871a: lea eax, [ecx + edx*8 + 0xdac]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 598721: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 598724: shl eax, 3
        R.edx = R.eax < 0 ? -1 : 0; // 598727: cdq 
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 598728: cmp esi, edx
        if (R.cL) { pc = 0x598738; continue; } // 59872a: jl 0x598738
        pc = 0x59872c; continue;
      case 0x59872c:
        if (!R.cLE) { pc = 0x598732; continue; } // 59872c: jg 0x598732
        pc = 0x59872e; continue;
      case 0x59872e:
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 59872e: cmp ebx, eax
        if (R.cBE) { pc = 0x598738; continue; } // 598730: jbe 0x598738
        pc = 0x598732; continue;
      case 0x598732:
        R.edi = (R.pop()) | 0; // 598732: pop edi
        R.esi = (R.pop()) | 0; // 598733: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 598734: mov al, 1
        R.ebx = (R.pop()) | 0; // 598736: pop ebx
        return R.ret(0); // 598737: ret 
      case 0x598738:
        R.eax = (((R.ecx + R.ecx * 2) | 0)) | 0; // 598738: lea eax, [ecx + ecx*2]
        R.eax = (((R.ecx + R.eax * 8) | 0)) | 0; // 59873b: lea eax, [ecx + eax*8]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 59873e: lea eax, [eax + eax*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 598741: lea edx, [eax + eax*4]
        R.eax = (0xffd9da60) | 0; // 598744: mov eax, 0xffd9da60
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 598749: shl edx, 2
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 59874c: sub eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 59874e: cdq 
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 59874f: cmp esi, edx
        if (!R.cLE) { pc = 0x59875f; continue; } // 598751: jg 0x59875f
        pc = 0x598753; continue;
      case 0x598753:
        if (R.cL) { pc = 0x598759; continue; } // 598753: jl 0x598759
        pc = 0x598755; continue;
      case 0x598755:
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 598755: cmp ebx, eax
        if (!R.cf) { pc = 0x59875f; continue; } // 598757: jae 0x59875f
        pc = 0x598759; continue;
      case 0x598759:
        R.edi = (R.pop()) | 0; // 598759: pop edi
        R.esi = (R.pop()) | 0; // 59875a: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0xfe) & 0xff) << 0)) | 0; // 59875b: mov al, 0xfe
        R.ebx = (R.pop()) | 0; // 59875d: pop ebx
        return R.ret(0); // 59875e: ret 
      case 0x59875f:
        R.sub(((R.edi >>> 0) & 0xffff), 0x1388, 16); // 59875f: cmp di, 0x1388
        if (!R.cL) { pc = 0x598788; continue; } // 598764: jge 0x598788
        pc = 0x598766; continue;
      case 0x598766:
        R.eax = ((R.ecx >>> 0)) | 0; // 598766: mov eax, ecx
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 598768: neg eax
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 59876a: shl eax, 2
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 59876d: sub eax, ecx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59876f: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 598772: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 598775: shl eax, 1
        R.edx = R.eax < 0 ? -1 : 0; // 598777: cdq 
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 598778: cmp esi, edx
        if (!R.cLE) { pc = 0x5987ac; continue; } // 59877a: jg 0x5987ac
        pc = 0x59877c; continue;
      case 0x59877c:
        if (R.cL) { pc = 0x5987a6; continue; } // 59877c: jl 0x5987a6
        pc = 0x59877e; continue;
      case 0x59877e:
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 59877e: cmp ebx, eax
        if (!R.cf) { pc = 0x5987ac; continue; } // 598780: jae 0x5987ac
        pc = 0x598782; continue;
      case 0x598782:
        R.edi = (R.pop()) | 0; // 598782: pop edi
        R.esi = (R.pop()) | 0; // 598783: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 598784: or al, 0xff
        R.ebx = (R.pop()) | 0; // 598786: pop ebx
        return R.ret(0); // 598787: ret 
      case 0x598788:
        R.eax = (0xea6) | 0; // 598788: mov eax, 0xea6
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 59878d: sub eax, ecx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 59878f: lea ecx, [eax + eax*2]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 598792: lea eax, [eax + ecx*8]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 598795: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 598798: shl eax, 3
        R.edx = R.eax < 0 ? -1 : 0; // 59879b: cdq 
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 59879c: cmp esi, edx
        if (!R.cLE) { pc = 0x5987ac; continue; } // 59879e: jg 0x5987ac
        pc = 0x5987a0; continue;
      case 0x5987a0:
        if (R.cL) { pc = 0x5987a6; continue; } // 5987a0: jl 0x5987a6
        pc = 0x5987a2; continue;
      case 0x5987a2:
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5987a2: cmp ebx, eax
        if (!R.cf) { pc = 0x5987ac; continue; } // 5987a4: jae 0x5987ac
        pc = 0x5987a6; continue;
      case 0x5987a6:
        R.edi = (R.pop()) | 0; // 5987a6: pop edi
        R.esi = (R.pop()) | 0; // 5987a7: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 5987a8: or al, 0xff
        R.ebx = (R.pop()) | 0; // 5987aa: pop ebx
        return R.ret(0); // 5987ab: ret 
      case 0x5987ac:
        R.edi = (R.pop()) | 0; // 5987ac: pop edi
        R.esi = (R.pop()) | 0; // 5987ad: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5987ae: xor al, al
        R.ebx = (R.pop()) | 0; // 5987b0: pop ebx
        return R.ret(0); // 5987b1: ret 
      default: throw new Error(`f_5986b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
