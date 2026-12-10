// 0x93c200 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9443a0=4, 9445d0=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_93c200(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x93c200;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x93c200:
        R.esp = (R.sub((R.esp >>> 0), 0x20, 32)) | 0; // 93c200: sub esp, 0x20
        R.push((R.ebx >>> 0)); // 93c203: push ebx
        R.push((R.ebp >>> 0)); // 93c204: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 93c205: mov ebp, dword ptr [esp + 0x2c]
        R.push((R.esi >>> 0)); // 93c209: push esi
        R.push((R.edi >>> 0)); // 93c20a: push edi
        R.esi = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 93c20b: mov esi, dword ptr [ebp]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 93c20e: test esi, esi
        if (!R.zf) { pc = 0x93c26a; continue; } // 93c210: jne 0x93c26a
        pc = 0x93c212; continue;
      case 0x93c212:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 93c212: mov al, byte ptr [esp + 0x3c]
        R.edi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 93c216: mov edi, dword ptr [esp + 0x38]
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 93c21a: test al, 2
        if (R.zf) { pc = 0x93c25f; continue; } // 93c21c: je 0x93c25f
        pc = 0x93c21e; continue;
      case 0x93c21e:
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 93c21e: mov edx, dword ptr [esp + 0x40]
        R.esi = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 93c222: mov esi, dword ptr [esp + 0x44]
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 93c226: test al, 4
        if (R.zf) { pc = 0x93c236; continue; } // 93c228: je 0x93c236
        pc = 0x93c22a; continue;
      case 0x93c22a:
        R.edx = (R.add((R.edx >>> 0), 0x20, 32)) | 0; // 93c22a: add edx, 0x20
        R.esi = (R.add((R.esi >>> 0), 0x20, 32)) | 0; // 93c22d: add esi, 0x20
        R.edx = (R.logic((R.edx >>> 0) & 0xffffffc0, 32)) | 0; // 93c230: and edx, 0xffffffc0
        R.esi = (R.logic((R.esi >>> 0) & 0xffffffc0, 32)) | 0; // 93c233: and esi, 0xffffffc0
        pc = 0x93c236; continue;
      case 0x93c236:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 93c236: test edx, edx
        if (!R.zf) { pc = 0x93c23e; continue; } // 93c238: jne 0x93c23e
        pc = 0x93c23a; continue;
      case 0x93c23a:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 93c23a: test esi, esi
        if (R.zf) { pc = 0x93c25f; continue; } // 93c23c: je 0x93c25f
        pc = 0x93c23e; continue;
      case 0x93c23e:
        R.ebx = (((R.m.u16(((R.edi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 93c23e: movsx ebx, word ptr [edi + 0x36]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 93c242: xor eax, eax
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 93c244: test ebx, ebx
        if (R.cLE) { pc = 0x93c25f; continue; } // 93c246: jle 0x93c25f
        pc = 0x93c248; continue;
      case 0x93c248:
        R.ecx = (R.m.u32(((R.edi + 0x4c) | 0) >>> 0)) | 0; // 93c248: mov ecx, dword ptr [edi + 0x4c]
        R.m.w32(((R.ecx + R.eax * 4) | 0) >>> 0, R.add(R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0), (R.edx >>> 0), 32)); // 93c24b: add dword ptr [ecx + eax*4], edx
        R.ecx = (((R.ecx + R.eax * 4) | 0)) | 0; // 93c24e: lea ecx, [ecx + eax*4]
        R.ecx = (R.m.u32(((R.edi + 0x50) | 0) >>> 0)) | 0; // 93c251: mov ecx, dword ptr [edi + 0x50]
        R.m.w32(((R.ecx + R.eax * 4) | 0) >>> 0, R.add(R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0), (R.esi >>> 0), 32)); // 93c254: add dword ptr [ecx + eax*4], esi
        R.ecx = (((R.ecx + R.eax * 4) | 0)) | 0; // 93c257: lea ecx, [ecx + eax*4]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 93c25a: inc eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 93c25b: cmp eax, ebx
        if (R.cL) { pc = 0x93c248; continue; } // 93c25d: jl 0x93c248
        pc = 0x93c25f; continue;
      case 0x93c25f:
        R.m.w32(((R.ebp) | 0) >>> 0, (R.edi >>> 0)); // 93c25f: mov dword ptr [ebp], edi
        R.edi = (R.pop()) | 0; // 93c262: pop edi
        R.esi = (R.pop()) | 0; // 93c263: pop esi
        R.ebp = (R.pop()) | 0; // 93c264: pop ebp
        R.ebx = (R.pop()) | 0; // 93c265: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 93c266: add esp, 0x20
        return R.ret(0); // 93c269: ret 
      case 0x93c26a:
        R.ebx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 93c26a: mov ebx, dword ptr [esp + 0x38]
        R.edx = (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 93c26e: movsx edx, word ptr [esi + 0x36]
        R.edi = (((R.m.u16(((R.ebx + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 93c272: movsx edi, word ptr [ebx + 0x36]
        R.ebp = (((R.m.u16(((R.ebx + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 93c276: movsx ebp, word ptr [ebx + 0x34]
        R.eax = (((R.m.u16(((R.esi + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 93c27a: movsx eax, word ptr [esi + 0x34]
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 93c27e: add edi, edx
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 93c280: add ebp, eax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 93c282: mov eax, dword ptr [esi]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebp >>> 0)); // 93c284: mov dword ptr [esp + 0x20], ebp
        R.ecx = (((R.edi + R.edi * 2 + 0xc) | 0)) | 0; // 93c288: lea ecx, [edi + edi*2 + 0xc]
        R.edx = (((R.edi + R.ecx * 4 + 0x4) | 0)) | 0; // 93c28c: lea edx, [edi + ecx*4 + 4]
        R.push((R.edx >>> 0)); // 93c290: push edx
        R.push((R.eax >>> 0)); // 93c291: push eax
        R.call(0x9443a0, { n: 0, thisEcx: false, calleeClean: false }); // 93c292: call 0x9443a0
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 93c297: mov dword ptr [esp + 0x1c], eax
        R.eax = (((R.eax + R.edi * 4 + 0x10) | 0)) | 0; // 93c29b: lea eax, [eax + edi*4 + 0x10]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 93c29f: mov dword ptr [esp + 0x40], eax
        R.edx = (((R.ebp * 4) | 0)) | 0; // 93c2a3: lea edx, [ebp*4]
        R.eax = (((R.eax + R.edi * 4 + 0x10) | 0)) | 0; // 93c2aa: lea eax, [eax + edi*4 + 0x10]
        R.push((R.edx >>> 0)); // 93c2ae: push edx
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 93c2af: mov dword ptr [esp + 0x34], eax
        R.eax = (((R.eax + R.edi * 2 + 0x8) | 0)) | 0; // 93c2b3: lea eax, [eax + edi*2 + 8]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 93c2b7: mov dword ptr [esp + 0x38], eax
        R.ecx = (((R.eax + R.edi * 2 + 0x8) | 0)) | 0; // 93c2bb: lea ecx, [eax + edi*2 + 8]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 93c2bf: mov eax, dword ptr [esi]
        R.push((R.eax >>> 0)); // 93c2c1: push eax
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 93c2c2: mov dword ptr [esp + 0x28], ecx
        R.call(0x9443a0, { n: 4, thisEcx: false, calleeClean: false }); // 93c2c6: call 0x9443a0
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 93c2cb: mov dword ptr [esp + 0x2c], eax
        R.ecx = (((R.eax + R.ebp * 2) | 0)) | 0; // 93c2cf: lea ecx, [eax + ebp*2]
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 93c2d2: movsx edx, di
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 93c2d5: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 93c2d7: add esp, 0x10
        R.sub(R.m.u16(((R.esi + 0x36) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 93c2da: cmp word ptr [esi + 0x36], ax
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 93c2de: mov dword ptr [esp + 0x34], ecx
        R.m.w32(((R.esi + 0x6) | 0) >>> 0, (R.edx >>> 0)); // 93c2e2: mov dword ptr [esi + 6], edx
        R.m.w16(((R.esi + 0x4) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 93c2e5: mov word ptr [esi + 4], bp
        if (R.cLE) { pc = 0x93c32a; continue; } // 93c2e9: jle 0x93c32a
        pc = 0x93c2eb; continue;
      case 0x93c2eb:
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 93c2eb: mov ebp, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 93c2ef: mov ecx, dword ptr [esp + 0x38]
        R.ebp = (R.sub((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 93c2f3: sub ebp, ecx
        pc = 0x93c2f5; continue;
      case 0x93c2f5:
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 93c2f5: mov ecx, dword ptr [esp + 0x38]
        R.edx = (R.m.u32(((R.esi + 0x4c) | 0) >>> 0)) | 0; // 93c2f9: mov edx, dword ptr [esi + 0x4c]
        R.edx = (R.m.u32(((R.edx + R.eax * 4) | 0) >>> 0)) | 0; // 93c2fc: mov edx, dword ptr [edx + eax*4]
        R.ecx = (((R.ecx + R.eax * 4) | 0)) | 0; // 93c2ff: lea ecx, [ecx + eax*4]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 93c302: inc eax
        R.m.w32(((R.ecx + R.ebp) | 0) >>> 0, (R.edx >>> 0)); // 93c303: mov dword ptr [ecx + ebp], edx
        R.edx = (R.m.u32(((R.esi + 0x50) | 0) >>> 0)) | 0; // 93c306: mov edx, dword ptr [esi + 0x50]
        R.edx = (R.m.u32(((R.edx + R.eax * 4 + -0x4) | 0) >>> 0)) | 0; // 93c309: mov edx, dword ptr [edx + eax*4 - 4]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edx >>> 0)); // 93c30d: mov dword ptr [ecx], edx
        R.ecx = (R.m.u32(((R.esi + 0x48) | 0) >>> 0)) | 0; // 93c30f: mov ecx, dword ptr [esi + 0x48]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx + -0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 93c312: mov dl, byte ptr [eax + ecx - 1]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 93c316: mov ecx, dword ptr [esp + 0x18]
        R.m.w8(((R.ecx + R.eax + -0x1) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 93c31a: mov byte ptr [ecx + eax - 1], dl
        R.edx = (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 93c31e: movsx edx, word ptr [esi + 0x36]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 93c322: cmp eax, edx
        if (R.cL) { pc = 0x93c2f5; continue; } // 93c324: jl 0x93c2f5
        pc = 0x93c326; continue;
      case 0x93c326:
        R.ebp = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 93c326: mov ebp, dword ptr [esp + 0x20]
        pc = 0x93c32a; continue;
      case 0x93c32a:
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 93c32a: mov eax, dword ptr [esp + 0x3c]
        R.logic(((R.eax >>> 8) & 0xff) & 0x2, 8); // 93c32e: test ah, 2
        if (!R.zf) { pc = 0x93c377; continue; } // 93c331: jne 0x93c377
        pc = 0x93c333; continue;
      case 0x93c333:
        R.eax = (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 93c333: movsx eax, word ptr [esi + 0x36]
        R.ecx = (R.m.u32(((R.esi + 0x4c) | 0) >>> 0)) | 0; // 93c337: mov ecx, dword ptr [esi + 0x4c]
        R.edx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 93c33a: mov edx, dword ptr [ecx + eax*4]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 93c33d: mov eax, dword ptr [esp + 0x14]
        R.m.w32(((R.eax + R.edi * 4) | 0) >>> 0, (R.edx >>> 0)); // 93c341: mov dword ptr [eax + edi*4], edx
        R.edx = (R.m.u32(((R.esi + 0x50) | 0) >>> 0)) | 0; // 93c344: mov edx, dword ptr [esi + 0x50]
        R.ecx = (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 93c347: movsx ecx, word ptr [esi + 0x36]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 93c34b: mov ecx, dword ptr [edx + ecx*4]
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 93c34e: mov edx, dword ptr [esp + 0x38]
        R.m.w32(((R.edx + R.edi * 4) | 0) >>> 0, (R.ecx >>> 0)); // 93c352: mov dword ptr [edx + edi*4], ecx
        R.edx = (R.m.u32(((R.esi + 0x4c) | 0) >>> 0)) | 0; // 93c355: mov edx, dword ptr [esi + 0x4c]
        R.ecx = (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 93c358: movsx ecx, word ptr [esi + 0x36]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4 + 0x4) | 0) >>> 0)) | 0; // 93c35c: mov ecx, dword ptr [edx + ecx*4 + 4]
        R.m.w32(((R.eax + R.edi * 4 + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 93c360: mov dword ptr [eax + edi*4 + 4], ecx
        R.eax = (R.m.u32(((R.esi + 0x50) | 0) >>> 0)) | 0; // 93c364: mov eax, dword ptr [esi + 0x50]
        R.edx = (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 93c367: movsx edx, word ptr [esi + 0x36]
        R.ecx = (R.m.u32(((R.eax + R.edx * 4 + 0x4) | 0) >>> 0)) | 0; // 93c36b: mov ecx, dword ptr [eax + edx*4 + 4]
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 93c36f: mov edx, dword ptr [esp + 0x38]
        R.m.w32(((R.edx + R.edi * 4 + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 93c373: mov dword ptr [edx + edi*4 + 4], ecx
        pc = 0x93c377; continue;
      case 0x93c377:
        R.logic(R.m.u8(((R.esp + 0x3c) | 0) >>> 0) & 0x2, 8); // 93c377: test byte ptr [esp + 0x3c], 2
        if (R.zf) { pc = 0x93c3af; continue; } // 93c37c: je 0x93c3af
        pc = 0x93c37e; continue;
      case 0x93c37e:
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 93c37e: mov eax, dword ptr [esp + 0x44]
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 93c382: mov edx, dword ptr [esp + 0x40]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 93c386: mov dword ptr [esp + 0x40], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 93c38a: mov al, byte ptr [esp + 0x3c]
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 93c38e: test al, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 93c390: mov dword ptr [esp + 0x10], edx
        if (R.zf) { pc = 0x93c3e3; continue; } // 93c394: je 0x93c3e3
        pc = 0x93c396; continue;
      case 0x93c396:
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 93c396: mov ecx, dword ptr [esp + 0x44]
        R.edx = (R.add((R.edx >>> 0), 0x20, 32)) | 0; // 93c39a: add edx, 0x20
        R.edx = (R.logic((R.edx >>> 0) & 0xffffffc0, 32)) | 0; // 93c39d: and edx, 0xffffffc0
        R.eax = (((R.ecx + 0x20) | 0)) | 0; // 93c3a0: lea eax, [ecx + 0x20]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 93c3a3: mov dword ptr [esp + 0x10], edx
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xc0, 8)) & 0xff) << 0)) | 0; // 93c3a7: and al, 0xc0
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 93c3a9: mov dword ptr [esp + 0x40], eax
        pc = 0x93c3e3; continue; // 93c3ad: jmp 0x93c3e3
      case 0x93c3af:
        R.eax = (R.m.u32(((R.esi + 0x4c) | 0) >>> 0)) | 0; // 93c3af: mov eax, dword ptr [esi + 0x4c]
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 93c3b2: mov ecx, dword ptr [esp + 0x40]
        R.edx = (R.m.u32(((R.ebx + 0x4c) | 0) >>> 0)) | 0; // 93c3b6: mov edx, dword ptr [ebx + 0x4c]
        R.eax = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 93c3b9: mov eax, dword ptr [eax + ecx*4]
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 93c3bc: mov ecx, dword ptr [esp + 0x44]
        R.eax = (R.sub((R.eax >>> 0), R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0), 32)) | 0; // 93c3c0: sub eax, dword ptr [edx + ecx*4]
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 93c3c3: mov ecx, dword ptr [esp + 0x40]
        R.edx = (R.m.u32(((R.ebx + 0x50) | 0) >>> 0)) | 0; // 93c3c7: mov edx, dword ptr [ebx + 0x50]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 93c3ca: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x50) | 0) >>> 0)) | 0; // 93c3ce: mov eax, dword ptr [esi + 0x50]
        R.eax = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 93c3d1: mov eax, dword ptr [eax + ecx*4]
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 93c3d4: mov ecx, dword ptr [esp + 0x44]
        R.eax = (R.sub((R.eax >>> 0), R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0), 32)) | 0; // 93c3d8: sub eax, dword ptr [edx + ecx*4]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 93c3db: mov edx, dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 93c3df: mov dword ptr [esp + 0x40], eax
        pc = 0x93c3e3; continue;
      case 0x93c3e3:
        R.ecx = (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 93c3e3: movsx ecx, word ptr [esi + 0x36]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 93c3e7: xor eax, eax
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 93c3e9: cmp ecx, edi
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.ecx >>> 0)); // 93c3eb: mov dword ptr [esp + 0x44], ecx
        if (!R.cL) { pc = 0x93c458; continue; } // 93c3ef: jge 0x93c458
        pc = 0x93c3f1; continue;
      case 0x93c3f1:
        R.ebp = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 93c3f1: mov ebp, dword ptr [esp + 0x38]
        R.ecx = (((R.ebp + R.ecx * 4) | 0)) | 0; // 93c3f5: lea ecx, [ebp + ecx*4]
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 93c3f9: mov ebp, dword ptr [esp + 0x14]
        R.ebp = (R.sub((R.ebp >>> 0), R.m.u32(((R.esp + 0x38) | 0) >>> 0), 32)) | 0; // 93c3fd: sub ebp, dword ptr [esp + 0x38]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 93c401: mov dword ptr [esp + 0x3c], ecx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebp >>> 0)); // 93c405: mov dword ptr [esp + 0x24], ebp
        pc = 0x93c40f; continue; // 93c409: jmp 0x93c40f
      case 0x93c40b:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 93c40b: mov edx, dword ptr [esp + 0x10]
        pc = 0x93c40f; continue;
      case 0x93c40f:
        R.ebp = (R.m.u32(((R.ebx + 0x4c) | 0) >>> 0)) | 0; // 93c40f: mov ebp, dword ptr [ebx + 0x4c]
        R.ebp = (R.m.u32(((R.ebp + R.eax * 4) | 0) >>> 0)) | 0; // 93c412: mov ebp, dword ptr [ebp + eax*4]
        R.ebp = (R.add((R.ebp >>> 0), (R.edx >>> 0), 32)) | 0; // 93c416: add ebp, edx
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 93c418: mov edx, dword ptr [esp + 0x24]
        R.m.w32(((R.ecx + R.edx) | 0) >>> 0, (R.ebp >>> 0)); // 93c41c: mov dword ptr [ecx + edx], ebp
        R.edx = (R.m.u32(((R.ebx + 0x50) | 0) >>> 0)) | 0; // 93c41f: mov edx, dword ptr [ebx + 0x50]
        R.ebp = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 93c422: mov ebp, dword ptr [esp + 0x40]
        R.edx = (R.m.u32(((R.edx + R.eax * 4) | 0) >>> 0)) | 0; // 93c426: mov edx, dword ptr [edx + eax*4]
        R.edx = (R.add((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 93c429: add edx, ebp
        R.ebp = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 93c42b: mov ebp, dword ptr [esp + 0x44]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edx >>> 0)); // 93c42f: mov dword ptr [ecx], edx
        R.ecx = (R.m.u32(((R.ebx + 0x48) | 0) >>> 0)) | 0; // 93c431: mov ecx, dword ptr [ebx + 0x48]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 93c434: inc ebp
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 93c435: mov dl, byte ptr [ecx + eax]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 93c438: mov ecx, dword ptr [esp + 0x18]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.ebp >>> 0)); // 93c43c: mov dword ptr [esp + 0x44], ebp
        R.m.w8(((R.ecx + R.ebp + -0x1) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 93c440: mov byte ptr [ecx + ebp - 1], dl
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 93c444: mov ecx, dword ptr [esp + 0x3c]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 93c448: add ecx, 4
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 93c44b: inc eax
        R.sub((R.ebp >>> 0), (R.edi >>> 0), 32); // 93c44c: cmp ebp, edi
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 93c44e: mov dword ptr [esp + 0x3c], ecx
        if (R.cL) { pc = 0x93c40b; continue; } // 93c452: jl 0x93c40b
        pc = 0x93c454; continue;
      case 0x93c454:
        R.ebp = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 93c454: mov ebp, dword ptr [esp + 0x20]
        pc = 0x93c458; continue;
      case 0x93c458:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 93c458: xor eax, eax
        R.sub(R.m.u16(((R.esi + 0x34) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 93c45a: cmp word ptr [esi + 0x34], ax
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 93c45e: mov dword ptr [esp + 0x44], eax
        if (R.cLE) { pc = 0x93c4a3; continue; } // 93c462: jle 0x93c4a3
        pc = 0x93c464; continue;
      case 0x93c464:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 93c464: mov ecx, dword ptr [esp + 0x1c]
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 93c468: mov edx, dword ptr [esp + 0x34]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 93c46c: sub ecx, edx
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 93c46e: mov dword ptr [esp + 0x3c], ecx
        pc = 0x93c472; continue;
      case 0x93c472:
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 93c472: mov edx, dword ptr [esp + 0x34]
        R.ecx = (((R.edx + R.eax * 2) | 0)) | 0; // 93c476: lea ecx, [edx + eax*2]
        R.edx = (R.m.u32(((R.esi + 0x38) | 0) >>> 0)) | 0; // 93c479: mov edx, dword ptr [esi + 0x38]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + R.eax * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93c47c: mov ax, word ptr [edx + eax*2]
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 93c480: mov edx, dword ptr [esp + 0x3c]
        R.m.w16(((R.edx + R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93c484: mov word ptr [edx + ecx], ax
        R.edx = (R.m.u32(((R.esi + 0x3c) | 0) >>> 0)) | 0; // 93c488: mov edx, dword ptr [esi + 0x3c]
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 93c48b: mov eax, dword ptr [esp + 0x44]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx + R.eax * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93c48f: mov dx, word ptr [edx + eax*2]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 93c493: inc eax
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 93c494: mov word ptr [ecx], dx
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 93c497: mov dword ptr [esp + 0x44], eax
        R.ecx = (((R.m.u16(((R.esi + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 93c49b: movsx ecx, word ptr [esi + 0x34]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 93c49f: cmp eax, ecx
        if (R.cL) { pc = 0x93c472; continue; } // 93c4a1: jl 0x93c472
        pc = 0x93c4a3; continue;
      case 0x93c4a3:
        R.edx = (((R.m.u16(((R.esi + 0x34) | 0) >>> 0)) << 16 >> 16)) | 0; // 93c4a3: movsx edx, word ptr [esi + 0x34]
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 93c4a7: cmp edx, ebp
        if (!R.cL) { pc = 0x93c50e; continue; } // 93c4a9: jge 0x93c50e
        pc = 0x93c4ab; continue;
      case 0x93c4ab:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 93c4ab: mov ecx, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 93c4af: mov eax, dword ptr [esp + 0x34]
        R.ecx = (R.sub((R.ecx >>> 0), R.m.u32(((R.esp + 0x34) | 0) >>> 0), 32)) | 0; // 93c4b3: sub ecx, dword ptr [esp + 0x34]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, 0x0); // 93c4b7: mov dword ptr [esp + 0x44], 0
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 93c4bf: lea eax, [eax + edx*2]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 93c4c2: mov dword ptr [esp + 0x3c], ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 93c4c6: mov ecx, ebp
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 93c4c8: sub ecx, edx
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.ecx >>> 0)); // 93c4ca: mov dword ptr [esp + 0x40], ecx
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 93c4ce: mov ecx, dword ptr [esp + 0x44]
        pc = 0x93c4d2; continue;
      case 0x93c4d2:
        R.edx = (R.m.u32(((R.ebx + 0x38) | 0) >>> 0)) | 0; // 93c4d2: mov edx, dword ptr [ebx + 0x38]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 93c4d5: add eax, 2
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx + R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93c4d8: mov cx, word ptr [ecx + edx]
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 93c4dc: mov edx, dword ptr [esp + 0x3c]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.add(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x36) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 93c4e0: add cx, word ptr [esi + 0x36]
        R.m.w16(((R.eax + R.edx + -0x2) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 93c4e4: mov word ptr [eax + edx - 2], cx
        R.edx = (R.m.u32(((R.ebx + 0x3c) | 0) >>> 0)) | 0; // 93c4e9: mov edx, dword ptr [ebx + 0x3c]
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 93c4ec: mov ecx, dword ptr [esp + 0x44]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93c4f0: mov dx, word ptr [ecx + edx]
        R.ecx = (R.add((R.ecx >>> 0), 0x2, 32)) | 0; // 93c4f4: add ecx, 2
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x36) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 93c4f7: add dx, word ptr [esi + 0x36]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.ecx >>> 0)); // 93c4fb: mov dword ptr [esp + 0x44], ecx
        R.m.w16(((R.eax + -0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 93c4ff: mov word ptr [eax - 2], dx
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 93c503: mov edx, dword ptr [esp + 0x40]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 93c507: dec edx
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.edx >>> 0)); // 93c508: mov dword ptr [esp + 0x40], edx
        if (!R.zf) { pc = 0x93c4d2; continue; } // 93c50c: jne 0x93c4d2
        pc = 0x93c50e; continue;
      case 0x93c50e:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 93c50e: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.esi + 0x4c) | 0) >>> 0)) | 0; // 93c510: mov ecx, dword ptr [esi + 0x4c]
        R.m.w16(((R.esi + 0x36) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 93c513: mov word ptr [esi + 0x36], di
        R.m.w16(((R.esi + 0x34) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 93c517: mov word ptr [esi + 0x34], bp
        R.sub((R.ecx >>> 0), R.m.u32(((R.eax + 0x54) | 0) >>> 0), 32); // 93c51b: cmp ecx, dword ptr [eax + 0x54]
        if (!R.zf) { pc = 0x93c52c; continue; } // 93c51e: jne 0x93c52c
        pc = 0x93c520; continue;
      case 0x93c520:
        R.m.w32(((R.eax + 0x84) | 0) >>> 0, 0x1); // 93c520: mov dword ptr [eax + 0x84], 1
        pc = 0x93c536; continue; // 93c52a: jmp 0x93c536
      case 0x93c52c:
        R.push((R.ecx >>> 0)); // 93c52c: push ecx
        R.push((R.eax >>> 0)); // 93c52d: push eax
        R.call(0x9445d0, { n: 2, thisEcx: false, calleeClean: false }); // 93c52e: call 0x9445d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93c533: add esp, 8
        pc = 0x93c536; continue;
      case 0x93c536:
        R.eax = (R.m.u32(((R.esi + 0x38) | 0) >>> 0)) | 0; // 93c536: mov eax, dword ptr [esi + 0x38]
        R.ecx = (((R.esi + 0x12) | 0)) | 0; // 93c539: lea ecx, [esi + 0x12]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 93c53c: cmp eax, ecx
        if (R.zf) { pc = 0x93c54c; continue; } // 93c53e: je 0x93c54c
        pc = 0x93c540; continue;
      case 0x93c540:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 93c540: mov edx, dword ptr [esi]
        R.push((R.eax >>> 0)); // 93c542: push eax
        R.push((R.edx >>> 0)); // 93c543: push edx
        R.call(0x9445d0, { n: 2, thisEcx: false, calleeClean: false }); // 93c544: call 0x9445d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93c549: add esp, 8
        pc = 0x93c54c; continue;
      case 0x93c54c:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 93c54c: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 93c550: mov ecx, dword ptr [esp + 0x38]
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 93c554: mov edx, dword ptr [esp + 0x28]
        R.m.w32(((R.esi + 0x4c) | 0) >>> 0, (R.eax >>> 0)); // 93c558: mov dword ptr [esi + 0x4c], eax
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 93c55b: mov eax, dword ptr [esp + 0x2c]
        R.m.w32(((R.esi + 0x50) | 0) >>> 0, (R.ecx >>> 0)); // 93c55f: mov dword ptr [esi + 0x50], ecx
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 93c562: mov ecx, dword ptr [esp + 0x18]
        R.m.w32(((R.esi + 0x40) | 0) >>> 0, (R.edx >>> 0)); // 93c566: mov dword ptr [esi + 0x40], edx
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 93c569: mov edx, dword ptr [esp + 0x1c]
        R.m.w32(((R.esi + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 93c56d: mov dword ptr [esi + 0x44], eax
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 93c570: mov eax, dword ptr [esp + 0x34]
        R.m.w32(((R.esi + 0x48) | 0) >>> 0, (R.ecx >>> 0)); // 93c574: mov dword ptr [esi + 0x48], ecx
        R.m.w32(((R.esi + 0x38) | 0) >>> 0, (R.edx >>> 0)); // 93c577: mov dword ptr [esi + 0x38], edx
        R.m.w32(((R.esi + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 93c57a: mov dword ptr [esi + 0x3c], eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebx + 0x32) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93c57d: mov cx, word ptr [ebx + 0x32]
        R.edi = (R.pop()) | 0; // 93c581: pop edi
        R.m.w16(((R.esi + 0x32) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 93c582: mov word ptr [esi + 0x32], cx
        R.esi = (R.pop()) | 0; // 93c586: pop esi
        R.ebp = (R.pop()) | 0; // 93c587: pop ebp
        R.ebx = (R.pop()) | 0; // 93c588: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 93c589: add esp, 0x20
        return R.ret(0); // 93c58c: ret 
      default: throw new Error(`f_93c200: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
