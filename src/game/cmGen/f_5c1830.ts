// 0x5c1830 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 8e8560=5tc, 8e8e50=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5c1830(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5c1830;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5c1830:
        R.push((R.ecx >>> 0)); // 5c1830: push ecx
        R.push((R.esi >>> 0)); // 5c1831: push esi
        R.push((R.edi >>> 0)); // 5c1832: push edi
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5c1833: mov edi, dword ptr [esp + 0x1c]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 5c1837: lea eax, [esp + 8]
        R.push((R.eax >>> 0)); // 5c183b: push eax
        R.esi = ((R.ecx >>> 0)) | 0; // 5c183c: mov esi, ecx
        R.push((R.edi >>> 0)); // 5c183e: push edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 5c183f: mov dword ptr [esp + 0x10], 0
        R.call(0x8e8e50, { n: 2, thisEcx: true, calleeClean: true }); // 5c1847: call 0x8e8e50
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c184c: test eax, eax
        if (R.zf) { pc = 0x5c1911; continue; } // 5c184e: je 0x5c1911
        pc = 0x5c1854; continue;
      case 0x5c1854:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 5c1854: mov ecx, dword ptr [esp + 8]
        R.sub(R.m.u8(((R.ecx + 0x1) | 0) >>> 0), 0x1, 8); // 5c1858: cmp byte ptr [ecx + 1], 1
        if (!R.zf) { pc = 0x5c18ef; continue; } // 5c185c: jne 0x5c18ef
        pc = 0x5c1862; continue;
      case 0x5c1862:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5c1862: mov ecx, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 5c1866: mov edx, dword ptr [0xde1f54]
        R.push((R.ebp >>> 0)); // 5c186c: push ebp
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5c186d: mov eax, dword ptr [ecx]
        R.ebp = (R.m.u32(((R.edx + 0x91c) | 0) >>> 0)) | 0; // 5c186f: mov ebp, dword ptr [edx + 0x91c]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5c1875: mov edx, dword ptr [esp + 0x1c]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 5c1879: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 5c187c: add eax, ebp
        R.ebp = (R.pop()) | 0; // 5c187e: pop ebp
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5c187f: test edx, edx
        if (!R.zf) { pc = 0x5c18bb; continue; } // 5c1881: jne 0x5c18bb
        pc = 0x5c1883; continue;
      case 0x5c1883:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c1883: mov dl, byte ptr [eax + 1]
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5c1886: mov eax, dword ptr [esp + 0x20]
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 5c188a: cmp dl, 1
        if (R.cL) { pc = 0x5c18a4; continue; } // 5c188d: jl 0x5c18a4
        pc = 0x5c188f; continue;
      case 0x5c188f:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c188f: test eax, eax
        if (R.zf) { pc = 0x5c191e; continue; } // 5c1891: je 0x5c191e
        pc = 0x5c1897; continue;
      case 0x5c1897:
        R.m.w16(((R.eax) | 0) >>> 0, 0xf); // 5c1897: mov word ptr [eax], 0xf
        R.edi = (R.pop()) | 0; // 5c189c: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c189d: xor eax, eax
        R.esi = (R.pop()) | 0; // 5c189f: pop esi
        R.ecx = (R.pop()) | 0; // 5c18a0: pop ecx
        return R.ret(5); // 5c18a1: ret 0x14
      case 0x5c18a4:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5c18a4: mov edx, dword ptr [esp + 0x14]
        R.push((R.eax >>> 0)); // 5c18a8: push eax
        R.push((R.edi >>> 0)); // 5c18a9: push edi
        R.push(0x0); // 5c18aa: push 0
        R.push((R.edx >>> 0)); // 5c18ac: push edx
        R.push((R.ecx >>> 0)); // 5c18ad: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 5c18ae: mov ecx, esi
        R.call(0x8e8560, { n: 5, thisEcx: true, calleeClean: true }); // 5c18b0: call 0x8e8560
        R.edi = (R.pop()) | 0; // 5c18b5: pop edi
        R.esi = (R.pop()) | 0; // 5c18b6: pop esi
        R.ecx = (R.pop()) | 0; // 5c18b7: pop ecx
        return R.ret(5); // 5c18b8: ret 0x14
      case 0x5c18bb:
        R.push((R.ebx >>> 0)); // 5c18bb: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c18bc: mov bl, byte ptr [eax]
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5c18be: mov eax, dword ptr [esp + 0x24]
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 5c18c2: cmp bl, 1
        R.ebx = (R.pop()) | 0; // 5c18c5: pop ebx
        if (R.cL) { pc = 0x5c18d9; continue; } // 5c18c6: jl 0x5c18d9
        pc = 0x5c18c8; continue;
      case 0x5c18c8:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c18c8: test eax, eax
        if (R.zf) { pc = 0x5c191e; continue; } // 5c18ca: je 0x5c191e
        pc = 0x5c18cc; continue;
      case 0x5c18cc:
        R.m.w16(((R.eax) | 0) >>> 0, 0x10); // 5c18cc: mov word ptr [eax], 0x10
        R.edi = (R.pop()) | 0; // 5c18d1: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c18d2: xor eax, eax
        R.esi = (R.pop()) | 0; // 5c18d4: pop esi
        R.ecx = (R.pop()) | 0; // 5c18d5: pop ecx
        return R.ret(5); // 5c18d6: ret 0x14
      case 0x5c18d9:
        R.push((R.eax >>> 0)); // 5c18d9: push eax
        R.push((R.edi >>> 0)); // 5c18da: push edi
        R.push((R.edx >>> 0)); // 5c18db: push edx
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5c18dc: mov edx, dword ptr [esp + 0x20]
        R.push((R.edx >>> 0)); // 5c18e0: push edx
        R.push((R.ecx >>> 0)); // 5c18e1: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 5c18e2: mov ecx, esi
        R.call(0x8e8560, { n: 5, thisEcx: true, calleeClean: true }); // 5c18e4: call 0x8e8560
        R.edi = (R.pop()) | 0; // 5c18e9: pop edi
        R.esi = (R.pop()) | 0; // 5c18ea: pop esi
        R.ecx = (R.pop()) | 0; // 5c18eb: pop ecx
        return R.ret(5); // 5c18ec: ret 0x14
      case 0x5c18ef:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5c18ef: mov eax, dword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5c18f3: mov ecx, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5c18f7: mov edx, dword ptr [esp + 0x14]
        R.push((R.eax >>> 0)); // 5c18fb: push eax
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5c18fc: mov eax, dword ptr [esp + 0x14]
        R.push((R.edi >>> 0)); // 5c1900: push edi
        R.push((R.ecx >>> 0)); // 5c1901: push ecx
        R.push((R.edx >>> 0)); // 5c1902: push edx
        R.push((R.eax >>> 0)); // 5c1903: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 5c1904: mov ecx, esi
        R.call(0x8e8560, { n: 5, thisEcx: true, calleeClean: true }); // 5c1906: call 0x8e8560
        R.edi = (R.pop()) | 0; // 5c190b: pop edi
        R.esi = (R.pop()) | 0; // 5c190c: pop esi
        R.ecx = (R.pop()) | 0; // 5c190d: pop ecx
        return R.ret(5); // 5c190e: ret 0x14
      case 0x5c1911:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5c1911: mov eax, dword ptr [esp + 0x20]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c1915: test eax, eax
        if (R.zf) { pc = 0x5c191e; continue; } // 5c1917: je 0x5c191e
        pc = 0x5c1919; continue;
      case 0x5c1919:
        R.m.w16(((R.eax) | 0) >>> 0, 0x9); // 5c1919: mov word ptr [eax], 9
        pc = 0x5c191e; continue;
      case 0x5c191e:
        R.edi = (R.pop()) | 0; // 5c191e: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c191f: xor eax, eax
        R.esi = (R.pop()) | 0; // 5c1921: pop esi
        R.ecx = (R.pop()) | 0; // 5c1922: pop ecx
        return R.ret(5); // 5c1923: ret 0x14
      default: throw new Error(`f_5c1830: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
