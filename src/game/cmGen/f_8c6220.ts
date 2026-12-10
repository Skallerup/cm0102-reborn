// 0x8c6220 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 54c5b0=2tc, 54cdb0=2tc, 5e8290=9, 68d0d0=2tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8c6220(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8c6220;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8c6220:
        R.esp = (R.sub((R.esp >>> 0), 0x210, 32)) | 0; // 8c6220: sub esp, 0x210
        R.push((R.ebp >>> 0)); // 8c6226: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 8c6227: mov ebp, ecx
        R.push((R.esi >>> 0)); // 8c6229: push esi
        R.sub(R.m.u16(((R.ebp + 0x84f) | 0) >>> 0), 0x0, 16); // 8c622a: cmp word ptr [ebp + 0x84f], 0
        if (!R.zf) { pc = 0x8c6255; continue; } // 8c6232: jne 0x8c6255
        pc = 0x8c6234; continue;
      case 0x8c6234:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 8c6234: lea eax, [esp + 8]
        R.push(0xae2c90); // 8c6238: push 0xae2c90
        R.push((R.eax >>> 0)); // 8c623d: push eax
        R.ecx = (((R.ebp + 0x84d) | 0)) | 0; // 8c623e: lea ecx, [ebp + 0x84d]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 8c6244: call 0x417c10
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((0xae2c88) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c6249: mov cl, byte ptr [0xae2c88]
        R.m.w8(((R.ebp + 0x855) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8c624f: mov byte ptr [ebp + 0x855], cl
        pc = 0x8c6255; continue;
      case 0x8c6255:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x220) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c6255: mov al, byte ptr [esp + 0x220]
        R.sub(((R.eax >>> 0) & 0xff), 0x32, 8); // 8c625c: cmp al, 0x32
        if (R.cL) { pc = 0x8c62c5; continue; } // 8c625e: jl 0x8c62c5
        pc = 0x8c6260; continue;
      case 0x8c6260:
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 8c6260: lea edx, [esp + 0x18]
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 8c6264: lea eax, [esp + 0x118]
        R.push((R.edx >>> 0)); // 8c626b: push edx
        R.push((R.eax >>> 0)); // 8c626c: push eax
        R.push(0x0); // 8c626d: push 0
        R.push(0x0); // 8c626f: push 0
        R.push(0xa8d514); // 8c6271: push 0xa8d514
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8c6276: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c627b: add esp, 0x14
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8c627e: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 8c6282: lea edx, [esp + 0x118]
        R.push(0x18b9); // 8c6289: push 0x18b9
        R.push((R.ecx >>> 0)); // 8c628e: push ecx
        R.push((R.edx >>> 0)); // 8c628f: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8c6290: call 0x90d130
        R.push((R.eax >>> 0)); // 8c6295: push eax
        R.push(0x9870e8); // 8c6296: push 0x9870e8
        R.push(0xae24d0); // 8c629b: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8c62a0: call 0x944c9f
        R.push(0x0); // 8c62a5: push 0
        R.push(0xae24d0); // 8c62a7: push 0xae24d0
        R.push(0x9870e0); // 8c62ac: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8c62b1: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8c62b6: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 8c62b9: mov dword ptr [0xb67a34], 0
        R.eax = ((R.eax & 0xffffff00) | (((0xa) & 0xff) << 0)) | 0; // 8c62c3: mov al, 0xa
        pc = 0x8c62c5; continue;
      case 0x8c62c5:
        R.eax = ((R.eax & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 8c62c5: movsx ax, al
        R.push((R.edi >>> 0)); // 8c62c9: push edi
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8c62ca: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 8c62ce: push eax
        R.push((R.ecx >>> 0)); // 8c62cf: push ecx
        R.ecx = (0xae2c90) | 0; // 8c62d0: mov ecx, 0xae2c90
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 8c62d5: call 0x54c5b0
        R.esi = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 8c62da: mov esi, dword ptr [esp + 0x220]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 8c62e1: lea edx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 8c62e5: push eax
        R.push((R.edx >>> 0)); // 8c62e6: push edx
        R.edi = (((R.esi + 0x12) | 0)) | 0; // 8c62e7: lea edi, [esi + 0x12]
        R.ecx = ((R.edi >>> 0)) | 0; // 8c62ea: mov ecx, edi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 8c62ec: call 0x417c10
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0xae2c88) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c62f1: mov al, byte ptr [0xae2c88]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x228) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c62f6: mov dl, byte ptr [esp + 0x228]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8c62fd: add al, dl
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 8c62ff: cmp al, 2
        R.m.w8(((R.esi + 0x1a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8c6301: mov byte ptr [esi + 0x1a], al
        if (R.cLE) { pc = 0x8c632d; continue; } // 8c6304: jle 0x8c632d
        pc = 0x8c6306; continue;
      case 0x8c6306:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 8c6306: sub al, 3
        R.push(0x1); // 8c6308: push 1
        R.m.w8(((R.esi + 0x1a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8c630a: mov byte ptr [esi + 0x1a], al
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 8c630d: lea eax, [esp + 0x18]
        R.push((R.eax >>> 0)); // 8c6311: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 8c6312: mov ecx, edi
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 8c6314: call 0x54c5b0
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8c6319: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 8c631d: push eax
        R.push((R.ecx >>> 0)); // 8c631e: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 8c631f: mov ecx, edi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 8c6321: call 0x417c10
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c6326: mov al, byte ptr [esi + 0x1a]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 8c6329: cmp al, 2
        if (!R.cLE) { pc = 0x8c6306; continue; } // 8c632b: jg 0x8c6306
        pc = 0x8c632d; continue;
      case 0x8c632d:
        R.edx = (R.m.u32(((R.ebp + 0x851) | 0) >>> 0)) | 0; // 8c632d: mov edx, dword ptr [ebp + 0x851]
        R.eax = (R.m.u32(((R.ebp + 0x84d) | 0) >>> 0)) | 0; // 8c6333: mov eax, dword ptr [ebp + 0x84d]
        R.push((R.edx >>> 0)); // 8c6339: push edx
        R.push((R.eax >>> 0)); // 8c633a: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 8c633b: mov ecx, edi
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 8c633d: call 0x54cdb0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x84c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c6342: mov dl, byte ptr [ebp + 0x84c]
        R.ecx = ((R.eax >>> 0)) | 0; // 8c6348: mov ecx, eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8c634a: add cl, dl
        R.edi = (R.pop()) | 0; // 8c634c: pop edi
        R.sub(((R.ecx >>> 0) & 0xff), 0x32, 8); // 8c634d: cmp cl, 0x32
        if (R.cL) { pc = 0x8c6367; continue; } // 8c6350: jl 0x8c6367
        pc = 0x8c6352; continue;
      case 0x8c6352:
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8c6352: movsx edx, cl
        R.eax = (0x51eb851f) | 0; // 8c6355: mov eax, 0x51eb851f
        { const p = BigInt(R.eax >>> 0) * BigInt((R.edx >>> 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = (p >> 32n) !== 0n; } // 8c635a: mul edx
        R.eax = ((R.edx >>> 0)) | 0; // 8c635c: mov eax, edx
        R.edx = ((R.edx & 0xffffff00) | (((0xce) & 0xff) << 0)) | 0; // 8c635e: mov dl, 0xce
        R.eax = (R.shr((R.eax >>> 0), 0x4, 32)) | 0; // 8c6360: shr eax, 4
        { const p = ((R.eax << 24) >> 24) * ((((R.edx >>> 0) & 0xff)) << 24 >> 24); R.eax = ((R.eax & 0xffff0000) | (p & 0xffff)) | 0; R.cf = R.of = ((p << 24) >> 24) !== p; } // 8c6363: imul dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8c6365: add cl, al
        pc = 0x8c6367; continue;
      case 0x8c6367:
        R.eax = (((R.esi + 0x20) | 0)) | 0; // 8c6367: lea eax, [esi + 0x20]
        R.push(0x4); // 8c636a: push 4
        R.push((R.eax >>> 0)); // 8c636c: push eax
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8c636d: movsx eax, cl
        R.ecx = (((R.m.u8(((R.esi + 0x1a) | 0) >>> 0)) << 24 >> 24)) | 0; // 8c6370: movsx ecx, byte ptr [esi + 0x1a]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 8c6374: lea eax, [eax + eax*2]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8c6377: add eax, ecx
        R.edx = (((R.eax * 8) | 0)) | 0; // 8c6379: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c6380: sub edx, eax
        R.ecx = (((R.ebp + R.edx * 2 + 0x18) | 0)) | 0; // 8c6382: lea ecx, [ebp + edx*2 + 0x18]
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 8c6386: call 0x68d0d0
        R.esi = (R.pop()) | 0; // 8c638b: pop esi
        R.ebp = (R.pop()) | 0; // 8c638c: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 8c638d: add esp, 0x210
        return R.ret(3); // 8c6393: ret 0xc
      default: throw new Error(`f_8c6220: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
