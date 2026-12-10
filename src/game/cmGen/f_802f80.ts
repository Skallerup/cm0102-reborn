// 0x802f80 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5601e0=1tc, 564080=3c, 5e8290=9, 77ac30=3tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_802f80(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x802f80;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x802f80:
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 802f80: sub esp, 0x204
        R.push((R.ebx >>> 0)); // 802f86: push ebx
        R.push((R.ebp >>> 0)); // 802f87: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 802f88: mov ebp, ecx
        R.push((R.esi >>> 0)); // 802f8a: push esi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 802f8b: xor esi, esi
        R.push((R.edi >>> 0)); // 802f8d: push edi
        R.ebx = (((R.ebp + 0x37fe) | 0)) | 0; // 802f8e: lea ebx, [ebp + 0x37fe]
        R.m.w32(((R.ebp + 0x3802) | 0) >>> 0, (R.esi >>> 0)); // 802f94: mov dword ptr [ebp + 0x3802], esi
        R.eax = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 802f9a: mov eax, dword ptr [ebx + 4]
        R.edx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 802f9d: mov edx, dword ptr [ebx + 8]
        R.ecx = (((R.eax + 0x1) | 0)) | 0; // 802fa0: lea ecx, [eax + 1]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 802fa3: cmp ecx, edx
        if (R.cBE) { pc = 0x803005; continue; } // 802fa5: jbe 0x803005
        pc = 0x802fa7; continue;
      case 0x802fa7:
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 802fa7: lea edx, [esp + 0x14]
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 802fab: lea eax, [esp + 0x114]
        R.push((R.edx >>> 0)); // 802fb2: push edx
        R.push((R.eax >>> 0)); // 802fb3: push eax
        R.push((R.esi >>> 0)); // 802fb4: push esi
        R.push((R.esi >>> 0)); // 802fb5: push esi
        R.push(0x9c3734); // 802fb6: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 802fbb: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 802fc0: add esp, 0x14
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 802fc3: lea ecx, [esp + 0x14]
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 802fc7: lea edx, [esp + 0x114]
        R.push(0x85); // 802fce: push 0x85
        R.push((R.ecx >>> 0)); // 802fd3: push ecx
        R.push((R.edx >>> 0)); // 802fd4: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 802fd5: call 0x90d130
        R.push((R.eax >>> 0)); // 802fda: push eax
        R.push(0x9870e8); // 802fdb: push 0x9870e8
        R.push(0xae24d0); // 802fe0: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 802fe5: call 0x944c9f
        R.push((R.esi >>> 0)); // 802fea: push esi
        R.push(0xae24d0); // 802feb: push 0xae24d0
        R.push(0x9870e0); // 802ff0: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 802ff5: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 802ffa: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 802ffd: mov dword ptr [0xb67a34], esi
        pc = 0x803012; continue; // 803003: jmp 0x803012
      case 0x803005:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 803005: mov ecx, dword ptr [ebx]
        R.m.w8(((R.ecx + R.eax) | 0) >>> 0, 0x7); // 803007: mov byte ptr [ecx + eax], 7
        R.eax = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 80300b: mov eax, dword ptr [ebx + 4]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 80300e: inc eax
        R.m.w32(((R.ebx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 80300f: mov dword ptr [ebx + 4], eax
        pc = 0x803012; continue;
      case 0x803012:
        R.eax = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 803012: mov eax, dword ptr [ebx + 4]
        R.ecx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 803015: mov ecx, dword ptr [ebx + 8]
        R.edi = (0x4) | 0; // 803018: mov edi, 4
        R.edx = (((R.eax + 0x4) | 0)) | 0; // 80301d: lea edx, [eax + 4]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 803020: cmp edx, ecx
        if (R.cBE) { pc = 0x803082; continue; } // 803022: jbe 0x803082
        pc = 0x803024; continue;
      case 0x803024:
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 803024: lea eax, [esp + 0x114]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 80302b: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 80302f: push eax
        R.push((R.ecx >>> 0)); // 803030: push ecx
        R.push((R.esi >>> 0)); // 803031: push esi
        R.push((R.esi >>> 0)); // 803032: push esi
        R.push(0x9c3734); // 803033: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 803038: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 80303d: add esp, 0x14
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 803040: lea edx, [esp + 0x114]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 803047: lea eax, [esp + 0x14]
        R.push(0x88); // 80304b: push 0x88
        R.push((R.edx >>> 0)); // 803050: push edx
        R.push((R.eax >>> 0)); // 803051: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 803052: call 0x90d130
        R.push((R.eax >>> 0)); // 803057: push eax
        R.push(0x9870e8); // 803058: push 0x9870e8
        R.push(0xae24d0); // 80305d: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 803062: call 0x944c9f
        R.push((R.esi >>> 0)); // 803067: push esi
        R.push(0xae24d0); // 803068: push 0xae24d0
        R.push(0x9870e0); // 80306d: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 803072: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 803077: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 80307a: mov dword ptr [0xb67a34], esi
        pc = 0x803096; continue; // 803080: jmp 0x803096
      case 0x803082:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 803082: mov ecx, dword ptr [ebx]
        R.edx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 803084: mov edx, dword ptr [esp + 0x21c]
        R.m.w32(((R.ecx + R.eax) | 0) >>> 0, (R.edx >>> 0)); // 80308b: mov dword ptr [ecx + eax], edx
        R.eax = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 80308e: mov eax, dword ptr [ebx + 4]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 803091: add eax, edi
        R.m.w32(((R.ebx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 803093: mov dword ptr [ebx + 4], eax
        pc = 0x803096; continue;
      case 0x803096:
        R.eax = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 803096: mov eax, dword ptr [ebx + 4]
        R.edx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 803099: mov edx, dword ptr [ebx + 8]
        R.ecx = (((R.eax + 0x4) | 0)) | 0; // 80309c: lea ecx, [eax + 4]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 80309f: cmp ecx, edx
        if (R.cBE) { pc = 0x803101; continue; } // 8030a1: jbe 0x803101
        pc = 0x8030a3; continue;
      case 0x8030a3:
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 8030a3: lea edx, [esp + 0x114]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 8030aa: lea eax, [esp + 0x14]
        R.push((R.edx >>> 0)); // 8030ae: push edx
        R.push((R.eax >>> 0)); // 8030af: push eax
        R.push((R.esi >>> 0)); // 8030b0: push esi
        R.push((R.esi >>> 0)); // 8030b1: push esi
        R.push(0x9c3734); // 8030b2: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8030b7: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8030bc: add esp, 0x14
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 8030bf: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 8030c6: lea edx, [esp + 0x14]
        R.push(0x88); // 8030ca: push 0x88
        R.push((R.ecx >>> 0)); // 8030cf: push ecx
        R.push((R.edx >>> 0)); // 8030d0: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8030d1: call 0x90d130
        R.push((R.eax >>> 0)); // 8030d6: push eax
        R.push(0x9870e8); // 8030d7: push 0x9870e8
        R.push(0xae24d0); // 8030dc: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8030e1: call 0x944c9f
        R.push((R.esi >>> 0)); // 8030e6: push esi
        R.push(0xae24d0); // 8030e7: push 0xae24d0
        R.push(0x9870e0); // 8030ec: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8030f1: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8030f6: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 8030f9: mov dword ptr [0xb67a34], esi
        pc = 0x803115; continue; // 8030ff: jmp 0x803115
      case 0x803101:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 803101: mov ecx, dword ptr [ebx]
        R.edx = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 803103: mov edx, dword ptr [esp + 0x220]
        R.m.w32(((R.ecx + R.eax) | 0) >>> 0, (R.edx >>> 0)); // 80310a: mov dword ptr [ecx + eax], edx
        R.eax = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 80310d: mov eax, dword ptr [ebx + 4]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 803110: add eax, edi
        R.m.w32(((R.ebx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 803112: mov dword ptr [ebx + 4], eax
        pc = 0x803115; continue;
      case 0x803115:
        R.esi = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 803115: mov esi, dword ptr [esp + 0x218]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 80311c: or ecx, 0xffffffff
        R.edi = ((R.esi >>> 0)) | 0; // 80311f: mov edi, esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 803121: xor eax, eax
        R.str('repne scasb'); // 803123: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 803125: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 803127: dec ecx
        R.edi = ((R.ecx >>> 0)) | 0; // 803128: mov edi, ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 80312a: mov ecx, ebx
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 80312c: inc edi
        R.push((R.edi >>> 0)); // 80312d: push edi
        R.call(0x5601e0, { n: 1, thisEcx: true, calleeClean: true }); // 80312e: call 0x5601e0
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 803133: mov edx, dword ptr [ebx]
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 803135: movsx eax, di
        R.edi = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 803138: mov edi, dword ptr [ebx + 4]
        R.ecx = ((R.eax >>> 0)) | 0; // 80313b: mov ecx, eax
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 80313d: add edi, edx
        R.edx = ((R.ecx >>> 0)) | 0; // 80313f: mov edx, ecx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 803141: shr ecx, 2
        R.str('rep movsd'); // 803144: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 803146: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 803148: and ecx, 3
        R.str('rep movsb'); // 80314b: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 80314d: mov edx, dword ptr [ebx + 4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 803150: add edx, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x224) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 803152: mov ax, word ptr [esp + 0x224]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 80315a: cmp ax, 0xffff
        R.m.w32(((R.ebx + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 80315e: mov dword ptr [ebx + 4], edx
        if (R.zf) { pc = 0x80323c; continue; } // 803161: je 0x80323c
        pc = 0x803167; continue;
      case 0x803167:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 803167: movsx eax, ax
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 80316a: lea ecx, [eax + eax*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 80316d: shl ecx, 8
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx + R.ebp + 0x7d4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 803170: mov cx, word ptr [ecx + ebp + 0x7d4]
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 803178: test cx, cx
        if (!R.zf) { pc = 0x80319f; continue; } // 80317b: jne 0x80319f
        pc = 0x80317d; continue;
      case 0x80317d:
        R.edx = (R.m.u32(((R.ebp + 0x3840) | 0) >>> 0)) | 0; // 80317d: mov edx, dword ptr [ebp + 0x3840]
        R.push((R.ebx >>> 0)); // 803183: push ebx
        R.push(0x0); // 803184: push 0
        R.push((R.edx >>> 0)); // 803186: push edx
        R.ecx = (((R.ebp + 0x3844) | 0)) | 0; // 803187: lea ecx, [ebp + 0x3844]
        R.call(0x564080, { n: 3, thisEcx: false, calleeClean: true }); // 80318d: call 0x564080
        R.edi = (R.pop()) | 0; // 803192: pop edi
        R.esi = (R.pop()) | 0; // 803193: pop esi
        R.ebp = (R.pop()) | 0; // 803194: pop ebp
        R.ebx = (R.pop()) | 0; // 803195: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 803196: add esp, 0x204
        return R.ret(4); // 80319c: ret 0x10
      case 0x80319f:
        R.sub(R.m.u16(((R.ebp + R.eax * 2 + 0x380a) | 0) >>> 0), 0x0, 16); // 80319f: cmp word ptr [ebp + eax*2 + 0x380a], 0
        if (R.cLE) { pc = 0x80330e; continue; } // 8031a8: jle 0x80330e
        pc = 0x8031ae; continue;
      case 0x8031ae:
        R.eax = (R.m.u32(((R.ebp + 0x3802) | 0) >>> 0)) | 0; // 8031ae: mov eax, dword ptr [ebp + 0x3802]
        R.ebx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8031b4: mov ebx, dword ptr [ebx]
        R.push((R.ecx >>> 0)); // 8031b6: push ecx
        R.ecx = (R.m.u32(((R.ebp + 0x3840) | 0) >>> 0)) | 0; // 8031b7: mov ecx, dword ptr [ebp + 0x3840]
        R.push((R.eax >>> 0)); // 8031bd: push eax
        R.push((R.ebx >>> 0)); // 8031be: push ebx
        R.call(0x77ac30, { n: 3, thisEcx: true, calleeClean: true }); // 8031bf: call 0x77ac30
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8031c4: test eax, eax
        if (!R.zf) { pc = 0x80330e; continue; } // 8031c6: jne 0x80330e
        pc = 0x8031cc; continue;
      case 0x8031cc:
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 8031cc: lea eax, [esp + 0x114]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8031d3: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 8031d7: push eax
        R.push((R.ecx >>> 0)); // 8031d8: push ecx
        R.push(0x0); // 8031d9: push 0
        R.push(0x0); // 8031db: push 0
        R.push(0xa7ddbc); // 8031dd: push 0xa7ddbc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8031e2: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8031e7: add esp, 0x14
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 8031ea: lea edx, [esp + 0x114]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 8031f1: lea eax, [esp + 0x14]
        R.push(0xc74); // 8031f5: push 0xc74
        R.push((R.edx >>> 0)); // 8031fa: push edx
        R.push((R.eax >>> 0)); // 8031fb: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8031fc: call 0x90d130
        R.push((R.eax >>> 0)); // 803201: push eax
        R.push(0x9870e8); // 803202: push 0x9870e8
        R.push(0xae24d0); // 803207: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 80320c: call 0x944c9f
        R.push(0x0); // 803211: push 0
        R.push(0xae24d0); // 803213: push 0xae24d0
        R.push(0x9870e0); // 803218: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 80321d: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 803222: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 803225: mov dword ptr [0xb67a34], 0
        R.edi = (R.pop()) | 0; // 80322f: pop edi
        R.esi = (R.pop()) | 0; // 803230: pop esi
        R.ebp = (R.pop()) | 0; // 803231: pop ebp
        R.ebx = (R.pop()) | 0; // 803232: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 803233: add esp, 0x204
        return R.ret(4); // 803239: ret 0x10
      case 0x80323c:
        R.esi = (((R.ebp + 0x7d4) | 0)) | 0; // 80323c: lea esi, [ebp + 0x7d4]
        R.edi = (((R.ebp + 0x380a) | 0)) | 0; // 803242: lea edi, [ebp + 0x380a]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x10); // 803248: mov dword ptr [esp + 0x10], 0x10
        pc = 0x803250; continue;
      case 0x803250:
        R.sub(R.m.u16(((R.edi) | 0) >>> 0), 0x0, 16); // 803250: cmp word ptr [edi], 0
        if (R.cLE) { pc = 0x8032f6; continue; } // 803254: jle 0x8032f6
        pc = 0x80325a; continue;
      case 0x80325a:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 80325a: mov ax, word ptr [esi]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 80325d: test ax, ax
        if (!R.zf) { pc = 0x803279; continue; } // 803260: jne 0x803279
        pc = 0x803262; continue;
      case 0x803262:
        R.ecx = (R.m.u32(((R.ebp + 0x3840) | 0) >>> 0)) | 0; // 803262: mov ecx, dword ptr [ebp + 0x3840]
        R.push((R.ebx >>> 0)); // 803268: push ebx
        R.push(0x0); // 803269: push 0
        R.push((R.ecx >>> 0)); // 80326b: push ecx
        R.ecx = (((R.ebp + 0x3844) | 0)) | 0; // 80326c: lea ecx, [ebp + 0x3844]
        R.call(0x564080, { n: 3, thisEcx: false, calleeClean: true }); // 803272: call 0x564080
        pc = 0x8032f6; continue; // 803277: jmp 0x8032f6
      case 0x803279:
        R.ecx = (R.m.u32(((R.ebp + 0x3802) | 0) >>> 0)) | 0; // 803279: mov ecx, dword ptr [ebp + 0x3802]
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 80327f: mov edx, dword ptr [ebx]
        R.push((R.eax >>> 0)); // 803281: push eax
        R.push((R.ecx >>> 0)); // 803282: push ecx
        R.ecx = (R.m.u32(((R.ebp + 0x3840) | 0) >>> 0)) | 0; // 803283: mov ecx, dword ptr [ebp + 0x3840]
        R.push((R.edx >>> 0)); // 803289: push edx
        R.call(0x77ac30, { n: 3, thisEcx: true, calleeClean: true }); // 80328a: call 0x77ac30
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 80328f: test eax, eax
        if (!R.zf) { pc = 0x8032f6; continue; } // 803291: jne 0x8032f6
        pc = 0x803293; continue;
      case 0x803293:
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 803293: lea edx, [esp + 0x114]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 80329a: lea eax, [esp + 0x14]
        R.push((R.edx >>> 0)); // 80329e: push edx
        R.push((R.eax >>> 0)); // 80329f: push eax
        R.push(0x0); // 8032a0: push 0
        R.push(0x0); // 8032a2: push 0
        R.push(0xa7ddbc); // 8032a4: push 0xa7ddbc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8032a9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8032ae: add esp, 0x14
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 8032b1: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 8032b8: lea edx, [esp + 0x14]
        R.push(0xc8c); // 8032bc: push 0xc8c
        R.push((R.ecx >>> 0)); // 8032c1: push ecx
        R.push((R.edx >>> 0)); // 8032c2: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8032c3: call 0x90d130
        R.push((R.eax >>> 0)); // 8032c8: push eax
        R.push(0x9870e8); // 8032c9: push 0x9870e8
        R.push(0xae24d0); // 8032ce: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8032d3: call 0x944c9f
        R.push(0x0); // 8032d8: push 0
        R.push(0xae24d0); // 8032da: push 0xae24d0
        R.push(0x9870e0); // 8032df: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8032e4: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8032e9: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 8032ec: mov dword ptr [0xb67a34], 0
        pc = 0x8032f6; continue;
      case 0x8032f6:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8032f6: mov eax, dword ptr [esp + 0x10]
        R.edi = (R.add((R.edi >>> 0), 0x2, 32)) | 0; // 8032fa: add edi, 2
        R.esi = (R.add((R.esi >>> 0), 0x300, 32)) | 0; // 8032fd: add esi, 0x300
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 803303: dec eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 803304: mov dword ptr [esp + 0x10], eax
        if (!R.zf) { pc = 0x803250; continue; } // 803308: jne 0x803250
        pc = 0x80330e; continue;
      case 0x80330e:
        R.edi = (R.pop()) | 0; // 80330e: pop edi
        R.esi = (R.pop()) | 0; // 80330f: pop esi
        R.ebp = (R.pop()) | 0; // 803310: pop ebp
        R.ebx = (R.pop()) | 0; // 803311: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 803312: add esp, 0x204
        return R.ret(4); // 803318: ret 0x10
      default: throw new Error(`f_802f80: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
