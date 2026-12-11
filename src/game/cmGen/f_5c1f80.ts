// 0x5c1f80 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 48c580=0t, 4c0aa0=16, 4c0c10=1, 549f70=4tc, 54a110=0t, 5c8a00=1tc, 5ca3e0=0t, 5ca4f0=0t, 5cc2d0=0t, 5e8290=9, 66f4e0=0, 68d020=0t, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1, 9463af=5c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5c1f80(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5c1f80;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5c1f80:
        R.push(0xffffffff); // 5c1f80: push -1
        R.push(0x959d6b); // 5c1f82: push 0x959d6b
        R.eax = (0) | 0; // 5c1f87: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5c1f8d: push eax
        /* fs */ // 5c1f8e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x4fc, 32)) | 0; // 5c1f95: sub esp, 0x4fc
        R.push((R.ebx >>> 0)); // 5c1f9b: push ebx
        R.push((R.ebp >>> 0)); // 5c1f9c: push ebp
        R.push((R.esi >>> 0)); // 5c1f9d: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 5c1f9e: mov esi, ecx
        R.push((R.edi >>> 0)); // 5c1fa0: push edi
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.esi >>> 0)); // 5c1fa1: mov dword ptr [esp + 0x28], esi
        R.call(0x48c580, { n: 0, thisEcx: true, calleeClean: false }); // 5c1fa5: call 0x48c580
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5c1faa: xor ebx, ebx
        R.ecx = (((R.esi + 0xa7) | 0)) | 0; // 5c1fac: lea ecx, [esi + 0xa7]
        R.m.w32(((R.esp + 0x514) | 0) >>> 0, (R.ebx >>> 0)); // 5c1fb2: mov dword ptr [esp + 0x514], ebx
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 5c1fb9: call 0x54a110
        R.push(0x5a53c0); // 5c1fbe: push 0x5a53c0
        R.push(0x5c22c0); // 5c1fc3: push 0x5c22c0
        R.push(0x7f); // 5c1fc8: push 0x7f
        R.eax = (((R.esi + 0xb1) | 0)) | 0; // 5c1fca: lea eax, [esi + 0xb1]
        R.push(0x69); // 5c1fd0: push 0x69
        R.push((R.eax >>> 0)); // 5c1fd2: push eax
        R.m.w8(((R.esp + 0x528) | 0) >>> 0, 0x1); // 5c1fd3: mov byte ptr [esp + 0x528], 1
        R.call(0x9463af, { n: 5, thisEcx: false, calleeClean: true }); // 5c1fdb: call 0x9463af
        R.ebp = (0x5858e8) | 0; // 5c1fe0: mov ebp, dword ptr [0x967100]
        R.m.w8(((R.esp + 0x514) | 0) >>> 0, 0x2); // 5c1fe6: mov byte ptr [esp + 0x514], 2
        R.m.w32(((R.esi) | 0) >>> 0, 0x96ae7c); // 5c1fee: mov dword ptr [esi], 0x96ae7c
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0xff); // 5c1ff4: mov byte ptr [esi + 0x44], 0xff
        pc = 0x5c1ff8; continue;
      case 0x5c1ff8:
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 5c1ff8: lea ecx, [esp + 0x2c]
        R.push((R.ecx >>> 0)); // 5c1ffc: push ecx
        R.push(0xc8); // 5c1ffd: push 0xc8
        R.api('kernel32.dll!GetLogicalDriveStringsA'); // 5c2002: call dword ptr [0x9670f8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c2008: test eax, eax
        if (R.zf) { pc = 0x5c2095; continue; } // 5c200a: je 0x5c2095
        pc = 0x5c2010; continue;
      case 0x5c2010:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c2010: mov al, byte ptr [esp + 0x2c]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5c2014: mov byte ptr [esp + 0x13], bl
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 5c2018: cmp al, bl
        if (R.zf) { pc = 0x5c2095; continue; } // 5c201a: je 0x5c2095
        pc = 0x5c201c; continue;
      case 0x5c201c:
        R.edi = (((R.esp + 0x2c) | 0)) | 0; // 5c201c: lea edi, [esp + 0x2c]
        pc = 0x5c2020; continue;
      case 0x5c2020:
        R.push((R.edi >>> 0)); // 5c2020: push edi
        R.callInd((R.ebp >>> 0)); // 5c2021: call ebp
        R.sub((R.eax >>> 0), 0x5, 32); // 5c2023: cmp eax, 5
        if (!R.zf) { pc = 0x5c207c; continue; } // 5c2026: jne 0x5c207c
        pc = 0x5c2028; continue;
      case 0x5c2028:
        R.push(0x65); // 5c2028: push 0x65
        R.push(0x78); // 5c202a: push 0x78
        R.push(0x65); // 5c202c: push 0x65
        R.push(0x2e); // 5c202e: push 0x2e
        R.push(0x32); // 5c2030: push 0x32
        R.push(0x30); // 5c2032: push 0x30
        R.push(0x31); // 5c2034: push 0x31
        R.push(0x30); // 5c2036: push 0x30
        R.push(0x6d); // 5c2038: push 0x6d
        R.push(0x63); // 5c203a: push 0x63
        R.push((R.edi >>> 0)); // 5c203c: push edi
        R.edx = (((R.esp + 0x320) | 0)) | 0; // 5c203d: lea edx, [esp + 0x320]
        R.push(0x987e00); // 5c2044: push 0x987e00
        R.push((R.edx >>> 0)); // 5c2049: push edx
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5c204a: call 0x944c9f
        R.eax = (((R.esp + 0x42c) | 0)) | 0; // 5c204f: lea eax, [esp + 0x42c]
        R.push((R.ebx >>> 0)); // 5c2056: push ebx
        R.ecx = (((R.esp + 0x32c) | 0)) | 0; // 5c2057: lea ecx, [esp + 0x32c]
        R.push((R.eax >>> 0)); // 5c205e: push eax
        R.push((R.ecx >>> 0)); // 5c205f: push ecx
        R.call(0x4c0aa0, { n: 16, thisEcx: false, calleeClean: false }); // 5c2060: call 0x4c0aa0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5c2065: add esp, 0x40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c2068: test eax, eax
        if (R.zf) { pc = 0x5c20db; continue; } // 5c206a: je 0x5c20db
        pc = 0x5c206c; continue;
      case 0x5c206c:
        R.edx = (((R.esp + 0x3f8) | 0)) | 0; // 5c206c: lea edx, [esp + 0x3f8]
        R.push((R.edx >>> 0)); // 5c2073: push edx
        R.call(0x4c0c10, { n: 1, thisEcx: false, calleeClean: false }); // 5c2074: call 0x4c0c10
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c2079: add esp, 4
        pc = 0x5c207c; continue;
      case 0x5c207c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c207c: mov al, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 5c2080: add al, 4
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5c2082: mov byte ptr [esp + 0x13], al
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5c2086: movsx eax, al
        R.edi = (((R.esp + R.eax + 0x2c) | 0)) | 0; // 5c2089: lea edi, [esp + eax + 0x2c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.eax + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c208d: mov al, byte ptr [esp + eax + 0x2c]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 5c2091: cmp al, bl
        if (!R.zf) { pc = 0x5c2020; continue; } // 5c2093: jne 0x5c2020
        pc = 0x5c2095; continue;
      case 0x5c2095:
        R.ecx = (((R.esp + 0xf4) | 0)) | 0; // 5c2095: lea ecx, [esp + 0xf4]
        R.push(0x987df4); // 5c209c: push 0x987df4
        R.push((R.ecx >>> 0)); // 5c20a1: push ecx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 5c20a2: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5c20a7: add esp, 8
        R.edx = (((R.esp + 0x1f4) | 0)) | 0; // 5c20aa: lea edx, [esp + 0x1f4]
        R.push(0x987dc4); // 5c20b1: push 0x987dc4
        R.push((R.edx >>> 0)); // 5c20b6: push edx
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 5c20b7: call 0x66f4e0
        R.eax = (((R.esp + 0x1fc) | 0)) | 0; // 5c20bc: lea eax, [esp + 0x1fc]
        R.push(0x1); // 5c20c3: push 1
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 5c20c5: lea ecx, [esp + 0x100]
        R.push((R.eax >>> 0)); // 5c20cc: push eax
        R.push((R.ecx >>> 0)); // 5c20cd: push ecx
        R.call(0x5e8290, { n: 5, thisEcx: false, calleeClean: false }); // 5c20ce: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5c20d3: add esp, 0x14
        pc = 0x5c1ff8; continue; // 5c20d6: jmp 0x5c1ff8
      case 0x5c20db:
        R.eax = (R.m.u32(((0x9cf668) | 0) >>> 0)) | 0; // 5c20db: mov eax, dword ptr [0x9cf668]
        R.edi = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 5c20e0: mov edi, dword ptr [0xae23d0]
        R.push(0xffffffff); // 5c20e6: push -1
        R.push(0x7ce); // 5c20e8: push 0x7ce
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 5c20ed: lea ecx, [eax + eax*2]
        R.push(0x5); // 5c20f0: push 5
        R.push(0x18); // 5c20f2: push 0x18
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 5c20f4: lea edx, [ecx + ecx*8]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 5c20f7: lea ecx, [esp + 0x2c]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 5c20fb: shl edx, 2
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c20fe: sub edx, eax
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 5c2100: add edx, edi
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 5c2102: mov dword ptr [esi + 4], edx
        R.eax = (R.m.u32(((0xae2378) | 0) >>> 0)) | 0; // 5c2105: mov eax, dword ptr [0xae2378]
        R.eax = (R.add((R.eax >>> 0), 0xffffff81, 32)) | 0; // 5c210a: add eax, -0x7f
        R.m.w16(((R.esi + 0xaf) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5c210d: mov word ptr [esi + 0xaf], ax
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 5c2114: call 0x549f70
        R.push(0xffffffff); // 5c2119: push -1
        R.push(0x7ce); // 5c211b: push 0x7ce
        R.push((R.ebx >>> 0)); // 5c2120: push ebx
        R.push(0x3); // 5c2121: push 3
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 5c2123: lea ecx, [esp + 0x24]
        R.m.w8(((R.esp + 0x524) | 0) >>> 0, 0x3); // 5c2127: mov byte ptr [esp + 0x524], 3
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 5c212f: call 0x549f70
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c2134: mov cx, word ptr [esp + 0x1c]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c2139: mov dx, word ptr [esp + 0x14]
        R.m.w16(((R.esi + 0x34e8) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5c213e: mov word ptr [esi + 0x34e8], cx
        R.ecx = ((R.esi >>> 0)) | 0; // 5c2145: mov ecx, esi
        R.m.w8(((R.esp + 0x514) | 0) >>> 0, 0x4); // 5c2147: mov byte ptr [esp + 0x514], 4
        R.m.w16(((R.esi + 0x34ea) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5c214f: mov word ptr [esi + 0x34ea], dx
        R.m.w32(((R.esi + 0x34c8) | 0) >>> 0, (R.ebx >>> 0)); // 5c2156: mov dword ptr [esi + 0x34c8], ebx
        R.m.w32(((R.esi + 0x34cc) | 0) >>> 0, (R.ebx >>> 0)); // 5c215c: mov dword ptr [esi + 0x34cc], ebx
        R.m.w32(((R.esi + 0x34d0) | 0) >>> 0, (R.ebx >>> 0)); // 5c2162: mov dword ptr [esi + 0x34d0], ebx
        R.m.w32(((R.esi + 0x34d4) | 0) >>> 0, (R.ebx >>> 0)); // 5c2168: mov dword ptr [esi + 0x34d4], ebx
        R.m.w32(((R.esi + 0x34d8) | 0) >>> 0, (R.ebx >>> 0)); // 5c216e: mov dword ptr [esi + 0x34d8], ebx
        R.m.w32(((R.esi + 0x34e0) | 0) >>> 0, (R.ebx >>> 0)); // 5c2174: mov dword ptr [esi + 0x34e0], ebx
        R.m.w32(((R.esi + 0x34e4) | 0) >>> 0, (R.ebx >>> 0)); // 5c217a: mov dword ptr [esi + 0x34e4], ebx
        R.call(0x5ca4f0, { n: 0, thisEcx: true, calleeClean: false }); // 5c2180: call 0x5ca4f0
        R.ecx = ((R.esi >>> 0)) | 0; // 5c2185: mov ecx, esi
        R.call(0x5ca3e0, { n: 0, thisEcx: true, calleeClean: false }); // 5c2187: call 0x5ca3e0
        R.ecx = ((R.esi >>> 0)) | 0; // 5c218c: mov ecx, esi
        R.call(0x5cc2d0, { n: 0, thisEcx: true, calleeClean: false }); // 5c218e: call 0x5cc2d0
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 5c2193: mov eax, dword ptr [0xae2350]
        R.ecx = (((R.eax * 4) | 0)) | 0; // 5c2198: lea ecx, [eax*4]
        R.push((R.ecx >>> 0)); // 5c219f: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 5c21a0: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c21a5: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5c21a8: cmp eax, ebx
        R.m.w32(((R.esi + 0x34f6) | 0) >>> 0, (R.eax >>> 0)); // 5c21aa: mov dword ptr [esi + 0x34f6], eax
        if (!R.zf) { pc = 0x5c2213; continue; } // 5c21b0: jne 0x5c2213
        pc = 0x5c21b2; continue;
      case 0x5c21b2:
        R.edx = (((R.esp + 0xf4) | 0)) | 0; // 5c21b2: lea edx, [esp + 0xf4]
        R.eax = (((R.esp + 0x1f4) | 0)) | 0; // 5c21b9: lea eax, [esp + 0x1f4]
        R.push((R.edx >>> 0)); // 5c21c0: push edx
        R.push((R.eax >>> 0)); // 5c21c1: push eax
        R.push((R.ebx >>> 0)); // 5c21c2: push ebx
        R.push((R.ebx >>> 0)); // 5c21c3: push ebx
        R.push(0x9cd0a0); // 5c21c4: push 0x9cd0a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5c21c9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5c21ce: add esp, 0x14
        R.ecx = (((R.esp + 0xf4) | 0)) | 0; // 5c21d1: lea ecx, [esp + 0xf4]
        R.edx = (((R.esp + 0x1f4) | 0)) | 0; // 5c21d8: lea edx, [esp + 0x1f4]
        R.push(0x69); // 5c21df: push 0x69
        R.push((R.ecx >>> 0)); // 5c21e1: push ecx
        R.push((R.edx >>> 0)); // 5c21e2: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5c21e3: call 0x90d130
        R.push((R.eax >>> 0)); // 5c21e8: push eax
        R.push(0x9870e8); // 5c21e9: push 0x9870e8
        R.push(0xae24d0); // 5c21ee: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5c21f3: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5c21f8: push ebx
        R.push(0xae24d0); // 5c21f9: push 0xae24d0
        R.push(0x9870e0); // 5c21fe: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5c2203: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5c2208: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5c220b: mov dword ptr [0xb67a34], ebx
        pc = 0x5c2285; continue; // 5c2211: jmp 0x5c2285
      case 0x5c2213:
        R.push(0x1); // 5c2213: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 5c2215: mov ecx, esi
        R.call(0x5c8a00, { n: 1, thisEcx: true, calleeClean: true }); // 5c2217: call 0x5c8a00
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c221c: test eax, eax
        if (!R.zf) { pc = 0x5c2285; continue; } // 5c221e: jne 0x5c2285
        pc = 0x5c2220; continue;
      case 0x5c2220:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5c2220: xor ecx, ecx
        R.eax = (((R.esi + 0x115) | 0)) | 0; // 5c2222: lea eax, [esi + 0x115]
        pc = 0x5c2228; continue;
      case 0x5c2228:
        R.m.w32(((R.eax + -0x64) | 0) >>> 0, (R.ebx >>> 0)); // 5c2228: mov dword ptr [eax - 0x64], ebx
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5c222b: mov byte ptr [eax], cl
        R.m.w32(((R.eax + 0x1) | 0) >>> 0, (R.ebx >>> 0)); // 5c222d: mov dword ptr [eax + 1], ebx
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5c2230: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x69, 32)) | 0; // 5c2231: add eax, 0x69
        R.sub((R.ecx >>> 0), 0x7f, 32); // 5c2234: cmp ecx, 0x7f
        if (R.cL) { pc = 0x5c2228; continue; } // 5c2237: jl 0x5c2228
        pc = 0x5c2239; continue;
      case 0x5c2239:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 5c2239: mov eax, dword ptr [0xae2350]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5c223e: xor edi, edi
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5c2240: cmp eax, ebx
        if (R.cLE) { pc = 0x5c2285; continue; } // 5c2242: jle 0x5c2285
        pc = 0x5c2244; continue;
      case 0x5c2244:
        R.push(0xe); // 5c2244: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5c2246: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c224b: add esp, 4
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 5c224e: mov dword ptr [esp + 0x24], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5c2252: cmp eax, ebx
        R.m.w8(((R.esp + 0x514) | 0) >>> 0, 0x5); // 5c2254: mov byte ptr [esp + 0x514], 5
        if (R.zf) { pc = 0x5c2267; continue; } // 5c225c: je 0x5c2267
        pc = 0x5c225e; continue;
      case 0x5c225e:
        R.ecx = ((R.eax >>> 0)) | 0; // 5c225e: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5c2260: call 0x68d020
        pc = 0x5c2269; continue; // 5c2265: jmp 0x5c2269
      case 0x5c2267:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c2267: xor eax, eax
        pc = 0x5c2269; continue;
      case 0x5c2269:
        R.ecx = (R.m.u32(((R.esi + 0x34f6) | 0) >>> 0)) | 0; // 5c2269: mov ecx, dword ptr [esi + 0x34f6]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 5c226f: inc edi
        R.m.w8(((R.esp + 0x514) | 0) >>> 0, 0x4); // 5c2270: mov byte ptr [esp + 0x514], 4
        R.m.w32(((R.ecx + R.edi * 4 + -0x4) | 0) >>> 0, (R.eax >>> 0)); // 5c2278: mov dword ptr [ecx + edi*4 - 4], eax
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 5c227c: mov eax, dword ptr [0xae2350]
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 5c2281: cmp edi, eax
        if (R.cL) { pc = 0x5c2244; continue; } // 5c2283: jl 0x5c2244
        pc = 0x5c2285; continue;
      case 0x5c2285:
        R.ecx = (R.m.u32(((R.esp + 0x50c) | 0) >>> 0)) | 0; // 5c2285: mov ecx, dword ptr [esp + 0x50c]
        R.eax = ((R.esi >>> 0)) | 0; // 5c228c: mov eax, esi
        R.edi = (R.pop()) | 0; // 5c228e: pop edi
        R.esi = (R.pop()) | 0; // 5c228f: pop esi
        R.ebp = (R.pop()) | 0; // 5c2290: pop ebp
        R.ebx = (R.pop()) | 0; // 5c2291: pop ebx
        /* fs */ // 5c2292: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x508, 32)) | 0; // 5c2299: add esp, 0x508
        return R.ret(0); // 5c229f: ret 
      default: throw new Error(`f_5c1f80: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
