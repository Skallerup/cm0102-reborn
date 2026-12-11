// 0x6d1210 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b900=1, 5fd210=1c, 5fd480=1c, 6bbb60=1tc, 6bbf60=0t, 6cda20=2tc, 6ce110=1tc, 6d6f70=7tc, 6e1090=1tc, 6e1a40=0t, 6e1aa0=0t, 6ea4e0=8tc, 716450=1tc, 716630=1tc, 716e10=1tc, 717410=0t, 897760=3tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';
import { ROT } from './x86';

const RO_6d1724_1u = [0x0, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x81, 0xec, 0x34, 0x4, 0x0, 0x0, 0x53, 0x55, 0x56, 0x8b, 0xb4, 0x24, 0x44, 0x4, 0x0, 0x0, 0x57, 0x33, 0xdb, 0x8b, 0xf9, 0x3b, 0xf3, 0x89, 0x7c, 0x24, 0x18, 0x75, 0x5c, 0x8d, 0x44, 0x24, 0x44, 0x8d, 0x8c, 0x24, 0x44, 0x1, 0x0, 0x0, 0x50, 0x51, 0x53, 0x53, 0x68, 0x84, 0x58, 0xa1, 0x0, 0xe8, 0x59, 0x35, 0x27, 0x0, 0x83, 0xc4, 0x14, 0x8d, 0x54, 0x24, 0x44, 0x8d, 0x84, 0x24, 0x44, 0x1, 0x0, 0x0, 0x68, 0x83, 0x43, 0x0, 0x0, 0x52, 0x50, 0xe8, 0x70, 0xb9, 0x23, 0x0, 0x50, 0x68, 0xe8, 0x70, 0x98, 0x0, 0x68, 0xd0, 0x24, 0xae, 0x0, 0xe8, 0xcf, 0x34, 0x27, 0x0, 0x53, 0x68, 0xd0, 0x24, 0xae, 0x0, 0x68, 0xe0, 0x70, 0x98, 0x0, 0xe8, 0xb0, 0x6a, 0xf1, 0xff, 0x83, 0xc4, 0x24, 0x89, 0x1d, 0x34, 0x7a, 0xb6, 0x0, 0x8a, 0x8f, 0xa7, 0x8e, 0x0, 0x0, 0x8d, 0x46, 0x7, 0x88, 0xe, 0x8a, 0x97, 0xa8, 0x8e, 0x0, 0x0, 0x88, 0x56, 0x1, 0xba, 0x2, 0x0, 0x0, 0x0, 0xb9, 0xb, 0x0, 0x0, 0x0, 0xc6, 0x0, 0x0, 0x83, 0xc0, 0x6, 0x49, 0x75, 0xf7, 0x4a, 0x75, 0xef, 0xc6, 0x44, 0x24, 0x11, 0x0, 0x89, 0x5c, 0x24, 0x40, 0x89, 0x5c, 0x24, 0x34, 0xeb, 0x2, 0x33, 0xdb];

