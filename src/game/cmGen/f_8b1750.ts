// 0x8b1750 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 4cf5f0=2tc, 5885c0=1, 5e8290=9, 62c400=1tc, 62c660=2tc, 867700=2tc, 8b2be0=2tc, 8b39f0=1tc, 8b41d0=2c, 8b4450=2tc, 8b4770=2c, 8b4b20=2tc, 8b4f50=1tc, 8b4f60=0t, 90d130=0, 944c9f=0, 944cff=5t, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8b1750(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8b1750;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x8b1750:
        R.esp = (R.sub((R.esp >>> 0), 0x434, 32)) | 0; // 8b1750: sub esp, 0x434
        R.push((R.ebx >>> 0)); // 8b1756: push ebx
        R.push((R.ebp >>> 0)); // 8b1757: push ebp
        R.push((R.esi >>> 0)); // 8b1758: push esi
        R.push((R.edi >>> 0)); // 8b1759: push edi
        R.edi = (R.m.u32(((R.esp + 0x448) | 0) >>> 0)) | 0; // 8b175a: mov edi, dword ptr [esp + 0x448]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 8b1761: xor esi, esi
        R.ebp = ((R.ecx >>> 0)) | 0; // 8b1763: mov ebp, ecx
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 8b1765: cmp edi, esi
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebp >>> 0)); // 8b1767: mov dword ptr [esp + 0x24], ebp
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.esi >>> 0)); // 8b176b: mov dword ptr [esp + 0x3c], esi
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0xff); // 8b176f: mov byte ptr [esp + 0x13], 0xff
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0xff); // 8b1774: mov byte ptr [esp + 0x12], 0xff
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.esi >>> 0)); // 8b1779: mov dword ptr [esp + 0x2c], esi
        if (!R.zf) { pc = 0x8b17b2; continue; } // 8b177d: jne 0x8b17b2
        pc = 0x8b177f; continue;
      case 0x8b177f:
        R.eax = (((R.esp + 0x144) | 0)) | 0; // 8b177f: lea eax, [esp + 0x144]
        R.ecx = (((R.esp + 0x44) | 0)) | 0; // 8b1786: lea ecx, [esp + 0x44]
        R.push((R.eax >>> 0)); // 8b178a: push eax
        R.push((R.ecx >>> 0)); // 8b178b: push ecx
        R.push((R.esi >>> 0)); // 8b178c: push esi
        R.push((R.esi >>> 0)); // 8b178d: push esi
        R.push(0xa8ccd0); // 8b178e: push 0xa8ccd0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8b1793: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8b1798: add esp, 0x14
        R.edx = (((R.esp + 0x144) | 0)) | 0; // 8b179b: lea edx, [esp + 0x144]
        R.eax = (((R.esp + 0x44) | 0)) | 0; // 8b17a2: lea eax, [esp + 0x44]
        R.push(0x18a); // 8b17a6: push 0x18a
        R.push((R.edx >>> 0)); // 8b17ab: push edx
        R.push((R.eax >>> 0)); // 8b17ac: push eax
        pc = 0x8b1852; continue; // 8b17ad: jmp 0x8b1852
      case 0x8b17b2:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8b17b2: mov ecx, dword ptr [edi]
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8b17b4: mov eax, dword ptr [0xae2364]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 8b17b9: cmp ecx, eax
        if (!R.cL) { pc = 0x8b2220; continue; } // 8b17bb: jge 0x8b2220
        pc = 0x8b17c1; continue;
      case 0x8b17c1:
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 8b17c1: mov eax, dword ptr [edi + 0x61]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 8b17c4: cmp eax, esi
        if (!R.zf) { pc = 0x8b17f8; continue; } // 8b17c6: jne 0x8b17f8
        pc = 0x8b17c8; continue;
      case 0x8b17c8:
        R.edx = (((R.esp + 0x44) | 0)) | 0; // 8b17c8: lea edx, [esp + 0x44]
        R.eax = (((R.esp + 0x144) | 0)) | 0; // 8b17cc: lea eax, [esp + 0x144]
        R.push((R.edx >>> 0)); // 8b17d3: push edx
        R.push((R.eax >>> 0)); // 8b17d4: push eax
        R.push((R.esi >>> 0)); // 8b17d5: push esi
        R.push((R.esi >>> 0)); // 8b17d6: push esi
        R.push(0xa8ccd0); // 8b17d7: push 0xa8ccd0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8b17dc: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8b17e1: add esp, 0x14
        R.ecx = (((R.esp + 0x44) | 0)) | 0; // 8b17e4: lea ecx, [esp + 0x44]
        R.edx = (((R.esp + 0x144) | 0)) | 0; // 8b17e8: lea edx, [esp + 0x144]
        R.push(0x195); // 8b17ef: push 0x195
        R.push((R.ecx >>> 0)); // 8b17f4: push ecx
        R.push((R.edx >>> 0)); // 8b17f5: push edx
        pc = 0x8b1852; continue; // 8b17f6: jmp 0x8b1852
      case 0x8b17f8:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 8b17f8: xor ecx, ecx
        R.push((R.edi >>> 0)); // 8b17fa: push edi
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 8b17fb: mov dword ptr [esp + 0x34], ecx
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8b17ff: mov byte ptr [esp + 0x38], cl
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8b1803: mov eax, dword ptr [eax]
        R.ecx = ((R.ebp >>> 0)) | 0; // 8b1805: mov ecx, ebp
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 8b1807: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((R.ebp + 0x651d) | 0) >>> 0)) | 0; // 8b180a: mov eax, dword ptr [ebp + 0x651d]
        R.ebx = (((R.eax + R.edx * 2) | 0)) | 0; // 8b1810: lea ebx, [eax + edx*2]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 8b1813: mov dword ptr [esp + 0x18], ebx
        R.call(0x8b39f0, { n: 1, thisEcx: true, calleeClean: true }); // 8b1817: call 0x8b39f0
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 8b181c: cmp eax, esi
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 8b181e: mov dword ptr [esp + 0x40], eax
        if (!R.zf) { pc = 0x8b188d; continue; } // 8b1822: jne 0x8b188d
        pc = 0x8b1824; continue;
      case 0x8b1824:
        R.ecx = (((R.esp + 0x44) | 0)) | 0; // 8b1824: lea ecx, [esp + 0x44]
        R.edx = (((R.esp + 0x144) | 0)) | 0; // 8b1828: lea edx, [esp + 0x144]
        R.push((R.ecx >>> 0)); // 8b182f: push ecx
        R.push((R.edx >>> 0)); // 8b1830: push edx
        R.push((R.esi >>> 0)); // 8b1831: push esi
        R.push((R.esi >>> 0)); // 8b1832: push esi
        R.push(0xa8ccd0); // 8b1833: push 0xa8ccd0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8b1838: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8b183d: add esp, 0x14
        R.eax = (((R.esp + 0x44) | 0)) | 0; // 8b1840: lea eax, [esp + 0x44]
        R.ecx = (((R.esp + 0x144) | 0)) | 0; // 8b1844: lea ecx, [esp + 0x144]
        R.push(0x1a3); // 8b184b: push 0x1a3
        R.push((R.eax >>> 0)); // 8b1850: push eax
        R.push((R.ecx >>> 0)); // 8b1851: push ecx
        pc = 0x8b1852; continue;
      case 0x8b1852:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8b1852: call 0x90d130
        R.push((R.eax >>> 0)); // 8b1857: push eax
        R.push(0x9870e8); // 8b1858: push 0x9870e8
        R.push(0xae24d0); // 8b185d: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8b1862: call 0x944c9f
        R.push((R.esi >>> 0)); // 8b1867: push esi
        R.push(0xae24d0); // 8b1868: push 0xae24d0
        R.push(0x9870e0); // 8b186d: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8b1872: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8b1877: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 8b187a: mov dword ptr [0xb67a34], esi
        R.edi = (R.pop()) | 0; // 8b1880: pop edi
        R.esi = (R.pop()) | 0; // 8b1881: pop esi
        R.ebp = (R.pop()) | 0; // 8b1882: pop ebp
        R.ebx = (R.pop()) | 0; // 8b1883: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x434, 32)) | 0; // 8b1884: add esp, 0x434
        return R.ret(2); // 8b188a: ret 8
      case 0x8b188d:
        R.logic(R.m.u8(((R.ebx + 0x5) | 0) >>> 0) & 0x20, 8); // 8b188d: test byte ptr [ebx + 5], 0x20
        if (!R.zf) { pc = 0x8b1bce; continue; } // 8b1891: jne 0x8b1bce
        pc = 0x8b1897; continue;
      case 0x8b1897:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8b1897: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 8b189d: push edi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8b189e: call 0x4cf5a0
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 8b18a3: cmp eax, esi
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8b18a5: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8b1bce; continue; } // 8b18aa: je 0x8b1bce
        pc = 0x8b18b0; continue;
      case 0x8b18b0:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8b18b0: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8b18b3: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8b18b9: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8b18bb: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8b18be: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8b18c1: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8b18c3: lea eax, [ecx + edx*4]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 8b18c6: cmp eax, esi
        if (R.zf) { pc = 0x8b1bce; continue; } // 8b18c8: je 0x8b1bce
        pc = 0x8b18ce; continue;
      case 0x8b18ce:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8b18ce: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 8b18d4: push edi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8b18d5: call 0x4cf5a0
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 8b18da: cmp eax, esi
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8b18dc: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8b18fb; continue; } // 8b18e1: je 0x8b18fb
        pc = 0x8b18e3; continue;
      case 0x8b18e3:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8b18e3: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8b18e6: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8b18ec: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8b18ef: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8b18f2: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8b18f4: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8b18f6: lea eax, [ecx + edx*4]
        pc = 0x8b18fd; continue; // 8b18f9: jmp 0x8b18fd
      case 0x8b18fb:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8b18fb: xor eax, eax
        pc = 0x8b18fd; continue;
      case 0x8b18fd:
        R.sub(R.m.u32(((R.eax + 0xcf) | 0) >>> 0), (R.esi >>> 0), 32); // 8b18fd: cmp dword ptr [eax + 0xcf], esi
        if (R.zf) { pc = 0x8b1bce; continue; } // 8b1903: je 0x8b1bce
        pc = 0x8b1909; continue;
      case 0x8b1909:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8b1909: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 8b190f: push edi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8b1910: call 0x4cf5a0
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 8b1915: cmp eax, esi
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8b1917: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8b1936; continue; } // 8b191c: je 0x8b1936
        pc = 0x8b191e; continue;
      case 0x8b191e:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8b191e: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8b1921: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8b1927: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8b192a: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8b192d: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8b192f: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8b1931: lea eax, [ecx + edx*4]
        pc = 0x8b1938; continue; // 8b1934: jmp 0x8b1938
      case 0x8b1936:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8b1936: xor eax, eax
        pc = 0x8b1938; continue;
      case 0x8b1938:
        R.edx = (R.m.u32(((R.eax + 0xcf) | 0) >>> 0)) | 0; // 8b1938: mov edx, dword ptr [eax + 0xcf]
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8b193e: mov eax, dword ptr [0xae2364]
        R.eax = (R.add((R.eax >>> 0), 0xfffffff0, 32)) | 0; // 8b1943: add eax, -0x10
        R.sub(R.m.u32(((R.edx) | 0) >>> 0), (R.eax >>> 0), 32); // 8b1946: cmp dword ptr [edx], eax
        if (R.cL) { pc = 0x8b1bce; continue; } // 8b1948: jl 0x8b1bce
        pc = 0x8b194e; continue;
      case 0x8b194e:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8b194e: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 8b1954: push edi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8b1955: call 0x4cf5a0
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 8b195a: cmp eax, esi
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8b195c: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8b197b; continue; } // 8b1961: je 0x8b197b
        pc = 0x8b1963; continue;
      case 0x8b1963:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8b1963: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8b1966: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8b196c: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8b196f: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8b1972: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8b1974: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8b1976: lea eax, [edx + ecx*4]
        pc = 0x8b197d; continue; // 8b1979: jmp 0x8b197d
      case 0x8b197b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8b197b: xor eax, eax
        pc = 0x8b197d; continue;
      case 0x8b197d:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8b197d: mov edx, dword ptr [esp + 0x14]
        R.edi = (R.m.u32(((R.eax + 0xcf) | 0) >>> 0)) | 0; // 8b1981: mov edi, dword ptr [eax + 0xcf]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b1987: mov al, byte ptr [edx + 5]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x20, 8)) & 0xff) << 0)) | 0; // 8b198a: or al, 0x20
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8b198c: xor bl, bl
        R.m.w8(((R.edx + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8b198e: mov byte ptr [edx + 5], al
        pc = 0x8b1991; continue;
      case 0x8b1991:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8b1991: mov eax, dword ptr [0xae2364]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8b1996: mov cl, bl
        R.eax = (R.sub((R.eax >>> 0), R.m.u32(((R.edi) | 0) >>> 0), 32)) | 0; // 8b1998: sub eax, dword ptr [edi]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 8b199a: dec eax
        if (R.sf) { pc = 0x8b19c6; continue; } // 8b199b: js 0x8b19c6
        pc = 0x8b199d; continue;
      case 0x8b199d:
        R.sub((R.eax >>> 0), 0x10, 32); // 8b199d: cmp eax, 0x10
        if (!R.cL) { pc = 0x8b19c6; continue; } // 8b19a0: jge 0x8b19c6
        pc = 0x8b19a2; continue;
      case 0x8b19a2:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 8b19a2: test bl, bl
        if (R.cL) { pc = 0x8b19ab; continue; } // 8b19a4: jl 0x8b19ab
        pc = 0x8b19a6; continue;
      case 0x8b19a6:
        R.sub(((R.ebx >>> 0) & 0xff), 0xa, 8); // 8b19a6: cmp bl, 0xa
        if (R.cL) { pc = 0x8b19ad; continue; } // 8b19a9: jl 0x8b19ad
        pc = 0x8b19ab; continue;
      case 0x8b19ab:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 8b19ab: mov cl, 1
        pc = 0x8b19ad; continue;
      case 0x8b19ad:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8b19ad: movsx ecx, cl
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8b19b0: lea eax, [eax + eax*4]
        R.ecx = (((R.ecx + R.eax * 2 + 0x7) | 0)) | 0; // 8b19b3: lea ecx, [ecx + eax*2 + 7]
        R.eax = ((R.ecx >>> 0)) | 0; // 8b19b7: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 8b19b9: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8b19bc: sub eax, ecx
        R.ecx = (((R.ebp + R.eax * 4) | 0)) | 0; // 8b19be: lea ecx, [ebp + eax*4]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8b19c2: add eax, ecx
        pc = 0x8b1a28; continue; // 8b19c4: jmp 0x8b1a28
      case 0x8b19c6:
        R.edx = (((R.esp + 0x44) | 0)) | 0; // 8b19c6: lea edx, [esp + 0x44]
        R.eax = (((R.esp + 0x144) | 0)) | 0; // 8b19ca: lea eax, [esp + 0x144]
        R.push((R.edx >>> 0)); // 8b19d1: push edx
        R.push((R.eax >>> 0)); // 8b19d2: push eax
        R.push((R.esi >>> 0)); // 8b19d3: push esi
        R.push((R.esi >>> 0)); // 8b19d4: push esi
        R.push(0xa8ccd0); // 8b19d5: push 0xa8ccd0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8b19da: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8b19df: add esp, 0x14
        R.ecx = (((R.esp + 0x44) | 0)) | 0; // 8b19e2: lea ecx, [esp + 0x44]
        R.edx = (((R.esp + 0x144) | 0)) | 0; // 8b19e6: lea edx, [esp + 0x144]
        R.push(0x68f); // 8b19ed: push 0x68f
        R.push((R.ecx >>> 0)); // 8b19f2: push ecx
        R.push((R.edx >>> 0)); // 8b19f3: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8b19f4: call 0x90d130
        R.push((R.eax >>> 0)); // 8b19f9: push eax
        R.push(0x9870e8); // 8b19fa: push 0x9870e8
        R.push(0xae24d0); // 8b19ff: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8b1a04: call 0x944c9f
        R.push((R.esi >>> 0)); // 8b1a09: push esi
        R.push(0xae24d0); // 8b1a0a: push 0xae24d0
        R.push(0x9870e0); // 8b1a0f: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8b1a14: call 0x5e8290
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 8b1a19: mov edx, dword ptr [esp + 0x38]
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8b1a1d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 8b1a20: mov dword ptr [0xb67a34], esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8b1a26: xor eax, eax
        pc = 0x8b1a28; continue;
      case 0x8b1a28:
        R.sub(R.m.u8(((R.eax + 0x15) | 0) >>> 0), 0x6, 8); // 8b1a28: cmp byte ptr [eax + 0x15], 6
        if (!R.zf) { pc = 0x8b1a37; continue; } // 8b1a2c: jne 0x8b1a37
        pc = 0x8b1a2e; continue;
      case 0x8b1a2e:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8b1a2e: mov byte ptr [esp + 0x12], bl
        pc = 0x8b1ade; continue; // 8b1a32: jmp 0x8b1ade
      case 0x8b1a37:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8b1a37: mov eax, dword ptr [0xae2364]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8b1a3c: mov cl, bl
        R.eax = (R.sub((R.eax >>> 0), R.m.u32(((R.edi) | 0) >>> 0), 32)) | 0; // 8b1a3e: sub eax, dword ptr [edi]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 8b1a40: dec eax
        if (R.sf) { pc = 0x8b1a6c; continue; } // 8b1a41: js 0x8b1a6c
        pc = 0x8b1a43; continue;
      case 0x8b1a43:
        R.sub((R.eax >>> 0), 0x10, 32); // 8b1a43: cmp eax, 0x10
        if (!R.cL) { pc = 0x8b1a6c; continue; } // 8b1a46: jge 0x8b1a6c
        pc = 0x8b1a48; continue;
      case 0x8b1a48:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 8b1a48: test bl, bl
        if (R.cL) { pc = 0x8b1a51; continue; } // 8b1a4a: jl 0x8b1a51
        pc = 0x8b1a4c; continue;
      case 0x8b1a4c:
        R.sub(((R.ebx >>> 0) & 0xff), 0xa, 8); // 8b1a4c: cmp bl, 0xa
        if (R.cL) { pc = 0x8b1a53; continue; } // 8b1a4f: jl 0x8b1a53
        pc = 0x8b1a51; continue;
      case 0x8b1a51:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 8b1a51: mov cl, 1
        pc = 0x8b1a53; continue;
      case 0x8b1a53:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8b1a53: movsx ecx, cl
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8b1a56: lea eax, [eax + eax*4]
        R.ecx = (((R.ecx + R.eax * 2 + 0x7) | 0)) | 0; // 8b1a59: lea ecx, [ecx + eax*2 + 7]
        R.eax = ((R.ecx >>> 0)) | 0; // 8b1a5d: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 8b1a5f: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8b1a62: sub eax, ecx
        R.ecx = (((R.ebp + R.eax * 4) | 0)) | 0; // 8b1a64: lea ecx, [ebp + eax*4]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8b1a68: add eax, ecx
        pc = 0x8b1ad4; continue; // 8b1a6a: jmp 0x8b1ad4
      case 0x8b1a6c:
        R.edx = (((R.esp + 0x244) | 0)) | 0; // 8b1a6c: lea edx, [esp + 0x244]
        R.eax = (((R.esp + 0x344) | 0)) | 0; // 8b1a73: lea eax, [esp + 0x344]
        R.push((R.edx >>> 0)); // 8b1a7a: push edx
        R.push((R.eax >>> 0)); // 8b1a7b: push eax
        R.push((R.esi >>> 0)); // 8b1a7c: push esi
        R.push((R.esi >>> 0)); // 8b1a7d: push esi
        R.push(0xa8ccd0); // 8b1a7e: push 0xa8ccd0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8b1a83: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8b1a88: add esp, 0x14
        R.ecx = (((R.esp + 0x244) | 0)) | 0; // 8b1a8b: lea ecx, [esp + 0x244]
        R.edx = (((R.esp + 0x344) | 0)) | 0; // 8b1a92: lea edx, [esp + 0x344]
        R.push(0x68f); // 8b1a99: push 0x68f
        R.push((R.ecx >>> 0)); // 8b1a9e: push ecx
        R.push((R.edx >>> 0)); // 8b1a9f: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8b1aa0: call 0x90d130
        R.push((R.eax >>> 0)); // 8b1aa5: push eax
        R.push(0x9870e8); // 8b1aa6: push 0x9870e8
        R.push(0xae24d0); // 8b1aab: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8b1ab0: call 0x944c9f
        R.push((R.esi >>> 0)); // 8b1ab5: push esi
        R.push(0xae24d0); // 8b1ab6: push 0xae24d0
        R.push(0x9870e0); // 8b1abb: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8b1ac0: call 0x5e8290
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 8b1ac5: mov edx, dword ptr [esp + 0x38]
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8b1ac9: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 8b1acc: mov dword ptr [0xb67a34], esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8b1ad2: xor eax, eax
        pc = 0x8b1ad4; continue;
      case 0x8b1ad4:
        R.sub(R.m.u8(((R.eax + 0x15) | 0) >>> 0), 0x1, 8); // 8b1ad4: cmp byte ptr [eax + 0x15], 1
        if (!R.zf) { pc = 0x8b1ade; continue; } // 8b1ad8: jne 0x8b1ade
        pc = 0x8b1ada; continue;
      case 0x8b1ada:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8b1ada: mov byte ptr [esp + 0x13], bl
        pc = 0x8b1ade; continue;
      case 0x8b1ade:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8b1ade: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), 0xa, 8); // 8b1ae0: cmp bl, 0xa
        if (R.cL) { pc = 0x8b1991; continue; } // 8b1ae3: jl 0x8b1991
        pc = 0x8b1ae9; continue;
      case 0x8b1ae9:
        R.eax = (R.m.u32(((R.esp + 0x448) | 0) >>> 0)) | 0; // 8b1ae9: mov eax, dword ptr [esp + 0x448]
        R.ecx = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 8b1af0: mov ecx, dword ptr [eax + 0x61]
        R.sub(R.m.u8(((R.ecx + 0xf) | 0) >>> 0), 0xf, 8); // 8b1af3: cmp byte ptr [ecx + 0xf], 0xf
        if (R.cL) { pc = 0x8b1b05; continue; } // 8b1af7: jl 0x8b1b05
        pc = 0x8b1af9; continue;
      case 0x8b1af9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b1af9: mov al, byte ptr [esp + 0x12]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 8b1afd: cmp al, 0xff
        if (R.zf) { pc = 0x8b1b05; continue; } // 8b1aff: je 0x8b1b05
        pc = 0x8b1b01; continue;
      case 0x8b1b01:
        R.m.w8(((R.edx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8b1b01: mov byte ptr [edx], al
        pc = 0x8b1b14; continue; // 8b1b03: jmp 0x8b1b14
      case 0x8b1b05:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b1b05: mov al, byte ptr [esp + 0x13]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 8b1b09: cmp al, 0xff
        if (R.zf) { pc = 0x8b1b11; continue; } // 8b1b0b: je 0x8b1b11
        pc = 0x8b1b0d; continue;
      case 0x8b1b0d:
        R.m.w8(((R.edx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8b1b0d: mov byte ptr [edx], al
        pc = 0x8b1b14; continue; // 8b1b0f: jmp 0x8b1b14
      case 0x8b1b11:
        R.m.w8(((R.edx) | 0) >>> 0, 0x1); // 8b1b11: mov byte ptr [edx], 1
        pc = 0x8b1b14; continue;
      case 0x8b1b14:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8b1b14: mov eax, dword ptr [0xae2364]
        R.ebx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8b1b19: mov ebx, dword ptr [edi]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b1b1b: mov cl, byte ptr [edx]
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 8b1b1d: sub eax, ebx
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 8b1b1f: dec eax
        if (R.sf) { pc = 0x8b1b4b; continue; } // 8b1b20: js 0x8b1b4b
        pc = 0x8b1b22; continue;
      case 0x8b1b22:
        R.sub((R.eax >>> 0), 0x10, 32); // 8b1b22: cmp eax, 0x10
        if (!R.cL) { pc = 0x8b1b4b; continue; } // 8b1b25: jge 0x8b1b4b
        pc = 0x8b1b27; continue;
      case 0x8b1b27:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 8b1b27: test cl, cl
        if (R.cL) { pc = 0x8b1b30; continue; } // 8b1b29: jl 0x8b1b30
        pc = 0x8b1b2b; continue;
      case 0x8b1b2b:
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 8b1b2b: cmp cl, 0xa
        if (R.cL) { pc = 0x8b1b32; continue; } // 8b1b2e: jl 0x8b1b32
        pc = 0x8b1b30; continue;
      case 0x8b1b30:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 8b1b30: mov cl, 1
        pc = 0x8b1b32; continue;
      case 0x8b1b32:
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8b1b32: lea edx, [eax + eax*4]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8b1b35: movsx eax, cl
        R.ecx = (((R.eax + R.edx * 2 + 0x7) | 0)) | 0; // 8b1b38: lea ecx, [eax + edx*2 + 7]
        R.eax = ((R.ecx >>> 0)) | 0; // 8b1b3c: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 8b1b3e: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8b1b41: sub eax, ecx
        R.ecx = (((R.ebp + R.eax * 4) | 0)) | 0; // 8b1b43: lea ecx, [ebp + eax*4]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8b1b47: add eax, ecx
        pc = 0x8b1baf; continue; // 8b1b49: jmp 0x8b1baf
      case 0x8b1b4b:
        R.edx = (((R.esp + 0x344) | 0)) | 0; // 8b1b4b: lea edx, [esp + 0x344]
        R.eax = (((R.esp + 0x244) | 0)) | 0; // 8b1b52: lea eax, [esp + 0x244]
        R.push((R.edx >>> 0)); // 8b1b59: push edx
        R.push((R.eax >>> 0)); // 8b1b5a: push eax
        R.push((R.esi >>> 0)); // 8b1b5b: push esi
        R.push((R.esi >>> 0)); // 8b1b5c: push esi
        R.push(0xa8ccd0); // 8b1b5d: push 0xa8ccd0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8b1b62: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8b1b67: add esp, 0x14
        R.ecx = (((R.esp + 0x344) | 0)) | 0; // 8b1b6a: lea ecx, [esp + 0x344]
        R.edx = (((R.esp + 0x244) | 0)) | 0; // 8b1b71: lea edx, [esp + 0x244]
        R.push(0x68f); // 8b1b78: push 0x68f
        R.push((R.ecx >>> 0)); // 8b1b7d: push ecx
        R.push((R.edx >>> 0)); // 8b1b7e: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8b1b7f: call 0x90d130
        R.push((R.eax >>> 0)); // 8b1b84: push eax
        R.push(0x9870e8); // 8b1b85: push 0x9870e8
        R.push(0xae24d0); // 8b1b8a: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8b1b8f: call 0x944c9f
        R.push((R.esi >>> 0)); // 8b1b94: push esi
        R.push(0xae24d0); // 8b1b95: push 0xae24d0
        R.push(0x9870e0); // 8b1b9a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8b1b9f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8b1ba4: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 8b1ba7: mov dword ptr [0xb67a34], esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8b1bad: xor eax, eax
        pc = 0x8b1baf; continue;
      case 0x8b1baf:
        R.ecx = ((R.eax >>> 0)) | 0; // 8b1baf: mov ecx, eax
        R.call(0x8b4f60, { n: 0, thisEcx: true, calleeClean: false }); // 8b1bb1: call 0x8b4f60
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 8b1bb6: mov ecx, dword ptr [0xb63d28]
        R.push((R.eax >>> 0)); // 8b1bbc: push eax
        R.eax = (R.m.u32(((R.esp + 0x44c) | 0) >>> 0)) | 0; // 8b1bbd: mov eax, dword ptr [esp + 0x44c]
        R.push((R.eax >>> 0)); // 8b1bc4: push eax
        R.call(0x62c660, { n: 2, thisEcx: true, calleeClean: true }); // 8b1bc5: call 0x62c660
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8b1bca: mov ebx, dword ptr [esp + 0x14]
        pc = 0x8b1bce; continue;
      case 0x8b1bce:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.ebp + 0x688d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8b1bce: mov di, word ptr [ebp + 0x688d]
        R.edi = ((R.edi & 0xffff0000) | (((R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.ebx + 0x1) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 8b1bd5: sub di, word ptr [ebx + 1]
        R.sub(((R.edi >>> 0) & 0xffff), ((R.esi >>> 0) & 0xffff), 16); // 8b1bd9: cmp di, si
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 8b1bdc: mov dword ptr [esp + 0x1c], edi
        if (!R.zf) { pc = 0x8b1bf0; continue; } // 8b1be0: jne 0x8b1bf0
        pc = 0x8b1be2; continue;
      case 0x8b1be2:
        R.sub(R.m.u16(((R.esp + 0x44c) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 8b1be2: cmp word ptr [esp + 0x44c], si
        if (R.zf) { pc = 0x8b2220; continue; } // 8b1bea: je 0x8b2220
        pc = 0x8b1bf0; continue;
      case 0x8b1bf0:
        R.logic(R.m.u8(((R.ebx + 0x5) | 0) >>> 0) & 0x20, 8); // 8b1bf0: test byte ptr [ebx + 5], 0x20
        if (R.zf) { pc = 0x8b1d3a; continue; } // 8b1bf4: je 0x8b1d3a
        pc = 0x8b1bfa; continue;
      case 0x8b1bfa:
        R.ebx = (R.m.u32(((R.esp + 0x448) | 0) >>> 0)) | 0; // 8b1bfa: mov ebx, dword ptr [esp + 0x448]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8b1c01: mov ecx, dword ptr [0xae1050]
        R.push((R.ebx >>> 0)); // 8b1c07: push ebx
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8b1c08: call 0x4cf5a0
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 8b1c0d: cmp eax, esi
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8b1c0f: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8b1cbc; continue; } // 8b1c14: je 0x8b1cbc
        pc = 0x8b1c1a; continue;
      case 0x8b1c1a:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8b1c1a: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8b1c1d: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8b1c23: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8b1c25: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8b1c28: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8b1c2b: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8b1c2d: lea eax, [edx + ecx*4]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 8b1c30: cmp eax, esi
        if (R.zf) { pc = 0x8b1cbc; continue; } // 8b1c32: je 0x8b1cbc
        pc = 0x8b1c38; continue;
      case 0x8b1c38:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8b1c38: mov ecx, dword ptr [0xae1050]
        R.push((R.ebx >>> 0)); // 8b1c3e: push ebx
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8b1c3f: call 0x4cf5a0
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 8b1c44: cmp eax, esi
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8b1c46: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8b1c65; continue; } // 8b1c4b: je 0x8b1c65
        pc = 0x8b1c4d; continue;
      case 0x8b1c4d:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8b1c4d: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8b1c50: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8b1c56: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8b1c59: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8b1c5c: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8b1c5e: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8b1c60: lea eax, [edx + ecx*4]
        pc = 0x8b1c67; continue; // 8b1c63: jmp 0x8b1c67
      case 0x8b1c65:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8b1c65: xor eax, eax
        pc = 0x8b1c67; continue;
      case 0x8b1c67:
        R.sub(R.m.u32(((R.eax + 0xcf) | 0) >>> 0), (R.esi >>> 0), 32); // 8b1c67: cmp dword ptr [eax + 0xcf], esi
        if (R.zf) { pc = 0x8b1cbc; continue; } // 8b1c6d: je 0x8b1cbc
        pc = 0x8b1c6f; continue;
      case 0x8b1c6f:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8b1c6f: mov ecx, dword ptr [0xae1050]
        R.push((R.ebx >>> 0)); // 8b1c75: push ebx
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8b1c76: call 0x4cf5a0
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 8b1c7b: cmp eax, esi
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8b1c7d: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8b1c9c; continue; } // 8b1c82: je 0x8b1c9c
        pc = 0x8b1c84; continue;
      case 0x8b1c84:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8b1c84: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8b1c87: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8b1c8d: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8b1c90: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8b1c93: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8b1c95: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8b1c97: lea eax, [edx + ecx*4]
        pc = 0x8b1c9e; continue; // 8b1c9a: jmp 0x8b1c9e
      case 0x8b1c9c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8b1c9c: xor eax, eax
        pc = 0x8b1c9e; continue;
      case 0x8b1c9e:
        R.eax = (R.m.u32(((R.eax + 0xcf) | 0) >>> 0)) | 0; // 8b1c9e: mov eax, dword ptr [eax + 0xcf]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8b1ca4: mov ecx, dword ptr [0xae2364]
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffff0, 32)) | 0; // 8b1caa: add ecx, -0x10
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ecx >>> 0), 32); // 8b1cad: cmp dword ptr [eax], ecx
        if (!R.cL) { pc = 0x8b1d3a; continue; } // 8b1caf: jge 0x8b1d3a
        pc = 0x8b1cb5; continue;
      case 0x8b1cb5:
        R.ebx = (R.m.u32(((R.esp + 0x448) | 0) >>> 0)) | 0; // 8b1cb5: mov ebx, dword ptr [esp + 0x448]
        pc = 0x8b1cbc; continue;
      case 0x8b1cbc:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8b1cbc: mov eax, dword ptr [esp + 0x14]
        R.push(0x32); // 8b1cc0: push 0x32
        R.push((R.ebx >>> 0)); // 8b1cc2: push ebx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b1cc3: mov cl, byte ptr [eax + 5]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xdf, 8)) & 0xff) << 0)) | 0; // 8b1cc6: and cl, 0xdf
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8b1cc9: mov byte ptr [eax + 5], cl
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 8b1ccc: mov ecx, dword ptr [0xb63d28]
        R.call(0x62c660, { n: 2, thisEcx: true, calleeClean: true }); // 8b1cd2: call 0x62c660
        R.eax = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 8b1cd7: mov eax, dword ptr [ebx + 0x61]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b1cda: mov cl, byte ptr [eax + 0xf]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8b1cdd: mov eax, dword ptr [eax]
        R.sub(((R.ecx >>> 0) & 0xff), 0xf, 8); // 8b1cdf: cmp cl, 0xf
        if (R.cL) { pc = 0x8b1cf3; continue; } // 8b1ce2: jl 0x8b1cf3
        pc = 0x8b1ce4; continue;
      case 0x8b1ce4:
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 8b1ce4: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((R.ebp + 0x651d) | 0) >>> 0)) | 0; // 8b1ce7: mov eax, dword ptr [ebp + 0x651d]
        R.m.w8(((R.eax + R.edx * 2) | 0) >>> 0, 0x6); // 8b1ced: mov byte ptr [eax + edx*2], 6
        pc = 0x8b1d00; continue; // 8b1cf1: jmp 0x8b1d00
      case 0x8b1cf3:
        R.edx = (R.m.u32(((R.ebp + 0x651d) | 0) >>> 0)) | 0; // 8b1cf3: mov edx, dword ptr [ebp + 0x651d]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 8b1cf9: lea ecx, [eax + eax*2]
        R.m.w8(((R.edx + R.ecx * 2) | 0) >>> 0, 0x1); // 8b1cfc: mov byte ptr [edx + ecx*2], 1
        pc = 0x8b1d00; continue;
      case 0x8b1d00:
        R.ecx = (R.m.u32(((R.esp + 0x448) | 0) >>> 0)) | 0; // 8b1d00: mov ecx, dword ptr [esp + 0x448]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 8b1d07: lea eax, [esp + 0x28]
        R.push((R.eax >>> 0)); // 8b1d0b: push eax
        R.push((R.ecx >>> 0)); // 8b1d0c: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 8b1d0d: mov ecx, ebp
        R.call(0x8b4b20, { n: 2, thisEcx: true, calleeClean: true }); // 8b1d0f: call 0x8b4b20
        R.esi = ((R.eax >>> 0)) | 0; // 8b1d14: mov esi, eax
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8b1d16: xor bl, bl
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8b1d18: test esi, esi
        if (R.cLE) { pc = 0x8b1d38; continue; } // 8b1d1a: jle 0x8b1d38
        pc = 0x8b1d1c; continue;
      case 0x8b1d1c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8b1d1c: xor eax, eax
        pc = 0x8b1d1e; continue;
      case 0x8b1d1e:
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 8b1d1e: mov edx, dword ptr [esp + 0x28]
        R.push(0x0); // 8b1d22: push 0
        R.ecx = ((R.ebp >>> 0)) | 0; // 8b1d24: mov ecx, ebp
        R.eax = (((R.edx + R.eax * 8) | 0)) | 0; // 8b1d26: lea eax, [edx + eax*8]
        R.push((R.eax >>> 0)); // 8b1d29: push eax
        R.call(0x8b4450, { n: 2, thisEcx: true, calleeClean: true }); // 8b1d2a: call 0x8b4450
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8b1d2f: inc bl
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8b1d31: movsx eax, bl
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 8b1d34: cmp eax, esi
        if (R.cL) { pc = 0x8b1d1e; continue; } // 8b1d36: jl 0x8b1d1e
        pc = 0x8b1d38; continue;
      case 0x8b1d38:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 8b1d38: xor esi, esi
        pc = 0x8b1d3a; continue;
      case 0x8b1d3a:
        R.sub(((R.edi >>> 0) & 0xffff), 0x1e, 16); // 8b1d3a: cmp di, 0x1e
        if (R.cBE) { pc = 0x8b1d48; continue; } // 8b1d3e: jbe 0x8b1d48
        pc = 0x8b1d40; continue;
      case 0x8b1d40:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x1e); // 8b1d40: mov dword ptr [esp + 0x1c], 0x1e
        pc = 0x8b1d48; continue;
      case 0x8b1d48:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8b1d48: mov edi, dword ptr [esp + 0x14]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x688d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8b1d4c: mov cx, word ptr [ebp + 0x688d]
        R.eax = (R.m.u32(((R.esp + 0x448) | 0) >>> 0)) | 0; // 8b1d53: mov eax, dword ptr [esp + 0x448]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 8b1d5a: lea edx, [esp + 0x28]
        R.m.w16(((R.edi + 0x1) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 8b1d5e: mov word ptr [edi + 1], cx
        R.push((R.edx >>> 0)); // 8b1d62: push edx
        R.push((R.eax >>> 0)); // 8b1d63: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 8b1d64: mov ecx, ebp
        R.call(0x8b4b20, { n: 2, thisEcx: true, calleeClean: true }); // 8b1d66: call 0x8b4b20
        R.ecx = ((R.eax >>> 0)) | 0; // 8b1d6b: mov ecx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b1d6d: mov al, byte ptr [edi + 5]
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 8b1d70: test al, 0x10
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.ecx >>> 0)); // 8b1d72: mov dword ptr [esp + 0x38], ecx
        if (R.zf) { pc = 0x8b1d81; continue; } // 8b1d76: je 0x8b1d81
        pc = 0x8b1d78; continue;
      case 0x8b1d78:
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 8b1d78: cmp ecx, esi
        if (!R.zf) { pc = 0x8b1d81; continue; } // 8b1d7a: jne 0x8b1d81
        pc = 0x8b1d7c; continue;
      case 0x8b1d7c:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xef, 8)) & 0xff) << 0)) | 0; // 8b1d7c: and al, 0xef
        R.m.w8(((R.edi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8b1d7e: mov byte ptr [edi + 5], al
        pc = 0x8b1d81; continue;
      case 0x8b1d81:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8b1d81: xor bl, bl
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8b1d83: mov byte ptr [esp + 0x20], bl
        pc = 0x8b1d87; continue;
      case 0x8b1d87:
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8b1d87: mov edi, dword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 8b1d8b: mov ecx, dword ptr [esp + 0x40]
        R.push((R.edi >>> 0)); // 8b1d8f: push edi
        R.call(0x8b4f50, { n: 1, thisEcx: true, calleeClean: true }); // 8b1d90: call 0x8b4f50
        R.edx = (R.m.u32(((R.esp + 0x448) | 0) >>> 0)) | 0; // 8b1d95: mov edx, dword ptr [esp + 0x448]
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 8b1d9c: movsx cx, al
        R.push((R.edx >>> 0)); // 8b1da0: push edx
        R.esi = (((R.ecx + R.ecx + 0x3c) | 0)) | 0; // 8b1da1: lea esi, [ecx + ecx + 0x3c]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8b1da5: mov ecx, dword ptr [0xae1050]
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8b1dab: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8b1db0: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8b1db2: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8b1dd1; continue; } // 8b1db7: je 0x8b1dd1
        pc = 0x8b1db9; continue;
      case 0x8b1db9:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8b1db9: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8b1dbc: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8b1dc2: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8b1dc5: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8b1dc8: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8b1dca: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8b1dcc: lea eax, [edx + ecx*4]
        pc = 0x8b1dd3; continue; // 8b1dcf: jmp 0x8b1dd3
      case 0x8b1dd1:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8b1dd1: xor eax, eax
        pc = 0x8b1dd3; continue;
      case 0x8b1dd3:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8b1dd3: mov ecx, dword ptr [esp + 0x24]
        R.push((R.edi >>> 0)); // 8b1dd7: push edi
        R.push((R.eax >>> 0)); // 8b1dd8: push eax
        R.call(0x8b41d0, { n: 2, thisEcx: false, calleeClean: true }); // 8b1dd9: call 0x8b41d0
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 8b1dde: movsx ecx, ax
        R.ecx = (R.sub((R.ecx >>> 0), 0x64, 32)) | 0; // 8b1de1: sub ecx, 0x64
        R.eax = (0x66666667) | 0; // 8b1de4: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 8b1de9: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 8b1deb: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 8b1ded: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 8b1def: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8b1df2: add edx, eax
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 8b1df4: add esi, edx
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 8b1df6: test si, si
        if (!R.cL) { pc = 0x8b1dff; continue; } // 8b1df9: jge 0x8b1dff
        pc = 0x8b1dfb; continue;
      case 0x8b1dfb:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 8b1dfb: xor ebp, ebp
        pc = 0x8b1e0d; continue; // 8b1dfd: jmp 0x8b1e0d
      case 0x8b1dff:
        R.sub(((R.esi >>> 0) & 0xffff), 0xc8, 16); // 8b1dff: cmp si, 0xc8
        R.ebp = (0xc8) | 0; // 8b1e04: mov ebp, 0xc8
        if (!R.cLE) { pc = 0x8b1e0d; continue; } // 8b1e09: jg 0x8b1e0d
        pc = 0x8b1e0b; continue;
      case 0x8b1e0b:
        R.ebp = ((R.esi >>> 0)) | 0; // 8b1e0b: mov ebp, esi
        pc = 0x8b1e0d; continue;
      case 0x8b1e0d:
        R.esi = (R.m.u32(((R.esp + 0x448) | 0) >>> 0)) | 0; // 8b1e0d: mov esi, dword ptr [esp + 0x448]
        R.eax = (0x55555556) | 0; // 8b1e14: mov eax, 0x55555556
        R.ecx = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b1e19: movsx ecx, byte ptr [esi + 0x5b]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 8b1e1d: imul ecx
        R.ecx = ((R.edx >>> 0)) | 0; // 8b1e1f: mov ecx, edx
        R.eax = (0x55555556) | 0; // 8b1e21: mov eax, 0x55555556
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 8b1e26: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 8b1e29: add edx, ecx
        R.ecx = (((R.m.u8(((R.esi + 0x58) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b1e2b: movsx ecx, byte ptr [esi + 0x58]
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), 0x6, 8)) & 0xff) << 0)) | 0; // 8b1e2f: sub dl, 6
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8b1e32: mov byte ptr [esp + 0x1b], dl
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 8b1e36: imul ecx
        R.eax = ((R.edx >>> 0)) | 0; // 8b1e38: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 8b1e3a: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8b1e3d: add edx, eax
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 8b1e3f: test bl, bl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8b1e41: mov byte ptr [esp + 0x13], dl
        if (!R.zf) { pc = 0x8b1e50; continue; } // 8b1e45: jne 0x8b1e50
        pc = 0x8b1e47; continue;
      case 0x8b1e47:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8b1e47: mov ecx, dword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b1e4b: mov al, byte ptr [ecx + 3]
        pc = 0x8b1e86; continue; // 8b1e4e: jmp 0x8b1e86
      case 0x8b1e50:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 8b1e50: cmp bl, 1
        if (!R.zf) { pc = 0x8b1e5e; continue; } // 8b1e53: jne 0x8b1e5e
        pc = 0x8b1e55; continue;
      case 0x8b1e55:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8b1e55: mov edx, dword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b1e59: mov al, byte ptr [edx + 3]
        pc = 0x8b1e89; continue; // 8b1e5c: jmp 0x8b1e89
      case 0x8b1e5e:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 8b1e5e: cmp bl, 2
        if (!R.zf) { pc = 0x8b1e6c; continue; } // 8b1e61: jne 0x8b1e6c
        pc = 0x8b1e63; continue;
      case 0x8b1e63:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8b1e63: mov eax, dword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b1e67: mov al, byte ptr [eax + 4]
        pc = 0x8b1e86; continue; // 8b1e6a: jmp 0x8b1e86
      case 0x8b1e6c:
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 8b1e6c: cmp bl, 3
        if (!R.zf) { pc = 0x8b1e7a; continue; } // 8b1e6f: jne 0x8b1e7a
        pc = 0x8b1e71; continue;
      case 0x8b1e71:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8b1e71: mov ecx, dword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b1e75: mov al, byte ptr [ecx + 4]
        pc = 0x8b1e89; continue; // 8b1e78: jmp 0x8b1e89
      case 0x8b1e7a:
        R.sub(((R.ebx >>> 0) & 0xff), 0x4, 8); // 8b1e7a: cmp bl, 4
        if (!R.zf) { pc = 0x8b1e90; continue; } // 8b1e7d: jne 0x8b1e90
        pc = 0x8b1e7f; continue;
      case 0x8b1e7f:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8b1e7f: mov edx, dword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b1e83: mov al, byte ptr [edx + 5]
        pc = 0x8b1e86; continue;
      case 0x8b1e86:
        R.eax = ((R.eax & 0xffffff00) | (((R.shl(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 8b1e86: shl al, 4
        pc = 0x8b1e89; continue;
      case 0x8b1e89:
        R.eax = ((R.eax & 0xffffff00) | (((R.sar(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 8b1e89: sar al, 4
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8b1e8c: mov byte ptr [esp + 0x12], al
        pc = 0x8b1e90; continue;
      case 0x8b1e90:
        R.sub(R.m.u16(((R.esp + 0x1c) | 0) >>> 0), 0x0, 16); // 8b1e90: cmp word ptr [esp + 0x1c], 0
        if (R.cBE) { pc = 0x8b1f86; continue; } // 8b1e96: jbe 0x8b1f86
        pc = 0x8b1e9c; continue;
      case 0x8b1e9c:
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8b1e9c: mov esi, dword ptr [esp + 0x1c]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8b1ea0: movsx eax, bl
        R.esi = (R.logic((R.esi >>> 0) & 0xffff, 32)) | 0; // 8b1ea3: and esi, 0xffff
        R.edi = (((R.esp + R.eax + 0x30) | 0)) | 0; // 8b1ea9: lea edi, [esp + eax + 0x30]
        pc = 0x8b1ead; continue;
      case 0x8b1ead:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b1ead: mov bl, byte ptr [esp + 0x12]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b1eb1: mov cl, byte ptr [edi]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8b1eb3: add bl, cl
        R.ecx = (R.m.u32(((R.esp + 0x448) | 0) >>> 0)) | 0; // 8b1eb5: mov ecx, dword ptr [esp + 0x448]
        R.edx = (R.m.u32(((R.ecx + 0x61) | 0) >>> 0)) | 0; // 8b1ebc: mov edx, dword ptr [ecx + 0x61]
        R.sub(R.m.u8(((R.edx + 0xf) | 0) >>> 0), 0x12, 8); // 8b1ebf: cmp byte ptr [edx + 0xf], 0x12
        if (R.cLE) { pc = 0x8b1ef2; continue; } // 8b1ec3: jle 0x8b1ef2
        pc = 0x8b1ec5; continue;
      case 0x8b1ec5:
        R.sub(R.m.u8(((R.esp + 0x20) | 0) >>> 0), 0x4, 8); // 8b1ec5: cmp byte ptr [esp + 0x20], 4
        if (!R.zf) { pc = 0x8b1ee0; continue; } // 8b1eca: jne 0x8b1ee0
        pc = 0x8b1ecc; continue;
      case 0x8b1ecc:
        R.push(0x2); // 8b1ecc: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 8b1ece: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8b1ed3: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8b1ed6: test eax, eax
        if (!R.zf) { pc = 0x8b1f7b; continue; } // 8b1ed8: jne 0x8b1f7b
        pc = 0x8b1ede; continue;
      case 0x8b1ede:
        pc = 0x8b1ef2; continue; // 8b1ede: jmp 0x8b1ef2
      case 0x8b1ee0:
        R.push(0x4); // 8b1ee0: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 8b1ee2: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8b1ee7: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8b1eea: test eax, eax
        if (!R.zf) { pc = 0x8b1f7b; continue; } // 8b1eec: jne 0x8b1f7b
        pc = 0x8b1ef2; continue;
      case 0x8b1ef2:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x64, 16); // 8b1ef2: cmp bp, 0x64
        if (R.cLE) { pc = 0x8b1f36; continue; } // 8b1ef6: jle 0x8b1f36
        pc = 0x8b1ef8; continue;
      case 0x8b1ef8:
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 8b1ef8: movsx eax, bp
        R.ecx = (0xd2) | 0; // 8b1efb: mov ecx, 0xd2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8b1f00: sub ecx, eax
        R.push((R.ecx >>> 0)); // 8b1f02: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 8b1f03: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8b1f08: add esp, 4
        R.sub((R.eax >>> 0), 0x14, 32); // 8b1f0b: cmp eax, 0x14
        if (!R.cL) { pc = 0x8b1f36; continue; } // 8b1f0e: jge 0x8b1f36
        pc = 0x8b1f10; continue;
      case 0x8b1f10:
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esp + 0x13) | 0) >>> 0), 8); // 8b1f10: cmp bl, byte ptr [esp + 0x13]
        if (!R.cL) { pc = 0x8b1f36; continue; } // 8b1f14: jge 0x8b1f36
        pc = 0x8b1f16; continue;
      case 0x8b1f16:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8b1f16: movsx eax, bl
        R.edx = R.eax < 0 ? -1 : 0; // 8b1f19: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 8b1f1a: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8b1f1c: sub eax, edx
        R.edx = (((R.eax + R.eax + 0xe) | 0)) | 0; // 8b1f1e: lea edx, [eax + eax + 0xe]
        R.push((R.edx >>> 0)); // 8b1f22: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 8b1f23: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8b1f28: add esp, 4
        R.sub((R.eax >>> 0), 0xa, 32); // 8b1f2b: cmp eax, 0xa
        if (!R.cL) { pc = 0x8b1f7b; continue; } // 8b1f2e: jge 0x8b1f7b
        pc = 0x8b1f30; continue;
      case 0x8b1f30:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b1f30: mov al, byte ptr [edi]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8b1f32: inc al
        pc = 0x8b1f79; continue; // 8b1f34: jmp 0x8b1f79
      case 0x8b1f36:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x6e, 16); // 8b1f36: cmp bp, 0x6e
        if (!R.cL) { pc = 0x8b1f7b; continue; } // 8b1f3a: jge 0x8b1f7b
        pc = 0x8b1f3c; continue;
      case 0x8b1f3c:
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 8b1f3c: movsx eax, bp
        R.eax = (R.add((R.eax >>> 0), 0x3c, 32)) | 0; // 8b1f3f: add eax, 0x3c
        R.push((R.eax >>> 0)); // 8b1f42: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 8b1f43: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8b1f48: add esp, 4
        R.sub((R.eax >>> 0), 0x14, 32); // 8b1f4b: cmp eax, 0x14
        if (!R.cL) { pc = 0x8b1f7b; continue; } // 8b1f4e: jge 0x8b1f7b
        pc = 0x8b1f50; continue;
      case 0x8b1f50:
        R.sub(((R.ebx >>> 0) & 0xff), 0xf9, 8); // 8b1f50: cmp bl, 0xf9
        if (R.cLE) { pc = 0x8b1f7b; continue; } // 8b1f53: jle 0x8b1f7b
        pc = 0x8b1f55; continue;
      case 0x8b1f55:
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esp + 0x1b) | 0) >>> 0), 8); // 8b1f55: cmp bl, byte ptr [esp + 0x1b]
        if (R.cLE) { pc = 0x8b1f7b; continue; } // 8b1f59: jle 0x8b1f7b
        pc = 0x8b1f5b; continue;
      case 0x8b1f5b:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8b1f5b: movsx eax, bl
        R.edx = R.eax < 0 ? -1 : 0; // 8b1f5e: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 8b1f5f: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8b1f61: sub eax, edx
        R.ecx = (((R.eax + R.eax + 0xe) | 0)) | 0; // 8b1f63: lea ecx, [eax + eax + 0xe]
        R.push((R.ecx >>> 0)); // 8b1f67: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 8b1f68: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8b1f6d: add esp, 4
        R.sub((R.eax >>> 0), 0xa, 32); // 8b1f70: cmp eax, 0xa
        if (!R.cL) { pc = 0x8b1f7b; continue; } // 8b1f73: jge 0x8b1f7b
        pc = 0x8b1f75; continue;
      case 0x8b1f75:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b1f75: mov al, byte ptr [edi]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 8b1f77: dec al
        pc = 0x8b1f79; continue;
      case 0x8b1f79:
        R.m.w8(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8b1f79: mov byte ptr [edi], al
        pc = 0x8b1f7b; continue;
      case 0x8b1f7b:
        R.esi = (R.incdec((R.esi >>> 0), -1, 32)) | 0; // 8b1f7b: dec esi
        if (!R.zf) { pc = 0x8b1ead; continue; } // 8b1f7c: jne 0x8b1ead
        pc = 0x8b1f82; continue;
      case 0x8b1f82:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b1f82: mov bl, byte ptr [esp + 0x20]
        pc = 0x8b1f86; continue;
      case 0x8b1f86:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8b1f86: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), 0x5, 8); // 8b1f88: cmp bl, 5
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8b1f8b: mov byte ptr [esp + 0x20], bl
        if (R.cL) { pc = 0x8b1d87; continue; } // 8b1f8f: jl 0x8b1d87
        pc = 0x8b1f95; continue;
      case 0x8b1f95:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x44c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8b1f95: mov ax, word ptr [esp + 0x44c]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 8b1f9d: test ax, ax
        if (R.zf) { pc = 0x8b1fac; continue; } // 8b1fa0: je 0x8b1fac
        pc = 0x8b1fa2; continue;
      case 0x8b1fa2:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x1); // 8b1fa2: mov dword ptr [esp + 0x1c], 1
        pc = 0x8b1fb5; continue; // 8b1faa: jmp 0x8b1fb5
      case 0x8b1fac:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8b1fac: mov ecx, dword ptr [esp + 0x1c]
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 8b1fb0: test cx, cx
        if (R.zf) { pc = 0x8b1fdc; continue; } // 8b1fb3: je 0x8b1fdc
        pc = 0x8b1fb5; continue;
      case 0x8b1fb5:
        R.eax = (R.m.u32(((R.esp + 0x448) | 0) >>> 0)) | 0; // 8b1fb5: mov eax, dword ptr [esp + 0x448]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8b1fbc: mov ecx, dword ptr [0xae1050]
        R.edx = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 8b1fc2: mov edx, dword ptr [eax + 0x39]
        R.push((R.edx >>> 0)); // 8b1fc5: push edx
        R.push((R.eax >>> 0)); // 8b1fc6: push eax
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 8b1fc7: call 0x4cf5f0
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8b1fcc: mov ecx, dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 8b1fd0: mov dword ptr [esp + 0x2c], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x44c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8b1fd4: mov ax, word ptr [esp + 0x44c]
        pc = 0x8b1fdc; continue;
      case 0x8b1fdc:
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 8b1fdc: mov edx, dword ptr [esp + 0x38]
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x0); // 8b1fe0: mov byte ptr [esp + 0x20], 0
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 8b1fe5: test edx, edx
        if (R.cLE) { pc = 0x8b219c; continue; } // 8b1fe7: jle 0x8b219c
        pc = 0x8b1fed; continue;
      case 0x8b1fed:
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 8b1fed: mov edx, dword ptr [esp + 0x28]
        R.esi = (((R.edx + 0x7) | 0)) | 0; // 8b1ff1: lea esi, [edx + 7]
        pc = 0x8b1ff4; continue;
      case 0x8b1ff4:
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 8b1ff4: test cx, cx
        if (R.cBE) { pc = 0x8b2180; continue; } // 8b1ff7: jbe 0x8b2180
        pc = 0x8b1ffd; continue;
      case 0x8b1ffd:
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 8b1ffd: and ecx, 0xffff
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 8b2003: mov dword ptr [esp + 0x14], ecx
        pc = 0x8b2007; continue;
      case 0x8b2007:
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 8b2007: test ax, ax
        if (R.zf) { pc = 0x8b2012; continue; } // 8b200a: je 0x8b2012
        pc = 0x8b200c; continue;
      case 0x8b200c:
        R.sub(R.m.u16(((R.esi + -0x3) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 8b200c: cmp word ptr [esi - 3], ax
        if (R.zf) { pc = 0x8b201c; continue; } // 8b2010: je 0x8b201c
        pc = 0x8b2012; continue;
      case 0x8b2012:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b2012: mov al, byte ptr [esi]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8b2014: test al, al
        if (R.cLE) { pc = 0x8b212f; continue; } // 8b2016: jle 0x8b212f
        pc = 0x8b201c; continue;
      case 0x8b201c:
        R.eax = (((R.m.u8(((R.esi) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b201c: movsx eax, byte ptr [esi]
        R.push((R.eax >>> 0)); // 8b201f: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 8b2020: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8b2025: add esp, 4
        R.sub((R.eax >>> 0), 0x5, 32); // 8b2028: cmp eax, 5
        if (!R.cL) { pc = 0x8b2046; continue; } // 8b202b: jge 0x8b2046
        pc = 0x8b202d; continue;
      case 0x8b202d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + -0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b202d: mov al, byte ptr [esi - 1]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 8b2030: add al, 2
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 8b2032: cmp al, 0x14
        R.m.w8(((R.esi + -0x1) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8b2034: mov byte ptr [esi - 1], al
        if (R.cLE) { pc = 0x8b2040; continue; } // 8b2037: jle 0x8b2040
        pc = 0x8b2039; continue;
      case 0x8b2039:
        R.eax = (0x14) | 0; // 8b2039: mov eax, 0x14
        pc = 0x8b2043; continue; // 8b203e: jmp 0x8b2043
      case 0x8b2040:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8b2040: movsx eax, al
        pc = 0x8b2043; continue;
      case 0x8b2043:
        R.m.w8(((R.esi + -0x1) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8b2043: mov byte ptr [esi - 1], al
        pc = 0x8b2046; continue;
      case 0x8b2046:
        R.edi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 8b2046: mov edi, dword ptr [esp + 0x2c]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8b204a: test edi, edi
        if (R.zf) { pc = 0x8b2165; continue; } // 8b204c: je 0x8b2165
        pc = 0x8b2052; continue;
      case 0x8b2052:
        R.eax = (R.m.u32(((R.edi + 0x45) | 0) >>> 0)) | 0; // 8b2052: mov eax, dword ptr [edi + 0x45]
        R.logic(((R.eax >>> 8) & 0xff) & 0x80, 8); // 8b2055: test ah, 0x80
        if (!R.zf) { pc = 0x8b2165; continue; } // 8b2058: jne 0x8b2165
        pc = 0x8b205e; continue;
      case 0x8b205e:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + -0x3) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8b205e: mov cx, word ptr [esi - 3]
        R.ebp = (R.m.u32(((R.esp + 0x448) | 0) >>> 0)) | 0; // 8b2062: mov ebp, dword ptr [esp + 0x448]
        R.push((R.ecx >>> 0)); // 8b2069: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 8b206a: mov ecx, dword ptr [esp + 0x28]
        R.push((R.ebp >>> 0)); // 8b206e: push ebp
        R.call(0x8b4770, { n: 2, thisEcx: false, calleeClean: true }); // 8b206f: call 0x8b4770
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8b2074: mov bl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b2076: mov al, byte ptr [esi]
        R.sub(((R.eax >>> 0) & 0xff), 0x32, 8); // 8b2078: cmp al, 0x32
        if (R.cLE) { pc = 0x8b2094; continue; } // 8b207a: jle 0x8b2094
        pc = 0x8b207c; continue;
      case 0x8b207c:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8b207c: movsx edx, al
        R.eax = (0x64) | 0; // 8b207f: mov eax, 0x64
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8b2084: sub eax, edx
        R.push((R.eax >>> 0)); // 8b2086: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 8b2087: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8b208c: add esp, 4
        R.sub((R.eax >>> 0), 0xa, 32); // 8b208f: cmp eax, 0xa
        if (R.cL) { pc = 0x8b20b2; continue; } // 8b2092: jl 0x8b20b2
        pc = 0x8b2094; continue;
      case 0x8b2094:
        R.sub(((R.ebx >>> 0) & 0xff), 0xc, 8); // 8b2094: cmp bl, 0xc
        if (!R.cL) { pc = 0x8b2165; continue; } // 8b2097: jge 0x8b2165
        pc = 0x8b209d; continue;
      case 0x8b209d:
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8b209d: movsx ecx, bl
        R.push((R.ecx >>> 0)); // 8b20a0: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 8b20a1: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8b20a6: add esp, 4
        R.sub((R.eax >>> 0), 0x2, 32); // 8b20a9: cmp eax, 2
        if (!R.cL) { pc = 0x8b2165; continue; } // 8b20ac: jge 0x8b2165
        pc = 0x8b20b2; continue;
      case 0x8b20b2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b20b2: mov al, byte ptr [ebp + 0x5b]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8b20b5: cmp al, 0xf
        if (!R.cL) { pc = 0x8b2165; continue; } // 8b20b7: jge 0x8b2165
        pc = 0x8b20bd; continue;
      case 0x8b20bd:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8b20bd: movsx edx, al
        R.push((R.edx >>> 0)); // 8b20c0: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 8b20c1: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8b20c6: add esp, 4
        R.sub((R.eax >>> 0), 0xa, 32); // 8b20c9: cmp eax, 0xa
        if (!R.cL) { pc = 0x8b2165; continue; } // 8b20cc: jge 0x8b2165
        pc = 0x8b20d2; continue;
      case 0x8b20d2:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 8b20d2: mov ecx, dword ptr [0xb63d28]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8b20d8: test ecx, ecx
        if (R.zf) { pc = 0x8b2165; continue; } // 8b20da: je 0x8b2165
        pc = 0x8b20e0; continue;
      case 0x8b20e0:
        R.push((R.ebp >>> 0)); // 8b20e0: push ebp
        R.call(0x62c400, { n: 1, thisEcx: true, calleeClean: true }); // 8b20e1: call 0x62c400
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8b20e6: test al, al
        if (!R.zf) { pc = 0x8b2165; continue; } // 8b20e8: jne 0x8b2165
        pc = 0x8b20ea; continue;
      case 0x8b20ea:
        R.push(0x0); // 8b20ea: push 0
        R.push(0x8000); // 8b20ec: push 0x8000
        R.ecx = ((R.edi >>> 0)) | 0; // 8b20f1: mov ecx, edi
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 8b20f3: call 0x867700
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b20f8: mov al, byte ptr [edi + 0x44]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8b20fb: movsx ecx, al
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffffb, 32)) | 0; // 8b20fe: add ecx, -5
        R.sub((R.ecx >>> 0), 0x64, 32); // 8b2101: cmp ecx, 0x64
        if (R.cLE) { pc = 0x8b210c; continue; } // 8b2104: jle 0x8b210c
        pc = 0x8b2106; continue;
      case 0x8b2106:
        R.m.w8(((R.edi + 0x44) | 0) >>> 0, 0x64); // 8b2106: mov byte ptr [edi + 0x44], 0x64
        pc = 0x8b211c; continue; // 8b210a: jmp 0x8b211c
      case 0x8b210c:
        R.sub((R.ecx >>> 0), 0xffffff9c, 32); // 8b210c: cmp ecx, -0x64
        if (!R.cL) { pc = 0x8b2117; continue; } // 8b210f: jge 0x8b2117
        pc = 0x8b2111; continue;
      case 0x8b2111:
        R.m.w8(((R.edi + 0x44) | 0) >>> 0, 0x9c); // 8b2111: mov byte ptr [edi + 0x44], 0x9c
        pc = 0x8b211c; continue; // 8b2115: jmp 0x8b211c
      case 0x8b2117:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 8b2117: sub al, 5
        R.m.w8(((R.edi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8b2119: mov byte ptr [edi + 0x44], al
        pc = 0x8b211c; continue;
      case 0x8b211c:
        R.push((R.ebp >>> 0)); // 8b211c: push ebp
        R.call(0x5885c0, { n: 1, thisEcx: false, calleeClean: false }); // 8b211d: call 0x5885c0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8b2122: add esp, 4
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x0); // 8b2125: mov dword ptr [esp + 0x2c], 0
        pc = 0x8b2165; continue; // 8b212d: jmp 0x8b2165
      case 0x8b212f:
        if (!R.cL) { pc = 0x8b2165; continue; } // 8b212f: jge 0x8b2165
        pc = 0x8b2131; continue;
      case 0x8b2131:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8b2131: movsx eax, al
        R.edx = R.eax < 0 ? -1 : 0; // 8b2134: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 8b2135: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8b2137: sub eax, edx
        R.push((R.eax >>> 0)); // 8b2139: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 8b213a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8b213f: add esp, 4
        R.sub((R.eax >>> 0), 0x5, 32); // 8b2142: cmp eax, 5
        if (!R.cL) { pc = 0x8b2165; continue; } // 8b2145: jge 0x8b2165
        pc = 0x8b2147; continue;
      case 0x8b2147:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + -0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b2147: mov cl, byte ptr [esi - 1]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), 0xfe, 8)) & 0xff) << 0)) | 0; // 8b214a: add cl, 0xfe
        R.eax = ((R.eax & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8b214d: mov al, cl
        R.m.w8(((R.esi + -0x1) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8b214f: mov byte ptr [esi - 1], cl
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 8b2152: cmp al, 1
        if (!R.cL) { pc = 0x8b2165; continue; } // 8b2154: jge 0x8b2165
        pc = 0x8b2156; continue;
      case 0x8b2156:
        R.m.w8(((R.esi) | 0) >>> 0, 0x0); // 8b2156: mov byte ptr [esi], 0
        R.m.w8(((R.esi + -0x1) | 0) >>> 0, 0x1); // 8b2159: mov byte ptr [esi - 1], 1
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, 0x1); // 8b215d: mov dword ptr [esp + 0x3c], 1
        pc = 0x8b2165; continue;
      case 0x8b2165:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8b2165: mov eax, dword ptr [esp + 0x14]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 8b2169: dec eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 8b216a: mov dword ptr [esp + 0x14], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x44c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8b216e: mov ax, word ptr [esp + 0x44c]
        if (!R.zf) { pc = 0x8b2007; continue; } // 8b2176: jne 0x8b2007
        pc = 0x8b217c; continue;
      case 0x8b217c:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8b217c: mov ecx, dword ptr [esp + 0x1c]
        pc = 0x8b2180; continue;
      case 0x8b2180:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b2180: mov dl, byte ptr [esp + 0x20]
        R.edi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 8b2184: mov edi, dword ptr [esp + 0x38]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8b2188: inc dl
        R.esi = (R.add((R.esi >>> 0), 0x8, 32)) | 0; // 8b218a: add esi, 8
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8b218d: mov byte ptr [esp + 0x20], dl
        R.edx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8b2191: movsx edx, dl
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 8b2194: cmp edx, edi
        if (R.cL) { pc = 0x8b1ff4; continue; } // 8b2196: jl 0x8b1ff4
        pc = 0x8b219c; continue;
      case 0x8b219c:
        R.ecx = (R.m.u32(((R.esp + 0x448) | 0) >>> 0)) | 0; // 8b219c: mov ecx, dword ptr [esp + 0x448]
        R.ebx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8b21a3: mov ebx, dword ptr [esp + 0x24]
        R.eax = (((R.esp + 0x30) | 0)) | 0; // 8b21a7: lea eax, [esp + 0x30]
        R.push((R.eax >>> 0)); // 8b21ab: push eax
        R.push((R.ecx >>> 0)); // 8b21ac: push ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 8b21ad: mov ecx, ebx
        R.call(0x8b2be0, { n: 2, thisEcx: true, calleeClean: true }); // 8b21af: call 0x8b2be0
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 8b21b4: mov eax, dword ptr [esp + 0x3c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8b21b8: test eax, eax
        if (R.zf) { pc = 0x8b2220; continue; } // 8b21ba: je 0x8b2220
        pc = 0x8b21bc; continue;
      case 0x8b21bc:
        R.eax = (R.m.u32(((R.ebx + 0x6525) | 0) >>> 0)) | 0; // 8b21bc: mov eax, dword ptr [ebx + 0x6525]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 8b21c2: xor esi, esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8b21c4: test eax, eax
        R.edi = ((R.eax >>> 0)) | 0; // 8b21c6: mov edi, eax
        if (R.cLE) { pc = 0x8b21ff; continue; } // 8b21c8: jle 0x8b21ff
        pc = 0x8b21ca; continue;
      case 0x8b21ca:
        R.ecx = (R.m.u32(((R.ebx + 0x6521) | 0) >>> 0)) | 0; // 8b21ca: mov ecx, dword ptr [ebx + 0x6521]
        R.sub(R.m.u8(((R.ecx + R.esi * 8 + 0x7) | 0) >>> 0), 0x0, 8); // 8b21d0: cmp byte ptr [ecx + esi*8 + 7], 0
        R.edx = (((R.ecx + R.esi * 8) | 0)) | 0; // 8b21d5: lea edx, [ecx + esi*8]
        if (!R.zf) { pc = 0x8b21f4; continue; } // 8b21d8: jne 0x8b21f4
        pc = 0x8b21da; continue;
      case 0x8b21da:
        R.ebp = (R.m.u32(((R.ecx + R.eax * 8 + -0x8) | 0) >>> 0)) | 0; // 8b21da: mov ebp, dword ptr [ecx + eax*8 - 8]
        R.m.w32(((R.edx) | 0) >>> 0, (R.ebp >>> 0)); // 8b21de: mov dword ptr [edx], ebp
        R.eax = (R.m.u32(((R.ecx + R.eax * 8 + -0x4) | 0) >>> 0)) | 0; // 8b21e0: mov eax, dword ptr [ecx + eax*8 - 4]
        R.m.w32(((R.edx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 8b21e4: mov dword ptr [edx + 4], eax
        R.eax = (R.m.u32(((R.ebx + 0x6525) | 0) >>> 0)) | 0; // 8b21e7: mov eax, dword ptr [ebx + 0x6525]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 8b21ed: dec eax
        R.m.w32(((R.ebx + 0x6525) | 0) >>> 0, (R.eax >>> 0)); // 8b21ee: mov dword ptr [ebx + 0x6525], eax
        pc = 0x8b21f4; continue;
      case 0x8b21f4:
        R.eax = (R.m.u32(((R.ebx + 0x6525) | 0) >>> 0)) | 0; // 8b21f4: mov eax, dword ptr [ebx + 0x6525]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 8b21fa: inc esi
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 8b21fb: cmp esi, eax
        if (R.cL) { pc = 0x8b21ca; continue; } // 8b21fd: jl 0x8b21ca
        pc = 0x8b21ff; continue;
      case 0x8b21ff:
        R.eax = (R.m.u32(((R.ebx + 0x6525) | 0) >>> 0)) | 0; // 8b21ff: mov eax, dword ptr [ebx + 0x6525]
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 8b2205: cmp edi, eax
        if (R.zf) { pc = 0x8b2220; continue; } // 8b2207: je 0x8b2220
        pc = 0x8b2209; continue;
      case 0x8b2209:
        R.ecx = (R.m.u32(((R.ebx + 0x6521) | 0) >>> 0)) | 0; // 8b2209: mov ecx, dword ptr [ebx + 0x6521]
        R.push(0x8b4e00); // 8b220f: push 0x8b4e00
        R.push(0x8); // 8b2214: push 8
        R.push((R.eax >>> 0)); // 8b2216: push eax
        R.push((R.ecx >>> 0)); // 8b2217: push ecx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 8b2218: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 8b221d: add esp, 0x10
        pc = 0x8b2220; continue;
      case 0x8b2220:
        R.edi = (R.pop()) | 0; // 8b2220: pop edi
        R.esi = (R.pop()) | 0; // 8b2221: pop esi
        R.ebp = (R.pop()) | 0; // 8b2222: pop ebp
        R.ebx = (R.pop()) | 0; // 8b2223: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x434, 32)) | 0; // 8b2224: add esp, 0x434
        return R.ret(2); // 8b222a: ret 8
      default: throw new Error(`f_8b1750: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
