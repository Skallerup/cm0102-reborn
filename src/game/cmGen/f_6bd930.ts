// 0x6bd930 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6be120=1tc, 6ce460=1tc, 6d6f70=7tc, 6f0970=0t, 6f5810=1tc, 944c9f=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6bd930(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6bd930;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6bd930:
        R.push((R.ecx >>> 0)); // 6bd930: push ecx
        R.push((R.ebx >>> 0)); // 6bd931: push ebx
        R.push((R.ebp >>> 0)); // 6bd932: push ebp
        R.push((R.esi >>> 0)); // 6bd933: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6bd934: mov esi, ecx
        R.push((R.edi >>> 0)); // 6bd936: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6bd937: xor edi, edi
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eb2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd939: mov al, byte ptr [esi + 0x8eb2]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 6bd93f: mov dword ptr [esp + 0x10], edi
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6bd943: cmp al, 5
        if (R.zf) { pc = 0x6bde5c; continue; } // 6bd945: je 0x6bde5c
        pc = 0x6bd94b; continue;
      case 0x6bd94b:
        R.eax = (((R.m.u16(((R.esi + 0x8ed4) | 0) >>> 0)) << 16 >> 16)) | 0; // 6bd94b: movsx eax, word ptr [esi + 0x8ed4]
        R.ebx = (0x3de) | 0; // 6bd952: mov ebx, 0x3de
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 6bd957: cmp eax, ebx
        if (!R.cLE) { pc = 0x6bde37; continue; } // 6bd959: jg 0x6bde37
        pc = 0x6bd95f; continue;
      case 0x6bd95f:
        if (R.zf) { pc = 0x6bda68; continue; } // 6bd95f: je 0x6bda68
        pc = 0x6bd965; continue;
      case 0x6bd965:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6bd965: test eax, eax
        if (R.cL) { pc = 0x6bde49; continue; } // 6bd967: jl 0x6bde49
        pc = 0x6bd96d; continue;
      case 0x6bd96d:
        R.sub((R.eax >>> 0), 0x1, 32); // 6bd96d: cmp eax, 1
        if (R.cLE) { pc = 0x6bdfe5; continue; } // 6bd970: jle 0x6bdfe5
        pc = 0x6bd976; continue;
      case 0x6bd976:
        R.sub((R.eax >>> 0), 0x1ef, 32); // 6bd976: cmp eax, 0x1ef
        if (!R.zf) { pc = 0x6bde49; continue; } // 6bd97b: jne 0x6bde49
        pc = 0x6bd981; continue;
      case 0x6bd981:
        R.eax = (((R.m.u8(((R.esi + 0x8eb7) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bd981: movsx eax, byte ptr [esi + 0x8eb7]
        R.ecx = (((R.m.u16(((R.esi + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 6bd988: movsx ecx, word ptr [esi + 0x8ed0]
        R.eax = (R.add((R.eax >>> 0), 0x1ef, 32)) | 0; // 6bd98f: add eax, 0x1ef
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6bd994: cmp ecx, eax
        if (R.cLE) { pc = 0x6bde5c; continue; } // 6bd996: jle 0x6bde5c
        pc = 0x6bd99c; continue;
      case 0x6bd99c:
        R.edx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6bd99c: mov edx, dword ptr [esi + 0x4792]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xf5bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd9a2: mov al, byte ptr [esi + 0xf5bd]
        R.push((R.edi >>> 0)); // 6bd9a8: push edi
        R.push(0xffffffff); // 6bd9a9: push -1
        R.m.w8(((R.edx + 0x45) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bd9ab: mov byte ptr [edx + 0x45], al
        R.ecx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6bd9ae: mov ecx, dword ptr [esi + 0x4792]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xf5f3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bd9b4: mov dl, byte ptr [esi + 0xf5f3]
        R.push(0xffffffff); // 6bd9ba: push -1
        R.push((R.edi >>> 0)); // 6bd9bc: push edi
        R.push(0xffffffff); // 6bd9bd: push -1
        R.m.w8(((R.ecx + 0x46) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6bd9bf: mov byte ptr [ecx + 0x46], dl
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6bd9c2: mov ecx, dword ptr [esi + 0x8f7a]
        R.push((R.esi >>> 0)); // 6bd9c8: push esi
        R.push(0x20f1); // 6bd9c9: push 0x20f1
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6bd9ce: call 0x6d6f70
        R.push((R.ebx >>> 0)); // 6bd9d3: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 6bd9d4: mov ecx, esi
        R.m.w16(((R.esi + 0x8ed0) | 0) >>> 0, 0x1ef); // 6bd9d6: mov word ptr [esi + 0x8ed0], 0x1ef
        R.m.w8(((R.esi + 0x8eb7) | 0) >>> 0, 0x0); // 6bd9df: mov byte ptr [esi + 0x8eb7], 0
        R.call(0x6ce460, { n: 1, thisEcx: true, calleeClean: true }); // 6bd9e6: call 0x6ce460
        R.edi = (((R.esi + 0x4796) | 0)) | 0; // 6bd9eb: lea edi, [esi + 0x4796]
        R.ebp = (0x14) | 0; // 6bd9f1: mov ebp, 0x14
        pc = 0x6bd9f6; continue;
      case 0x6bd9f6:
        R.push(0x0); // 6bd9f6: push 0
        R.ecx = ((R.edi >>> 0)) | 0; // 6bd9f8: mov ecx, edi
        R.call(0x6f5810, { n: 1, thisEcx: true, calleeClean: true }); // 6bd9fa: call 0x6f5810
        R.edi = (R.add((R.edi >>> 0), 0x1be, 32)) | 0; // 6bd9ff: add edi, 0x1be
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 6bda05: dec ebp
        if (!R.zf) { pc = 0x6bd9f6; continue; } // 6bda06: jne 0x6bd9f6
        pc = 0x6bda08; continue;
      case 0x6bda08:
        R.edi = (((R.esi + 0x6a6e) | 0)) | 0; // 6bda08: lea edi, [esi + 0x6a6e]
        R.ebp = (0x14) | 0; // 6bda0e: mov ebp, 0x14
        pc = 0x6bda13; continue;
      case 0x6bda13:
        R.push(0x0); // 6bda13: push 0
        R.ecx = ((R.edi >>> 0)) | 0; // 6bda15: mov ecx, edi
        R.call(0x6f5810, { n: 1, thisEcx: true, calleeClean: true }); // 6bda17: call 0x6f5810
        R.edi = (R.add((R.edi >>> 0), 0x1be, 32)) | 0; // 6bda1c: add edi, 0x1be
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 6bda22: dec ebp
        if (!R.zf) { pc = 0x6bda13; continue; } // 6bda23: jne 0x6bda13
        pc = 0x6bda25; continue;
      case 0x6bda25:
        R.ecx = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6bda25: mov ecx, dword ptr [esi + 0xf582]
        R.m.w16(((R.esi + 0x8ed4) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 6bda2b: mov word ptr [esi + 0x8ed4], bx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6bda32: test ecx, ecx
        R.m.w8(((R.esi + 0x8eb2) | 0) >>> 0, 0x8); // 6bda34: mov byte ptr [esi + 0x8eb2], 8
        R.m.w8(((R.esi + 0x1ca) | 0) >>> 0, 0x0); // 6bda3b: mov byte ptr [esi + 0x1ca], 0
        if (R.zf) { pc = 0x6bda49; continue; } // 6bda42: je 0x6bda49
        pc = 0x6bda44; continue;
      case 0x6bda44:
        R.call(0x6f0970, { n: 0, thisEcx: true, calleeClean: false }); // 6bda44: call 0x6f0970
        pc = 0x6bda49; continue;
      case 0x6bda49:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eb6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bda49: mov al, byte ptr [esi + 0x8eb6]
        R.edi = (R.pop()) | 0; // 6bda4f: pop edi
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bda50: test al, al
        R.m.w8(((R.esi + 0x8eae) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bda52: mov byte ptr [esi + 0x8eae], al
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6bda58: sete al
        R.m.w8(((R.esi + 0x8eb6) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bda5b: mov byte ptr [esi + 0x8eb6], al
        R.esi = (R.pop()) | 0; // 6bda61: pop esi
        R.ebp = (R.pop()) | 0; // 6bda62: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6bda63: mov al, 1
        R.ebx = (R.pop()) | 0; // 6bda65: pop ebx
        R.ecx = (R.pop()) | 0; // 6bda66: pop ecx
        return R.ret(0); // 6bda67: ret 
      case 0x6bda68:
        R.ecx = (((R.m.u8(((R.esi + 0x8eb7) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bda68: movsx ecx, byte ptr [esi + 0x8eb7]
        R.edx = (((R.m.u16(((R.esi + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 6bda6f: movsx edx, word ptr [esi + 0x8ed0]
        R.ecx = (R.add((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 6bda76: add ecx, ebx
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 6bda78: cmp edx, ecx
        if (R.cLE) { pc = 0x6bde5c; continue; } // 6bda7a: jle 0x6bde5c
        pc = 0x6bda80; continue;
      case 0x6bda80:
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6bda80: mov eax, dword ptr [esi + 0x4792]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xf5bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bda86: mov cl, byte ptr [esi + 0xf5bd]
        R.m.w8(((R.eax + 0x43) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6bda8c: mov byte ptr [eax + 0x43], cl
        R.edx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6bda8f: mov edx, dword ptr [esi + 0x4792]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xf5f3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bda95: mov al, byte ptr [esi + 0xf5f3]
        R.m.w8(((R.edx + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bda9b: mov byte ptr [edx + 0x44], al
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6bda9e: mov eax, dword ptr [esi + 0x4792]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0x38) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6bdaa4: mov dx, word ptr [eax + 0x38]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bdaa8: mov cl, byte ptr [eax + 0x4b]
        R.logic(((R.edx >>> 0) & 0xff) & 0x2, 8); // 6bdaab: test dl, 2
        if (!R.zf) { pc = 0x6bdb99; continue; } // 6bdaae: jne 0x6bdb99
        pc = 0x6bdab4; continue;
      case 0x6bdab4:
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 6bdab4: cmp cl, 0xff
        if (R.zf) { pc = 0x6bdadb; continue; } // 6bdab7: je 0x6bdadb
        pc = 0x6bdab9; continue;
      case 0x6bdab9:
        R.logic(((R.edx >>> 0) & 0xff) & 0x4, 8); // 6bdab9: test dl, 4
        if (!R.zf) { pc = 0x6bdadb; continue; } // 6bdabc: jne 0x6bdadb
        pc = 0x6bdabe; continue;
      case 0x6bdabe:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bdabe: mov bl, byte ptr [eax + 0x44]
        R.sub(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6bdac1: cmp bl, cl
        if (R.zf) { pc = 0x6bdadb; continue; } // 6bdac3: je 0x6bdadb
        pc = 0x6bdac5; continue;
      case 0x6bdac5:
        R.edi = (((R.m.u8(((R.eax + 0x4c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bdac5: movsx edi, byte ptr [eax + 0x4c]
        R.ebx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bdac9: movsx ebx, bl
        R.edi = (R.add((R.edi >>> 0), (R.ebx >>> 0), 32)) | 0; // 6bdacc: add edi, ebx
        R.ebx = (((R.m.u8(((R.eax + 0x43) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bdace: movsx ebx, byte ptr [eax + 0x43]
        R.ebp = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bdad2: movsx ebp, cl
        R.ebx = (R.add((R.ebx >>> 0), (R.ebp >>> 0), 32)) | 0; // 6bdad5: add ebx, ebp
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 6bdad7: cmp ebx, edi
        if (R.zf) { pc = 0x6bdb25; continue; } // 6bdad9: je 0x6bdb25
        pc = 0x6bdadb; continue;
      case 0x6bdadb:
        R.logic(((R.edx >>> 0) & 0xff) & 0x1, 8); // 6bdadb: test dl, 1
        if (R.zf) { pc = 0x6bdb00; continue; } // 6bdade: je 0x6bdb00
        pc = 0x6bdae0; continue;
      case 0x6bdae0:
        R.edi = (((R.m.u8(((R.eax + 0x4c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bdae0: movsx edi, byte ptr [eax + 0x4c]
        R.ebx = (((R.m.u8(((R.eax + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bdae4: movsx ebx, byte ptr [eax + 0x44]
        R.edi = (R.add((R.edi >>> 0), (R.ebx >>> 0), 32)) | 0; // 6bdae8: add edi, ebx
        R.ebx = (((R.m.u8(((R.eax + 0x43) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bdaea: movsx ebx, byte ptr [eax + 0x43]
        R.ebp = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bdaee: movsx ebp, cl
        R.ebx = (R.add((R.ebx >>> 0), (R.ebp >>> 0), 32)) | 0; // 6bdaf1: add ebx, ebp
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 6bdaf3: cmp ebx, edi
        if (!R.zf) { pc = 0x6bdb00; continue; } // 6bdaf5: jne 0x6bdb00
        pc = 0x6bdaf7; continue;
      case 0x6bdaf7:
        R.m.w8(((R.esi + 0x8eb3) | 0) >>> 0, 0x4); // 6bdaf7: mov byte ptr [esi + 0x8eb3], 4
        pc = 0x6bdb37; continue; // 6bdafe: jmp 0x6bdb37
      case 0x6bdb00:
        R.logic(((R.edx >>> 0) & 0xff) & 0x20, 8); // 6bdb00: test dl, 0x20
        if (R.zf) { pc = 0x6bdb25; continue; } // 6bdb03: je 0x6bdb25
        pc = 0x6bdb05; continue;
      case 0x6bdb05:
        R.edx = (((R.m.u8(((R.eax + 0x4c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bdb05: movsx edx, byte ptr [eax + 0x4c]
        R.edi = (((R.m.u8(((R.eax + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bdb09: movsx edi, byte ptr [eax + 0x44]
        R.eax = (((R.m.u8(((R.eax + 0x43) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bdb0d: movsx eax, byte ptr [eax + 0x43]
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bdb11: movsx ecx, cl
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 6bdb14: add edx, edi
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6bdb16: add eax, ecx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 6bdb18: cmp eax, edx
        if (!R.zf) { pc = 0x6bdb25; continue; } // 6bdb1a: jne 0x6bdb25
        pc = 0x6bdb1c; continue;
      case 0x6bdb1c:
        R.m.w8(((R.esi + 0x8eb3) | 0) >>> 0, 0x1); // 6bdb1c: mov byte ptr [esi + 0x8eb3], 1
        pc = 0x6bdb37; continue; // 6bdb23: jmp 0x6bdb37
      case 0x6bdb25:
        R.push(0x0); // 6bdb25: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 6bdb27: mov ecx, esi
        R.call(0x6be120, { n: 1, thisEcx: true, calleeClean: true }); // 6bdb29: call 0x6be120
        R.push(0x1); // 6bdb2e: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 6bdb30: mov ecx, esi
        R.call(0x6be120, { n: 1, thisEcx: true, calleeClean: true }); // 6bdb32: call 0x6be120
        pc = 0x6bdb37; continue;
      case 0x6bdb37:
        R.m.w8(((R.esi + 0x8eb2) | 0) >>> 0, 0x8); // 6bdb37: mov byte ptr [esi + 0x8eb2], 8
        R.m.w8(((R.esi + 0x1ca) | 0) >>> 0, 0x0); // 6bdb3e: mov byte ptr [esi + 0x1ca], 0
        R.edi = (((R.esi + 0x4796) | 0)) | 0; // 6bdb45: lea edi, [esi + 0x4796]
        R.ebp = (0x14) | 0; // 6bdb4b: mov ebp, 0x14
        pc = 0x6bdb50; continue;
      case 0x6bdb50:
        R.push(0x1); // 6bdb50: push 1
        R.ecx = ((R.edi >>> 0)) | 0; // 6bdb52: mov ecx, edi
        R.call(0x6f5810, { n: 1, thisEcx: true, calleeClean: true }); // 6bdb54: call 0x6f5810
        R.edi = (R.add((R.edi >>> 0), 0x1be, 32)) | 0; // 6bdb59: add edi, 0x1be
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 6bdb5f: dec ebp
        if (!R.zf) { pc = 0x6bdb50; continue; } // 6bdb60: jne 0x6bdb50
        pc = 0x6bdb62; continue;
      case 0x6bdb62:
        R.edi = (((R.esi + 0x6a6e) | 0)) | 0; // 6bdb62: lea edi, [esi + 0x6a6e]
        R.ebp = (0x14) | 0; // 6bdb68: mov ebp, 0x14
        pc = 0x6bdb6d; continue;
      case 0x6bdb6d:
        R.push(0x1); // 6bdb6d: push 1
        R.ecx = ((R.edi >>> 0)) | 0; // 6bdb6f: mov ecx, edi
        R.call(0x6f5810, { n: 1, thisEcx: true, calleeClean: true }); // 6bdb71: call 0x6f5810
        R.edi = (R.add((R.edi >>> 0), 0x1be, 32)) | 0; // 6bdb76: add edi, 0x1be
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 6bdb7c: dec ebp
        if (!R.zf) { pc = 0x6bdb6d; continue; } // 6bdb7d: jne 0x6bdb6d
        pc = 0x6bdb7f; continue;
      case 0x6bdb7f:
        R.push(0x0); // 6bdb7f: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 6bdb81: mov ecx, esi
        R.call(0x6ce460, { n: 1, thisEcx: true, calleeClean: true }); // 6bdb83: call 0x6ce460
        R.m.w16(((R.esi + 0x8ed4) | 0) >>> 0, 0x0); // 6bdb88: mov word ptr [esi + 0x8ed4], 0
        R.edi = (R.pop()) | 0; // 6bdb91: pop edi
        R.esi = (R.pop()) | 0; // 6bdb92: pop esi
        R.ebp = (R.pop()) | 0; // 6bdb93: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 6bdb94: mov al, 4
        R.ebx = (R.pop()) | 0; // 6bdb96: pop ebx
        R.ecx = (R.pop()) | 0; // 6bdb97: pop ecx
        return R.ret(0); // 6bdb98: ret 
      case 0x6bdb99:
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 6bdb99: cmp cl, 0xff
        if (R.zf) { pc = 0x6bdd43; continue; } // 6bdb9c: je 0x6bdd43
        pc = 0x6bdba2; continue;
      case 0x6bdba2:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bdba2: mov bl, byte ptr [eax + 0x44]
        R.edi = (((R.m.u8(((R.eax + 0x4c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bdba5: movsx edi, byte ptr [eax + 0x4c]
        R.eax = (((R.m.u8(((R.eax + 0x43) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bdba9: movsx eax, byte ptr [eax + 0x43]
        R.ebp = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bdbad: movsx ebp, bl
        R.edi = (R.add((R.edi >>> 0), (R.ebp >>> 0), 32)) | 0; // 6bdbb0: add edi, ebp
        R.ebp = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bdbb2: movsx ebp, cl
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 6bdbb5: add eax, ebp
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6bdbb7: cmp eax, edi
        if (!R.zf) { pc = 0x6bdcd2; continue; } // 6bdbb9: jne 0x6bdcd2
        pc = 0x6bdbbf; continue;
      case 0x6bdbbf:
        R.eax = ((R.edx >>> 0)) | 0; // 6bdbbf: mov eax, edx
        R.eax = (R.logic((R.eax >>> 0) & 0x4, 32)) | 0; // 6bdbc1: and eax, 4
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6bdbc4: test ax, ax
        if (!R.zf) { pc = 0x6bdc56; continue; } // 6bdbc7: jne 0x6bdc56
        pc = 0x6bdbcd; continue;
      case 0x6bdbcd:
        R.sub(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6bdbcd: cmp bl, cl
        if (R.zf) { pc = 0x6bdc56; continue; } // 6bdbcf: je 0x6bdc56
        pc = 0x6bdbd5; continue;
      case 0x6bdbd5:
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6bdbd5: test ax, ax
        if (!R.zf) { pc = 0x6bdc56; continue; } // 6bdbd8: jne 0x6bdc56
        pc = 0x6bdbda; continue;
      case 0x6bdbda:
        R.edx = (R.logic((R.edx >>> 0) & 0x4000, 32)) | 0; // 6bdbda: and edx, 0x4000
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 6bdbe0: test dx, dx
        if (!R.zf) { pc = 0x6bdc56; continue; } // 6bdbe3: jne 0x6bdc56
        pc = 0x6bdbe5; continue;
      case 0x6bdbe5:
        R.push(0x0); // 6bdbe5: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 6bdbe7: mov ecx, esi
        R.m.w8(((R.esi + 0x8eb2) | 0) >>> 0, 0x8); // 6bdbe9: mov byte ptr [esi + 0x8eb2], 8
        R.m.w8(((R.esi + 0x1ca) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6bdbf0: mov byte ptr [esi + 0x1ca], dl
        R.m.w16(((R.esi + 0x8ed4) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6bdbf6: mov word ptr [esi + 0x8ed4], dx
        R.call(0x6be120, { n: 1, thisEcx: true, calleeClean: true }); // 6bdbfd: call 0x6be120
        R.push(0x1); // 6bdc02: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 6bdc04: mov ecx, esi
        R.call(0x6be120, { n: 1, thisEcx: true, calleeClean: true }); // 6bdc06: call 0x6be120
        R.edi = (((R.esi + 0x4796) | 0)) | 0; // 6bdc0b: lea edi, [esi + 0x4796]
        R.ebp = (0x14) | 0; // 6bdc11: mov ebp, 0x14
        pc = 0x6bdc16; continue;
      case 0x6bdc16:
        R.push(0x1); // 6bdc16: push 1
        R.ecx = ((R.edi >>> 0)) | 0; // 6bdc18: mov ecx, edi
        R.call(0x6f5810, { n: 1, thisEcx: true, calleeClean: true }); // 6bdc1a: call 0x6f5810
        R.edi = (R.add((R.edi >>> 0), 0x1be, 32)) | 0; // 6bdc1f: add edi, 0x1be
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 6bdc25: dec ebp
        if (!R.zf) { pc = 0x6bdc16; continue; } // 6bdc26: jne 0x6bdc16
        pc = 0x6bdc28; continue;
      case 0x6bdc28:
        R.edi = (((R.esi + 0x6a6e) | 0)) | 0; // 6bdc28: lea edi, [esi + 0x6a6e]
        R.ebp = (0x14) | 0; // 6bdc2e: mov ebp, 0x14
        pc = 0x6bdc33; continue;
      case 0x6bdc33:
        R.push(0x1); // 6bdc33: push 1
        R.ecx = ((R.edi >>> 0)) | 0; // 6bdc35: mov ecx, edi
        R.call(0x6f5810, { n: 1, thisEcx: true, calleeClean: true }); // 6bdc37: call 0x6f5810
        R.edi = (R.add((R.edi >>> 0), 0x1be, 32)) | 0; // 6bdc3c: add edi, 0x1be
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 6bdc42: dec ebp
        if (!R.zf) { pc = 0x6bdc33; continue; } // 6bdc43: jne 0x6bdc33
        pc = 0x6bdc45; continue;
      case 0x6bdc45:
        R.push(0x0); // 6bdc45: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 6bdc47: mov ecx, esi
        R.call(0x6ce460, { n: 1, thisEcx: true, calleeClean: true }); // 6bdc49: call 0x6ce460
        R.edi = (R.pop()) | 0; // 6bdc4e: pop edi
        R.esi = (R.pop()) | 0; // 6bdc4f: pop esi
        R.ebp = (R.pop()) | 0; // 6bdc50: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 6bdc51: mov al, 4
        R.ebx = (R.pop()) | 0; // 6bdc53: pop ebx
        R.ecx = (R.pop()) | 0; // 6bdc54: pop ecx
        return R.ret(0); // 6bdc55: ret 
      case 0x6bdc56:
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6bdc56: mov ecx, dword ptr [esi + 0x8f7a]
        R.push(0x0); // 6bdc5c: push 0
        R.push(0xffffffff); // 6bdc5e: push -1
        R.push(0xffffffff); // 6bdc60: push -1
        R.push(0x0); // 6bdc62: push 0
        R.push(0xffffffff); // 6bdc64: push -1
        R.push((R.esi >>> 0)); // 6bdc66: push esi
        R.push(0x20f2); // 6bdc67: push 0x20f2
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6bdc6c: call 0x6d6f70
        R.push(0x3de); // 6bdc71: push 0x3de
        R.ecx = ((R.esi >>> 0)) | 0; // 6bdc76: mov ecx, esi
        R.m.w16(((R.esi + 0x8ed0) | 0) >>> 0, 0x3de); // 6bdc78: mov word ptr [esi + 0x8ed0], 0x3de
        R.m.w8(((R.esi + 0x8eb7) | 0) >>> 0, 0x0); // 6bdc81: mov byte ptr [esi + 0x8eb7], 0
        R.m.w16(((R.esi + 0x8ed4) | 0) >>> 0, 0x483); // 6bdc88: mov word ptr [esi + 0x8ed4], 0x483
        R.call(0x6ce460, { n: 1, thisEcx: true, calleeClean: true }); // 6bdc91: call 0x6ce460
        R.ecx = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6bdc96: mov ecx, dword ptr [esi + 0xf582]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6bdc9c: test ecx, ecx
        if (R.zf) { pc = 0x6bdca5; continue; } // 6bdc9e: je 0x6bdca5
        pc = 0x6bdca0; continue;
      case 0x6bdca0:
        R.call(0x6f0970, { n: 0, thisEcx: true, calleeClean: false }); // 6bdca0: call 0x6f0970
        pc = 0x6bdca5; continue;
      case 0x6bdca5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eb6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bdca5: mov al, byte ptr [esi + 0x8eb6]
        R.m.w8(((R.esi + 0x8eb2) | 0) >>> 0, 0x8); // 6bdcab: mov byte ptr [esi + 0x8eb2], 8
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bdcb2: test al, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6bdcb4: sete cl
        R.m.w8(((R.esi + 0x1ca) | 0) >>> 0, 0x0); // 6bdcb7: mov byte ptr [esi + 0x1ca], 0
        R.m.w8(((R.esi + 0x8eae) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bdcbe: mov byte ptr [esi + 0x8eae], al
        R.m.w8(((R.esi + 0x8eb6) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6bdcc4: mov byte ptr [esi + 0x8eb6], cl
        R.edi = (R.pop()) | 0; // 6bdcca: pop edi
        R.esi = (R.pop()) | 0; // 6bdccb: pop esi
        R.ebp = (R.pop()) | 0; // 6bdccc: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 6bdccd: mov al, 2
        R.ebx = (R.pop()) | 0; // 6bdccf: pop ebx
        R.ecx = (R.pop()) | 0; // 6bdcd0: pop ecx
        return R.ret(0); // 6bdcd1: ret 
      case 0x6bdcd2:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 6bdcd2: xor ebx, ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 6bdcd4: mov ecx, esi
        R.push((R.ebx >>> 0)); // 6bdcd6: push ebx
        R.m.w8(((R.esi + 0x8eb2) | 0) >>> 0, 0x8); // 6bdcd7: mov byte ptr [esi + 0x8eb2], 8
        R.m.w8(((R.esi + 0x1ca) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6bdcde: mov byte ptr [esi + 0x1ca], bl
        R.m.w16(((R.esi + 0x8ed4) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 6bdce4: mov word ptr [esi + 0x8ed4], bx
        R.call(0x6be120, { n: 1, thisEcx: true, calleeClean: true }); // 6bdceb: call 0x6be120
        R.push(0x1); // 6bdcf0: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 6bdcf2: mov ecx, esi
        R.call(0x6be120, { n: 1, thisEcx: true, calleeClean: true }); // 6bdcf4: call 0x6be120
        R.edi = (((R.esi + 0x4796) | 0)) | 0; // 6bdcf9: lea edi, [esi + 0x4796]
        R.ebp = (0x14) | 0; // 6bdcff: mov ebp, 0x14
        pc = 0x6bdd04; continue;
      case 0x6bdd04:
        R.push(0x1); // 6bdd04: push 1
        R.ecx = ((R.edi >>> 0)) | 0; // 6bdd06: mov ecx, edi
        R.call(0x6f5810, { n: 1, thisEcx: true, calleeClean: true }); // 6bdd08: call 0x6f5810
        R.edi = (R.add((R.edi >>> 0), 0x1be, 32)) | 0; // 6bdd0d: add edi, 0x1be
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 6bdd13: dec ebp
        if (!R.zf) { pc = 0x6bdd04; continue; } // 6bdd14: jne 0x6bdd04
        pc = 0x6bdd16; continue;
      case 0x6bdd16:
        R.edi = (((R.esi + 0x6a6e) | 0)) | 0; // 6bdd16: lea edi, [esi + 0x6a6e]
        R.ebp = (0x14) | 0; // 6bdd1c: mov ebp, 0x14
        pc = 0x6bdd21; continue;
      case 0x6bdd21:
        R.push(0x1); // 6bdd21: push 1
        R.ecx = ((R.edi >>> 0)) | 0; // 6bdd23: mov ecx, edi
        R.call(0x6f5810, { n: 1, thisEcx: true, calleeClean: true }); // 6bdd25: call 0x6f5810
        R.edi = (R.add((R.edi >>> 0), 0x1be, 32)) | 0; // 6bdd2a: add edi, 0x1be
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 6bdd30: dec ebp
        if (!R.zf) { pc = 0x6bdd21; continue; } // 6bdd31: jne 0x6bdd21
        pc = 0x6bdd33; continue;
      case 0x6bdd33:
        R.push((R.ebx >>> 0)); // 6bdd33: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 6bdd34: mov ecx, esi
        R.call(0x6ce460, { n: 1, thisEcx: true, calleeClean: true }); // 6bdd36: call 0x6ce460
        R.edi = (R.pop()) | 0; // 6bdd3b: pop edi
        R.esi = (R.pop()) | 0; // 6bdd3c: pop esi
        R.ebp = (R.pop()) | 0; // 6bdd3d: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 6bdd3e: mov al, 4
        R.ebx = (R.pop()) | 0; // 6bdd40: pop ebx
        R.ecx = (R.pop()) | 0; // 6bdd41: pop ecx
        return R.ret(0); // 6bdd42: ret 
      case 0x6bdd43:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bdd43: mov dl, byte ptr [eax + 0x43]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bdd46: mov cl, byte ptr [eax + 0x44]
        R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6bdd49: cmp dl, cl
        if (!R.zf) { pc = 0x6bddc3; continue; } // 6bdd4b: jne 0x6bddc3
        pc = 0x6bdd4d; continue;
      case 0x6bdd4d:
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6bdd4d: mov ecx, dword ptr [esi + 0x8f7a]
        R.push(0x0); // 6bdd53: push 0
        R.push(0xffffffff); // 6bdd55: push -1
        R.push(0xffffffff); // 6bdd57: push -1
        R.push(0x0); // 6bdd59: push 0
        R.push(0xffffffff); // 6bdd5b: push -1
        R.push((R.esi >>> 0)); // 6bdd5d: push esi
        R.push(0x20f2); // 6bdd5e: push 0x20f2
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6bdd63: call 0x6d6f70
        R.ecx = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6bdd68: mov ecx, dword ptr [esi + 0xf582]
        R.m.w16(((R.esi + 0x8ed0) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 6bdd6e: mov word ptr [esi + 0x8ed0], bx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6bdd75: test ecx, ecx
        R.m.w8(((R.esi + 0x8eb7) | 0) >>> 0, 0x0); // 6bdd77: mov byte ptr [esi + 0x8eb7], 0
        R.m.w16(((R.esi + 0x8ed4) | 0) >>> 0, 0x483); // 6bdd7e: mov word ptr [esi + 0x8ed4], 0x483
        if (R.zf) { pc = 0x6bdd8e; continue; } // 6bdd87: je 0x6bdd8e
        pc = 0x6bdd89; continue;
      case 0x6bdd89:
        R.call(0x6f0970, { n: 0, thisEcx: true, calleeClean: false }); // 6bdd89: call 0x6f0970
        pc = 0x6bdd8e; continue;
      case 0x6bdd8e:
        R.push((R.ebx >>> 0)); // 6bdd8e: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 6bdd8f: mov ecx, esi
        R.call(0x6ce460, { n: 1, thisEcx: true, calleeClean: true }); // 6bdd91: call 0x6ce460
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eb6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bdd96: mov al, byte ptr [esi + 0x8eb6]
        R.m.w8(((R.esi + 0x8eb2) | 0) >>> 0, 0x8); // 6bdd9c: mov byte ptr [esi + 0x8eb2], 8
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bdda3: test al, al
        R.m.w8(((R.esi + 0x8eae) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bdda5: mov byte ptr [esi + 0x8eae], al
        R.m.w8(((R.esi + 0x1ca) | 0) >>> 0, 0x0); // 6bddab: mov byte ptr [esi + 0x1ca], 0
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6bddb2: sete al
        R.m.w8(((R.esi + 0x8eb6) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bddb5: mov byte ptr [esi + 0x8eb6], al
        R.edi = (R.pop()) | 0; // 6bddbb: pop edi
        R.esi = (R.pop()) | 0; // 6bddbc: pop esi
        R.ebp = (R.pop()) | 0; // 6bddbd: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 6bddbe: mov al, 2
        R.ebx = (R.pop()) | 0; // 6bddc0: pop ebx
        R.ecx = (R.pop()) | 0; // 6bddc1: pop ecx
        return R.ret(0); // 6bddc2: ret 
      case 0x6bddc3:
        R.push(0x0); // 6bddc3: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 6bddc5: mov ecx, esi
        R.m.w8(((R.esi + 0x8eb2) | 0) >>> 0, 0x8); // 6bddc7: mov byte ptr [esi + 0x8eb2], 8
        R.m.w8(((R.esi + 0x1ca) | 0) >>> 0, 0x0); // 6bddce: mov byte ptr [esi + 0x1ca], 0
        R.m.w16(((R.esi + 0x8ed4) | 0) >>> 0, 0x0); // 6bddd5: mov word ptr [esi + 0x8ed4], 0
        R.call(0x6be120, { n: 1, thisEcx: true, calleeClean: true }); // 6bddde: call 0x6be120
        R.push(0x1); // 6bdde3: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 6bdde5: mov ecx, esi
        R.call(0x6be120, { n: 1, thisEcx: true, calleeClean: true }); // 6bdde7: call 0x6be120
        R.edi = (((R.esi + 0x4796) | 0)) | 0; // 6bddec: lea edi, [esi + 0x4796]
        R.ebp = (0x14) | 0; // 6bddf2: mov ebp, 0x14
        pc = 0x6bddf7; continue;
      case 0x6bddf7:
        R.push(0x1); // 6bddf7: push 1
        R.ecx = ((R.edi >>> 0)) | 0; // 6bddf9: mov ecx, edi
        R.call(0x6f5810, { n: 1, thisEcx: true, calleeClean: true }); // 6bddfb: call 0x6f5810
        R.edi = (R.add((R.edi >>> 0), 0x1be, 32)) | 0; // 6bde00: add edi, 0x1be
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 6bde06: dec ebp
        if (!R.zf) { pc = 0x6bddf7; continue; } // 6bde07: jne 0x6bddf7
        pc = 0x6bde09; continue;
      case 0x6bde09:
        R.edi = (((R.esi + 0x6a6e) | 0)) | 0; // 6bde09: lea edi, [esi + 0x6a6e]
        R.ebp = (0x14) | 0; // 6bde0f: mov ebp, 0x14
        pc = 0x6bde14; continue;
      case 0x6bde14:
        R.push(0x1); // 6bde14: push 1
        R.ecx = ((R.edi >>> 0)) | 0; // 6bde16: mov ecx, edi
        R.call(0x6f5810, { n: 1, thisEcx: true, calleeClean: true }); // 6bde18: call 0x6f5810
        R.edi = (R.add((R.edi >>> 0), 0x1be, 32)) | 0; // 6bde1d: add edi, 0x1be
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 6bde23: dec ebp
        if (!R.zf) { pc = 0x6bde14; continue; } // 6bde24: jne 0x6bde14
        pc = 0x6bde26; continue;
      case 0x6bde26:
        R.push(0x0); // 6bde26: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 6bde28: mov ecx, esi
        R.call(0x6ce460, { n: 1, thisEcx: true, calleeClean: true }); // 6bde2a: call 0x6ce460
        R.edi = (R.pop()) | 0; // 6bde2f: pop edi
        R.esi = (R.pop()) | 0; // 6bde30: pop esi
        R.ebp = (R.pop()) | 0; // 6bde31: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 6bde32: mov al, 4
        R.ebx = (R.pop()) | 0; // 6bde34: pop ebx
        R.ecx = (R.pop()) | 0; // 6bde35: pop ecx
        return R.ret(0); // 6bde36: ret 
      case 0x6bde37:
        R.sub((R.eax >>> 0), 0x483, 32); // 6bde37: cmp eax, 0x483
        if (R.zf) { pc = 0x6bdfed; continue; } // 6bde3c: je 0x6bdfed
        pc = 0x6bde42; continue;
      case 0x6bde42:
        R.sub((R.eax >>> 0), 0x528, 32); // 6bde42: cmp eax, 0x528
        if (R.zf) { pc = 0x6bde64; continue; } // 6bde47: je 0x6bde64
        pc = 0x6bde49; continue;
      case 0x6bde49:
        R.push((R.eax >>> 0)); // 6bde49: push eax
        R.push(0xa158f8); // 6bde4a: push 0xa158f8
        R.push(0xde1f64); // 6bde4f: push 0xde1f64
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 6bde54: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6bde59: add esp, 0xc
        pc = 0x6bde5c; continue;
      case 0x6bde5c:
        R.edi = (R.pop()) | 0; // 6bde5c: pop edi
        R.esi = (R.pop()) | 0; // 6bde5d: pop esi
        R.ebp = (R.pop()) | 0; // 6bde5e: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6bde5f: xor al, al
        R.ebx = (R.pop()) | 0; // 6bde61: pop ebx
        R.ecx = (R.pop()) | 0; // 6bde62: pop ecx
        return R.ret(0); // 6bde63: ret 
      case 0x6bde64:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1a8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bde64: mov al, byte ptr [esi + 0x1a8]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bde6a: test al, al
        if (!R.zf) { pc = 0x6bde86; continue; } // 6bde6c: jne 0x6bde86
        pc = 0x6bde6e; continue;
      case 0x6bde6e:
        R.ecx = (((R.m.u8(((R.esi + 0x8eb7) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bde6e: movsx ecx, byte ptr [esi + 0x8eb7]
        R.edx = (((R.m.u16(((R.esi + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 6bde75: movsx edx, word ptr [esi + 0x8ed0]
        R.ecx = (R.add((R.ecx >>> 0), 0x528, 32)) | 0; // 6bde7c: add ecx, 0x528
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 6bde82: cmp edx, ecx
        if (R.cLE) { pc = 0x6bde5c; continue; } // 6bde84: jle 0x6bde5c
        pc = 0x6bde86; continue;
      case 0x6bde86:
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6bde86: mov eax, dword ptr [esi + 0x4792]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xf5bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bde8c: mov cl, byte ptr [esi + 0xf5bd]
        R.m.w8(((R.eax + 0x47) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6bde92: mov byte ptr [eax + 0x47], cl
        R.edx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6bde95: mov edx, dword ptr [esi + 0x4792]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xf5f3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bde9b: mov al, byte ptr [esi + 0xf5f3]
        R.m.w8(((R.edx + 0x48) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bdea1: mov byte ptr [edx + 0x48], al
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6bdea4: mov eax, dword ptr [esi + 0x4792]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bdeaa: mov cl, byte ptr [eax + 0x4b]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 6bdead: cmp cl, 0xff
        if (R.zf) { pc = 0x6bdf10; continue; } // 6bdeb0: je 0x6bdf10
        pc = 0x6bdeb2; continue;
      case 0x6bdeb2:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0x38) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6bdeb2: mov dx, word ptr [eax + 0x38]
        R.ebx = ((R.edx >>> 0)) | 0; // 6bdeb6: mov ebx, edx
        R.ebx = (R.logic((R.ebx >>> 0) & 0x4000, 32)) | 0; // 6bdeb8: and ebx, 0x4000
        R.logic(((R.ebx >>> 0) & 0xffff) & ((R.ebx >>> 0) & 0xffff), 16); // 6bdebe: test bx, bx
        if (R.zf) { pc = 0x6bdeed; continue; } // 6bdec1: je 0x6bdeed
        pc = 0x6bdec3; continue;
      case 0x6bdec3:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x48) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bdec3: mov dl, byte ptr [eax + 0x48]
        R.edi = (((R.m.u8(((R.eax + 0x4c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bdec6: movsx edi, byte ptr [eax + 0x4c]
        R.ebx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bdeca: movsx ebx, dl
        R.edi = (R.add((R.edi >>> 0), (R.ebx >>> 0), 32)) | 0; // 6bdecd: add edi, ebx
        R.ebx = (((R.m.u8(((R.eax + 0x47) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bdecf: movsx ebx, byte ptr [eax + 0x47]
        R.ebp = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bded3: movsx ebp, cl
        R.ebx = (R.add((R.ebx >>> 0), (R.ebp >>> 0), 32)) | 0; // 6bded6: add ebx, ebp
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 6bded8: cmp ebx, edi
        if (!R.zf) { pc = 0x6bdf1d; continue; } // 6bdeda: jne 0x6bdf1d
        pc = 0x6bdedc; continue;
      case 0x6bdedc:
        R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6bdedc: cmp dl, cl
        if (!R.zf) { pc = 0x6bdf1d; continue; } // 6bdede: jne 0x6bdf1d
        pc = 0x6bdee0; continue;
      case 0x6bdee0:
        R.logic(R.m.u8(((R.eax + 0x38) | 0) >>> 0) & 0x21, 8); // 6bdee0: test byte ptr [eax + 0x38], 0x21
        if (R.zf) { pc = 0x6bdf1d; continue; } // 6bdee4: je 0x6bdf1d
        pc = 0x6bdee6; continue;
      case 0x6bdee6:
        R.edi = (0x1) | 0; // 6bdee6: mov edi, 1
        pc = 0x6bdf21; continue; // 6bdeeb: jmp 0x6bdf21
      case 0x6bdeed:
        R.ebx = (((R.m.u8(((R.eax + 0x4c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bdeed: movsx ebx, byte ptr [eax + 0x4c]
        R.ebp = (((R.m.u8(((R.eax + 0x48) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bdef1: movsx ebp, byte ptr [eax + 0x48]
        R.ebx = (R.add((R.ebx >>> 0), (R.ebp >>> 0), 32)) | 0; // 6bdef5: add ebx, ebp
        R.ebp = (((R.m.u8(((R.eax + 0x47) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bdef7: movsx ebp, byte ptr [eax + 0x47]
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bdefb: movsx ecx, cl
        R.ebp = (R.add((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 6bdefe: add ebp, ecx
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 6bdf00: cmp ebp, ebx
        if (!R.zf) { pc = 0x6bdf21; continue; } // 6bdf02: jne 0x6bdf21
        pc = 0x6bdf04; continue;
      case 0x6bdf04:
        R.logic(((R.edx >>> 0) & 0xff) & 0x21, 8); // 6bdf04: test dl, 0x21
        if (R.zf) { pc = 0x6bdf21; continue; } // 6bdf07: je 0x6bdf21
        pc = 0x6bdf09; continue;
      case 0x6bdf09:
        R.edi = (0x1) | 0; // 6bdf09: mov edi, 1
        pc = 0x6bdf21; continue; // 6bdf0e: jmp 0x6bdf21
      case 0x6bdf10:
        R.logic(R.m.u8(((R.eax + 0x38) | 0) >>> 0) & 0x21, 8); // 6bdf10: test byte ptr [eax + 0x38], 0x21
        if (R.zf) { pc = 0x6bdf21; continue; } // 6bdf14: je 0x6bdf21
        pc = 0x6bdf16; continue;
      case 0x6bdf16:
        R.edi = (0x1) | 0; // 6bdf16: mov edi, 1
        pc = 0x6bdf21; continue; // 6bdf1b: jmp 0x6bdf21
      case 0x6bdf1d:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6bdf1d: mov edi, dword ptr [esp + 0x10]
        pc = 0x6bdf21; continue;
      case 0x6bdf21:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x38) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6bdf21: mov cx, word ptr [eax + 0x38]
        R.logic(((R.ecx >>> 0) & 0xff) & 0x1, 8); // 6bdf25: test cl, 1
        if (R.zf) { pc = 0x6bdf4f; continue; } // 6bdf28: je 0x6bdf4f
        pc = 0x6bdf2a; continue;
      case 0x6bdf2a:
        R.edx = (((R.m.u8(((R.eax + 0x48) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bdf2a: movsx edx, byte ptr [eax + 0x48]
        R.ebx = (((R.m.u8(((R.eax + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bdf2e: movsx ebx, byte ptr [eax + 0x44]
        R.ebp = (((R.m.u8(((R.eax + 0x43) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bdf32: movsx ebp, byte ptr [eax + 0x43]
        R.edx = (R.sub((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 6bdf36: sub edx, ebx
        R.ebx = (((R.m.u8(((R.eax + 0x47) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bdf38: movsx ebx, byte ptr [eax + 0x47]
        R.ebx = (R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32)) | 0; // 6bdf3c: sub ebx, ebp
        R.sub((R.ebx >>> 0), (R.edx >>> 0), 32); // 6bdf3e: cmp ebx, edx
        if (!R.zf) { pc = 0x6bdf4f; continue; } // 6bdf40: jne 0x6bdf4f
        pc = 0x6bdf42; continue;
      case 0x6bdf42:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6bdf42: test edi, edi
        if (R.zf) { pc = 0x6bdf4f; continue; } // 6bdf44: je 0x6bdf4f
        pc = 0x6bdf46; continue;
      case 0x6bdf46:
        R.m.w8(((R.esi + 0x8eb3) | 0) >>> 0, 0x4); // 6bdf46: mov byte ptr [esi + 0x8eb3], 4
        pc = 0x6bdf8b; continue; // 6bdf4d: jmp 0x6bdf8b
      case 0x6bdf4f:
        R.logic(((R.ecx >>> 0) & 0xff) & 0x20, 8); // 6bdf4f: test cl, 0x20
        if (R.zf) { pc = 0x6bdf79; continue; } // 6bdf52: je 0x6bdf79
        pc = 0x6bdf54; continue;
      case 0x6bdf54:
        R.ecx = (((R.m.u8(((R.eax + 0x48) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bdf54: movsx ecx, byte ptr [eax + 0x48]
        R.edx = (((R.m.u8(((R.eax + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bdf58: movsx edx, byte ptr [eax + 0x44]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6bdf5c: sub ecx, edx
        R.edx = (((R.m.u8(((R.eax + 0x47) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bdf5e: movsx edx, byte ptr [eax + 0x47]
        R.eax = (((R.m.u8(((R.eax + 0x43) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bdf62: movsx eax, byte ptr [eax + 0x43]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bdf66: sub edx, eax
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 6bdf68: cmp edx, ecx
        if (!R.zf) { pc = 0x6bdf79; continue; } // 6bdf6a: jne 0x6bdf79
        pc = 0x6bdf6c; continue;
      case 0x6bdf6c:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6bdf6c: test edi, edi
        if (R.zf) { pc = 0x6bdf79; continue; } // 6bdf6e: je 0x6bdf79
        pc = 0x6bdf70; continue;
      case 0x6bdf70:
        R.m.w8(((R.esi + 0x8eb3) | 0) >>> 0, 0x1); // 6bdf70: mov byte ptr [esi + 0x8eb3], 1
        pc = 0x6bdf8b; continue; // 6bdf77: jmp 0x6bdf8b
      case 0x6bdf79:
        R.push(0x0); // 6bdf79: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 6bdf7b: mov ecx, esi
        R.call(0x6be120, { n: 1, thisEcx: true, calleeClean: true }); // 6bdf7d: call 0x6be120
        R.push(0x1); // 6bdf82: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 6bdf84: mov ecx, esi
        R.call(0x6be120, { n: 1, thisEcx: true, calleeClean: true }); // 6bdf86: call 0x6be120
        pc = 0x6bdf8b; continue;
      case 0x6bdf8b:
        R.m.w8(((R.esi + 0x8eb2) | 0) >>> 0, 0x8); // 6bdf8b: mov byte ptr [esi + 0x8eb2], 8
        R.m.w8(((R.esi + 0x1ca) | 0) >>> 0, 0x0); // 6bdf92: mov byte ptr [esi + 0x1ca], 0
        R.m.w16(((R.esi + 0x8ed4) | 0) >>> 0, 0x1); // 6bdf99: mov word ptr [esi + 0x8ed4], 1
        R.edi = (((R.esi + 0x4796) | 0)) | 0; // 6bdfa2: lea edi, [esi + 0x4796]
        R.ebx = (0x14) | 0; // 6bdfa8: mov ebx, 0x14
        pc = 0x6bdfad; continue;
      case 0x6bdfad:
        R.push(0x1); // 6bdfad: push 1
        R.ecx = ((R.edi >>> 0)) | 0; // 6bdfaf: mov ecx, edi
        R.call(0x6f5810, { n: 1, thisEcx: true, calleeClean: true }); // 6bdfb1: call 0x6f5810
        R.edi = (R.add((R.edi >>> 0), 0x1be, 32)) | 0; // 6bdfb6: add edi, 0x1be
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 6bdfbc: dec ebx
        if (!R.zf) { pc = 0x6bdfad; continue; } // 6bdfbd: jne 0x6bdfad
        pc = 0x6bdfbf; continue;
      case 0x6bdfbf:
        R.edi = (((R.esi + 0x6a6e) | 0)) | 0; // 6bdfbf: lea edi, [esi + 0x6a6e]
        R.ebx = (0x14) | 0; // 6bdfc5: mov ebx, 0x14
        pc = 0x6bdfca; continue;
      case 0x6bdfca:
        R.push(0x1); // 6bdfca: push 1
        R.ecx = ((R.edi >>> 0)) | 0; // 6bdfcc: mov ecx, edi
        R.call(0x6f5810, { n: 1, thisEcx: true, calleeClean: true }); // 6bdfce: call 0x6f5810
        R.edi = (R.add((R.edi >>> 0), 0x1be, 32)) | 0; // 6bdfd3: add edi, 0x1be
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 6bdfd9: dec ebx
        if (!R.zf) { pc = 0x6bdfca; continue; } // 6bdfda: jne 0x6bdfca
        pc = 0x6bdfdc; continue;
      case 0x6bdfdc:
        R.push(0x1); // 6bdfdc: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 6bdfde: mov ecx, esi
        R.call(0x6ce460, { n: 1, thisEcx: true, calleeClean: true }); // 6bdfe0: call 0x6ce460
        pc = 0x6bdfe5; continue;
      case 0x6bdfe5:
        R.edi = (R.pop()) | 0; // 6bdfe5: pop edi
        R.esi = (R.pop()) | 0; // 6bdfe6: pop esi
        R.ebp = (R.pop()) | 0; // 6bdfe7: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 6bdfe8: mov al, 4
        R.ebx = (R.pop()) | 0; // 6bdfea: pop ebx
        R.ecx = (R.pop()) | 0; // 6bdfeb: pop ecx
        return R.ret(0); // 6bdfec: ret 
      case 0x6bdfed:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1a8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bdfed: mov al, byte ptr [esi + 0x1a8]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bdff3: test al, al
        if (R.zf) { pc = 0x6be08d; continue; } // 6bdff5: je 0x6be08d
        pc = 0x6bdffb; continue;
      case 0x6bdffb:
        R.ecx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6bdffb: mov ecx, dword ptr [esi + 0x4792]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xf5bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6be001: mov dl, byte ptr [esi + 0xf5bd]
        R.push(0x0); // 6be007: push 0
        R.m.w8(((R.ecx + 0x47) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6be009: mov byte ptr [ecx + 0x47], dl
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6be00c: mov eax, dword ptr [esi + 0x4792]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xf5f3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6be012: mov cl, byte ptr [esi + 0xf5f3]
        R.m.w8(((R.eax + 0x48) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6be018: mov byte ptr [eax + 0x48], cl
        R.ecx = ((R.esi >>> 0)) | 0; // 6be01b: mov ecx, esi
        R.m.w8(((R.esi + 0x8eb2) | 0) >>> 0, 0x8); // 6be01d: mov byte ptr [esi + 0x8eb2], 8
        R.m.w8(((R.esi + 0x1ca) | 0) >>> 0, 0x0); // 6be024: mov byte ptr [esi + 0x1ca], 0
        R.m.w16(((R.esi + 0x8ed4) | 0) >>> 0, 0x1); // 6be02b: mov word ptr [esi + 0x8ed4], 1
        R.call(0x6be120, { n: 1, thisEcx: true, calleeClean: true }); // 6be034: call 0x6be120
        R.push(0x1); // 6be039: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 6be03b: mov ecx, esi
        R.call(0x6be120, { n: 1, thisEcx: true, calleeClean: true }); // 6be03d: call 0x6be120
        R.edi = (((R.esi + 0x4796) | 0)) | 0; // 6be042: lea edi, [esi + 0x4796]
        R.ebx = (0x14) | 0; // 6be048: mov ebx, 0x14
        pc = 0x6be04d; continue;
      case 0x6be04d:
        R.push(0x1); // 6be04d: push 1
        R.ecx = ((R.edi >>> 0)) | 0; // 6be04f: mov ecx, edi
        R.call(0x6f5810, { n: 1, thisEcx: true, calleeClean: true }); // 6be051: call 0x6f5810
        R.edi = (R.add((R.edi >>> 0), 0x1be, 32)) | 0; // 6be056: add edi, 0x1be
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 6be05c: dec ebx
        if (!R.zf) { pc = 0x6be04d; continue; } // 6be05d: jne 0x6be04d
        pc = 0x6be05f; continue;
      case 0x6be05f:
        R.edi = (((R.esi + 0x6a6e) | 0)) | 0; // 6be05f: lea edi, [esi + 0x6a6e]
        R.ebx = (0x14) | 0; // 6be065: mov ebx, 0x14
        pc = 0x6be06a; continue;
      case 0x6be06a:
        R.push(0x1); // 6be06a: push 1
        R.ecx = ((R.edi >>> 0)) | 0; // 6be06c: mov ecx, edi
        R.call(0x6f5810, { n: 1, thisEcx: true, calleeClean: true }); // 6be06e: call 0x6f5810
        R.edi = (R.add((R.edi >>> 0), 0x1be, 32)) | 0; // 6be073: add edi, 0x1be
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 6be079: dec ebx
        if (!R.zf) { pc = 0x6be06a; continue; } // 6be07a: jne 0x6be06a
        pc = 0x6be07c; continue;
      case 0x6be07c:
        R.push(0x1); // 6be07c: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 6be07e: mov ecx, esi
        R.call(0x6ce460, { n: 1, thisEcx: true, calleeClean: true }); // 6be080: call 0x6ce460
        R.edi = (R.pop()) | 0; // 6be085: pop edi
        R.esi = (R.pop()) | 0; // 6be086: pop esi
        R.ebp = (R.pop()) | 0; // 6be087: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 6be088: mov al, 4
        R.ebx = (R.pop()) | 0; // 6be08a: pop ebx
        R.ecx = (R.pop()) | 0; // 6be08b: pop ecx
        return R.ret(0); // 6be08c: ret 
      case 0x6be08d:
        R.edx = (((R.m.u8(((R.esi + 0x8eb7) | 0) >>> 0)) << 24 >> 24)) | 0; // 6be08d: movsx edx, byte ptr [esi + 0x8eb7]
        R.eax = (((R.m.u16(((R.esi + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 6be094: movsx eax, word ptr [esi + 0x8ed0]
        R.edx = (R.add((R.edx >>> 0), 0x483, 32)) | 0; // 6be09b: add edx, 0x483
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 6be0a1: cmp eax, edx
        if (R.cLE) { pc = 0x6bde5c; continue; } // 6be0a3: jle 0x6bde5c
        pc = 0x6be0a9; continue;
      case 0x6be0a9:
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6be0a9: mov ecx, dword ptr [esi + 0x8f7a]
        R.push(0x0); // 6be0af: push 0
        R.push(0xffffffff); // 6be0b1: push -1
        R.push(0xffffffff); // 6be0b3: push -1
        R.push(0x0); // 6be0b5: push 0
        R.push(0xffffffff); // 6be0b7: push -1
        R.push((R.esi >>> 0)); // 6be0b9: push esi
        R.push(0x20f3); // 6be0ba: push 0x20f3
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6be0bf: call 0x6d6f70
        R.ecx = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6be0c4: mov ecx, dword ptr [esi + 0xf582]
        R.m.w16(((R.esi + 0x8ed0) | 0) >>> 0, 0x483); // 6be0ca: mov word ptr [esi + 0x8ed0], 0x483
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6be0d3: test ecx, ecx
        R.m.w8(((R.esi + 0x8eb7) | 0) >>> 0, 0x0); // 6be0d5: mov byte ptr [esi + 0x8eb7], 0
        R.m.w16(((R.esi + 0x8ed4) | 0) >>> 0, 0x528); // 6be0dc: mov word ptr [esi + 0x8ed4], 0x528
        R.m.w8(((R.esi + 0x8eb2) | 0) >>> 0, 0x8); // 6be0e5: mov byte ptr [esi + 0x8eb2], 8
        R.m.w8(((R.esi + 0x1ca) | 0) >>> 0, 0x0); // 6be0ec: mov byte ptr [esi + 0x1ca], 0
        if (R.zf) { pc = 0x6be0fa; continue; } // 6be0f3: je 0x6be0fa
        pc = 0x6be0f5; continue;
      case 0x6be0f5:
        R.call(0x6f0970, { n: 0, thisEcx: true, calleeClean: false }); // 6be0f5: call 0x6f0970
        pc = 0x6be0fa; continue;
      case 0x6be0fa:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eb6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6be0fa: mov al, byte ptr [esi + 0x8eb6]
        R.edi = (R.pop()) | 0; // 6be100: pop edi
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6be101: test al, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6be103: sete cl
        R.m.w8(((R.esi + 0x8eae) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6be106: mov byte ptr [esi + 0x8eae], al
        R.m.w8(((R.esi + 0x8eb6) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6be10c: mov byte ptr [esi + 0x8eb6], cl
        R.esi = (R.pop()) | 0; // 6be112: pop esi
        R.ebp = (R.pop()) | 0; // 6be113: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 6be114: mov al, 3
        R.ebx = (R.pop()) | 0; // 6be116: pop ebx
        R.ecx = (R.pop()) | 0; // 6be117: pop ecx
        return R.ret(0); // 6be118: ret 
      default: throw new Error(`f_6bd930: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
