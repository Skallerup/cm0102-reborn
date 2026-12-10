// 0x8c7330 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8c7330(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8c7330;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8c7330:
        R.push((R.ecx >>> 0)); // 8c7330: push ecx
        R.push((R.ebp >>> 0)); // 8c7331: push ebp
        R.push((R.esi >>> 0)); // 8c7332: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 8c7333: mov esi, ecx
        R.push((R.edi >>> 0)); // 8c7335: push edi
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 8c7336: xor edx, edx
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 8c7338: xor edi, edi
        R.eax = (R.m.u32(((R.esi + 0x93e) | 0) >>> 0)) | 0; // 8c733a: mov eax, dword ptr [esi + 0x93e]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 8c7340: mov dword ptr [esp + 0xc], edx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 8c7344: cmp eax, edx
        if (R.cLE) { pc = 0x8c7466; continue; } // 8c7346: jle 0x8c7466
        pc = 0x8c734c; continue;
      case 0x8c734c:
        R.push((R.ebx >>> 0)); // 8c734c: push ebx
        pc = 0x8c734d; continue;
      case 0x8c734d:
        R.eax = (R.m.u32(((R.esi + 0x93a) | 0) >>> 0)) | 0; // 8c734d: mov eax, dword ptr [esi + 0x93a]
        R.ebx = (R.m.u32(((R.esi + 0x86e) | 0) >>> 0)) | 0; // 8c7353: mov ebx, dword ptr [esi + 0x86e]
        R.eax = (R.m.u32(((R.edx + R.eax) | 0) >>> 0)) | 0; // 8c7359: mov eax, dword ptr [edx + eax]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c735c: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c735f: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c7362: mov ecx, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c7368: lea eax, [eax + eax*4]
        R.ecx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8c736b: lea ecx, [ecx + eax*2]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8c736e: mov eax, dword ptr [ecx]
        R.eax = (((R.ebx + R.eax * 8) | 0)) | 0; // 8c7370: lea eax, [ebx + eax*8]
        R.logic(R.m.u8(((R.eax) | 0) >>> 0) & 0x20, 8); // 8c7373: test byte ptr [eax], 0x20
        if (!R.zf) { pc = 0x8c737b; continue; } // 8c7376: jne 0x8c737b
        pc = 0x8c7378; continue;
      case 0x8c7378:
        R.m.w8(((R.eax) | 0) >>> 0, 0x0); // 8c7378: mov byte ptr [eax], 0
        pc = 0x8c737b; continue;
      case 0x8c737b:
        R.eax = (R.m.u32(((R.esi + 0x93a) | 0) >>> 0)) | 0; // 8c737b: mov eax, dword ptr [esi + 0x93a]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 8c7381: xor ebx, ebx
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8c7383: add eax, edx
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 8c7385: xor ebp, ebp
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8c7387: mov bp, word ptr [0xae2c92]
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.eax + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8c738e: mov bx, word ptr [eax + 8]
        R.ebp = (R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32)) | 0; // 8c7392: sub ebp, ebx
        R.sub((R.ebp >>> 0), 0x4, 32); // 8c7394: cmp ebp, 4
        if (R.cLE) { pc = 0x8c73d0; continue; } // 8c7397: jle 0x8c73d0
        pc = 0x8c7399; continue;
      case 0x8c7399:
        R.eax = (R.m.u32(((R.eax + 0xa) | 0) >>> 0)) | 0; // 8c7399: mov eax, dword ptr [eax + 0xa]
        R.edi = (((R.eax + R.eax * 8) | 0)) | 0; // 8c739c: lea edi, [eax + eax*8]
        R.edi = (R.shl((R.edi >>> 0), 0x4, 32)) | 0; // 8c739f: shl edi, 4
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 8c73a2: add edi, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 8c73a4: mov eax, dword ptr [0xae23a8]
        R.eax = (((R.eax + R.edi * 2) | 0)) | 0; // 8c73a9: lea eax, [eax + edi*2]
        R.m.w32(((R.ecx + 0x1e) | 0) >>> 0, (R.eax >>> 0)); // 8c73ac: mov dword ptr [ecx + 0x1e], eax
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8c73af: mov ecx, dword ptr [ecx]
        R.eax = (R.m.u32(((R.esi + 0x86e) | 0) >>> 0)) | 0; // 8c73b1: mov eax, dword ptr [esi + 0x86e]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 8c73b7: lea eax, [eax + ecx*8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c73ba: mov cl, byte ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xdf, 8)) & 0xff) << 0)) | 0; // 8c73bc: and cl, 0xdf
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8c73bf: mov byte ptr [eax], cl
        R.ecx = (R.m.u32(((R.esi + 0x93a) | 0) >>> 0)) | 0; // 8c73c1: mov ecx, dword ptr [esi + 0x93a]
        R.m.w32(((R.edx + R.ecx) | 0) >>> 0, 0xffffffff); // 8c73c7: mov dword ptr [edx + ecx], 0xffffffff
        pc = 0x8c73f6; continue; // 8c73ce: jmp 0x8c73f6
      case 0x8c73d0:
        R.eax = (R.m.u32(((R.ecx + 0x61) | 0) >>> 0)) | 0; // 8c73d0: mov eax, dword ptr [ecx + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c73d3: test eax, eax
        if (!R.zf) { pc = 0x8c73fb; continue; } // 8c73d5: jne 0x8c73fb
        pc = 0x8c73d7; continue;
      case 0x8c73d7:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8c73d7: mov eax, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.esi + 0x86e) | 0) >>> 0)) | 0; // 8c73d9: mov ecx, dword ptr [esi + 0x86e]
        R.eax = (((R.ecx + R.eax * 8) | 0)) | 0; // 8c73df: lea eax, [ecx + eax*8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c73e2: mov cl, byte ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xdf, 8)) & 0xff) << 0)) | 0; // 8c73e4: and cl, 0xdf
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8c73e7: mov byte ptr [eax], cl
        R.eax = (R.m.u32(((R.esi + 0x93a) | 0) >>> 0)) | 0; // 8c73e9: mov eax, dword ptr [esi + 0x93a]
        R.m.w32(((R.edx + R.eax) | 0) >>> 0, 0xffffffff); // 8c73ef: mov dword ptr [edx + eax], 0xffffffff
        pc = 0x8c73f6; continue;
      case 0x8c73f6:
        R.edi = (0x1) | 0; // 8c73f6: mov edi, 1
        pc = 0x8c73fb; continue;
      case 0x8c73fb:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8c73fb: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.esi + 0x93e) | 0) >>> 0)) | 0; // 8c73ff: mov ecx, dword ptr [esi + 0x93e]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 8c7405: inc eax
        R.edx = (R.add((R.edx >>> 0), 0xe, 32)) | 0; // 8c7406: add edx, 0xe
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 8c7409: cmp eax, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8c740b: mov dword ptr [esp + 0x10], eax
        if (R.cL) { pc = 0x8c734d; continue; } // 8c740f: jl 0x8c734d
        pc = 0x8c7415; continue;
      case 0x8c7415:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8c7415: test edi, edi
        R.ebx = (R.pop()) | 0; // 8c7417: pop ebx
        if (R.zf) { pc = 0x8c7466; continue; } // 8c7418: je 0x8c7466
        pc = 0x8c741a; continue;
      case 0x8c741a:
        R.edx = (R.m.u32(((R.esi + 0x93a) | 0) >>> 0)) | 0; // 8c741a: mov edx, dword ptr [esi + 0x93a]
        R.push(0x8e55c0); // 8c7420: push 0x8e55c0
        R.push(0xe); // 8c7425: push 0xe
        R.push((R.ecx >>> 0)); // 8c7427: push ecx
        R.push((R.edx >>> 0)); // 8c7428: push edx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 8c7429: call 0x945333
        R.eax = (R.m.u32(((R.esi + 0x93e) | 0) >>> 0)) | 0; // 8c742e: mov eax, dword ptr [esi + 0x93e]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 8c7434: add esp, 0x10
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 8c7437: dec eax
        if (R.sf) { pc = 0x8c7466; continue; } // 8c7438: js 0x8c7466
        pc = 0x8c743a; continue;
      case 0x8c743a:
        R.edx = (R.m.u32(((R.esi + 0x93a) | 0) >>> 0)) | 0; // 8c743a: mov edx, dword ptr [esi + 0x93a]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 8c7440: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c7447: sub ecx, eax
        R.ecx = (((R.edx + R.ecx * 2) | 0)) | 0; // 8c7449: lea ecx, [edx + ecx*2]
        pc = 0x8c744c; continue;
      case 0x8c744c:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), 0xffffffff, 32); // 8c744c: cmp dword ptr [ecx], -1
        if (!R.zf) { pc = 0x8c7466; continue; } // 8c744f: jne 0x8c7466
        pc = 0x8c7451; continue;
      case 0x8c7451:
        R.ebp = (R.m.u32(((R.esi + 0x93e) | 0) >>> 0)) | 0; // 8c7451: mov ebp, dword ptr [esi + 0x93e]
        R.ecx = (R.sub((R.ecx >>> 0), 0xe, 32)) | 0; // 8c7457: sub ecx, 0xe
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 8c745a: dec ebp
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 8c745b: dec eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c745c: test eax, eax
        R.m.w32(((R.esi + 0x93e) | 0) >>> 0, (R.ebp >>> 0)); // 8c745e: mov dword ptr [esi + 0x93e], ebp
        if (!R.cL) { pc = 0x8c744c; continue; } // 8c7464: jge 0x8c744c
        pc = 0x8c7466; continue;
      case 0x8c7466:
        R.edi = (R.pop()) | 0; // 8c7466: pop edi
        R.esi = (R.pop()) | 0; // 8c7467: pop esi
        R.ebp = (R.pop()) | 0; // 8c7468: pop ebp
        R.ecx = (R.pop()) | 0; // 8c7469: pop ecx
        return R.ret(0); // 8c746a: ret 
      default: throw new Error(`f_8c7330: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
