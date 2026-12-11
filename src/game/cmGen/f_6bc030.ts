// 0x6bc030 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5b57c0=1tc, 6c2be0=4tc, 6cb780=1tc, 6f09b0=2tcf, 70dfa0=0t, 7103c0=0t, 715f30=0t, 7160f0=0t, 7163f0=0t, 717410=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6bc030(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6bc030;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6bc030:
        R.esp = (R.sub((R.esp >>> 0), 0x54, 32)) | 0; // 6bc030: sub esp, 0x54
        R.push((R.ebx >>> 0)); // 6bc033: push ebx
        R.push((R.ebp >>> 0)); // 6bc034: push ebp
        R.push((R.esi >>> 0)); // 6bc035: push esi
        R.esi = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 6bc036: mov esi, dword ptr [esp + 0x64]
        R.ebp = ((R.ecx >>> 0)) | 0; // 6bc03a: mov ebp, ecx
        R.push((R.edi >>> 0)); // 6bc03c: push edi
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bc03d: mov al, byte ptr [esi + 0x19]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6bc040: xor edi, edi
        R.m.w8(((R.esp + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bc042: mov byte ptr [esp + 0x40], al
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.ebp >>> 0)); // 6bc046: mov dword ptr [esp + 0x44], ebp
        R.eax = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bc04a: movsx eax, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 6bc04e: mov ecx, dword ptr [esp + 0x40]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edi >>> 0)); // 6bc052: mov dword ptr [esp + 0x2c], edi
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6bc056: lea edx, [eax + eax*4]
        R.push((R.ecx >>> 0)); // 6bc059: push ecx
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 6bc05a: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bc05d: sub edx, eax
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edi >>> 0)); // 6bc05f: mov dword ptr [esp + 0x2c], edi
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 6bc063: lea ecx, [eax + edx*4]
        R.edx = (((R.eax + R.ebp) | 0)) | 0; // 6bc066: lea edx, [eax + ebp]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6bc069: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.edx + R.ecx * 2 + 0x91e2) | 0)) | 0; // 6bc06c: lea ecx, [edx + ecx*2 + 0x91e2]
        R.call(0x5b57c0, { n: 1, thisEcx: true, calleeClean: true }); // 6bc073: call 0x5b57c0
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 6bc078: test al, 1
        if (R.zf) { pc = 0x6bc088; continue; } // 6bc07a: je 0x6bc088
        pc = 0x6bc07c; continue;
      case 0x6bc07c:
        R.edi = (R.pop()) | 0; // 6bc07c: pop edi
        R.esi = (R.pop()) | 0; // 6bc07d: pop esi
        R.ebp = (R.pop()) | 0; // 6bc07e: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6bc07f: xor eax, eax
        R.ebx = (R.pop()) | 0; // 6bc081: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 6bc082: add esp, 0x54
        return R.ret(1); // 6bc085: ret 4
      case 0x6bc088:
        R.ecx = ((R.esi >>> 0)) | 0; // 6bc088: mov ecx, esi
        R.call(0x7160f0, { n: 0, thisEcx: true, calleeClean: false }); // 6bc08a: call 0x7160f0
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6bc08f: cmp eax, edi
        if (R.zf) { pc = 0x6bc09e; continue; } // 6bc091: je 0x6bc09e
        pc = 0x6bc093; continue;
      case 0x6bc093:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bc093: mov cl, byte ptr [eax + 0x19]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6bc096: test cl, cl
        if (!R.cL) { pc = 0x6bcbb0; continue; } // 6bc098: jge 0x6bcbb0
        pc = 0x6bc09e; continue;
      case 0x6bc09e:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bc09e: mov dl, byte ptr [esi + 0x27]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6bc0a1: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6bc0a3: sete al
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bc0a6: mov byte ptr [esp + 0x15], al
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bc0aa: test al, al
        R.eax = (R.m.u32(((R.ebp + 0x4792) | 0) >>> 0)) | 0; // 6bc0ac: mov eax, dword ptr [ebp + 0x4792]
        if (!R.zf) { pc = 0x6bc127; continue; } // 6bc0b2: jne 0x6bc127
        pc = 0x6bc0b4; continue;
      case 0x6bc0b4:
        R.ecx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6bc0b4: mov ecx, dword ptr [eax + 0x20]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 6bc0b7: mov dword ptr [esp + 0x34], ecx
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6bc0bb: mov ecx, dword ptr [eax + 0x1c]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.ecx >>> 0)); // 6bc0be: mov dword ptr [esp + 0x38], ecx
        pc = 0x6bc0c2; continue;
      case 0x6bc0c2:
        R.edx = (((R.esp + 0x12) | 0)) | 0; // 6bc0c2: lea edx, [esp + 0x12]
        R.push(0x1); // 6bc0c6: push 1
        R.eax = (((R.esp + 0x17) | 0)) | 0; // 6bc0c8: lea eax, [esp + 0x17]
        R.push((R.edx >>> 0)); // 6bc0cc: push edx
        R.push((R.eax >>> 0)); // 6bc0cd: push eax
        R.push((R.esi >>> 0)); // 6bc0ce: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 6bc0cf: mov ecx, ebp
        R.call(0x6c2be0, { n: 4, thisEcx: true, calleeClean: true }); // 6bc0d1: call 0x6c2be0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bc0d6: mov cl, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6bc0da: mov al, cl
        R.edx = ((R.edx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6bc0dc: mov dl, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 6bc0de: sub al, 2
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bc0e0: inc dl
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6bc0e2: cmp al, dl
        R.m.w8(((R.esp + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bc0e4: mov byte ptr [esp + 0x40], al
        if (!R.cLE) { pc = 0x6bcbac; continue; } // 6bc0e8: jg 0x6bcbac
        pc = 0x6bc0ee; continue;
      case 0x6bc0ee:
        R.esi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bc0ee: movsx esi, cl
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bc0f1: movsx edx, al
        R.esi = (R.sub((R.esi >>> 0), 0x2, 32)) | 0; // 6bc0f4: sub esi, 2
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 6bc0f7: mov dword ptr [esp + 0x24], edx
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 6bc0fb: cmp edx, esi
        if (R.zf) { pc = 0x6bc10f; continue; } // 6bc0fd: je 0x6bc10f
        pc = 0x6bc0ff; continue;
      case 0x6bc0ff:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bc0ff: test al, al
        if (R.cL) { pc = 0x6bcb9a; continue; } // 6bc101: jl 0x6bcb9a
        pc = 0x6bc107; continue;
      case 0x6bc107:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6bc107: cmp al, 0xb
        if (!R.cLE) { pc = 0x6bcb9a; continue; } // 6bc109: jg 0x6bcb9a
        pc = 0x6bc10f; continue;
      case 0x6bc10f:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bc10f: mov bl, byte ptr [esp + 0x13]
        R.edx = ((R.edx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6bc113: mov dl, bl
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6bc115: dec dl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bc117: inc bl
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6bc119: cmp dl, bl
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6bc11b: mov byte ptr [esp + 0x20], dl
        if (!R.cLE) { pc = 0x6bcb9a; continue; } // 6bc11f: jg 0x6bcb9a
        pc = 0x6bc125; continue;
      case 0x6bc125:
        pc = 0x6bc13f; continue; // 6bc125: jmp 0x6bc13f
      case 0x6bc127:
        R.edx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6bc127: mov edx, dword ptr [eax + 0x1c]
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6bc12a: mov eax, dword ptr [eax + 0x20]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 6bc12d: mov dword ptr [esp + 0x34], edx
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 6bc131: mov dword ptr [esp + 0x38], eax
        pc = 0x6bc0c2; continue; // 6bc135: jmp 0x6bc0c2
      case 0x6bc137:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bc137: mov dl, byte ptr [esp + 0x20]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bc13b: mov cl, byte ptr [esp + 0x12]
        pc = 0x6bc13f; continue;
      case 0x6bc13f:
        R.esi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bc13f: movsx esi, cl
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6bc142: mov ecx, dword ptr [esp + 0x24]
        R.eax = (((R.esi + -0x2) | 0)) | 0; // 6bc146: lea eax, [esi - 2]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6bc149: cmp ecx, eax
        if (!R.zf) { pc = 0x6bc595; continue; } // 6bc14b: jne 0x6bc595
        pc = 0x6bc151; continue;
      case 0x6bc151:
        R.ecx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bc151: movsx ecx, byte ptr [esp + 0x13]
        R.edx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bc156: movsx edx, dl
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 6bc159: dec ecx
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 6bc15a: cmp edx, ecx
        if (!R.zf) { pc = 0x6bc586; continue; } // 6bc15c: jne 0x6bc586
        pc = 0x6bc162; continue;
      case 0x6bc162:
        R.ecx = (R.m.u32(((R.ebp + 0xf582) | 0) >>> 0)) | 0; // 6bc162: mov ecx, dword ptr [ebp + 0xf582]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6bc168: test ecx, ecx
        if (R.zf) { pc = 0x6bc586; continue; } // 6bc16a: je 0x6bc586
        pc = 0x6bc170; continue;
      case 0x6bc170:
        R.eax = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 6bc170: mov eax, dword ptr [esp + 0x68]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bc174: mov dl, byte ptr [eax + 0x103]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bc17a: mov al, byte ptr [eax + 0x102]
        R.m.w8(((R.esp + 0x48) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6bc180: mov byte ptr [esp + 0x48], dl
        R.m.w8(((R.esp + 0x4c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bc184: mov byte ptr [esp + 0x4c], al
        R.edx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 6bc188: mov edx, dword ptr [esp + 0x48]
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 6bc18c: mov eax, dword ptr [esp + 0x4c]
        R.push((R.edx >>> 0)); // 6bc190: push edx
        R.push((R.eax >>> 0)); // 6bc191: push eax
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6bc192: call 0x6f09b0
        R.fcom(R.st[0], 2.0); R.fpop(); // 6bc197: fcomp qword ptr [0x968950]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6bc19d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6bc19f: test ah, 0x41
        if (R.zf) { pc = 0x6bc586; continue; } // 6bc1a2: je 0x6bc586
        pc = 0x6bc1a8; continue;
      case 0x6bc1a8:
        R.esi = (R.m.u32(((R.ebp + 0xf582) | 0) >>> 0)) | 0; // 6bc1a8: mov esi, dword ptr [ebp + 0xf582]
        R.ecx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bc1ae: movsx ecx, byte ptr [esp + 0x13]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bc1b3: mov bl, byte ptr [esi + 0x102]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bc1b9: movsx eax, bl
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6bc1bc: sub eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 6bc1be: cdq 
        R.ecx = ((R.eax >>> 0)) | 0; // 6bc1bf: mov ecx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bc1c1: mov al, byte ptr [esi + 0x103]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6bc1c7: xor ecx, edx
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bc1c9: mov byte ptr [esp + 0x17], al
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6bc1cd: sub ecx, edx
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bc1cf: movsx edx, byte ptr [esp + 0x12]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bc1d4: movsx eax, al
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6bc1d7: sub eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6bc1d9: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6bc1da: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6bc1dc: sub eax, edx
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6bc1de: test cl, cl
        if (R.cL) { pc = 0x6bc207; continue; } // 6bc1e0: jl 0x6bc207
        pc = 0x6bc1e2; continue;
      case 0x6bc1e2:
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 6bc1e2: cmp cl, 8
        if (!R.cLE) { pc = 0x6bc207; continue; } // 6bc1e5: jg 0x6bc207
        pc = 0x6bc1e7; continue;
      case 0x6bc1e7:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bc1e7: test al, al
        if (R.cL) { pc = 0x6bc207; continue; } // 6bc1e9: jl 0x6bc207
        pc = 0x6bc1eb; continue;
      case 0x6bc1eb:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6bc1eb: cmp al, 0xb
        if (!R.cLE) { pc = 0x6bc207; continue; } // 6bc1ed: jg 0x6bc207
        pc = 0x6bc1ef; continue;
      case 0x6bc1ef:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bc1ef: movsx eax, al
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bc1f2: movsx ecx, cl
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6bc1f5: lea eax, [eax + eax*8]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6bc1f8: add eax, ecx
        R.fpush(R.f32(((R.eax * 4 + 0xa15e44) | 0))); // 6bc1fa: fld dword ptr [eax*4 + 0xa15e44]
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 6bc201: fstp dword ptr [esp + 0x1c]
        pc = 0x6bc20f; continue; // 6bc205: jmp 0x6bc20f
      case 0x6bc207:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x447a0000); // 6bc207: mov dword ptr [esp + 0x1c], 0x447a0000
        pc = 0x6bc20f; continue;
      case 0x6bc20f:
        R.ecx = (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bc20f: movsx ecx, byte ptr [esp + 0x15]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bc214: mov dl, byte ptr [esp + 0x17]
        R.m.w8(((R.esp + 0x54) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6bc218: mov byte ptr [esp + 0x54], bl
        R.eax = (((R.ecx * 8) | 0)) | 0; // 6bc21c: lea eax, [ecx*8]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6bc223: xor bl, bl
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6bc225: sub eax, ecx
        R.m.w8(((R.esp + 0x50) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6bc227: mov byte ptr [esp + 0x50], dl
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6bc22b: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6bc22e: sub eax, ecx
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6bc230: mov byte ptr [esp + 0x17], bl
        R.edi = (0x14) | 0; // 6bc234: mov edi, 0x14
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6bc239: lea eax, [eax + eax*4]
        R.esi = (((R.ebp + R.eax * 8 + 0x4796) | 0)) | 0; // 6bc23c: lea esi, [ebp + eax*8 + 0x4796]
        pc = 0x6bc243; continue;
      case 0x6bc243:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bc243: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bc246: test al, al
        if (R.cL) { pc = 0x6bc28b; continue; } // 6bc248: jl 0x6bc28b
        pc = 0x6bc24a; continue;
      case 0x6bc24a:
        R.ecx = ((R.esi >>> 0)) | 0; // 6bc24a: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6bc24c: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6bc251: cmp ax, 1
        if (R.zf) { pc = 0x6bc28b; continue; } // 6bc255: je 0x6bc28b
        pc = 0x6bc257; continue;
      case 0x6bc257:
        R.ecx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 6bc257: mov ecx, dword ptr [esp + 0x50]
        R.edx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 6bc25b: mov edx, dword ptr [esp + 0x54]
        R.push((R.ecx >>> 0)); // 6bc25f: push ecx
        R.push((R.edx >>> 0)); // 6bc260: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 6bc261: mov ecx, esi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6bc263: call 0x6f09b0
        R.fcom(R.st[0], 0.0); // 6bc268: fcom qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6bc26e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6bc270: test ah, 0x40
        if (R.zf) { pc = 0x6bc27c; continue; } // 6bc273: je 0x6bc27c
        pc = 0x6bc275; continue;
      case 0x6bc275:
        R.fpop(); // 6bc275: fstp st(0)
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 6bc277: add bl, 3
        pc = 0x6bc28b; continue; // 6bc27a: jmp 0x6bc28b
      case 0x6bc27c:
        R.fcom(R.st[0], 1.5); R.fpop(); // 6bc27c: fcomp qword ptr [0x968940]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6bc282: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6bc284: test ah, 0x41
        if (R.zf) { pc = 0x6bc28b; continue; } // 6bc287: je 0x6bc28b
        pc = 0x6bc289; continue;
      case 0x6bc289:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bc289: inc bl
        pc = 0x6bc28b; continue;
      case 0x6bc28b:
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6bc28b: add esi, 0x1be
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 6bc291: dec edi
        if (!R.zf) { pc = 0x6bc243; continue; } // 6bc292: jne 0x6bc243
        pc = 0x6bc294; continue;
      case 0x6bc294:
        R.edi = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 6bc294: mov edi, dword ptr [esp + 0x68]
        R.esi = (R.m.u32(((R.ebp + 0xf582) | 0) >>> 0)) | 0; // 6bc298: mov esi, dword ptr [ebp + 0xf582]
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6bc29e: mov byte ptr [esp + 0x17], bl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bc2a2: mov al, byte ptr [edi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bc2a5: test al, al
        R.eax = (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bc2a7: movsx eax, byte ptr [esi + 0x102]
        if (!R.zf) { pc = 0x6bc2eb; continue; } // 6bc2ae: jne 0x6bc2eb
        pc = 0x6bc2b0; continue;
      case 0x6bc2b0:
        R.eax = (R.sub((R.eax >>> 0), 0x4, 32)) | 0; // 6bc2b0: sub eax, 4
        R.edx = R.eax < 0 ? -1 : 0; // 6bc2b3: cdq 
        R.ecx = ((R.eax >>> 0)) | 0; // 6bc2b4: mov ecx, eax
        R.eax = (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bc2b6: movsx eax, byte ptr [esi + 0x103]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6bc2bd: xor ecx, edx
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6bc2bf: sub ecx, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6bc2c1: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6bc2c2: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6bc2c4: sub eax, edx
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6bc2c6: test cl, cl
        if (R.cL) { pc = 0x6bc329; continue; } // 6bc2c8: jl 0x6bc329
        pc = 0x6bc2ca; continue;
      case 0x6bc2ca:
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 6bc2ca: cmp cl, 8
        if (!R.cLE) { pc = 0x6bc329; continue; } // 6bc2cd: jg 0x6bc329
        pc = 0x6bc2cf; continue;
      case 0x6bc2cf:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bc2cf: test al, al
        if (R.cL) { pc = 0x6bc329; continue; } // 6bc2d1: jl 0x6bc329
        pc = 0x6bc2d3; continue;
      case 0x6bc2d3:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6bc2d3: cmp al, 0xb
        if (!R.cLE) { pc = 0x6bc329; continue; } // 6bc2d5: jg 0x6bc329
        pc = 0x6bc2d7; continue;
      case 0x6bc2d7:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bc2d7: movsx eax, al
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bc2da: movsx ecx, cl
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6bc2dd: lea eax, [eax + eax*8]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6bc2e0: add eax, ecx
        R.fpush(R.f32(((R.eax * 4 + 0xa15e44) | 0))); // 6bc2e2: fld dword ptr [eax*4 + 0xa15e44]
        pc = 0x6bc32f; continue; // 6bc2e9: jmp 0x6bc32f
      case 0x6bc2eb:
        R.eax = (R.sub((R.eax >>> 0), 0x4, 32)) | 0; // 6bc2eb: sub eax, 4
        R.edx = R.eax < 0 ? -1 : 0; // 6bc2ee: cdq 
        R.ecx = ((R.eax >>> 0)) | 0; // 6bc2ef: mov ecx, eax
        R.eax = (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bc2f1: movsx eax, byte ptr [esi + 0x103]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6bc2f8: xor ecx, edx
        R.eax = (R.sub((R.eax >>> 0), 0xb, 32)) | 0; // 6bc2fa: sub eax, 0xb
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6bc2fd: sub ecx, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6bc2ff: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6bc300: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6bc302: sub eax, edx
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6bc304: test cl, cl
        if (R.cL) { pc = 0x6bc329; continue; } // 6bc306: jl 0x6bc329
        pc = 0x6bc308; continue;
      case 0x6bc308:
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 6bc308: cmp cl, 8
        if (!R.cLE) { pc = 0x6bc329; continue; } // 6bc30b: jg 0x6bc329
        pc = 0x6bc30d; continue;
      case 0x6bc30d:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bc30d: test al, al
        if (R.cL) { pc = 0x6bc329; continue; } // 6bc30f: jl 0x6bc329
        pc = 0x6bc311; continue;
      case 0x6bc311:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6bc311: cmp al, 0xb
        if (!R.cLE) { pc = 0x6bc329; continue; } // 6bc313: jg 0x6bc329
        pc = 0x6bc315; continue;
      case 0x6bc315:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bc315: movsx eax, al
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6bc318: lea edx, [eax + eax*8]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bc31b: movsx eax, cl
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bc31e: add edx, eax
        R.fpush(R.f32(((R.edx * 4 + 0xa15e44) | 0))); // 6bc320: fld dword ptr [edx*4 + 0xa15e44]
        pc = 0x6bc32f; continue; // 6bc327: jmp 0x6bc32f
      case 0x6bc329:
        R.fpush(1000.0); // 6bc329: fld dword ptr [0x96d2dc]
        pc = 0x6bc32f; continue;
      case 0x6bc32f:
        R.st[0] = R.st[0] + 5.0; // 6bc32f: fadd dword ptr [0x968990]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x101) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bc335: mov bl, byte ptr [esi + 0x101]
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 6bc33b: cmp bl, 3
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6bc33e: mov byte ptr [esp + 0x16], bl
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 6bc342: fstp dword ptr [esp + 0x18]
        if (R.zf) { pc = 0x6bcb7a; continue; } // 6bc346: je 0x6bcb7a
        pc = 0x6bc34c; continue;
      case 0x6bc34c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x10a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bc34c: mov al, byte ptr [edi + 0x10a]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bc352: test al, al
        if (R.zf) { pc = 0x6bc385; continue; } // 6bc354: je 0x6bc385
        pc = 0x6bc356; continue;
      case 0x6bc356:
        R.ecx = ((R.esi >>> 0)) | 0; // 6bc356: mov ecx, esi
        R.call(0x70dfa0, { n: 0, thisEcx: true, calleeClean: false }); // 6bc358: call 0x70dfa0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bc35d: test al, al
        if (R.zf) { pc = 0x6bc385; continue; } // 6bc35f: je 0x6bc385
        pc = 0x6bc361; continue;
      case 0x6bc361:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bc361: mov al, byte ptr [esp + 0x15]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bc365: test al, al
        if (!R.zf) { pc = 0x6bc376; continue; } // 6bc367: jne 0x6bc376
        pc = 0x6bc369; continue;
      case 0x6bc369:
        R.sub(R.m.u8(((R.esp + 0x12) | 0) >>> 0), 0x6, 8); // 6bc369: cmp byte ptr [esp + 0x12], 6
        if (!R.cL) { pc = 0x6bcb7a; continue; } // 6bc36e: jge 0x6bcb7a
        pc = 0x6bc374; continue;
      case 0x6bc374:
        pc = 0x6bc385; continue; // 6bc374: jmp 0x6bc385
      case 0x6bc376:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6bc376: cmp al, 1
        if (!R.zf) { pc = 0x6bc385; continue; } // 6bc378: jne 0x6bc385
        pc = 0x6bc37a; continue;
      case 0x6bc37a:
        R.sub(R.m.u8(((R.esp + 0x12) | 0) >>> 0), 0x6, 8); // 6bc37a: cmp byte ptr [esp + 0x12], 6
        if (R.cL) { pc = 0x6bcb7a; continue; } // 6bc37f: jl 0x6bcb7a
        pc = 0x6bc385; continue;
      case 0x6bc385:
        R.ecx = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 6bc385: mov ecx, dword ptr [esp + 0x68]
        R.eax = (0x15) | 0; // 6bc389: mov eax, 0x15
        R.edx = (((R.m.u8(((R.ecx + 0x10a) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bc38e: movsx edx, byte ptr [ecx + 0x10a]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6bc395: sub eax, edx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6bc397: lea eax, [eax + eax*4]
        R.push((R.eax >>> 0)); // 6bc39a: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bc39b: call 0x90cfc0
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 6bc3a0: fld dword ptr [esp + 0x1c]
        R.fcom(R.st[0], 5.0); R.fpop(); // 6bc3a4: fcomp qword ptr [0x9688a0]
        R.edi = ((R.eax >>> 0)) | 0; // 6bc3aa: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6bc3ac: add esp, 4
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6bc3af: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6bc3b1: test ah, 1
        if (R.zf) { pc = 0x6bc3d7; continue; } // 6bc3b4: je 0x6bc3d7
        pc = 0x6bc3b6; continue;
      case 0x6bc3b6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x109) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bc3b6: mov al, byte ptr [esi + 0x109]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bc3bc: test al, al
        if (R.zf) { pc = 0x6bc3d7; continue; } // 6bc3be: je 0x6bc3d7
        pc = 0x6bc3c0; continue;
      case 0x6bc3c0:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6bc3c0: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 10.0; // 6bc3c4: fmul dword ptr [0x968a78]
        R.st[0] = 225.0 - R.st[0]; // 6bc3ca: fsubr dword ptr [0x96d2d8]
        R.ftol(); // 6bc3d0: call 0x945640
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6bc3d5: add edi, eax
        pc = 0x6bc3d7; continue;
      case 0x6bc3d7:
        R.push(0x1e); // 6bc3d7: push 0x1e
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bc3d9: call 0x90cfc0
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 6bc3de: mov dword ptr [esp + 0x40], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6bc3e2: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 6bc3e5: fild dword ptr [esp + 0x3c]
        R.fcom(R.st[0], R.f32(((R.esi + 0xb1) | 0))); R.fpop(); // 6bc3e9: fcomp dword ptr [esi + 0xb1]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6bc3ef: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6bc3f1: test ah, 1
        if (R.zf) { pc = 0x6bc430; continue; } // 6bc3f4: je 0x6bc430
        pc = 0x6bc3f6; continue;
      case 0x6bc3f6:
        R.push(0x1e); // 6bc3f6: push 0x1e
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bc3f8: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 6bc3fd: mov ecx, dword ptr [esp + 0x6c]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 6bc401: mov dword ptr [esp + 0x40], eax
        R.fpush(R.m.s32(((R.esp + 0x40) | 0) >>> 0)); // 6bc405: fild dword ptr [esp + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6bc409: add esp, 4
        R.fcom(R.st[0], R.f32(((R.ecx + 0xb1) | 0))); R.fpop(); // 6bc40c: fcomp dword ptr [ecx + 0xb1]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6bc412: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6bc414: test ah, 1
        if (R.zf) { pc = 0x6bc430; continue; } // 6bc417: je 0x6bc430
        pc = 0x6bc419; continue;
      case 0x6bc419:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6bc419: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 10.0; // 6bc41d: fmul dword ptr [0x968a78]
        R.st[0] = 225.0 - R.st[0]; // 6bc423: fsubr dword ptr [0x96d2d8]
        R.ftol(); // 6bc429: call 0x945640
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6bc42e: add edi, eax
        pc = 0x6bc430; continue;
      case 0x6bc430:
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6bc430: movsx cx, bl
        R.eax = ((R.ecx >>> 0)) | 0; // 6bc434: mov eax, ecx
        R.push((R.esi >>> 0)); // 6bc436: push esi
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 6bc437: neg eax
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 6bc439: shl eax, 2
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6bc43c: sub eax, ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 6bc43e: mov ecx, ebp
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6bc440: lea edx, [eax + eax*4]
        R.ebx = (((R.edi + R.edx * 4) | 0)) | 0; // 6bc443: lea ebx, [edi + edx*4]
        R.call(0x6cb780, { n: 1, thisEcx: true, calleeClean: true }); // 6bc446: call 0x6cb780
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bc44b: test al, al
        if (R.zf) { pc = 0x6bc467; continue; } // 6bc44d: je 0x6bc467
        pc = 0x6bc44f; continue;
      case 0x6bc44f:
        R.eax = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 6bc44f: mov eax, dword ptr [esp + 0x68]
        R.sub((R.esi >>> 0), R.m.u32(((R.eax + 0x1aa) | 0) >>> 0), 32); // 6bc453: cmp esi, dword ptr [eax + 0x1aa]
        if (R.zf) { pc = 0x6bcbba; continue; } // 6bc459: je 0x6bcbba
        pc = 0x6bc45f; continue;
      case 0x6bc45f:
        R.ebx = (R.add((R.ebx >>> 0), 0xaf, 32)) | 0; // 6bc45f: add ebx, 0xaf
        pc = 0x6bc48a; continue; // 6bc465: jmp 0x6bc48a
      case 0x6bc467:
        R.ecx = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 6bc467: mov ecx, dword ptr [esp + 0x68]
        R.sub((R.esi >>> 0), R.m.u32(((R.ecx + 0x1aa) | 0) >>> 0), 32); // 6bc46b: cmp esi, dword ptr [ecx + 0x1aa]
        if (!R.zf) { pc = 0x6bc48a; continue; } // 6bc471: jne 0x6bc48a
        pc = 0x6bc473; continue;
      case 0x6bc473:
        R.edx = (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bc473: movsx edx, byte ptr [esp + 0x16]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 6bc478: inc edx
        R.push((R.edx >>> 0)); // 6bc479: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bc47a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6bc47f: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6bc482: test eax, eax
        if (R.zf) { pc = 0x6bcbba; continue; } // 6bc484: je 0x6bcbba
        pc = 0x6bc48a; continue;
      case 0x6bc48a:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u8(((R.esi + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6bc48a: movzx ax, byte ptr [esi + 0xb]
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6bc48f: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x18) | 0)); // 6bc493: fmul dword ptr [esp + 0x18]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u8(((R.esi + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6bc497: movzx cx, byte ptr [esi + 0xa]
        R.st[0] = R.st[0] - 100.0; // 6bc49c: fsub dword ptr [0x968960]
        R.edi = ((R.edi & 0xffff0000) | (((((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6bc4a2: movsx di, byte ptr [esp + 0x17]
        R.eax = (((R.eax + R.ecx + 0x14) | 0)) | 0; // 6bc4a8: lea eax, [eax + ecx + 0x14]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6bc4ac: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 6bc4af: shl edx, 1
        R.ebp = ((R.edx >>> 0)) | 0; // 6bc4b1: mov ebp, edx
        R.ftol(); // 6bc4b3: call 0x945640
        R.ebp = (R.sub((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 6bc4b8: sub ebp, eax
        R.eax = ((R.edi >>> 0)) | 0; // 6bc4ba: mov eax, edi
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 6bc4bc: imul eax, edi
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 6bc4bf: imul eax, edi
        R.ecx = (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) << 16 >> 16)) | 0; // 6bc4c2: movsx ecx, word ptr [esi + 0x35]
        R.ebp = (R.sub((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 6bc4c6: sub ebp, eax
        R.eax = (0x51eb851f) | 0; // 6bc4c8: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6bc4cd: imul ecx
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6bc4cf: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bc4d1: mov cl, byte ptr [esi + 0x10]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 6bc4d4: mov dword ptr [esp + 0x3c], ecx
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 6bc4d8: fild dword ptr [esp + 0x3c]
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 6bc4dc: sar edx, 6
        R.edi = ((R.edx >>> 0)) | 0; // 6bc4df: mov edi, edx
        R.edx = (R.add((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 6bc4e1: add edx, ebp
        R.st[0] = R.st[0] * -7.5; // 6bc4e3: fmul qword ptr [0x96d2d0]
        R.edi = (R.shr((R.edi >>> 0), 0x1f, 32)) | 0; // 6bc4e9: shr edi, 0x1f
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 6bc4ec: add edi, edx
        R.ftol(); // 6bc4ee: call 0x945640
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 6bc4f3: fld dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x1c) | 0)); // 6bc4f7: fmul dword ptr [esp + 0x1c]
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6bc4fb: sub edi, eax
        R.st[0] = R.st[0] * 50.0; // 6bc4fd: fmul dword ptr [0x969560]
        R.ftol(); // 6bc503: call 0x945640
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6bc508: mov edx, dword ptr [esi + 0x69]
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6bc50b: sub edi, eax
        R.eax = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 6bc50d: mov eax, dword ptr [esp + 0x68]
        R.ebx = (R.add((R.ebx >>> 0), (R.edi >>> 0), 32)) | 0; // 6bc511: add ebx, edi
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 6bc513: mov ecx, dword ptr [eax + 0x69]
        R.eax = (R.m.u32(((R.ecx + 0x1a) | 0) >>> 0)) | 0; // 6bc516: mov eax, dword ptr [ecx + 0x1a]
        R.ecx = (R.m.u32(((R.edx + 0x1a) | 0) >>> 0)) | 0; // 6bc519: mov ecx, dword ptr [edx + 0x1a]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6bc51c: cmp eax, ecx
        if (!R.zf) { pc = 0x6bc529; continue; } // 6bc51e: jne 0x6bc529
        pc = 0x6bc520; continue;
      case 0x6bc520:
        R.ecx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6bc520: mov ecx, dword ptr [esi + 0x6d]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6bc523: mov ax, word ptr [ecx + 9]
        pc = 0x6bc553; continue; // 6bc527: jmp 0x6bc553
      case 0x6bc529:
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6bc529: mov ecx, dword ptr [esp + 0x34]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6bc52d: test ecx, ecx
        if (R.zf) { pc = 0x6bc54c; continue; } // 6bc52f: je 0x6bc54c
        pc = 0x6bc531; continue;
      case 0x6bc531:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6bc531: mov eax, dword ptr [esp + 0x38]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6bc535: test eax, eax
        if (R.zf) { pc = 0x6bc54c; continue; } // 6bc537: je 0x6bc54c
        pc = 0x6bc539; continue;
      case 0x6bc539:
        R.edx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 6bc539: mov edx, dword ptr [ecx + 0x53]
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 6bc53c: mov ecx, dword ptr [eax + 0x53]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 6bc53f: cmp edx, ecx
        if (!R.zf) { pc = 0x6bc54c; continue; } // 6bc541: jne 0x6bc54c
        pc = 0x6bc543; continue;
      case 0x6bc543:
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6bc543: mov eax, dword ptr [esi + 0x6d]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6bc546: mov ax, word ptr [eax + 0xb]
        pc = 0x6bc553; continue; // 6bc54a: jmp 0x6bc553
      case 0x6bc54c:
        R.ecx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6bc54c: mov ecx, dword ptr [esi + 0x6d]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0xd) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6bc54f: mov ax, word ptr [ecx + 0xd]
        pc = 0x6bc553; continue;
      case 0x6bc553:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6bc553: movsx ecx, ax
        R.eax = (0x51eb851f) | 0; // 6bc556: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6bc55b: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 6bc55d: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 6bc560: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6bc562: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bc565: add edx, eax
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6bc567: mov eax, dword ptr [esp + 0x28]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6bc56b: test eax, eax
        R.edx = (((R.ebx + R.edx + -0x32) | 0)) | 0; // 6bc56d: lea edx, [ebx + edx - 0x32]
        if (R.zf) { pc = 0x6bc57a; continue; } // 6bc571: je 0x6bc57a
        pc = 0x6bc573; continue;
      case 0x6bc573:
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x2c) | 0) >>> 0), 16); // 6bc573: cmp dx, word ptr [esp + 0x2c]
        if (R.cLE) { pc = 0x6bc582; continue; } // 6bc578: jle 0x6bc582
        pc = 0x6bc57a; continue;
      case 0x6bc57a:
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.esi >>> 0)); // 6bc57a: mov dword ptr [esp + 0x28], esi
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edx >>> 0)); // 6bc57e: mov dword ptr [esp + 0x2c], edx
        pc = 0x6bc582; continue;
      case 0x6bc582:
        R.ebp = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 6bc582: mov ebp, dword ptr [esp + 0x44]
        pc = 0x6bc586; continue;
      case 0x6bc586:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bc586: mov al, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bc58a: inc al
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bc58c: mov byte ptr [esp + 0x20], al
        pc = 0x6bcb7a; continue; // 6bc590: jmp 0x6bcb7a
      case 0x6bc595:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6bc595: test dl, dl
        if (R.cL) { pc = 0x6bcb7a; continue; } // 6bc597: jl 0x6bcb7a
        pc = 0x6bc59d; continue;
      case 0x6bc59d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bc59d: mov al, byte ptr [esp + 0x20]
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 6bc5a1: cmp al, 8
        if (!R.cLE) { pc = 0x6bcb7a; continue; } // 6bc5a3: jg 0x6bcb7a
        pc = 0x6bc5a9; continue;
      case 0x6bc5a9:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6bc5a9: mov edx, dword ptr [esp + 0x24]
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bc5ad: movsx edi, al
        R.ebx = (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bc5b0: movsx ebx, byte ptr [esp + 0x15]
        R.ecx = (((R.edi + R.edi * 2) | 0)) | 0; // 6bc5b5: lea ecx, [edi + edi*2]
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.ebx >>> 0)); // 6bc5b8: mov dword ptr [esp + 0x60], ebx
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 6bc5bc: lea eax, [edx + ecx*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6bc5bf: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6bc5c2: lea eax, [eax + eax*8]
        R.eax = (((R.ebp + R.eax * 2 + 0x215e) | 0)) | 0; // 6bc5c5: lea eax, [ebp + eax*2 + 0x215e]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 6bc5cc: mov dword ptr [esp + 0x3c], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + R.eax + 0x58) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bc5d0: mov cl, byte ptr [ebx + eax + 0x58]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6bc5d4: test cl, cl
        if (R.zf) { pc = 0x6bcb7a; continue; } // 6bc5d6: je 0x6bcb7a
        pc = 0x6bc5dc; continue;
      case 0x6bc5dc:
        R.ecx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bc5dc: movsx ecx, byte ptr [esp + 0x13]
        R.eax = ((R.edi >>> 0)) | 0; // 6bc5e1: mov eax, edi
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6bc5e3: sub eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 6bc5e5: cdq 
        R.ecx = ((R.eax >>> 0)) | 0; // 6bc5e6: mov ecx, eax
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6bc5e8: mov eax, dword ptr [esp + 0x24]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6bc5ec: xor ecx, edx
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 6bc5ee: sub eax, esi
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6bc5f0: sub ecx, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6bc5f2: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6bc5f3: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6bc5f5: sub eax, edx
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6bc5f7: test cl, cl
        if (R.cL) { pc = 0x6bc620; continue; } // 6bc5f9: jl 0x6bc620
        pc = 0x6bc5fb; continue;
      case 0x6bc5fb:
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 6bc5fb: cmp cl, 8
        if (!R.cLE) { pc = 0x6bc620; continue; } // 6bc5fe: jg 0x6bc620
        pc = 0x6bc600; continue;
      case 0x6bc600:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bc600: test al, al
        if (R.cL) { pc = 0x6bc620; continue; } // 6bc602: jl 0x6bc620
        pc = 0x6bc604; continue;
      case 0x6bc604:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6bc604: cmp al, 0xb
        if (!R.cLE) { pc = 0x6bc620; continue; } // 6bc606: jg 0x6bc620
        pc = 0x6bc608; continue;
      case 0x6bc608:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bc608: movsx eax, al
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6bc60b: lea edx, [eax + eax*8]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bc60e: movsx eax, cl
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bc611: add edx, eax
        R.fpush(R.f32(((R.edx * 4 + 0xa15e44) | 0))); // 6bc613: fld dword ptr [edx*4 + 0xa15e44]
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 6bc61a: fstp dword ptr [esp + 0x1c]
        pc = 0x6bc628; continue; // 6bc61e: jmp 0x6bc628
      case 0x6bc620:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x447a0000); // 6bc620: mov dword ptr [esp + 0x1c], 0x447a0000
        pc = 0x6bc628; continue;
      case 0x6bc628:
        R.eax = (((R.ebx * 8) | 0)) | 0; // 6bc628: lea eax, [ebx*8]
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x0); // 6bc62f: mov byte ptr [esp + 0x14], 0
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 6bc634: sub eax, ebx
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, 0x14); // 6bc636: mov dword ptr [esp + 0x30], 0x14
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6bc63e: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 6bc641: sub eax, ebx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6bc643: lea ecx, [eax + eax*4]
        R.esi = (((R.ebp + R.ecx * 8 + 0x4796) | 0)) | 0; // 6bc646: lea esi, [ebp + ecx*8 + 0x4796]
        pc = 0x6bc64d; continue;
      case 0x6bc64d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bc64d: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bc650: test al, al
        if (R.cL) { pc = 0x6bc6a0; continue; } // 6bc652: jl 0x6bc6a0
        pc = 0x6bc654; continue;
      case 0x6bc654:
        R.ecx = ((R.esi >>> 0)) | 0; // 6bc654: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6bc656: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6bc65b: cmp ax, 1
        if (R.zf) { pc = 0x6bc6a0; continue; } // 6bc65f: je 0x6bc6a0
        pc = 0x6bc661; continue;
      case 0x6bc661:
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 6bc661: mov edx, dword ptr [esp + 0x40]
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6bc665: mov eax, dword ptr [esp + 0x20]
        R.push((R.edx >>> 0)); // 6bc669: push edx
        R.push((R.eax >>> 0)); // 6bc66a: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 6bc66b: mov ecx, esi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6bc66d: call 0x6f09b0
        R.fcom(R.st[0], 0.0); // 6bc672: fcom qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6bc678: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6bc67a: test ah, 0x40
        if (R.zf) { pc = 0x6bc689; continue; } // 6bc67d: je 0x6bc689
        pc = 0x6bc67f; continue;
      case 0x6bc67f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bc67f: mov al, byte ptr [esp + 0x14]
        R.fpop(); // 6bc683: fstp st(0)
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 6bc685: add al, 3
        pc = 0x6bc69c; continue; // 6bc687: jmp 0x6bc69c
      case 0x6bc689:
        R.fcom(R.st[0], 1.5); R.fpop(); // 6bc689: fcomp qword ptr [0x968940]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6bc68f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6bc691: test ah, 0x41
        if (R.zf) { pc = 0x6bc6a0; continue; } // 6bc694: je 0x6bc6a0
        pc = 0x6bc696; continue;
      case 0x6bc696:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bc696: mov al, byte ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bc69a: inc al
        pc = 0x6bc69c; continue;
      case 0x6bc69c:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bc69c: mov byte ptr [esp + 0x14], al
        pc = 0x6bc6a0; continue;
      case 0x6bc6a0:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6bc6a0: mov eax, dword ptr [esp + 0x30]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6bc6a4: add esi, 0x1be
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6bc6aa: dec eax
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 6bc6ab: mov dword ptr [esp + 0x30], eax
        if (!R.zf) { pc = 0x6bc64d; continue; } // 6bc6af: jne 0x6bc64d
        pc = 0x6bc6b1; continue;
      case 0x6bc6b1:
        R.ecx = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 6bc6b1: mov ecx, dword ptr [esp + 0x68]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bc6b5: mov al, byte ptr [ecx + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bc6b8: test al, al
        R.eax = (((R.edi + -0x4) | 0)) | 0; // 6bc6ba: lea eax, [edi - 4]
        R.edx = R.eax < 0 ? -1 : 0; // 6bc6bd: cdq 
        R.ecx = ((R.eax >>> 0)) | 0; // 6bc6be: mov ecx, eax
        if (!R.zf) { pc = 0x6bc6f4; continue; } // 6bc6c0: jne 0x6bc6f4
        pc = 0x6bc6c2; continue;
      case 0x6bc6c2:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6bc6c2: mov eax, dword ptr [esp + 0x24]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6bc6c6: xor ecx, edx
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6bc6c8: sub ecx, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6bc6ca: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6bc6cb: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6bc6cd: sub eax, edx
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6bc6cf: test cl, cl
        if (R.cL) { pc = 0x6bc729; continue; } // 6bc6d1: jl 0x6bc729
        pc = 0x6bc6d3; continue;
      case 0x6bc6d3:
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 6bc6d3: cmp cl, 8
        if (!R.cLE) { pc = 0x6bc729; continue; } // 6bc6d6: jg 0x6bc729
        pc = 0x6bc6d8; continue;
      case 0x6bc6d8:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bc6d8: test al, al
        if (R.cL) { pc = 0x6bc729; continue; } // 6bc6da: jl 0x6bc729
        pc = 0x6bc6dc; continue;
      case 0x6bc6dc:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6bc6dc: cmp al, 0xb
        if (!R.cLE) { pc = 0x6bc729; continue; } // 6bc6de: jg 0x6bc729
        pc = 0x6bc6e0; continue;
      case 0x6bc6e0:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bc6e0: movsx eax, al
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6bc6e3: lea edx, [eax + eax*8]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bc6e6: movsx eax, cl
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bc6e9: add edx, eax
        R.fpush(R.f32(((R.edx * 4 + 0xa15e44) | 0))); // 6bc6eb: fld dword ptr [edx*4 + 0xa15e44]
        pc = 0x6bc72f; continue; // 6bc6f2: jmp 0x6bc72f
      case 0x6bc6f4:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6bc6f4: xor ecx, edx
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6bc6f6: sub ecx, edx
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6bc6f8: mov edx, dword ptr [esp + 0x24]
        R.eax = (((R.edx + -0xb) | 0)) | 0; // 6bc6fc: lea eax, [edx - 0xb]
        R.edx = R.eax < 0 ? -1 : 0; // 6bc6ff: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6bc700: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6bc702: sub eax, edx
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6bc704: test cl, cl
        if (R.cL) { pc = 0x6bc729; continue; } // 6bc706: jl 0x6bc729
        pc = 0x6bc708; continue;
      case 0x6bc708:
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 6bc708: cmp cl, 8
        if (!R.cLE) { pc = 0x6bc729; continue; } // 6bc70b: jg 0x6bc729
        pc = 0x6bc70d; continue;
      case 0x6bc70d:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bc70d: test al, al
        if (R.cL) { pc = 0x6bc729; continue; } // 6bc70f: jl 0x6bc729
        pc = 0x6bc711; continue;
      case 0x6bc711:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6bc711: cmp al, 0xb
        if (!R.cLE) { pc = 0x6bc729; continue; } // 6bc713: jg 0x6bc729
        pc = 0x6bc715; continue;
      case 0x6bc715:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bc715: movsx eax, al
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bc718: movsx ecx, cl
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6bc71b: lea eax, [eax + eax*8]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6bc71e: add eax, ecx
        R.fpush(R.f32(((R.eax * 4 + 0xa15e44) | 0))); // 6bc720: fld dword ptr [eax*4 + 0xa15e44]
        pc = 0x6bc72f; continue; // 6bc727: jmp 0x6bc72f
      case 0x6bc729:
        R.fpush(1000.0); // 6bc729: fld dword ptr [0x96d2dc]
        pc = 0x6bc72f; continue;
      case 0x6bc72f:
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 6bc72f: mov edx, dword ptr [esp + 0x3c]
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, 0x0); // 6bc733: mov byte ptr [esp + 0x17], 0
        R.st[0] = R.st[0] + 5.0; // 6bc738: fadd dword ptr [0x968990]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + R.edx + 0x58) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bc73e: mov al, byte ptr [ebx + edx + 0x58]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bc742: test al, al
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 6bc744: fstp dword ptr [esp + 0x18]
        if (R.cLE) { pc = 0x6bcb7a; continue; } // 6bc748: jle 0x6bcb7a
        pc = 0x6bc74e; continue;
      case 0x6bc74e:
        R.eax = (((R.ebx + R.ebx * 4) | 0)) | 0; // 6bc74e: lea eax, [ebx + ebx*4]
        R.ecx = (((R.ebx + R.eax * 2) | 0)) | 0; // 6bc751: lea ecx, [ebx + eax*2]
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.ecx >>> 0)); // 6bc754: mov dword ptr [esp + 0x58], ecx
        pc = 0x6bc758; continue;
      case 0x6bc758:
        R.edx = (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bc758: movsx edx, byte ptr [esp + 0x17]
        R.ecx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 6bc75d: mov ecx, dword ptr [esp + 0x58]
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 6bc761: mov eax, dword ptr [esp + 0x3c]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6bc765: add edx, ecx
        R.esi = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 6bc767: mov esi, dword ptr [eax + edx*4]
        R.eax = (R.m.u32(((R.ebp + 0xf582) | 0) >>> 0)) | 0; // 6bc76a: mov eax, dword ptr [ebp + 0xf582]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 6bc770: cmp esi, eax
        if (R.zf) { pc = 0x6bcb5c; continue; } // 6bc772: je 0x6bcb5c
        pc = 0x6bc778; continue;
      case 0x6bc778:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x101) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bc778: mov al, byte ptr [esi + 0x101]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6bc77e: cmp al, 3
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bc780: mov byte ptr [esp + 0x16], al
        if (R.zf) { pc = 0x6bcb5c; continue; } // 6bc784: je 0x6bcb5c
        pc = 0x6bc78a; continue;
      case 0x6bc78a:
        R.ebx = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 6bc78a: mov ebx, dword ptr [esp + 0x68]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x10a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bc78e: mov al, byte ptr [ebx + 0x10a]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bc794: test al, al
        if (R.zf) { pc = 0x6bc7c7; continue; } // 6bc796: je 0x6bc7c7
        pc = 0x6bc798; continue;
      case 0x6bc798:
        R.ecx = ((R.esi >>> 0)) | 0; // 6bc798: mov ecx, esi
        R.call(0x70dfa0, { n: 0, thisEcx: true, calleeClean: false }); // 6bc79a: call 0x70dfa0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bc79f: test al, al
        if (R.zf) { pc = 0x6bc7c7; continue; } // 6bc7a1: je 0x6bc7c7
        pc = 0x6bc7a3; continue;
      case 0x6bc7a3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bc7a3: mov al, byte ptr [esp + 0x15]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bc7a7: test al, al
        if (!R.zf) { pc = 0x6bc7b8; continue; } // 6bc7a9: jne 0x6bc7b8
        pc = 0x6bc7ab; continue;
      case 0x6bc7ab:
        R.sub(R.m.u8(((R.esp + 0x12) | 0) >>> 0), 0x6, 8); // 6bc7ab: cmp byte ptr [esp + 0x12], 6
        if (!R.cL) { pc = 0x6bcb5c; continue; } // 6bc7b0: jge 0x6bcb5c
        pc = 0x6bc7b6; continue;
      case 0x6bc7b6:
        pc = 0x6bc7c7; continue; // 6bc7b6: jmp 0x6bc7c7
      case 0x6bc7b8:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6bc7b8: cmp al, 1
        if (!R.zf) { pc = 0x6bc7c7; continue; } // 6bc7ba: jne 0x6bc7c7
        pc = 0x6bc7bc; continue;
      case 0x6bc7bc:
        R.sub(R.m.u8(((R.esp + 0x12) | 0) >>> 0), 0x6, 8); // 6bc7bc: cmp byte ptr [esp + 0x12], 6
        if (R.cL) { pc = 0x6bcb5c; continue; } // 6bc7c1: jl 0x6bcb5c
        pc = 0x6bc7c7; continue;
      case 0x6bc7c7:
        R.sub((R.esi >>> 0), R.m.u32(((R.ebp + 0xf582) | 0) >>> 0), 32); // 6bc7c7: cmp esi, dword ptr [ebp + 0xf582]
        if (R.zf) { pc = 0x6bc821; continue; } // 6bc7cd: je 0x6bc821
        pc = 0x6bc7cf; continue;
      case 0x6bc7cf:
        R.sub((R.esi >>> 0), R.m.u32(((R.ebp + 0xf57a) | 0) >>> 0), 32); // 6bc7cf: cmp esi, dword ptr [ebp + 0xf57a]
        if (R.zf) { pc = 0x6bc821; continue; } // 6bc7d5: je 0x6bc821
        pc = 0x6bc7d7; continue;
      case 0x6bc7d7:
        R.eax = (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bc7d7: movsx eax, byte ptr [ebx + 0x27]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6bc7db: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6bc7de: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bc7e1: sub ecx, eax
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 6bc7e3: lea ecx, [eax + ecx*4]
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 6bc7e6: add eax, ebp
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6bc7e8: lea edx, [ecx + ecx*4]
        R.ecx = (R.m.u32(((R.eax + R.edx * 2 + 0x9766) | 0) >>> 0)) | 0; // 6bc7eb: mov ecx, dword ptr [eax + edx*2 + 0x9766]
        R.logic(((R.ecx >>> 8) & 0xff) & 0x4, 8); // 6bc7f2: test ch, 4
        if (R.zf) { pc = 0x6bc812; continue; } // 6bc7f5: je 0x6bc812
        pc = 0x6bc7f7; continue;
      case 0x6bc7f7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x10a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bc7f7: mov al, byte ptr [ebx + 0x10a]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bc7fd: test al, al
        if (R.zf) { pc = 0x6bc812; continue; } // 6bc7ff: je 0x6bc812
        pc = 0x6bc801; continue;
      case 0x6bc801:
        R.ecx = ((R.esi >>> 0)) | 0; // 6bc801: mov ecx, esi
        R.call(0x715f30, { n: 0, thisEcx: true, calleeClean: false }); // 6bc803: call 0x715f30
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bc808: test al, al
        if (!R.cL) { pc = 0x6bcb5c; continue; } // 6bc80a: jge 0x6bcb5c
        pc = 0x6bc810; continue;
      case 0x6bc810:
        pc = 0x6bc821; continue; // 6bc810: jmp 0x6bc821
      case 0x6bc812:
        R.ecx = ((R.esi >>> 0)) | 0; // 6bc812: mov ecx, esi
        R.call(0x715f30, { n: 0, thisEcx: true, calleeClean: false }); // 6bc814: call 0x715f30
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bc819: test al, al
        if (!R.cLE) { pc = 0x6bcb5c; continue; } // 6bc81b: jg 0x6bcb5c
        pc = 0x6bc821; continue;
      case 0x6bc821:
        R.ecx = (((R.m.u8(((R.ebx + 0x10a) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bc821: movsx ecx, byte ptr [ebx + 0x10a]
        R.eax = (0x15) | 0; // 6bc828: mov eax, 0x15
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6bc82d: sub eax, ecx
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6bc82f: lea edx, [eax + eax*4]
        R.push((R.edx >>> 0)); // 6bc832: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bc833: call 0x90cfc0
        R.push(0x1e); // 6bc838: push 0x1e
        R.edi = ((R.eax >>> 0)) | 0; // 6bc83a: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bc83c: call 0x90cfc0
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 6bc841: mov dword ptr [esp + 0x38], eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6bc845: add esp, 8
        R.fpush(R.m.s32(((R.esp + 0x30) | 0) >>> 0)); // 6bc848: fild dword ptr [esp + 0x30]
        R.fcom(R.st[0], R.f32(((R.esi + 0xad) | 0))); R.fpop(); // 6bc84c: fcomp dword ptr [esi + 0xad]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6bc852: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6bc854: test ah, 1
        if (R.zf) { pc = 0x6bc88f; continue; } // 6bc857: je 0x6bc88f
        pc = 0x6bc859; continue;
      case 0x6bc859:
        R.push(0x1e); // 6bc859: push 0x1e
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bc85b: call 0x90cfc0
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6bc860: mov dword ptr [esp + 0x34], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6bc864: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x30) | 0) >>> 0)); // 6bc867: fild dword ptr [esp + 0x30]
        R.fcom(R.st[0], R.f32(((R.ebx + 0xad) | 0))); R.fpop(); // 6bc86b: fcomp dword ptr [ebx + 0xad]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6bc871: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6bc873: test ah, 1
        if (R.zf) { pc = 0x6bc88f; continue; } // 6bc876: je 0x6bc88f
        pc = 0x6bc878; continue;
      case 0x6bc878:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6bc878: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 10.0; // 6bc87c: fmul dword ptr [0x968a78]
        R.st[0] = 225.0 - R.st[0]; // 6bc882: fsubr dword ptr [0x96d2d8]
        R.ftol(); // 6bc888: call 0x945640
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6bc88d: add edi, eax
        pc = 0x6bc88f; continue;
      case 0x6bc88f:
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6bc88f: movsx cx, byte ptr [esp + 0x16]
        R.eax = ((R.ecx >>> 0)) | 0; // 6bc895: mov eax, ecx
        R.push((R.esi >>> 0)); // 6bc897: push esi
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 6bc898: neg eax
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 6bc89a: shl eax, 2
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6bc89d: sub eax, ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 6bc89f: mov ecx, ebp
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6bc8a1: lea eax, [eax + eax*4]
        R.edi = (((R.edi + R.eax * 4) | 0)) | 0; // 6bc8a4: lea edi, [edi + eax*4]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edi >>> 0)); // 6bc8a7: mov dword ptr [esp + 0x34], edi
        R.call(0x6cb780, { n: 1, thisEcx: true, calleeClean: true }); // 6bc8ab: call 0x6cb780
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bc8b0: test al, al
        R.eax = (R.m.u32(((R.ebx + 0x1aa) | 0) >>> 0)) | 0; // 6bc8b2: mov eax, dword ptr [ebx + 0x1aa]
        if (R.zf) { pc = 0x6bc8ca; continue; } // 6bc8b8: je 0x6bc8ca
        pc = 0x6bc8ba; continue;
      case 0x6bc8ba:
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 6bc8ba: cmp esi, eax
        if (R.zf) { pc = 0x6bcbba; continue; } // 6bc8bc: je 0x6bcbba
        pc = 0x6bc8c2; continue;
      case 0x6bc8c2:
        R.edi = (R.add((R.edi >>> 0), 0xaf, 32)) | 0; // 6bc8c2: add edi, 0xaf
        pc = 0x6bc8ff; continue; // 6bc8c8: jmp 0x6bc8ff
      case 0x6bc8ca:
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 6bc8ca: cmp esi, eax
        if (!R.zf) { pc = 0x6bc903; continue; } // 6bc8cc: jne 0x6bc903
        pc = 0x6bc8ce; continue;
      case 0x6bc8ce:
        R.ecx = (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bc8ce: movsx ecx, byte ptr [esp + 0x16]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 6bc8d3: inc ecx
        R.push((R.ecx >>> 0)); // 6bc8d4: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bc8d5: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6bc8da: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6bc8dd: test eax, eax
        if (!R.zf) { pc = 0x6bc903; continue; } // 6bc8df: jne 0x6bc903
        pc = 0x6bc8e1; continue;
      case 0x6bc8e1:
        R.ecx = ((R.esi >>> 0)) | 0; // 6bc8e1: mov ecx, esi
        R.call(0x7103c0, { n: 0, thisEcx: true, calleeClean: false }); // 6bc8e3: call 0x7103c0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bc8e8: test al, al
        if (!R.zf) { pc = 0x6bcbba; continue; } // 6bc8ea: jne 0x6bcbba
        pc = 0x6bc8f0; continue;
      case 0x6bc8f0:
        R.sub((R.esi >>> 0), R.m.u32(((R.ebp + 0xf57a) | 0) >>> 0), 32); // 6bc8f0: cmp esi, dword ptr [ebp + 0xf57a]
        if (R.zf) { pc = 0x6bcbba; continue; } // 6bc8f6: je 0x6bcbba
        pc = 0x6bc8fc; continue;
      case 0x6bc8fc:
        R.edi = (R.add((R.edi >>> 0), 0x14, 32)) | 0; // 6bc8fc: add edi, 0x14
        pc = 0x6bc8ff; continue;
      case 0x6bc8ff:
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edi >>> 0)); // 6bc8ff: mov dword ptr [esp + 0x30], edi
        pc = 0x6bc903; continue;
      case 0x6bc903:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u8(((R.esi + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6bc903: movzx dx, byte ptr [esi + 0xb]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u8(((R.esi + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6bc908: movzx ax, byte ptr [esi + 0xa]
        R.edi = ((R.edi & 0xffff0000) | (((((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6bc90d: movsx di, byte ptr [esp + 0x14]
        R.eax = (((R.edx + R.eax + 0xa) | 0)) | 0; // 6bc913: lea eax, [edx + eax + 0xa]
        R.edx = (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) << 16 >> 16)) | 0; // 6bc917: movsx edx, word ptr [esi + 0x35]
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.edx >>> 0)); // 6bc91b: mov dword ptr [esp + 0x5c], edx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6bc91f: lea ecx, [eax + eax*4]
        R.fpush(R.m.s32(((R.esp + 0x5c) | 0) >>> 0)); // 6bc922: fild dword ptr [esp + 0x5c]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 6bc926: shl ecx, 1
        R.ebx = ((R.ecx >>> 0)) | 0; // 6bc928: mov ebx, ecx
        R.st[0] = R.st[0] * 0.03; // 6bc92a: fmul qword ptr [0x96d2c8]
        R.st[0] = 180.0 - R.st[0]; // 6bc930: fsubr qword ptr [0x96d2a8]
        R.ftol(); // 6bc936: call 0x945640
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6bc93b: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x18) | 0)); // 6bc93f: fmul dword ptr [esp + 0x18]
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bc943: sub ebx, eax
        R.st[0] = R.st[0] - 100.0; // 6bc945: fsub dword ptr [0x968960]
        R.ftol(); // 6bc94b: call 0x945640
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bc950: sub ebx, eax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6bc952: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bc954: mov al, byte ptr [esi + 0x10]
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.eax >>> 0)); // 6bc957: mov dword ptr [esp + 0x5c], eax
        R.fpush(R.m.s32(((R.esp + 0x5c) | 0) >>> 0)); // 6bc95b: fild dword ptr [esp + 0x5c]
        R.st[0] = R.st[0] * -7.5; // 6bc95f: fmul qword ptr [0x96d2d0]
        R.ftol(); // 6bc965: call 0x945640
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 6bc96a: fld dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x1c) | 0)); // 6bc96e: fmul dword ptr [esp + 0x1c]
        R.ecx = ((R.edi >>> 0)) | 0; // 6bc972: mov ecx, edi
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bc974: sub ebx, eax
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 6bc976: imul ecx, edi
        R.st[0] = R.st[0] * 50.0; // 6bc979: fmul dword ptr [0x969560]
        R.ebx = (R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6bc97f: sub ebx, ecx
        R.ftol(); // 6bc981: call 0x945640
        R.edi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6bc986: mov edi, dword ptr [esp + 0x30]
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bc98a: sub ebx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bc98c: mov al, byte ptr [esi + 0x19]
        R.edi = (R.add((R.edi >>> 0), (R.ebx >>> 0), 32)) | 0; // 6bc98f: add edi, ebx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bc991: test al, al
        if (R.cL) { pc = 0x6bc9ad; continue; } // 6bc993: jl 0x6bc9ad
        pc = 0x6bc995; continue;
      case 0x6bc995:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6bc995: cmp al, 0xa
        if (!R.cLE) { pc = 0x6bc9ad; continue; } // 6bc997: jg 0x6bc9ad
        pc = 0x6bc999; continue;
      case 0x6bc999:
        R.edx = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bc999: movsx edx, byte ptr [esi + 0x27]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bc99d: movsx ecx, al
        R.edx = (R.m.u32(((R.ebp + R.edx * 4 + 0x8ebc) | 0) >>> 0)) | 0; // 6bc9a0: mov edx, dword ptr [ebp + edx*4 + 0x8ebc]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edx + R.ecx * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6bc9a7: mov cx, word ptr [edx + ecx*2]
        pc = 0x6bc9af; continue; // 6bc9ab: jmp 0x6bc9af
      case 0x6bc9ad:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6bc9ad: xor ecx, ecx
        pc = 0x6bc9af; continue;
      case 0x6bc9af:
        R.logic(((R.ecx >>> 0) & 0xff) & 0x20, 8); // 6bc9af: test cl, 0x20
        if (R.zf) { pc = 0x6bca13; continue; } // 6bc9b2: je 0x6bca13
        pc = 0x6bc9b4; continue;
      case 0x6bc9b4:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bc9b4: test al, al
        if (R.cL) { pc = 0x6bc9d0; continue; } // 6bc9b6: jl 0x6bc9d0
        pc = 0x6bc9b8; continue;
      case 0x6bc9b8:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6bc9b8: cmp al, 0xa
        if (!R.cLE) { pc = 0x6bc9d0; continue; } // 6bc9ba: jg 0x6bc9d0
        pc = 0x6bc9bc; continue;
      case 0x6bc9bc:
        R.ecx = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bc9bc: movsx ecx, byte ptr [esi + 0x27]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bc9c0: movsx edx, al
        R.ecx = (R.m.u32(((R.ebp + R.ecx * 4 + 0x8ebc) | 0) >>> 0)) | 0; // 6bc9c3: mov ecx, dword ptr [ebp + ecx*4 + 0x8ebc]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx + R.edx * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6bc9ca: mov cx, word ptr [ecx + edx*2]
        pc = 0x6bc9d2; continue; // 6bc9ce: jmp 0x6bc9d2
      case 0x6bc9d0:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6bc9d0: xor ecx, ecx
        pc = 0x6bc9d2; continue;
      case 0x6bc9d2:
        R.ecx = (R.logic((R.ecx >>> 0) & 0x800, 32)) | 0; // 6bc9d2: and ecx, 0x800
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 6bc9d8: test cx, cx
        if (!R.zf) { pc = 0x6bca13; continue; } // 6bc9db: jne 0x6bca13
        pc = 0x6bc9dd; continue;
      case 0x6bc9dd:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bc9dd: test al, al
        if (R.cL) { pc = 0x6bc9f9; continue; } // 6bc9df: jl 0x6bc9f9
        pc = 0x6bc9e1; continue;
      case 0x6bc9e1:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6bc9e1: cmp al, 0xa
        if (!R.cLE) { pc = 0x6bc9f9; continue; } // 6bc9e3: jg 0x6bc9f9
        pc = 0x6bc9e5; continue;
      case 0x6bc9e5:
        R.edx = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bc9e5: movsx edx, byte ptr [esi + 0x27]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bc9e9: movsx ecx, al
        R.edx = (R.m.u32(((R.ebp + R.edx * 4 + 0x8ebc) | 0) >>> 0)) | 0; // 6bc9ec: mov edx, dword ptr [ebp + edx*4 + 0x8ebc]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edx + R.ecx * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6bc9f3: mov cx, word ptr [edx + ecx*2]
        pc = 0x6bc9fb; continue; // 6bc9f7: jmp 0x6bc9fb
      case 0x6bc9f9:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6bc9f9: xor ecx, ecx
        pc = 0x6bc9fb; continue;
      case 0x6bc9fb:
        R.logic(((R.ecx >>> 0) & 0xff) & 0x80, 8); // 6bc9fb: test cl, 0x80
        if (!R.zf) { pc = 0x6bca13; continue; } // 6bc9fe: jne 0x6bca13
        pc = 0x6bca00; continue;
      case 0x6bca00:
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6bca00: mov eax, dword ptr [esi + 0x6d]
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.eax + 0x1a) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6bca03: movsx ax, byte ptr [eax + 0x1a]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6bca08: lea ecx, [eax + eax*4]
        R.edi = (((R.edi + R.ecx * 2) | 0)) | 0; // 6bca0b: lea edi, [edi + ecx*2]
        pc = 0x6bcae6; continue; // 6bca0e: jmp 0x6bcae6
      case 0x6bca13:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bca13: test al, al
        if (R.cL) { pc = 0x6bcad8; continue; } // 6bca15: jl 0x6bcad8
        pc = 0x6bca1b; continue;
      case 0x6bca1b:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6bca1b: cmp al, 0xa
        if (!R.cLE) { pc = 0x6bca39; continue; } // 6bca1d: jg 0x6bca39
        pc = 0x6bca1f; continue;
      case 0x6bca1f:
        R.edx = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bca1f: movsx edx, byte ptr [esi + 0x27]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bca23: movsx ecx, al
        R.edx = (R.m.u32(((R.ebp + R.edx * 4 + 0x8ebc) | 0) >>> 0)) | 0; // 6bca26: mov edx, dword ptr [ebp + edx*4 + 0x8ebc]
        R.sub(R.m.u16(((R.edx + R.ecx * 2) | 0) >>> 0), 0x140, 16); // 6bca2d: cmp word ptr [edx + ecx*2], 0x140
        if (R.zf) { pc = 0x6bcad8; continue; } // 6bca33: je 0x6bcad8
        pc = 0x6bca39; continue;
      case 0x6bca39:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bca39: test al, al
        if (R.cL) { pc = 0x6bcad8; continue; } // 6bca3b: jl 0x6bcad8
        pc = 0x6bca41; continue;
      case 0x6bca41:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6bca41: cmp al, 0xa
        if (!R.cLE) { pc = 0x6bca5b; continue; } // 6bca43: jg 0x6bca5b
        pc = 0x6bca45; continue;
      case 0x6bca45:
        R.ecx = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bca45: movsx ecx, byte ptr [esi + 0x27]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bca49: movsx edx, al
        R.ecx = (R.m.u32(((R.ebp + R.ecx * 4 + 0x8ebc) | 0) >>> 0)) | 0; // 6bca4c: mov ecx, dword ptr [ebp + ecx*4 + 0x8ebc]
        R.sub(R.m.u16(((R.ecx + R.edx * 2) | 0) >>> 0), 0x240, 16); // 6bca53: cmp word ptr [ecx + edx*2], 0x240
        if (R.zf) { pc = 0x6bcad8; continue; } // 6bca59: je 0x6bcad8
        pc = 0x6bca5b; continue;
      case 0x6bca5b:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bca5b: test al, al
        if (R.cL) { pc = 0x6bcad8; continue; } // 6bca5d: jl 0x6bcad8
        pc = 0x6bca5f; continue;
      case 0x6bca5f:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6bca5f: cmp al, 0xa
        if (!R.cLE) { pc = 0x6bca79; continue; } // 6bca61: jg 0x6bca79
        pc = 0x6bca63; continue;
      case 0x6bca63:
        R.edx = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bca63: movsx edx, byte ptr [esi + 0x27]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bca67: movsx ecx, al
        R.edx = (R.m.u32(((R.ebp + R.edx * 4 + 0x8ebc) | 0) >>> 0)) | 0; // 6bca6a: mov edx, dword ptr [ebp + edx*4 + 0x8ebc]
        R.sub(R.m.u16(((R.edx + R.ecx * 2) | 0) >>> 0), 0x440, 16); // 6bca71: cmp word ptr [edx + ecx*2], 0x440
        if (R.zf) { pc = 0x6bcad8; continue; } // 6bca77: je 0x6bcad8
        pc = 0x6bca79; continue;
      case 0x6bca79:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bca79: test al, al
        if (R.cL) { pc = 0x6bcad8; continue; } // 6bca7b: jl 0x6bcad8
        pc = 0x6bca7d; continue;
      case 0x6bca7d:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6bca7d: cmp al, 0xa
        if (!R.cLE) { pc = 0x6bca97; continue; } // 6bca7f: jg 0x6bca97
        pc = 0x6bca81; continue;
      case 0x6bca81:
        R.ecx = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bca81: movsx ecx, byte ptr [esi + 0x27]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bca85: movsx edx, al
        R.ecx = (R.m.u32(((R.ebp + R.ecx * 4 + 0x8ec4) | 0) >>> 0)) | 0; // 6bca88: mov ecx, dword ptr [ebp + ecx*4 + 0x8ec4]
        R.sub(R.m.u16(((R.ecx + R.edx * 2) | 0) >>> 0), 0x140, 16); // 6bca8f: cmp word ptr [ecx + edx*2], 0x140
        if (R.zf) { pc = 0x6bcad3; continue; } // 6bca95: je 0x6bcad3
        pc = 0x6bca97; continue;
      case 0x6bca97:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bca97: test al, al
        if (R.cL) { pc = 0x6bcad8; continue; } // 6bca99: jl 0x6bcad8
        pc = 0x6bca9b; continue;
      case 0x6bca9b:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6bca9b: cmp al, 0xa
        if (!R.cLE) { pc = 0x6bcab5; continue; } // 6bca9d: jg 0x6bcab5
        pc = 0x6bca9f; continue;
      case 0x6bca9f:
        R.edx = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bca9f: movsx edx, byte ptr [esi + 0x27]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bcaa3: movsx ecx, al
        R.edx = (R.m.u32(((R.ebp + R.edx * 4 + 0x8ec4) | 0) >>> 0)) | 0; // 6bcaa6: mov edx, dword ptr [ebp + edx*4 + 0x8ec4]
        R.sub(R.m.u16(((R.edx + R.ecx * 2) | 0) >>> 0), 0x240, 16); // 6bcaad: cmp word ptr [edx + ecx*2], 0x240
        if (R.zf) { pc = 0x6bcad3; continue; } // 6bcab3: je 0x6bcad3
        pc = 0x6bcab5; continue;
      case 0x6bcab5:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bcab5: test al, al
        if (R.cL) { pc = 0x6bcad8; continue; } // 6bcab7: jl 0x6bcad8
        pc = 0x6bcab9; continue;
      case 0x6bcab9:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6bcab9: cmp al, 0xa
        if (!R.cLE) { pc = 0x6bcad8; continue; } // 6bcabb: jg 0x6bcad8
        pc = 0x6bcabd; continue;
      case 0x6bcabd:
        R.ecx = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bcabd: movsx ecx, byte ptr [esi + 0x27]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bcac1: movsx edx, al
        R.eax = (R.m.u32(((R.ebp + R.ecx * 4 + 0x8ec4) | 0) >>> 0)) | 0; // 6bcac4: mov eax, dword ptr [ebp + ecx*4 + 0x8ec4]
        R.sub(R.m.u16(((R.eax + R.edx * 2) | 0) >>> 0), 0x440, 16); // 6bcacb: cmp word ptr [eax + edx*2], 0x440
        if (!R.zf) { pc = 0x6bcad8; continue; } // 6bcad1: jne 0x6bcad8
        pc = 0x6bcad3; continue;
      case 0x6bcad3:
        R.edi = (R.add((R.edi >>> 0), 0x7d, 32)) | 0; // 6bcad3: add edi, 0x7d
        pc = 0x6bcae6; continue; // 6bcad6: jmp 0x6bcae6
      case 0x6bcad8:
        R.ecx = ((R.esi >>> 0)) | 0; // 6bcad8: mov ecx, esi
        R.call(0x7163f0, { n: 0, thisEcx: true, calleeClean: false }); // 6bcada: call 0x7163f0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bcadf: test al, al
        if (R.zf) { pc = 0x6bcae6; continue; } // 6bcae1: je 0x6bcae6
        pc = 0x6bcae3; continue;
      case 0x6bcae3:
        R.edi = (R.add((R.edi >>> 0), 0x28, 32)) | 0; // 6bcae3: add edi, 0x28
        pc = 0x6bcae6; continue;
      case 0x6bcae6:
        R.edx = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 6bcae6: mov edx, dword ptr [esp + 0x68]
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6bcaea: mov ecx, dword ptr [esi + 0x69]
        R.eax = (R.m.u32(((R.edx + 0x69) | 0) >>> 0)) | 0; // 6bcaed: mov eax, dword ptr [edx + 0x69]
        R.edx = (R.m.u32(((R.eax + 0x1a) | 0) >>> 0)) | 0; // 6bcaf0: mov edx, dword ptr [eax + 0x1a]
        R.eax = (R.m.u32(((R.ecx + 0x1a) | 0) >>> 0)) | 0; // 6bcaf3: mov eax, dword ptr [ecx + 0x1a]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6bcaf6: cmp edx, eax
        if (!R.zf) { pc = 0x6bcb03; continue; } // 6bcaf8: jne 0x6bcb03
        pc = 0x6bcafa; continue;
      case 0x6bcafa:
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6bcafa: mov eax, dword ptr [esi + 0x6d]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6bcafd: mov ax, word ptr [eax + 9]
        pc = 0x6bcb2d; continue; // 6bcb01: jmp 0x6bcb2d
      case 0x6bcb03:
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6bcb03: mov ecx, dword ptr [esp + 0x34]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6bcb07: test ecx, ecx
        if (R.zf) { pc = 0x6bcb26; continue; } // 6bcb09: je 0x6bcb26
        pc = 0x6bcb0b; continue;
      case 0x6bcb0b:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6bcb0b: mov eax, dword ptr [esp + 0x38]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6bcb0f: test eax, eax
        if (R.zf) { pc = 0x6bcb26; continue; } // 6bcb11: je 0x6bcb26
        pc = 0x6bcb13; continue;
      case 0x6bcb13:
        R.ecx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 6bcb13: mov ecx, dword ptr [ecx + 0x53]
        R.edx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 6bcb16: mov edx, dword ptr [eax + 0x53]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 6bcb19: cmp ecx, edx
        if (!R.zf) { pc = 0x6bcb26; continue; } // 6bcb1b: jne 0x6bcb26
        pc = 0x6bcb1d; continue;
      case 0x6bcb1d:
        R.edx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6bcb1d: mov edx, dword ptr [esi + 0x6d]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6bcb20: mov ax, word ptr [edx + 0xb]
        pc = 0x6bcb2d; continue; // 6bcb24: jmp 0x6bcb2d
      case 0x6bcb26:
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6bcb26: mov eax, dword ptr [esi + 0x6d]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0xd) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6bcb29: mov ax, word ptr [eax + 0xd]
        pc = 0x6bcb2d; continue;
      case 0x6bcb2d:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6bcb2d: movsx ecx, ax
        R.eax = (0x51eb851f) | 0; // 6bcb30: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6bcb35: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 6bcb37: sar edx, 5
        R.ecx = ((R.edx >>> 0)) | 0; // 6bcb3a: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 6bcb3c: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6bcb3f: add edx, ecx
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6bcb41: mov ecx, dword ptr [esp + 0x28]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6bcb45: test ecx, ecx
        R.eax = (((R.edi + R.edx + -0x32) | 0)) | 0; // 6bcb47: lea eax, [edi + edx - 0x32]
        if (R.zf) { pc = 0x6bcb54; continue; } // 6bcb4b: je 0x6bcb54
        pc = 0x6bcb4d; continue;
      case 0x6bcb4d:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x2c) | 0) >>> 0), 16); // 6bcb4d: cmp ax, word ptr [esp + 0x2c]
        if (R.cLE) { pc = 0x6bcb5c; continue; } // 6bcb52: jle 0x6bcb5c
        pc = 0x6bcb54; continue;
      case 0x6bcb54:
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.esi >>> 0)); // 6bcb54: mov dword ptr [esp + 0x28], esi
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 6bcb58: mov dword ptr [esp + 0x2c], eax
        pc = 0x6bcb5c; continue;
      case 0x6bcb5c:
        R.edx = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 6bcb5c: mov edx, dword ptr [esp + 0x60]
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 6bcb60: mov ecx, dword ptr [esp + 0x3c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bcb64: mov al, byte ptr [esp + 0x17]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx + 0x58) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bcb68: mov bl, byte ptr [edx + ecx + 0x58]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bcb6c: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6bcb6e: cmp al, bl
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bcb70: mov byte ptr [esp + 0x17], al
        if (R.cL) { pc = 0x6bc758; continue; } // 6bcb74: jl 0x6bc758
        pc = 0x6bcb7a; continue;
      case 0x6bcb7a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bcb7a: mov al, byte ptr [esp + 0x20]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bcb7e: mov dl, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bcb82: inc al
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bcb84: inc dl
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6bcb86: cmp al, dl
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bcb88: mov byte ptr [esp + 0x20], al
        if (R.cLE) { pc = 0x6bc137; continue; } // 6bcb8c: jle 0x6bc137
        pc = 0x6bcb92; continue;
      case 0x6bcb92:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bcb92: mov al, byte ptr [esp + 0x40]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bcb96: mov cl, byte ptr [esp + 0x12]
        pc = 0x6bcb9a; continue;
      case 0x6bcb9a:
        R.edx = ((R.edx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6bcb9a: mov dl, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bcb9c: inc al
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6bcb9e: inc dl
        R.m.w8(((R.esp + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bcba0: mov byte ptr [esp + 0x40], al
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6bcba4: cmp al, dl
        if (R.cLE) { pc = 0x6bc0ee; continue; } // 6bcba6: jle 0x6bc0ee
        pc = 0x6bcbac; continue;
      case 0x6bcbac:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6bcbac: mov eax, dword ptr [esp + 0x28]
        pc = 0x6bcbb0; continue;
      case 0x6bcbb0:
        R.edi = (R.pop()) | 0; // 6bcbb0: pop edi
        R.esi = (R.pop()) | 0; // 6bcbb1: pop esi
        R.ebp = (R.pop()) | 0; // 6bcbb2: pop ebp
        R.ebx = (R.pop()) | 0; // 6bcbb3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 6bcbb4: add esp, 0x54
        return R.ret(1); // 6bcbb7: ret 4
      case 0x6bcbba:
        R.eax = ((R.esi >>> 0)) | 0; // 6bcbba: mov eax, esi
        R.edi = (R.pop()) | 0; // 6bcbbc: pop edi
        R.esi = (R.pop()) | 0; // 6bcbbd: pop esi
        R.ebp = (R.pop()) | 0; // 6bcbbe: pop ebp
        R.ebx = (R.pop()) | 0; // 6bcbbf: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 6bcbc0: add esp, 0x54
        return R.ret(1); // 6bcbc3: ret 4
      default: throw new Error(`f_6bc030: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
