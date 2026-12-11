// 0x6ceb90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b900=1, 5a8f60=0, 5cc7d0=0, 5e8290=9, 5fd210=1c, 5fd480=1c, 601070=2c, 6f09b0=2tcf, 897990=4tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6ceb90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6ceb90;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6ceb90:
        R.esp = (R.sub((R.esp >>> 0), 0x224, 32)) | 0; // 6ceb90: sub esp, 0x224
        R.push((R.ebx >>> 0)); // 6ceb96: push ebx
        R.push((R.ebp >>> 0)); // 6ceb97: push ebp
        R.push((R.esi >>> 0)); // 6ceb98: push esi
        R.ebp = ((R.ecx >>> 0)) | 0; // 6ceb99: mov ebp, ecx
        R.esi = (((R.m.u8(((R.esp + 0x234) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ceb9b: movsx esi, byte ptr [esp + 0x234]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6ceba3: xor edx, edx
        R.push((R.edi >>> 0)); // 6ceba5: push edi
        R.ecx = (((R.esi + R.esi * 4) | 0)) | 0; // 6ceba6: lea ecx, [esi + esi*4]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ebp >>> 0)); // 6ceba9: mov dword ptr [esp + 0x2c], ebp
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 6cebad: shl ecx, 2
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 6cebb0: mov dword ptr [esp + 0x18], edx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0xffffffff); // 6cebb4: mov dword ptr [esp + 0x1c], 0xffffffff
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 6cebbc: mov dword ptr [esp + 0x24], edx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.esi >>> 0)); // 6cebc0: mov dword ptr [esp + 0x28], esi
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ecx >>> 0)); // 6cebc4: mov dword ptr [esp + 0x30], ecx
        pc = 0x6cebd6; continue; // 6cebc8: jmp 0x6cebd6
      case 0x6cebca:
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6cebca: mov ecx, dword ptr [esp + 0x30]
        R.esi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6cebce: mov esi, dword ptr [esp + 0x28]
        R.ebp = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6cebd2: mov ebp, dword ptr [esp + 0x2c]
        pc = 0x6cebd6; continue;
      case 0x6cebd6:
        R.eax = (((R.ecx + R.edx) | 0)) | 0; // 6cebd6: lea eax, [ecx + edx]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x23c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cebd9: mov bl, byte ptr [esp + 0x23c]
        R.edi = (((R.eax * 8) | 0)) | 0; // 6cebe0: lea edi, [eax*8]
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6cebe7: sub edi, eax
        R.edi = (R.shl((R.edi >>> 0), 0x5, 32)) | 0; // 6cebe9: shl edi, 5
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6cebec: sub edi, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + R.edi * 2 + 0x47af) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cebee: mov al, byte ptr [ebp + edi*2 + 0x47af]
        R.sub(((R.ebx >>> 0) & 0xff), 0x5, 8); // 6cebf5: cmp bl, 5
        R.edi = (((R.ebp + R.edi * 2 + 0x4796) | 0)) | 0; // 6cebf8: lea edi, [ebp + edi*2 + 0x4796]
        if (!R.zf) { pc = 0x6cec1e; continue; } // 6cebff: jne 0x6cec1e
        pc = 0x6cec01; continue;
      case 0x6cec01:
        R.sub(R.m.u32(((R.esp + 0x240) | 0) >>> 0), 0x0, 32); // 6cec01: cmp dword ptr [esp + 0x240], 0
        if (R.zf) { pc = 0x6cec1e; continue; } // 6cec09: je 0x6cec1e
        pc = 0x6cec0b; continue;
      case 0x6cec0b:
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6cec0b: add ecx, edx
        R.edx = (R.m.u32(((R.esp + 0x240) | 0) >>> 0)) | 0; // 6cec0d: mov edx, dword ptr [esp + 0x240]
        R.sub(R.m.u8(((R.ecx + R.edx) | 0) >>> 0), 0x0, 8); // 6cec14: cmp byte ptr [ecx + edx], 0
        if (!R.zf) { pc = 0x6cf5c3; continue; } // 6cec18: jne 0x6cf5c3
        pc = 0x6cec1e; continue;
      case 0x6cec1e:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cec1e: test al, al
        if (R.cL) { pc = 0x6cf5c3; continue; } // 6cec20: jl 0x6cf5c3
        pc = 0x6cec26; continue;
      case 0x6cec26:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x238) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cec26: mov cl, byte ptr [esp + 0x238]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6cec2d: test cl, cl
        if (!R.zf) { pc = 0x6cec3e; continue; } // 6cec2f: jne 0x6cec3e
        pc = 0x6cec31; continue;
      case 0x6cec31:
        R.sub((R.edi >>> 0), R.m.u32(((R.ebp + 0xf59e) | 0) >>> 0), 32); // 6cec31: cmp edi, dword ptr [ebp + 0xf59e]
        if (R.zf) { pc = 0x6cec53; continue; } // 6cec37: je 0x6cec53
        pc = 0x6cec39; continue;
      case 0x6cec39:
        pc = 0x6cece4; continue; // 6cec39: jmp 0x6cece4
      case 0x6cec3e:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6cec3e: cmp cl, 1
        if (!R.zf) { pc = 0x6cece4; continue; } // 6cec41: jne 0x6cece4
        pc = 0x6cec47; continue;
      case 0x6cec47:
        R.sub((R.edi >>> 0), R.m.u32(((R.ebp + 0xf5a2) | 0) >>> 0), 32); // 6cec47: cmp edi, dword ptr [ebp + 0xf5a2]
        if (!R.zf) { pc = 0x6cece4; continue; } // 6cec4d: jne 0x6cece4
        pc = 0x6cec53; continue;
      case 0x6cec53:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 6cec53: cmp bl, 2
        if (R.zf) { pc = 0x6cf5c3; continue; } // 6cec56: je 0x6cf5c3
        pc = 0x6cec5c; continue;
      case 0x6cec5c:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 6cec5c: cmp bl, 1
        if (R.zf) { pc = 0x6cf5c3; continue; } // 6cec5f: je 0x6cf5c3
        pc = 0x6cec65; continue;
      case 0x6cec65:
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 6cec65: cmp bl, 3
        if (R.zf) { pc = 0x6cf5c3; continue; } // 6cec68: je 0x6cf5c3
        pc = 0x6cec6e; continue;
      case 0x6cec6e:
        R.sub(((R.ebx >>> 0) & 0xff), 0x8, 8); // 6cec6e: cmp bl, 8
        if (R.zf) { pc = 0x6cf5c3; continue; } // 6cec71: je 0x6cf5c3
        pc = 0x6cec77; continue;
      case 0x6cec77:
        R.sub(((R.ebx >>> 0) & 0xff), 0x6, 8); // 6cec77: cmp bl, 6
        if (R.zf) { pc = 0x6cec81; continue; } // 6cec7a: je 0x6cec81
        pc = 0x6cec7c; continue;
      case 0x6cec7c:
        R.sub(((R.ebx >>> 0) & 0xff), 0x7, 8); // 6cec7c: cmp bl, 7
        if (!R.zf) { pc = 0x6cece4; continue; } // 6cec7f: jne 0x6cece4
        pc = 0x6cec81; continue;
      case 0x6cec81:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x238) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cec81: mov dl, byte ptr [esp + 0x238]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cec88: mov cl, byte ptr [ebp + 0x8ea8]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cec8e: mov al, byte ptr [ebp + 0x8ea7]
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 6cec94: cmp dl, 1
        if (!R.zf) { pc = 0x6cecbc; continue; } // 6cec97: jne 0x6cecbc
        pc = 0x6cec99; continue;
      case 0x6cec99:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6cec99: cmp al, 2
        if (R.cL) { pc = 0x6cf5c3; continue; } // 6cec9b: jl 0x6cf5c3
        pc = 0x6ceca1; continue;
      case 0x6ceca1:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6ceca1: cmp al, 6
        if (!R.cLE) { pc = 0x6cf5c3; continue; } // 6ceca3: jg 0x6cf5c3
        pc = 0x6ceca9; continue;
      case 0x6ceca9:
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 6ceca9: cmp cl, 0xa
        if (R.cL) { pc = 0x6cf5c3; continue; } // 6cecac: jl 0x6cf5c3
        pc = 0x6cecb2; continue;
      case 0x6cecb2:
        R.sub(((R.ecx >>> 0) & 0xff), 0xb, 8); // 6cecb2: cmp cl, 0xb
        if (R.cLE) { pc = 0x6cecdd; continue; } // 6cecb5: jle 0x6cecdd
        pc = 0x6cecb7; continue;
      case 0x6cecb7:
        pc = 0x6cf5c3; continue; // 6cecb7: jmp 0x6cf5c3
      case 0x6cecbc:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6cecbc: cmp al, 2
        if (R.cL) { pc = 0x6cf5c3; continue; } // 6cecbe: jl 0x6cf5c3
        pc = 0x6cecc4; continue;
      case 0x6cecc4:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6cecc4: cmp al, 6
        if (!R.cLE) { pc = 0x6cf5c3; continue; } // 6cecc6: jg 0x6cf5c3
        pc = 0x6ceccc; continue;
      case 0x6ceccc:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6ceccc: test cl, cl
        if (R.cL) { pc = 0x6cf5c3; continue; } // 6cecce: jl 0x6cf5c3
        pc = 0x6cecd4; continue;
      case 0x6cecd4:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6cecd4: cmp cl, 1
        if (!R.cLE) { pc = 0x6cf5c3; continue; } // 6cecd7: jg 0x6cf5c3
        pc = 0x6cecdd; continue;
      case 0x6cecdd:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x238) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cecdd: mov cl, byte ptr [esp + 0x238]
        pc = 0x6cece4; continue;
      case 0x6cece4:
        R.sub(R.m.u8(((R.edi + 0x19) | 0) >>> 0), 0xa, 8); // 6cece4: cmp byte ptr [edi + 0x19], 0xa
        if (R.cLE) { pc = 0x6cecf3; continue; } // 6cece8: jle 0x6cecf3
        pc = 0x6cecea; continue;
      case 0x6cecea:
        R.m.w8(((R.edi + 0x19) | 0) >>> 0, 0xff); // 6cecea: mov byte ptr [edi + 0x19], 0xff
        pc = 0x6cf5c3; continue; // 6cecee: jmp 0x6cf5c3
      case 0x6cecf3:
        R.eax = (R.m.u32(((R.edi + 0x6d) | 0) >>> 0)) | 0; // 6cecf3: mov eax, dword ptr [edi + 0x6d]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6cecf6: test eax, eax
        if (!R.zf) { pc = 0x6ced03; continue; } // 6cecf8: jne 0x6ced03
        pc = 0x6cecfa; continue;
      case 0x6cecfa:
        R.m.w8(((R.edi + 0x19) | 0) >>> 0, 0xff); // 6cecfa: mov byte ptr [edi + 0x19], 0xff
        pc = 0x6cf5c3; continue; // 6cecfe: jmp 0x6cf5c3
      case 0x6ced03:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ced03: movsx eax, bl
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6ced06: dec eax
        R.sub((R.eax >>> 0), 0x7, 32); // 6ced07: cmp eax, 7
        if (!R.cBE) { pc = 0x6cf5fb; continue; } // 6ced0a: ja 0x6cf5fb
        pc = 0x6ced10; continue;
      case 0x6ced10:
        pc = [0x6ced17, 0x6ced39, 0x6ced5b, 0x6cefca, 0x6cf00d, 0x6cf1f4, 0x6cf1f4, 0x6cf58a][R.eax >>> 0]; continue; // 6ced10: jmp dword ptr [eax*4 + 0x6cf6e4]
      case 0x6ced17:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ced17: mov al, byte ptr [ebp + 0x8ea8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ced1d: mov cl, byte ptr [ebp + 0x8ea7]
        R.push((R.eax >>> 0)); // 6ced23: push eax
        R.push((R.ecx >>> 0)); // 6ced24: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 6ced25: mov ecx, edi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6ced27: call 0x6f09b0
        R.st[0] = R.st[0] + R.st[0]; // 6ced2c: fadd st(0), st(0)
        R.st[0] = R.f32(((R.edi + 0xdd) | 0)) - R.st[0]; // 6ced2e: fsubr dword ptr [edi + 0xdd]
        pc = 0x6cf5a5; continue; // 6ced34: jmp 0x6cf5a5
      case 0x6ced39:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ced39: mov dl, byte ptr [ebp + 0x8ea8]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ced3f: mov al, byte ptr [ebp + 0x8ea7]
        R.push((R.edx >>> 0)); // 6ced45: push edx
        R.push((R.eax >>> 0)); // 6ced46: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 6ced47: mov ecx, edi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6ced49: call 0x6f09b0
        R.st[0] = R.st[0] + R.st[0]; // 6ced4e: fadd st(0), st(0)
        R.st[0] = R.f32(((R.edi + 0xe9) | 0)) - R.st[0]; // 6ced50: fsubr dword ptr [edi + 0xe9]
        pc = 0x6cf5a5; continue; // 6ced56: jmp 0x6cf5a5
      case 0x6ced5b:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6ced5b: test cl, cl
        if (!R.zf) { pc = 0x6ced83; continue; } // 6ced5d: jne 0x6ced83
        pc = 0x6ced5f; continue;
      case 0x6ced5f:
        R.sub(R.m.u8(((R.ebp + 0x8ea7) | 0) >>> 0), 0x4, 8); // 6ced5f: cmp byte ptr [ebp + 0x8ea7], 4
        if (R.cL) { pc = 0x6ced91; continue; } // 6ced66: jl 0x6ced91
        pc = 0x6ced68; continue;
      case 0x6ced68:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ced68: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.ebp + 0x4792) | 0) >>> 0)) | 0; // 6ced6b: mov eax, dword ptr [ebp + 0x4792]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6ced71: test dl, dl
        if (R.zf) { pc = 0x6ceea8; continue; } // 6ced73: je 0x6ceea8
        pc = 0x6ced79; continue;
      case 0x6ced79:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ced79: mov bl, byte ptr [eax + 0x41]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6ced7c: xor ecx, ecx
        pc = 0x6ceead; continue; // 6ced7e: jmp 0x6ceead
      case 0x6ced83:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6ced83: cmp cl, 1
        if (!R.zf) { pc = 0x6ced68; continue; } // 6ced86: jne 0x6ced68
        pc = 0x6ced88; continue;
      case 0x6ced88:
        R.sub(R.m.u8(((R.ebp + 0x8ea7) | 0) >>> 0), 0x4, 8); // 6ced88: cmp byte ptr [ebp + 0x8ea7], 4
        if (R.cLE) { pc = 0x6ced68; continue; } // 6ced8f: jle 0x6ced68
        pc = 0x6ced91; continue;
      case 0x6ced91:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ced91: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.ebp + 0x4792) | 0) >>> 0)) | 0; // 6ced94: mov eax, dword ptr [ebp + 0x4792]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6ced9a: test dl, dl
        if (R.zf) { pc = 0x6ceda5; continue; } // 6ced9c: je 0x6ceda5
        pc = 0x6ced9e; continue;
      case 0x6ced9e:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ced9e: mov bl, byte ptr [eax + 0x41]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6ceda1: xor ecx, ecx
        pc = 0x6cedaa; continue; // 6ceda3: jmp 0x6cedaa
      case 0x6ceda5:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ceda5: mov bl, byte ptr [eax + 0x40]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6ceda8: xor ecx, ecx
        pc = 0x6cedaa; continue;
      case 0x6cedaa:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6cedaa: test bl, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6cedac: sete cl
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6cedaf: test dl, dl
        if (R.zf) { pc = 0x6cedb8; continue; } // 6cedb1: je 0x6cedb8
        pc = 0x6cedb3; continue;
      case 0x6cedb3:
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6cedb3: mov eax, dword ptr [eax + 0x20]
        pc = 0x6cedbb; continue; // 6cedb6: jmp 0x6cedbb
      case 0x6cedb8:
        R.eax = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6cedb8: mov eax, dword ptr [eax + 0x1c]
        pc = 0x6cedbb; continue;
      case 0x6cedbb:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cedbb: movsx ecx, cl
        R.push((R.ecx >>> 0)); // 6cedbe: push ecx
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6cedbf: mov ecx, dword ptr [0xde1d08]
        R.push(0x0); // 6cedc5: push 0
        R.push(0x2); // 6cedc7: push 2
        R.push((R.eax >>> 0)); // 6cedc9: push eax
        R.call(0x897990, { n: 4, thisEcx: true, calleeClean: true }); // 6cedca: call 0x897990
        R.sub(R.m.u32(((R.edi + 0x69) | 0) >>> 0), (R.eax >>> 0), 32); // 6cedcf: cmp dword ptr [edi + 0x69], eax
        if (!R.zf) { pc = 0x6cedde; continue; } // 6cedd2: jne 0x6cedde
        pc = 0x6cedd4; continue;
      case 0x6cedd4:
        R.esi = (0x2710) | 0; // 6cedd4: mov esi, 0x2710
        pc = 0x6cf5ac; continue; // 6cedd9: jmp 0x6cf5ac
      case 0x6cedde:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cedde: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.ebp + 0x4792) | 0) >>> 0)) | 0; // 6cede1: mov eax, dword ptr [ebp + 0x4792]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6cede7: test dl, dl
        if (R.zf) { pc = 0x6cedf2; continue; } // 6cede9: je 0x6cedf2
        pc = 0x6cedeb; continue;
      case 0x6cedeb:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cedeb: mov bl, byte ptr [eax + 0x41]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6cedee: xor ecx, ecx
        pc = 0x6cedf7; continue; // 6cedf0: jmp 0x6cedf7
      case 0x6cedf2:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cedf2: mov bl, byte ptr [eax + 0x40]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6cedf5: xor ecx, ecx
        pc = 0x6cedf7; continue;
      case 0x6cedf7:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6cedf7: test bl, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6cedf9: sete cl
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6cedfc: test dl, dl
        if (R.zf) { pc = 0x6cee05; continue; } // 6cedfe: je 0x6cee05
        pc = 0x6cee00; continue;
      case 0x6cee00:
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6cee00: mov eax, dword ptr [eax + 0x20]
        pc = 0x6cee08; continue; // 6cee03: jmp 0x6cee08
      case 0x6cee05:
        R.eax = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6cee05: mov eax, dword ptr [eax + 0x1c]
        pc = 0x6cee08; continue;
      case 0x6cee08:
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cee08: movsx edx, cl
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6cee0b: mov ecx, dword ptr [0xde1d08]
        R.push((R.edx >>> 0)); // 6cee11: push edx
        R.push(0x1); // 6cee12: push 1
        R.push(0x2); // 6cee14: push 2
        R.push((R.eax >>> 0)); // 6cee16: push eax
        R.call(0x897990, { n: 4, thisEcx: true, calleeClean: true }); // 6cee17: call 0x897990
        R.sub(R.m.u32(((R.edi + 0x69) | 0) >>> 0), (R.eax >>> 0), 32); // 6cee1c: cmp dword ptr [edi + 0x69], eax
        if (!R.zf) { pc = 0x6cee2b; continue; } // 6cee1f: jne 0x6cee2b
        pc = 0x6cee21; continue;
      case 0x6cee21:
        R.esi = (0x2328) | 0; // 6cee21: mov esi, 0x2328
        pc = 0x6cf5ac; continue; // 6cee26: jmp 0x6cf5ac
      case 0x6cee2b:
        R.fpush(R.f32(((R.edi + 0xad) | 0))); // 6cee2b: fld dword ptr [edi + 0xad]
        R.st[0] = R.st[0] * 0.5; // 6cee31: fmul dword ptr [0x968f18]
        R.st[0] = R.f32(((R.edi + 0x89) | 0)) - R.st[0]; // 6cee37: fsubr dword ptr [edi + 0x89]
        R.ftol(); // 6cee3d: call 0x945640
        R.esi = ((R.eax >>> 0)) | 0; // 6cee42: mov esi, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cee44: mov al, byte ptr [edi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cee47: test al, al
        if (R.cL) { pc = 0x6cee63; continue; } // 6cee49: jl 0x6cee63
        pc = 0x6cee4b; continue;
      case 0x6cee4b:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6cee4b: cmp al, 0xa
        if (!R.cLE) { pc = 0x6cee63; continue; } // 6cee4d: jg 0x6cee63
        pc = 0x6cee4f; continue;
      case 0x6cee4f:
        R.ecx = (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cee4f: movsx ecx, byte ptr [edi + 0x27]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cee53: movsx edx, al
        R.eax = (R.m.u32(((R.ebp + R.ecx * 4 + 0x8ebc) | 0) >>> 0)) | 0; // 6cee56: mov eax, dword ptr [ebp + ecx*4 + 0x8ebc]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.edx * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6cee5d: mov ax, word ptr [eax + edx*2]
        pc = 0x6cee65; continue; // 6cee61: jmp 0x6cee65
      case 0x6cee63:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6cee63: xor eax, eax
        pc = 0x6cee65; continue;
      case 0x6cee65:
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 6cee65: test al, 0x40
        if (R.zf) { pc = 0x6cf5ac; continue; } // 6cee67: je 0x6cf5ac
        pc = 0x6cee6d; continue;
      case 0x6cee6d:
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 6cee6d: test si, si
        if (R.cLE) { pc = 0x6cee8d; continue; } // 6cee70: jle 0x6cee8d
        pc = 0x6cee72; continue;
      case 0x6cee72:
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6cee72: movsx ecx, si
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 6cee75: mov dword ptr [esp + 0x14], ecx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6cee79: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.75; // 6cee7d: fmul qword ptr [0x969040]
        R.ftol(); // 6cee83: call 0x945640
        pc = 0x6cf5aa; continue; // 6cee88: jmp 0x6cf5aa
      case 0x6cee8d:
        R.edx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6cee8d: movsx edx, si
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 6cee90: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6cee94: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.25; // 6cee98: fmul qword ptr [0x968928]
        R.ftol(); // 6cee9e: call 0x945640
        pc = 0x6cf5aa; continue; // 6ceea3: jmp 0x6cf5aa
      case 0x6ceea8:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ceea8: mov bl, byte ptr [eax + 0x40]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6ceeab: xor ecx, ecx
        pc = 0x6ceead; continue;
      case 0x6ceead:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6ceead: test bl, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6ceeaf: sete cl
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6ceeb2: test dl, dl
        if (R.zf) { pc = 0x6ceebb; continue; } // 6ceeb4: je 0x6ceebb
        pc = 0x6ceeb6; continue;
      case 0x6ceeb6:
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6ceeb6: mov eax, dword ptr [eax + 0x20]
        pc = 0x6ceebe; continue; // 6ceeb9: jmp 0x6ceebe
      case 0x6ceebb:
        R.eax = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6ceebb: mov eax, dword ptr [eax + 0x1c]
        pc = 0x6ceebe; continue;
      case 0x6ceebe:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ceebe: movsx ecx, cl
        R.push((R.ecx >>> 0)); // 6ceec1: push ecx
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6ceec2: mov ecx, dword ptr [0xde1d08]
        R.push(0x0); // 6ceec8: push 0
        R.push(0x3); // 6ceeca: push 3
        R.push((R.eax >>> 0)); // 6ceecc: push eax
        R.call(0x897990, { n: 4, thisEcx: true, calleeClean: true }); // 6ceecd: call 0x897990
        R.sub(R.m.u32(((R.edi + 0x69) | 0) >>> 0), (R.eax >>> 0), 32); // 6ceed2: cmp dword ptr [edi + 0x69], eax
        if (!R.zf) { pc = 0x6ceef0; continue; } // 6ceed5: jne 0x6ceef0
        pc = 0x6ceed7; continue;
      case 0x6ceed7:
        R.push(0x3e8); // 6ceed7: push 0x3e8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ceedc: call 0x90cfc0
        R.esi = (0x2710) | 0; // 6ceee1: mov esi, 0x2710
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ceee6: add esp, 4
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 6ceee9: sub esi, eax
        pc = 0x6cf5ac; continue; // 6ceeeb: jmp 0x6cf5ac
      case 0x6ceef0:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ceef0: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.ebp + 0x4792) | 0) >>> 0)) | 0; // 6ceef3: mov eax, dword ptr [ebp + 0x4792]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6ceef9: test dl, dl
        if (R.zf) { pc = 0x6cef04; continue; } // 6ceefb: je 0x6cef04
        pc = 0x6ceefd; continue;
      case 0x6ceefd:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ceefd: mov bl, byte ptr [eax + 0x41]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6cef00: xor ecx, ecx
        pc = 0x6cef09; continue; // 6cef02: jmp 0x6cef09
      case 0x6cef04:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cef04: mov bl, byte ptr [eax + 0x40]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6cef07: xor ecx, ecx
        pc = 0x6cef09; continue;
      case 0x6cef09:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6cef09: test bl, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6cef0b: sete cl
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6cef0e: test dl, dl
        if (R.zf) { pc = 0x6cef17; continue; } // 6cef10: je 0x6cef17
        pc = 0x6cef12; continue;
      case 0x6cef12:
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6cef12: mov eax, dword ptr [eax + 0x20]
        pc = 0x6cef1a; continue; // 6cef15: jmp 0x6cef1a
      case 0x6cef17:
        R.eax = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6cef17: mov eax, dword ptr [eax + 0x1c]
        pc = 0x6cef1a; continue;
      case 0x6cef1a:
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cef1a: movsx edx, cl
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6cef1d: mov ecx, dword ptr [0xde1d08]
        R.push((R.edx >>> 0)); // 6cef23: push edx
        R.push(0x1); // 6cef24: push 1
        R.push(0x3); // 6cef26: push 3
        R.push((R.eax >>> 0)); // 6cef28: push eax
        R.call(0x897990, { n: 4, thisEcx: true, calleeClean: true }); // 6cef29: call 0x897990
        R.sub(R.m.u32(((R.edi + 0x69) | 0) >>> 0), (R.eax >>> 0), 32); // 6cef2e: cmp dword ptr [edi + 0x69], eax
        if (!R.zf) { pc = 0x6cef4d; continue; } // 6cef31: jne 0x6cef4d
        pc = 0x6cef33; continue;
      case 0x6cef33:
        R.push(0x1f4); // 6cef33: push 0x1f4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6cef38: call 0x90cfc0
        R.esi = ((R.eax >>> 0)) | 0; // 6cef3d: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6cef3f: add esp, 4
        R.esi = (R.add((R.esi >>> 0), 0x2328, 32)) | 0; // 6cef42: add esi, 0x2328
        pc = 0x6cf5ac; continue; // 6cef48: jmp 0x6cf5ac
      case 0x6cef4d:
        R.fpush(R.f32(((R.edi + 0xad) | 0))); // 6cef4d: fld dword ptr [edi + 0xad]
        R.st[0] = R.st[0] * 0.5; // 6cef53: fmul dword ptr [0x968f18]
        R.st[0] = R.f32(((R.edi + 0x89) | 0)) - R.st[0]; // 6cef59: fsubr dword ptr [edi + 0x89]
        R.ftol(); // 6cef5f: call 0x945640
        R.esi = ((R.eax >>> 0)) | 0; // 6cef64: mov esi, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cef66: mov al, byte ptr [edi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cef69: test al, al
        if (R.cL) { pc = 0x6cef85; continue; } // 6cef6b: jl 0x6cef85
        pc = 0x6cef6d; continue;
      case 0x6cef6d:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6cef6d: cmp al, 0xa
        if (!R.cLE) { pc = 0x6cef85; continue; } // 6cef6f: jg 0x6cef85
        pc = 0x6cef71; continue;
      case 0x6cef71:
        R.ecx = (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cef71: movsx ecx, byte ptr [edi + 0x27]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cef75: movsx edx, al
        R.eax = (R.m.u32(((R.ebp + R.ecx * 4 + 0x8ebc) | 0) >>> 0)) | 0; // 6cef78: mov eax, dword ptr [ebp + ecx*4 + 0x8ebc]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.edx * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6cef7f: mov ax, word ptr [eax + edx*2]
        pc = 0x6cef87; continue; // 6cef83: jmp 0x6cef87
      case 0x6cef85:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6cef85: xor eax, eax
        pc = 0x6cef87; continue;
      case 0x6cef87:
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 6cef87: test al, 0x40
        if (R.zf) { pc = 0x6cf5ac; continue; } // 6cef89: je 0x6cf5ac
        pc = 0x6cef8f; continue;
      case 0x6cef8f:
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 6cef8f: test si, si
        if (R.cLE) { pc = 0x6cefaf; continue; } // 6cef92: jle 0x6cefaf
        pc = 0x6cef94; continue;
      case 0x6cef94:
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6cef94: movsx ecx, si
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 6cef97: mov dword ptr [esp + 0x14], ecx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6cef9b: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.75; // 6cef9f: fmul qword ptr [0x969040]
        R.ftol(); // 6cefa5: call 0x945640
        pc = 0x6cf5aa; continue; // 6cefaa: jmp 0x6cf5aa
      case 0x6cefaf:
        R.edx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6cefaf: movsx edx, si
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 6cefb2: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6cefb6: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.25; // 6cefba: fmul qword ptr [0x968928]
        R.ftol(); // 6cefc0: call 0x945640
        pc = 0x6cf5aa; continue; // 6cefc5: jmp 0x6cf5aa
      case 0x6cefca:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cefca: mov al, byte ptr [edi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cefcd: test al, al
        if (R.cL) { pc = 0x6ceff9; continue; } // 6cefcf: jl 0x6ceff9
        pc = 0x6cefd1; continue;
      case 0x6cefd1:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6cefd1: cmp al, 0xa
        if (!R.cLE) { pc = 0x6ceff9; continue; } // 6cefd3: jg 0x6ceff9
        pc = 0x6cefd5; continue;
      case 0x6cefd5:
        R.ecx = (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cefd5: movsx ecx, byte ptr [edi + 0x27]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cefd9: movsx edx, al
        R.eax = (R.m.u32(((R.ebp + R.ecx * 4 + 0x8ebc) | 0) >>> 0)) | 0; // 6cefdc: mov eax, dword ptr [ebp + ecx*4 + 0x8ebc]
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.eax + R.edx * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6cefe3: mov si, word ptr [eax + edx*2]
        R.esi = ((R.esi & 0xffff0000) | (((R.incdec(((R.esi >>> 0) & 0xffff), -1, 16)) & 0xffff) << 0)) | 0; // 6cefe7: dec si
        R.esi = ((R.esi & 0xffff0000) | (((R.neg(((R.esi >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 6cefe9: neg si
        R.esi = (R.sub((R.esi >>> 0), (R.esi >>> 0), 32, R.cf ? 1 : 0)) | 0; // 6cefec: sbb esi, esi
        R.esi = (R.logic((R.esi >>> 0) & 0xffffff9c, 32)) | 0; // 6cefee: and esi, 0xffffff9c
        R.esi = (R.add((R.esi >>> 0), 0x64, 32)) | 0; // 6ceff1: add esi, 0x64
        pc = 0x6cf5ac; continue; // 6ceff4: jmp 0x6cf5ac
      case 0x6ceff9:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 6ceff9: xor esi, esi
        R.esi = ((R.esi & 0xffff0000) | (((R.incdec(((R.esi >>> 0) & 0xffff), -1, 16)) & 0xffff) << 0)) | 0; // 6ceffb: dec si
        R.esi = ((R.esi & 0xffff0000) | (((R.neg(((R.esi >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 6ceffd: neg si
        R.esi = (R.sub((R.esi >>> 0), (R.esi >>> 0), 32, R.cf ? 1 : 0)) | 0; // 6cf000: sbb esi, esi
        R.esi = (R.logic((R.esi >>> 0) & 0xffffff9c, 32)) | 0; // 6cf002: and esi, 0xffffff9c
        R.esi = (R.add((R.esi >>> 0), 0x64, 32)) | 0; // 6cf005: add esi, 0x64
        pc = 0x6cf5ac; continue; // 6cf008: jmp 0x6cf5ac
      case 0x6cf00d:
        R.ecx = (((R.esi + R.esi * 2) | 0)) | 0; // 6cf00d: lea ecx, [esi + esi*2]
        R.edx = (((R.esi + R.ecx * 4) | 0)) | 0; // 6cf010: lea edx, [esi + ecx*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 6cf013: shl edx, 4
        R.eax = (R.m.u32(((R.edx + R.ebp + 0x904d) | 0) >>> 0)) | 0; // 6cf016: mov eax, dword ptr [edx + ebp + 0x904d]
        R.esi = (((R.edx + R.ebp) | 0)) | 0; // 6cf01d: lea esi, [edx + ebp]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6cf020: test eax, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 6cf022: mov dword ptr [esp + 0x10], esi
        if (R.zf) { pc = 0x6cf129; continue; } // 6cf026: je 0x6cf129
        pc = 0x6cf02c; continue;
      case 0x6cf02c:
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6cf02c: mov edx, dword ptr [0xae2364]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6cf032: mov ecx, dword ptr [eax]
        R.ebx = (((R.edx + -0x10) | 0)) | 0; // 6cf034: lea ebx, [edx - 0x10]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 6cf037: cmp ecx, ebx
        if (R.cL) { pc = 0x6cf129; continue; } // 6cf039: jl 0x6cf129
        pc = 0x6cf03f; continue;
      case 0x6cf03f:
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 6cf03f: cmp ecx, edx
        if (!R.cL) { pc = 0x6cf129; continue; } // 6cf041: jge 0x6cf129
        pc = 0x6cf047; continue;
      case 0x6cf047:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cf047: mov cl, byte ptr [eax + 0x5f]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6cf04a: test cl, cl
        if (R.zf) { pc = 0x6cf129; continue; } // 6cf04c: je 0x6cf129
        pc = 0x6cf052; continue;
      case 0x6cf052:
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6cf052: mov ecx, dword ptr [0xb63c98]
        R.push((R.eax >>> 0)); // 6cf058: push eax
        R.call(0x5fd210, { n: 1, thisEcx: false, calleeClean: true }); // 6cf059: call 0x5fd210
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6cf05e: test eax, eax
        if (!R.zf) { pc = 0x6cf129; continue; } // 6cf060: jne 0x6cf129
        pc = 0x6cf066; continue;
      case 0x6cf066:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x904b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cf066: mov al, byte ptr [esi + 0x904b]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cf06c: test al, al
        if (R.zf) { pc = 0x6cf0b2; continue; } // 6cf06e: je 0x6cf0b2
        pc = 0x6cf070; continue;
      case 0x6cf070:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x238) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cf070: mov al, byte ptr [esp + 0x238]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cf077: test al, al
        if (!R.zf) { pc = 0x6cf086; continue; } // 6cf079: jne 0x6cf086
        pc = 0x6cf07b; continue;
      case 0x6cf07b:
        R.eax = (R.m.u32(((R.ebp + 0x4792) | 0) >>> 0)) | 0; // 6cf07b: mov eax, dword ptr [ebp + 0x4792]
        R.eax = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6cf081: mov eax, dword ptr [eax + 0x1c]
        pc = 0x6cf08f; continue; // 6cf084: jmp 0x6cf08f
      case 0x6cf086:
        R.ecx = (R.m.u32(((R.ebp + 0x4792) | 0) >>> 0)) | 0; // 6cf086: mov ecx, dword ptr [ebp + 0x4792]
        R.eax = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 6cf08c: mov eax, dword ptr [ecx + 0x20]
        pc = 0x6cf08f; continue;
      case 0x6cf08f:
        R.push((R.eax >>> 0)); // 6cf08f: push eax
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6cf090: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6cf095: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6cf098: test eax, eax
        if (!R.zf) { pc = 0x6cf0b2; continue; } // 6cf09a: jne 0x6cf0b2
        pc = 0x6cf09c; continue;
      case 0x6cf09c:
        R.esi = (R.m.u32(((R.esi + 0x904d) | 0) >>> 0)) | 0; // 6cf09c: mov esi, dword ptr [esi + 0x904d]
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6cf0a2: mov ecx, dword ptr [0xb63c98]
        R.push((R.esi >>> 0)); // 6cf0a8: push esi
        R.call(0x5fd480, { n: 1, thisEcx: false, calleeClean: true }); // 6cf0a9: call 0x5fd480
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6cf0ae: test eax, eax
        if (R.zf) { pc = 0x6cf129; continue; } // 6cf0b0: je 0x6cf129
        pc = 0x6cf0b2; continue;
      case 0x6cf0b2:
        R.eax = (R.m.u32(((R.esp + 0x240) | 0) >>> 0)) | 0; // 6cf0b2: mov eax, dword ptr [esp + 0x240]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6cf0b9: test eax, eax
        if (!R.zf) { pc = 0x6cf129; continue; } // 6cf0bb: jne 0x6cf129
        pc = 0x6cf0bd; continue;
      case 0x6cf0bd:
        R.edx = (R.m.u32(((R.edi + 0x6d) | 0) >>> 0)) | 0; // 6cf0bd: mov edx, dword ptr [edi + 0x6d]
        R.eax = (((R.m.u8(((R.edx + 0xf) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cf0c0: movsx eax, byte ptr [edx + 0xf]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6cf0c4: lea eax, [eax + eax*4]
        R.ecx = (((R.eax * 4 + -0x14) | 0)) | 0; // 6cf0c7: lea ecx, [eax*4 - 0x14]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 6cf0ce: mov dword ptr [esp + 0x14], ecx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6cf0d2: fild dword ptr [esp + 0x14]
        R.st[0] = R.f32(((R.edi + 0xc9) | 0)) - R.st[0]; // 6cf0d6: fsubr dword ptr [edi + 0xc9]
        R.ftol(); // 6cf0dc: call 0x945640
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6cf0e1: mov ebp, dword ptr [esp + 0x10]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cf0e5: xor bl, bl
        R.esi = ((R.eax >>> 0)) | 0; // 6cf0e7: mov esi, eax
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6cf0e9: mov byte ptr [esp + 0x20], bl
        pc = 0x6cf0ed; continue;
      case 0x6cf0ed:
        R.eax = (R.m.u32(((R.ebp + 0x904d) | 0) >>> 0)) | 0; // 6cf0ed: mov eax, dword ptr [ebp + 0x904d]
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6cf0f3: mov edx, dword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6cf0f7: mov ecx, dword ptr [0xb63c98]
        R.push((R.eax >>> 0)); // 6cf0fd: push eax
        R.push((R.edx >>> 0)); // 6cf0fe: push edx
        R.call(0x601070, { n: 2, thisEcx: false, calleeClean: true }); // 6cf0ff: call 0x601070
        R.sub((R.eax >>> 0), R.m.u32(((R.edi + 0x69) | 0) >>> 0), 32); // 6cf104: cmp eax, dword ptr [edi + 0x69]
        if (R.zf) { pc = 0x6cf119; continue; } // 6cf107: je 0x6cf119
        pc = 0x6cf109; continue;
      case 0x6cf109:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6cf109: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), 0x32, 8); // 6cf10b: cmp bl, 0x32
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6cf10e: mov byte ptr [esp + 0x20], bl
        if (R.cL) { pc = 0x6cf0ed; continue; } // 6cf112: jl 0x6cf0ed
        pc = 0x6cf114; continue;
      case 0x6cf114:
        pc = 0x6cf5ac; continue; // 6cf114: jmp 0x6cf5ac
      case 0x6cf119:
        R.eax = ((R.eax & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6cf119: movsx ax, bl
        R.esi = (0x2710) | 0; // 6cf11d: mov esi, 0x2710
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 6cf122: sub esi, eax
        pc = 0x6cf5ac; continue; // 6cf124: jmp 0x6cf5ac
      case 0x6cf129:
        R.sub((R.edi >>> 0), R.m.u32(((R.ebp + 0xf59e) | 0) >>> 0), 32); // 6cf129: cmp edi, dword ptr [ebp + 0xf59e]
        if (R.zf) { pc = 0x6cf1ea; continue; } // 6cf12f: je 0x6cf1ea
        pc = 0x6cf135; continue;
      case 0x6cf135:
        R.sub((R.edi >>> 0), R.m.u32(((R.ebp + 0xf5a2) | 0) >>> 0), 32); // 6cf135: cmp edi, dword ptr [ebp + 0xf5a2]
        if (R.zf) { pc = 0x6cf1ea; continue; } // 6cf13b: je 0x6cf1ea
        pc = 0x6cf141; continue;
      case 0x6cf141:
        R.fpush(R.f32(((R.edi + 0xc9) | 0))); // 6cf141: fld dword ptr [edi + 0xc9]
        R.ftol(); // 6cf147: call 0x945640
        R.esi = ((R.eax >>> 0)) | 0; // 6cf14c: mov esi, eax
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 6cf14e: test si, si
        if (R.cLE) { pc = 0x6cf5ac; continue; } // 6cf151: jle 0x6cf5ac
        pc = 0x6cf157; continue;
      case 0x6cf157:
        R.ebx = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 6cf157: mov ebx, dword ptr [edi + 0x69]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cf15a: mov al, byte ptr [ebx + 0x18]
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 6cf15d: cmp al, 0x14
        if (!R.cL) { pc = 0x6cf174; continue; } // 6cf15f: jge 0x6cf174
        pc = 0x6cf161; continue;
      case 0x6cf161:
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6cf161: movsx ecx, si
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 6cf164: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6cf168: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.35; // 6cf16c: fmul qword ptr [0x969510]
        pc = 0x6cf189; continue; // 6cf172: jmp 0x6cf189
      case 0x6cf174:
        R.sub(((R.eax >>> 0) & 0xff), 0x18, 8); // 6cf174: cmp al, 0x18
        if (!R.cL) { pc = 0x6cf190; continue; } // 6cf176: jge 0x6cf190
        pc = 0x6cf178; continue;
      case 0x6cf178:
        R.edx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6cf178: movsx edx, si
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 6cf17b: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6cf17f: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.75; // 6cf183: fmul qword ptr [0x969040]
        pc = 0x6cf189; continue;
      case 0x6cf189:
        R.ftol(); // 6cf189: call 0x945640
        R.esi = ((R.eax >>> 0)) | 0; // 6cf18e: mov esi, eax
        pc = 0x6cf190; continue;
      case 0x6cf190:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x5a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cf190: mov bl, byte ptr [ebx + 0x5a]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6cf193: test bl, bl
        if (R.zf) { pc = 0x6cf1bf; continue; } // 6cf195: je 0x6cf1bf
        pc = 0x6cf197; continue;
      case 0x6cf197:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cf197: movsx eax, bl
        R.push((R.eax >>> 0)); // 6cf19a: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6cf19b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6cf1a0: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6cf1a3: test eax, eax
        if (!R.zf) { pc = 0x6cf1bf; continue; } // 6cf1a5: jne 0x6cf1bf
        pc = 0x6cf1a7; continue;
      case 0x6cf1a7:
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6cf1a7: movsx ecx, si
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 6cf1aa: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6cf1ae: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.35; // 6cf1b2: fmul qword ptr [0x969510]
        R.ftol(); // 6cf1b8: call 0x945640
        R.esi = ((R.eax >>> 0)) | 0; // 6cf1bd: mov esi, eax
        pc = 0x6cf1bf; continue;
      case 0x6cf1bf:
        R.edx = (R.m.u32(((R.edi + 0x6d) | 0) >>> 0)) | 0; // 6cf1bf: mov edx, dword ptr [edi + 0x6d]
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6cf1c2: movsx ecx, si
        R.eax = (((R.m.u16(((R.edx + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 6cf1c5: movsx eax, word ptr [edx + 0xb]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6cf1c9: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6cf1cd: fild dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 6cf1d1: mov dword ptr [esp + 0x10], ecx
        R.st[0] = R.st[0] * 2.5e-05; // 6cf1d5: fmul qword ptr [0x96d240]
        R.st[0] = R.st[0] + 0.75; // 6cf1db: fadd qword ptr [0x969040]
        R.st[0] = R.st[0] * R.m.s32(((R.esp + 0x10) | 0) >>> 0); // 6cf1e1: fimul dword ptr [esp + 0x10]
        pc = 0x6cf5a5; continue; // 6cf1e5: jmp 0x6cf5a5
      case 0x6cf1ea:
        R.esi = (0xffffd8f0) | 0; // 6cf1ea: mov esi, 0xffffd8f0
        pc = 0x6cf5ac; continue; // 6cf1ef: jmp 0x6cf5ac
      case 0x6cf1f4:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cf1f4: mov bl, byte ptr [ebp + 0x8ea7]
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 6cf1fa: cmp bl, 2
        if (R.cL) { pc = 0x6cf4d7; continue; } // 6cf1fd: jl 0x6cf4d7
        pc = 0x6cf203; continue;
      case 0x6cf203:
        R.sub(((R.ebx >>> 0) & 0xff), 0x6, 8); // 6cf203: cmp bl, 6
        if (!R.cLE) { pc = 0x6cf4cd; continue; } // 6cf206: jg 0x6cf4cd
        pc = 0x6cf20c; continue;
      case 0x6cf20c:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cf20c: movsx eax, bl
        R.eax = (R.sub((R.eax >>> 0), 0x4, 32)) | 0; // 6cf20f: sub eax, 4
        R.edx = R.eax < 0 ? -1 : 0; // 6cf212: cdq 
        R.ecx = ((R.eax >>> 0)) | 0; // 6cf213: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6cf215: xor ecx, edx
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6cf217: sub ecx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x238) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cf219: mov dl, byte ptr [esp + 0x238]
        R.edx = ((R.edx & 0xffffff00) | (((R.neg(((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cf220: neg dl
        R.eax = (((R.m.u8(((R.ebp + 0x8ea8) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cf222: movsx eax, byte ptr [ebp + 0x8ea8]
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 6cf229: sbb dl, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf5, 8)) & 0xff) << 0)) | 0; // 6cf22b: and dl, 0xf5
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0xb, 8)) & 0xff) << 0)) | 0; // 6cf22e: add dl, 0xb
        R.edx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cf231: movsx edx, dl
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6cf234: sub eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6cf236: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6cf237: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6cf239: sub eax, edx
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6cf23b: test cl, cl
        if (R.cL) { pc = 0x6cf260; continue; } // 6cf23d: jl 0x6cf260
        pc = 0x6cf23f; continue;
      case 0x6cf23f:
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 6cf23f: cmp cl, 8
        if (!R.cLE) { pc = 0x6cf260; continue; } // 6cf242: jg 0x6cf260
        pc = 0x6cf244; continue;
      case 0x6cf244:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cf244: test al, al
        if (R.cL) { pc = 0x6cf260; continue; } // 6cf246: jl 0x6cf260
        pc = 0x6cf248; continue;
      case 0x6cf248:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6cf248: cmp al, 0xb
        if (!R.cLE) { pc = 0x6cf260; continue; } // 6cf24a: jg 0x6cf260
        pc = 0x6cf24c; continue;
      case 0x6cf24c:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cf24c: movsx eax, al
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cf24f: movsx ecx, cl
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6cf252: lea eax, [eax + eax*8]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6cf255: add eax, ecx
        R.fpush(R.f32(((R.eax * 4 + 0xa15e44) | 0))); // 6cf257: fld dword ptr [eax*4 + 0xa15e44]
        pc = 0x6cf266; continue; // 6cf25e: jmp 0x6cf266
      case 0x6cf260:
        R.fpush(1000.0); // 6cf260: fld dword ptr [0x96d2dc]
        pc = 0x6cf266; continue;
      case 0x6cf266:
        R.fcom(R.st[0], 4.1); R.fpop(); // 6cf266: fcomp qword ptr [0x96d428]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6cf26c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6cf26e: test ah, 1
        if (R.zf) { pc = 0x6cf4cd; continue; } // 6cf271: je 0x6cf4cd
        pc = 0x6cf277; continue;
      case 0x6cf277:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x238) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cf277: mov al, byte ptr [esp + 0x238]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cf27e: test al, al
        if (!R.zf) { pc = 0x6cf2a2; continue; } // 6cf280: jne 0x6cf2a2
        pc = 0x6cf282; continue;
      case 0x6cf282:
        R.sub(((R.ebx >>> 0) & 0xff), 0x4, 8); // 6cf282: cmp bl, 4
        if (R.cL) { pc = 0x6cf2ab; continue; } // 6cf285: jl 0x6cf2ab
        pc = 0x6cf287; continue;
      case 0x6cf287:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cf287: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.ebp + 0x4792) | 0) >>> 0)) | 0; // 6cf28a: mov eax, dword ptr [ebp + 0x4792]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6cf290: test dl, dl
        if (R.zf) { pc = 0x6cf3c6; continue; } // 6cf292: je 0x6cf3c6
        pc = 0x6cf298; continue;
      case 0x6cf298:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cf298: mov bl, byte ptr [eax + 0x41]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6cf29b: xor ecx, ecx
        pc = 0x6cf3cb; continue; // 6cf29d: jmp 0x6cf3cb
      case 0x6cf2a2:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6cf2a2: cmp al, 1
        if (!R.zf) { pc = 0x6cf287; continue; } // 6cf2a4: jne 0x6cf287
        pc = 0x6cf2a6; continue;
      case 0x6cf2a6:
        R.sub(((R.ebx >>> 0) & 0xff), 0x4, 8); // 6cf2a6: cmp bl, 4
        if (R.cLE) { pc = 0x6cf287; continue; } // 6cf2a9: jle 0x6cf287
        pc = 0x6cf2ab; continue;
      case 0x6cf2ab:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cf2ab: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.ebp + 0x4792) | 0) >>> 0)) | 0; // 6cf2ae: mov eax, dword ptr [ebp + 0x4792]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6cf2b4: test dl, dl
        if (R.zf) { pc = 0x6cf2bf; continue; } // 6cf2b6: je 0x6cf2bf
        pc = 0x6cf2b8; continue;
      case 0x6cf2b8:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cf2b8: mov bl, byte ptr [eax + 0x41]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6cf2bb: xor ecx, ecx
        pc = 0x6cf2c4; continue; // 6cf2bd: jmp 0x6cf2c4
      case 0x6cf2bf:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cf2bf: mov bl, byte ptr [eax + 0x40]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6cf2c2: xor ecx, ecx
        pc = 0x6cf2c4; continue;
      case 0x6cf2c4:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6cf2c4: test bl, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6cf2c6: sete cl
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6cf2c9: test dl, dl
        if (R.zf) { pc = 0x6cf2d2; continue; } // 6cf2cb: je 0x6cf2d2
        pc = 0x6cf2cd; continue;
      case 0x6cf2cd:
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6cf2cd: mov eax, dword ptr [eax + 0x20]
        pc = 0x6cf2d5; continue; // 6cf2d0: jmp 0x6cf2d5
      case 0x6cf2d2:
        R.eax = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6cf2d2: mov eax, dword ptr [eax + 0x1c]
        pc = 0x6cf2d5; continue;
      case 0x6cf2d5:
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cf2d5: movsx edx, cl
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6cf2d8: mov ecx, dword ptr [0xde1d08]
        R.push((R.edx >>> 0)); // 6cf2de: push edx
        R.push(0x0); // 6cf2df: push 0
        R.push(0x0); // 6cf2e1: push 0
        R.push((R.eax >>> 0)); // 6cf2e3: push eax
        R.call(0x897990, { n: 4, thisEcx: true, calleeClean: true }); // 6cf2e4: call 0x897990
        R.sub(R.m.u32(((R.edi + 0x69) | 0) >>> 0), (R.eax >>> 0), 32); // 6cf2e9: cmp dword ptr [edi + 0x69], eax
        if (!R.zf) { pc = 0x6cf2f8; continue; } // 6cf2ec: jne 0x6cf2f8
        pc = 0x6cf2ee; continue;
      case 0x6cf2ee:
        R.esi = (0x2710) | 0; // 6cf2ee: mov esi, 0x2710
        pc = 0x6cf5ac; continue; // 6cf2f3: jmp 0x6cf5ac
      case 0x6cf2f8:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cf2f8: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.ebp + 0x4792) | 0) >>> 0)) | 0; // 6cf2fb: mov eax, dword ptr [ebp + 0x4792]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6cf301: test dl, dl
        if (R.zf) { pc = 0x6cf30c; continue; } // 6cf303: je 0x6cf30c
        pc = 0x6cf305; continue;
      case 0x6cf305:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cf305: mov bl, byte ptr [eax + 0x41]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6cf308: xor ecx, ecx
        pc = 0x6cf311; continue; // 6cf30a: jmp 0x6cf311
      case 0x6cf30c:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cf30c: mov bl, byte ptr [eax + 0x40]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6cf30f: xor ecx, ecx
        pc = 0x6cf311; continue;
      case 0x6cf311:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6cf311: test bl, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6cf313: sete cl
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6cf316: test dl, dl
        if (R.zf) { pc = 0x6cf31f; continue; } // 6cf318: je 0x6cf31f
        pc = 0x6cf31a; continue;
      case 0x6cf31a:
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6cf31a: mov eax, dword ptr [eax + 0x20]
        pc = 0x6cf322; continue; // 6cf31d: jmp 0x6cf322
      case 0x6cf31f:
        R.eax = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6cf31f: mov eax, dword ptr [eax + 0x1c]
        pc = 0x6cf322; continue;
      case 0x6cf322:
        R.ebx = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 6cf322: mov ebx, dword ptr [edi + 0x69]
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cf325: movsx ecx, cl
        R.push((R.ecx >>> 0)); // 6cf328: push ecx
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6cf329: mov ecx, dword ptr [0xde1d08]
        R.push(0x1); // 6cf32f: push 1
        R.push(0x0); // 6cf331: push 0
        R.push((R.eax >>> 0)); // 6cf333: push eax
        R.call(0x897990, { n: 4, thisEcx: true, calleeClean: true }); // 6cf334: call 0x897990
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 6cf339: cmp ebx, eax
        if (!R.zf) { pc = 0x6cf347; continue; } // 6cf33b: jne 0x6cf347
        pc = 0x6cf33d; continue;
      case 0x6cf33d:
        R.esi = (0x2328) | 0; // 6cf33d: mov esi, 0x2328
        pc = 0x6cf5ac; continue; // 6cf342: jmp 0x6cf5ac
      case 0x6cf347:
        R.ebp = (R.m.u32(((R.edi + 0x6d) | 0) >>> 0)) | 0; // 6cf347: mov ebp, dword ptr [edi + 0x6d]
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.ebp + 0x29) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6cf34a: movsx ax, byte ptr [ebp + 0x29]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6cf34f: lea edx, [eax + eax*4]
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.edi + 0x109) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6cf352: movsx ax, byte ptr [edi + 0x109]
        R.esi = (((R.edx + R.eax * 2) | 0)) | 0; // 6cf35a: lea esi, [edx + eax*2]
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 6cf35d: test si, si
        if (R.cLE) { pc = 0x6cf5ac; continue; } // 6cf360: jle 0x6cf5ac
        pc = 0x6cf366; continue;
      case 0x6cf366:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cf366: mov bl, byte ptr [ebx + 0x18]
        R.sub(((R.ebx >>> 0) & 0xff), 0x14, 8); // 6cf369: cmp bl, 0x14
        if (!R.cL) { pc = 0x6cf381; continue; } // 6cf36c: jge 0x6cf381
        pc = 0x6cf36e; continue;
      case 0x6cf36e:
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6cf36e: movsx ecx, si
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 6cf371: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6cf375: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.85; // 6cf379: fmul qword ptr [0x969520]
        pc = 0x6cf397; continue; // 6cf37f: jmp 0x6cf397
      case 0x6cf381:
        R.sub(((R.ebx >>> 0) & 0xff), 0x18, 8); // 6cf381: cmp bl, 0x18
        if (!R.cL) { pc = 0x6cf39e; continue; } // 6cf384: jge 0x6cf39e
        pc = 0x6cf386; continue;
      case 0x6cf386:
        R.edx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6cf386: movsx edx, si
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 6cf389: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6cf38d: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.95; // 6cf391: fmul qword ptr [0x9689d0]
        pc = 0x6cf397; continue;
      case 0x6cf397:
        R.ftol(); // 6cf397: call 0x945640
        R.esi = ((R.eax >>> 0)) | 0; // 6cf39c: mov esi, eax
        pc = 0x6cf39e; continue;
      case 0x6cf39e:
        R.eax = (((R.m.u16(((R.ebp + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 6cf39e: movsx eax, word ptr [ebp + 0xb]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6cf3a2: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6cf3a6: fild dword ptr [esp + 0x10]
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6cf3aa: movsx ecx, si
        R.st[0] = R.st[0] * 2.5e-05; // 6cf3ad: fmul qword ptr [0x96d240]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 6cf3b3: mov dword ptr [esp + 0x10], ecx
        R.st[0] = R.st[0] + 0.75; // 6cf3b7: fadd qword ptr [0x969040]
        R.st[0] = R.st[0] * R.m.s32(((R.esp + 0x10) | 0) >>> 0); // 6cf3bd: fimul dword ptr [esp + 0x10]
        pc = 0x6cf5a5; continue; // 6cf3c1: jmp 0x6cf5a5
      case 0x6cf3c6:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cf3c6: mov bl, byte ptr [eax + 0x40]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6cf3c9: xor ecx, ecx
        pc = 0x6cf3cb; continue;
      case 0x6cf3cb:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6cf3cb: test bl, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6cf3cd: sete cl
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6cf3d0: test dl, dl
        if (R.zf) { pc = 0x6cf3d9; continue; } // 6cf3d2: je 0x6cf3d9
        pc = 0x6cf3d4; continue;
      case 0x6cf3d4:
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6cf3d4: mov eax, dword ptr [eax + 0x20]
        pc = 0x6cf3dc; continue; // 6cf3d7: jmp 0x6cf3dc
      case 0x6cf3d9:
        R.eax = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6cf3d9: mov eax, dword ptr [eax + 0x1c]
        pc = 0x6cf3dc; continue;
      case 0x6cf3dc:
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cf3dc: movsx edx, cl
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6cf3df: mov ecx, dword ptr [0xde1d08]
        R.push((R.edx >>> 0)); // 6cf3e5: push edx
        R.push(0x0); // 6cf3e6: push 0
        R.push(0x1); // 6cf3e8: push 1
        R.push((R.eax >>> 0)); // 6cf3ea: push eax
        R.call(0x897990, { n: 4, thisEcx: true, calleeClean: true }); // 6cf3eb: call 0x897990
        R.sub(R.m.u32(((R.edi + 0x69) | 0) >>> 0), (R.eax >>> 0), 32); // 6cf3f0: cmp dword ptr [edi + 0x69], eax
        if (!R.zf) { pc = 0x6cf3ff; continue; } // 6cf3f3: jne 0x6cf3ff
        pc = 0x6cf3f5; continue;
      case 0x6cf3f5:
        R.esi = (0x2710) | 0; // 6cf3f5: mov esi, 0x2710
        pc = 0x6cf5ac; continue; // 6cf3fa: jmp 0x6cf5ac
      case 0x6cf3ff:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cf3ff: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.ebp + 0x4792) | 0) >>> 0)) | 0; // 6cf402: mov eax, dword ptr [ebp + 0x4792]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6cf408: test dl, dl
        if (R.zf) { pc = 0x6cf413; continue; } // 6cf40a: je 0x6cf413
        pc = 0x6cf40c; continue;
      case 0x6cf40c:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cf40c: mov bl, byte ptr [eax + 0x41]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6cf40f: xor ecx, ecx
        pc = 0x6cf418; continue; // 6cf411: jmp 0x6cf418
      case 0x6cf413:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cf413: mov bl, byte ptr [eax + 0x40]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6cf416: xor ecx, ecx
        pc = 0x6cf418; continue;
      case 0x6cf418:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6cf418: test bl, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6cf41a: sete cl
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6cf41d: test dl, dl
        if (R.zf) { pc = 0x6cf426; continue; } // 6cf41f: je 0x6cf426
        pc = 0x6cf421; continue;
      case 0x6cf421:
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6cf421: mov eax, dword ptr [eax + 0x20]
        pc = 0x6cf429; continue; // 6cf424: jmp 0x6cf429
      case 0x6cf426:
        R.eax = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6cf426: mov eax, dword ptr [eax + 0x1c]
        pc = 0x6cf429; continue;
      case 0x6cf429:
        R.ebx = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 6cf429: mov ebx, dword ptr [edi + 0x69]
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cf42c: movsx ecx, cl
        R.push((R.ecx >>> 0)); // 6cf42f: push ecx
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6cf430: mov ecx, dword ptr [0xde1d08]
        R.push(0x1); // 6cf436: push 1
        R.push(0x1); // 6cf438: push 1
        R.push((R.eax >>> 0)); // 6cf43a: push eax
        R.call(0x897990, { n: 4, thisEcx: true, calleeClean: true }); // 6cf43b: call 0x897990
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 6cf440: cmp ebx, eax
        if (!R.zf) { pc = 0x6cf44e; continue; } // 6cf442: jne 0x6cf44e
        pc = 0x6cf444; continue;
      case 0x6cf444:
        R.esi = (0x2328) | 0; // 6cf444: mov esi, 0x2328
        pc = 0x6cf5ac; continue; // 6cf449: jmp 0x6cf5ac
      case 0x6cf44e:
        R.ebp = (R.m.u32(((R.edi + 0x6d) | 0) >>> 0)) | 0; // 6cf44e: mov ebp, dword ptr [edi + 0x6d]
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.ebp + 0x29) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6cf451: movsx ax, byte ptr [ebp + 0x29]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6cf456: lea edx, [eax + eax*4]
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.edi + 0x109) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6cf459: movsx ax, byte ptr [edi + 0x109]
        R.esi = (((R.edx + R.eax * 2) | 0)) | 0; // 6cf461: lea esi, [edx + eax*2]
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 6cf464: test si, si
        if (R.cLE) { pc = 0x6cf5ac; continue; } // 6cf467: jle 0x6cf5ac
        pc = 0x6cf46d; continue;
      case 0x6cf46d:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cf46d: mov bl, byte ptr [ebx + 0x18]
        R.sub(((R.ebx >>> 0) & 0xff), 0x14, 8); // 6cf470: cmp bl, 0x14
        if (!R.cL) { pc = 0x6cf488; continue; } // 6cf473: jge 0x6cf488
        pc = 0x6cf475; continue;
      case 0x6cf475:
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6cf475: movsx ecx, si
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 6cf478: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6cf47c: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.85; // 6cf480: fmul qword ptr [0x969520]
        pc = 0x6cf49e; continue; // 6cf486: jmp 0x6cf49e
      case 0x6cf488:
        R.sub(((R.ebx >>> 0) & 0xff), 0x18, 8); // 6cf488: cmp bl, 0x18
        if (!R.cL) { pc = 0x6cf4a5; continue; } // 6cf48b: jge 0x6cf4a5
        pc = 0x6cf48d; continue;
      case 0x6cf48d:
        R.edx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6cf48d: movsx edx, si
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 6cf490: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6cf494: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.95; // 6cf498: fmul qword ptr [0x9689d0]
        pc = 0x6cf49e; continue;
      case 0x6cf49e:
        R.ftol(); // 6cf49e: call 0x945640
        R.esi = ((R.eax >>> 0)) | 0; // 6cf4a3: mov esi, eax
        pc = 0x6cf4a5; continue;
      case 0x6cf4a5:
        R.eax = (((R.m.u16(((R.ebp + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 6cf4a5: movsx eax, word ptr [ebp + 0xb]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6cf4a9: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6cf4ad: fild dword ptr [esp + 0x10]
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6cf4b1: movsx ecx, si
        R.st[0] = R.st[0] * 2.5e-05; // 6cf4b4: fmul qword ptr [0x96d240]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 6cf4ba: mov dword ptr [esp + 0x10], ecx
        R.st[0] = R.st[0] + 0.75; // 6cf4be: fadd qword ptr [0x969040]
        R.st[0] = R.st[0] * R.m.s32(((R.esp + 0x10) | 0) >>> 0); // 6cf4c4: fimul dword ptr [esp + 0x10]
        pc = 0x6cf5a5; continue; // 6cf4c8: jmp 0x6cf5a5
      case 0x6cf4cd:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 6cf4cd: cmp bl, 2
        if (R.cL) { pc = 0x6cf4d7; continue; } // 6cf4d0: jl 0x6cf4d7
        pc = 0x6cf4d2; continue;
      case 0x6cf4d2:
        R.sub(((R.ebx >>> 0) & 0xff), 0x6, 8); // 6cf4d2: cmp bl, 6
        if (R.cLE) { pc = 0x6cf556; continue; } // 6cf4d5: jle 0x6cf556
        pc = 0x6cf4d7; continue;
      case 0x6cf4d7:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cf4d7: movsx eax, bl
        R.eax = (R.sub((R.eax >>> 0), 0x4, 32)) | 0; // 6cf4da: sub eax, 4
        R.edx = R.eax < 0 ? -1 : 0; // 6cf4dd: cdq 
        R.ecx = ((R.eax >>> 0)) | 0; // 6cf4de: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6cf4e0: xor ecx, edx
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6cf4e2: sub ecx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x238) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cf4e4: mov dl, byte ptr [esp + 0x238]
        R.edx = ((R.edx & 0xffffff00) | (((R.neg(((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cf4eb: neg dl
        R.eax = (((R.m.u8(((R.ebp + 0x8ea8) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cf4ed: movsx eax, byte ptr [ebp + 0x8ea8]
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 6cf4f4: sbb dl, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf5, 8)) & 0xff) << 0)) | 0; // 6cf4f6: and dl, 0xf5
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0xb, 8)) & 0xff) << 0)) | 0; // 6cf4f9: add dl, 0xb
        R.edx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cf4fc: movsx edx, dl
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6cf4ff: sub eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6cf501: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6cf502: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6cf504: sub eax, edx
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6cf506: test cl, cl
        if (R.cL) { pc = 0x6cf52b; continue; } // 6cf508: jl 0x6cf52b
        pc = 0x6cf50a; continue;
      case 0x6cf50a:
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 6cf50a: cmp cl, 8
        if (!R.cLE) { pc = 0x6cf52b; continue; } // 6cf50d: jg 0x6cf52b
        pc = 0x6cf50f; continue;
      case 0x6cf50f:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cf50f: test al, al
        if (R.cL) { pc = 0x6cf52b; continue; } // 6cf511: jl 0x6cf52b
        pc = 0x6cf513; continue;
      case 0x6cf513:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6cf513: cmp al, 0xb
        if (!R.cLE) { pc = 0x6cf52b; continue; } // 6cf515: jg 0x6cf52b
        pc = 0x6cf517; continue;
      case 0x6cf517:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cf517: movsx eax, al
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cf51a: movsx ecx, cl
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6cf51d: lea eax, [eax + eax*8]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6cf520: add eax, ecx
        R.fpush(R.f32(((R.eax * 4 + 0xa15e44) | 0))); // 6cf522: fld dword ptr [eax*4 + 0xa15e44]
        pc = 0x6cf531; continue; // 6cf529: jmp 0x6cf531
      case 0x6cf52b:
        R.fpush(1000.0); // 6cf52b: fld dword ptr [0x96d2dc]
        pc = 0x6cf531; continue;
      case 0x6cf531:
        R.fcom(R.st[0], 6.1); R.fpop(); // 6cf531: fcomp qword ptr [0x96d310]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6cf537: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6cf539: test ah, 1
        if (R.zf) { pc = 0x6cf556; continue; } // 6cf53c: je 0x6cf556
        pc = 0x6cf53e; continue;
      case 0x6cf53e:
        R.fpush(R.f32(((R.edi + 0xa1) | 0))); // 6cf53e: fld dword ptr [edi + 0xa1]
        R.st[0] = R.st[0] + R.st[0]; // 6cf544: fadd st(0), st(0)
        R.fpush(R.f32(((R.edi + 0xad) | 0))); // 6cf546: fld dword ptr [edi + 0xad]
        R.st[0] = R.st[0] * 0.5; // 6cf54c: fmul dword ptr [0x968f18]
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 6cf552: fsubp st(1)
        pc = 0x6cf5a5; continue; // 6cf554: jmp 0x6cf5a5
      case 0x6cf556:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cf556: mov dl, byte ptr [ebp + 0x8ea8]
        R.ecx = ((R.edi >>> 0)) | 0; // 6cf55c: mov ecx, edi
        R.push((R.edx >>> 0)); // 6cf55e: push edx
        R.push((R.ebx >>> 0)); // 6cf55f: push ebx
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true }); // 6cf560: call 0x6f09b0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cf565: mov al, byte ptr [ebp + 0x8ea8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cf56b: mov cl, byte ptr [ebp + 0x8ea7]
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6cf571: fstp dword ptr [esp + 0x10]
        R.push((R.eax >>> 0)); // 6cf575: push eax
        R.push((R.ecx >>> 0)); // 6cf576: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 6cf577: mov ecx, edi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6cf579: call 0x6f09b0
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x10) | 0)); // 6cf57e: fmul dword ptr [esp + 0x10]
        R.st[0] = R.f32(((R.edi + 0xa1) | 0)) - R.st[0]; // 6cf582: fsubr dword ptr [edi + 0xa1]
        pc = 0x6cf5a5; continue; // 6cf588: jmp 0x6cf5a5
      case 0x6cf58a:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cf58a: mov dl, byte ptr [ebp + 0x8ea8]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cf590: mov al, byte ptr [ebp + 0x8ea7]
        R.push((R.edx >>> 0)); // 6cf596: push edx
        R.push((R.eax >>> 0)); // 6cf597: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 6cf598: mov ecx, edi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6cf59a: call 0x6f09b0
        R.st[0] = 100.0 - R.st[0]; // 6cf59f: fsubr dword ptr [0x968960]
        pc = 0x6cf5a5; continue;
      case 0x6cf5a5:
        R.ftol(); // 6cf5a5: call 0x945640
        pc = 0x6cf5aa; continue;
      case 0x6cf5aa:
        R.esi = ((R.eax >>> 0)) | 0; // 6cf5aa: mov esi, eax
        pc = 0x6cf5ac; continue;
      case 0x6cf5ac:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6cf5ac: mov eax, dword ptr [esp + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6cf5b0: test eax, eax
        if (R.zf) { pc = 0x6cf5bb; continue; } // 6cf5b2: je 0x6cf5bb
        pc = 0x6cf5b4; continue;
      case 0x6cf5b4:
        R.sub(((R.esi >>> 0) & 0xffff), R.m.u16(((R.esp + 0x1c) | 0) >>> 0), 16); // 6cf5b4: cmp si, word ptr [esp + 0x1c]
        if (R.cLE) { pc = 0x6cf5c3; continue; } // 6cf5b9: jle 0x6cf5c3
        pc = 0x6cf5bb; continue;
      case 0x6cf5bb:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 6cf5bb: mov dword ptr [esp + 0x1c], esi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 6cf5bf: mov dword ptr [esp + 0x18], edi
        pc = 0x6cf5c3; continue;
      case 0x6cf5c3:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6cf5c3: mov edx, dword ptr [esp + 0x24]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 6cf5c7: inc edx
        R.sub((R.edx >>> 0), 0x14, 32); // 6cf5c8: cmp edx, 0x14
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 6cf5cb: mov dword ptr [esp + 0x24], edx
        if (R.cL) { pc = 0x6cebca; continue; } // 6cf5cf: jl 0x6cebca
        pc = 0x6cf5d5; continue;
      case 0x6cf5d5:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6cf5d5: mov eax, dword ptr [esp + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6cf5d9: test eax, eax
        if (!R.zf) { pc = 0x6cf5ee; continue; } // 6cf5db: jne 0x6cf5ee
        pc = 0x6cf5dd; continue;
      case 0x6cf5dd:
        R.eax = (R.m.u32(((R.esp + 0x240) | 0) >>> 0)) | 0; // 6cf5dd: mov eax, dword ptr [esp + 0x240]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6cf5e4: test eax, eax
        if (R.zf) { pc = 0x6cf66f; continue; } // 6cf5e6: je 0x6cf66f
        pc = 0x6cf5ec; continue;
      case 0x6cf5ec:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6cf5ec: xor eax, eax
        pc = 0x6cf5ee; continue;
      case 0x6cf5ee:
        R.edi = (R.pop()) | 0; // 6cf5ee: pop edi
        R.esi = (R.pop()) | 0; // 6cf5ef: pop esi
        R.ebp = (R.pop()) | 0; // 6cf5f0: pop ebp
        R.ebx = (R.pop()) | 0; // 6cf5f1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x224, 32)) | 0; // 6cf5f2: add esp, 0x224
        return R.ret(3); // 6cf5f8: ret 0xc
      case 0x6cf5fb:
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 6cf5fb: lea ecx, [esp + 0x34]
        R.edx = (((R.esp + 0x134) | 0)) | 0; // 6cf5ff: lea edx, [esp + 0x134]
        R.push((R.ecx >>> 0)); // 6cf606: push ecx
        R.push((R.edx >>> 0)); // 6cf607: push edx
        R.push(0x0); // 6cf608: push 0
        R.push(0x0); // 6cf60a: push 0
        R.push(0xa15884); // 6cf60c: push 0xa15884
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6cf611: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6cf616: add esp, 0x14
        R.eax = (((R.esp + 0x34) | 0)) | 0; // 6cf619: lea eax, [esp + 0x34]
        R.ecx = (((R.esp + 0x134) | 0)) | 0; // 6cf61d: lea ecx, [esp + 0x134]
        R.push(0x3e74); // 6cf624: push 0x3e74
        R.push((R.eax >>> 0)); // 6cf629: push eax
        R.push((R.ecx >>> 0)); // 6cf62a: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6cf62b: call 0x90d130
        R.push((R.eax >>> 0)); // 6cf630: push eax
        R.push(0x9870e8); // 6cf631: push 0x9870e8
        R.push(0xae24d0); // 6cf636: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6cf63b: call 0x944c9f
        R.push(0x0); // 6cf640: push 0
        R.push(0xae24d0); // 6cf642: push 0xae24d0
        R.push(0x9870e0); // 6cf647: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6cf64c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6cf651: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 6cf654: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 6cf65e: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 6cf663: call 0x5a8f60
        R.push(0xffffffff); // 6cf668: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 6cf66a: call 0x945934
        pc = 0x6cf66f; continue;
      case 0x6cf66f:
        R.edx = (((R.esp + 0x134) | 0)) | 0; // 6cf66f: lea edx, [esp + 0x134]
        R.eax = (((R.esp + 0x34) | 0)) | 0; // 6cf676: lea eax, [esp + 0x34]
        R.push((R.edx >>> 0)); // 6cf67a: push edx
        R.push((R.eax >>> 0)); // 6cf67b: push eax
        R.push(0x0); // 6cf67c: push 0
        R.push(0x0); // 6cf67e: push 0
        R.push(0xa15884); // 6cf680: push 0xa15884
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6cf685: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6cf68a: add esp, 0x14
        R.ecx = (((R.esp + 0x134) | 0)) | 0; // 6cf68d: lea ecx, [esp + 0x134]
        R.edx = (((R.esp + 0x34) | 0)) | 0; // 6cf694: lea edx, [esp + 0x34]
        R.push(0x3e89); // 6cf698: push 0x3e89
        R.push((R.ecx >>> 0)); // 6cf69d: push ecx
        R.push((R.edx >>> 0)); // 6cf69e: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6cf69f: call 0x90d130
        R.push((R.eax >>> 0)); // 6cf6a4: push eax
        R.push(0x9870e8); // 6cf6a5: push 0x9870e8
        R.push(0xae24d0); // 6cf6aa: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6cf6af: call 0x944c9f
        R.push(0x0); // 6cf6b4: push 0
        R.push(0xae24d0); // 6cf6b6: push 0xae24d0
        R.push(0x9870e0); // 6cf6bb: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6cf6c0: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6cf6c5: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 6cf6c8: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 6cf6d2: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 6cf6d7: call 0x5a8f60
        R.push(0xffffffff); // 6cf6dc: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 6cf6de: call 0x945934
      default: throw new Error(`f_6ceb90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
