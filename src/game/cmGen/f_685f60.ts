// 0x685f60 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6869a0=5tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_685f60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x685f60;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x685f60:
        R.esp = (R.sub((R.esp >>> 0), 0xc, 32)) | 0; // 685f60: sub esp, 0xc
        R.edx = ((R.ecx >>> 0)) | 0; // 685f63: mov edx, ecx
        R.push((R.ebx >>> 0)); // 685f65: push ebx
        R.push((R.ebp >>> 0)); // 685f66: push ebp
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 685f67: or ebx, 0xffffffff
        R.eax = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 685f6a: mov eax, dword ptr [edx + 4]
        R.push((R.esi >>> 0)); // 685f6d: push esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 685f6e: test eax, eax
        R.push((R.edi >>> 0)); // 685f70: push edi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 685f71: mov dword ptr [esp + 0x18], edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 685f75: mov dword ptr [esp + 0x14], ebx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 685f79: mov dword ptr [esp + 0x10], ebx
        if (R.zf) { pc = 0x685f98; continue; } // 685f7d: je 0x685f98
        pc = 0x685f7f; continue;
      case 0x685f7f:
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 685f7f: mov ecx, dword ptr [0xadadfc]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 685f85: test ecx, ecx
        if (R.zf) { pc = 0x685f98; continue; } // 685f87: je 0x685f98
        pc = 0x685f89; continue;
      case 0x685f89:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 685f89: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 685f8b: mov ecx, dword ptr [ecx + eax*4]
        R.sub(R.m.u8(((R.ecx + 0x43) | 0) >>> 0), 0x2, 8); // 685f8e: cmp byte ptr [ecx + 0x43], 2
        if (R.zf) { pc = 0x685f9a; continue; } // 685f92: je 0x685f9a
        pc = 0x685f94; continue;
      case 0x685f94:
        R.ecx = ((R.edx >>> 0)) | 0; // 685f94: mov ecx, edx
        pc = 0x685f9a; continue; // 685f96: jmp 0x685f9a
      case 0x685f98:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 685f98: xor ecx, ecx
        pc = 0x685f9a; continue;
      case 0x685f9a:
        R.edi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 685f9a: mov edi, dword ptr [esp + 0x24]
        R.esi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 685f9e: mov esi, dword ptr [esp + 0x20]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 685fa2: xor edx, edx
        R.sub(R.m.u16(((R.esp + 0x28) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16); // 685fa4: cmp word ptr [esp + 0x28], dx
        if (R.cLE) { pc = 0x68609c; continue; } // 685fa9: jle 0x68609c
        pc = 0x685faf; continue;
      case 0x685faf:
        R.ebp = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 685faf: mov ebp, dword ptr [esi + 0x1c]
        pc = 0x685fb2; continue;
      case 0x685fb2:
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 685fb2: movsx eax, dx
        R.ebx = (((R.eax * 8) | 0)) | 0; // 685fb5: lea ebx, [eax*8]
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 685fbc: sub ebx, eax
        R.ebx = (((R.eax + R.ebx * 4) | 0)) | 0; // 685fbe: lea ebx, [eax + ebx*4]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 685fc1: add eax, edi
        R.eax = (R.m.u32(((R.eax + R.ebx * 2) | 0) >>> 0)) | 0; // 685fc3: mov eax, dword ptr [eax + ebx*2]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 685fc6: cmp eax, ebp
        if (!R.zf) { pc = 0x685fd2; continue; } // 685fc8: jne 0x685fd2
        pc = 0x685fca; continue;
      case 0x685fca:
        R.ebx = ((R.edx >>> 0)) | 0; // 685fca: mov ebx, edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 685fcc: mov dword ptr [esp + 0x14], ebx
        pc = 0x685ff3; continue; // 685fd0: jmp 0x685ff3
      case 0x685fd2:
        R.sub((R.eax >>> 0), R.m.u32(((R.esi + 0x20) | 0) >>> 0), 32); // 685fd2: cmp eax, dword ptr [esi + 0x20]
        if (!R.zf) { pc = 0x685fe1; continue; } // 685fd5: jne 0x685fe1
        pc = 0x685fd7; continue;
      case 0x685fd7:
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 685fd7: mov ebx, dword ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 685fdb: mov dword ptr [esp + 0x10], edx
        pc = 0x685ff3; continue; // 685fdf: jmp 0x685ff3
      case 0x685fe1:
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 685fe1: mov ebx, dword ptr [esp + 0x14]
        R.sub(((R.ebx >>> 0) & 0xffff), 0xffff, 16); // 685fe5: cmp bx, -1
        if (R.zf) { pc = 0x685ff3; continue; } // 685fe9: je 0x685ff3
        pc = 0x685feb; continue;
      case 0x685feb:
        R.sub(R.m.u16(((R.esp + 0x10) | 0) >>> 0), 0xffff, 16); // 685feb: cmp word ptr [esp + 0x10], -1
        if (!R.zf) { pc = 0x685ffb; continue; } // 685ff1: jne 0x685ffb
        pc = 0x685ff3; continue;
      case 0x685ff3:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 685ff3: inc edx
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x28) | 0) >>> 0), 16); // 685ff4: cmp dx, word ptr [esp + 0x28]
        if (R.cL) { pc = 0x685fb2; continue; } // 685ff9: jl 0x685fb2
        pc = 0x685ffb; continue;
      case 0x685ffb:
        R.sub(((R.ebx >>> 0) & 0xffff), 0xffff, 16); // 685ffb: cmp bx, -1
        if (R.cLE) { pc = 0x686046; continue; } // 685fff: jle 0x686046
        pc = 0x686001; continue;
      case 0x686001:
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 686001: movsx eax, bx
        R.edx = (((R.eax * 8) | 0)) | 0; // 686004: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 68600b: sub edx, eax
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 68600d: lea edx, [eax + edx*4]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 686010: add eax, edi
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 686012: lea eax, [eax + edx*2]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 686015: mov dl, byte ptr [eax + 0x1f]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 686018: inc dl
        R.m.w8(((R.eax + 0x1f) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 68601a: mov byte ptr [eax + 0x1f], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x47) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68601d: mov dl, byte ptr [esi + 0x47]
        R.sub(((R.edx >>> 0) & 0xff), 0xff, 8); // 686020: cmp dl, 0xff
        if (R.zf) { pc = 0x686034; continue; } // 686023: je 0x686034
        pc = 0x686025; continue;
      case 0x686025:
        R.edx = ((R.edx & 0xffff0000) | (((((((R.edx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 686025: movsx dx, dl
        R.m.w16(((R.eax + 0x23) | 0) >>> 0, R.add(R.m.u16(((R.eax + 0x23) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 686029: add word ptr [eax + 0x23], dx
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.esi + 0x48) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 68602d: movsx dx, byte ptr [esi + 0x48]
        pc = 0x686042; continue; // 686032: jmp 0x686042
      case 0x686034:
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.esi + 0x43) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 686034: movsx dx, byte ptr [esi + 0x43]
        R.m.w16(((R.eax + 0x23) | 0) >>> 0, R.add(R.m.u16(((R.eax + 0x23) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 686039: add word ptr [eax + 0x23], dx
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 68603d: movsx dx, byte ptr [esi + 0x44]
        pc = 0x686042; continue;
      case 0x686042:
        R.m.w16(((R.eax + 0x25) | 0) >>> 0, R.add(R.m.u16(((R.eax + 0x25) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 686042: add word ptr [eax + 0x25], dx
        pc = 0x686046; continue;
      case 0x686046:
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 686046: mov ebp, dword ptr [esp + 0x10]
        R.sub(((R.ebp >>> 0) & 0xffff), 0xffff, 16); // 68604a: cmp bp, -1
        if (R.cLE) { pc = 0x6860a0; continue; } // 68604e: jle 0x6860a0
        pc = 0x686050; continue;
      case 0x686050:
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 686050: movsx eax, bp
        R.edx = (((R.eax * 8) | 0)) | 0; // 686053: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 68605a: sub edx, eax
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 68605c: lea edx, [eax + edx*4]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 68605f: add eax, edi
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 686061: lea eax, [eax + edx*2]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x2d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 686064: mov dl, byte ptr [eax + 0x2d]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 686067: inc dl
        R.m.w8(((R.eax + 0x2d) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 686069: mov byte ptr [eax + 0x2d], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x47) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68606c: mov dl, byte ptr [esi + 0x47]
        R.sub(((R.edx >>> 0) & 0xff), 0xff, 8); // 68606f: cmp dl, 0xff
        if (R.zf) { pc = 0x686088; continue; } // 686072: je 0x686088
        pc = 0x686074; continue;
      case 0x686074:
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.esi + 0x48) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 686074: movsx dx, byte ptr [esi + 0x48]
        R.m.w16(((R.eax + 0x31) | 0) >>> 0, R.add(R.m.u16(((R.eax + 0x31) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 686079: add word ptr [eax + 0x31], dx
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.esi + 0x47) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 68607d: movsx dx, byte ptr [esi + 0x47]
        R.m.w16(((R.eax + 0x33) | 0) >>> 0, R.add(R.m.u16(((R.eax + 0x33) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 686082: add word ptr [eax + 0x33], dx
        pc = 0x6860a0; continue; // 686086: jmp 0x6860a0
      case 0x686088:
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 686088: movsx dx, byte ptr [esi + 0x44]
        R.m.w16(((R.eax + 0x31) | 0) >>> 0, R.add(R.m.u16(((R.eax + 0x31) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 68608d: add word ptr [eax + 0x31], dx
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.esi + 0x43) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 686091: movsx dx, byte ptr [esi + 0x43]
        R.m.w16(((R.eax + 0x33) | 0) >>> 0, R.add(R.m.u16(((R.eax + 0x33) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 686096: add word ptr [eax + 0x33], dx
        pc = 0x6860a0; continue; // 68609a: jmp 0x6860a0
      case 0x68609c:
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 68609c: mov ebp, dword ptr [esp + 0x10]
        pc = 0x6860a0; continue;
      case 0x6860a0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6860a0: mov al, byte ptr [esi + 0x43]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6860a3: mov dl, byte ptr [esi + 0x44]
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6860a6: cmp al, dl
        if (R.cLE) { pc = 0x68611d; continue; } // 6860a8: jle 0x68611d
        pc = 0x6860aa; continue;
      case 0x6860aa:
        R.sub(((R.ebx >>> 0) & 0xffff), 0xffff, 16); // 6860aa: cmp bx, -1
        if (R.cLE) { pc = 0x6860ee; continue; } // 6860ae: jle 0x6860ee
        pc = 0x6860b0; continue;
      case 0x6860b0:
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6860b0: movsx eax, bx
        R.edx = (((R.eax * 8) | 0)) | 0; // 6860b3: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6860ba: sub edx, eax
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 6860bc: lea edx, [eax + edx*4]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6860bf: add eax, edi
        R.ebp = (((R.eax + R.edx * 2) | 0)) | 0; // 6860c1: lea ebp, [eax + edx*2]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6860c4: mov dl, byte ptr [eax + edx*2 + 0x20]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6860c8: inc dl
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6860ca: test ecx, ecx
        R.m.w8(((R.ebp + 0x20) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6860cc: mov byte ptr [ebp + 0x20], dl
        if (!R.zf) { pc = 0x6860d5; continue; } // 6860cf: jne 0x6860d5
        pc = 0x6860d1; continue;
      case 0x6860d1:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6860d1: mov ecx, dword ptr [esp + 0x18]
        pc = 0x6860d5; continue;
      case 0x6860d5:
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 6860d5: mov eax, dword ptr [esi + 0x1c]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6860d8: mov edx, dword ptr [ecx]
        R.push((R.esi >>> 0)); // 6860da: push esi
        R.push((R.eax >>> 0)); // 6860db: push eax
        R.callInd(R.m.u32(((R.edx + 0x90) | 0) >>> 0)); // 6860dc: call dword ptr [edx + 0x90]
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6860e2: movsx cx, al
        R.m.w16(((R.ebp + 0x27) | 0) >>> 0, R.add(R.m.u16(((R.ebp + 0x27) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16)); // 6860e6: add word ptr [ebp + 0x27], cx
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6860ea: mov ebp, dword ptr [esp + 0x10]
        pc = 0x6860ee; continue;
      case 0x6860ee:
        R.sub(((R.ebp >>> 0) & 0xffff), 0xffff, 16); // 6860ee: cmp bp, -1
        if (R.cLE) { pc = 0x686452; continue; } // 6860f2: jle 0x686452
        pc = 0x6860f8; continue;
      case 0x6860f8:
        R.eax = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 6860f8: movsx eax, word ptr [esp + 0x10]
        R.edx = (((R.eax * 8) | 0)) | 0; // 6860fd: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 686104: sub edx, eax
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 686106: lea ecx, [eax + edx*4]
        R.edx = (((R.edi + R.eax) | 0)) | 0; // 686109: lea edx, [edi + eax]
        R.eax = (((R.edx + R.ecx * 2 + 0x30) | 0)) | 0; // 68610c: lea eax, [edx + ecx*2 + 0x30]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx * 2 + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 686110: mov cl, byte ptr [edx + ecx*2 + 0x30]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 686114: inc cl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 686116: mov byte ptr [eax], cl
        pc = 0x686452; continue; // 686118: jmp 0x686452
      case 0x68611d:
        if (!R.cL) { pc = 0x686187; continue; } // 68611d: jge 0x686187
        pc = 0x68611f; continue;
      case 0x68611f:
        R.sub(((R.ebx >>> 0) & 0xffff), 0xffff, 16); // 68611f: cmp bx, -1
        if (R.cLE) { pc = 0x68613c; continue; } // 686123: jle 0x68613c
        pc = 0x686125; continue;
      case 0x686125:
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 686125: movsx eax, bx
        R.edx = (((R.eax * 8) | 0)) | 0; // 686128: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 68612f: sub edx, eax
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 686131: lea edx, [eax + edx*4]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 686134: add eax, edi
        R.eax = (((R.eax + R.edx * 2 + 0x22) | 0)) | 0; // 686136: lea eax, [eax + edx*2 + 0x22]
        R.m.w8(((R.eax) | 0) >>> 0, R.incdec(R.m.u8(((R.eax) | 0) >>> 0), 1, 8)); // 68613a: inc byte ptr [eax]
        pc = 0x68613c; continue;
      case 0x68613c:
        R.sub(((R.ebp >>> 0) & 0xffff), 0xffff, 16); // 68613c: cmp bp, -1
        if (R.cLE) { pc = 0x686452; continue; } // 686140: jle 0x686452
        pc = 0x686146; continue;
      case 0x686146:
        R.eax = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 686146: movsx eax, word ptr [esp + 0x10]
        R.edx = (((R.eax * 8) | 0)) | 0; // 68614b: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 686152: sub edx, eax
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 686154: lea edx, [eax + edx*4]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 686157: add eax, edi
        R.ebp = (((R.eax + R.edx * 2) | 0)) | 0; // 686159: lea ebp, [eax + edx*2]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68615c: mov dl, byte ptr [eax + edx*2 + 0x2e]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 686160: inc dl
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 686162: test ecx, ecx
        R.m.w8(((R.ebp + 0x2e) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 686164: mov byte ptr [ebp + 0x2e], dl
        if (!R.zf) { pc = 0x68616d; continue; } // 686167: jne 0x68616d
        pc = 0x686169; continue;
      case 0x686169:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 686169: mov ecx, dword ptr [esp + 0x18]
        pc = 0x68616d; continue;
      case 0x68616d:
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 68616d: mov eax, dword ptr [esi + 0x20]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 686170: mov edx, dword ptr [ecx]
        R.push((R.esi >>> 0)); // 686172: push esi
        R.push((R.eax >>> 0)); // 686173: push eax
        R.callInd(R.m.u32(((R.edx + 0x90) | 0) >>> 0)); // 686174: call dword ptr [edx + 0x90]
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 68617a: movsx cx, al
        R.m.w16(((R.ebp + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.ebp + 0x35) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16)); // 68617e: add word ptr [ebp + 0x35], cx
        pc = 0x686452; continue; // 686182: jmp 0x686452
      case 0x686187:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x38) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 686187: mov dx, word ptr [esi + 0x38]
        R.eax = ((R.edx >>> 0)) | 0; // 68618b: mov eax, edx
        R.eax = (R.logic((R.eax >>> 0) & 0x2, 32)) | 0; // 68618d: and eax, 2
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 686190: test ax, ax
        if (R.zf) { pc = 0x6862a5; continue; } // 686193: je 0x6862a5
        pc = 0x686199; continue;
      case 0x686199:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x47) | 0) >>> 0)) & 0xff) << 0)) | 0; // 686199: mov bl, byte ptr [esi + 0x47]
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esi + 0x48) | 0) >>> 0), 8); // 68619c: cmp bl, byte ptr [esi + 0x48]
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 68619f: mov ebx, dword ptr [esp + 0x14]
        if (R.cLE) { pc = 0x686222; continue; } // 6861a3: jle 0x686222
        pc = 0x6861a5; continue;
      case 0x6861a5:
        R.sub(((R.ebx >>> 0) & 0xffff), 0xffff, 16); // 6861a5: cmp bx, -1
        if (R.cLE) { pc = 0x6861e5; continue; } // 6861a9: jle 0x6861e5
        pc = 0x6861ab; continue;
      case 0x6861ab:
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6861ab: movsx eax, bx
        R.edx = (((R.eax * 8) | 0)) | 0; // 6861ae: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6861b5: sub edx, eax
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 6861b7: lea edx, [eax + edx*4]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6861ba: add eax, edi
        R.ebp = (((R.eax + R.edx * 2) | 0)) | 0; // 6861bc: lea ebp, [eax + edx*2]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6861bf: mov dl, byte ptr [eax + edx*2 + 0x20]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6861c3: inc dl
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6861c5: test ecx, ecx
        R.m.w8(((R.ebp + 0x20) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6861c7: mov byte ptr [ebp + 0x20], dl
        if (!R.zf) { pc = 0x6861d0; continue; } // 6861ca: jne 0x6861d0
        pc = 0x6861cc; continue;
      case 0x6861cc:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6861cc: mov ecx, dword ptr [esp + 0x18]
        pc = 0x6861d0; continue;
      case 0x6861d0:
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 6861d0: mov eax, dword ptr [esi + 0x1c]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6861d3: mov edx, dword ptr [ecx]
        R.push((R.esi >>> 0)); // 6861d5: push esi
        R.push((R.eax >>> 0)); // 6861d6: push eax
        R.callInd(R.m.u32(((R.edx + 0x90) | 0) >>> 0)); // 6861d7: call dword ptr [edx + 0x90]
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6861dd: movsx cx, al
        R.m.w16(((R.ebp + 0x27) | 0) >>> 0, R.add(R.m.u16(((R.ebp + 0x27) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16)); // 6861e1: add word ptr [ebp + 0x27], cx
        pc = 0x6861e5; continue;
      case 0x6861e5:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6861e5: mov eax, dword ptr [esp + 0x10]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 6861e9: cmp ax, 0xffff
        if (R.cLE) { pc = 0x68620d; continue; } // 6861ed: jle 0x68620d
        pc = 0x6861ef; continue;
      case 0x6861ef:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6861ef: movsx eax, ax
        R.edx = (((R.eax * 8) | 0)) | 0; // 6861f2: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6861f9: sub edx, eax
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 6861fb: lea ecx, [eax + edx*4]
        R.edx = (((R.edi + R.eax) | 0)) | 0; // 6861fe: lea edx, [edi + eax]
        R.eax = (((R.edx + R.ecx * 2 + 0x30) | 0)) | 0; // 686201: lea eax, [edx + ecx*2 + 0x30]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx * 2 + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 686205: mov cl, byte ptr [edx + ecx*2 + 0x30]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 686209: inc cl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 68620b: mov byte ptr [eax], cl
        pc = 0x68620d; continue;
      case 0x68620d:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 68620d: mov eax, dword ptr [esp + 0x2c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 686211: test eax, eax
        if (R.zf) { pc = 0x686452; continue; } // 686213: je 0x686452
        pc = 0x686219; continue;
      case 0x686219:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0x3); // 686219: mov byte ptr [esi + 0x3d], 3
        pc = 0x686452; continue; // 68621d: jmp 0x686452
      case 0x686222:
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 686222: test ax, ax
        if (R.zf) { pc = 0x6862a5; continue; } // 686225: je 0x6862a5
        pc = 0x686227; continue;
      case 0x686227:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x47) | 0) >>> 0)) & 0xff) << 0)) | 0; // 686227: mov al, byte ptr [esi + 0x47]
        R.sub(((R.eax >>> 0) & 0xff), R.m.u8(((R.esi + 0x48) | 0) >>> 0), 8); // 68622a: cmp al, byte ptr [esi + 0x48]
        if (!R.cL) { pc = 0x6862a5; continue; } // 68622d: jge 0x6862a5
        pc = 0x68622f; continue;
      case 0x68622f:
        R.sub(((R.ebx >>> 0) & 0xffff), 0xffff, 16); // 68622f: cmp bx, -1
        if (R.cLE) { pc = 0x68624c; continue; } // 686233: jle 0x68624c
        pc = 0x686235; continue;
      case 0x686235:
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 686235: movsx eax, bx
        R.edx = (((R.eax * 8) | 0)) | 0; // 686238: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 68623f: sub edx, eax
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 686241: lea edx, [eax + edx*4]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 686244: add eax, edi
        R.eax = (((R.eax + R.edx * 2 + 0x22) | 0)) | 0; // 686246: lea eax, [eax + edx*2 + 0x22]
        R.m.w8(((R.eax) | 0) >>> 0, R.incdec(R.m.u8(((R.eax) | 0) >>> 0), 1, 8)); // 68624a: inc byte ptr [eax]
        pc = 0x68624c; continue;
      case 0x68624c:
        R.sub(R.m.u16(((R.esp + 0x10) | 0) >>> 0), 0xffff, 16); // 68624c: cmp word ptr [esp + 0x10], -1
        if (R.cLE) { pc = 0x686290; continue; } // 686252: jle 0x686290
        pc = 0x686254; continue;
      case 0x686254:
        R.eax = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 686254: movsx eax, word ptr [esp + 0x10]
        R.edx = (((R.eax * 8) | 0)) | 0; // 686259: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 686260: sub edx, eax
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 686262: lea edx, [eax + edx*4]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 686265: add eax, edi
        R.ebp = (((R.eax + R.edx * 2) | 0)) | 0; // 686267: lea ebp, [eax + edx*2]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68626a: mov dl, byte ptr [eax + edx*2 + 0x2e]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 68626e: inc dl
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 686270: test ecx, ecx
        R.m.w8(((R.ebp + 0x2e) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 686272: mov byte ptr [ebp + 0x2e], dl
        if (!R.zf) { pc = 0x68627b; continue; } // 686275: jne 0x68627b
        pc = 0x686277; continue;
      case 0x686277:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 686277: mov ecx, dword ptr [esp + 0x18]
        pc = 0x68627b; continue;
      case 0x68627b:
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 68627b: mov eax, dword ptr [esi + 0x20]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 68627e: mov edx, dword ptr [ecx]
        R.push((R.esi >>> 0)); // 686280: push esi
        R.push((R.eax >>> 0)); // 686281: push eax
        R.callInd(R.m.u32(((R.edx + 0x90) | 0) >>> 0)); // 686282: call dword ptr [edx + 0x90]
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 686288: movsx cx, al
        R.m.w16(((R.ebp + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.ebp + 0x35) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16)); // 68628c: add word ptr [ebp + 0x35], cx
        pc = 0x686290; continue;
      case 0x686290:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 686290: mov eax, dword ptr [esp + 0x2c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 686294: test eax, eax
        if (R.zf) { pc = 0x686452; continue; } // 686296: je 0x686452
        pc = 0x68629c; continue;
      case 0x68629c:
        R.m.w8(((R.esi + 0x3e) | 0) >>> 0, 0x3); // 68629c: mov byte ptr [esi + 0x3e], 3
        pc = 0x686452; continue; // 6862a0: jmp 0x686452
      case 0x6862a5:
        R.eax = ((R.edx >>> 0)) | 0; // 6862a5: mov eax, edx
        R.eax = (R.logic((R.eax >>> 0) & 0x20, 32)) | 0; // 6862a7: and eax, 0x20
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6862aa: test ax, ax
        if (!R.zf) { pc = 0x6862b8; continue; } // 6862ad: jne 0x6862b8
        pc = 0x6862af; continue;
      case 0x6862af:
        R.logic(((R.edx >>> 0) & 0xff) & 0x1, 8); // 6862af: test dl, 1
        if (R.zf) { pc = 0x686354; continue; } // 6862b2: je 0x686354
        pc = 0x6862b8; continue;
      case 0x6862b8:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x49) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6862b8: mov bl, byte ptr [esi + 0x49]
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esi + 0x4a) | 0) >>> 0), 8); // 6862bb: cmp bl, byte ptr [esi + 0x4a]
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6862be: mov ebx, dword ptr [esp + 0x14]
        if (R.cLE) { pc = 0x686354; continue; } // 6862c2: jle 0x686354
        pc = 0x6862c8; continue;
      case 0x6862c8:
        R.sub(((R.ebx >>> 0) & 0xffff), 0xffff, 16); // 6862c8: cmp bx, -1
        if (R.cLE) { pc = 0x686308; continue; } // 6862cc: jle 0x686308
        pc = 0x6862ce; continue;
      case 0x6862ce:
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6862ce: movsx eax, bx
        R.edx = (((R.eax * 8) | 0)) | 0; // 6862d1: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6862d8: sub edx, eax
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 6862da: lea edx, [eax + edx*4]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6862dd: add eax, edi
        R.ebp = (((R.eax + R.edx * 2) | 0)) | 0; // 6862df: lea ebp, [eax + edx*2]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x21) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6862e2: mov dl, byte ptr [eax + edx*2 + 0x21]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6862e6: inc dl
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6862e8: test ecx, ecx
        R.m.w8(((R.ebp + 0x21) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6862ea: mov byte ptr [ebp + 0x21], dl
        if (!R.zf) { pc = 0x6862f3; continue; } // 6862ed: jne 0x6862f3
        pc = 0x6862ef; continue;
      case 0x6862ef:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6862ef: mov ecx, dword ptr [esp + 0x18]
        pc = 0x6862f3; continue;
      case 0x6862f3:
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 6862f3: mov eax, dword ptr [esi + 0x1c]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6862f6: mov edx, dword ptr [ecx]
        R.push((R.esi >>> 0)); // 6862f8: push esi
        R.push((R.eax >>> 0)); // 6862f9: push eax
        R.callInd(R.m.u32(((R.edx + 0x90) | 0) >>> 0)); // 6862fa: call dword ptr [edx + 0x90]
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 686300: movsx cx, al
        R.m.w16(((R.ebp + 0x27) | 0) >>> 0, R.add(R.m.u16(((R.ebp + 0x27) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16)); // 686304: add word ptr [ebp + 0x27], cx
        pc = 0x686308; continue;
      case 0x686308:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 686308: mov eax, dword ptr [esp + 0x10]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 68630c: cmp ax, 0xffff
        if (R.cLE) { pc = 0x686330; continue; } // 686310: jle 0x686330
        pc = 0x686312; continue;
      case 0x686312:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 686312: movsx eax, ax
        R.edx = (((R.eax * 8) | 0)) | 0; // 686315: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 68631c: sub edx, eax
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 68631e: lea ecx, [eax + edx*4]
        R.edx = (((R.edi + R.eax) | 0)) | 0; // 686321: lea edx, [edi + eax]
        R.eax = (((R.edx + R.ecx * 2 + 0x30) | 0)) | 0; // 686324: lea eax, [edx + ecx*2 + 0x30]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx * 2 + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 686328: mov cl, byte ptr [edx + ecx*2 + 0x30]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 68632c: inc cl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 68632e: mov byte ptr [eax], cl
        pc = 0x686330; continue;
      case 0x686330:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 686330: mov eax, dword ptr [esp + 0x2c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 686334: test eax, eax
        if (R.zf) { pc = 0x686452; continue; } // 686336: je 0x686452
        pc = 0x68633c; continue;
      case 0x68633c:
        R.logic(R.m.u8(((R.esi + 0x38) | 0) >>> 0) & 0x20, 8); // 68633c: test byte ptr [esi + 0x38], 0x20
        if (R.zf) { pc = 0x68634b; continue; } // 686340: je 0x68634b
        pc = 0x686342; continue;
      case 0x686342:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0x5); // 686342: mov byte ptr [esi + 0x3d], 5
        pc = 0x686452; continue; // 686346: jmp 0x686452
      case 0x68634b:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0x4); // 68634b: mov byte ptr [esi + 0x3d], 4
        pc = 0x686452; continue; // 68634f: jmp 0x686452
      case 0x686354:
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 686354: test ax, ax
        if (!R.zf) { pc = 0x686362; continue; } // 686357: jne 0x686362
        pc = 0x686359; continue;
      case 0x686359:
        R.logic(((R.edx >>> 0) & 0xff) & 0x1, 8); // 686359: test dl, 1
        if (R.zf) { pc = 0x6863e9; continue; } // 68635c: je 0x6863e9
        pc = 0x686362; continue;
      case 0x686362:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x49) | 0) >>> 0)) & 0xff) << 0)) | 0; // 686362: mov bl, byte ptr [esi + 0x49]
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esi + 0x4a) | 0) >>> 0), 8); // 686365: cmp bl, byte ptr [esi + 0x4a]
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 686368: mov ebx, dword ptr [esp + 0x14]
        if (!R.cL) { pc = 0x6863e9; continue; } // 68636c: jge 0x6863e9
        pc = 0x68636e; continue;
      case 0x68636e:
        R.sub(((R.ebx >>> 0) & 0xffff), 0xffff, 16); // 68636e: cmp bx, -1
        if (R.cLE) { pc = 0x68638b; continue; } // 686372: jle 0x68638b
        pc = 0x686374; continue;
      case 0x686374:
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 686374: movsx eax, bx
        R.edx = (((R.eax * 8) | 0)) | 0; // 686377: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 68637e: sub edx, eax
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 686380: lea edx, [eax + edx*4]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 686383: add eax, edi
        R.eax = (((R.eax + R.edx * 2 + 0x22) | 0)) | 0; // 686385: lea eax, [eax + edx*2 + 0x22]
        R.m.w8(((R.eax) | 0) >>> 0, R.incdec(R.m.u8(((R.eax) | 0) >>> 0), 1, 8)); // 686389: inc byte ptr [eax]
        pc = 0x68638b; continue;
      case 0x68638b:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 68638b: mov eax, dword ptr [esp + 0x10]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 68638f: cmp ax, 0xffff
        if (R.cLE) { pc = 0x6863cf; continue; } // 686393: jle 0x6863cf
        pc = 0x686395; continue;
      case 0x686395:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 686395: movsx eax, ax
        R.edx = (((R.eax * 8) | 0)) | 0; // 686398: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 68639f: sub edx, eax
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 6863a1: lea edx, [eax + edx*4]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6863a4: add eax, edi
        R.ebp = (((R.eax + R.edx * 2) | 0)) | 0; // 6863a6: lea ebp, [eax + edx*2]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x2f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6863a9: mov dl, byte ptr [eax + edx*2 + 0x2f]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6863ad: inc dl
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6863af: test ecx, ecx
        R.m.w8(((R.ebp + 0x2f) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6863b1: mov byte ptr [ebp + 0x2f], dl
        if (!R.zf) { pc = 0x6863ba; continue; } // 6863b4: jne 0x6863ba
        pc = 0x6863b6; continue;
      case 0x6863b6:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6863b6: mov ecx, dword ptr [esp + 0x18]
        pc = 0x6863ba; continue;
      case 0x6863ba:
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 6863ba: mov eax, dword ptr [esi + 0x20]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6863bd: mov edx, dword ptr [ecx]
        R.push((R.esi >>> 0)); // 6863bf: push esi
        R.push((R.eax >>> 0)); // 6863c0: push eax
        R.callInd(R.m.u32(((R.edx + 0x90) | 0) >>> 0)); // 6863c1: call dword ptr [edx + 0x90]
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6863c7: movsx cx, al
        R.m.w16(((R.ebp + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.ebp + 0x35) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16)); // 6863cb: add word ptr [ebp + 0x35], cx
        pc = 0x6863cf; continue;
      case 0x6863cf:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6863cf: mov eax, dword ptr [esp + 0x2c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6863d3: test eax, eax
        if (R.zf) { pc = 0x686452; continue; } // 6863d5: je 0x686452
        pc = 0x6863d7; continue;
      case 0x6863d7:
        R.logic(R.m.u8(((R.esi + 0x38) | 0) >>> 0) & 0x20, 8); // 6863d7: test byte ptr [esi + 0x38], 0x20
        if (R.zf) { pc = 0x6863e3; continue; } // 6863db: je 0x6863e3
        pc = 0x6863dd; continue;
      case 0x6863dd:
        R.m.w8(((R.esi + 0x3e) | 0) >>> 0, 0x5); // 6863dd: mov byte ptr [esi + 0x3e], 5
        pc = 0x686452; continue; // 6863e1: jmp 0x686452
      case 0x6863e3:
        R.m.w8(((R.esi + 0x3e) | 0) >>> 0, 0x4); // 6863e3: mov byte ptr [esi + 0x3e], 4
        pc = 0x686452; continue; // 6863e7: jmp 0x686452
      case 0x6863e9:
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6863e9: test ax, ax
        if (!R.zf) { pc = 0x686452; continue; } // 6863ec: jne 0x686452
        pc = 0x6863ee; continue;
      case 0x6863ee:
        R.logic(((R.edx >>> 0) & 0xff) & 0x1, 8); // 6863ee: test dl, 1
        if (!R.zf) { pc = 0x686452; continue; } // 6863f1: jne 0x686452
        pc = 0x6863f3; continue;
      case 0x6863f3:
        R.sub(((R.ebx >>> 0) & 0xffff), 0xffff, 16); // 6863f3: cmp bx, -1
        if (R.cLE) { pc = 0x686421; continue; } // 6863f7: jle 0x686421
        pc = 0x6863f9; continue;
      case 0x6863f9:
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6863f9: movsx eax, bx
        R.edx = (((R.eax * 8) | 0)) | 0; // 6863fc: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 686403: sub edx, eax
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 686405: lea ecx, [eax + edx*4]
        R.edx = (((R.edi + R.eax) | 0)) | 0; // 686408: lea edx, [edi + eax]
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 68640b: lea eax, [edx + ecx*2]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 68640e: mov ecx, dword ptr [esp + 0x18]
        R.m.w8(((R.eax + 0x21) | 0) >>> 0, R.incdec(R.m.u8(((R.eax + 0x21) | 0) >>> 0), 1, 8)); // 686412: inc byte ptr [eax + 0x21]
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.ecx + 0xc3) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 686415: movsx dx, byte ptr [ecx + 0xc3]
        R.m.w16(((R.eax + 0x27) | 0) >>> 0, R.add(R.m.u16(((R.eax + 0x27) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 68641d: add word ptr [eax + 0x27], dx
        pc = 0x686421; continue;
      case 0x686421:
        R.sub(R.m.u16(((R.esp + 0x10) | 0) >>> 0), 0xffff, 16); // 686421: cmp word ptr [esp + 0x10], -1
        if (R.cLE) { pc = 0x686452; continue; } // 686427: jle 0x686452
        pc = 0x686429; continue;
      case 0x686429:
        R.eax = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 686429: movsx eax, word ptr [esp + 0x10]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 68642e: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 686435: sub ecx, eax
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 686437: lea edx, [eax + ecx*4]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 68643a: add eax, edi
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 68643c: mov ecx, dword ptr [esp + 0x18]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 686440: lea eax, [eax + edx*2]
        R.m.w8(((R.eax + 0x2f) | 0) >>> 0, R.incdec(R.m.u8(((R.eax + 0x2f) | 0) >>> 0), 1, 8)); // 686443: inc byte ptr [eax + 0x2f]
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.ecx + 0xc3) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 686446: movsx dx, byte ptr [ecx + 0xc3]
        R.m.w16(((R.eax + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.eax + 0x35) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 68644e: add word ptr [eax + 0x35], dx
        pc = 0x686452; continue;
      case 0x686452:
        R.sub(((R.ebx >>> 0) & 0xffff), 0xffff, 16); // 686452: cmp bx, -1
        if (R.cLE) { pc = 0x6864c2; continue; } // 686456: jle 0x6864c2
        pc = 0x686458; continue;
      case 0x686458:
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 686458: movsx eax, bx
        R.ecx = (((R.eax * 8) | 0)) | 0; // 68645b: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 686462: sub ecx, eax
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 686464: lea edx, [eax + ecx*4]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 686467: add eax, edi
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x2d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 686469: mov cl, byte ptr [eax + edx*2 + 0x2d]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 68646d: lea eax, [eax + edx*2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), R.m.u8(((R.eax + 0x1f) | 0) >>> 0), 8)) & 0xff) << 0)) | 0; // 686470: add cl, byte ptr [eax + 0x1f]
        R.m.w8(((R.eax + 0x11) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 686473: mov byte ptr [eax + 0x11], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 686476: mov dl, byte ptr [eax + 0x2e]
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), R.m.u8(((R.eax + 0x20) | 0) >>> 0), 8)) & 0xff) << 0)) | 0; // 686479: add dl, byte ptr [eax + 0x20]
        R.m.w8(((R.eax + 0x12) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 68647c: mov byte ptr [eax + 0x12], dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x2f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68647f: mov cl, byte ptr [eax + 0x2f]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), R.m.u8(((R.eax + 0x21) | 0) >>> 0), 8)) & 0xff) << 0)) | 0; // 686482: add cl, byte ptr [eax + 0x21]
        R.m.w8(((R.eax + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 686485: mov byte ptr [eax + 0x13], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 686488: mov dl, byte ptr [eax + 0x30]
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), R.m.u8(((R.eax + 0x22) | 0) >>> 0), 8)) & 0xff) << 0)) | 0; // 68648b: add dl, byte ptr [eax + 0x22]
        R.m.w8(((R.eax + 0x14) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 68648e: mov byte ptr [eax + 0x14], dl
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x31) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 686491: mov cx, word ptr [eax + 0x31]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.add(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.eax + 0x23) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 686495: add cx, word ptr [eax + 0x23]
        R.m.w16(((R.eax + 0x15) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 686499: mov word ptr [eax + 0x15], cx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0x33) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68649d: mov dx, word ptr [eax + 0x33]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), R.m.u16(((R.eax + 0x25) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 6864a1: add dx, word ptr [eax + 0x25]
        R.m.w16(((R.eax + 0x17) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6864a5: mov word ptr [eax + 0x17], dx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x35) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6864a9: mov cx, word ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.add(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.eax + 0x27) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 6864ad: add cx, word ptr [eax + 0x27]
        R.m.w16(((R.eax + 0x19) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6864b1: mov word ptr [eax + 0x19], cx
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6864b5: mov eax, dword ptr [esp + 0x30]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6864b9: test eax, eax
        if (R.zf) { pc = 0x6864cf; continue; } // 6864bb: je 0x6864cf
        pc = 0x6864bd; continue;
      case 0x6864bd:
        R.m.w16(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6864bd: mov word ptr [eax], cx
        pc = 0x6864cf; continue; // 6864c0: jmp 0x6864cf
      case 0x6864c2:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6864c2: mov eax, dword ptr [esp + 0x30]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6864c6: test eax, eax
        if (R.zf) { pc = 0x6864cf; continue; } // 6864c8: je 0x6864cf
        pc = 0x6864ca; continue;
      case 0x6864ca:
        R.m.w16(((R.eax) | 0) >>> 0, 0x0); // 6864ca: mov word ptr [eax], 0
        pc = 0x6864cf; continue;
      case 0x6864cf:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6864cf: mov eax, dword ptr [esp + 0x10]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 6864d3: cmp ax, 0xffff
        if (R.cLE) { pc = 0x686543; continue; } // 6864d7: jle 0x686543
        pc = 0x6864d9; continue;
      case 0x6864d9:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6864d9: movsx eax, ax
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6864dc: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6864e3: sub ecx, eax
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 6864e5: lea edx, [eax + ecx*4]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6864e8: add eax, edi
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x2d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6864ea: mov cl, byte ptr [eax + edx*2 + 0x2d]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 6864ee: lea eax, [eax + edx*2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), R.m.u8(((R.eax + 0x1f) | 0) >>> 0), 8)) & 0xff) << 0)) | 0; // 6864f1: add cl, byte ptr [eax + 0x1f]
        R.m.w8(((R.eax + 0x11) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6864f4: mov byte ptr [eax + 0x11], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6864f7: mov dl, byte ptr [eax + 0x2e]
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), R.m.u8(((R.eax + 0x20) | 0) >>> 0), 8)) & 0xff) << 0)) | 0; // 6864fa: add dl, byte ptr [eax + 0x20]
        R.m.w8(((R.eax + 0x12) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6864fd: mov byte ptr [eax + 0x12], dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x2f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 686500: mov cl, byte ptr [eax + 0x2f]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), R.m.u8(((R.eax + 0x21) | 0) >>> 0), 8)) & 0xff) << 0)) | 0; // 686503: add cl, byte ptr [eax + 0x21]
        R.m.w8(((R.eax + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 686506: mov byte ptr [eax + 0x13], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 686509: mov dl, byte ptr [eax + 0x30]
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), R.m.u8(((R.eax + 0x22) | 0) >>> 0), 8)) & 0xff) << 0)) | 0; // 68650c: add dl, byte ptr [eax + 0x22]
        R.m.w8(((R.eax + 0x14) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 68650f: mov byte ptr [eax + 0x14], dl
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x31) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 686512: mov cx, word ptr [eax + 0x31]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.add(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.eax + 0x23) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 686516: add cx, word ptr [eax + 0x23]
        R.m.w16(((R.eax + 0x15) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 68651a: mov word ptr [eax + 0x15], cx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0x33) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68651e: mov dx, word ptr [eax + 0x33]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), R.m.u16(((R.eax + 0x25) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 686522: add dx, word ptr [eax + 0x25]
        R.m.w16(((R.eax + 0x17) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 686526: mov word ptr [eax + 0x17], dx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x35) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68652a: mov cx, word ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.add(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.eax + 0x27) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 68652e: add cx, word ptr [eax + 0x27]
        R.m.w16(((R.eax + 0x19) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 686532: mov word ptr [eax + 0x19], cx
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 686536: mov eax, dword ptr [esp + 0x34]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68653a: test eax, eax
        if (R.zf) { pc = 0x686550; continue; } // 68653c: je 0x686550
        pc = 0x68653e; continue;
      case 0x68653e:
        R.m.w16(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 68653e: mov word ptr [eax], cx
        pc = 0x686550; continue; // 686541: jmp 0x686550
      case 0x686543:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 686543: mov eax, dword ptr [esp + 0x34]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 686547: test eax, eax
        if (R.zf) { pc = 0x686550; continue; } // 686549: je 0x686550
        pc = 0x68654b; continue;
      case 0x68654b:
        R.m.w16(((R.eax) | 0) >>> 0, 0x0); // 68654b: mov word ptr [eax], 0
        pc = 0x686550; continue;
      case 0x686550:
        R.eax = (R.m.u32(((R.edi + 0x5) | 0) >>> 0)) | 0; // 686550: mov eax, dword ptr [edi + 5]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 686553: test eax, eax
        if (R.zf) { pc = 0x68665d; continue; } // 686555: je 0x68665d
        pc = 0x68655b; continue;
      case 0x68655b:
        R.eax = (((R.m.u16(((R.esp + 0x28) | 0) >>> 0)) << 16 >> 16)) | 0; // 68655b: movsx eax, word ptr [esp + 0x28]
        R.ebp = (R.logic((R.ebp >>> 0) | 0xffffffff, 32)) | 0; // 686560: or ebp, 0xffffffff
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 686563: or ecx, 0xffffffff
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 686566: xor edx, edx
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 686568: dec eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 686569: test eax, eax
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ebp >>> 0)); // 68656b: mov dword ptr [esp + 0x2c], ebp
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ecx >>> 0)); // 68656f: mov dword ptr [esp + 0x30], ecx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 686573: mov dword ptr [esp + 0x28], eax
        if (R.cLE) { pc = 0x68662d; continue; } // 686577: jle 0x68662d
        pc = 0x68657d; continue;
      case 0x68657d:
        R.sub(((R.ebx >>> 0) & 0xffff), 0xffff, 16); // 68657d: cmp bx, -1
        if (R.cLE) { pc = 0x6865c8; continue; } // 686581: jle 0x6865c8
        pc = 0x686583; continue;
      case 0x686583:
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 686583: movsx eax, bx
        R.ecx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 686586: movsx ecx, dx
        R.ebx = (((R.eax * 8) | 0)) | 0; // 686589: lea ebx, [eax*8]
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 686590: sub ebx, eax
        R.ebp = (((R.ecx * 8) | 0)) | 0; // 686592: lea ebp, [ecx*8]
        R.ebp = (R.sub((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 686599: sub ebp, ecx
        R.ebx = (((R.eax + R.ebx * 4) | 0)) | 0; // 68659b: lea ebx, [eax + ebx*4]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 68659e: add eax, edi
        R.eax = (R.m.u32(((R.eax + R.ebx * 2 + 0x5) | 0) >>> 0)) | 0; // 6865a0: mov eax, dword ptr [eax + ebx*2 + 5]
        R.ebx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 6865a4: mov ebx, dword ptr [esi + 0x20]
        R.eax = (R.m.u32(((R.eax + R.ebp * 2) | 0) >>> 0)) | 0; // 6865a7: mov eax, dword ptr [eax + ebp*2]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 6865aa: cmp eax, ebx
        if (!R.zf) { pc = 0x6865c4; continue; } // 6865ac: jne 0x6865c4
        pc = 0x6865ae; continue;
      case 0x6865ae:
        R.ebp = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6865ae: mov ebp, dword ptr [esp + 0x2c]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ecx >>> 0)); // 6865b2: mov dword ptr [esp + 0x30], ecx
        R.sub((R.ebp >>> 0), 0xffffffff, 32); // 6865b6: cmp ebp, -1
        if (R.cLE) { pc = 0x6865c4; continue; } // 6865b9: jle 0x6865c4
        pc = 0x6865bb; continue;
      case 0x6865bb:
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 6865bb: cmp ecx, -1
        if (!R.cLE) { pc = 0x686667; continue; } // 6865be: jg 0x686667
        pc = 0x6865c4; continue;
      case 0x6865c4:
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6865c4: mov ebx, dword ptr [esp + 0x14]
        pc = 0x6865c8; continue;
      case 0x6865c8:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6865c8: mov eax, dword ptr [esp + 0x10]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 6865cc: cmp ax, 0xffff
        if (R.cLE) { pc = 0x686615; continue; } // 6865d0: jle 0x686615
        pc = 0x6865d2; continue;
      case 0x6865d2:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6865d2: movsx eax, ax
        R.ecx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6865d5: movsx ecx, dx
        R.ebx = (((R.eax * 8) | 0)) | 0; // 6865d8: lea ebx, [eax*8]
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 6865df: sub ebx, eax
        R.ebp = (((R.ecx * 8) | 0)) | 0; // 6865e1: lea ebp, [ecx*8]
        R.ebp = (R.sub((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 6865e8: sub ebp, ecx
        R.ebx = (((R.eax + R.ebx * 4) | 0)) | 0; // 6865ea: lea ebx, [eax + ebx*4]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6865ed: add eax, edi
        R.eax = (R.m.u32(((R.eax + R.ebx * 2 + 0x5) | 0) >>> 0)) | 0; // 6865ef: mov eax, dword ptr [eax + ebx*2 + 5]
        R.ebx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 6865f3: mov ebx, dword ptr [esi + 0x1c]
        R.eax = (R.m.u32(((R.eax + R.ebp * 2) | 0) >>> 0)) | 0; // 6865f6: mov eax, dword ptr [eax + ebp*2]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 6865f9: cmp eax, ebx
        if (!R.zf) { pc = 0x686611; continue; } // 6865fb: jne 0x686611
        pc = 0x6865fd; continue;
      case 0x6865fd:
        R.ebp = ((R.ecx >>> 0)) | 0; // 6865fd: mov ebp, ecx
        R.sub((R.ebp >>> 0), 0xffffffff, 32); // 6865ff: cmp ebp, -1
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ebp >>> 0)); // 686602: mov dword ptr [esp + 0x2c], ebp
        if (R.cLE) { pc = 0x686611; continue; } // 686606: jle 0x686611
        pc = 0x686608; continue;
      case 0x686608:
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 686608: mov ecx, dword ptr [esp + 0x30]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 68660c: cmp ecx, -1
        if (!R.cLE) { pc = 0x686667; continue; } // 68660f: jg 0x686667
        pc = 0x686611; continue;
      case 0x686611:
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 686611: mov ebx, dword ptr [esp + 0x14]
        pc = 0x686615; continue;
      case 0x686615:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 686615: mov eax, dword ptr [esp + 0x28]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 686619: inc edx
        R.ecx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 68661a: movsx ecx, dx
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 68661d: cmp ecx, eax
        if (R.cL) { pc = 0x68657d; continue; } // 68661f: jl 0x68657d
        pc = 0x686625; continue;
      case 0x686625:
        R.ebp = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 686625: mov ebp, dword ptr [esp + 0x2c]
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 686629: mov ecx, dword ptr [esp + 0x30]
        pc = 0x68662d; continue;
      case 0x68662d:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68662d: mov dl, byte ptr [esi + 0x44]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 686630: mov al, byte ptr [esi + 0x43]
        R.push((R.edx >>> 0)); // 686633: push edx
        R.push((R.eax >>> 0)); // 686634: push eax
        R.push((R.ecx >>> 0)); // 686635: push ecx
        R.ecx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 686636: movsx ecx, bx
        R.ebx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 686639: mov ebx, dword ptr [esp + 0x24]
        R.push((R.ecx >>> 0)); // 68663d: push ecx
        R.push((R.edi >>> 0)); // 68663e: push edi
        R.ecx = ((R.ebx >>> 0)) | 0; // 68663f: mov ecx, ebx
        R.call(0x6869a0, { n: 5, thisEcx: true, calleeClean: true }); // 686641: call 0x6869a0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 686646: mov dl, byte ptr [esi + 0x43]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 686649: mov al, byte ptr [esi + 0x44]
        R.ecx = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 68664c: movsx ecx, word ptr [esp + 0x10]
        R.push((R.edx >>> 0)); // 686651: push edx
        R.push((R.eax >>> 0)); // 686652: push eax
        R.push((R.ebp >>> 0)); // 686653: push ebp
        R.push((R.ecx >>> 0)); // 686654: push ecx
        R.push((R.edi >>> 0)); // 686655: push edi
        R.ecx = ((R.ebx >>> 0)) | 0; // 686656: mov ecx, ebx
        R.call(0x6869a0, { n: 5, thisEcx: true, calleeClean: true }); // 686658: call 0x6869a0
        pc = 0x68665d; continue;
      case 0x68665d:
        R.edi = (R.pop()) | 0; // 68665d: pop edi
        R.esi = (R.pop()) | 0; // 68665e: pop esi
        R.ebp = (R.pop()) | 0; // 68665f: pop ebp
        R.ebx = (R.pop()) | 0; // 686660: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 686661: add esp, 0xc
        return R.ret(6); // 686664: ret 0x18
      case 0x686667:
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 686667: mov ebx, dword ptr [esp + 0x14]
        pc = 0x68662d; continue; // 68666b: jmp 0x68662d
      default: throw new Error(`f_685f60: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
