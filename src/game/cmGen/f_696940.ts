// 0x696940 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5f0=2tc, 4d0c60=5c, 53c590=3, 569e30=2tc, 600a50=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_696940(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x696940;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x696940:
        R.push((R.ebx >>> 0)); // 696940: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 696941: mov ebx, dword ptr [esp + 8]
        R.push((R.ebp >>> 0)); // 696945: push ebp
        R.push((R.esi >>> 0)); // 696946: push esi
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 696947: mov esi, dword ptr [esp + 0x14]
        R.push((R.edi >>> 0)); // 69694b: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 69694c: mov edi, ecx
        R.push((R.esi >>> 0)); // 69694e: push esi
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 69694f: mov ecx, dword ptr [0xae1050]
        R.push((R.ebx >>> 0)); // 696955: push ebx
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 696956: call 0x4cf5f0
        R.ebp = ((R.eax >>> 0)) | 0; // 69695b: mov ebp, eax
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 69695d: test ebp, ebp
        if (R.zf) { pc = 0x696afa; continue; } // 69695f: je 0x696afa
        pc = 0x696965; continue;
      case 0x696965:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 696965: mov al, byte ptr [ebp + 0x35]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 696968: and al, 0x3f
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 69696a: cmp al, 1
        if (R.zf) { pc = 0x696afa; continue; } // 69696c: je 0x696afa
        pc = 0x696972; continue;
      case 0x696972:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 696972: cmp al, 3
        if (R.zf) { pc = 0x696afa; continue; } // 696974: je 0x696afa
        pc = 0x69697a; continue;
      case 0x69697a:
        R.ecx = (R.m.u32(((0xae2a30) | 0) >>> 0)) | 0; // 69697a: mov ecx, dword ptr [0xae2a30]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 696980: test ecx, ecx
        if (R.zf) { pc = 0x696994; continue; } // 696982: je 0x696994
        pc = 0x696984; continue;
      case 0x696984:
        R.push(0x0); // 696984: push 0
        R.push((R.ebx >>> 0)); // 696986: push ebx
        R.call(0x569e30, { n: 2, thisEcx: true, calleeClean: true }); // 696987: call 0x569e30
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 69698c: test al, al
        if (!R.zf) { pc = 0x696afa; continue; } // 69698e: jne 0x696afa
        pc = 0x696994; continue;
      case 0x696994:
        R.eax = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 696994: movsx eax, word ptr [esi + 0x80]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 69699b: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 69699f: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.2; // 6969a3: fmul qword ptr [0x968918]
        R.fpush(R.st[0]); // 6969a9: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 6969ab: fmul st(1)
        R.ftol(); // 6969ad: call 0x945640
        R.push(0x0); // 6969b2: push 0
        R.push(0x0); // 6969b4: push 0
        R.push(0x1); // 6969b6: push 1
        R.push(0x0); // 6969b8: push 0
        R.push((R.esi >>> 0)); // 6969ba: push esi
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 6969bb: mov dword ptr [esp + 0x2c], eax
        R.fpop(); // 6969bf: fstp st(0)
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6969c1: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6969c6: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6969c9: test eax, eax
        if (R.zf) { pc = 0x6969d1; continue; } // 6969cb: je 0x6969d1
        pc = 0x6969cd; continue;
      case 0x6969cd:
        R.push(0x1); // 6969cd: push 1
        pc = 0x6969d3; continue; // 6969cf: jmp 0x6969d3
      case 0x6969d1:
        R.push(0x0); // 6969d1: push 0
        pc = 0x6969d3; continue;
      case 0x6969d3:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 6969d3: mov ecx, dword ptr [0xae1050]
        R.push(0xffffffff); // 6969d9: push -1
        R.push(0x1); // 6969db: push 1
        R.push((R.esi >>> 0)); // 6969dd: push esi
        R.push((R.ebx >>> 0)); // 6969de: push ebx
        R.call(0x4d0c60, { n: 5, thisEcx: false, calleeClean: true }); // 6969df: call 0x4d0c60
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x18) | 0) >>> 0), 32); // 6969e4: cmp eax, dword ptr [esp + 0x18]
        if (R.cLE) { pc = 0x696ade; continue; } // 6969e8: jle 0x696ade
        pc = 0x6969ee; continue;
      case 0x6969ee:
        R.push(0x0); // 6969ee: push 0
        R.push(0x0); // 6969f0: push 0
        R.push((R.esi >>> 0)); // 6969f2: push esi
        R.call(0x53c590, { n: 3, thisEcx: false, calleeClean: false }); // 6969f3: call 0x53c590
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6969f8: add esp, 0xc
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 6969fb: cmp al, 0xf
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6969fd: mov al, byte ptr [ebp + 0x3d]
        if (!R.cL) { pc = 0x696a70; continue; } // 696a00: jge 0x696a70
        pc = 0x696a02; continue;
      case 0x696a02:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 696a02: test al, al
        if (R.cLE) { pc = 0x696afa; continue; } // 696a04: jle 0x696afa
        pc = 0x696a0a; continue;
      case 0x696a0a:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 696a0a: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 696a0c: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 696a0f: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 696a12: mov eax, dword ptr [edi]
        R.m.w16(((R.edx + R.eax + 0x6) | 0) >>> 0, R.add(R.m.u16(((R.edx + R.eax + 0x6) | 0) >>> 0), 0xfb1e, 16)); // 696a14: add word ptr [edx + eax + 6], 0xfb1e
        R.eax = (((R.edx + R.eax + 0x6) | 0)) | 0; // 696a1b: lea eax, [edx + eax + 6]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 696a1f: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 696a21: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 696a24: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 696a27: mov eax, dword ptr [edi]
        R.m.w16(((R.edx + R.eax + 0x14) | 0) >>> 0, R.add(R.m.u16(((R.edx + R.eax + 0x14) | 0) >>> 0), 0xfb1e, 16)); // 696a29: add word ptr [edx + eax + 0x14], 0xfb1e
        R.eax = (((R.edx + R.eax + 0x14) | 0)) | 0; // 696a30: lea eax, [edx + eax + 0x14]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 696a34: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 696a36: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 696a39: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 696a3c: mov eax, dword ptr [edi]
        R.m.w16(((R.edx + R.eax + 0x16) | 0) >>> 0, R.add(R.m.u16(((R.edx + R.eax + 0x16) | 0) >>> 0), 0xfd12, 16)); // 696a3e: add word ptr [edx + eax + 0x16], 0xfd12
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 696a45: mov esi, dword ptr [esi]
        R.eax = (((R.edx + R.eax + 0x16) | 0)) | 0; // 696a47: lea eax, [edx + eax + 0x16]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 696a4b: mov eax, dword ptr [edi]
        R.ecx = (((R.esi + R.esi * 8) | 0)) | 0; // 696a4d: lea ecx, [esi + esi*8]
        R.edx = (((R.esi + R.ecx * 8) | 0)) | 0; // 696a50: lea edx, [esi + ecx*8]
        R.sub(R.m.u16(((R.edx + R.eax + 0x6) | 0) >>> 0), 0x1, 16); // 696a53: cmp word ptr [edx + eax + 6], 1
        R.eax = (((R.edx + R.eax + 0x6) | 0)) | 0; // 696a59: lea eax, [edx + eax + 6]
        if (!R.cL) { pc = 0x696a64; continue; } // 696a5d: jge 0x696a64
        pc = 0x696a5f; continue;
      case 0x696a5f:
        R.m.w16(((R.eax) | 0) >>> 0, 0x1); // 696a5f: mov word ptr [eax], 1
        pc = 0x696a64; continue;
      case 0x696a64:
        R.edi = (R.pop()) | 0; // 696a64: pop edi
        R.esi = (R.pop()) | 0; // 696a65: pop esi
        R.ebp = (R.pop()) | 0; // 696a66: pop ebp
        R.eax = (0x200) | 0; // 696a67: mov eax, 0x200
        R.ebx = (R.pop()) | 0; // 696a6c: pop ebx
        return R.ret(2); // 696a6d: ret 8
      case 0x696a70:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 696a70: test al, al
        if (R.cLE) { pc = 0x696afa; continue; } // 696a72: jle 0x696afa
        pc = 0x696a78; continue;
      case 0x696a78:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 696a78: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 696a7a: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 696a7d: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 696a80: mov eax, dword ptr [edi]
        R.m.w16(((R.edx + R.eax + 0x6) | 0) >>> 0, R.add(R.m.u16(((R.edx + R.eax + 0x6) | 0) >>> 0), 0xfb1e, 16)); // 696a82: add word ptr [edx + eax + 6], 0xfb1e
        R.eax = (((R.edx + R.eax + 0x6) | 0)) | 0; // 696a89: lea eax, [edx + eax + 6]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 696a8d: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 696a8f: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 696a92: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 696a95: mov eax, dword ptr [edi]
        R.m.w16(((R.edx + R.eax + 0x14) | 0) >>> 0, R.add(R.m.u16(((R.edx + R.eax + 0x14) | 0) >>> 0), 0xfb1e, 16)); // 696a97: add word ptr [edx + eax + 0x14], 0xfb1e
        R.eax = (((R.edx + R.eax + 0x14) | 0)) | 0; // 696a9e: lea eax, [edx + eax + 0x14]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 696aa2: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 696aa4: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 696aa7: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 696aaa: mov eax, dword ptr [edi]
        R.m.w16(((R.edx + R.eax + 0x16) | 0) >>> 0, R.add(R.m.u16(((R.edx + R.eax + 0x16) | 0) >>> 0), 0xfd12, 16)); // 696aac: add word ptr [edx + eax + 0x16], 0xfd12
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 696ab3: mov esi, dword ptr [esi]
        R.eax = (((R.edx + R.eax + 0x16) | 0)) | 0; // 696ab5: lea eax, [edx + eax + 0x16]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 696ab9: mov eax, dword ptr [edi]
        R.ecx = (((R.esi + R.esi * 8) | 0)) | 0; // 696abb: lea ecx, [esi + esi*8]
        R.edx = (((R.esi + R.ecx * 8) | 0)) | 0; // 696abe: lea edx, [esi + ecx*8]
        R.sub(R.m.u16(((R.edx + R.eax + 0x6) | 0) >>> 0), 0x1, 16); // 696ac1: cmp word ptr [edx + eax + 6], 1
        R.eax = (((R.edx + R.eax + 0x6) | 0)) | 0; // 696ac7: lea eax, [edx + eax + 6]
        if (!R.cL) { pc = 0x696ad2; continue; } // 696acb: jge 0x696ad2
        pc = 0x696acd; continue;
      case 0x696acd:
        R.m.w16(((R.eax) | 0) >>> 0, 0x1); // 696acd: mov word ptr [eax], 1
        pc = 0x696ad2; continue;
      case 0x696ad2:
        R.edi = (R.pop()) | 0; // 696ad2: pop edi
        R.esi = (R.pop()) | 0; // 696ad3: pop esi
        R.ebp = (R.pop()) | 0; // 696ad4: pop ebp
        R.eax = (0x800) | 0; // 696ad5: mov eax, 0x800
        R.ebx = (R.pop()) | 0; // 696ada: pop ebx
        return R.ret(2); // 696adb: ret 8
      case 0x696ade:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 696ade: mov al, byte ptr [ebp + 0x3d]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 696ae1: test al, al
        if (R.cLE) { pc = 0x696afa; continue; } // 696ae3: jle 0x696afa
        pc = 0x696ae5; continue;
      case 0x696ae5:
        R.push(0x0); // 696ae5: push 0
        R.push(0x0); // 696ae7: push 0
        R.push((R.esi >>> 0)); // 696ae9: push esi
        R.call(0x53c590, { n: 3, thisEcx: false, calleeClean: false }); // 696aea: call 0x53c590
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 696aef: add esp, 0xc
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 696af2: cmp al, 0xf
        if (R.cL) { pc = 0x696a0a; continue; } // 696af4: jl 0x696a0a
        pc = 0x696afa; continue;
      case 0x696afa:
        R.edi = (R.pop()) | 0; // 696afa: pop edi
        R.esi = (R.pop()) | 0; // 696afb: pop esi
        R.ebp = (R.pop()) | 0; // 696afc: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 696afd: xor eax, eax
        R.ebx = (R.pop()) | 0; // 696aff: pop ebx
        return R.ret(2); // 696b00: ret 8
      default: throw new Error(`f_696940: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
