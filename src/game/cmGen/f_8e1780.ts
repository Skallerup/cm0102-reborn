// 0x8e1780 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 5e8290=9, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 8d1130=4tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8e1780(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8e1780;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8e1780:
        R.eax = (0) | 0; // 8e1780: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 8e1786: push -1
        R.push(0x96470b); // 8e1788: push 0x96470b
        R.push((R.eax >>> 0)); // 8e178d: push eax
        /* fs */ // 8e178e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x358, 32)) | 0; // 8e1795: sub esp, 0x358
        R.push((R.ebx >>> 0)); // 8e179b: push ebx
        R.push((R.esi >>> 0)); // 8e179c: push esi
        R.push((R.edi >>> 0)); // 8e179d: push edi
        R.edi = (R.m.u32(((R.esp + 0x374) | 0) >>> 0)) | 0; // 8e179e: mov edi, dword ptr [esp + 0x374]
        R.push(0x1e); // 8e17a5: push 0x1e
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 8e17a7: mov eax, dword ptr [edi + 0xc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8e17aa: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8e17ad: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8e17b0: mov edx, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8e17b6: lea eax, [eax + eax*4]
        R.esi = (((R.edx + R.eax * 2) | 0)) | 0; // 8e17b9: lea esi, [edx + eax*2]
        R.eax = (((R.esp + 0xf0) | 0)) | 0; // 8e17bc: lea eax, [esp + 0xf0]
        R.push((R.eax >>> 0)); // 8e17c3: push eax
        R.push(0x2e); // 8e17c4: push 0x2e
        R.push((R.edi >>> 0)); // 8e17c6: push edi
        R.call(0x8d1130, { n: 4, thisEcx: true, calleeClean: true }); // 8e17c7: call 0x8d1130
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8e17cc: mov bl, al
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 8e17ce: test bl, bl
        if (R.zf) { pc = 0x8e19a5; continue; } // 8e17d0: je 0x8e19a5
        pc = 0x8e17d6; continue;
      case 0x8e17d6:
        R.push(0x0); // 8e17d6: push 0
        R.push(0xfb5); // 8e17d8: push 0xfb5
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8e17dd: lea ecx, [esp + 0x14]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 8e17e1: call 0x77bbe0
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8e17e6: mov ecx, dword ptr [esi]
        R.m.w32(((R.esp + 0x36c) | 0) >>> 0, 0x0); // 8e17e8: mov dword ptr [esp + 0x36c], 0
        R.push((R.ecx >>> 0)); // 8e17f3: push ecx
        R.push(0x0); // 8e17f4: push 0
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8e17f6: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e17fa: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8e17ff: mov edx, dword ptr [esi + 4]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8e1802: lea ecx, [esp + 0xc]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 8e1806: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 8e1809: push eax
        R.push(0x1); // 8e180a: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e180c: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8e1811: mov ecx, dword ptr [esi + 8]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8e1814: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8e1817: lea ecx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 8e181b: push edx
        R.push(0x2); // 8e181c: push 2
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e181e: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8e1823: mov eax, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 8e1826: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 8e1829: push ecx
        R.push(0x3); // 8e182a: push 3
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8e182c: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e1830: call 0x785790
        R.edx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 8e1835: mov edx, dword ptr [edi + 8]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8e1838: lea ecx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 8e183c: push edx
        R.push(0x4); // 8e183d: push 4
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e183f: call 0x785790
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8e1844: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8e184a: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8e184b: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e1850: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8e1852: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8e187c; continue; } // 8e1857: je 0x8e187c
        pc = 0x8e1859; continue;
      case 0x8e1859:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e1859: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8e185c: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 8e185f: cmp cl, 5
        if (R.zf) { pc = 0x8e187c; continue; } // 8e1862: je 0x8e187c
        pc = 0x8e1864; continue;
      case 0x8e1864:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8e1864: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8e1867: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8e186d: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8e1870: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e1873: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e1875: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8e1877: lea eax, [ecx + edx*4]
        pc = 0x8e187e; continue; // 8e187a: jmp 0x8e187e
      case 0x8e187c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8e187c: xor eax, eax
        pc = 0x8e187e; continue;
      case 0x8e187e:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8e187e: mov edx, dword ptr [eax]
        R.push((R.ebp >>> 0)); // 8e1880: push ebp
        R.push((R.edx >>> 0)); // 8e1881: push edx
        R.push(0x5); // 8e1882: push 5
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8e1884: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e1888: call 0x785790
        R.eax = (R.m.u32(((R.edi + 0x20) | 0) >>> 0)) | 0; // 8e188d: mov eax, dword ptr [edi + 0x20]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8e1890: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 8e1894: push eax
        R.push(0x6); // 8e1895: push 6
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e1897: call 0x785790
        R.ecx = (R.m.u32(((R.edi + 0x24) | 0) >>> 0)) | 0; // 8e189c: mov ecx, dword ptr [edi + 0x24]
        R.push((R.ecx >>> 0)); // 8e189f: push ecx
        R.push(0x7); // 8e18a0: push 7
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8e18a2: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e18a6: call 0x785790
        R.ebp = (R.m.u32(((R.esp + 0x37c) | 0) >>> 0)) | 0; // 8e18ab: mov ebp, dword ptr [esp + 0x37c]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8e18b2: lea ecx, [esp + 0x10]
        R.edx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 8e18b6: mov edx, dword ptr [ebp + 0xc]
        R.push((R.edx >>> 0)); // 8e18b9: push edx
        R.push(0x8); // 8e18ba: push 8
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e18bc: call 0x785790
        R.eax = (((R.m.u8(((R.edi + 0x2c) | 0) >>> 0)) << 24 >> 24)) | 0; // 8e18c1: movsx eax, byte ptr [edi + 0x2c]
        R.push((R.eax >>> 0)); // 8e18c5: push eax
        R.push(0x9); // 8e18c6: push 9
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8e18c8: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e18cc: call 0x785790
        R.ecx = (((R.m.u16(((R.ebp + 0x2d) | 0) >>> 0)) << 16 >> 16)) | 0; // 8e18d1: movsx ecx, word ptr [ebp + 0x2d]
        R.push((R.ecx >>> 0)); // 8e18d5: push ecx
        R.push(0xa); // 8e18d6: push 0xa
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8e18d8: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e18dc: call 0x785790
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 8e18e1: xor edx, edx
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8e18e3: lea ecx, [esp + 0x10]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x2f) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8e18e7: mov dx, word ptr [ebp + 0x2f]
        R.push((R.edx >>> 0)); // 8e18eb: push edx
        R.push(0xb); // 8e18ec: push 0xb
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e18ee: call 0x785790
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8e18f3: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8e18f9: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8e18fa: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e18ff: test eax, eax
        R.ebp = (R.pop()) | 0; // 8e1901: pop ebp
        if (!R.zf) { pc = 0x8e196f; continue; } // 8e1902: jne 0x8e196f
        pc = 0x8e1904; continue;
      case 0x8e1904:
        R.eax = (((R.esp + 0x164) | 0)) | 0; // 8e1904: lea eax, [esp + 0x164]
        R.ecx = (((R.esp + 0x264) | 0)) | 0; // 8e190b: lea ecx, [esp + 0x264]
        R.push((R.eax >>> 0)); // 8e1912: push eax
        R.push((R.ecx >>> 0)); // 8e1913: push ecx
        R.push(0x0); // 8e1914: push 0
        R.push(0x0); // 8e1916: push 0
        R.push(0xa8d514); // 8e1918: push 0xa8d514
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8e191d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8e1922: add esp, 0x14
        R.edx = (((R.esp + 0x164) | 0)) | 0; // 8e1925: lea edx, [esp + 0x164]
        R.eax = (((R.esp + 0x264) | 0)) | 0; // 8e192c: lea eax, [esp + 0x264]
        R.push(0x5e4c); // 8e1933: push 0x5e4c
        R.push((R.edx >>> 0)); // 8e1938: push edx
        R.push((R.eax >>> 0)); // 8e1939: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8e193a: call 0x90d130
        R.push((R.eax >>> 0)); // 8e193f: push eax
        R.push(0x9870e8); // 8e1940: push 0x9870e8
        R.push(0xae24d0); // 8e1945: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8e194a: call 0x944c9f
        R.push(0x0); // 8e194f: push 0
        R.push(0xae24d0); // 8e1951: push 0xae24d0
        R.push(0x9870e0); // 8e1956: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8e195b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8e1960: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 8e1963: mov dword ptr [0xb67a34], 0
        pc = 0x8e19a5; continue; // 8e196d: jmp 0x8e19a5
      case 0x8e196f:
        R.ecx = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 8e196f: mov ecx, dword ptr [eax + 0xc]
        R.push((R.ecx >>> 0)); // 8e1972: push ecx
        R.push(0xc); // 8e1973: push 0xc
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8e1975: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e1979: call 0x785790
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 8e197e: test bl, bl
        if (R.cLE) { pc = 0x8e19a5; continue; } // 8e1980: jle 0x8e19a5
        pc = 0x8e1982; continue;
      case 0x8e1982:
        R.esi = (((R.esp + 0xec) | 0)) | 0; // 8e1982: lea esi, [esp + 0xec]
        R.edi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8e1989: movsx edi, bl
        pc = 0x8e198c; continue;
      case 0x8e198c:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8e198c: mov edx, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8e198e: mov ecx, dword ptr [0xb7431c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 8e1994: lea eax, [esp + 0xc]
        R.push((R.edx >>> 0)); // 8e1998: push edx
        R.push((R.eax >>> 0)); // 8e1999: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 8e199a: call 0x7861e0
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 8e199f: add esi, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 8e19a2: dec edi
        if (!R.zf) { pc = 0x8e198c; continue; } // 8e19a3: jne 0x8e198c
        pc = 0x8e19a5; continue;
      case 0x8e19a5:
        R.ecx = (R.m.u32(((R.esp + 0x364) | 0) >>> 0)) | 0; // 8e19a5: mov ecx, dword ptr [esp + 0x364]
        R.edi = (R.pop()) | 0; // 8e19ac: pop edi
        R.esi = (R.pop()) | 0; // 8e19ad: pop esi
        R.ebx = (R.pop()) | 0; // 8e19ae: pop ebx
        /* fs */ // 8e19af: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x364, 32)) | 0; // 8e19b6: add esp, 0x364
        return R.ret(2); // 8e19bc: ret 8
      default: throw new Error(`f_8e1780: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
