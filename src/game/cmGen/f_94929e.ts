// 0x94929e – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_94929e(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x94929e;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x94929e:
        R.push((R.ebp >>> 0)); // 94929e: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 94929f: mov ebp, esp
        R.push((R.ecx >>> 0)); // 9492a1: push ecx
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 9492a2: mov ecx, dword ptr [ebp + 8]
        R.push((R.ebx >>> 0)); // 9492a5: push ebx
        R.push((R.esi >>> 0)); // 9492a6: push esi
        R.push((R.edi >>> 0)); // 9492a7: push edi
        R.esi = (R.m.u32(((R.ecx + 0x10) | 0) >>> 0)) | 0; // 9492a8: mov esi, dword ptr [ecx + 0x10]
        R.eax = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 9492ab: mov eax, dword ptr [ecx + 8]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 9492ae: xor ebx, ebx
        pc = 0x9492b0; continue;
      case 0x9492b0:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9492b0: test eax, eax
        if (R.cL) { pc = 0x9492b9; continue; } // 9492b2: jl 0x9492b9
        pc = 0x9492b4; continue;
      case 0x9492b4:
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 9492b4: shl eax, 1
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 9492b6: inc ebx
        pc = 0x9492b0; continue; // 9492b7: jmp 0x9492b0
      case 0x9492b9:
        R.eax = ((R.ebx >>> 0)) | 0; // 9492b9: mov eax, ebx
        R.push(0x3f); // 9492bb: push 0x3f
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt(516); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 9492bd: imul eax, eax, 0x204
        R.edx = (R.pop()) | 0; // 9492c3: pop edx
        R.eax = (((R.eax + R.esi + 0x144) | 0)) | 0; // 9492c4: lea eax, [eax + esi + 0x144]
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, (R.eax >>> 0)); // 9492cb: mov dword ptr [ebp - 4], eax
        pc = 0x9492ce; continue;
      case 0x9492ce:
        R.m.w32(((R.eax + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 9492ce: mov dword ptr [eax + 8], eax
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 9492d1: mov dword ptr [eax + 4], eax
        R.eax = (R.add((R.eax >>> 0), 0x8, 32)) | 0; // 9492d4: add eax, 8
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 9492d7: dec edx
        if (!R.zf) { pc = 0x9492ce; continue; } // 9492d8: jne 0x9492ce
        pc = 0x9492da; continue;
      case 0x9492da:
        R.edi = ((R.ebx >>> 0)) | 0; // 9492da: mov edi, ebx
        R.push(0x4); // 9492dc: push 4
        R.edi = (R.shl((R.edi >>> 0), 0xf, 32)) | 0; // 9492de: shl edi, 0xf
        R.edi = (R.add((R.edi >>> 0), R.m.u32(((R.ecx + 0xc) | 0) >>> 0), 32)) | 0; // 9492e1: add edi, dword ptr [ecx + 0xc]
        R.push(0x1000); // 9492e4: push 0x1000
        R.push(0x8000); // 9492e9: push 0x8000
        R.push((R.edi >>> 0)); // 9492ee: push edi
        R.api('kernel32.dll!VirtualAlloc'); // 9492ef: call dword ptr [0x967108]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9492f5: test eax, eax
        if (!R.zf) { pc = 0x949301; continue; } // 9492f7: jne 0x949301
        pc = 0x9492f9; continue;
      case 0x9492f9:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 9492f9: or eax, 0xffffffff
        pc = 0x949394; continue; // 9492fc: jmp 0x949394
      case 0x949301:
        R.edx = (((R.edi + 0x7000) | 0)) | 0; // 949301: lea edx, [edi + 0x7000]
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 949307: cmp edi, edx
        if (!R.cBE) { pc = 0x949347; continue; } // 949309: ja 0x949347
        pc = 0x94930b; continue;
      case 0x94930b:
        R.eax = (((R.edi + 0x10) | 0)) | 0; // 94930b: lea eax, [edi + 0x10]
        pc = 0x94930e; continue;
      case 0x94930e:
        R.m.w32(((R.eax + -0x8) | 0) >>> 0, R.logic(R.m.u32(((R.eax + -0x8) | 0) >>> 0) | 0xffffffff, 32)); // 94930e: or dword ptr [eax - 8], 0xffffffff
        R.m.w32(((R.eax + 0xfec) | 0) >>> 0, R.logic(R.m.u32(((R.eax + 0xfec) | 0) >>> 0) | 0xffffffff, 32)); // 949312: or dword ptr [eax + 0xfec], 0xffffffff
        R.ecx = (((R.eax + 0xffc) | 0)) | 0; // 949319: lea ecx, [eax + 0xffc]
        R.m.w32(((R.eax + -0x4) | 0) >>> 0, 0xff0); // 94931f: mov dword ptr [eax - 4], 0xff0
        R.m.w32(((R.eax) | 0) >>> 0, (R.ecx >>> 0)); // 949326: mov dword ptr [eax], ecx
        R.ecx = (((R.eax + -0x1004) | 0)) | 0; // 949328: lea ecx, [eax - 0x1004]
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 94932e: mov dword ptr [eax + 4], ecx
        R.m.w32(((R.eax + 0xfe8) | 0) >>> 0, 0xff0); // 949331: mov dword ptr [eax + 0xfe8], 0xff0
        R.eax = (R.add((R.eax >>> 0), 0x1000, 32)) | 0; // 94933b: add eax, 0x1000
        R.ecx = (((R.eax + -0x10) | 0)) | 0; // 949340: lea ecx, [eax - 0x10]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 949343: cmp ecx, edx
        if (R.cBE) { pc = 0x94930e; continue; } // 949345: jbe 0x94930e
        pc = 0x949347; continue;
      case 0x949347:
        R.eax = (R.m.u32(((R.ebp + -0x4) | 0) >>> 0)) | 0; // 949347: mov eax, dword ptr [ebp - 4]
        R.ecx = (((R.edi + 0xc) | 0)) | 0; // 94934a: lea ecx, [edi + 0xc]
        R.eax = (R.add((R.eax >>> 0), 0x1f8, 32)) | 0; // 94934d: add eax, 0x1f8
        R.push(0x1); // 949352: push 1
        R.edi = (R.pop()) | 0; // 949354: pop edi
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 949355: mov dword ptr [eax + 4], ecx
        R.m.w32(((R.ecx + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 949358: mov dword ptr [ecx + 8], eax
        R.ecx = (((R.edx + 0xc) | 0)) | 0; // 94935b: lea ecx, [edx + 0xc]
        R.m.w32(((R.eax + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 94935e: mov dword ptr [eax + 8], ecx
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 949361: mov dword ptr [ecx + 4], eax
        R.m.w32(((R.esi + R.ebx * 4 + 0x44) | 0) >>> 0, R.logic(R.m.u32(((R.esi + R.ebx * 4 + 0x44) | 0) >>> 0) & 0x0, 32)); // 949364: and dword ptr [esi + ebx*4 + 0x44], 0
        R.m.w32(((R.esi + R.ebx * 4 + 0xc4) | 0) >>> 0, (R.edi >>> 0)); // 949369: mov dword ptr [esi + ebx*4 + 0xc4], edi
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 949370: mov al, byte ptr [esi + 0x43]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 949373: mov cl, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 949375: inc cl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 949377: test al, al
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 949379: mov eax, dword ptr [ebp + 8]
        R.m.w8(((R.esi + 0x43) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 94937c: mov byte ptr [esi + 0x43], cl
        if (!R.zf) { pc = 0x949384; continue; } // 94937f: jne 0x949384
        pc = 0x949381; continue;
      case 0x949381:
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, R.logic(R.m.u32(((R.eax + 0x4) | 0) >>> 0) | (R.edi >>> 0), 32)); // 949381: or dword ptr [eax + 4], edi
        pc = 0x949384; continue;
      case 0x949384:
        R.edx = (0x80000000) | 0; // 949384: mov edx, 0x80000000
        R.ecx = ((R.ebx >>> 0)) | 0; // 949389: mov ecx, ebx
        R.edx = (R.shr((R.edx >>> 0), ((R.ecx >>> 0) & 0xff), 32)) | 0; // 94938b: shr edx, cl
        R.edx = (~(R.edx >>> 0)) | 0; // 94938d: not edx
        R.m.w32(((R.eax + 0x8) | 0) >>> 0, R.logic(R.m.u32(((R.eax + 0x8) | 0) >>> 0) & (R.edx >>> 0), 32)); // 94938f: and dword ptr [eax + 8], edx
        R.eax = ((R.ebx >>> 0)) | 0; // 949392: mov eax, ebx
        pc = 0x949394; continue;
      case 0x949394:
        R.edi = (R.pop()) | 0; // 949394: pop edi
        R.esi = (R.pop()) | 0; // 949395: pop esi
        R.ebx = (R.pop()) | 0; // 949396: pop ebx
        R.esp = R.ebp; R.ebp = R.pop(); // 949397: leave 
        return R.ret(0); // 949398: ret 
      default: throw new Error(`f_94929e: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