export function f_6d1210(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6d1210;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6d1210:
        R.esp = (R.sub((R.esp >>> 0), 0x10, 32)) | 0; // 6d1210: sub esp, 0x10
        R.push((R.esi >>> 0)); // 6d1213: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6d1214: mov esi, ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eb4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d1216: mov al, byte ptr [esi + 0x8eb4]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d121c: test al, al
        if (!R.zf) { pc = 0x6d1247; continue; } // 6d121e: jne 0x6d1247
        pc = 0x6d1220; continue;
      case 0x6d1220:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6d1220: mov ecx, dword ptr [esp + 0x18]
        R.push(0x0); // 6d1224: push 0
        R.call(0x716630, { n: 1, thisEcx: true, calleeClean: true }); // 6d1226: call 0x716630
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1a3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d122b: mov al, byte ptr [esi + 0x1a3]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d1231: test al, al
        if (R.zf) { pc = 0x6d1713; continue; } // 6d1233: je 0x6d1713
        pc = 0x6d1239; continue;
      case 0x6d1239:
        R.m.w8(((R.esi + 0x8eb4) | 0) >>> 0, 0x1); // 6d1239: mov byte ptr [esi + 0x8eb4], 1
        R.esi = (R.pop()) | 0; // 6d1240: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6d1241: add esp, 0x10
        return R.ret(1); // 6d1244: ret 4
      case 0x6d1247:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1a3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d1247: mov al, byte ptr [esi + 0x1a3]
        R.push((R.ebx >>> 0)); // 6d124d: push ebx
        R.push((R.ebp >>> 0)); // 6d124e: push ebp
        R.push((R.edi >>> 0)); // 6d124f: push edi
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d1250: test al, al
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x0); // 6d1252: mov byte ptr [esp + 0x10], 0
        if (R.cLE) { pc = 0x6d1584; continue; } // 6d1257: jle 0x6d1584
        pc = 0x6d125d; continue;
      case 0x6d125d:
        R.ebp = (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d125d: movsx ebp, byte ptr [esp + 0x10]
        R.eax = (((R.ebp + R.ebp * 4) | 0)) | 0; // 6d1262: lea eax, [ebp + ebp*4]
        R.ecx = (((R.esi + R.ebp) | 0)) | 0; // 6d1266: lea ecx, [esi + ebp]
        R.edi = (((R.ecx + R.eax * 2) | 0)) | 0; // 6d1269: lea edi, [ecx + eax*2]
        R.ecx = (R.m.u32(((R.ecx + R.eax * 2 + 0xb1) | 0) >>> 0)) | 0; // 6d126c: mov ecx, dword ptr [ecx + eax*2 + 0xb1]
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6d1273: call 0x717410
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 6d1278: lea edx, [esp + 0x1c]
        R.push(0x0); // 6d127c: push 0
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 6d127e: mov dword ptr [esp + 0x1c], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0xb9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d1282: mov al, byte ptr [edi + 0xb9]
        R.push((R.edx >>> 0)); // 6d1288: push edx
        R.ecx = (((R.ebp + R.ebp * 4 + 0x55) | 0)) | 0; // 6d1289: lea ecx, [ebp + ebp*4 + 0x55]
        R.edx = (((R.esi + R.ebp + 0x11) | 0)) | 0; // 6d128d: lea edx, [esi + ebp + 0x11]
        R.push(0x0); // 6d1291: push 0
        R.push((R.eax >>> 0)); // 6d1293: push eax
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, 0x1); // 6d1294: mov byte ptr [esp + 0x34], 1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx * 2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d1299: mov al, byte ptr [edx + ecx*2]
        R.edx = (R.m.u32(((R.edi + 0xb5) | 0) >>> 0)) | 0; // 6d129c: mov edx, dword ptr [edi + 0xb5]
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 6d12a2: lea ecx, [esp + 0x34]
        R.push((R.eax >>> 0)); // 6d12a6: push eax
        R.eax = (R.m.u32(((R.edi + 0xb1) | 0) >>> 0)) | 0; // 6d12a7: mov eax, dword ptr [edi + 0xb1]
        R.push((R.ecx >>> 0)); // 6d12ad: push ecx
        R.push((R.edx >>> 0)); // 6d12ae: push edx
        R.push((R.eax >>> 0)); // 6d12af: push eax
        R.ecx = (((R.esi + 0xf5b2) | 0)) | 0; // 6d12b0: lea ecx, [esi + 0xf5b2]
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 6d12b6: or ebx, 0xffffffff
        R.call(0x6ea4e0, { n: 8, thisEcx: true, calleeClean: true }); // 6d12b9: call 0x6ea4e0
        R.eax = (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d12be: movsx eax, byte ptr [esp + 0x24]
        R.eax = (R.sub((R.eax >>> 0), 0x2, 32)) | 0; // 6d12c3: sub eax, 2
        if (R.zf) { pc = 0x6d132a; continue; } // 6d12c6: je 0x6d132a
        pc = 0x6d12c8; continue;
      case 0x6d12c8:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6d12c8: dec eax
        if (R.zf) { pc = 0x6d1309; continue; } // 6d12c9: je 0x6d1309
        pc = 0x6d12cb; continue;
      case 0x6d12cb:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6d12cb: dec eax
        if (R.zf) { pc = 0x6d1302; continue; } // 6d12cc: je 0x6d1302
        pc = 0x6d12ce; continue;
      case 0x6d12ce:
        R.push(0x7); // 6d12ce: push 7
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d12d0: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.edi + 0xb9) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d12d5: movsx ecx, byte ptr [edi + 0xb9]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 6d12dc: add eax, 2
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d12df: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6d12e2: cmp ecx, eax
        if (R.cLE) { pc = 0x6d13ba; continue; } // 6d12e4: jle 0x6d13ba
        pc = 0x6d12ea; continue;
      case 0x6d12ea:
        R.edx = (R.m.u32(((R.edi + 0xb1) | 0) >>> 0)) | 0; // 6d12ea: mov edx, dword ptr [edi + 0xb1]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d12f0: mov al, byte ptr [edx + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d12f3: test al, al
        if (R.cL) { pc = 0x6d13ba; continue; } // 6d12f5: jl 0x6d13ba
        pc = 0x6d12fb; continue;
      case 0x6d12fb:
        R.ebx = (0x210a) | 0; // 6d12fb: mov ebx, 0x210a
        pc = 0x6d132f; continue; // 6d1300: jmp 0x6d132f
      case 0x6d1302:
        R.ebx = (0x1ff8) | 0; // 6d1302: mov ebx, 0x1ff8
        pc = 0x6d130e; continue; // 6d1307: jmp 0x6d130e
      case 0x6d1309:
        R.ebx = (0x1ff7) | 0; // 6d1309: mov ebx, 0x1ff7
        pc = 0x6d130e; continue;
      case 0x6d130e:
        R.ecx = (R.m.u32(((R.edi + 0xb1) | 0) >>> 0)) | 0; // 6d130e: mov ecx, dword ptr [edi + 0xb1]
        R.sub(R.m.u16(((R.esp + 0x18) | 0) >>> 0), 0x1, 16); // 6d1314: cmp word ptr [esp + 0x18], 1
        R.edx = (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d131a: movsx edx, byte ptr [ecx + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6d131e: sete al
        R.m.w8(((R.edx + R.esi + 0x1cb) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d1321: mov byte ptr [edx + esi + 0x1cb], al
        pc = 0x6d132f; continue; // 6d1328: jmp 0x6d132f
      case 0x6d132a:
        R.ebx = (0x1ff9) | 0; // 6d132a: mov ebx, 0x1ff9
        pc = 0x6d132f; continue;
      case 0x6d132f:
        R.eax = (((R.m.u8(((R.edi + 0xb9) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d132f: movsx eax, byte ptr [edi + 0xb9]
        R.push((R.eax >>> 0)); // 6d1336: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d1337: call 0x90cfc0
        R.push(0x14); // 6d133c: push 0x14
        R.ebp = ((R.eax >>> 0)) | 0; // 6d133e: mov ebp, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d1340: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d1345: add esp, 8
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 6d1348: cmp ebp, eax
        if (R.cLE) { pc = 0x6d1374; continue; } // 6d134a: jle 0x6d1374
        pc = 0x6d134c; continue;
      case 0x6d134c:
        R.ecx = (R.m.u32(((R.edi + 0xb1) | 0) >>> 0)) | 0; // 6d134c: mov ecx, dword ptr [edi + 0xb1]
        R.push(0x0); // 6d1352: push 0
        R.push(0xffffffff); // 6d1354: push -1
        R.push(0xffffffff); // 6d1356: push -1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d1358: mov al, byte ptr [ecx + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6d135b: mov ecx, dword ptr [esi + 0x8f7a]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d1361: test al, al
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6d1363: sete dl
        R.push((R.edx >>> 0)); // 6d1366: push edx
        R.push(0x0); // 6d1367: push 0
        R.push((R.esi >>> 0)); // 6d1369: push esi
        R.push(0x20f5); // 6d136a: push 0x20f5
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6d136f: call 0x6d6f70
        pc = 0x6d1374; continue;
      case 0x6d1374:
        R.eax = (R.m.u32(((R.edi + 0xb1) | 0) >>> 0)) | 0; // 6d1374: mov eax, dword ptr [edi + 0xb1]
        R.push(0x0); // 6d137a: push 0
        R.push(0xffffffff); // 6d137c: push -1
        R.push(0xffffffff); // 6d137e: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d1380: mov cl, byte ptr [eax + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d1383: mov dl, byte ptr [eax + 0x2e]
        R.push((R.ecx >>> 0)); // 6d1386: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6d1387: mov ecx, dword ptr [esi + 0x8f7a]
        R.push((R.edx >>> 0)); // 6d138d: push edx
        R.push((R.esi >>> 0)); // 6d138e: push esi
        R.push(0x2109); // 6d138f: push 0x2109
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6d1394: call 0x6d6f70
        R.eax = (R.m.u32(((R.edi + 0xb1) | 0) >>> 0)) | 0; // 6d1399: mov eax, dword ptr [edi + 0xb1]
        R.push(0x0); // 6d139f: push 0
        R.push(0xffffffff); // 6d13a1: push -1
        R.push(0xffffffff); // 6d13a3: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d13a5: mov cl, byte ptr [eax + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d13a8: mov dl, byte ptr [eax + 0x2e]
        R.push((R.ecx >>> 0)); // 6d13ab: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6d13ac: mov ecx, dword ptr [esi + 0x8f7a]
        R.push((R.edx >>> 0)); // 6d13b2: push edx
        R.push((R.esi >>> 0)); // 6d13b3: push esi
        R.push((R.ebx >>> 0)); // 6d13b4: push ebx
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6d13b5: call 0x6d6f70
        pc = 0x6d13ba; continue;
      case 0x6d13ba:
        R.eax = (((R.m.u8(((R.edi + 0xba) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d13ba: movsx eax, byte ptr [edi + 0xba]
        R.eax = (R.add((R.eax >>> 0), 0xffffffdb, 32)) | 0; // 6d13c1: add eax, -0x25
        R.sub((R.eax >>> 0), 0x3c, 32); // 6d13c4: cmp eax, 0x3c
        if (!R.cBE) { pc = 0x6d13d8; continue; } // 6d13c7: ja 0x6d13d8
        pc = 0x6d13c9; continue;
      case 0x6d13c9:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6d13c9: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_6d1724_1u, 0x6d1724, 1, ((R.eax + 0x6d1724) | 0))) & 0xff) << 0)) | 0; // 6d13cb: mov cl, byte ptr [eax + 0x6d1724]
        pc = [0x6d1550, 0x6d13d8][R.ecx >>> 0]; continue; // 6d13d1: jmp dword ptr [ecx*4 + 0x6d171c]
      case 0x6d13d8:
        R.sub(((R.ebx >>> 0) & 0xffff), 0xffff, 16); // 6d13d8: cmp bx, -1
        if (R.cLE) { pc = 0x6d1550; continue; } // 6d13dc: jle 0x6d1550
        pc = 0x6d13e2; continue;
      case 0x6d13e2:
        R.push(0x9); // 6d13e2: push 9
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d13e4: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d13e9: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d13ec: test eax, eax
        if (!R.zf) { pc = 0x6d1494; continue; } // 6d13ee: jne 0x6d1494
        pc = 0x6d13f4; continue;
      case 0x6d13f4:
        R.edx = (R.m.u32(((R.edi + 0xb1) | 0) >>> 0)) | 0; // 6d13f4: mov edx, dword ptr [edi + 0xb1]
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6d13fa: mov ecx, dword ptr [esi + 0x8f7a]
        R.push((R.eax >>> 0)); // 6d1400: push eax
        R.push(0xffffffff); // 6d1401: push -1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d1403: mov al, byte ptr [edx + 0x27]
        R.push(0xffffffff); // 6d1406: push -1
        R.push((R.eax >>> 0)); // 6d1408: push eax
        R.push(0xffffffff); // 6d1409: push -1
        R.push((R.esi >>> 0)); // 6d140b: push esi
        R.push(0x20df); // 6d140c: push 0x20df
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6d1411: call 0x6d6f70
        R.push(0x3); // 6d1416: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d1418: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d141d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d1420: test eax, eax
        if (!R.zf) { pc = 0x6d1446; continue; } // 6d1422: jne 0x6d1446
        pc = 0x6d1424; continue;
      case 0x6d1424:
        R.ecx = (R.m.u32(((R.edi + 0xb1) | 0) >>> 0)) | 0; // 6d1424: mov ecx, dword ptr [edi + 0xb1]
        R.push((R.eax >>> 0)); // 6d142a: push eax
        R.push(0xffffffff); // 6d142b: push -1
        R.push(0xffffffff); // 6d142d: push -1
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d142f: mov dl, byte ptr [ecx + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6d1432: mov ecx, dword ptr [esi + 0x8f7a]
        R.push((R.edx >>> 0)); // 6d1438: push edx
        R.push(0xffffffff); // 6d1439: push -1
        R.push((R.esi >>> 0)); // 6d143b: push esi
        R.push(0x20e0); // 6d143c: push 0x20e0
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6d1441: call 0x6d6f70
        pc = 0x6d1446; continue;
      case 0x6d1446:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d1446: mov al, byte ptr [esp + 0x24]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6d144a: cmp al, 6
        if (R.zf) { pc = 0x6d145a; continue; } // 6d144c: je 0x6d145a
        pc = 0x6d144e; continue;
      case 0x6d144e:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6d144e: cmp al, 3
        if (R.zf) { pc = 0x6d145a; continue; } // 6d1450: je 0x6d145a
        pc = 0x6d1452; continue;
      case 0x6d1452:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6d1452: cmp al, 4
        if (R.zf) { pc = 0x6d145a; continue; } // 6d1454: je 0x6d145a
        pc = 0x6d1456; continue;
      case 0x6d1456:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6d1456: cmp al, 5
        if (!R.zf) { pc = 0x6d1494; continue; } // 6d1458: jne 0x6d1494
        pc = 0x6d145a; continue;
      case 0x6d145a:
        R.eax = (R.m.u32(((R.edi + 0xb1) | 0) >>> 0)) | 0; // 6d145a: mov eax, dword ptr [edi + 0xb1]
        R.push(0x7); // 6d1460: push 7
        R.m.w8(((R.eax + 0x16) | 0) >>> 0, 0x1); // 6d1462: mov byte ptr [eax + 0x16], 1
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d1466: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d146b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d146e: test eax, eax
        if (!R.zf) { pc = 0x6d1494; continue; } // 6d1470: jne 0x6d1494
        pc = 0x6d1472; continue;
      case 0x6d1472:
        R.ecx = (R.m.u32(((R.edi + 0xb1) | 0) >>> 0)) | 0; // 6d1472: mov ecx, dword ptr [edi + 0xb1]
        R.push((R.eax >>> 0)); // 6d1478: push eax
        R.push(0xffffffff); // 6d1479: push -1
        R.push(0xffffffff); // 6d147b: push -1
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d147d: mov dl, byte ptr [ecx + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6d1480: mov ecx, dword ptr [esi + 0x8f7a]
        R.push((R.edx >>> 0)); // 6d1486: push edx
        R.push(0xffffffff); // 6d1487: push -1
        R.push((R.esi >>> 0)); // 6d1489: push esi
        R.push(0x20d9); // 6d148a: push 0x20d9
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6d148f: call 0x6d6f70
        pc = 0x6d1494; continue;
      case 0x6d1494:
        R.ebx = (R.m.u32(((R.edi + 0xb1) | 0) >>> 0)) | 0; // 6d1494: mov ebx, dword ptr [edi + 0xb1]
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6d149a: mov eax, dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6d149e: mov dword ptr [esp + 0x14], eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x14); // 6d14a2: mov dword ptr [esp + 0x18], 0x14
        R.ecx = (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6d14aa: movsx ecx, byte ptr [ebx + 0x27]
        R.eax = (((R.ecx * 8) | 0)) | 0; // 6d14ae: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6d14b5: sub eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6d14b7: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6d14ba: sub eax, ecx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6d14bc: lea ecx, [eax + eax*4]
        R.ebp = (((R.esi + R.ecx * 8 + 0x4796) | 0)) | 0; // 6d14bf: lea ebp, [esi + ecx*8 + 0x4796]
        pc = 0x6d14c6; continue;
      case 0x6d14c6:
        R.eax = (R.m.u32(((R.ebp + 0x69) | 0) >>> 0)) | 0; // 6d14c6: mov eax, dword ptr [ebp + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d14c9: test eax, eax
        if (R.zf) { pc = 0x6d150c; continue; } // 6d14cb: je 0x6d150c
        pc = 0x6d14cd; continue;
      case 0x6d14cd:
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 6d14cd: cmp ebp, ebx
        if (R.zf) { pc = 0x6d1500; continue; } // 6d14cf: je 0x6d1500
        pc = 0x6d14d1; continue;
      case 0x6d14d1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d14d1: mov al, byte ptr [ebp + 0x19]
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6d14d4: fld dword ptr [esp + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d14d8: test al, al
        if (!R.cL) { pc = 0x6d14ee; continue; } // 6d14da: jge 0x6d14ee
        pc = 0x6d14dc; continue;
      case 0x6d14dc:
        R.st[0] = R.st[0] * 0.16666666666666666; // 6d14dc: fmul qword ptr [0x96a7a8]
        R.push((R.ecx >>> 0)); // 6d14e2: push ecx
        R.st[0] = R.st[0] + 0.83; // 6d14e3: fadd qword ptr [0x96d0e8]
        R.m.wf32(((R.esp) | 0) >>> 0, R.st[0]); R.fpop(); // 6d14e9: fstp dword ptr [esp]
        pc = 0x6d1505; continue; // 6d14ec: jmp 0x6d1505
      case 0x6d14ee:
        R.st[0] = R.st[0] + 1.0; // 6d14ee: fadd qword ptr [0x967890]
        R.push((R.ecx >>> 0)); // 6d14f4: push ecx
        R.st[0] = R.st[0] * 0.5; // 6d14f5: fmul qword ptr [0x968968]
        R.m.wf32(((R.esp) | 0) >>> 0, R.st[0]); R.fpop(); // 6d14fb: fstp dword ptr [esp]
        pc = 0x6d1505; continue; // 6d14fe: jmp 0x6d1505
      case 0x6d1500:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6d1500: mov edx, dword ptr [esp + 0x14]
        R.push((R.edx >>> 0)); // 6d1504: push edx
        pc = 0x6d1505; continue;
      case 0x6d1505:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6d1505: mov ecx, ebp
        R.call(0x716450, { n: 1, thisEcx: true, calleeClean: true }); // 6d1507: call 0x716450
        pc = 0x6d150c; continue;
      case 0x6d150c:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6d150c: mov eax, dword ptr [esp + 0x18]
        R.ebp = (R.add((R.ebp >>> 0), 0x1be, 32)) | 0; // 6d1510: add ebp, 0x1be
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6d1516: dec eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6d1517: mov dword ptr [esp + 0x18], eax
        if (!R.zf) { pc = 0x6d14c6; continue; } // 6d151b: jne 0x6d14c6
        pc = 0x6d151d; continue;
      case 0x6d151d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d151d: mov al, byte ptr [esp + 0x24]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6d1521: cmp al, 4
        if (R.zf) { pc = 0x6d1538; continue; } // 6d1523: je 0x6d1538
        pc = 0x6d1525; continue;
      case 0x6d1525:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6d1525: cmp al, 3
        if (R.zf) { pc = 0x6d1538; continue; } // 6d1527: je 0x6d1538
        pc = 0x6d1529; continue;
      case 0x6d1529:
        R.ecx = (R.m.u32(((R.edi + 0xb1) | 0) >>> 0)) | 0; // 6d1529: mov ecx, dword ptr [edi + 0xb1]
        R.push(0x0); // 6d152f: push 0
        R.call(0x716e10, { n: 1, thisEcx: true, calleeClean: true }); // 6d1531: call 0x716e10
        pc = 0x6d156c; continue; // 6d1536: jmp 0x6d156c
      case 0x6d1538:
        R.ecx = (R.m.u32(((R.edi + 0xb1) | 0) >>> 0)) | 0; // 6d1538: mov ecx, dword ptr [edi + 0xb1]
        R.push(0x1); // 6d153e: push 1
        R.call(0x716e10, { n: 1, thisEcx: true, calleeClean: true }); // 6d1540: call 0x716e10
        R.eax = (R.m.u32(((R.edi + 0xb1) | 0) >>> 0)) | 0; // 6d1545: mov eax, dword ptr [edi + 0xb1]
        R.push(0x0); // 6d154b: push 0
        R.push((R.eax >>> 0)); // 6d154d: push eax
        pc = 0x6d1565; continue; // 6d154e: jmp 0x6d1565
      case 0x6d1550:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d1550: mov al, byte ptr [esp + 0x24]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6d1554: cmp al, 4
        if (R.zf) { pc = 0x6d155c; continue; } // 6d1556: je 0x6d155c
        pc = 0x6d1558; continue;
      case 0x6d1558:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6d1558: cmp al, 3
        if (!R.zf) { pc = 0x6d156c; continue; } // 6d155a: jne 0x6d156c
        pc = 0x6d155c; continue;
      case 0x6d155c:
        R.ecx = (R.m.u32(((R.edi + 0xb1) | 0) >>> 0)) | 0; // 6d155c: mov ecx, dword ptr [edi + 0xb1]
        R.push(0x0); // 6d1562: push 0
        R.push((R.ecx >>> 0)); // 6d1564: push ecx
        pc = 0x6d1565; continue;
      case 0x6d1565:
        R.ecx = ((R.esi >>> 0)) | 0; // 6d1565: mov ecx, esi
        R.call(0x6cda20, { n: 2, thisEcx: true, calleeClean: true }); // 6d1567: call 0x6cda20
        pc = 0x6d156c; continue;
      case 0x6d156c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d156c: mov al, byte ptr [esp + 0x10]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x1a3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d1570: mov cl, byte ptr [esi + 0x1a3]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6d1576: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6d1578: cmp al, cl
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d157a: mov byte ptr [esp + 0x10], al
        if (R.cL) { pc = 0x6d125d; continue; } // 6d157e: jl 0x6d125d
        pc = 0x6d1584; continue;
      case 0x6d1584:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6d1584: xor al, al
        R.m.w8(((R.esi + 0x1a3) | 0) >>> 0, 0x0); // 6d1586: mov byte ptr [esi + 0x1a3], 0
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d158d: mov byte ptr [esp + 0x10], al
        pc = 0x6d1591; continue;
      case 0x6d1591:
        R.ebp = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d1591: movsx ebp, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + R.ebp + 0x1cb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d1594: mov al, byte ptr [esi + ebp + 0x1cb]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d159b: test al, al
        if (R.zf) { pc = 0x6d16ef; continue; } // 6d159d: je 0x6d16ef
        pc = 0x6d15a3; continue;
      case 0x6d15a3:
        R.edx = (((R.ebp + R.ebp * 2) | 0)) | 0; // 6d15a3: lea edx, [ebp + ebp*2]
        R.eax = (((R.ebp + R.edx * 4) | 0)) | 0; // 6d15a7: lea eax, [ebp + edx*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 6d15ab: shl eax, 4
        R.edi = (((R.eax + R.esi) | 0)) | 0; // 6d15ae: lea edi, [eax + esi]
        R.eax = (R.m.u32(((R.eax + R.esi + 0x904d) | 0) >>> 0)) | 0; // 6d15b1: mov eax, dword ptr [eax + esi + 0x904d]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d15b8: test eax, eax
        if (R.zf) { pc = 0x6d163b; continue; } // 6d15ba: je 0x6d163b
        pc = 0x6d15bc; continue;
      case 0x6d15bc:
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6d15bc: mov edx, dword ptr [0xae2364]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6d15c2: mov ecx, dword ptr [eax]
        R.ebx = (((R.edx + -0x10) | 0)) | 0; // 6d15c4: lea ebx, [edx - 0x10]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 6d15c7: cmp ecx, ebx
        if (R.cL) { pc = 0x6d163b; continue; } // 6d15c9: jl 0x6d163b
        pc = 0x6d15cb; continue;
      case 0x6d15cb:
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 6d15cb: cmp ecx, edx
        if (!R.cL) { pc = 0x6d163b; continue; } // 6d15cd: jge 0x6d163b
        pc = 0x6d15cf; continue;
      case 0x6d15cf:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d15cf: mov cl, byte ptr [eax + 0x5f]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6d15d2: test cl, cl
        if (R.zf) { pc = 0x6d163b; continue; } // 6d15d4: je 0x6d163b
        pc = 0x6d15d6; continue;
      case 0x6d15d6:
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6d15d6: mov ecx, dword ptr [0xb63c98]
        R.push((R.eax >>> 0)); // 6d15dc: push eax
        R.call(0x5fd210, { n: 1, thisEcx: false, calleeClean: true }); // 6d15dd: call 0x5fd210
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d15e2: test eax, eax
        if (!R.zf) { pc = 0x6d163b; continue; } // 6d15e4: jne 0x6d163b
        pc = 0x6d15e6; continue;
      case 0x6d15e6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x904b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d15e6: mov al, byte ptr [edi + 0x904b]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d15ec: test al, al
        if (R.zf) { pc = 0x6d16ef; continue; } // 6d15ee: je 0x6d16ef
        pc = 0x6d15f4; continue;
      case 0x6d15f4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d15f4: mov al, byte ptr [esp + 0x10]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d15f8: test al, al
        if (!R.zf) { pc = 0x6d1607; continue; } // 6d15fa: jne 0x6d1607
        pc = 0x6d15fc; continue;
      case 0x6d15fc:
        R.ecx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d15fc: mov ecx, dword ptr [esi + 0x4792]
        R.eax = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6d1602: mov eax, dword ptr [ecx + 0x1c]
        pc = 0x6d1610; continue; // 6d1605: jmp 0x6d1610
      case 0x6d1607:
        R.edx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d1607: mov edx, dword ptr [esi + 0x4792]
        R.eax = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 6d160d: mov eax, dword ptr [edx + 0x20]
        pc = 0x6d1610; continue;
      case 0x6d1610:
        R.push((R.eax >>> 0)); // 6d1610: push eax
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6d1611: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d1616: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d1619: test eax, eax
        if (!R.zf) { pc = 0x6d16ef; continue; } // 6d161b: jne 0x6d16ef
        pc = 0x6d1621; continue;
      case 0x6d1621:
        R.eax = (R.m.u32(((R.edi + 0x904d) | 0) >>> 0)) | 0; // 6d1621: mov eax, dword ptr [edi + 0x904d]
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6d1627: mov ecx, dword ptr [0xb63c98]
        R.push((R.eax >>> 0)); // 6d162d: push eax
        R.call(0x5fd480, { n: 1, thisEcx: false, calleeClean: true }); // 6d162e: call 0x5fd480
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d1633: test eax, eax
        if (!R.zf) { pc = 0x6d16ef; continue; } // 6d1635: jne 0x6d16ef
        pc = 0x6d163b; continue;
      case 0x6d163b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x9049) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d163b: mov al, byte ptr [edi + 0x9049]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d1641: test al, al
        if (R.zf) { pc = 0x6d1654; continue; } // 6d1643: je 0x6d1654
        pc = 0x6d1645; continue;
      case 0x6d1645:
        R.push(0x1); // 6d1645: push 1
        R.ecx = (((R.edi + 0x9032) | 0)) | 0; // 6d1647: lea ecx, [edi + 0x9032]
        R.call(0x6e1090, { n: 1, thisEcx: true, calleeClean: true }); // 6d164d: call 0x6e1090
        pc = 0x6d16cd; continue; // 6d1652: jmp 0x6d16cd
      case 0x6d1654:
        R.ebx = (((R.edi + 0x9032) | 0)) | 0; // 6d1654: lea ebx, [edi + 0x9032]
        R.ecx = ((R.ebx >>> 0)) | 0; // 6d165a: mov ecx, ebx
        R.call(0x6e1aa0, { n: 0, thisEcx: true, calleeClean: false }); // 6d165c: call 0x6e1aa0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d1661: mov al, byte ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6d1665: mov ecx, dword ptr [esi + 0x4792]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d166b: test al, al
        if (R.zf) { pc = 0x6d167e; continue; } // 6d166d: je 0x6d167e
        pc = 0x6d166f; continue;
      case 0x6d166f:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d166f: mov dl, byte ptr [ecx + 0x41]
        R.edi = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 6d1672: mov edi, dword ptr [ecx + 0x20]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6d1675: xor eax, eax
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6d1677: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6d1679: sete al
        pc = 0x6d168b; continue; // 6d167c: jmp 0x6d168b
      case 0x6d167e:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d167e: mov dl, byte ptr [ecx + 0x40]
        R.edi = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6d1681: mov edi, dword ptr [ecx + 0x1c]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6d1684: xor eax, eax
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6d1686: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6d1688: sete al
        pc = 0x6d168b; continue;
      case 0x6d168b:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d168b: movsx ecx, al
        R.push((R.ecx >>> 0)); // 6d168e: push ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 6d168f: mov ecx, ebx
        R.call(0x6e1a40, { n: 0, thisEcx: true, calleeClean: false }); // 6d1691: call 0x6e1a40
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6d1696: mov ecx, dword ptr [0xde1d08]
        R.push((R.eax >>> 0)); // 6d169c: push eax
        R.push((R.edi >>> 0)); // 6d169d: push edi
        R.call(0x897760, { n: 3, thisEcx: true, calleeClean: true }); // 6d169e: call 0x897760
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d16a3: mov al, byte ptr [esp + 0x10]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d16a7: test al, al
        if (!R.zf) { pc = 0x6d16b7; continue; } // 6d16a9: jne 0x6d16b7
        pc = 0x6d16ab; continue;
      case 0x6d16ab:
        R.m.w32(((R.esi + 0xf59e) | 0) >>> 0, 0x0); // 6d16ab: mov dword ptr [esi + 0xf59e], 0
        pc = 0x6d16c1; continue; // 6d16b5: jmp 0x6d16c1
      case 0x6d16b7:
        R.m.w32(((R.esi + 0xf5a2) | 0) >>> 0, 0x0); // 6d16b7: mov dword ptr [esi + 0xf5a2], 0
        pc = 0x6d16c1; continue;
      case 0x6d16c1:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6d16c1: mov edx, dword ptr [esp + 0x10]
        R.ecx = ((R.esi >>> 0)) | 0; // 6d16c5: mov ecx, esi
        R.push((R.edx >>> 0)); // 6d16c7: push edx
        R.call(0x6ce110, { n: 1, thisEcx: true, calleeClean: true }); // 6d16c8: call 0x6ce110
        pc = 0x6d16cd; continue;
      case 0x6d16cd:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6d16cd: mov ecx, dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x8ed0) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d16d1: mov ax, word ptr [esi + 0x8ed0]
        R.push((R.ecx >>> 0)); // 6d16d8: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 6d16d9: mov ecx, esi
        R.m.w16(((R.esi + R.ebp * 2 + 0x8ecc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6d16db: mov word ptr [esi + ebp*2 + 0x8ecc], ax
        R.call(0x6bbb60, { n: 1, thisEcx: true, calleeClean: true }); // 6d16e3: call 0x6bbb60
        R.ecx = ((R.esi >>> 0)) | 0; // 6d16e8: mov ecx, esi
        R.call(0x6bbf60, { n: 0, thisEcx: true, calleeClean: false }); // 6d16ea: call 0x6bbf60
        pc = 0x6d16ef; continue;
      case 0x6d16ef:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d16ef: mov al, byte ptr [esp + 0x10]
        R.m.w8(((R.esi + R.ebp + 0x1cb) | 0) >>> 0, 0x0); // 6d16f3: mov byte ptr [esi + ebp + 0x1cb], 0
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6d16fb: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6d16fd: cmp al, 2
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d16ff: mov byte ptr [esp + 0x10], al
        if (R.cL) { pc = 0x6d1591; continue; } // 6d1703: jl 0x6d1591
        pc = 0x6d1709; continue;
      case 0x6d1709:
        R.edi = (R.pop()) | 0; // 6d1709: pop edi
        R.ebp = (R.pop()) | 0; // 6d170a: pop ebp
        R.m.w8(((R.esi + 0x8eb4) | 0) >>> 0, 0x2); // 6d170b: mov byte ptr [esi + 0x8eb4], 2
        R.ebx = (R.pop()) | 0; // 6d1712: pop ebx
        pc = 0x6d1713; continue;
      case 0x6d1713:
        R.esi = (R.pop()) | 0; // 6d1713: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6d1714: add esp, 0x10
        return R.ret(1); // 6d1717: ret 4
      default: throw new Error(`f_6d1210: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
