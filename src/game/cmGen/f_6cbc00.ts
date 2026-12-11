// 0x6cbc00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6cd330=7tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6cbc00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6cbc00;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6cbc00:
        R.esp = (R.sub((R.esp >>> 0), 0xc, 32)) | 0; // 6cbc00: sub esp, 0xc
        R.eax = (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cbc03: movsx eax, byte ptr [esp + 0x18]
        R.push((R.ebx >>> 0)); // 6cbc08: push ebx
        R.push((R.ebp >>> 0)); // 6cbc09: push ebp
        R.push((R.esi >>> 0)); // 6cbc0a: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6cbc0b: mov esi, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cbc0d: mov cl, byte ptr [esp + 0x1c]
        R.push((R.edi >>> 0)); // 6cbc11: push edi
        R.edi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cbc12: movsx edi, cl
        R.ebp = (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cbc15: movsx ebp, byte ptr [esp + 0x24]
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6cbc1a: sub eax, edi
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x0); // 6cbc1c: mov byte ptr [esp + 0x10], 0
        R.edx = R.eax < 0 ? -1 : 0; // 6cbc21: cdq 
        R.ebx = ((R.eax >>> 0)) | 0; // 6cbc22: mov ebx, eax
        R.eax = (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cbc24: movsx eax, byte ptr [esp + 0x2c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6cbc29: xor ebx, edx
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 6cbc2b: sub eax, ebp
        R.ebx = (R.sub((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 6cbc2d: sub ebx, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6cbc2f: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6cbc30: xor eax, edx
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6cbc32: mov byte ptr [esp + 0x13], bl
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6cbc36: sub eax, edx
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6cbc38: test bl, bl
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cbc3a: mov byte ptr [esp + 0x12], al
        if (!R.zf) { pc = 0x6cbcfd; continue; } // 6cbc3e: jne 0x6cbcfd
        pc = 0x6cbc44; continue;
      case 0x6cbc44:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cbc44: mov bl, byte ptr [esp + 0x24]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cbc48: mov al, byte ptr [esp + 0x2c]
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6cbc4c: cmp bl, al
        if (R.cLE) { pc = 0x6cbc5a; continue; } // 6cbc4e: jle 0x6cbc5a
        pc = 0x6cbc50; continue;
      case 0x6cbc50:
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6cbc50: mov byte ptr [esp + 0x2c], bl
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cbc54: mov byte ptr [esp + 0x24], al
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6cbc58: mov bl, al
        pc = 0x6cbc5a; continue;
      case 0x6cbc5a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cbc5a: mov al, byte ptr [esp + 0x24]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cbc5e: mov dl, byte ptr [esp + 0x2c]
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6cbc62: cmp al, dl
        if (!R.cL) { pc = 0x6cc062; continue; } // 6cbc64: jge 0x6cc062
        pc = 0x6cbc6a; continue;
      case 0x6cbc6a:
        pc = 0x6cbc70; continue; // 6cbc6a: jmp 0x6cbc70
      case 0x6cbc6c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cbc6c: mov cl, byte ptr [esp + 0x20]
        pc = 0x6cbc70; continue;
      case 0x6cbc70:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6cbc70: test cl, cl
        if (R.cL) { pc = 0x6cc062; continue; } // 6cbc72: jl 0x6cc062
        pc = 0x6cbc78; continue;
      case 0x6cbc78:
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 6cbc78: cmp cl, 8
        if (!R.cLE) { pc = 0x6cc062; continue; } // 6cbc7b: jg 0x6cc062
        pc = 0x6cbc81; continue;
      case 0x6cbc81:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6cbc81: test bl, bl
        if (R.cL) { pc = 0x6cc062; continue; } // 6cbc83: jl 0x6cc062
        pc = 0x6cbc89; continue;
      case 0x6cbc89:
        R.sub(((R.ebx >>> 0) & 0xff), 0xb, 8); // 6cbc89: cmp bl, 0xb
        if (!R.cLE) { pc = 0x6cc062; continue; } // 6cbc8c: jg 0x6cc062
        pc = 0x6cbc92; continue;
      case 0x6cbc92:
        R.ecx = (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cbc92: movsx ecx, byte ptr [esp + 0x24]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cbc97: movsx eax, bl
        R.push(0x2); // 6cbc9a: push 2
        R.push(0xffffffff); // 6cbc9c: push -1
        R.push(0xffffffff); // 6cbc9e: push -1
        R.edx = ((R.eax >>> 0)) | 0; // 6cbca0: mov edx, eax
        R.push(0xffffffff); // 6cbca2: push -1
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6cbca4: sub edx, ecx
        R.push((R.ecx >>> 0)); // 6cbca6: push ecx
        R.ecx = (((R.edi + R.edi * 2) | 0)) | 0; // 6cbca7: lea ecx, [edi + edi*2]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edx >>> 0)); // 6cbcaa: mov dword ptr [esp + 0x3c], edx
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 6cbcae: fild dword ptr [esp + 0x3c]
        R.eax = (((R.eax + R.ecx * 4) | 0)) | 0; // 6cbcb2: lea eax, [eax + ecx*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6cbcb5: lea eax, [eax + eax*4]
        R.m.wf32(((R.esp) | 0) >>> 0, R.st[0]); R.fpop(); // 6cbcb8: fstp dword ptr [esp]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6cbcbb: lea edx, [eax + eax*8]
        R.eax = (((R.esi + R.edx * 2 + 0x215e) | 0)) | 0; // 6cbcbe: lea eax, [esi + edx*2 + 0x215e]
        R.push((R.eax >>> 0)); // 6cbcc5: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cbcc6: mov al, byte ptr [esi + 0x8eae]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cbccc: test al, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6cbcce: sete cl
        R.push((R.ecx >>> 0)); // 6cbcd1: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 6cbcd2: mov ecx, esi
        R.call(0x6cd330, { n: 7, thisEcx: true, calleeClean: true }); // 6cbcd4: call 0x6cd330
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cbcd9: mov dl, byte ptr [esp + 0x10]
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cbcdd: add dl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cbcdf: mov al, byte ptr [esp + 0x2c]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6cbce3: inc bl
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6cbce5: mov byte ptr [esp + 0x10], dl
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6cbce9: cmp bl, al
        if (R.cL) { pc = 0x6cbc6c; continue; } // 6cbceb: jl 0x6cbc6c
        pc = 0x6cbcf1; continue;
      case 0x6cbcf1:
        R.edi = (R.pop()) | 0; // 6cbcf1: pop edi
        R.esi = (R.pop()) | 0; // 6cbcf2: pop esi
        R.ebp = (R.pop()) | 0; // 6cbcf3: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6cbcf4: mov al, dl
        R.ebx = (R.pop()) | 0; // 6cbcf6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6cbcf7: add esp, 0xc
        return R.ret(4); // 6cbcfa: ret 0x10
      case 0x6cbcfd:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cbcfd: test al, al
        if (!R.zf) { pc = 0x6cbdba; continue; } // 6cbcff: jne 0x6cbdba
        pc = 0x6cbd05; continue;
      case 0x6cbd05:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cbd05: mov al, byte ptr [esp + 0x28]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6cbd09: cmp cl, al
        if (R.cLE) { pc = 0x6cbd17; continue; } // 6cbd0b: jle 0x6cbd17
        pc = 0x6cbd0d; continue;
      case 0x6cbd0d:
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6cbd0d: mov byte ptr [esp + 0x28], cl
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cbd11: mov byte ptr [esp + 0x20], al
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6cbd15: mov cl, al
        pc = 0x6cbd17; continue;
      case 0x6cbd17:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cbd17: mov al, byte ptr [esp + 0x28]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6cbd1b: mov bl, cl
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6cbd1d: cmp cl, al
        if (!R.cL) { pc = 0x6cc062; continue; } // 6cbd1f: jge 0x6cc062
        pc = 0x6cbd25; continue;
      case 0x6cbd25:
        pc = 0x6cbd2b; continue; // 6cbd25: jmp 0x6cbd2b
      case 0x6cbd27:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cbd27: mov cl, byte ptr [esp + 0x20]
        pc = 0x6cbd2b; continue;
      case 0x6cbd2b:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6cbd2b: test bl, bl
        if (R.cL) { pc = 0x6cc062; continue; } // 6cbd2d: jl 0x6cc062
        pc = 0x6cbd33; continue;
      case 0x6cbd33:
        R.sub(((R.ebx >>> 0) & 0xff), 0x8, 8); // 6cbd33: cmp bl, 8
        if (!R.cLE) { pc = 0x6cc062; continue; } // 6cbd36: jg 0x6cc062
        pc = 0x6cbd3c; continue;
      case 0x6cbd3c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cbd3c: mov al, byte ptr [esp + 0x24]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cbd40: test al, al
        if (R.cL) { pc = 0x6cc062; continue; } // 6cbd42: jl 0x6cc062
        pc = 0x6cbd48; continue;
      case 0x6cbd48:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6cbd48: cmp al, 0xb
        if (!R.cLE) { pc = 0x6cc062; continue; } // 6cbd4a: jg 0x6cc062
        pc = 0x6cbd50; continue;
      case 0x6cbd50:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cbd50: movsx eax, bl
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cbd53: movsx edx, cl
        R.ecx = ((R.eax >>> 0)) | 0; // 6cbd56: mov ecx, eax
        R.push(0x2); // 6cbd58: push 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6cbd5a: sub ecx, edx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 6cbd5c: lea edx, [eax + eax*2]
        R.push(0xffffffff); // 6cbd5f: push -1
        R.push(0xffffffff); // 6cbd61: push -1
        R.eax = (((R.ebp + R.edx * 4) | 0)) | 0; // 6cbd63: lea eax, [ebp + edx*4]
        R.push(0xffffffff); // 6cbd67: push -1
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 6cbd69: mov dword ptr [esp + 0x3c], ecx
        R.push((R.ecx >>> 0)); // 6cbd6d: push ecx
        R.fpush(R.m.s32(((R.esp + 0x40) | 0) >>> 0)); // 6cbd6e: fild dword ptr [esp + 0x40]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6cbd72: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6cbd75: lea eax, [eax + eax*8]
        R.m.wf32(((R.esp) | 0) >>> 0, R.st[0]); R.fpop(); // 6cbd78: fstp dword ptr [esp]
        R.ecx = (((R.esi + R.eax * 2 + 0x215e) | 0)) | 0; // 6cbd7b: lea ecx, [esi + eax*2 + 0x215e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cbd82: mov al, byte ptr [esi + 0x8eae]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cbd88: test al, al
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6cbd8a: sete dl
        R.push((R.ecx >>> 0)); // 6cbd8d: push ecx
        R.push((R.edx >>> 0)); // 6cbd8e: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 6cbd8f: mov ecx, esi
        R.call(0x6cd330, { n: 7, thisEcx: true, calleeClean: true }); // 6cbd91: call 0x6cd330
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cbd96: mov dl, byte ptr [esp + 0x10]
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cbd9a: add dl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cbd9c: mov al, byte ptr [esp + 0x28]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6cbda0: inc bl
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6cbda2: mov byte ptr [esp + 0x10], dl
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6cbda6: cmp bl, al
        if (R.cL) { pc = 0x6cbd27; continue; } // 6cbda8: jl 0x6cbd27
        pc = 0x6cbdae; continue;
      case 0x6cbdae:
        R.edi = (R.pop()) | 0; // 6cbdae: pop edi
        R.esi = (R.pop()) | 0; // 6cbdaf: pop esi
        R.ebp = (R.pop()) | 0; // 6cbdb0: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6cbdb1: mov al, dl
        R.ebx = (R.pop()) | 0; // 6cbdb3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6cbdb4: add esp, 0xc
        return R.ret(4); // 6cbdb7: ret 0x10
      case 0x6cbdba:
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6cbdba: cmp bl, al
        if (R.cL) { pc = 0x6cbdc8; continue; } // 6cbdbc: jl 0x6cbdc8
        pc = 0x6cbdbe; continue;
      case 0x6cbdbe:
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.esp + 0x28) | 0) >>> 0), 8); // 6cbdbe: cmp cl, byte ptr [esp + 0x28]
        if (!R.cLE) { pc = 0x6cbdd8; continue; } // 6cbdc2: jg 0x6cbdd8
        pc = 0x6cbdc4; continue;
      case 0x6cbdc4:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6cbdc4: cmp al, bl
        if (R.cLE) { pc = 0x6cbe00; continue; } // 6cbdc6: jle 0x6cbe00
        pc = 0x6cbdc8; continue;
      case 0x6cbdc8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cbdc8: mov al, byte ptr [esp + 0x24]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cbdcc: mov dl, byte ptr [esp + 0x2c]
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6cbdd0: cmp al, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cbdd2: mov al, byte ptr [esp + 0x12]
        if (R.cLE) { pc = 0x6cbdf8; continue; } // 6cbdd6: jle 0x6cbdf8
        pc = 0x6cbdd8; continue;
      case 0x6cbdd8:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cbdd8: mov dl, byte ptr [esp + 0x28]
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6cbddc: mov byte ptr [esp + 0x28], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cbde0: mov cl, byte ptr [esp + 0x24]
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6cbde4: mov byte ptr [esp + 0x20], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cbde8: mov dl, byte ptr [esp + 0x2c]
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6cbdec: mov byte ptr [esp + 0x2c], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cbdf0: mov cl, byte ptr [esp + 0x20]
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6cbdf4: mov byte ptr [esp + 0x24], dl
        pc = 0x6cbdf8; continue;
      case 0x6cbdf8:
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6cbdf8: cmp bl, al
        if (R.cL) { pc = 0x6cbf3a; continue; } // 6cbdfa: jl 0x6cbf3a
        pc = 0x6cbe00; continue;
      case 0x6cbe00:
        R.eax = (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cbe00: movsx eax, byte ptr [esp + 0x24]
        R.edx = (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cbe05: movsx edx, byte ptr [esp + 0x2c]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6cbe0a: sub edx, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6cbe0c: mov dword ptr [esp + 0x18], eax
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cbe10: mov dl, byte ptr [esp + 0x24]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6cbe14: mov bl, cl
        R.eax = ((R.eax & 0xffffff00) | (((!R.sf ? 1 : 0) & 0xff) << 0)) | 0; // 6cbe16: setns al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6cbe19: dec eax
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6cbe1a: mov byte ptr [esp + 0x24], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cbe1e: mov dl, byte ptr [esp + 0x28]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 6cbe22: and al, 0xfe
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6cbe24: inc eax
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6cbe25: cmp cl, dl
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cbe27: mov byte ptr [esp + 0x2c], al
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0x0); // 6cbe2b: mov byte ptr [esp + 0x11], 0
        if (!R.cLE) { pc = 0x6cc062; continue; } // 6cbe30: jg 0x6cc062
        pc = 0x6cbe36; continue;
      case 0x6cbe36:
        pc = 0x6cbe3c; continue; // 6cbe36: jmp 0x6cbe3c
      case 0x6cbe38:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cbe38: mov al, byte ptr [esp + 0x2c]
        pc = 0x6cbe3c; continue;
      case 0x6cbe3c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cbe3c: mov cl, byte ptr [esp + 0x13]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cbe40: mov dl, byte ptr [esp + 0x11]
        R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6cbe44: cmp dl, cl
        if (R.cL) { pc = 0x6cbe5a; continue; } // 6cbe46: jl 0x6cbe5a
        pc = 0x6cbe48; continue;
      case 0x6cbe48:
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cbe48: sub dl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cbe4a: mov cl, byte ptr [esp + 0x24]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cbe4e: add cl, al
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6cbe50: mov byte ptr [esp + 0x11], dl
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6cbe54: mov byte ptr [esp + 0x24], cl
        pc = 0x6cbe5e; continue; // 6cbe58: jmp 0x6cbe5e
      case 0x6cbe5a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cbe5a: mov cl, byte ptr [esp + 0x24]
        pc = 0x6cbe5e; continue;
      case 0x6cbe5e:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6cbe5e: test bl, bl
        if (R.cL) { pc = 0x6cc062; continue; } // 6cbe60: jl 0x6cc062
        pc = 0x6cbe66; continue;
      case 0x6cbe66:
        R.sub(((R.ebx >>> 0) & 0xff), 0x8, 8); // 6cbe66: cmp bl, 8
        if (!R.cLE) { pc = 0x6cc062; continue; } // 6cbe69: jg 0x6cc062
        pc = 0x6cbe6f; continue;
      case 0x6cbe6f:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6cbe6f: test cl, cl
        if (R.cL) { pc = 0x6cc062; continue; } // 6cbe71: jl 0x6cc062
        pc = 0x6cbe77; continue;
      case 0x6cbe77:
        R.sub(((R.ecx >>> 0) & 0xff), 0xb, 8); // 6cbe77: cmp cl, 0xb
        if (!R.cLE) { pc = 0x6cc062; continue; } // 6cbe7a: jg 0x6cc062
        pc = 0x6cbe80; continue;
      case 0x6cbe80:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cbe80: movsx eax, bl
        R.edi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cbe83: movsx edi, cl
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 6cbe86: lea ecx, [eax + eax*2]
        R.ecx = (((R.edi + R.ecx * 4) | 0)) | 0; // 6cbe89: lea ecx, [edi + ecx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6cbe8c: lea ecx, [ecx + ecx*4]
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 6cbe8f: lea edx, [ecx + ecx*8]
        R.ecx = (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cbe92: movsx ecx, byte ptr [esp + 0x20]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6cbe97: sub eax, ecx
        R.ebp = (((R.esi + R.edx * 2 + 0x215e) | 0)) | 0; // 6cbe99: lea ebp, [esi + edx*2 + 0x215e]
        R.edx = R.eax < 0 ? -1 : 0; // 6cbea0: cdq 
        R.ecx = ((R.eax >>> 0)) | 0; // 6cbea1: mov ecx, eax
        R.eax = ((R.edi >>> 0)) | 0; // 6cbea3: mov eax, edi
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6cbea5: xor ecx, edx
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6cbea7: sub ecx, edx
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6cbea9: mov edx, dword ptr [esp + 0x18]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6cbead: sub eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6cbeaf: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6cbeb0: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6cbeb2: sub eax, edx
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6cbeb4: test cl, cl
        if (R.cL) { pc = 0x6cbedd; continue; } // 6cbeb6: jl 0x6cbedd
        pc = 0x6cbeb8; continue;
      case 0x6cbeb8:
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 6cbeb8: cmp cl, 8
        if (!R.cLE) { pc = 0x6cbedd; continue; } // 6cbebb: jg 0x6cbedd
        pc = 0x6cbebd; continue;
      case 0x6cbebd:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cbebd: test al, al
        if (R.cL) { pc = 0x6cbedd; continue; } // 6cbebf: jl 0x6cbedd
        pc = 0x6cbec1; continue;
      case 0x6cbec1:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6cbec1: cmp al, 0xb
        if (!R.cLE) { pc = 0x6cbedd; continue; } // 6cbec3: jg 0x6cbedd
        pc = 0x6cbec5; continue;
      case 0x6cbec5:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cbec5: movsx eax, al
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6cbec8: lea edx, [eax + eax*8]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cbecb: movsx eax, cl
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6cbece: add edx, eax
        R.fpush(R.f32(((R.edx * 4 + 0xa15e44) | 0))); // 6cbed0: fld dword ptr [edx*4 + 0xa15e44]
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 6cbed7: fstp dword ptr [esp + 0x14]
        pc = 0x6cbee5; continue; // 6cbedb: jmp 0x6cbee5
      case 0x6cbedd:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x447a0000); // 6cbedd: mov dword ptr [esp + 0x14], 0x447a0000
        pc = 0x6cbee5; continue;
      case 0x6cbee5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cbee5: mov al, byte ptr [esi + 0x8eae]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6cbeeb: mov ecx, dword ptr [esp + 0x14]
        R.push(0x2); // 6cbeef: push 2
        R.push(0xffffffff); // 6cbef1: push -1
        R.push(0xffffffff); // 6cbef3: push -1
        R.push(0xffffffff); // 6cbef5: push -1
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cbef7: test al, al
        R.push((R.ecx >>> 0)); // 6cbef9: push ecx
        R.push((R.ebp >>> 0)); // 6cbefa: push ebp
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6cbefb: sete dl
        R.push((R.edx >>> 0)); // 6cbefe: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 6cbeff: mov ecx, esi
        R.call(0x6cd330, { n: 7, thisEcx: true, calleeClean: true }); // 6cbf01: call 0x6cd330
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cbf06: mov cl, byte ptr [esp + 0x10]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cbf0a: add cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cbf0c: mov al, byte ptr [esp + 0x12]
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6cbf10: mov byte ptr [esp + 0x10], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cbf14: mov cl, byte ptr [esp + 0x11]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cbf18: add cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cbf1a: mov al, byte ptr [esp + 0x28]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6cbf1e: inc bl
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6cbf20: mov byte ptr [esp + 0x11], cl
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6cbf24: cmp bl, al
        if (R.cLE) { pc = 0x6cbe38; continue; } // 6cbf26: jle 0x6cbe38
        pc = 0x6cbf2c; continue;
      case 0x6cbf2c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cbf2c: mov al, byte ptr [esp + 0x10]
        R.edi = (R.pop()) | 0; // 6cbf30: pop edi
        R.esi = (R.pop()) | 0; // 6cbf31: pop esi
        R.ebp = (R.pop()) | 0; // 6cbf32: pop ebp
        R.ebx = (R.pop()) | 0; // 6cbf33: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6cbf34: add esp, 0xc
        return R.ret(4); // 6cbf37: ret 0x10
      case 0x6cbf3a:
        R.edi = (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cbf3a: movsx edi, byte ptr [esp + 0x28]
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cbf3f: movsx edx, cl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cbf42: mov bl, byte ptr [esp + 0x24]
        R.edi = (R.sub((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 6cbf46: sub edi, edx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 6cbf48: mov dword ptr [esp + 0x18], edx
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6cbf4c: mov byte ptr [esp + 0x28], cl
        R.edx = ((R.edx & 0xffffff00) | (((!R.sf ? 1 : 0) & 0xff) << 0)) | 0; // 6cbf50: setns dl
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 6cbf53: dec edx
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6cbf54: mov cl, bl
        R.edx = (R.logic((R.edx >>> 0) & 0xfffffffe, 32)) | 0; // 6cbf56: and edx, 0xfffffffe
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0x0); // 6cbf59: mov byte ptr [esp + 0x11], 0
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 6cbf5e: inc edx
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.esp + 0x2c) | 0) >>> 0), 8); // 6cbf5f: cmp cl, byte ptr [esp + 0x2c]
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6cbf63: mov byte ptr [esp + 0x20], dl
        if (!R.cLE) { pc = 0x6cc062; continue; } // 6cbf67: jg 0x6cc062
        pc = 0x6cbf6d; continue;
      case 0x6cbf6d:
        pc = 0x6cbf77; continue; // 6cbf6d: jmp 0x6cbf77
      case 0x6cbf6f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cbf6f: mov al, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cbf73: mov dl, byte ptr [esp + 0x20]
        pc = 0x6cbf77; continue;
      case 0x6cbf77:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cbf77: mov cl, byte ptr [esp + 0x11]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6cbf7b: cmp cl, al
        if (R.cL) { pc = 0x6cbf91; continue; } // 6cbf7d: jl 0x6cbf91
        pc = 0x6cbf7f; continue;
      case 0x6cbf7f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cbf7f: sub cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cbf81: mov al, byte ptr [esp + 0x28]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cbf85: add al, dl
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6cbf87: mov byte ptr [esp + 0x11], cl
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cbf8b: mov byte ptr [esp + 0x28], al
        pc = 0x6cbf95; continue; // 6cbf8f: jmp 0x6cbf95
      case 0x6cbf91:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cbf91: mov al, byte ptr [esp + 0x28]
        pc = 0x6cbf95; continue;
      case 0x6cbf95:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cbf95: test al, al
        if (R.cL) { pc = 0x6cc062; continue; } // 6cbf97: jl 0x6cc062
        pc = 0x6cbf9d; continue;
      case 0x6cbf9d:
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 6cbf9d: cmp al, 8
        if (!R.cLE) { pc = 0x6cc062; continue; } // 6cbf9f: jg 0x6cc062
        pc = 0x6cbfa5; continue;
      case 0x6cbfa5:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6cbfa5: test bl, bl
        if (R.cL) { pc = 0x6cc062; continue; } // 6cbfa7: jl 0x6cc062
        pc = 0x6cbfad; continue;
      case 0x6cbfad:
        R.sub(((R.ebx >>> 0) & 0xff), 0xb, 8); // 6cbfad: cmp bl, 0xb
        if (!R.cLE) { pc = 0x6cc062; continue; } // 6cbfb0: jg 0x6cc062
        pc = 0x6cbfb6; continue;
      case 0x6cbfb6:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cbfb6: movsx eax, al
        R.edi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cbfb9: movsx edi, bl
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 6cbfbc: lea edx, [eax + eax*2]
        R.ecx = (((R.edi + R.edx * 4) | 0)) | 0; // 6cbfbf: lea ecx, [edi + edx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6cbfc2: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 6cbfc5: lea ecx, [ecx + ecx*8]
        R.ebp = (((R.esi + R.ecx * 2 + 0x215e) | 0)) | 0; // 6cbfc8: lea ebp, [esi + ecx*2 + 0x215e]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6cbfcf: mov ecx, dword ptr [esp + 0x18]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6cbfd3: sub eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 6cbfd5: cdq 
        R.ecx = ((R.eax >>> 0)) | 0; // 6cbfd6: mov ecx, eax
        R.eax = ((R.edi >>> 0)) | 0; // 6cbfd8: mov eax, edi
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6cbfda: xor ecx, edx
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6cbfdc: sub ecx, edx
        R.edx = (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cbfde: movsx edx, byte ptr [esp + 0x24]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6cbfe3: sub eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6cbfe5: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6cbfe6: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6cbfe8: sub eax, edx
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6cbfea: test cl, cl
        if (R.cL) { pc = 0x6cc013; continue; } // 6cbfec: jl 0x6cc013
        pc = 0x6cbfee; continue;
      case 0x6cbfee:
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 6cbfee: cmp cl, 8
        if (!R.cLE) { pc = 0x6cc013; continue; } // 6cbff1: jg 0x6cc013
        pc = 0x6cbff3; continue;
      case 0x6cbff3:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cbff3: test al, al
        if (R.cL) { pc = 0x6cc013; continue; } // 6cbff5: jl 0x6cc013
        pc = 0x6cbff7; continue;
      case 0x6cbff7:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6cbff7: cmp al, 0xb
        if (!R.cLE) { pc = 0x6cc013; continue; } // 6cbff9: jg 0x6cc013
        pc = 0x6cbffb; continue;
      case 0x6cbffb:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cbffb: movsx eax, al
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cbffe: movsx ecx, cl
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6cc001: lea eax, [eax + eax*8]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6cc004: add eax, ecx
        R.fpush(R.f32(((R.eax * 4 + 0xa15e44) | 0))); // 6cc006: fld dword ptr [eax*4 + 0xa15e44]
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 6cc00d: fstp dword ptr [esp + 0x14]
        pc = 0x6cc01b; continue; // 6cc011: jmp 0x6cc01b
      case 0x6cc013:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x447a0000); // 6cc013: mov dword ptr [esp + 0x14], 0x447a0000
        pc = 0x6cc01b; continue;
      case 0x6cc01b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc01b: mov al, byte ptr [esi + 0x8eae]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6cc021: mov edx, dword ptr [esp + 0x14]
        R.push(0x2); // 6cc025: push 2
        R.push(0xffffffff); // 6cc027: push -1
        R.push(0xffffffff); // 6cc029: push -1
        R.push(0xffffffff); // 6cc02b: push -1
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cc02d: test al, al
        R.push((R.edx >>> 0)); // 6cc02f: push edx
        R.push((R.ebp >>> 0)); // 6cc030: push ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6cc031: sete al
        R.push((R.eax >>> 0)); // 6cc034: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 6cc035: mov ecx, esi
        R.call(0x6cd330, { n: 7, thisEcx: true, calleeClean: true }); // 6cc037: call 0x6cd330
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc03c: mov cl, byte ptr [esp + 0x10]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc040: mov dl, byte ptr [esp + 0x11]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cc044: add cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc046: mov al, byte ptr [esp + 0x2c]
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6cc04a: mov byte ptr [esp + 0x10], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc04e: mov cl, byte ptr [esp + 0x13]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6cc052: inc bl
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cc054: add dl, cl
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6cc056: cmp bl, al
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6cc058: mov byte ptr [esp + 0x11], dl
        if (R.cLE) { pc = 0x6cbf6f; continue; } // 6cc05c: jle 0x6cbf6f
        pc = 0x6cc062; continue;
      case 0x6cc062:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cc062: mov al, byte ptr [esp + 0x10]
        R.edi = (R.pop()) | 0; // 6cc066: pop edi
        R.esi = (R.pop()) | 0; // 6cc067: pop esi
        R.ebp = (R.pop()) | 0; // 6cc068: pop ebp
        R.ebx = (R.pop()) | 0; // 6cc069: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6cc06a: add esp, 0xc
        return R.ret(4); // 6cc06d: ret 0x10
      default: throw new Error(`f_6cbc00: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
