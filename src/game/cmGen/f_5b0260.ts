// 0x5b0260 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 54cdb0=2tc, 5b06e0=2c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5b0260(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5b0260;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5b0260:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 5b0260: mov eax, dword ptr [0xae2364]
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 5b0265: sub esp, 8
        R.push((R.ebx >>> 0)); // 5b0268: push ebx
        R.ebx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 5b0269: mov ebx, dword ptr [0xae23bc]
        R.push((R.ebp >>> 0)); // 5b026f: push ebp
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 5b0270: xor ebp, ebp
        R.push((R.esi >>> 0)); // 5b0272: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 5b0273: mov esi, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5b0275: test eax, eax
        if (R.cLE) { pc = 0x5b02e6; continue; } // 5b0277: jle 0x5b02e6
        pc = 0x5b0279; continue;
      case 0x5b0279:
        R.push((R.edi >>> 0)); // 5b0279: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5b027a: xor edi, edi
        pc = 0x5b027c; continue;
      case 0x5b027c:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5b027c: mov eax, dword ptr [esi]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 5b027e: add eax, edi
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0x0, 8); // 5b0280: cmp byte ptr [eax], 0
        if (R.zf) { pc = 0x5b02bf; continue; } // 5b0283: je 0x5b02bf
        pc = 0x5b0285; continue;
      case 0x5b0285:
        R.ecx = (R.m.u32(((R.eax + 0x5) | 0) >>> 0)) | 0; // 5b0285: mov ecx, dword ptr [eax + 5]
        R.edx = (R.m.u32(((R.eax + 0x1) | 0) >>> 0)) | 0; // 5b0288: mov edx, dword ptr [eax + 1]
        R.push((R.ecx >>> 0)); // 5b028b: push ecx
        R.push((R.edx >>> 0)); // 5b028c: push edx
        R.ecx = (0xae2c90) | 0; // 5b028d: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 5b0292: call 0x54cdb0
        R.sub((R.eax >>> 0), 0x21c, 32); // 5b0297: cmp eax, 0x21c
        if (R.cLE) { pc = 0x5b02bf; continue; } // 5b029c: jle 0x5b02bf
        pc = 0x5b029e; continue;
      case 0x5b029e:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5b029e: mov ecx, dword ptr [esi]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 5b02a0: lea eax, [esp + 0x10]
        R.push(0xae2c90); // 5b02a4: push 0xae2c90
        R.push((R.eax >>> 0)); // 5b02a9: push eax
        R.ecx = (((R.edi + R.ecx + 0x1) | 0)) | 0; // 5b02aa: lea ecx, [edi + ecx + 1]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5b02ae: call 0x417c10
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5b02b3: mov edx, dword ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b02b5: mov cl, byte ptr [edi + edx]
        R.eax = (((R.edi + R.edx) | 0)) | 0; // 5b02b8: lea eax, [edi + edx]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 5b02bb: dec cl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5b02bd: mov byte ptr [eax], cl
        pc = 0x5b02bf; continue;
      case 0x5b02bf:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5b02bf: mov eax, dword ptr [esi + 4]
        R.push((R.ebx >>> 0)); // 5b02c2: push ebx
        R.push((R.eax >>> 0)); // 5b02c3: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 5b02c4: mov ecx, esi
        R.call(0x5b06e0, { n: 2, thisEcx: false, calleeClean: true }); // 5b02c6: call 0x5b06e0
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5b02cb: mov ecx, dword ptr [esi]
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 5b02cd: add ecx, edi
        R.sub(R.m.u8(((R.ecx) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 5b02cf: cmp byte ptr [ecx], al
        if (!R.cL) { pc = 0x5b02d5; continue; } // 5b02d1: jge 0x5b02d5
        pc = 0x5b02d3; continue;
      case 0x5b02d3:
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5b02d3: mov byte ptr [ecx], al
        pc = 0x5b02d5; continue;
      case 0x5b02d5:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 5b02d5: mov eax, dword ptr [0xae2364]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 5b02da: inc ebp
        R.edi = (R.add((R.edi >>> 0), 0x9, 32)) | 0; // 5b02db: add edi, 9
        R.ebx = (R.add((R.ebx >>> 0), 0x6e, 32)) | 0; // 5b02de: add ebx, 0x6e
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 5b02e1: cmp ebp, eax
        if (R.cL) { pc = 0x5b027c; continue; } // 5b02e3: jl 0x5b027c
        pc = 0x5b02e5; continue;
      case 0x5b02e5:
        R.edi = (R.pop()) | 0; // 5b02e5: pop edi
        pc = 0x5b02e6; continue;
      case 0x5b02e6:
        R.esi = (R.pop()) | 0; // 5b02e6: pop esi
        R.ebp = (R.pop()) | 0; // 5b02e7: pop ebp
        R.ebx = (R.pop()) | 0; // 5b02e8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5b02e9: add esp, 8
        return R.ret(0); // 5b02ec: ret 
      default: throw new Error(`f_5b0260: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
