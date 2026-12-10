// 0x7757d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b900=1, 549ef0=2tc, 54c5b0=2tc, 54c8e0=2tc, 5acbe0=9tc, 66f4e0=3, 68d020=0t, 68d040=0t, 68d1b0=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7757d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7757d0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7757d0:
        R.push(0xffffffff); // 7757d0: push -1
        R.push(0x95def0); // 7757d2: push 0x95def0
        R.eax = (0) | 0; // 7757d7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 7757dd: push eax
        /* fs */ // 7757de: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x2c, 32)) | 0; // 7757e5: sub esp, 0x2c
        R.push((R.ebx >>> 0)); // 7757e8: push ebx
        R.push((R.ebp >>> 0)); // 7757e9: push ebp
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 7757ea: mov dword ptr [esp + 8], ecx
        R.push((R.esi >>> 0)); // 7757ee: push esi
        R.push((R.edi >>> 0)); // 7757ef: push edi
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 7757f0: lea ecx, [esp + 0x2c]
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 7757f4: call 0x68d020
        R.esi = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 7757f9: mov esi, dword ptr [esp + 0x54]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, 0x0); // 7757fd: mov dword ptr [esp + 0x44], 0
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 775805: test esi, esi
        if (R.zf) { pc = 0x775835; continue; } // 775807: je 0x775835
        pc = 0x775809; continue;
      case 0x775809:
        R.push((R.esi >>> 0)); // 775809: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 77580a: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 77580f: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 775812: test eax, eax
        if (!R.zf) { pc = 0x775ad9; continue; } // 775814: jne 0x775ad9
        pc = 0x77581a; continue;
      case 0x77581a:
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 77581a: mov esi, dword ptr [esi]
        R.eax = (R.m.u32(((0x9d00a4) | 0) >>> 0)) | 0; // 77581c: mov eax, dword ptr [0x9d00a4]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 775821: cmp esi, eax
        if (R.zf) { pc = 0x775ad9; continue; } // 775823: je 0x775ad9
        pc = 0x775829; continue;
      case 0x775829:
        R.sub((R.esi >>> 0), R.m.u32(((0x9d00a8) | 0) >>> 0), 32); // 775829: cmp esi, dword ptr [0x9d00a8]
        if (R.zf) { pc = 0x775ad9; continue; } // 77582f: je 0x775ad9
        pc = 0x775835; continue;
      case 0x775835:
        R.edi = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 775835: mov edi, dword ptr [esp + 0x50]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 775839: lea eax, [esp + 0x14]
        R.push(0x1); // 77583d: push 1
        R.push((R.eax >>> 0)); // 77583f: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 775840: mov ecx, edi
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 775842: call 0x54c8e0
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 775847: lea ecx, [esp + 0x1c]
        R.push(0x1); // 77584b: push 1
        R.push((R.ecx >>> 0)); // 77584d: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 77584e: mov ecx, edi
        R.m.w8(((R.esp + 0x4c) | 0) >>> 0, 0x1); // 775850: mov byte ptr [esp + 0x4c], 1
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 775855: call 0x54c5b0
        R.ebp = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 77585a: mov ebp, dword ptr [esp + 0x4c]
        R.m.w8(((R.esp + 0x44) | 0) >>> 0, 0x2); // 77585e: mov byte ptr [esp + 0x44], 2
        R.eax = (R.m.u32(((R.ebp + 0x24) | 0) >>> 0)) | 0; // 775863: mov eax, dword ptr [ebp + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 775866: test eax, eax
        if (R.zf) { pc = 0x7759db; continue; } // 775868: je 0x7759db
        pc = 0x77586e; continue;
      case 0x77586e:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 77586e: mov dl, byte ptr [ebp + 0x5e]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 775871: mov eax, dword ptr [eax]
        R.edx = ((R.edx & 0xffffff00) | (((~((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 775873: not dl
        R.esi = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 775875: movsx esi, dl
        R.esi = (R.logic((R.esi >>> 0) & 0x4, 32)) | 0; // 775878: and esi, 4
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 77587b: lea edx, [esp + 0x2c]
        R.esi = (R.shr((R.esi >>> 0), 0x2, 32)) | 0; // 77587f: shr esi, 2
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 775882: test esi, esi
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 775884: sete cl
        R.push((R.ecx >>> 0)); // 775887: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x22) | 0) >>> 0)) | 0; // 775888: mov ecx, dword ptr [esp + 0x22]
        R.push(0xfffffffe); // 77588c: push -2
        R.push(0xffffffff); // 77588e: push -1
        R.push((R.edx >>> 0)); // 775890: push edx
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 775891: mov edx, dword ptr [esp + 0x2c]
        R.push((R.eax >>> 0)); // 775895: push eax
        R.eax = (R.m.u32(((R.esp + 0x2a) | 0) >>> 0)) | 0; // 775896: mov eax, dword ptr [esp + 0x2a]
        R.push((R.ecx >>> 0)); // 77589a: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 77589b: mov ecx, dword ptr [esp + 0x2c]
        R.push((R.edx >>> 0)); // 77589f: push edx
        R.push((R.eax >>> 0)); // 7758a0: push eax
        R.push((R.ecx >>> 0)); // 7758a1: push ecx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 7758a2: mov ecx, dword ptr [0xae2a58]
        R.call(0x5acbe0, { n: 9, thisEcx: true, calleeClean: true }); // 7758a8: call 0x5acbe0
        R.ebx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 7758ad: mov ebx, dword ptr [esp + 0x5c]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 7758b1: test ax, ax
        if (R.zf) { pc = 0x7758e9; continue; } // 7758b4: je 0x7758e9
        pc = 0x7758b6; continue;
      case 0x7758b6:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 7758b6: test ebx, ebx
        if (R.zf) { pc = 0x77596f; continue; } // 7758b8: je 0x77596f
        pc = 0x7758be; continue;
      case 0x7758be:
        R.edx = (R.m.u32(((R.esp + 0x2e) | 0) >>> 0)) | 0; // 7758be: mov edx, dword ptr [esp + 0x2e]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 7758c2: lea ecx, [esp + 0x2c]
        R.m.w32(((R.esp + 0x36) | 0) >>> 0, (R.edx >>> 0)); // 7758c6: mov dword ptr [esp + 0x36], edx
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 7758ca: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7758cf: test eax, eax
        if (R.zf) { pc = 0x7758e9; continue; } // 7758d1: je 0x7758e9
        pc = 0x7758d3; continue;
      case 0x7758d3:
        R.sub(R.m.u32(((R.eax + 0x14) | 0) >>> 0), (R.ebx >>> 0), 32); // 7758d3: cmp dword ptr [eax + 0x14], ebx
        if (R.zf) { pc = 0x775965; continue; } // 7758d6: je 0x775965
        pc = 0x7758dc; continue;
      case 0x7758dc:
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 7758dc: lea ecx, [esp + 0x2c]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 7758e0: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7758e5: test eax, eax
        if (!R.zf) { pc = 0x7758d3; continue; } // 7758e7: jne 0x7758d3
        pc = 0x7758e9; continue;
      case 0x7758e9:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7758e9: mov ecx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7758ed: mov eax, dword ptr [ecx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7758ef: test eax, eax
        if (R.zf) { pc = 0x7759db; continue; } // 7758f1: je 0x7759db
        pc = 0x7758f7; continue;
      case 0x7758f7:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7758f7: test esi, esi
        if (!R.zf) { pc = 0x7759db; continue; } // 7758f9: jne 0x7759db
        pc = 0x7758ff; continue;
      case 0x7758ff:
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 7758ff: mov edx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 775902: mov dword ptr [eax + 0xa], edx
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 775905: mov ecx, dword ptr [ecx]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 775907: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 77590c: test eax, eax
        if (R.zf) { pc = 0x7759db; continue; } // 77590e: je 0x7759db
        pc = 0x775914; continue;
      case 0x775914:
        R.ecx = (R.m.u32(((R.ebp + 0x24) | 0) >>> 0)) | 0; // 775914: mov ecx, dword ptr [ebp + 0x24]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 775917: mov edx, dword ptr [eax]
        R.sub((R.edx >>> 0), R.m.u32(((R.ecx) | 0) >>> 0), 32); // 775919: cmp edx, dword ptr [ecx]
        if (!R.zf) { pc = 0x775954; continue; } // 77591b: jne 0x775954
        pc = 0x77591d; continue;
      case 0x77591d:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 77591d: test ebx, ebx
        if (R.zf) { pc = 0x77592a; continue; } // 77591f: je 0x77592a
        pc = 0x775921; continue;
      case 0x775921:
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 775921: mov ecx, dword ptr [eax + 4]
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 775924: mov edx, dword ptr [ebx]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 775926: cmp ecx, edx
        if (!R.zf) { pc = 0x775954; continue; } // 775928: jne 0x775954
        pc = 0x77592a; continue;
      case 0x77592a:
        R.ecx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 77592a: mov ecx, dword ptr [eax + 8]
        R.edx = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 77592d: mov edx, dword ptr [eax + 0xc]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 775930: mov ax, word ptr [edi + 2]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 775934: mov dword ptr [esp + 0x24], ecx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 775938: mov dword ptr [esp + 0x28], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x26) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 77593c: mov dx, word ptr [esp + 0x26]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 775941: cmp dx, ax
        if (R.cf) { pc = 0x7759a5; continue; } // 775944: jb 0x7759a5
        pc = 0x775946; continue;
      case 0x775946:
        if (!R.cBE) { pc = 0x775954; continue; } // 775946: ja 0x775954
        pc = 0x775948; continue;
      case 0x775948:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 775948: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.edi) | 0) >>> 0), 16); // 77594a: cmp cx, word ptr [edi]
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 77594d: setl al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 775950: test eax, eax
        if (!R.zf) { pc = 0x7759a5; continue; } // 775952: jne 0x7759a5
        pc = 0x775954; continue;
      case 0x775954:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 775954: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 775958: mov ecx, dword ptr [eax]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 77595a: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 77595f: test eax, eax
        if (R.zf) { pc = 0x7759db; continue; } // 775961: je 0x7759db
        pc = 0x775963; continue;
      case 0x775963:
        pc = 0x775914; continue; // 775963: jmp 0x775914
      case 0x775965:
        R.eax = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 775965: mov eax, dword ptr [esp + 0x58]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 775969: test eax, eax
        if (R.zf) { pc = 0x77598a; continue; } // 77596b: je 0x77598a
        pc = 0x77596d; continue;
      case 0x77596d:
        pc = 0x775977; continue; // 77596d: jmp 0x775977
      case 0x77596f:
        R.eax = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 77596f: mov eax, dword ptr [esp + 0x58]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 775973: test eax, eax
        if (R.zf) { pc = 0x77598a; continue; } // 775975: je 0x77598a
        pc = 0x775977; continue;
      case 0x775977:
        R.push(0xad9c64); // 775977: push 0xad9c64
        R.push(0xa62ff4); // 77597c: push 0xa62ff4
        R.push((R.eax >>> 0)); // 775981: push eax
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 775982: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 775987: add esp, 0xc
        pc = 0x77598a; continue;
      case 0x77598a:
        R.esi = (R.m.u32(((R.ebp + 0x24) | 0) >>> 0)) | 0; // 77598a: mov esi, dword ptr [ebp + 0x24]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 77598d: lea ecx, [esp + 0x2c]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, 0xffffffff); // 775991: mov dword ptr [esp + 0x44], 0xffffffff
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 775999: call 0x68d040
        R.eax = ((R.esi >>> 0)) | 0; // 77599e: mov eax, esi
        pc = 0x775aec; continue; // 7759a0: jmp 0x775aec
      case 0x7759a5:
        R.eax = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 7759a5: mov eax, dword ptr [esp + 0x58]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7759a9: test eax, eax
        if (R.zf) { pc = 0x7759c0; continue; } // 7759ab: je 0x7759c0
        pc = 0x7759ad; continue;
      case 0x7759ad:
        R.push(0xad9c64); // 7759ad: push 0xad9c64
        R.push(0xa62fc8); // 7759b2: push 0xa62fc8
        R.push((R.eax >>> 0)); // 7759b7: push eax
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 7759b8: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7759bd: add esp, 0xc
        pc = 0x7759c0; continue;
      case 0x7759c0:
        R.esi = (R.m.u32(((R.ebp + 0x24) | 0) >>> 0)) | 0; // 7759c0: mov esi, dword ptr [ebp + 0x24]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 7759c3: lea ecx, [esp + 0x2c]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, 0xffffffff); // 7759c7: mov dword ptr [esp + 0x44], 0xffffffff
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 7759cf: call 0x68d040
        R.eax = ((R.esi >>> 0)) | 0; // 7759d4: mov eax, esi
        pc = 0x775aec; continue; // 7759d6: jmp 0x775aec
      case 0x7759db:
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 7759db: mov eax, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((0x9cf690) | 0) >>> 0)) | 0; // 7759e0: mov ecx, dword ptr [0x9cf690]
        R.edx = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 7759e6: mov edx, dword ptr [eax + ecx*4]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 7759e9: test edx, edx
        if (R.zf) { pc = 0x775ad9; continue; } // 7759eb: je 0x775ad9
        pc = 0x7759f1; continue;
      case 0x7759f1:
        R.eax = ((R.edx >>> 0)) | 0; // 7759f1: mov eax, edx
        R.ecx = (R.m.u32(((R.eax + 0xa3) | 0) >>> 0)) | 0; // 7759f3: mov ecx, dword ptr [eax + 0xa3]
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x5) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 7759f9: movsx dx, byte ptr [ecx + 5]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), R.m.u16(((R.eax + 0x40) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 7759fe: add dx, word ptr [eax + 0x40]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x3) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 775a02: mov ax, word ptr [ecx + 3]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 775a06: lea ecx, [esp + 0x24]
        R.push((R.edx >>> 0)); // 775a0a: push edx
        R.push((R.eax >>> 0)); // 775a0b: push eax
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 775a0c: call 0x549ef0
        R.eax = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 775a11: mov eax, dword ptr [ebp + 0x39]
        R.m.w8(((R.esp + 0x44) | 0) >>> 0, 0x3); // 775a14: mov byte ptr [esp + 0x44], 3
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 775a19: test eax, eax
        if (R.zf) { pc = 0x775ad9; continue; } // 775a1b: je 0x775ad9
        pc = 0x775a21; continue;
      case 0x775a21:
        R.eax = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 775a21: mov eax, dword ptr [eax + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 775a24: test eax, eax
        if (R.zf) { pc = 0x775ad9; continue; } // 775a26: je 0x775ad9
        pc = 0x775a2c; continue;
      case 0x775a2c:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 775a2c: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cf590) | 0) >>> 0)) | 0; // 775a2e: mov eax, dword ptr [0x9cf590]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 775a33: cmp ecx, eax
        if (!R.zf) { pc = 0x775ad9; continue; } // 775a35: jne 0x775ad9
        pc = 0x775a3b; continue;
      case 0x775a3b:
        R.ecx = (R.m.u32(((R.esp + 0x16) | 0) >>> 0)) | 0; // 775a3b: mov ecx, dword ptr [esp + 0x16]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x26) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 775a3f: mov ax, word ptr [esp + 0x26]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 775a44: cmp cx, ax
        if (!R.cBE) { pc = 0x775ad9; continue; } // 775a47: ja 0x775ad9
        pc = 0x775a4d; continue;
      case 0x775a4d:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 775a4d: mov edx, dword ptr [esp + 0x24]
        if (R.cf) { pc = 0x775a61; continue; } // 775a51: jb 0x775a61
        pc = 0x775a53; continue;
      case 0x775a53:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 775a53: xor ecx, ecx
        R.sub(R.m.u16(((R.esp + 0x14) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16); // 775a55: cmp word ptr [esp + 0x14], dx
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 775a5a: setg cl
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 775a5d: test ecx, ecx
        if (!R.zf) { pc = 0x775ad9; continue; } // 775a5f: jne 0x775ad9
        pc = 0x775a61; continue;
      case 0x775a61:
        R.ecx = (R.m.u32(((R.esp + 0x1e) | 0) >>> 0)) | 0; // 775a61: mov ecx, dword ptr [esp + 0x1e]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 775a65: cmp cx, ax
        if (R.cf) { pc = 0x775ad9; continue; } // 775a68: jb 0x775ad9
        pc = 0x775a6a; continue;
      case 0x775a6a:
        if (!R.cBE) { pc = 0x775a7a; continue; } // 775a6a: ja 0x775a7a
        pc = 0x775a6c; continue;
      case 0x775a6c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 775a6c: xor eax, eax
        R.sub(R.m.u16(((R.esp + 0x1c) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16); // 775a6e: cmp word ptr [esp + 0x1c], dx
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 775a73: setl al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 775a76: test eax, eax
        if (!R.zf) { pc = 0x775ad9; continue; } // 775a78: jne 0x775ad9
        pc = 0x775a7a; continue;
      case 0x775a7a:
        R.edx = (R.m.u32(((0x9d00a8) | 0) >>> 0)) | 0; // 775a7a: mov edx, dword ptr [0x9d00a8]
        R.esi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 775a80: mov esi, dword ptr [0xae23b4]
        R.eax = (((R.edx + R.edx * 8) | 0)) | 0; // 775a86: lea eax, [edx + edx*8]
        R.ecx = (((R.esi + R.edx) | 0)) | 0; // 775a89: lea ecx, [esi + edx]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 775a8c: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 775a8f: add eax, edx
        R.eax = (((R.ecx + R.eax * 4) | 0)) | 0; // 775a91: lea eax, [ecx + eax*4]
        R.ecx = (R.m.u32(((0x9d00a4) | 0) >>> 0)) | 0; // 775a94: mov ecx, dword ptr [0x9d00a4]
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.eax >>> 0)); // 775a9a: mov dword ptr [esp + 0x54], eax
        R.eax = (((R.ecx + R.ecx * 8) | 0)) | 0; // 775a9e: lea eax, [ecx + ecx*8]
        R.edi = (((R.esi + R.ecx) | 0)) | 0; // 775aa1: lea edi, [esi + ecx]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 775aa4: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 775aa7: add eax, ecx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 775aa9: xor bl, bl
        R.eax = (((R.edi + R.eax * 4) | 0)) | 0; // 775aab: lea eax, [edi + eax*4]
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.eax >>> 0)); // 775aae: mov dword ptr [esp + 0x50], eax
        pc = 0x775ab2; continue;
      case 0x775ab2:
        R.edi = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 775ab2: mov edi, dword ptr [esp + 0x54]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 775ab6: movsx eax, bl
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 775ab9: shl eax, 2
        R.sub(R.m.u32(((R.eax + R.edi + 0xd7) | 0) >>> 0), (R.ebp >>> 0), 32); // 775abc: cmp dword ptr [eax + edi + 0xd7], ebp
        if (R.zf) { pc = 0x775b01; continue; } // 775ac3: je 0x775b01
        pc = 0x775ac5; continue;
      case 0x775ac5:
        R.edi = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 775ac5: mov edi, dword ptr [esp + 0x50]
        R.sub(R.m.u32(((R.eax + R.edi + 0xd7) | 0) >>> 0), (R.ebp >>> 0), 32); // 775ac9: cmp dword ptr [eax + edi + 0xd7], ebp
        if (R.zf) { pc = 0x775b4e; continue; } // 775ad0: je 0x775b4e
        pc = 0x775ad2; continue;
      case 0x775ad2:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 775ad2: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), 0x32, 8); // 775ad4: cmp bl, 0x32
        if (R.cL) { pc = 0x775ab2; continue; } // 775ad7: jl 0x775ab2
        pc = 0x775ad9; continue;
      case 0x775ad9:
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 775ad9: lea ecx, [esp + 0x2c]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, 0xffffffff); // 775add: mov dword ptr [esp + 0x44], 0xffffffff
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 775ae5: call 0x68d040
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 775aea: xor eax, eax
        pc = 0x775aec; continue;
      case 0x775aec:
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 775aec: mov ecx, dword ptr [esp + 0x3c]
        R.edi = (R.pop()) | 0; // 775af0: pop edi
        R.esi = (R.pop()) | 0; // 775af1: pop esi
        R.ebp = (R.pop()) | 0; // 775af2: pop ebp
        R.ebx = (R.pop()) | 0; // 775af3: pop ebx
        /* fs */ // 775af4: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x38, 32)) | 0; // 775afb: add esp, 0x38
        return R.ret(5); // 775afe: ret 0x14
      case 0x775b01:
        R.eax = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 775b01: mov eax, dword ptr [esp + 0x58]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 775b05: test eax, eax
        if (R.zf) { pc = 0x775b2c; continue; } // 775b07: je 0x775b2c
        pc = 0x775b09; continue;
      case 0x775b09:
        R.push(0xad9c64); // 775b09: push 0xad9c64
        R.push(0xa62fa4); // 775b0e: push 0xa62fa4
        R.push(0xde1f64); // 775b13: push 0xde1f64
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 775b18: call 0x66f4e0
        R.edx = (R.m.u32(((0x9d00a8) | 0) >>> 0)) | 0; // 775b1d: mov edx, dword ptr [0x9d00a8]
        R.esi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 775b23: mov esi, dword ptr [0xae23b4]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 775b29: add esp, 0xc
        pc = 0x775b2c; continue;
      case 0x775b2c:
        R.ecx = (((R.edx + R.edx * 8) | 0)) | 0; // 775b2c: lea ecx, [edx + edx*8]
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 775b2f: add esi, edx
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 775b31: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 775b34: add ecx, edx
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, 0xffffffff); // 775b36: mov dword ptr [esp + 0x44], 0xffffffff
        R.esi = (((R.esi + R.ecx * 4) | 0)) | 0; // 775b3e: lea esi, [esi + ecx*4]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 775b41: lea ecx, [esp + 0x2c]
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 775b45: call 0x68d040
        R.eax = ((R.esi >>> 0)) | 0; // 775b4a: mov eax, esi
        pc = 0x775aec; continue; // 775b4c: jmp 0x775aec
      case 0x775b4e:
        R.eax = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 775b4e: mov eax, dword ptr [esp + 0x58]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 775b52: test eax, eax
        if (R.zf) { pc = 0x775b79; continue; } // 775b54: je 0x775b79
        pc = 0x775b56; continue;
      case 0x775b56:
        R.push(0xad9c64); // 775b56: push 0xad9c64
        R.push(0xa62fa4); // 775b5b: push 0xa62fa4
        R.push(0xde1f64); // 775b60: push 0xde1f64
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 775b65: call 0x66f4e0
        R.ecx = (R.m.u32(((0x9d00a4) | 0) >>> 0)) | 0; // 775b6a: mov ecx, dword ptr [0x9d00a4]
        R.esi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 775b70: mov esi, dword ptr [0xae23b4]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 775b76: add esp, 0xc
        pc = 0x775b79; continue;
      case 0x775b79:
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 775b79: lea edx, [ecx + ecx*8]
        R.esi = (R.add((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 775b7c: add esi, ecx
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 775b7e: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 775b81: add edx, ecx
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 775b83: lea ecx, [esp + 0x2c]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, 0xffffffff); // 775b87: mov dword ptr [esp + 0x44], 0xffffffff
        R.esi = (((R.esi + R.edx * 4) | 0)) | 0; // 775b8f: lea esi, [esi + edx*4]
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 775b92: call 0x68d040
        R.eax = ((R.esi >>> 0)) | 0; // 775b97: mov eax, esi
        pc = 0x775aec; continue; // 775b99: jmp 0x775aec
      default: throw new Error(`f_7757d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
