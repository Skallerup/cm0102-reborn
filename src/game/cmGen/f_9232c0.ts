// 0x9232c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9232c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9232c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x9232c0:
        R.ecx = (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 9232c0: movsx ecx, byte ptr [esp + 4]
        R.push((R.esi >>> 0)); // 9232c5: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 9232c6: mov esi, dword ptr [esp + 0xc]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 9232ca: test esi, esi
        R.edx = ((R.edx & 0xffffff00) | (((0x9c) & 0xff) << 0)) | 0; // 9232cc: mov dl, 0x9c
        if (R.zf) { pc = 0x9232d8; continue; } // 9232ce: je 0x9232d8
        pc = 0x9232d0; continue;
      case 0x9232d0:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 9232d0: xor eax, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9232d2: mov ax, word ptr [esi + 0x2a]
        pc = 0x9232df; continue; // 9232d6: jmp 0x9232df
      case 0x9232d8:
        R.eax = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 9232d8: movsx eax, word ptr [0xae2c90]
        pc = 0x9232df; continue;
      case 0x9232df:
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 9232df: imul eax, ecx
        R.sub((R.ecx >>> 0), 0x6, 32); // 9232e2: cmp ecx, 6
        if (!R.cBE) { pc = 0x92334c; continue; } // 9232e5: ja 0x92334c
        pc = 0x9232e7; continue;
      case 0x9232e7:
        pc = [0x9232fb, 0x9232ee, 0x923307, 0x923313, 0x923327, 0x923334, 0x923341][R.ecx >>> 0]; continue; // 9232e7: jmp dword ptr [ecx*4 + 0x923380]
      case 0x9232ee:
        R.edx = R.eax < 0 ? -1 : 0; // 9232ee: cdq 
        R.ecx = (0x6) | 0; // 9232ef: mov ecx, 6
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 9232f4: idiv ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 9232f6: sub dl, 5
        pc = 0x92334c; continue; // 9232f9: jmp 0x92334c
      case 0x9232fb:
        R.edx = R.eax < 0 ? -1 : 0; // 9232fb: cdq 
        R.ecx = (0x6) | 0; // 9232fc: mov ecx, 6
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 923301: idiv ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 923303: inc dl
        pc = 0x92334c; continue; // 923305: jmp 0x92334c
      case 0x923307:
        R.edx = R.eax < 0 ? -1 : 0; // 923307: cdq 
        R.ecx = (0x7) | 0; // 923308: mov ecx, 7
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 92330d: idiv ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 92330f: add dl, cl
        pc = 0x92334c; continue; // 923311: jmp 0x92334c
      case 0x923313:
        R.edx = ((R.eax >>> 0)) | 0; // 923313: mov edx, eax
        R.edx = (R.logic((R.edx >>> 0) & 0x80000007, 32)) | 0; // 923315: and edx, 0x80000007
        if (!R.sf) { pc = 0x923322; continue; } // 92331b: jns 0x923322
        pc = 0x92331d; continue;
      case 0x92331d:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 92331d: dec edx
        R.edx = (R.logic((R.edx >>> 0) | 0xfffffff8, 32)) | 0; // 92331e: or edx, 0xfffffff8
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 923321: inc edx
        pc = 0x923322; continue;
      case 0x923322:
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0xe, 8)) & 0xff) << 0)) | 0; // 923322: add dl, 0xe
        pc = 0x92334c; continue; // 923325: jmp 0x92334c
      case 0x923327:
        R.edx = R.eax < 0 ? -1 : 0; // 923327: cdq 
        R.ecx = (0x7) | 0; // 923328: mov ecx, 7
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 92332d: idiv ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0x16, 8)) & 0xff) << 0)) | 0; // 92332f: add dl, 0x16
        pc = 0x92334c; continue; // 923332: jmp 0x92334c
      case 0x923334:
        R.edx = R.eax < 0 ? -1 : 0; // 923334: cdq 
        R.ecx = (0x6) | 0; // 923335: mov ecx, 6
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 92333a: idiv ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0x1d, 8)) & 0xff) << 0)) | 0; // 92333c: add dl, 0x1d
        pc = 0x92334c; continue; // 92333f: jmp 0x92334c
      case 0x923341:
        R.edx = R.eax < 0 ? -1 : 0; // 923341: cdq 
        R.ecx = (0x6) | 0; // 923342: mov ecx, 6
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 923347: idiv ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0x23, 8)) & 0xff) << 0)) | 0; // 923349: add dl, 0x23
        pc = 0x92334c; continue;
      case 0x92334c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 92334c: mov al, byte ptr [esi + 0x3f]
        R.esi = (R.pop()) | 0; // 92334f: pop esi
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 923350: cmp al, 2
        if (!R.zf) { pc = 0x92337a; continue; } // 923352: jne 0x92337a
        pc = 0x923354; continue;
      case 0x923354:
        R.sub(((R.edx >>> 0) & 0xff), 0xa, 8); // 923354: cmp dl, 0xa
        if (!R.cL) { pc = 0x923361; continue; } // 923357: jge 0x923361
        pc = 0x923359; continue;
      case 0x923359:
        R.eax = ((R.eax & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 923359: mov al, dl
        R.eax = (R.sub((R.eax >>> 0), 0x2, 32)) | 0; // 92335b: sub eax, 2
        return R.ret(2); // 92335e: ret 8
      case 0x923361:
        R.edx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 923361: movsx edx, dl
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 923364: mov dword ptr [esp + 4], edx
        R.fpush(R.m.s32(((R.esp + 0x4) | 0) >>> 0)); // 923368: fild dword ptr [esp + 4]
        R.st[0] = R.st[0] * 0.8; // 92336c: fmul qword ptr [0x9689b0]
        R.ftol(); // 923372: call 0x945640
        return R.ret(2); // 923377: ret 8
      case 0x92337a:
        R.eax = ((R.eax & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 92337a: mov al, dl
        return R.ret(2); // 92337c: ret 8
      default: throw new Error(`f_9232c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
