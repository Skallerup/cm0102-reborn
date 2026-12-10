// 0x7c5fe0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54cdb0=2tc, 58e340=3tc, 58f120=2tc, 5e8290=9, 669340=1, 669950=1t, 68d040=0t, 68d1b0=0t, 90d130=0, 944c94=1, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7c5fe0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7c5fe0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7c5fe0:
        R.esp = (R.sub((R.esp >>> 0), 0x23c, 32)) | 0; // 7c5fe0: sub esp, 0x23c
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x248) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c5fe6: mov al, byte ptr [esp + 0x248]
        R.push((R.ebx >>> 0)); // 7c5fed: push ebx
        R.push((R.esi >>> 0)); // 7c5fee: push esi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 7c5fef: xor esi, esi
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7c5ff1: test al, al
        R.push((R.edi >>> 0)); // 7c5ff3: push edi
        R.ebx = ((R.ecx >>> 0)) | 0; // 7c5ff4: mov ebx, ecx
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.esi >>> 0)); // 7c5ff6: mov dword ptr [esp + 0x44], esi
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, 0x0); // 7c5ffa: mov byte ptr [esp + 0xe], 0
        if (R.zf) { pc = 0x7c6008; continue; } // 7c5fff: je 0x7c6008
        pc = 0x7c6001; continue;
      case 0x7c6001:
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, 0x2); // 7c6001: mov byte ptr [esp + 0xe], 2
        pc = 0x7c6028; continue; // 7c6006: jmp 0x7c6028
      case 0x7c6008:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x258) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c6008: mov al, byte ptr [esp + 0x258]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7c600f: test al, al
        if (R.zf) { pc = 0x7c601a; continue; } // 7c6011: je 0x7c601a
        pc = 0x7c6013; continue;
      case 0x7c6013:
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, 0x1); // 7c6013: mov byte ptr [esp + 0xe], 1
        pc = 0x7c6028; continue; // 7c6018: jmp 0x7c6028
      case 0x7c601a:
        R.sub(R.m.u32(((R.esp + 0x260) | 0) >>> 0), (R.esi >>> 0), 32); // 7c601a: cmp dword ptr [esp + 0x260], esi
        if (R.zf) { pc = 0x7c6028; continue; } // 7c6021: je 0x7c6028
        pc = 0x7c6023; continue;
      case 0x7c6023:
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, 0x3); // 7c6023: mov byte ptr [esp + 0xe], 3
        pc = 0x7c6028; continue;
      case 0x7c6028:
        R.eax = (R.m.u32(((R.esp + 0x24c) | 0) >>> 0)) | 0; // 7c6028: mov eax, dword ptr [esp + 0x24c]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 7c602f: cmp eax, esi
        if (!R.zf) { pc = 0x7c609d; continue; } // 7c6031: jne 0x7c609d
        pc = 0x7c6033; continue;
      case 0x7c6033:
        R.eax = (((R.esp + 0x48) | 0)) | 0; // 7c6033: lea eax, [esp + 0x48]
        R.ecx = (((R.esp + 0x148) | 0)) | 0; // 7c6037: lea ecx, [esp + 0x148]
        R.push((R.eax >>> 0)); // 7c603e: push eax
        R.push((R.ecx >>> 0)); // 7c603f: push ecx
        R.push((R.esi >>> 0)); // 7c6040: push esi
        R.push((R.esi >>> 0)); // 7c6041: push esi
        R.push(0xa78310); // 7c6042: push 0xa78310
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7c6047: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c604c: add esp, 0x14
        R.edx = (((R.esp + 0x48) | 0)) | 0; // 7c604f: lea edx, [esp + 0x48]
        R.eax = (((R.esp + 0x148) | 0)) | 0; // 7c6053: lea eax, [esp + 0x148]
        R.push(0xf28); // 7c605a: push 0xf28
        R.push((R.edx >>> 0)); // 7c605f: push edx
        R.push((R.eax >>> 0)); // 7c6060: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7c6061: call 0x90d130
        R.push((R.eax >>> 0)); // 7c6066: push eax
        R.push(0x9870e8); // 7c6067: push 0x9870e8
        R.push(0xae24d0); // 7c606c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7c6071: call 0x944c9f
        R.push((R.esi >>> 0)); // 7c6076: push esi
        R.push(0xae24d0); // 7c6077: push 0xae24d0
        R.push(0x9870e0); // 7c607c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7c6081: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7c6086: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 7c6089: mov dword ptr [0xb67a34], esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7c608f: xor eax, eax
        R.edi = (R.pop()) | 0; // 7c6091: pop edi
        R.esi = (R.pop()) | 0; // 7c6092: pop esi
        R.ebx = (R.pop()) | 0; // 7c6093: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x23c, 32)) | 0; // 7c6094: add esp, 0x23c
        return R.ret(6); // 7c609a: ret 0x18
      case 0x7c609d:
        R.edi = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 7c609d: mov edi, dword ptr [eax + 0x39]
        R.eax = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 7c60a0: mov eax, dword ptr [eax + 0x61]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 7c60a3: cmp eax, esi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 7c60a5: mov dword ptr [esp + 0x14], edi
        if (!R.zf) { pc = 0x7c60b9; continue; } // 7c60a9: jne 0x7c60b9
        pc = 0x7c60ab; continue;
      case 0x7c60ab:
        R.edi = (R.pop()) | 0; // 7c60ab: pop edi
        R.esi = (R.pop()) | 0; // 7c60ac: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7c60ad: xor eax, eax
        R.ebx = (R.pop()) | 0; // 7c60af: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x23c, 32)) | 0; // 7c60b0: add esp, 0x23c
        return R.ret(6); // 7c60b6: ret 0x18
      case 0x7c60b9:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7c60b9: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.ebx + 0x30) | 0) >>> 0)) | 0; // 7c60bb: mov ecx, dword ptr [ebx + 0x30]
        R.push((R.ebp >>> 0)); // 7c60be: push ebp
        R.ebp = (((R.eax + R.eax * 4) | 0)) | 0; // 7c60bf: lea ebp, [eax + eax*4]
        R.ebp = (R.shl((R.ebp >>> 0), 0x3, 32)) | 0; // 7c60c2: shl ebp, 3
        R.ebp = (R.sub((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 7c60c5: sub ebp, eax
        R.ebp = (R.add((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 7c60c7: add ebp, ecx
        R.esi = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 7c60c9: mov esi, dword ptr [ebp]
        R.sub((R.esi >>> 0), 0xffffffff, 32); // 7c60cc: cmp esi, -1
        if (R.zf) { pc = 0x7c6168; continue; } // 7c60cf: je 0x7c6168
        pc = 0x7c60d5; continue;
      case 0x7c60d5:
        R.push((R.edi >>> 0)); // 7c60d5: push edi
        R.call(0x669950, { n: 1, thisEcx: true, calleeClean: false }); // 7c60d6: call 0x669950
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7c60db: add esp, 4
        R.m.w16(((R.esp + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7c60de: mov word ptr [esp + 0x1c], ax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7c60e3: test edi, edi
        if (R.zf) { pc = 0x7c60ef; continue; } // 7c60e5: je 0x7c60ef
        pc = 0x7c60e7; continue;
      case 0x7c60e7:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7c60e7: mov ecx, dword ptr [edi]
        R.m.w32(((R.esp + 0x1e) | 0) >>> 0, (R.ecx >>> 0)); // 7c60e9: mov dword ptr [esp + 0x1e], ecx
        pc = 0x7c60f7; continue; // 7c60ed: jmp 0x7c60f7
      case 0x7c60ef:
        R.m.w32(((R.esp + 0x1e) | 0) >>> 0, 0xffffffff); // 7c60ef: mov dword ptr [esp + 0x1e], 0xffffffff
        pc = 0x7c60f7; continue;
      case 0x7c60f7:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x46) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c60f7: mov dl, byte ptr [esp + 0x46]
        R.ecx = (0x8) | 0; // 7c60fb: mov ecx, 8
        R.esi = (R.shl((R.esi >>> 0), 0x5, 32)) | 0; // 7c6100: shl esi, 5
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x7, 8)) & 0xff) << 0)) | 0; // 7c6103: and dl, 7
        R.eax = ((R.esi >>> 0)) | 0; // 7c6106: mov eax, esi
        R.esi = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 7c6108: mov esi, dword ptr [ebx + 4]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0x8, 8)) & 0xff) << 0)) | 0; // 7c610b: or dl, 8
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 7c610e: mov dword ptr [esp + 0x14], eax
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 7c6112: add esi, eax
        R.eax = (R.m.u32(((R.esp + 0x254) | 0) >>> 0)) | 0; // 7c6114: mov eax, dword ptr [esp + 0x254]
        R.edi = (((R.esp + 0x22) | 0)) | 0; // 7c611b: lea edi, [esp + 0x22]
        R.m.w8(((R.esp + 0x46) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7c611f: mov byte ptr [esp + 0x46], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c6123: mov dl, byte ptr [esp + 0x12]
        R.str('rep movsd'); // 7c6127: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.m.w32(((R.esp + 0x42) | 0) >>> 0, (R.eax >>> 0)); // 7c6129: mov dword ptr [esp + 0x42], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x46) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c612d: mov al, byte ptr [esp + 0x46]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7c6131: mov cl, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c6133: xor cl, dl
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 7c6135: lea edx, [esp + 0x1c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x7, 8)) & 0xff) << 0)) | 0; // 7c6139: and cl, 7
        R.push((R.edx >>> 0)); // 7c613c: push edx
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c613d: xor al, cl
        R.ecx = (((R.ebp + 0x18) | 0)) | 0; // 7c613f: lea ecx, [ebp + 0x18]
        R.m.w8(((R.esp + 0x4a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7c6142: mov byte ptr [esp + 0x4a], al
        R.eax = (((R.ebp + 0x1c) | 0)) | 0; // 7c6146: lea eax, [ebp + 0x1c]
        R.push((R.eax >>> 0)); // 7c6149: push eax
        R.push((R.ecx >>> 0)); // 7c614a: push ecx
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 7c614b: mov ecx, dword ptr [ebx]
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 7c614d: call 0x58e340
        R.edi = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 7c6152: mov edi, dword ptr [ebx + 4]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7c6155: mov edx, dword ptr [esp + 0x14]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7c6159: xor eax, eax
        R.ecx = (0x8) | 0; // 7c615b: mov ecx, 8
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 7c6160: add edi, edx
        R.str('rep stosd'); // 7c6162: rep stosd dword ptr es:[edi], eax
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7c6164: mov edi, dword ptr [esp + 0x18]
        pc = 0x7c6168; continue;
      case 0x7c6168:
        R.esi = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 7c6168: mov esi, dword ptr [ebp + 4]
        R.sub((R.esi >>> 0), 0xffffffff, 32); // 7c616b: cmp esi, -1
        if (R.zf) { pc = 0x7c6205; continue; } // 7c616e: je 0x7c6205
        pc = 0x7c6174; continue;
      case 0x7c6174:
        R.push((R.edi >>> 0)); // 7c6174: push edi
        R.call(0x669950, { n: 1, thisEcx: true, calleeClean: false }); // 7c6175: call 0x669950
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7c617a: add esp, 4
        R.m.w16(((R.esp + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7c617d: mov word ptr [esp + 0x1c], ax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7c6182: test edi, edi
        if (R.zf) { pc = 0x7c618e; continue; } // 7c6184: je 0x7c618e
        pc = 0x7c6186; continue;
      case 0x7c6186:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7c6186: mov edx, dword ptr [edi]
        R.m.w32(((R.esp + 0x1e) | 0) >>> 0, (R.edx >>> 0)); // 7c6188: mov dword ptr [esp + 0x1e], edx
        pc = 0x7c6196; continue; // 7c618c: jmp 0x7c6196
      case 0x7c618e:
        R.m.w32(((R.esp + 0x1e) | 0) >>> 0, 0xffffffff); // 7c618e: mov dword ptr [esp + 0x1e], 0xffffffff
        pc = 0x7c6196; continue;
      case 0x7c6196:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x46) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c6196: mov al, byte ptr [esp + 0x46]
        R.ecx = (0x8) | 0; // 7c619a: mov ecx, 8
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x7, 8)) & 0xff) << 0)) | 0; // 7c619f: and al, 7
        R.edi = (((R.esp + 0x22) | 0)) | 0; // 7c61a1: lea edi, [esp + 0x22]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x10, 8)) & 0xff) << 0)) | 0; // 7c61a5: or al, 0x10
        R.esi = (R.shl((R.esi >>> 0), 0x5, 32)) | 0; // 7c61a7: shl esi, 5
        R.m.w8(((R.esp + 0x46) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7c61aa: mov byte ptr [esp + 0x46], al
        R.eax = ((R.esi >>> 0)) | 0; // 7c61ae: mov eax, esi
        R.esi = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 7c61b0: mov esi, dword ptr [ebx + 4]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 7c61b3: mov dword ptr [esp + 0x14], eax
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 7c61b7: add esi, eax
        R.str('rep movsd'); // 7c61b9: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = (R.m.u32(((R.esp + 0x254) | 0) >>> 0)) | 0; // 7c61bb: mov ecx, dword ptr [esp + 0x254]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x46) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c61c2: mov al, byte ptr [esp + 0x46]
        R.m.w32(((R.esp + 0x42) | 0) >>> 0, (R.ecx >>> 0)); // 7c61c6: mov dword ptr [esp + 0x42], ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c61ca: mov cl, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7c61ce: mov dl, al
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c61d0: xor dl, cl
        R.ecx = (((R.ebp + 0x1c) | 0)) | 0; // 7c61d2: lea ecx, [ebp + 0x1c]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x7, 8)) & 0xff) << 0)) | 0; // 7c61d5: and dl, 7
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c61d8: xor al, dl
        R.edx = (((R.ebp + 0x18) | 0)) | 0; // 7c61da: lea edx, [ebp + 0x18]
        R.m.w8(((R.esp + 0x46) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7c61dd: mov byte ptr [esp + 0x46], al
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 7c61e1: lea eax, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 7c61e5: push eax
        R.push((R.ecx >>> 0)); // 7c61e6: push ecx
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 7c61e7: mov ecx, dword ptr [ebx]
        R.push((R.edx >>> 0)); // 7c61e9: push edx
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 7c61ea: call 0x58e340
        R.edi = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 7c61ef: mov edi, dword ptr [ebx + 4]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7c61f2: mov edx, dword ptr [esp + 0x14]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7c61f6: xor eax, eax
        R.ecx = (0x8) | 0; // 7c61f8: mov ecx, 8
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 7c61fd: add edi, edx
        R.str('rep stosd'); // 7c61ff: rep stosd dword ptr es:[edi], eax
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7c6201: mov edi, dword ptr [esp + 0x18]
        pc = 0x7c6205; continue;
      case 0x7c6205:
        R.esi = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 7c6205: mov esi, dword ptr [ebp + 8]
        R.sub((R.esi >>> 0), 0xffffffff, 32); // 7c6208: cmp esi, -1
        if (R.zf) { pc = 0x7c62a4; continue; } // 7c620b: je 0x7c62a4
        pc = 0x7c6211; continue;
      case 0x7c6211:
        R.push((R.edi >>> 0)); // 7c6211: push edi
        R.call(0x669950, { n: 1, thisEcx: true, calleeClean: false }); // 7c6212: call 0x669950
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7c6217: add esp, 4
        R.m.w16(((R.esp + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7c621a: mov word ptr [esp + 0x1c], ax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7c621f: test edi, edi
        if (R.zf) { pc = 0x7c622b; continue; } // 7c6221: je 0x7c622b
        pc = 0x7c6223; continue;
      case 0x7c6223:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7c6223: mov eax, dword ptr [edi]
        R.m.w32(((R.esp + 0x1e) | 0) >>> 0, (R.eax >>> 0)); // 7c6225: mov dword ptr [esp + 0x1e], eax
        pc = 0x7c6233; continue; // 7c6229: jmp 0x7c6233
      case 0x7c622b:
        R.m.w32(((R.esp + 0x1e) | 0) >>> 0, 0xffffffff); // 7c622b: mov dword ptr [esp + 0x1e], 0xffffffff
        pc = 0x7c6233; continue;
      case 0x7c6233:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x46) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c6233: mov cl, byte ptr [esp + 0x46]
        R.edx = (R.m.u32(((R.esp + 0x254) | 0) >>> 0)) | 0; // 7c6237: mov edx, dword ptr [esp + 0x254]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x7, 8)) & 0xff) << 0)) | 0; // 7c623e: and cl, 7
        R.edi = (((R.esp + 0x22) | 0)) | 0; // 7c6241: lea edi, [esp + 0x22]
        R.esi = (R.shl((R.esi >>> 0), 0x5, 32)) | 0; // 7c6245: shl esi, 5
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0x18, 8)) & 0xff) << 0)) | 0; // 7c6248: or cl, 0x18
        R.eax = ((R.esi >>> 0)) | 0; // 7c624b: mov eax, esi
        R.esi = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 7c624d: mov esi, dword ptr [ebx + 4]
        R.m.w8(((R.esp + 0x46) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7c6250: mov byte ptr [esp + 0x46], cl
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 7c6254: add esi, eax
        R.ecx = (0x8) | 0; // 7c6256: mov ecx, 8
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 7c625b: mov dword ptr [esp + 0x14], eax
        R.str('rep movsd'); // 7c625f: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x46) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c6261: mov al, byte ptr [esp + 0x46]
        R.m.w32(((R.esp + 0x42) | 0) >>> 0, (R.edx >>> 0)); // 7c6265: mov dword ptr [esp + 0x42], edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c6269: mov dl, byte ptr [esp + 0x12]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7c626d: mov cl, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c626f: xor cl, dl
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 7c6271: lea edx, [esp + 0x1c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x7, 8)) & 0xff) << 0)) | 0; // 7c6275: and cl, 7
        R.push((R.edx >>> 0)); // 7c6278: push edx
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c6279: xor al, cl
        R.ecx = (((R.ebp + 0x18) | 0)) | 0; // 7c627b: lea ecx, [ebp + 0x18]
        R.m.w8(((R.esp + 0x4a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7c627e: mov byte ptr [esp + 0x4a], al
        R.eax = (((R.ebp + 0x1c) | 0)) | 0; // 7c6282: lea eax, [ebp + 0x1c]
        R.push((R.eax >>> 0)); // 7c6285: push eax
        R.push((R.ecx >>> 0)); // 7c6286: push ecx
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 7c6287: mov ecx, dword ptr [ebx]
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 7c6289: call 0x58e340
        R.edi = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 7c628e: mov edi, dword ptr [ebx + 4]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7c6291: mov edx, dword ptr [esp + 0x14]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7c6295: xor eax, eax
        R.ecx = (0x8) | 0; // 7c6297: mov ecx, 8
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 7c629c: add edi, edx
        R.str('rep stosd'); // 7c629e: rep stosd dword ptr es:[edi], eax
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7c62a0: mov edi, dword ptr [esp + 0x18]
        pc = 0x7c62a4; continue;
      case 0x7c62a4:
        R.esi = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 7c62a4: mov esi, dword ptr [ebp + 0xc]
        R.sub((R.esi >>> 0), 0xffffffff, 32); // 7c62a7: cmp esi, -1
        if (R.zf) { pc = 0x7c6341; continue; } // 7c62aa: je 0x7c6341
        pc = 0x7c62b0; continue;
      case 0x7c62b0:
        R.push((R.edi >>> 0)); // 7c62b0: push edi
        R.call(0x669950, { n: 1, thisEcx: true, calleeClean: false }); // 7c62b1: call 0x669950
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7c62b6: add esp, 4
        R.m.w16(((R.esp + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7c62b9: mov word ptr [esp + 0x1c], ax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7c62be: test edi, edi
        if (R.zf) { pc = 0x7c62ca; continue; } // 7c62c0: je 0x7c62ca
        pc = 0x7c62c2; continue;
      case 0x7c62c2:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7c62c2: mov edx, dword ptr [edi]
        R.m.w32(((R.esp + 0x1e) | 0) >>> 0, (R.edx >>> 0)); // 7c62c4: mov dword ptr [esp + 0x1e], edx
        pc = 0x7c62d2; continue; // 7c62c8: jmp 0x7c62d2
      case 0x7c62ca:
        R.m.w32(((R.esp + 0x1e) | 0) >>> 0, 0xffffffff); // 7c62ca: mov dword ptr [esp + 0x1e], 0xffffffff
        pc = 0x7c62d2; continue;
      case 0x7c62d2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x46) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c62d2: mov al, byte ptr [esp + 0x46]
        R.ecx = (0x8) | 0; // 7c62d6: mov ecx, 8
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x7, 8)) & 0xff) << 0)) | 0; // 7c62db: and al, 7
        R.edi = (((R.esp + 0x22) | 0)) | 0; // 7c62dd: lea edi, [esp + 0x22]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x20, 8)) & 0xff) << 0)) | 0; // 7c62e1: or al, 0x20
        R.esi = (R.shl((R.esi >>> 0), 0x5, 32)) | 0; // 7c62e3: shl esi, 5
        R.m.w8(((R.esp + 0x46) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7c62e6: mov byte ptr [esp + 0x46], al
        R.eax = ((R.esi >>> 0)) | 0; // 7c62ea: mov eax, esi
        R.esi = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 7c62ec: mov esi, dword ptr [ebx + 4]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 7c62ef: mov dword ptr [esp + 0x14], eax
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 7c62f3: add esi, eax
        R.str('rep movsd'); // 7c62f5: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = (R.m.u32(((R.esp + 0x254) | 0) >>> 0)) | 0; // 7c62f7: mov ecx, dword ptr [esp + 0x254]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x46) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c62fe: mov al, byte ptr [esp + 0x46]
        R.m.w32(((R.esp + 0x42) | 0) >>> 0, (R.ecx >>> 0)); // 7c6302: mov dword ptr [esp + 0x42], ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c6306: mov cl, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7c630a: mov dl, al
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c630c: xor dl, cl
        R.ecx = (((R.ebp + 0x1c) | 0)) | 0; // 7c630e: lea ecx, [ebp + 0x1c]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x7, 8)) & 0xff) << 0)) | 0; // 7c6311: and dl, 7
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c6314: xor al, dl
        R.edx = (((R.ebp + 0x18) | 0)) | 0; // 7c6316: lea edx, [ebp + 0x18]
        R.m.w8(((R.esp + 0x46) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7c6319: mov byte ptr [esp + 0x46], al
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 7c631d: lea eax, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 7c6321: push eax
        R.push((R.ecx >>> 0)); // 7c6322: push ecx
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 7c6323: mov ecx, dword ptr [ebx]
        R.push((R.edx >>> 0)); // 7c6325: push edx
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 7c6326: call 0x58e340
        R.edi = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 7c632b: mov edi, dword ptr [ebx + 4]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7c632e: mov edx, dword ptr [esp + 0x14]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7c6332: xor eax, eax
        R.ecx = (0x8) | 0; // 7c6334: mov ecx, 8
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 7c6339: add edi, edx
        R.str('rep stosd'); // 7c633b: rep stosd dword ptr es:[edi], eax
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7c633d: mov edi, dword ptr [esp + 0x18]
        pc = 0x7c6341; continue;
      case 0x7c6341:
        R.esi = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 7c6341: mov esi, dword ptr [ebp + 0x10]
        R.sub((R.esi >>> 0), 0xffffffff, 32); // 7c6344: cmp esi, -1
        if (R.zf) { pc = 0x7c63e0; continue; } // 7c6347: je 0x7c63e0
        pc = 0x7c634d; continue;
      case 0x7c634d:
        R.push((R.edi >>> 0)); // 7c634d: push edi
        R.call(0x669950, { n: 1, thisEcx: true, calleeClean: false }); // 7c634e: call 0x669950
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7c6353: add esp, 4
        R.m.w16(((R.esp + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7c6356: mov word ptr [esp + 0x1c], ax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7c635b: test edi, edi
        if (R.zf) { pc = 0x7c6367; continue; } // 7c635d: je 0x7c6367
        pc = 0x7c635f; continue;
      case 0x7c635f:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7c635f: mov eax, dword ptr [edi]
        R.m.w32(((R.esp + 0x1e) | 0) >>> 0, (R.eax >>> 0)); // 7c6361: mov dword ptr [esp + 0x1e], eax
        pc = 0x7c636f; continue; // 7c6365: jmp 0x7c636f
      case 0x7c6367:
        R.m.w32(((R.esp + 0x1e) | 0) >>> 0, 0xffffffff); // 7c6367: mov dword ptr [esp + 0x1e], 0xffffffff
        pc = 0x7c636f; continue;
      case 0x7c636f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x46) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c636f: mov cl, byte ptr [esp + 0x46]
        R.edx = (R.m.u32(((R.esp + 0x254) | 0) >>> 0)) | 0; // 7c6373: mov edx, dword ptr [esp + 0x254]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x7, 8)) & 0xff) << 0)) | 0; // 7c637a: and cl, 7
        R.edi = (((R.esp + 0x22) | 0)) | 0; // 7c637d: lea edi, [esp + 0x22]
        R.esi = (R.shl((R.esi >>> 0), 0x5, 32)) | 0; // 7c6381: shl esi, 5
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0x28, 8)) & 0xff) << 0)) | 0; // 7c6384: or cl, 0x28
        R.eax = ((R.esi >>> 0)) | 0; // 7c6387: mov eax, esi
        R.esi = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 7c6389: mov esi, dword ptr [ebx + 4]
        R.m.w8(((R.esp + 0x46) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7c638c: mov byte ptr [esp + 0x46], cl
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 7c6390: add esi, eax
        R.ecx = (0x8) | 0; // 7c6392: mov ecx, 8
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 7c6397: mov dword ptr [esp + 0x14], eax
        R.str('rep movsd'); // 7c639b: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x46) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c639d: mov al, byte ptr [esp + 0x46]
        R.m.w32(((R.esp + 0x42) | 0) >>> 0, (R.edx >>> 0)); // 7c63a1: mov dword ptr [esp + 0x42], edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c63a5: mov dl, byte ptr [esp + 0x12]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7c63a9: mov cl, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c63ab: xor cl, dl
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 7c63ad: lea edx, [esp + 0x1c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x7, 8)) & 0xff) << 0)) | 0; // 7c63b1: and cl, 7
        R.push((R.edx >>> 0)); // 7c63b4: push edx
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c63b5: xor al, cl
        R.ecx = (((R.ebp + 0x18) | 0)) | 0; // 7c63b7: lea ecx, [ebp + 0x18]
        R.m.w8(((R.esp + 0x4a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7c63ba: mov byte ptr [esp + 0x4a], al
        R.eax = (((R.ebp + 0x1c) | 0)) | 0; // 7c63be: lea eax, [ebp + 0x1c]
        R.push((R.eax >>> 0)); // 7c63c1: push eax
        R.push((R.ecx >>> 0)); // 7c63c2: push ecx
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 7c63c3: mov ecx, dword ptr [ebx]
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 7c63c5: call 0x58e340
        R.edi = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 7c63ca: mov edi, dword ptr [ebx + 4]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7c63cd: mov edx, dword ptr [esp + 0x14]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7c63d1: xor eax, eax
        R.ecx = (0x8) | 0; // 7c63d3: mov ecx, 8
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 7c63d8: add edi, edx
        R.str('rep stosd'); // 7c63da: rep stosd dword ptr es:[edi], eax
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7c63dc: mov edi, dword ptr [esp + 0x18]
        pc = 0x7c63e0; continue;
      case 0x7c63e0:
        R.esi = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 7c63e0: mov esi, dword ptr [ebp + 0x14]
        R.sub((R.esi >>> 0), 0xffffffff, 32); // 7c63e3: cmp esi, -1
        if (R.zf) { pc = 0x7c6485; continue; } // 7c63e6: je 0x7c6485
        pc = 0x7c63ec; continue;
      case 0x7c63ec:
        R.push((R.edi >>> 0)); // 7c63ec: push edi
        R.call(0x669950, { n: 1, thisEcx: true, calleeClean: false }); // 7c63ed: call 0x669950
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7c63f2: add esp, 4
        R.m.w16(((R.esp + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7c63f5: mov word ptr [esp + 0x1c], ax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7c63fa: test edi, edi
        if (R.zf) { pc = 0x7c6406; continue; } // 7c63fc: je 0x7c6406
        pc = 0x7c63fe; continue;
      case 0x7c63fe:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7c63fe: mov edx, dword ptr [edi]
        R.m.w32(((R.esp + 0x1e) | 0) >>> 0, (R.edx >>> 0)); // 7c6400: mov dword ptr [esp + 0x1e], edx
        pc = 0x7c640e; continue; // 7c6404: jmp 0x7c640e
      case 0x7c6406:
        R.m.w32(((R.esp + 0x1e) | 0) >>> 0, 0xffffffff); // 7c6406: mov dword ptr [esp + 0x1e], 0xffffffff
        pc = 0x7c640e; continue;
      case 0x7c640e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x46) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c640e: mov al, byte ptr [esp + 0x46]
        R.ecx = (0x8) | 0; // 7c6412: mov ecx, 8
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x7, 8)) & 0xff) << 0)) | 0; // 7c6417: and al, 7
        R.edi = (((R.esp + 0x22) | 0)) | 0; // 7c6419: lea edi, [esp + 0x22]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x30, 8)) & 0xff) << 0)) | 0; // 7c641d: or al, 0x30
        R.esi = (R.shl((R.esi >>> 0), 0x5, 32)) | 0; // 7c641f: shl esi, 5
        R.m.w8(((R.esp + 0x46) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7c6422: mov byte ptr [esp + 0x46], al
        R.eax = ((R.esi >>> 0)) | 0; // 7c6426: mov eax, esi
        R.esi = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 7c6428: mov esi, dword ptr [ebx + 4]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 7c642b: mov dword ptr [esp + 0x14], eax
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 7c642f: add esi, eax
        R.str('rep movsd'); // 7c6431: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = (R.m.u32(((R.esp + 0x254) | 0) >>> 0)) | 0; // 7c6433: mov ecx, dword ptr [esp + 0x254]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x46) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c643a: mov al, byte ptr [esp + 0x46]
        R.m.w32(((R.esp + 0x42) | 0) >>> 0, (R.ecx >>> 0)); // 7c643e: mov dword ptr [esp + 0x42], ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c6442: mov cl, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7c6446: mov dl, al
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c6448: xor dl, cl
        R.ecx = (((R.ebp + 0x1c) | 0)) | 0; // 7c644a: lea ecx, [ebp + 0x1c]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x7, 8)) & 0xff) << 0)) | 0; // 7c644d: and dl, 7
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c6450: xor al, dl
        R.edx = (((R.ebp + 0x18) | 0)) | 0; // 7c6452: lea edx, [ebp + 0x18]
        R.m.w8(((R.esp + 0x46) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7c6455: mov byte ptr [esp + 0x46], al
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 7c6459: lea eax, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 7c645d: push eax
        R.push((R.ecx >>> 0)); // 7c645e: push ecx
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 7c645f: mov ecx, dword ptr [ebx]
        R.push((R.edx >>> 0)); // 7c6461: push edx
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 7c6462: call 0x58e340
        R.edi = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 7c6467: mov edi, dword ptr [ebx + 4]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7c646a: mov edx, dword ptr [esp + 0x14]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7c646e: xor eax, eax
        R.ecx = (0x8) | 0; // 7c6470: mov ecx, 8
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 7c6475: add edi, edx
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, 0x1); // 7c6477: mov dword ptr [esp + 0x48], 1
        R.str('rep stosd'); // 7c647f: rep stosd dword ptr es:[edi], eax
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7c6481: mov edi, dword ptr [esp + 0x18]
        pc = 0x7c6485; continue;
      case 0x7c6485:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7c6485: test edi, edi
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 7c6487: mov byte ptr [esp + 0x13], 0
        if (R.zf) { pc = 0x7c64f2; continue; } // 7c648c: je 0x7c64f2
        pc = 0x7c648e; continue;
      case 0x7c648e:
        R.eax = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 7c648e: mov eax, dword ptr [edi + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c6491: test eax, eax
        if (R.zf) { pc = 0x7c64f2; continue; } // 7c6493: je 0x7c64f2
        pc = 0x7c6495; continue;
      case 0x7c6495:
        R.push((R.eax >>> 0)); // 7c6495: push eax
        R.call(0x669340, { n: 1, thisEcx: false, calleeClean: false }); // 7c6496: call 0x669340
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7c649b: add esp, 4
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7c649e: test al, al
        if (R.cL) { pc = 0x7c64f2; continue; } // 7c64a0: jl 0x7c64f2
        pc = 0x7c64a2; continue;
      case 0x7c64a2:
        R.sub(((R.eax >>> 0) & 0xff), 0x23, 8); // 7c64a2: cmp al, 0x23
        if (!R.cL) { pc = 0x7c64f2; continue; } // 7c64a4: jge 0x7c64f2
        pc = 0x7c64a6; continue;
      case 0x7c64a6:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7c64a6: movsx eax, al
        R.edx = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 7c64a9: mov edx, dword ptr [0xae2c90]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7c64af: mov cx, word ptr [0xae2c92]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 7c64b6: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 7c64b9: shl eax, 3
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.eax + 0xb63d8a) | 0) >>> 0), 16); // 7c64bc: cmp dx, word ptr [eax + 0xb63d8a]
        if (R.cLE) { pc = 0x7c64ce; continue; } // 7c64c3: jle 0x7c64ce
        pc = 0x7c64c5; continue;
      case 0x7c64c5:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.eax + 0xb63d8c) | 0) >>> 0), 16); // 7c64c5: cmp cx, word ptr [eax + 0xb63d8c]
        if (R.zf) { pc = 0x7c64d7; continue; } // 7c64cc: je 0x7c64d7
        pc = 0x7c64ce; continue;
      case 0x7c64ce:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.eax + 0xb63d8c) | 0) >>> 0), 16); // 7c64ce: cmp cx, word ptr [eax + 0xb63d8c]
        if (R.cBE) { pc = 0x7c64f7; continue; } // 7c64d5: jbe 0x7c64f7
        pc = 0x7c64d7; continue;
      case 0x7c64d7:
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.eax + 0xb63d99) | 0) >>> 0), 16); // 7c64d7: cmp dx, word ptr [eax + 0xb63d99]
        if (!R.cL) { pc = 0x7c64e9; continue; } // 7c64de: jge 0x7c64e9
        pc = 0x7c64e0; continue;
      case 0x7c64e0:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.eax + 0xb63d9b) | 0) >>> 0), 16); // 7c64e0: cmp cx, word ptr [eax + 0xb63d9b]
        if (R.zf) { pc = 0x7c64f2; continue; } // 7c64e7: je 0x7c64f2
        pc = 0x7c64e9; continue;
      case 0x7c64e9:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.eax + 0xb63d9b) | 0) >>> 0), 16); // 7c64e9: cmp cx, word ptr [eax + 0xb63d9b]
        if (!R.cf) { pc = 0x7c64f7; continue; } // 7c64f0: jae 0x7c64f7
        pc = 0x7c64f2; continue;
      case 0x7c64f2:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1); // 7c64f2: mov byte ptr [esp + 0x13], 1
        pc = 0x7c64f7; continue;
      case 0x7c64f7:
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 7c64f7: mov eax, dword ptr [esp + 0x48]
        R.esi = (R.m.u32(((R.esp + 0x254) | 0) >>> 0)) | 0; // 7c64fb: mov esi, dword ptr [esp + 0x254]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c6502: test eax, eax
        if (!R.zf) { pc = 0x7c65b0; continue; } // 7c6504: jne 0x7c65b0
        pc = 0x7c650a; continue;
      case 0x7c650a:
        R.sub((R.esi >>> 0), 0xffffffff, 32); // 7c650a: cmp esi, -1
        if (!R.cLE) { pc = 0x7c6550; continue; } // 7c650d: jg 0x7c6550
        pc = 0x7c650f; continue;
      case 0x7c650f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x25c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c650f: mov al, byte ptr [esp + 0x25c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7c6516: test al, al
        if (!R.zf) { pc = 0x7c6550; continue; } // 7c6518: jne 0x7c6550
        pc = 0x7c651a; continue;
      case 0x7c651a:
        R.sub(R.m.u32(((R.esp + 0x260) | 0) >>> 0), 0xffffffff, 32); // 7c651a: cmp dword ptr [esp + 0x260], -1
        if (R.cLE) { pc = 0x7c65ba; continue; } // 7c6522: jle 0x7c65ba
        pc = 0x7c6528; continue;
      case 0x7c6528:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c6528: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7c652c: test al, al
        if (R.zf) { pc = 0x7c6550; continue; } // 7c652e: je 0x7c6550
        pc = 0x7c6530; continue;
      case 0x7c6530:
        R.eax = (R.m.u32(((R.esp + 0x250) | 0) >>> 0)) | 0; // 7c6530: mov eax, dword ptr [esp + 0x250]
        R.ecx = (R.m.u32(((R.eax + 0x42) | 0) >>> 0)) | 0; // 7c6537: mov ecx, dword ptr [eax + 0x42]
        R.edx = (R.m.u32(((R.eax + 0x3e) | 0) >>> 0)) | 0; // 7c653a: mov edx, dword ptr [eax + 0x3e]
        R.push((R.ecx >>> 0)); // 7c653d: push ecx
        R.push((R.edx >>> 0)); // 7c653e: push edx
        R.ecx = (0xae2c90) | 0; // 7c653f: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 7c6544: call 0x54cdb0
        R.sub((R.eax >>> 0), 0x16d, 32); // 7c6549: cmp eax, 0x16d
        if (!R.cL) { pc = 0x7c65b0; continue; } // 7c654e: jge 0x7c65b0
        pc = 0x7c6550; continue;
      case 0x7c6550:
        R.push((R.edi >>> 0)); // 7c6550: push edi
        R.call(0x669950, { n: 1, thisEcx: true, calleeClean: false }); // 7c6551: call 0x669950
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7c6556: add esp, 4
        R.m.w16(((R.esp + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7c6559: mov word ptr [esp + 0x1c], ax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7c655e: test edi, edi
        if (R.zf) { pc = 0x7c656a; continue; } // 7c6560: je 0x7c656a
        pc = 0x7c6562; continue;
      case 0x7c6562:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7c6562: mov eax, dword ptr [edi]
        R.m.w32(((R.esp + 0x1e) | 0) >>> 0, (R.eax >>> 0)); // 7c6564: mov dword ptr [esp + 0x1e], eax
        pc = 0x7c6572; continue; // 7c6568: jmp 0x7c6572
      case 0x7c656a:
        R.m.w32(((R.esp + 0x1e) | 0) >>> 0, 0xffffffff); // 7c656a: mov dword ptr [esp + 0x1e], 0xffffffff
        pc = 0x7c6572; continue;
      case 0x7c6572:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x46) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c6572: mov al, byte ptr [esp + 0x46]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c6576: mov dl, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x7, 8)) & 0xff) << 0)) | 0; // 7c657a: and al, 7
        R.edi = (((R.esp + 0x22) | 0)) | 0; // 7c657c: lea edi, [esp + 0x22]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x30, 8)) & 0xff) << 0)) | 0; // 7c6580: or al, 0x30
        R.m.w32(((R.esp + 0x42) | 0) >>> 0, (R.esi >>> 0)); // 7c6582: mov dword ptr [esp + 0x42], esi
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7c6586: mov cl, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c6588: xor cl, dl
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 7c658a: lea edx, [esp + 0x1c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x7, 8)) & 0xff) << 0)) | 0; // 7c658e: and cl, 7
        R.push((R.edx >>> 0)); // 7c6591: push edx
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c6592: xor al, cl
        R.ecx = (0x8) | 0; // 7c6594: mov ecx, 8
        R.m.w8(((R.esp + 0x4a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7c6599: mov byte ptr [esp + 0x4a], al
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7c659d: xor eax, eax
        R.str('rep stosd'); // 7c659f: rep stosd dword ptr es:[edi], eax
        R.eax = (((R.ebp + 0x1c) | 0)) | 0; // 7c65a1: lea eax, [ebp + 0x1c]
        R.ecx = (((R.ebp + 0x18) | 0)) | 0; // 7c65a4: lea ecx, [ebp + 0x18]
        R.push((R.eax >>> 0)); // 7c65a7: push eax
        R.push((R.ecx >>> 0)); // 7c65a8: push ecx
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 7c65a9: mov ecx, dword ptr [ebx]
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 7c65ab: call 0x58e340
        pc = 0x7c65b0; continue;
      case 0x7c65b0:
        R.sub(R.m.u32(((R.esp + 0x260) | 0) >>> 0), 0xffffffff, 32); // 7c65b0: cmp dword ptr [esp + 0x260], -1
        if (!R.cLE) { pc = 0x7c65bf; continue; } // 7c65b8: jg 0x7c65bf
        pc = 0x7c65ba; continue;
      case 0x7c65ba:
        R.sub((R.esi >>> 0), 0xffffffff, 32); // 7c65ba: cmp esi, -1
        if (R.cLE) { pc = 0x7c6635; continue; } // 7c65bd: jle 0x7c6635
        pc = 0x7c65bf; continue;
      case 0x7c65bf:
        R.edx = (R.m.u32(((R.ebp + 0x1c) | 0) >>> 0)) | 0; // 7c65bf: mov edx, dword ptr [ebp + 0x1c]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7c65c2: xor eax, eax
        R.m.w16(((R.ebp + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7c65c4: mov word ptr [ebp + 0x20], ax
        R.m.w16(((R.ebp + 0x22) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7c65c8: mov word ptr [ebp + 0x22], ax
        R.eax = (R.m.u32(((R.ebp + 0x18) | 0) >>> 0)) | 0; // 7c65cc: mov eax, dword ptr [ebp + 0x18]
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 7c65cf: mov ecx, dword ptr [ebx]
        R.push((R.edx >>> 0)); // 7c65d1: push edx
        R.push((R.eax >>> 0)); // 7c65d2: push eax
        R.call(0x58f120, { n: 2, thisEcx: true, calleeClean: true }); // 7c65d3: call 0x58f120
        R.edi = ((R.eax >>> 0)) | 0; // 7c65d8: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7c65da: test edi, edi
        if (R.zf) { pc = 0x7c6635; continue; } // 7c65dc: je 0x7c6635
        pc = 0x7c65de; continue;
      case 0x7c65de:
        R.ecx = (R.m.u32(((R.edi + 0x2) | 0) >>> 0)) | 0; // 7c65de: mov ecx, dword ptr [edi + 2]
        R.m.w32(((R.edi + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 7c65e1: mov dword ptr [edi + 0xa], ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 7c65e4: mov ecx, edi
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 7c65e6: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c65eb: test eax, eax
        if (R.zf) { pc = 0x7c6625; continue; } // 7c65ed: je 0x7c6625
        pc = 0x7c65ef; continue;
      case 0x7c65ef:
        R.edx = (R.m.u32(((R.esp + 0x260) | 0) >>> 0)) | 0; // 7c65ef: mov edx, dword ptr [esp + 0x260]
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 7c65f6: mov ecx, dword ptr [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 7c65f9: cmp ecx, edx
        if (!R.zf) { pc = 0x7c661a; continue; } // 7c65fb: jne 0x7c661a
        pc = 0x7c65fd; continue;
      case 0x7c65fd:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x2a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c65fd: mov cl, byte ptr [eax + 0x2a]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 7c6600: and cl, 0xf8
        R.sub(((R.ecx >>> 0) & 0xff), 0x10, 8); // 7c6603: cmp cl, 0x10
        if (!R.zf) { pc = 0x7c661a; continue; } // 7c6606: jne 0x7c661a
        pc = 0x7c6608; continue;
      case 0x7c6608:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u8(((R.eax + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7c6608: movzx dx, byte ptr [eax + 6]
        R.m.w16(((R.ebp + 0x20) | 0) >>> 0, R.add(R.m.u16(((R.ebp + 0x20) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 7c660d: add word ptr [ebp + 0x20], dx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u8(((R.eax + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7c6611: movzx ax, byte ptr [eax + 8]
        R.m.w16(((R.ebp + 0x22) | 0) >>> 0, R.add(R.m.u16(((R.ebp + 0x22) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 7c6616: add word ptr [ebp + 0x22], ax
        pc = 0x7c661a; continue;
      case 0x7c661a:
        R.ecx = ((R.edi >>> 0)) | 0; // 7c661a: mov ecx, edi
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 7c661c: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c6621: test eax, eax
        if (!R.zf) { pc = 0x7c65ef; continue; } // 7c6623: jne 0x7c65ef
        pc = 0x7c6625; continue;
      case 0x7c6625:
        R.ecx = ((R.edi >>> 0)) | 0; // 7c6625: mov ecx, edi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 7c6627: call 0x68d040
        R.push((R.edi >>> 0)); // 7c662c: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 7c662d: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7c6632: add esp, 4
        pc = 0x7c6635; continue;
      case 0x7c6635:
        R.ebp = (R.pop()) | 0; // 7c6635: pop ebp
        R.edi = (R.pop()) | 0; // 7c6636: pop edi
        R.esi = (R.pop()) | 0; // 7c6637: pop esi
        R.eax = (0x1) | 0; // 7c6638: mov eax, 1
        R.ebx = (R.pop()) | 0; // 7c663d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x23c, 32)) | 0; // 7c663e: add esp, 0x23c
        return R.ret(6); // 7c6644: ret 0x18
      default: throw new Error(`f_7c5fe0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
