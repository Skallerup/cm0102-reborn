// 0x94f0f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_94f0f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x94f0f0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x94f0f0:
        R.push((R.ebp >>> 0)); // 94f0f0: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 94f0f1: mov ebp, esp
        R.push((R.edi >>> 0)); // 94f0f3: push edi
        R.push((R.esi >>> 0)); // 94f0f4: push esi
        R.esi = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 94f0f5: mov esi, dword ptr [ebp + 0xc]
        R.ecx = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 94f0f8: mov ecx, dword ptr [ebp + 0x10]
        R.edi = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 94f0fb: mov edi, dword ptr [ebp + 8]
        R.eax = ((R.ecx >>> 0)) | 0; // 94f0fe: mov eax, ecx
        R.edx = ((R.ecx >>> 0)) | 0; // 94f100: mov edx, ecx
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 94f102: add eax, esi
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 94f104: cmp edi, esi
        if (R.cBE) { pc = 0x94f110; continue; } // 94f106: jbe 0x94f110
        pc = 0x94f108; continue;
      case 0x94f108:
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 94f108: cmp edi, eax
        if (R.cf) { pc = 0x94f288; continue; } // 94f10a: jb 0x94f288
        pc = 0x94f110; continue;
      case 0x94f110:
        R.logic((R.edi >>> 0) & 0x3, 32); // 94f110: test edi, 3
        if (!R.zf) { pc = 0x94f12c; continue; } // 94f116: jne 0x94f12c
        pc = 0x94f118; continue;
      case 0x94f118:
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 94f118: shr ecx, 2
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 94f11b: and edx, 3
        R.sub((R.ecx >>> 0), 0x8, 32); // 94f11e: cmp ecx, 8
        if (R.cf) { pc = 0x94f14c; continue; } // 94f121: jb 0x94f14c
        pc = 0x94f123; continue;
      case 0x94f123:
        R.str('rep movsd'); // 94f123: rep movsd dword ptr es:[edi], dword ptr [esi]
        pc = [0x94f248, 0x94f250, 0x94f25c, 0x94f270][R.edx >>> 0]; continue; // 94f125: jmp dword ptr [edx*4 + 0x94f238]
      case 0x94f12c:
        R.eax = ((R.edi >>> 0)) | 0; // 94f12c: mov eax, edi
        R.edx = (0x3) | 0; // 94f12e: mov edx, 3
        R.ecx = (R.sub((R.ecx >>> 0), 0x4, 32)) | 0; // 94f133: sub ecx, 4
        if (R.cf) { pc = 0x94f144; continue; } // 94f136: jb 0x94f144
        pc = 0x94f138; continue;
      case 0x94f138:
        R.eax = (R.logic((R.eax >>> 0) & 0x3, 32)) | 0; // 94f138: and eax, 3
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 94f13b: add ecx, eax
        pc = [][R.eax >>> 0]; continue; // 94f13d: jmp dword ptr [eax*4 + 0x94f150]
      case 0x94f144:
        pc = [][R.ecx >>> 0]; continue; // 94f144: jmp dword ptr [ecx*4 + 0x94f248]
      case 0x94f14c:
        pc = [0x94f22f, 0x94f21c, 0x94f214, 0x94f20c, 0x94f204, 0x94f1fc, 0x94f1f4, 0x94f1ec][R.ecx >>> 0]; continue; // 94f14c: jmp dword ptr [ecx*4 + 0x94f1cc]
      case 0x94f1ec:
        R.eax = (R.m.u32(((R.esi + R.ecx * 4 + -0x1c) | 0) >>> 0)) | 0; // 94f1ec: mov eax, dword ptr [esi + ecx*4 - 0x1c]
        R.m.w32(((R.edi + R.ecx * 4 + -0x1c) | 0) >>> 0, (R.eax >>> 0)); // 94f1f0: mov dword ptr [edi + ecx*4 - 0x1c], eax
        pc = 0x94f1f4; continue;
      case 0x94f1f4:
        R.eax = (R.m.u32(((R.esi + R.ecx * 4 + -0x18) | 0) >>> 0)) | 0; // 94f1f4: mov eax, dword ptr [esi + ecx*4 - 0x18]
        R.m.w32(((R.edi + R.ecx * 4 + -0x18) | 0) >>> 0, (R.eax >>> 0)); // 94f1f8: mov dword ptr [edi + ecx*4 - 0x18], eax
        pc = 0x94f1fc; continue;
      case 0x94f1fc:
        R.eax = (R.m.u32(((R.esi + R.ecx * 4 + -0x14) | 0) >>> 0)) | 0; // 94f1fc: mov eax, dword ptr [esi + ecx*4 - 0x14]
        R.m.w32(((R.edi + R.ecx * 4 + -0x14) | 0) >>> 0, (R.eax >>> 0)); // 94f200: mov dword ptr [edi + ecx*4 - 0x14], eax
        pc = 0x94f204; continue;
      case 0x94f204:
        R.eax = (R.m.u32(((R.esi + R.ecx * 4 + -0x10) | 0) >>> 0)) | 0; // 94f204: mov eax, dword ptr [esi + ecx*4 - 0x10]
        R.m.w32(((R.edi + R.ecx * 4 + -0x10) | 0) >>> 0, (R.eax >>> 0)); // 94f208: mov dword ptr [edi + ecx*4 - 0x10], eax
        pc = 0x94f20c; continue;
      case 0x94f20c:
        R.eax = (R.m.u32(((R.esi + R.ecx * 4 + -0xc) | 0) >>> 0)) | 0; // 94f20c: mov eax, dword ptr [esi + ecx*4 - 0xc]
        R.m.w32(((R.edi + R.ecx * 4 + -0xc) | 0) >>> 0, (R.eax >>> 0)); // 94f210: mov dword ptr [edi + ecx*4 - 0xc], eax
        pc = 0x94f214; continue;
      case 0x94f214:
        R.eax = (R.m.u32(((R.esi + R.ecx * 4 + -0x8) | 0) >>> 0)) | 0; // 94f214: mov eax, dword ptr [esi + ecx*4 - 8]
        R.m.w32(((R.edi + R.ecx * 4 + -0x8) | 0) >>> 0, (R.eax >>> 0)); // 94f218: mov dword ptr [edi + ecx*4 - 8], eax
        pc = 0x94f21c; continue;
      case 0x94f21c:
        R.eax = (R.m.u32(((R.esi + R.ecx * 4 + -0x4) | 0) >>> 0)) | 0; // 94f21c: mov eax, dword ptr [esi + ecx*4 - 4]
        R.m.w32(((R.edi + R.ecx * 4 + -0x4) | 0) >>> 0, (R.eax >>> 0)); // 94f220: mov dword ptr [edi + ecx*4 - 4], eax
        R.eax = (((R.ecx * 4) | 0)) | 0; // 94f224: lea eax, [ecx*4]
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 94f22b: add esi, eax
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 94f22d: add edi, eax
        pc = 0x94f22f; continue;
      case 0x94f22f:
        pc = [0x94f248, 0x94f250, 0x94f25c, 0x94f270][R.edx >>> 0]; continue; // 94f22f: jmp dword ptr [edx*4 + 0x94f238]
      case 0x94f248:
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 94f248: mov eax, dword ptr [ebp + 8]
        R.esi = (R.pop()) | 0; // 94f24b: pop esi
        R.edi = (R.pop()) | 0; // 94f24c: pop edi
        R.esp = R.ebp; R.ebp = R.pop(); // 94f24d: leave 
        return R.ret(0); // 94f24e: ret 
      case 0x94f250:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 94f250: mov al, byte ptr [esi]
        R.m.w8(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 94f252: mov byte ptr [edi], al
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 94f254: mov eax, dword ptr [ebp + 8]
        R.esi = (R.pop()) | 0; // 94f257: pop esi
        R.edi = (R.pop()) | 0; // 94f258: pop edi
        R.esp = R.ebp; R.ebp = R.pop(); // 94f259: leave 
        return R.ret(0); // 94f25a: ret 
      case 0x94f25c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 94f25c: mov al, byte ptr [esi]
        R.m.w8(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 94f25e: mov byte ptr [edi], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 94f260: mov al, byte ptr [esi + 1]
        R.m.w8(((R.edi + 0x1) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 94f263: mov byte ptr [edi + 1], al
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 94f266: mov eax, dword ptr [ebp + 8]
        R.esi = (R.pop()) | 0; // 94f269: pop esi
        R.edi = (R.pop()) | 0; // 94f26a: pop edi
        R.esp = R.ebp; R.ebp = R.pop(); // 94f26b: leave 
        return R.ret(0); // 94f26c: ret 
      case 0x94f270:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 94f270: mov al, byte ptr [esi]
        R.m.w8(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 94f272: mov byte ptr [edi], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 94f274: mov al, byte ptr [esi + 1]
        R.m.w8(((R.edi + 0x1) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 94f277: mov byte ptr [edi + 1], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 94f27a: mov al, byte ptr [esi + 2]
        R.m.w8(((R.edi + 0x2) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 94f27d: mov byte ptr [edi + 2], al
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 94f280: mov eax, dword ptr [ebp + 8]
        R.esi = (R.pop()) | 0; // 94f283: pop esi
        R.edi = (R.pop()) | 0; // 94f284: pop edi
        R.esp = R.ebp; R.ebp = R.pop(); // 94f285: leave 
        return R.ret(0); // 94f286: ret 
      case 0x94f288:
        R.esi = (((R.ecx + R.esi + -0x4) | 0)) | 0; // 94f288: lea esi, [ecx + esi - 4]
        R.edi = (((R.ecx + R.edi + -0x4) | 0)) | 0; // 94f28c: lea edi, [ecx + edi - 4]
        R.logic((R.edi >>> 0) & 0x3, 32); // 94f290: test edi, 3
        if (!R.zf) { pc = 0x94f2bc; continue; } // 94f296: jne 0x94f2bc
        pc = 0x94f298; continue;
      case 0x94f298:
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 94f298: shr ecx, 2
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 94f29b: and edx, 3
        R.sub((R.ecx >>> 0), 0x8, 32); // 94f29e: cmp ecx, 8
        if (R.cf) { pc = 0x94f2b0; continue; } // 94f2a1: jb 0x94f2b0
        pc = 0x94f2a3; continue;
      case 0x94f2a3:
        R.df = true; // 94f2a3: std 
        R.str('rep movsd'); // 94f2a4: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.df = false; // 94f2a6: cld 
        pc = [0x94f3e0, 0x94f3e8, 0x94f3f8, 0x94f40c][R.edx >>> 0]; continue; // 94f2a7: jmp dword ptr [edx*4 + 0x94f3d0]
      case 0x94f2b0:
        R.ecx = (R.neg((R.ecx >>> 0), 32)) | 0; // 94f2b0: neg ecx
        pc = [0x94f3c7][R.ecx >>> 0]; continue; // 94f2b2: jmp dword ptr [ecx*4 + 0x94f380]
      case 0x94f2bc:
        R.eax = ((R.edi >>> 0)) | 0; // 94f2bc: mov eax, edi
        R.edx = (0x3) | 0; // 94f2be: mov edx, 3
        R.sub((R.ecx >>> 0), 0x4, 32); // 94f2c3: cmp ecx, 4
        if (R.cf) { pc = 0x94f2d4; continue; } // 94f2c6: jb 0x94f2d4
        pc = 0x94f2c8; continue;
      case 0x94f2c8:
        R.eax = (R.logic((R.eax >>> 0) & 0x3, 32)) | 0; // 94f2c8: and eax, 3
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 94f2cb: sub ecx, eax
        pc = [][R.eax >>> 0]; continue; // 94f2cd: jmp dword ptr [eax*4 + 0x94f2d8]
      case 0x94f2d4:
        pc = [0x94f3e0, 0x94f3e8, 0x94f3f8, 0x94f40c][R.ecx >>> 0]; continue; // 94f2d4: jmp dword ptr [ecx*4 + 0x94f3d0]
      case 0x94f3c7:
        pc = [0x94f3e0, 0x94f3e8, 0x94f3f8, 0x94f40c][R.edx >>> 0]; continue; // 94f3c7: jmp dword ptr [edx*4 + 0x94f3d0]
      case 0x94f3e0:
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 94f3e0: mov eax, dword ptr [ebp + 8]
        R.esi = (R.pop()) | 0; // 94f3e3: pop esi
        R.edi = (R.pop()) | 0; // 94f3e4: pop edi
        R.esp = R.ebp; R.ebp = R.pop(); // 94f3e5: leave 
        return R.ret(0); // 94f3e6: ret 
      case 0x94f3e8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 94f3e8: mov al, byte ptr [esi + 3]
        R.m.w8(((R.edi + 0x3) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 94f3eb: mov byte ptr [edi + 3], al
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 94f3ee: mov eax, dword ptr [ebp + 8]
        R.esi = (R.pop()) | 0; // 94f3f1: pop esi
        R.edi = (R.pop()) | 0; // 94f3f2: pop edi
        R.esp = R.ebp; R.ebp = R.pop(); // 94f3f3: leave 
        return R.ret(0); // 94f3f4: ret 
      case 0x94f3f8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 94f3f8: mov al, byte ptr [esi + 3]
        R.m.w8(((R.edi + 0x3) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 94f3fb: mov byte ptr [edi + 3], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 94f3fe: mov al, byte ptr [esi + 2]
        R.m.w8(((R.edi + 0x2) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 94f401: mov byte ptr [edi + 2], al
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 94f404: mov eax, dword ptr [ebp + 8]
        R.esi = (R.pop()) | 0; // 94f407: pop esi
        R.edi = (R.pop()) | 0; // 94f408: pop edi
        R.esp = R.ebp; R.ebp = R.pop(); // 94f409: leave 
        return R.ret(0); // 94f40a: ret 
      case 0x94f40c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 94f40c: mov al, byte ptr [esi + 3]
        R.m.w8(((R.edi + 0x3) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 94f40f: mov byte ptr [edi + 3], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 94f412: mov al, byte ptr [esi + 2]
        R.m.w8(((R.edi + 0x2) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 94f415: mov byte ptr [edi + 2], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 94f418: mov al, byte ptr [esi + 1]
        R.m.w8(((R.edi + 0x1) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 94f41b: mov byte ptr [edi + 1], al
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 94f41e: mov eax, dword ptr [ebp + 8]
        R.esi = (R.pop()) | 0; // 94f421: pop esi
        R.edi = (R.pop()) | 0; // 94f422: pop edi
        R.esp = R.ebp; R.ebp = R.pop(); // 94f423: leave 
        return R.ret(0); // 94f424: ret 
      default: throw new Error(`f_94f0f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
