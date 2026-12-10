// 0x5aa680 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 48dd70=2, 53b900=1, 549ef0=2tc, 54a110=0t, 54a2d0=2tc, 54a3f0=0t, 5a9cf0=3tc, 5aa2d0=1tc, 5aa680=2tc, 5aac70=3tc, 5ab230=1tc, 5ab3c0=1c, 5ab510=1tc, 5abc30=1tc, 5ad780=3tc, 5ae380=2tc, 5ae9d0=1tc, 5af180=1, 5af2f0=2c, 5c6570=2tc, 5c6710=1tc, 5e8290=9, 68d040=0t, 68d0d0=2tc, 68d1b0=0t, 76bab0=1tc, 76d940=1c, 7e6720=1c, 7e6f20=1c, 90d130=0, 944c94=1, 944c9f=0, 944cf1=1, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5aa680(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5aa680;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5aa680:
        R.push(0xffffffff); // 5aa680: push -1
        R.push(0x959624); // 5aa682: push 0x959624
        R.eax = (0) | 0; // 5aa687: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5aa68d: push eax
        /* fs */ // 5aa68e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x26c, 32)) | 0; // 5aa695: sub esp, 0x26c
        R.eax = (R.m.u32(((R.esp + 0x280) | 0) >>> 0)) | 0; // 5aa69b: mov eax, dword ptr [esp + 0x280]
        R.push((R.ebx >>> 0)); // 5aa6a2: push ebx
        R.push((R.ebp >>> 0)); // 5aa6a3: push ebp
        R.push((R.esi >>> 0)); // 5aa6a4: push esi
        R.push((R.edi >>> 0)); // 5aa6a5: push edi
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5aa6a6: xor ebx, ebx
        R.edi = ((R.ecx >>> 0)) | 0; // 5aa6a8: mov edi, ecx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5aa6aa: cmp eax, ebx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edi >>> 0)); // 5aa6ac: mov dword ptr [esp + 0x28], edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 5aa6b0: mov dword ptr [esp + 0x14], ebx
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5aa6b4: mov byte ptr [esp + 0x13], bl
        if (R.zf) { pc = 0x5aa6c1; continue; } // 5aa6b8: je 0x5aa6c1
        pc = 0x5aa6ba; continue;
      case 0x5aa6ba:
        R.m.w16(((0xae2a40) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 5aa6ba: mov word ptr [0xae2a40], bx
        pc = 0x5aa6c1; continue;
      case 0x5aa6c1:
        R.ebp = (R.m.u32(((R.esp + 0x28c) | 0) >>> 0)) | 0; // 5aa6c1: mov ebp, dword ptr [esp + 0x28c]
        R.push((R.ebp >>> 0)); // 5aa6c8: push ebp
        R.call(0x5af180, { n: 1, thisEcx: false, calleeClean: false }); // 5aa6c9: call 0x5af180
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5aa6ce: mov cx, word ptr [ebp + 0x28]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5aa6d2: mov dx, word ptr [ebp + 0x2a]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5aa6d6: add esp, 4
        R.m.w16(((R.ebp + 0x2e) | 0) >>> 0, 0xffff); // 5aa6d9: mov word ptr [ebp + 0x2e], 0xffff
        R.esi = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 5aa6df: mov esi, dword ptr [0xae2c90]
        R.eax = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 5aa6e5: mov eax, dword ptr [0xae2c94]
        R.push((R.ecx >>> 0)); // 5aa6ea: push ecx
        R.push((R.edx >>> 0)); // 5aa6eb: push edx
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 5aa6ec: lea ecx, [esp + 0x20]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.esi >>> 0)); // 5aa6f0: mov dword ptr [esp + 0x28], esi
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 5aa6f4: mov dword ptr [esp + 0x2c], eax
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 5aa6f8: call 0x549ef0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5aa6fd: mov cx, word ptr [eax + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x22) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5aa701: mov dx, word ptr [esp + 0x22]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 5aa706: cmp dx, cx
        if (R.cf) { pc = 0x5aa72e; continue; } // 5aa709: jb 0x5aa72e
        pc = 0x5aa70b; continue;
      case 0x5aa70b:
        if (!R.cBE) { pc = 0x5aa71b; continue; } // 5aa70b: ja 0x5aa71b
        pc = 0x5aa70d; continue;
      case 0x5aa70d:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5aa70d: xor ecx, ecx
        R.sub(((R.esi >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 5aa70f: cmp si, word ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 5aa712: setl cl
        R.eax = ((R.ecx >>> 0)) | 0; // 5aa715: mov eax, ecx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5aa717: cmp eax, ebx
        if (!R.zf) { pc = 0x5aa72e; continue; } // 5aa719: jne 0x5aa72e
        pc = 0x5aa71b; continue;
      case 0x5aa71b:
        R.sub(R.m.u8(((R.ebp + 0x43) | 0) >>> 0), 0xff, 8); // 5aa71b: cmp byte ptr [ebp + 0x43], 0xff
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 5aa71f: sete al
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5aa722: test al, al
        if (R.zf) { pc = 0x5aa72e; continue; } // 5aa724: je 0x5aa72e
        pc = 0x5aa726; continue;
      case 0x5aa726:
        R.push((R.ebp >>> 0)); // 5aa726: push ebp
        R.ecx = ((R.edi >>> 0)) | 0; // 5aa727: mov ecx, edi
        R.call(0x5ab510, { n: 1, thisEcx: true, calleeClean: true }); // 5aa729: call 0x5ab510
        pc = 0x5aa72e; continue;
      case 0x5aa72e:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x4d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5aa72e: mov ax, word ptr [ebp + 0x4d]
        R.logic(((R.eax >>> 8) & 0xff) & 0x8, 8); // 5aa732: test ah, 8
        if (!R.zf) { pc = 0x5aa882; continue; } // 5aa735: jne 0x5aa882
        pc = 0x5aa73b; continue;
      case 0x5aa73b:
        R.ecx = (R.m.u32(((R.ebp + 0x1c) | 0) >>> 0)) | 0; // 5aa73b: mov ecx, dword ptr [ebp + 0x1c]
        R.edx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 5aa73e: mov edx, dword ptr [ebp + 0x14]
        R.sub((R.edx >>> 0), R.m.u32(((R.ecx + 0x57) | 0) >>> 0), 32); // 5aa741: cmp edx, dword ptr [ecx + 0x57]
        if (R.zf) { pc = 0x5aa74f; continue; } // 5aa744: je 0x5aa74f
        pc = 0x5aa746; continue;
      case 0x5aa746:
        R.sub((R.edx >>> 0), R.m.u32(((R.ecx + 0x60) | 0) >>> 0), 32); // 5aa746: cmp edx, dword ptr [ecx + 0x60]
        if (!R.zf) { pc = 0x5aa882; continue; } // 5aa749: jne 0x5aa882
        pc = 0x5aa74f; continue;
      case 0x5aa74f:
        R.sub(R.m.u16(((R.ebp + 0x32) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 5aa74f: cmp word ptr [ebp + 0x32], bx
        if (!R.zf) { pc = 0x5aa882; continue; } // 5aa753: jne 0x5aa882
        pc = 0x5aa759; continue;
      case 0x5aa759:
        R.sub(R.m.u16(((R.ebp + 0x30) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 5aa759: cmp word ptr [ebp + 0x30], bx
        if (!R.zf) { pc = 0x5aa882; continue; } // 5aa75d: jne 0x5aa882
        pc = 0x5aa763; continue;
      case 0x5aa763:
        R.sub(R.m.u8(((R.ebp + 0x3b) | 0) >>> 0), 0xff, 8); // 5aa763: cmp byte ptr [ebp + 0x3b], 0xff
        if (!R.zf) { pc = 0x5aa882; continue; } // 5aa767: jne 0x5aa882
        pc = 0x5aa76d; continue;
      case 0x5aa76d:
        R.eax = ((R.eax & 0xffff00ff) | (((R.logic(((R.eax >>> 8) & 0xff) | 0x8, 8)) & 0xff) << 8)) | 0; // 5aa76d: or ah, 8
        R.m.w16(((R.ebp + 0x4d) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5aa770: mov word ptr [ebp + 0x4d], ax
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x72) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5aa774: mov bl, byte ptr [ecx + 0x72]
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 5aa777: cmp bl, 0xff
        if (R.zf) { pc = 0x5aa882; continue; } // 5aa77a: je 0x5aa882
        pc = 0x5aa780; continue;
      case 0x5aa780:
        R.sub(((R.ebx >>> 0) & 0xff), 0x5, 8); // 5aa780: cmp bl, 5
        if (R.zf) { pc = 0x5aa793; continue; } // 5aa783: je 0x5aa793
        pc = 0x5aa785; continue;
      case 0x5aa785:
        R.sub(((R.ebx >>> 0) & 0xff), 0x6, 8); // 5aa785: cmp bl, 6
        if (R.zf) { pc = 0x5aa793; continue; } // 5aa788: je 0x5aa793
        pc = 0x5aa78a; continue;
      case 0x5aa78a:
        R.sub(((R.ebx >>> 0) & 0xff), 0x4, 8); // 5aa78a: cmp bl, 4
        if (!R.zf) { pc = 0x5aa882; continue; } // 5aa78d: jne 0x5aa882
        pc = 0x5aa793; continue;
      case 0x5aa793:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5aa793: mov dx, word ptr [ebp + 0x28]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5aa797: mov ax, word ptr [ebp + 0x2a]
        R.push((R.edx >>> 0)); // 5aa79b: push edx
        R.push((R.eax >>> 0)); // 5aa79c: push eax
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 5aa79d: lea ecx, [esp + 0x20]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 5aa7a1: call 0x549ef0
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5aa7a6: lea ecx, [esp + 0x18]
        R.m.w32(((R.esp + 0x284) | 0) >>> 0, 0x0); // 5aa7aa: mov dword ptr [esp + 0x284], 0
        R.call(0x54a3f0, { n: 0, thisEcx: true, calleeClean: false }); // 5aa7b5: call 0x54a3f0
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 5aa7ba: cmp bl, al
        if (R.zf) { pc = 0x5aa877; continue; } // 5aa7bc: je 0x5aa877
        pc = 0x5aa7c2; continue;
      case 0x5aa7c2:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 5aa7c2: cmp al, 5
        if (R.zf) { pc = 0x5aa7ce; continue; } // 5aa7c4: je 0x5aa7ce
        pc = 0x5aa7c6; continue;
      case 0x5aa7c6:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 5aa7c6: cmp al, 6
        if (!R.zf) { pc = 0x5aa877; continue; } // 5aa7c8: jne 0x5aa877
        pc = 0x5aa7ce; continue;
      case 0x5aa7ce:
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 5aa7ce: lea ecx, [esp + 0x20]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 5aa7d2: call 0x54a110
        R.edx = ((R.edx & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5aa7d7: movsx dx, bl
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 5aa7db: lea ecx, [esp + 0x20]
        R.m.w8(((R.esp + 0x284) | 0) >>> 0, 0x1); // 5aa7df: mov byte ptr [esp + 0x284], 1
        R.push((R.ecx >>> 0)); // 5aa7e7: push ecx
        R.push((R.edx >>> 0)); // 5aa7e8: push edx
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 5aa7e9: lea ecx, [esp + 0x20]
        R.call(0x54a2d0, { n: 2, thisEcx: true, calleeClean: true }); // 5aa7ed: call 0x54a2d0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x22) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5aa7f2: mov cx, word ptr [esp + 0x22]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x20) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5aa7f7: mov ax, word ptr [esp + 0x20]
        R.m.w16(((R.ebp + 0x28) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5aa7fc: mov word ptr [ebp + 0x28], cx
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 5aa800: lea ecx, [esp + 0x20]
        R.m.w16(((R.ebp + 0x2a) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5aa804: mov word ptr [ebp + 0x2a], ax
        R.call(0x54a3f0, { n: 0, thisEcx: true, calleeClean: false }); // 5aa808: call 0x54a3f0
        R.edx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 5aa80d: mov edx, dword ptr [ebp + 0x14]
        R.push((R.eax >>> 0)); // 5aa810: push eax
        R.push((R.edx >>> 0)); // 5aa811: push edx
        R.ecx = ((R.edi >>> 0)) | 0; // 5aa812: mov ecx, edi
        R.call(0x5af2f0, { n: 2, thisEcx: false, calleeClean: true }); // 5aa814: call 0x5af2f0
        R.m.w8(((R.ebp + 0x3f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5aa819: mov byte ptr [ebp + 0x3f], al
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 5aa81c: lea eax, [esp + 0x14]
        R.push(0x0); // 5aa820: push 0
        R.push((R.eax >>> 0)); // 5aa822: push eax
        R.push((R.ebp >>> 0)); // 5aa823: push ebp
        R.ecx = ((R.edi >>> 0)) | 0; // 5aa824: mov ecx, edi
        R.call(0x5ad780, { n: 3, thisEcx: true, calleeClean: true }); // 5aa826: call 0x5ad780
        R.esi = ((R.eax >>> 0)) | 0; // 5aa82b: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5aa82d: test esi, esi
        if (!R.zf) { pc = 0x5aa839; continue; } // 5aa82f: jne 0x5aa839
        pc = 0x5aa831; continue;
      case 0x5aa831:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5aa831: mov eax, dword ptr [esp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5aa835: test eax, eax
        if (R.zf) { pc = 0x5aa877; continue; } // 5aa837: je 0x5aa877
        pc = 0x5aa839; continue;
      case 0x5aa839:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5aa839: mov cx, word ptr [esp + 0x18]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5aa83e: mov dx, word ptr [esp + 0x1a]
        R.m.w16(((R.ebp + 0x2a) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5aa843: mov word ptr [ebp + 0x2a], cx
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5aa847: lea ecx, [esp + 0x18]
        R.m.w16(((R.ebp + 0x28) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5aa84b: mov word ptr [ebp + 0x28], dx
        R.call(0x54a3f0, { n: 0, thisEcx: true, calleeClean: false }); // 5aa84f: call 0x54a3f0
        R.push((R.eax >>> 0)); // 5aa854: push eax
        R.eax = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 5aa855: mov eax, dword ptr [ebp + 0x14]
        R.push((R.eax >>> 0)); // 5aa858: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 5aa859: mov ecx, edi
        R.call(0x5af2f0, { n: 2, thisEcx: false, calleeClean: true }); // 5aa85b: call 0x5af2f0
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5aa860: test esi, esi
        R.m.w8(((R.ebp + 0x3f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5aa862: mov byte ptr [ebp + 0x3f], al
        if (R.zf) { pc = 0x5aa877; continue; } // 5aa865: je 0x5aa877
        pc = 0x5aa867; continue;
      case 0x5aa867:
        R.ecx = ((R.esi >>> 0)) | 0; // 5aa867: mov ecx, esi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5aa869: call 0x68d040
        R.push((R.esi >>> 0)); // 5aa86e: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5aa86f: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5aa874: add esp, 4
        pc = 0x5aa877; continue;
      case 0x5aa877:
        R.m.w32(((R.esp + 0x284) | 0) >>> 0, 0xffffffff); // 5aa877: mov dword ptr [esp + 0x284], 0xffffffff
        pc = 0x5aa882; continue;
      case 0x5aa882:
        R.sub(R.m.u16(((0xae2a40) | 0) >>> 0), 0xa, 16); // 5aa882: cmp word ptr [0xae2a40], 0xa
        if (!R.cL) { pc = 0x5aaa74; continue; } // 5aa88a: jge 0x5aaa74
        pc = 0x5aa890; continue;
      case 0x5aa890:
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 5aa890: lea ecx, [esp + 0x14]
        R.push(0x0); // 5aa894: push 0
        R.push((R.ecx >>> 0)); // 5aa896: push ecx
        R.push((R.ebp >>> 0)); // 5aa897: push ebp
        R.ecx = ((R.edi >>> 0)) | 0; // 5aa898: mov ecx, edi
        R.call(0x5ad780, { n: 3, thisEcx: true, calleeClean: true }); // 5aa89a: call 0x5ad780
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5aa89f: mov edx, dword ptr [esp + 0x14]
        R.esi = ((R.eax >>> 0)) | 0; // 5aa8a3: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5aa8a5: test esi, esi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 5aa8a7: mov dword ptr [esp + 0x18], esi
        if (!R.zf) { pc = 0x5aa8b5; continue; } // 5aa8ab: jne 0x5aa8b5
        pc = 0x5aa8ad; continue;
      case 0x5aa8ad:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5aa8ad: test edx, edx
        if (R.zf) { pc = 0x5aaa74; continue; } // 5aa8af: je 0x5aaa74
        pc = 0x5aa8b5; continue;
      case 0x5aa8b5:
        R.m.w16(((0xae2a40) | 0) >>> 0, R.incdec(R.m.u16(((0xae2a40) | 0) >>> 0), 1, 16)); // 5aa8b5: inc word ptr [0xae2a40]
        R.sub((R.edx >>> 0), 0x14, 32); // 5aa8bc: cmp edx, 0x14
        if (!R.zf) { pc = 0x5aa8e7; continue; } // 5aa8bf: jne 0x5aa8e7
        pc = 0x5aa8c1; continue;
      case 0x5aa8c1:
        R.push((R.esi >>> 0)); // 5aa8c1: push esi
        R.push((R.ebp >>> 0)); // 5aa8c2: push ebp
        R.ecx = ((R.edi >>> 0)) | 0; // 5aa8c3: mov ecx, edi
        R.call(0x5ae380, { n: 2, thisEcx: true, calleeClean: true }); // 5aa8c5: call 0x5ae380
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5aa8ca: test esi, esi
        if (R.zf) { pc = 0x5aab9b; continue; } // 5aa8cc: je 0x5aab9b
        pc = 0x5aa8d2; continue;
      case 0x5aa8d2:
        R.ecx = ((R.esi >>> 0)) | 0; // 5aa8d2: mov ecx, esi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5aa8d4: call 0x68d040
        R.push((R.esi >>> 0)); // 5aa8d9: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5aa8da: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5aa8df: add esp, 4
        pc = 0x5aab9b; continue; // 5aa8e2: jmp 0x5aab9b
      case 0x5aa8e7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5aa8e7: mov al, byte ptr [ebp + 0x3a]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5aa8ea: cmp al, 1
        if (R.zf) { pc = 0x5aa8f2; continue; } // 5aa8ec: je 0x5aa8f2
        pc = 0x5aa8ee; continue;
      case 0x5aa8ee:
        R.sub(((R.eax >>> 0) & 0xff), 0x9, 8); // 5aa8ee: cmp al, 9
        if (!R.zf) { pc = 0x5aa935; continue; } // 5aa8f0: jne 0x5aa935
        pc = 0x5aa8f2; continue;
      case 0x5aa8f2:
        R.eax = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 5aa8f2: mov eax, dword ptr [ebp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5aa8f5: test eax, eax
        if (R.zf) { pc = 0x5aa935; continue; } // 5aa8f7: je 0x5aa935
        pc = 0x5aa8f9; continue;
      case 0x5aa8f9:
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 5aa8f9: mov ecx, dword ptr [0xadadfc]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5aa8ff: test ecx, ecx
        if (R.zf) { pc = 0x5aa935; continue; } // 5aa901: je 0x5aa935
        pc = 0x5aa903; continue;
      case 0x5aa903:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5aa903: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 5aa905: mov ecx, dword ptr [ecx + eax*4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5aa908: test ecx, ecx
        if (R.zf) { pc = 0x5aa935; continue; } // 5aa90a: je 0x5aa935
        pc = 0x5aa90c; continue;
      case 0x5aa90c:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5aa90c: mov edx, dword ptr [ecx]
        R.push((R.ebp >>> 0)); // 5aa90e: push ebp
        R.callInd(R.m.u32(((R.edx + 0x64) | 0) >>> 0)); // 5aa90f: call dword ptr [edx + 0x64]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5aa912: test eax, eax
        if (!R.zf) { pc = 0x5aa931; continue; } // 5aa914: jne 0x5aa931
        pc = 0x5aa916; continue;
      case 0x5aa916:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5aa916: test esi, esi
        if (R.zf) { pc = 0x5aa92a; continue; } // 5aa918: je 0x5aa92a
        pc = 0x5aa91a; continue;
      case 0x5aa91a:
        R.ecx = ((R.esi >>> 0)) | 0; // 5aa91a: mov ecx, esi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5aa91c: call 0x68d040
        R.push((R.esi >>> 0)); // 5aa921: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5aa922: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5aa927: add esp, 4
        pc = 0x5aa92a; continue;
      case 0x5aa92a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5aa92a: xor eax, eax
        pc = 0x5aaba0; continue; // 5aa92c: jmp 0x5aaba0
      case 0x5aa931:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5aa931: mov edx, dword ptr [esp + 0x14]
        pc = 0x5aa935; continue;
      case 0x5aa935:
        R.eax = (((R.m.u8(((R.ebp + 0x3a) | 0) >>> 0)) << 24 >> 24)) | 0; // 5aa935: movsx eax, byte ptr [ebp + 0x3a]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5aa939: cmp edx, eax
        if (R.cL) { pc = 0x5aa988; continue; } // 5aa93b: jl 0x5aa988
        pc = 0x5aa93d; continue;
      case 0x5aa93d:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5aa93d: test esi, esi
        if (R.zf) { pc = 0x5aa951; continue; } // 5aa93f: je 0x5aa951
        pc = 0x5aa941; continue;
      case 0x5aa941:
        R.ecx = ((R.esi >>> 0)) | 0; // 5aa941: mov ecx, esi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5aa943: call 0x68d040
        R.push((R.esi >>> 0)); // 5aa948: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5aa949: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5aa94e: add esp, 4
        pc = 0x5aa951; continue;
      case 0x5aa951:
        R.ecx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 5aa951: mov ecx, dword ptr [ebp + 0x14]
        R.push((R.ecx >>> 0)); // 5aa954: push ecx
        R.ecx = (R.m.u32(((0xb74434) | 0) >>> 0)) | 0; // 5aa955: mov ecx, dword ptr [0xb74434]
        R.call(0x7e6f20, { n: 1, thisEcx: false, calleeClean: true }); // 5aa95b: call 0x7e6f20
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5aa960: test eax, eax
        if (R.zf) { pc = 0x5aa96b; continue; } // 5aa962: je 0x5aa96b
        pc = 0x5aa964; continue;
      case 0x5aa964:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5aa964: xor eax, eax
        pc = 0x5aaba0; continue; // 5aa966: jmp 0x5aaba0
      case 0x5aa96b:
        R.push((R.ebp >>> 0)); // 5aa96b: push ebp
        R.ecx = ((R.edi >>> 0)) | 0; // 5aa96c: mov ecx, edi
        R.call(0x5ab510, { n: 1, thisEcx: true, calleeClean: true }); // 5aa96e: call 0x5ab510
        R.push(0x0); // 5aa973: push 0
        R.push((R.ebp >>> 0)); // 5aa975: push ebp
        R.ecx = ((R.edi >>> 0)) | 0; // 5aa976: mov ecx, edi
        R.call(0x5aa680, { n: 2, thisEcx: true, calleeClean: true }); // 5aa978: call 0x5aa680
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 5aa97d: neg eax
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 5aa97f: sbb eax, eax
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 5aa981: neg eax
        pc = 0x5aaba0; continue; // 5aa983: jmp 0x5aaba0
      case 0x5aa988:
        R.push((R.ebp >>> 0)); // 5aa988: push ebp
        R.ecx = ((R.edi >>> 0)) | 0; // 5aa989: mov ecx, edi
        R.call(0x5ab230, { n: 1, thisEcx: true, calleeClean: true }); // 5aa98b: call 0x5ab230
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5aa990: test esi, esi
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1); // 5aa992: mov byte ptr [esp + 0x13], 1
        if (R.zf) { pc = 0x5aaa74; continue; } // 5aa997: je 0x5aaa74
        pc = 0x5aa99d; continue;
      case 0x5aa99d:
        R.edx = (R.m.u32(((R.esi + 0x2) | 0) >>> 0)) | 0; // 5aa99d: mov edx, dword ptr [esi + 2]
        R.ecx = ((R.esi >>> 0)) | 0; // 5aa9a0: mov ecx, esi
        R.m.w32(((R.esi + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 5aa9a2: mov dword ptr [esi + 0xa], edx
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5aa9a5: call 0x68d1b0
        R.ebx = ((R.eax >>> 0)) | 0; // 5aa9aa: mov ebx, eax
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 5aa9ac: test ebx, ebx
        if (R.zf) { pc = 0x5aaa64; continue; } // 5aa9ae: je 0x5aaa64
        pc = 0x5aa9b4; continue;
      case 0x5aa9b4:
        R.eax = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 5aa9b4: mov eax, dword ptr [ebx + 0x14]
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 5aa9b7: mov ecx, dword ptr [0xae2c74]
        R.push((R.eax >>> 0)); // 5aa9bd: push eax
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 5aa9be: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5aa9c3: test eax, eax
        if (R.zf) { pc = 0x5aa9d7; continue; } // 5aa9c5: je 0x5aa9d7
        pc = 0x5aa9c7; continue;
      case 0x5aa9c7:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 5aa9c7: mov ecx, dword ptr [0xae2c74]
        R.push(0x0); // 5aa9cd: push 0
        R.push((R.ebx >>> 0)); // 5aa9cf: push ebx
        R.call(0x5c6570, { n: 2, thisEcx: true, calleeClean: true }); // 5aa9d0: call 0x5c6570
        pc = 0x5aaa53; continue; // 5aa9d5: jmp 0x5aaa53
      case 0x5aa9d7:
        R.sub(R.m.u8(((R.ebx + 0x3a) | 0) >>> 0), 0x9, 8); // 5aa9d7: cmp byte ptr [ebx + 0x3a], 9
        if (!R.zf) { pc = 0x5aa9e7; continue; } // 5aa9db: jne 0x5aa9e7
        pc = 0x5aa9dd; continue;
      case 0x5aa9dd:
        R.push((R.ebx >>> 0)); // 5aa9dd: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 5aa9de: mov ecx, edi
        R.call(0x5abc30, { n: 1, thisEcx: true, calleeClean: true }); // 5aa9e0: call 0x5abc30
        pc = 0x5aaa53; continue; // 5aa9e5: jmp 0x5aaa53
      case 0x5aa9e7:
        R.ecx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 5aa9e7: mov ecx, dword ptr [ebp + 0x14]
        R.push((R.ecx >>> 0)); // 5aa9ea: push ecx
        R.ecx = (R.m.u32(((0xb74434) | 0) >>> 0)) | 0; // 5aa9eb: mov ecx, dword ptr [0xb74434]
        R.call(0x7e6f20, { n: 1, thisEcx: false, calleeClean: true }); // 5aa9f1: call 0x7e6f20
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5aa9f6: test eax, eax
        if (!R.zf) { pc = 0x5aa92a; continue; } // 5aa9f8: jne 0x5aa92a
        pc = 0x5aa9fe; continue;
      case 0x5aa9fe:
        R.ecx = (0x13) | 0; // 5aa9fe: mov ecx, 0x13
        R.esi = ((R.ebx >>> 0)) | 0; // 5aaa03: mov esi, ebx
        R.edi = (((R.esp + 0x2c) | 0)) | 0; // 5aaa05: lea edi, [esp + 0x2c]
        R.push((R.ebx >>> 0)); // 5aaa09: push ebx
        R.str('rep movsd'); // 5aaa0a: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.str('movsw'); // 5aaa0c: movsw word ptr es:[edi], word ptr [esi]
        R.str('movsb'); // 5aaa0e: movsb byte ptr es:[edi], byte ptr [esi]
        R.esi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5aaa0f: mov esi, dword ptr [esp + 0x2c]
        R.ecx = ((R.esi >>> 0)) | 0; // 5aaa13: mov ecx, esi
        R.call(0x5abc30, { n: 1, thisEcx: true, calleeClean: true }); // 5aaa15: call 0x5abc30
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5aaa1a: test eax, eax
        if (R.zf) { pc = 0x5aaa38; continue; } // 5aaa1c: je 0x5aaa38
        pc = 0x5aaa1e; continue;
      case 0x5aaa1e:
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 5aaa1e: lea edx, [esp + 0x2c]
        R.ecx = ((R.esi >>> 0)) | 0; // 5aaa22: mov ecx, esi
        R.push((R.edx >>> 0)); // 5aaa24: push edx
        R.call(0x5ab510, { n: 1, thisEcx: true, calleeClean: true }); // 5aaa25: call 0x5ab510
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 5aaa2a: lea eax, [esp + 0x2c]
        R.push(0x0); // 5aaa2e: push 0
        R.push((R.eax >>> 0)); // 5aaa30: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 5aaa31: mov ecx, esi
        R.call(0x5aa680, { n: 2, thisEcx: true, calleeClean: true }); // 5aaa33: call 0x5aa680
        pc = 0x5aaa38; continue;
      case 0x5aaa38:
        R.push(0x0); // 5aaa38: push 0
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 5aaa3a: lea ecx, [esp + 0x30]
        R.push((R.ebp >>> 0)); // 5aaa3e: push ebp
        R.push((R.ecx >>> 0)); // 5aaa3f: push ecx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 5aaa40: mov ecx, dword ptr [0xae2a58]
        R.call(0x5aac70, { n: 3, thisEcx: true, calleeClean: true }); // 5aaa46: call 0x5aac70
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5aaa4b: mov esi, dword ptr [esp + 0x18]
        R.edi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5aaa4f: mov edi, dword ptr [esp + 0x28]
        pc = 0x5aaa53; continue;
      case 0x5aaa53:
        R.ecx = ((R.esi >>> 0)) | 0; // 5aaa53: mov ecx, esi
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5aaa55: call 0x68d1b0
        R.ebx = ((R.eax >>> 0)) | 0; // 5aaa5a: mov ebx, eax
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 5aaa5c: test ebx, ebx
        if (!R.zf) { pc = 0x5aa9b4; continue; } // 5aaa5e: jne 0x5aa9b4
        pc = 0x5aaa64; continue;
      case 0x5aaa64:
        R.ecx = ((R.esi >>> 0)) | 0; // 5aaa64: mov ecx, esi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5aaa66: call 0x68d040
        R.push((R.esi >>> 0)); // 5aaa6b: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5aaa6c: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5aaa71: add esp, 4
        pc = 0x5aaa74; continue;
      case 0x5aaa74:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5aaa74: mov dx, word ptr [ebp + 0x28]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.edi + 0x1130) | 0) >>> 0), 16); // 5aaa78: cmp dx, word ptr [edi + 0x1130]
        if (!R.zf) { pc = 0x5aab2e; continue; } // 5aaa7f: jne 0x5aab2e
        pc = 0x5aaa85; continue;
      case 0x5aaa85:
        R.eax = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 5aaa85: mov eax, dword ptr [ebp + 0x14]
        R.push((R.ebp >>> 0)); // 5aaa88: push ebp
        R.push((R.eax >>> 0)); // 5aaa89: push eax
        R.call(0x48dd70, { n: 2, thisEcx: false, calleeClean: false }); // 5aaa8a: call 0x48dd70
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5aaa8f: add esp, 8
        R.ecx = ((R.edi >>> 0)) | 0; // 5aaa92: mov ecx, edi
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5aaa94: mov bl, al
        R.push((R.ebp >>> 0)); // 5aaa96: push ebp
        R.call(0x5ab3c0, { n: 1, thisEcx: false, calleeClean: true }); // 5aaa97: call 0x5ab3c0
        R.ecx = (R.m.u32(((R.ebp + 0x1c) | 0) >>> 0)) | 0; // 5aaa9c: mov ecx, dword ptr [ebp + 0x1c]
        R.push((R.ecx >>> 0)); // 5aaa9f: push ecx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 5aaaa0: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5aaaa5: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5aaaa8: test eax, eax
        if (R.zf) { pc = 0x5aab1a; continue; } // 5aaaaa: je 0x5aab1a
        pc = 0x5aaaac; continue;
      case 0x5aaaac:
        R.edx = (R.m.u32(((R.ebp + 0x20) | 0) >>> 0)) | 0; // 5aaaac: mov edx, dword ptr [ebp + 0x20]
        R.push((R.edx >>> 0)); // 5aaaaf: push edx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 5aaab0: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5aaab5: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5aaab8: test eax, eax
        if (R.zf) { pc = 0x5aab1a; continue; } // 5aaaba: je 0x5aab1a
        pc = 0x5aaabc; continue;
      case 0x5aaabc:
        R.sub(R.m.u8(((R.ebp + 0x43) | 0) >>> 0), 0xff, 8); // 5aaabc: cmp byte ptr [ebp + 0x43], 0xff
        if (!R.zf) { pc = 0x5aab1a; continue; } // 5aaac0: jne 0x5aab1a
        pc = 0x5aaac2; continue;
      case 0x5aaac2:
        R.ecx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 5aaac2: mov ecx, dword ptr [ebp + 0x14]
        R.edx = (R.m.u32(((0x9cf794) | 0) >>> 0)) | 0; // 5aaac5: mov edx, dword ptr [0x9cf794]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5aaacb: mov eax, dword ptr [ecx]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5aaacd: cmp eax, edx
        if (R.zf) { pc = 0x5aab0e; continue; } // 5aaacf: je 0x5aab0e
        pc = 0x5aaad1; continue;
      case 0x5aaad1:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf798) | 0) >>> 0), 32); // 5aaad1: cmp eax, dword ptr [0x9cf798]
        if (R.zf) { pc = 0x5aab0e; continue; } // 5aaad7: je 0x5aab0e
        pc = 0x5aaad9; continue;
      case 0x5aaad9:
        R.logic(R.m.u8(((R.ebp + 0x4e) | 0) >>> 0) & 0x3, 8); // 5aaad9: test byte ptr [ebp + 0x4e], 3
        if (!R.zf) { pc = 0x5aab0e; continue; } // 5aaadd: jne 0x5aab0e
        pc = 0x5aaadf; continue;
      case 0x5aaadf:
        R.push((R.ecx >>> 0)); // 5aaadf: push ecx
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 5aaae0: mov ecx, dword ptr [0xb74318]
        R.call(0x76d940, { n: 1, thisEcx: false, calleeClean: true }); // 5aaae6: call 0x76d940
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5aaaeb: test eax, eax
        if (R.zf) { pc = 0x5aab02; continue; } // 5aaaed: je 0x5aab02
        pc = 0x5aaaef; continue;
      case 0x5aaaef:
        R.eax = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 5aaaef: mov eax, dword ptr [ebp + 0x14]
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 5aaaf2: mov ecx, dword ptr [0xae2c74]
        R.push((R.eax >>> 0)); // 5aaaf8: push eax
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 5aaaf9: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5aaafe: test eax, eax
        if (R.zf) { pc = 0x5aab0e; continue; } // 5aab00: je 0x5aab0e
        pc = 0x5aab02; continue;
      case 0x5aab02:
        R.ecx = (R.m.u32(((0xb74434) | 0) >>> 0)) | 0; // 5aab02: mov ecx, dword ptr [0xb74434]
        R.push((R.ebp >>> 0)); // 5aab08: push ebp
        R.call(0x7e6720, { n: 1, thisEcx: false, calleeClean: true }); // 5aab09: call 0x7e6720
        pc = 0x5aab0e; continue;
      case 0x5aab0e:
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 5aab0e: mov ecx, dword ptr [0xb74318]
        R.push((R.ebp >>> 0)); // 5aab14: push ebp
        R.call(0x76bab0, { n: 1, thisEcx: true, calleeClean: true }); // 5aab15: call 0x76bab0
        pc = 0x5aab1a; continue;
      case 0x5aab1a:
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 5aab1a: cmp bl, 3
        if (R.zf) { pc = 0x5aab24; continue; } // 5aab1d: je 0x5aab24
        pc = 0x5aab1f; continue;
      case 0x5aab1f:
        R.sub(((R.ebx >>> 0) & 0xff), 0x5, 8); // 5aab1f: cmp bl, 5
        if (!R.zf) { pc = 0x5aab32; continue; } // 5aab22: jne 0x5aab32
        pc = 0x5aab24; continue;
      case 0x5aab24:
        R.push((R.ebp >>> 0)); // 5aab24: push ebp
        R.ecx = ((R.edi >>> 0)) | 0; // 5aab25: mov ecx, edi
        R.call(0x5ae9d0, { n: 1, thisEcx: true, calleeClean: true }); // 5aab27: call 0x5ae9d0
        pc = 0x5aab32; continue; // 5aab2c: jmp 0x5aab32
      case 0x5aab2e:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5aab2e: mov bl, byte ptr [esp + 0x13]
        pc = 0x5aab32; continue;
      case 0x5aab32:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5aab32: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5aab36: test al, al
        if (!R.zf) { pc = 0x5aab9b; continue; } // 5aab38: jne 0x5aab9b
        pc = 0x5aab3a; continue;
      case 0x5aab3a:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5aab3a: mov ax, word ptr [ebp + 0x28]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.edi + 0x1130) | 0) >>> 0), 16); // 5aab3e: cmp ax, word ptr [edi + 0x1130]
        if (!R.zf) { pc = 0x5aab70; continue; } // 5aab45: jne 0x5aab70
        pc = 0x5aab47; continue;
      case 0x5aab47:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5aab47: xor eax, eax
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5aab49: xor edx, edx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5aab4b: mov ax, word ptr [ebp + 0x2a]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x3f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5aab4f: mov dl, byte ptr [ebp + 0x3f]
        R.push(0x4f); // 5aab52: push 0x4f
        R.push((R.ebp >>> 0)); // 5aab54: push ebp
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 5aab55: lea ecx, [eax + eax*2]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5aab58: add ecx, edx
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5aab5a: movsx eax, bl
        R.ecx = (R.m.u32(((R.edi + R.ecx * 4) | 0) >>> 0)) | 0; // 5aab5d: mov ecx, dword ptr [edi + ecx*4]
        R.ecx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 5aab60: mov ecx, dword ptr [ecx + eax*4]
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5aab63: call 0x68d0d0
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 5aab68: neg eax
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 5aab6a: sbb eax, eax
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 5aab6c: neg eax
        pc = 0x5aaba0; continue; // 5aab6e: jmp 0x5aaba0
      case 0x5aab70:
        R.ecx = (R.m.u32(((R.edi + 0x112c) | 0) >>> 0)) | 0; // 5aab70: mov ecx, dword ptr [edi + 0x112c]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5aab76: test ecx, ecx
        if (R.zf) { pc = 0x5aabbb; continue; } // 5aab78: je 0x5aabbb
        pc = 0x5aab7a; continue;
      case 0x5aab7a:
        R.sub(R.m.u16(((R.ecx + 0x1130) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 5aab7a: cmp word ptr [ecx + 0x1130], ax
        if (R.zf) { pc = 0x5aab8d; continue; } // 5aab81: je 0x5aab8d
        pc = 0x5aab83; continue;
      case 0x5aab83:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5aab83: test ecx, ecx
        if (R.zf) { pc = 0x5aabbb; continue; } // 5aab85: je 0x5aabbb
        pc = 0x5aab87; continue;
      case 0x5aab87:
        R.push((R.eax >>> 0)); // 5aab87: push eax
        R.call(0x5aa2d0, { n: 1, thisEcx: true, calleeClean: true }); // 5aab88: call 0x5aa2d0
        pc = 0x5aab8d; continue;
      case 0x5aab8d:
        R.ecx = (R.m.u32(((R.edi + 0x112c) | 0) >>> 0)) | 0; // 5aab8d: mov ecx, dword ptr [edi + 0x112c]
        R.push(0x0); // 5aab93: push 0
        R.push((R.ebp >>> 0)); // 5aab95: push ebp
        R.call(0x5aa680, { n: 2, thisEcx: true, calleeClean: true }); // 5aab96: call 0x5aa680
        pc = 0x5aab9b; continue;
      case 0x5aab9b:
        R.eax = (0x1) | 0; // 5aab9b: mov eax, 1
        pc = 0x5aaba0; continue;
      case 0x5aaba0:
        R.ecx = (R.m.u32(((R.esp + 0x27c) | 0) >>> 0)) | 0; // 5aaba0: mov ecx, dword ptr [esp + 0x27c]
        R.edi = (R.pop()) | 0; // 5aaba7: pop edi
        R.esi = (R.pop()) | 0; // 5aaba8: pop esi
        R.ebp = (R.pop()) | 0; // 5aaba9: pop ebp
        R.ebx = (R.pop()) | 0; // 5aabaa: pop ebx
        /* fs */ // 5aabab: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x278, 32)) | 0; // 5aabb2: add esp, 0x278
        return R.ret(2); // 5aabb8: ret 8
      case 0x5aabbb:
        R.push(0x1184); // 5aabbb: push 0x1184
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5aabc0: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5aabc5: add esp, 4
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 5aabc8: mov dword ptr [esp + 0x18], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5aabcc: test eax, eax
        R.m.w32(((R.esp + 0x284) | 0) >>> 0, 0x2); // 5aabce: mov dword ptr [esp + 0x284], 2
        if (R.zf) { pc = 0x5aabec; continue; } // 5aabd9: je 0x5aabec
        pc = 0x5aabdb; continue;
      case 0x5aabdb:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5aabdb: mov dx, word ptr [ebp + 0x28]
        R.push(0x0); // 5aabdf: push 0
        R.push((R.edi >>> 0)); // 5aabe1: push edi
        R.push((R.edx >>> 0)); // 5aabe2: push edx
        R.ecx = ((R.eax >>> 0)) | 0; // 5aabe3: mov ecx, eax
        R.call(0x5a9cf0, { n: 3, thisEcx: true, calleeClean: true }); // 5aabe5: call 0x5a9cf0
        pc = 0x5aabee; continue; // 5aabea: jmp 0x5aabee
      case 0x5aabec:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5aabec: xor eax, eax
        pc = 0x5aabee; continue;
      case 0x5aabee:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5aabee: test eax, eax
        R.m.w32(((R.esp + 0x284) | 0) >>> 0, 0xffffffff); // 5aabf0: mov dword ptr [esp + 0x284], 0xffffffff
        R.m.w32(((R.edi + 0x112c) | 0) >>> 0, (R.eax >>> 0)); // 5aabfb: mov dword ptr [edi + 0x112c], eax
        if (!R.zf) { pc = 0x5aab8d; continue; } // 5aac01: jne 0x5aab8d
        pc = 0x5aac03; continue;
      case 0x5aac03:
        R.eax = (((R.esp + 0x7c) | 0)) | 0; // 5aac03: lea eax, [esp + 0x7c]
        R.ecx = (((R.esp + 0x17c) | 0)) | 0; // 5aac07: lea ecx, [esp + 0x17c]
        R.push((R.eax >>> 0)); // 5aac0e: push eax
        R.push((R.ecx >>> 0)); // 5aac0f: push ecx
        R.push(0x0); // 5aac10: push 0
        R.push(0x0); // 5aac12: push 0
        R.push(0x9cc208); // 5aac14: push 0x9cc208
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5aac19: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5aac1e: add esp, 0x14
        R.edx = (((R.esp + 0x7c) | 0)) | 0; // 5aac21: lea edx, [esp + 0x7c]
        R.eax = (((R.esp + 0x17c) | 0)) | 0; // 5aac25: lea eax, [esp + 0x17c]
        R.push(0x2e6); // 5aac2c: push 0x2e6
        R.push((R.edx >>> 0)); // 5aac31: push edx
        R.push((R.eax >>> 0)); // 5aac32: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5aac33: call 0x90d130
        R.push((R.eax >>> 0)); // 5aac38: push eax
        R.push(0x9870e8); // 5aac39: push 0x9870e8
        R.push(0xae24d0); // 5aac3e: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5aac43: call 0x944c9f
        R.push(0x0); // 5aac48: push 0
        R.push(0xae24d0); // 5aac4a: push 0xae24d0
        R.push(0x9870e0); // 5aac4f: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5aac54: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5aac59: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5aac5c: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5aac66: xor eax, eax
        pc = 0x5aaba0; continue; // 5aac68: jmp 0x5aaba0
      default: throw new Error(`f_5aa680: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
