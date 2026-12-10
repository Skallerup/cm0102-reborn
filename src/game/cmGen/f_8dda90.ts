// 0x8dda90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 8d1130=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8dda90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8dda90;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8dda90:
        R.eax = (0) | 0; // 8dda90: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 8dda96: push -1
        R.push(0x9645bb); // 8dda98: push 0x9645bb
        R.push((R.eax >>> 0)); // 8dda9d: push eax
        /* fs */ // 8dda9e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x15c, 32)) | 0; // 8ddaa5: sub esp, 0x15c
        R.push((R.ebx >>> 0)); // 8ddaab: push ebx
        R.push((R.ebp >>> 0)); // 8ddaac: push ebp
        R.push((R.esi >>> 0)); // 8ddaad: push esi
        R.esi = (R.m.u32(((R.esp + 0x178) | 0) >>> 0)) | 0; // 8ddaae: mov esi, dword ptr [esp + 0x178]
        R.ebx = ((R.ecx >>> 0)) | 0; // 8ddab5: mov ebx, ecx
        R.push((R.edi >>> 0)); // 8ddab7: push edi
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8ddab8: mov eax, dword ptr [esi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8ddabb: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8ddabe: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8ddac1: mov ecx, dword ptr [0xae1050]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8ddac7: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8ddaca: mov eax, dword ptr [0xae23bc]
        R.edi = (((R.eax + R.edx * 2) | 0)) | 0; // 8ddacf: lea edi, [eax + edx*2]
        R.push((R.edi >>> 0)); // 8ddad2: push edi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8ddad3: call 0x4cf5a0
        R.ebp = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8ddad8: mov ebp, dword ptr [0xae23b4]
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8ddade: mov dword ptr [0xae1080], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8ddae3: test eax, eax
        if (R.zf) { pc = 0x8ddb08; continue; } // 8ddae5: je 0x8ddb08
        pc = 0x8ddae7; continue;
      case 0x8ddae7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8ddae7: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8ddaea: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 8ddaed: cmp cl, 5
        if (R.zf) { pc = 0x8ddb08; continue; } // 8ddaf0: je 0x8ddb08
        pc = 0x8ddaf2; continue;
      case 0x8ddaf2:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8ddaf2: mov eax, dword ptr [eax + 4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8ddaf5: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8ddaf8: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8ddafb: add edx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 8ddafd: add eax, ebp
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 8ddaff: lea ecx, [eax + edx*4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 8ddb02: mov dword ptr [esp + 0x10], ecx
        pc = 0x8ddb10; continue; // 8ddb06: jmp 0x8ddb10
      case 0x8ddb08:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 8ddb08: mov dword ptr [esp + 0x10], 0
        pc = 0x8ddb10; continue;
      case 0x8ddb10:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8ddb10: mov eax, dword ptr [esi + 8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8ddb13: mov cl, byte ptr [esi + 0x2c]
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 8ddb16: add ebp, eax
        R.push(0x1e); // 8ddb18: push 0x1e
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8ddb1a: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8ddb1d: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8ddb20: add edx, eax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8ddb22: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xff), 0x11, 8); // 8ddb24: cmp cl, 0x11
        R.ecx = (((R.esp + 0xf8) | 0)) | 0; // 8ddb27: lea ecx, [esp + 0xf8]
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 8ddb2e: setne al
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 8ddb31: inc eax
        R.push((R.ecx >>> 0)); // 8ddb32: push ecx
        R.push((R.eax >>> 0)); // 8ddb33: push eax
        R.push((R.esi >>> 0)); // 8ddb34: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 8ddb35: mov ecx, ebx
        R.ebp = (((R.ebp + R.edx * 4) | 0)) | 0; // 8ddb37: lea ebp, [ebp + edx*4]
        R.call(0x8d1130, { n: 4, thisEcx: true, calleeClean: true }); // 8ddb3b: call 0x8d1130
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8ddb40: mov bl, al
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 8ddb42: test bl, bl
        if (R.zf) { pc = 0x8ddc47; continue; } // 8ddb44: je 0x8ddc47
        pc = 0x8ddb4a; continue;
      case 0x8ddb4a:
        R.push(0x0); // 8ddb4a: push 0
        R.push(0xfab); // 8ddb4c: push 0xfab
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 8ddb51: lea ecx, [esp + 0x1c]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 8ddb55: call 0x77bbe0
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8ddb5a: mov eax, dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x174) | 0) >>> 0, 0x0); // 8ddb5e: mov dword ptr [esp + 0x174], 0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8ddb69: test eax, eax
        if (R.zf) { pc = 0x8ddb71; continue; } // 8ddb6b: je 0x8ddb71
        pc = 0x8ddb6d; continue;
      case 0x8ddb6d:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8ddb6d: mov eax, dword ptr [eax]
        pc = 0x8ddb74; continue; // 8ddb6f: jmp 0x8ddb74
      case 0x8ddb71:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 8ddb71: or eax, 0xffffffff
        pc = 0x8ddb74; continue;
      case 0x8ddb74:
        R.push((R.eax >>> 0)); // 8ddb74: push eax
        R.push(0x0); // 8ddb75: push 0
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 8ddb77: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8ddb7b: call 0x785790
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8ddb80: mov edx, dword ptr [ebp]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8ddb83: lea ecx, [esp + 0x14]
        R.push((R.edx >>> 0)); // 8ddb87: push edx
        R.push(0x1); // 8ddb88: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8ddb8a: call 0x785790
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8ddb8f: mov eax, dword ptr [edi]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8ddb91: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 8ddb95: push eax
        R.push(0x2); // 8ddb96: push 2
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8ddb98: call 0x785790
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8ddb9d: mov ecx, dword ptr [edi + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8ddba0: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8ddba3: lea ecx, [esp + 0x14]
        R.push((R.edx >>> 0)); // 8ddba7: push edx
        R.push(0x3); // 8ddba8: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8ddbaa: call 0x785790
        R.eax = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 8ddbaf: mov eax, dword ptr [edi + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 8ddbb2: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 8ddbb5: push ecx
        R.push(0x4); // 8ddbb6: push 4
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 8ddbb8: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8ddbbc: call 0x785790
        R.edx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 8ddbc1: mov edx, dword ptr [edi + 0xc]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8ddbc4: lea ecx, [esp + 0x14]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 8ddbc8: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 8ddbcb: push eax
        R.push(0x5); // 8ddbcc: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8ddbce: call 0x785790
        R.ecx = (((R.m.u8(((R.esi + 0x2c) | 0) >>> 0)) << 24 >> 24)) | 0; // 8ddbd3: movsx ecx, byte ptr [esi + 0x2c]
        R.push((R.ecx >>> 0)); // 8ddbd7: push ecx
        R.push(0x6); // 8ddbd8: push 6
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 8ddbda: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8ddbde: call 0x785790
        R.push(0x0); // 8ddbe3: push 0
        R.push(0x7); // 8ddbe5: push 7
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 8ddbe7: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8ddbeb: call 0x785790
        R.push(0x0); // 8ddbf0: push 0
        R.push(0x8); // 8ddbf2: push 8
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 8ddbf4: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8ddbf8: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 8ddbfd: mov edx, dword ptr [esi + 0x20]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8ddc00: lea ecx, [esp + 0x14]
        R.push((R.edx >>> 0)); // 8ddc04: push edx
        R.push(0x9); // 8ddc05: push 9
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8ddc07: call 0x785790
        R.eax = (((R.m.u16(((R.esp + 0x180) | 0) >>> 0)) << 16 >> 16)) | 0; // 8ddc0c: movsx eax, word ptr [esp + 0x180]
        R.push((R.eax >>> 0)); // 8ddc14: push eax
        R.push(0xa); // 8ddc15: push 0xa
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 8ddc17: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8ddc1b: call 0x785790
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 8ddc20: test bl, bl
        if (R.cLE) { pc = 0x8ddc47; continue; } // 8ddc22: jle 0x8ddc47
        pc = 0x8ddc24; continue;
      case 0x8ddc24:
        R.esi = (((R.esp + 0xf4) | 0)) | 0; // 8ddc24: lea esi, [esp + 0xf4]
        R.edi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8ddc2b: movsx edi, bl
        pc = 0x8ddc2e; continue;
      case 0x8ddc2e:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8ddc2e: mov ecx, dword ptr [esi]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 8ddc30: lea edx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 8ddc34: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8ddc35: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 8ddc3b: push edx
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 8ddc3c: call 0x7861e0
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 8ddc41: add esi, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 8ddc44: dec edi
        if (!R.zf) { pc = 0x8ddc2e; continue; } // 8ddc45: jne 0x8ddc2e
        pc = 0x8ddc47; continue;
      case 0x8ddc47:
        R.ecx = (R.m.u32(((R.esp + 0x16c) | 0) >>> 0)) | 0; // 8ddc47: mov ecx, dword ptr [esp + 0x16c]
        R.edi = (R.pop()) | 0; // 8ddc4e: pop edi
        R.esi = (R.pop()) | 0; // 8ddc4f: pop esi
        R.ebp = (R.pop()) | 0; // 8ddc50: pop ebp
        R.ebx = (R.pop()) | 0; // 8ddc51: pop ebx
        /* fs */ // 8ddc52: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x168, 32)) | 0; // 8ddc59: add esp, 0x168
        return R.ret(2); // 8ddc5f: ret 8
      default: throw new Error(`f_8dda90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
