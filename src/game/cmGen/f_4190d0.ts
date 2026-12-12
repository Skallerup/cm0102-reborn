// 0x4190d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 419710=1tc, 41a360=1tc, 4cf5a0=1tc, 4cf5f0=2tc, 54c770=2tc, 68d1b0=0t, 68d1f0=1tc, 72c1f0=5tc, 867560=1tc, 8676f0=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4190d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4190d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4190d0:
        R.esp = (R.sub((R.esp >>> 0), 0x1c, 32)) | 0; // 4190d0: sub esp, 0x1c
        R.push((R.ebx >>> 0)); // 4190d3: push ebx
        R.push((R.ebp >>> 0)); // 4190d4: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 4190d5: mov ebp, ecx
        R.push((R.esi >>> 0)); // 4190d7: push esi
        R.push((R.edi >>> 0)); // 4190d8: push edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 4190d9: mov dword ptr [esp + 0x10], ebp
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4190dd: mov eax, dword ptr [ebp]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4190e0: test eax, eax
        if (R.zf) { pc = 0x419147; continue; } // 4190e2: je 0x419147
        pc = 0x4190e4; continue;
      case 0x4190e4:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 4190e4: mov ecx, dword ptr [eax + 2]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 4190e7: xor edi, edi
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 4190e9: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4190ec: mov ecx, dword ptr [ebp]
        R.sub(R.m.u16(((R.ecx) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 4190ef: cmp word ptr [ecx], di
        if (R.cLE) { pc = 0x419147; continue; } // 4190f2: jle 0x419147
        pc = 0x4190f4; continue;
      case 0x4190f4:
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 4190f4: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4190f9: test eax, eax
        if (R.zf) { pc = 0x41968c; continue; } // 4190fb: je 0x41968c
        pc = 0x419101; continue;
      case 0x419101:
        R.edx = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 419101: mov edx, dword ptr [0xae2c90]
        R.ecx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 419107: mov ecx, dword ptr [0xae2c94]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 41910d: mov dword ptr [esp + 0x24], edx
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.esp + 0x26) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 419111: mov si, word ptr [esp + 0x26]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 419116: mov dword ptr [esp + 0x28], ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 41911a: mov cx, word ptr [eax + 6]
        R.sub(((R.esi >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 41911e: cmp si, cx
        if (!R.cBE) { pc = 0x41913f; continue; } // 419121: ja 0x41913f
        pc = 0x419123; continue;
      case 0x419123:
        if (R.cf) { pc = 0x419132; continue; } // 419123: jb 0x419132
        pc = 0x419125; continue;
      case 0x419125:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 419125: xor ecx, ecx
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.eax + 0x4) | 0) >>> 0), 16); // 419127: cmp dx, word ptr [eax + 4]
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 41912b: setg cl
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 41912e: test ecx, ecx
        if (!R.zf) { pc = 0x41913f; continue; } // 419130: jne 0x41913f
        pc = 0x419132; continue;
      case 0x419132:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 419132: mov ecx, dword ptr [ebp]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 419135: inc edi
        R.edx = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 419136: movsx edx, word ptr [ecx]
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 419139: cmp edi, edx
        if (!R.cL) { pc = 0x419147; continue; } // 41913b: jge 0x419147
        pc = 0x41913d; continue;
      case 0x41913d:
        pc = 0x4190f4; continue; // 41913d: jmp 0x4190f4
      case 0x41913f:
        R.push((R.eax >>> 0)); // 41913f: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 419140: mov ecx, ebp
        R.call(0x419710, { n: 1, thisEcx: true, calleeClean: true }); // 419142: call 0x419710
        pc = 0x419147; continue;
      case 0x419147:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 419147: mov eax, dword ptr [ebp + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41914a: test eax, eax
        if (R.zf) { pc = 0x419519; continue; } // 41914c: je 0x419519
        pc = 0x419152; continue;
      case 0x419152:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 419152: mov ecx, dword ptr [eax + 2]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 419155: mov edx, dword ptr [esp + 0x10]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 419159: mov dword ptr [eax + 0xa], ecx
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 41915c: xor edi, edi
        R.ecx = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 41915e: mov ecx, dword ptr [edx + 4]
        R.sub(R.m.u16(((R.ecx) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 419161: cmp word ptr [ecx], di
        if (R.cLE) { pc = 0x419519; continue; } // 419164: jle 0x419519
        pc = 0x41916a; continue;
      case 0x41916a:
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 41916a: call 0x68d1b0
        R.ebx = ((R.eax >>> 0)) | 0; // 41916f: mov ebx, eax
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 419171: test ebx, ebx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 419173: mov dword ptr [esp + 0x14], ebx
        if (R.zf) { pc = 0x41968c; continue; } // 419177: je 0x41968c
        pc = 0x41917d; continue;
      case 0x41917d:
        R.esi = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 41917d: mov esi, dword ptr [0xae2c90]
        R.eax = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 419183: mov eax, dword ptr [0xae2c94]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 419188: lea ecx, [esp + 0x1c]
        R.push(0x1); // 41918c: push 1
        R.push((R.ecx >>> 0)); // 41918e: push ecx
        R.ecx = (((R.ebx + 0x4) | 0)) | 0; // 41918f: lea ecx, [ebx + 4]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.esi >>> 0)); // 419192: mov dword ptr [esp + 0x2c], esi
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 419196: mov dword ptr [esp + 0x30], eax
        R.call(0x54c770, { n: 2, thisEcx: true, calleeClean: true }); // 41919a: call 0x54c770
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 41919f: mov cx, word ptr [eax + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x26) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4191a3: mov dx, word ptr [esp + 0x26]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 4191a8: cmp dx, cx
        if (!R.cBE) { pc = 0x4191d2; continue; } // 4191ab: ja 0x4191d2
        pc = 0x4191ad; continue;
      case 0x4191ad:
        if (R.cf) { pc = 0x4191bd; continue; } // 4191ad: jb 0x4191bd
        pc = 0x4191af; continue;
      case 0x4191af:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4191af: xor edx, edx
        R.sub(((R.esi >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 4191b1: cmp si, word ptr [eax]
        R.edx = ((R.edx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 4191b4: setg dl
        R.eax = ((R.edx >>> 0)) | 0; // 4191b7: mov eax, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4191b9: test eax, eax
        if (!R.zf) { pc = 0x4191d2; continue; } // 4191bb: jne 0x4191d2
        pc = 0x4191bd; continue;
      case 0x4191bd:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4191bd: mov eax, dword ptr [esp + 0x10]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 4191c1: inc edi
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4191c2: mov ecx, dword ptr [eax + 4]
        R.edx = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 4191c5: movsx edx, word ptr [ecx]
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 4191c8: cmp edi, edx
        if (!R.cL) { pc = 0x419519; continue; } // 4191ca: jge 0x419519
        pc = 0x4191d0; continue;
      case 0x4191d0:
        pc = 0x41916a; continue; // 4191d0: jmp 0x41916a
      case 0x4191d2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4191d2: mov al, byte ptr [ebx + 0xc]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4191d5: test al, al
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4191d7: mov eax, dword ptr [ebx]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4191d9: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 4191dc: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 4191df: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 4191e2: mov eax, dword ptr [0xae23bc]
        if (R.zf) { pc = 0x4192c1; continue; } // 4191e7: je 0x4192c1
        pc = 0x4191ed; continue;
      case 0x4191ed:
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 4191ed: lea esi, [eax + edx*2]
        R.eax = (R.m.u32(((R.eax + R.edx * 2 + 0x61) | 0) >>> 0)) | 0; // 4191f0: mov eax, dword ptr [eax + edx*2 + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4191f4: test eax, eax
        if (R.zf) { pc = 0x419292; continue; } // 4191f6: je 0x419292
        pc = 0x4191fc; continue;
      case 0x4191fc:
        R.ecx = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 4191fc: movsx ecx, byte ptr [esi + 0x5b]
        R.push((R.ecx >>> 0)); // 419200: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 419201: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 419206: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 419209: test eax, eax
        if (!R.zf) { pc = 0x419292; continue; } // 41920b: jne 0x419292
        pc = 0x419211; continue;
      case 0x419211:
        R.edx = (((R.m.u8(((R.esi + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 419211: movsx edx, byte ptr [esi + 0x5d]
        R.push((R.edx >>> 0)); // 419215: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 419216: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 41921b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41921e: test eax, eax
        if (!R.zf) { pc = 0x419292; continue; } // 419220: jne 0x419292
        pc = 0x419222; continue;
      case 0x419222:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 419222: mov al, byte ptr [esi + 0x5b]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 419225: cmp al, 1
        if (R.cLE) { pc = 0x41923c; continue; } // 419227: jle 0x41923c
        pc = 0x419229; continue;
      case 0x419229:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 419229: movsx eax, al
        R.push((R.eax >>> 0)); // 41922c: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 41922d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 419232: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 419235: test eax, eax
        if (!R.zf) { pc = 0x41923c; continue; } // 419237: jne 0x41923c
        pc = 0x419239; continue;
      case 0x419239:
        R.m.w8(((R.esi + 0x5b) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0x5b) | 0) >>> 0), -1, 8)); // 419239: dec byte ptr [esi + 0x5b]
        pc = 0x41923c; continue;
      case 0x41923c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x5d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 41923c: mov al, byte ptr [esi + 0x5d]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 41923f: cmp al, 1
        if (R.cLE) { pc = 0x419256; continue; } // 419241: jle 0x419256
        pc = 0x419243; continue;
      case 0x419243:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 419243: movsx ecx, al
        R.push((R.ecx >>> 0)); // 419246: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 419247: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 41924c: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41924f: test eax, eax
        if (!R.zf) { pc = 0x419256; continue; } // 419251: jne 0x419256
        pc = 0x419253; continue;
      case 0x419253:
        R.m.w8(((R.esi + 0x5d) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0x5d) | 0) >>> 0), -1, 8)); // 419253: dec byte ptr [esi + 0x5d]
        pc = 0x419256; continue;
      case 0x419256:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 419256: test ebx, ebx
        if (R.zf) { pc = 0x419283; continue; } // 419258: je 0x419283
        pc = 0x41925a; continue;
      case 0x41925a:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 41925a: mov edx, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 41925e: mov ecx, dword ptr [ebx]
        R.eax = (R.m.u32(((R.edx + 0xc) | 0) >>> 0)) | 0; // 419260: mov eax, dword ptr [edx + 0xc]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 419263: add ecx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 419265: mov al, byte ptr [ecx]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 419267: test al, al
        if (R.zf) { pc = 0x419283; continue; } // 419269: je 0x419283
        pc = 0x41926b; continue;
      case 0x41926b:
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 41926b: mov dl, al
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0x2, 8)) & 0xff) << 0)) | 0; // 41926d: or dl, 2
        if (R.zf) { pc = 0x419276; continue; } // 419270: je 0x419276
        pc = 0x419272; continue;
      case 0x419272:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ 0x2, 8)) & 0xff) << 0)) | 0; // 419272: xor al, 2
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 419274: mov byte ptr [ecx], al
        pc = 0x419276; continue;
      case 0x419276:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 419276: mov eax, dword ptr [esp + 0x10]
        R.push((R.ebx >>> 0)); // 41927a: push ebx
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 41927b: mov ecx, dword ptr [eax + 4]
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 41927e: call 0x68d1f0
        pc = 0x419283; continue;
      case 0x419283:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 419283: mov ecx, dword ptr [esp + 0x10]
        R.push((R.esi >>> 0)); // 419287: push esi
        R.call(0x41a360, { n: 1, thisEcx: true, calleeClean: true }); // 419288: call 0x41a360
        pc = 0x419519; continue; // 41928d: jmp 0x419519
      case 0x419292:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 419292: test ebx, ebx
        if (R.zf) { pc = 0x419519; continue; } // 419294: je 0x419519
        pc = 0x41929a; continue;
      case 0x41929a:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 41929a: mov ecx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 41929e: mov eax, dword ptr [ebx]
        R.edx = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 4192a0: mov edx, dword ptr [ecx + 0xc]
        R.ecx = (((R.edx + R.eax) | 0)) | 0; // 4192a3: lea ecx, [edx + eax]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4192a6: mov al, byte ptr [edx + eax]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4192a9: test al, al
        if (R.zf) { pc = 0x419519; continue; } // 4192ab: je 0x419519
        pc = 0x4192b1; continue;
      case 0x4192b1:
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4192b1: mov dl, al
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0x2, 8)) & 0xff) << 0)) | 0; // 4192b3: or dl, 2
        if (R.zf) { pc = 0x41950c; continue; } // 4192b6: je 0x41950c
        pc = 0x4192bc; continue;
      case 0x4192bc:
        pc = 0x419508; continue; // 4192bc: jmp 0x419508
      case 0x4192c1:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 4192c1: mov ecx, dword ptr [0xae1050]
        R.ebp = (((R.eax + R.edx * 2) | 0)) | 0; // 4192c7: lea ebp, [eax + edx*2]
        R.push((R.ebp >>> 0)); // 4192ca: push ebp
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 4192cb: call 0x4cf5a0
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4192d0: xor ecx, ecx
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 4192d2: mov dword ptr [0xae1080], eax
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4192d7: cmp eax, ecx
        if (R.zf) { pc = 0x4192f7; continue; } // 4192d9: je 0x4192f7
        pc = 0x4192db; continue;
      case 0x4192db:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4192db: mov eax, dword ptr [eax + 4]
        R.esi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4192de: mov esi, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4192e4: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4192e7: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4192ea: add edx, eax
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 4192ec: add esi, eax
        R.edi = (((R.esi + R.edx * 4) | 0)) | 0; // 4192ee: lea edi, [esi + edx*4]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 4192f1: mov dword ptr [esp + 0x18], edi
        pc = 0x4192fd; continue; // 4192f5: jmp 0x4192fd
      case 0x4192f7:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 4192f7: mov dword ptr [esp + 0x18], ecx
        R.edi = ((R.ecx >>> 0)) | 0; // 4192fb: mov edi, ecx
        pc = 0x4192fd; continue;
      case 0x4192fd:
        R.eax = (((R.edi + 0xd7) | 0)) | 0; // 4192fd: lea eax, [edi + 0xd7]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 419303: mov dword ptr [esp + 0x24], ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 419307: mov dword ptr [esp + 0x1c], eax
        pc = 0x41930b; continue;
      case 0x41930b:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 41930b: test edi, edi
        if (R.zf) { pc = 0x41942d; continue; } // 41930d: je 0x41942d
        pc = 0x419313; continue;
      case 0x419313:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 419313: mov ecx, dword ptr [esp + 0x1c]
        R.esi = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 419317: mov esi, dword ptr [ecx]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 419319: test esi, esi
        if (R.zf) { pc = 0x419410; continue; } // 41931b: je 0x419410
        pc = 0x419321; continue;
      case 0x419321:
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 419321: cmp esi, ebp
        if (R.zf) { pc = 0x419410; continue; } // 419323: je 0x419410
        pc = 0x419329; continue;
      case 0x419329:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 419329: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41932c: test eax, eax
        if (R.zf) { pc = 0x419410; continue; } // 41932e: je 0x419410
        pc = 0x419334; continue;
      case 0x419334:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 419334: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 41933a: push edi
        R.push((R.ebp >>> 0)); // 41933b: push ebp
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 41933c: call 0x4cf5f0
        R.edi = ((R.eax >>> 0)) | 0; // 419341: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 419343: test edi, edi
        if (R.zf) { pc = 0x41940c; continue; } // 419345: je 0x41940c
        pc = 0x41934b; continue;
      case 0x41934b:
        R.ecx = ((R.edi >>> 0)) | 0; // 41934b: mov ecx, edi
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 41934d: call 0x8676f0
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 419352: test al, 2
        if (!R.zf) { pc = 0x4193a7; continue; } // 419354: jne 0x4193a7
        pc = 0x419356; continue;
      case 0x419356:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 419356: mov al, byte ptr [esi + 0x5b]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 419359: cmp al, 0xf
        if (R.cLE) { pc = 0x4193a7; continue; } // 41935b: jle 0x4193a7
        pc = 0x41935d; continue;
      case 0x41935d:
        R.sub(R.m.u8(((R.esi + 0x57) | 0) >>> 0), 0xa, 8); // 41935d: cmp byte ptr [esi + 0x57], 0xa
        if (R.cLE) { pc = 0x4193a7; continue; } // 419361: jle 0x4193a7
        pc = 0x419363; continue;
      case 0x419363:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 419363: movsx edx, al
        R.push((R.edx >>> 0)); // 419366: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 419367: call 0x90cfc0
        R.push(0x1e); // 41936c: push 0x1e
        R.ebx = ((R.eax >>> 0)) | 0; // 41936e: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 419370: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 419375: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 419378: cmp ebx, eax
        if (R.cLE) { pc = 0x4193a3; continue; } // 41937a: jle 0x4193a3
        pc = 0x41937c; continue;
      case 0x41937c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 41937c: mov al, byte ptr [edi + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf0, 8)) & 0xff) << 0)) | 0; // 41937f: and al, 0xf0
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 419381: cmp al, 0x10
        if (R.zf) { pc = 0x419389; continue; } // 419383: je 0x419389
        pc = 0x419385; continue;
      case 0x419385:
        R.sub(((R.eax >>> 0) & 0xff), 0x20, 8); // 419385: cmp al, 0x20
        if (!R.zf) { pc = 0x4193a3; continue; } // 419387: jne 0x4193a3
        pc = 0x419389; continue;
      case 0x419389:
        R.sub(R.m.u8(((R.esi + 0x18) | 0) >>> 0), 0x17, 8); // 419389: cmp byte ptr [esi + 0x18], 0x17
        if (R.cLE) { pc = 0x4193a3; continue; } // 41938d: jle 0x4193a3
        pc = 0x41938f; continue;
      case 0x41938f:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 41938f: mov eax, dword ptr [esi + 0x61]
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), 0x1482, 16); // 419392: cmp word ptr [eax + 0xb], 0x1482
        if (R.cLE) { pc = 0x4193a3; continue; } // 419398: jle 0x4193a3
        pc = 0x41939a; continue;
      case 0x41939a:
        R.push(0x2); // 41939a: push 2
        R.ecx = ((R.edi >>> 0)) | 0; // 41939c: mov ecx, edi
        R.call(0x867560, { n: 1, thisEcx: true, calleeClean: true }); // 41939e: call 0x867560
        pc = 0x4193a3; continue;
      case 0x4193a3:
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4193a3: mov ebx, dword ptr [esp + 0x14]
        pc = 0x4193a7; continue;
      case 0x4193a7:
        R.sub(R.m.u8(((R.esi + 0x18) | 0) >>> 0), 0x15, 8); // 4193a7: cmp byte ptr [esi + 0x18], 0x15
        if (!R.cL) { pc = 0x41940c; continue; } // 4193ab: jge 0x41940c
        pc = 0x4193ad; continue;
      case 0x4193ad:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 4193ad: mov ecx, dword ptr [esi + 0x61]
        R.sub(R.m.u16(((R.ecx + 0xb) | 0) >>> 0), 0x1482, 16); // 4193b0: cmp word ptr [ecx + 0xb], 0x1482
        if (R.cLE) { pc = 0x41940c; continue; } // 4193b6: jle 0x41940c
        pc = 0x4193b8; continue;
      case 0x4193b8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4193b8: mov al, byte ptr [esi + 0x5b]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 4193bb: cmp al, 1
        if (R.cLE) { pc = 0x4193d2; continue; } // 4193bd: jle 0x4193d2
        pc = 0x4193bf; continue;
      case 0x4193bf:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4193bf: movsx edx, al
        R.push((R.edx >>> 0)); // 4193c2: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 4193c3: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4193c8: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4193cb: test eax, eax
        if (!R.zf) { pc = 0x4193d2; continue; } // 4193cd: jne 0x4193d2
        pc = 0x4193cf; continue;
      case 0x4193cf:
        R.m.w8(((R.esi + 0x5b) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0x5b) | 0) >>> 0), -1, 8)); // 4193cf: dec byte ptr [esi + 0x5b]
        pc = 0x4193d2; continue;
      case 0x4193d2:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 4193d2: mov eax, dword ptr [esi + 0x61]
        R.sub(R.m.u8(((R.eax + 0x44) | 0) >>> 0), 0x1, 8); // 4193d5: cmp byte ptr [eax + 0x44], 1
        if (R.cLE) { pc = 0x4193f2; continue; } // 4193d9: jle 0x4193f2
        pc = 0x4193db; continue;
      case 0x4193db:
        R.ecx = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 4193db: movsx ecx, byte ptr [esi + 0x5b]
        R.push((R.ecx >>> 0)); // 4193df: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 4193e0: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4193e5: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4193e8: test eax, eax
        if (!R.zf) { pc = 0x4193f2; continue; } // 4193ea: jne 0x4193f2
        pc = 0x4193ec; continue;
      case 0x4193ec:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 4193ec: mov eax, dword ptr [esi + 0x61]
        R.m.w8(((R.eax + 0x44) | 0) >>> 0, R.incdec(R.m.u8(((R.eax + 0x44) | 0) >>> 0), -1, 8)); // 4193ef: dec byte ptr [eax + 0x44]
        pc = 0x4193f2; continue;
      case 0x4193f2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x5d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4193f2: mov al, byte ptr [esi + 0x5d]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 4193f5: cmp al, 1
        if (R.cLE) { pc = 0x41940c; continue; } // 4193f7: jle 0x41940c
        pc = 0x4193f9; continue;
      case 0x4193f9:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4193f9: movsx edx, al
        R.push((R.edx >>> 0)); // 4193fc: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 4193fd: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 419402: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 419405: test eax, eax
        if (!R.zf) { pc = 0x41940c; continue; } // 419407: jne 0x41940c
        pc = 0x419409; continue;
      case 0x419409:
        R.m.w8(((R.esi + 0x5d) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0x5d) | 0) >>> 0), -1, 8)); // 419409: dec byte ptr [esi + 0x5d]
        pc = 0x41940c; continue;
      case 0x41940c:
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 41940c: mov edi, dword ptr [esp + 0x18]
        pc = 0x419410; continue;
      case 0x419410:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 419410: mov eax, dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 419414: mov edx, dword ptr [esp + 0x1c]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 419418: inc eax
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 419419: add edx, 4
        R.sub((R.eax >>> 0), 0x32, 32); // 41941c: cmp eax, 0x32
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 41941f: mov dword ptr [esp + 0x24], eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 419423: mov dword ptr [esp + 0x1c], edx
        if (R.cL) { pc = 0x41930b; continue; } // 419427: jl 0x41930b
        pc = 0x41942d; continue;
      case 0x41942d:
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 41942d: mov eax, dword ptr [ebp + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 419430: test eax, eax
        if (R.zf) { pc = 0x4194eb; continue; } // 419432: je 0x4194eb
        pc = 0x419438; continue;
      case 0x419438:
        R.eax = (((R.m.u8(((R.ebp + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 419438: movsx eax, byte ptr [ebp + 0x5b]
        R.push((R.eax >>> 0)); // 41943c: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 41943d: call 0x90cfc0
        R.push(0xf); // 419442: push 0xf
        R.ebx = ((R.eax >>> 0)) | 0; // 419444: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 419446: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 41944b: add esp, 8
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 41944e: inc al
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 419450: cmp bl, al
        if (!R.cL) { pc = 0x4194e7; continue; } // 419452: jge 0x4194e7
        pc = 0x419458; continue;
      case 0x419458:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 419458: mov al, byte ptr [ebp + 0x5b]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 41945b: cmp al, 1
        if (R.cLE) { pc = 0x419472; continue; } // 41945d: jle 0x419472
        pc = 0x41945f; continue;
      case 0x41945f:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 41945f: movsx ecx, al
        R.push((R.ecx >>> 0)); // 419462: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 419463: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 419468: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41946b: test eax, eax
        if (R.zf) { pc = 0x419472; continue; } // 41946d: je 0x419472
        pc = 0x41946f; continue;
      case 0x41946f:
        R.m.w8(((R.ebp + 0x5b) | 0) >>> 0, R.incdec(R.m.u8(((R.ebp + 0x5b) | 0) >>> 0), -1, 8)); // 41946f: dec byte ptr [ebp + 0x5b]
        pc = 0x419472; continue;
      case 0x419472:
        R.edx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 419472: mov edx, dword ptr [ebp + 0x61]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 419475: mov al, byte ptr [edx + 0x44]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 419478: cmp al, 1
        if (R.cLE) { pc = 0x419492; continue; } // 41947a: jle 0x419492
        pc = 0x41947c; continue;
      case 0x41947c:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 41947c: movsx eax, al
        R.push((R.eax >>> 0)); // 41947f: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 419480: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 419485: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 419488: test eax, eax
        if (R.zf) { pc = 0x419492; continue; } // 41948a: je 0x419492
        pc = 0x41948c; continue;
      case 0x41948c:
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 41948c: mov eax, dword ptr [ebp + 0x61]
        R.m.w8(((R.eax + 0x44) | 0) >>> 0, R.incdec(R.m.u8(((R.eax + 0x44) | 0) >>> 0), -1, 8)); // 41948f: dec byte ptr [eax + 0x44]
        pc = 0x419492; continue;
      case 0x419492:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 419492: mov esi, dword ptr [esp + 0x14]
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 419496: mov ebx, dword ptr [esp + 0x10]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 41949a: test esi, esi
        if (R.zf) { pc = 0x4194bf; continue; } // 41949c: je 0x4194bf
        pc = 0x41949e; continue;
      case 0x41949e:
        R.ecx = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 41949e: mov ecx, dword ptr [ebx + 0xc]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4194a1: mov edx, dword ptr [esi]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 4194a3: add ecx, edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4194a5: mov al, byte ptr [ecx]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4194a7: test al, al
        if (R.zf) { pc = 0x4194bf; continue; } // 4194a9: je 0x4194bf
        pc = 0x4194ab; continue;
      case 0x4194ab:
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4194ab: mov dl, al
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0x2, 8)) & 0xff) << 0)) | 0; // 4194ad: or dl, 2
        if (R.zf) { pc = 0x4194b6; continue; } // 4194b0: je 0x4194b6
        pc = 0x4194b2; continue;
      case 0x4194b2:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ 0x2, 8)) & 0xff) << 0)) | 0; // 4194b2: xor al, 2
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4194b4: mov byte ptr [ecx], al
        pc = 0x4194b6; continue;
      case 0x4194b6:
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 4194b6: mov ecx, dword ptr [ebx + 4]
        R.push((R.esi >>> 0)); // 4194b9: push esi
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 4194ba: call 0x68d1f0
        pc = 0x4194bf; continue;
      case 0x4194bf:
        R.push((R.ebp >>> 0)); // 4194bf: push ebp
        R.ecx = ((R.ebx >>> 0)) | 0; // 4194c0: mov ecx, ebx
        R.call(0x41a360, { n: 1, thisEcx: true, calleeClean: true }); // 4194c2: call 0x41a360
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 4194c7: test edi, edi
        if (R.zf) { pc = 0x419519; continue; } // 4194c9: je 0x419519
        pc = 0x4194cb; continue;
      case 0x4194cb:
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 4194cb: mov eax, dword ptr [ebp + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4194ce: test eax, eax
        if (R.zf) { pc = 0x419519; continue; } // 4194d0: je 0x419519
        pc = 0x4194d2; continue;
      case 0x4194d2:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 4194d2: mov ecx, dword ptr [0xb6b7c8]
        R.push(0x0); // 4194d8: push 0
        R.push(0x0); // 4194da: push 0
        R.push(0x8); // 4194dc: push 8
        R.push((R.edi >>> 0)); // 4194de: push edi
        R.push((R.ebp >>> 0)); // 4194df: push ebp
        R.call(0x72c1f0, { n: 5, thisEcx: true, calleeClean: true }); // 4194e0: call 0x72c1f0
        pc = 0x419519; continue; // 4194e5: jmp 0x419519
      case 0x4194e7:
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4194e7: mov ebx, dword ptr [esp + 0x14]
        pc = 0x4194eb; continue;
      case 0x4194eb:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 4194eb: test ebx, ebx
        if (R.zf) { pc = 0x419519; continue; } // 4194ed: je 0x419519
        pc = 0x4194ef; continue;
      case 0x4194ef:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4194ef: mov eax, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4194f3: mov edx, dword ptr [ebx]
        R.ecx = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 4194f5: mov ecx, dword ptr [eax + 0xc]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4194f8: mov al, byte ptr [ecx + edx]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 4194fb: add ecx, edx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4194fd: test al, al
        if (R.zf) { pc = 0x419519; continue; } // 4194ff: je 0x419519
        pc = 0x419501; continue;
      case 0x419501:
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 419501: mov dl, al
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0x2, 8)) & 0xff) << 0)) | 0; // 419503: or dl, 2
        if (R.zf) { pc = 0x41950c; continue; } // 419506: je 0x41950c
        pc = 0x419508; continue;
      case 0x419508:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ 0x2, 8)) & 0xff) << 0)) | 0; // 419508: xor al, 2
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 41950a: mov byte ptr [ecx], al
        pc = 0x41950c; continue;
      case 0x41950c:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 41950c: mov eax, dword ptr [esp + 0x10]
        R.push((R.ebx >>> 0)); // 419510: push ebx
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 419511: mov ecx, dword ptr [eax + 4]
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 419514: call 0x68d1f0
        pc = 0x419519; continue;
      case 0x419519:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 419519: mov ecx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 41951d: mov eax, dword ptr [ecx + 8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 419520: test eax, eax
        if (R.zf) { pc = 0x41968c; continue; } // 419522: je 0x41968c
        pc = 0x419528; continue;
      case 0x419528:
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 419528: mov edx, dword ptr [eax + 2]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 41952b: xor ebp, ebp
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 41952d: mov dword ptr [eax + 0xa], edx
        R.ecx = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 419530: mov ecx, dword ptr [ecx + 8]
        R.sub(R.m.u16(((R.ecx) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 419533: cmp word ptr [ecx], bp
        if (R.cLE) { pc = 0x41968c; continue; } // 419536: jle 0x41968c
        pc = 0x41953c; continue;
      case 0x41953c:
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 41953c: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 419541: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 419543: test esi, esi
        if (R.zf) { pc = 0x41968c; continue; } // 419545: je 0x41968c
        pc = 0x41954b; continue;
      case 0x41954b:
        R.edi = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 41954b: mov edi, dword ptr [0xae2c90]
        R.eax = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 419551: mov eax, dword ptr [0xae2c94]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 419556: lea ecx, [esp + 0x1c]
        R.push(0x1); // 41955a: push 1
        R.push((R.ecx >>> 0)); // 41955c: push ecx
        R.ecx = (((R.esi + 0x8) | 0)) | 0; // 41955d: lea ecx, [esi + 8]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edi >>> 0)); // 419560: mov dword ptr [esp + 0x2c], edi
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 419564: mov dword ptr [esp + 0x30], eax
        R.call(0x54c770, { n: 2, thisEcx: true, calleeClean: true }); // 419568: call 0x54c770
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 41956d: mov cx, word ptr [eax + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x26) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 419571: mov dx, word ptr [esp + 0x26]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 419576: cmp dx, cx
        if (!R.cBE) { pc = 0x41958b; continue; } // 419579: ja 0x41958b
        pc = 0x41957b; continue;
      case 0x41957b:
        if (R.cf) { pc = 0x4195f0; continue; } // 41957b: jb 0x4195f0
        pc = 0x41957d; continue;
      case 0x41957d:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 41957d: xor edx, edx
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 41957f: cmp di, word ptr [eax]
        R.edx = ((R.edx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 419582: setg dl
        R.eax = ((R.edx >>> 0)) | 0; // 419585: mov eax, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 419587: test eax, eax
        if (R.zf) { pc = 0x4195f0; continue; } // 419589: je 0x4195f0
        pc = 0x41958b; continue;
      case 0x41958b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 41958b: mov al, byte ptr [esi + 0x10]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 41958e: test al, al
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 419590: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 419592: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 419595: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 419598: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 41959b: mov eax, dword ptr [0xae23bc]
        R.edi = (((R.eax + R.edx * 2) | 0)) | 0; // 4195a0: lea edi, [eax + edx*2]
        if (R.zf) { pc = 0x4195d4; continue; } // 4195a3: je 0x4195d4
        pc = 0x4195a5; continue;
      case 0x4195a5:
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 4195a5: mov eax, dword ptr [edi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4195a8: test eax, eax
        if (R.zf) { pc = 0x41967f; continue; } // 4195aa: je 0x41967f
        pc = 0x4195b0; continue;
      case 0x4195b0:
        R.ecx = (((R.m.u8(((R.edi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 4195b0: movsx ecx, byte ptr [edi + 0x5b]
        R.push((R.ecx >>> 0)); // 4195b4: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 4195b5: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4195ba: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4195bd: test eax, eax
        if (!R.zf) { pc = 0x4195f0; continue; } // 4195bf: jne 0x4195f0
        pc = 0x4195c1; continue;
      case 0x4195c1:
        R.edx = (((R.m.u8(((R.edi + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 4195c1: movsx edx, byte ptr [edi + 0x5d]
        R.push((R.edx >>> 0)); // 4195c5: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 4195c6: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4195cb: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4195ce: test eax, eax
        if (R.zf) { pc = 0x41960b; continue; } // 4195d0: je 0x41960b
        pc = 0x4195d2; continue;
      case 0x4195d2:
        pc = 0x4195f0; continue; // 4195d2: jmp 0x4195f0
      case 0x4195d4:
        R.ecx = (((R.m.u8(((R.edi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 4195d4: movsx ecx, byte ptr [edi + 0x5b]
        R.push((R.ecx >>> 0)); // 4195d8: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 4195d9: call 0x90cfc0
        R.push(0x5); // 4195de: push 5
        R.ebx = ((R.eax >>> 0)) | 0; // 4195e0: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 4195e2: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4195e7: add esp, 8
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4195ea: inc al
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 4195ec: cmp bl, al
        if (R.cL) { pc = 0x419641; continue; } // 4195ee: jl 0x419641
        pc = 0x4195f0; continue;
      case 0x4195f0:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4195f0: mov edx, dword ptr [esp + 0x10]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 4195f4: inc ebp
        R.ecx = (R.m.u32(((R.edx + 0x8) | 0) >>> 0)) | 0; // 4195f5: mov ecx, dword ptr [edx + 8]
        R.eax = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 4195f8: movsx eax, word ptr [ecx]
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 4195fb: cmp ebp, eax
        if (R.cL) { pc = 0x41953c; continue; } // 4195fd: jl 0x41953c
        pc = 0x419603; continue;
      case 0x419603:
        R.edi = (R.pop()) | 0; // 419603: pop edi
        R.esi = (R.pop()) | 0; // 419604: pop esi
        R.ebp = (R.pop()) | 0; // 419605: pop ebp
        R.ebx = (R.pop()) | 0; // 419606: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 419607: add esp, 0x1c
        return R.ret(0); // 41960a: ret 
      case 0x41960b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 41960b: mov al, byte ptr [edi + 0x5b]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 41960e: cmp al, 1
        if (R.cLE) { pc = 0x419625; continue; } // 419610: jle 0x419625
        pc = 0x419612; continue;
      case 0x419612:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 419612: movsx edx, al
        R.push((R.edx >>> 0)); // 419615: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 419616: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 41961b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41961e: test eax, eax
        if (!R.zf) { pc = 0x419625; continue; } // 419620: jne 0x419625
        pc = 0x419622; continue;
      case 0x419622:
        R.m.w8(((R.edi + 0x5b) | 0) >>> 0, R.incdec(R.m.u8(((R.edi + 0x5b) | 0) >>> 0), -1, 8)); // 419622: dec byte ptr [edi + 0x5b]
        pc = 0x419625; continue;
      case 0x419625:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x5d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 419625: mov al, byte ptr [edi + 0x5d]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 419628: cmp al, 1
        if (R.cLE) { pc = 0x41967f; continue; } // 41962a: jle 0x41967f
        pc = 0x41962c; continue;
      case 0x41962c:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 41962c: movsx eax, al
        R.push((R.eax >>> 0)); // 41962f: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 419630: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 419635: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 419638: test eax, eax
        if (!R.zf) { pc = 0x41967f; continue; } // 41963a: jne 0x41967f
        pc = 0x41963c; continue;
      case 0x41963c:
        R.m.w8(((R.edi + 0x5d) | 0) >>> 0, R.incdec(R.m.u8(((R.edi + 0x5d) | 0) >>> 0), -1, 8)); // 41963c: dec byte ptr [edi + 0x5d]
        pc = 0x41967f; continue; // 41963f: jmp 0x41967f
      case 0x419641:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 419641: mov al, byte ptr [edi + 0x5b]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 419644: cmp al, 1
        if (R.cLE) { pc = 0x41965b; continue; } // 419646: jle 0x41965b
        pc = 0x419648; continue;
      case 0x419648:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 419648: movsx edx, al
        R.push((R.edx >>> 0)); // 41964b: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 41964c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 419651: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 419654: test eax, eax
        if (!R.zf) { pc = 0x41965b; continue; } // 419656: jne 0x41965b
        pc = 0x419658; continue;
      case 0x419658:
        R.m.w8(((R.edi + 0x5b) | 0) >>> 0, R.incdec(R.m.u8(((R.edi + 0x5b) | 0) >>> 0), -1, 8)); // 419658: dec byte ptr [edi + 0x5b]
        pc = 0x41965b; continue;
      case 0x41965b:
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 41965b: mov eax, dword ptr [edi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41965e: test eax, eax
        if (R.zf) { pc = 0x41967f; continue; } // 419660: je 0x41967f
        pc = 0x419662; continue;
      case 0x419662:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 419662: mov al, byte ptr [eax + 0x44]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 419665: cmp al, 1
        if (R.cLE) { pc = 0x41967f; continue; } // 419667: jle 0x41967f
        pc = 0x419669; continue;
      case 0x419669:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 419669: movsx eax, al
        R.push((R.eax >>> 0)); // 41966c: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 41966d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 419672: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 419675: test eax, eax
        if (!R.zf) { pc = 0x41967f; continue; } // 419677: jne 0x41967f
        pc = 0x419679; continue;
      case 0x419679:
        R.edi = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 419679: mov edi, dword ptr [edi + 0x61]
        R.m.w8(((R.edi + 0x44) | 0) >>> 0, R.incdec(R.m.u8(((R.edi + 0x44) | 0) >>> 0), -1, 8)); // 41967c: dec byte ptr [edi + 0x44]
        pc = 0x41967f; continue;
      case 0x41967f:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 41967f: mov ecx, dword ptr [esp + 0x10]
        R.push((R.esi >>> 0)); // 419683: push esi
        R.ecx = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 419684: mov ecx, dword ptr [ecx + 8]
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 419687: call 0x68d1f0
        pc = 0x41968c; continue;
      case 0x41968c:
        R.edi = (R.pop()) | 0; // 41968c: pop edi
        R.esi = (R.pop()) | 0; // 41968d: pop esi
        R.ebp = (R.pop()) | 0; // 41968e: pop ebp
        R.ebx = (R.pop()) | 0; // 41968f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 419690: add esp, 0x1c
        return R.ret(0); // 419693: ret 
      default: throw new Error(`f_4190d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
