// 0x765010 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 55f990=18tc, 944c9f=3, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_765010(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x765010;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x765010:
        R.edx = (R.m.u32(((0xae234c) | 0) >>> 0)) | 0; // 765010: mov edx, dword ptr [0xae234c]
        R.esp = (R.sub((R.esp >>> 0), 0x1a0, 32)) | 0; // 765016: sub esp, 0x1a0
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 76501c: xor al, al
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 76501e: test edx, edx
        if (R.cLE) { pc = 0x765031; continue; } // 765020: jle 0x765031
        pc = 0x765022; continue;
      case 0x765022:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 765022: xor ecx, ecx
        pc = 0x765024; continue;
      case 0x765024:
        R.m.w8(((R.esp + R.ecx + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 765024: mov byte ptr [esp + ecx + 4], al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 765028: inc al
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 76502a: movsx ecx, al
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 76502d: cmp ecx, edx
        if (R.cL) { pc = 0x765024; continue; } // 76502f: jl 0x765024
        pc = 0x765031; continue;
      case 0x765031:
        R.push(0x765b90); // 765031: push 0x765b90
        R.push(0x1); // 765036: push 1
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 765038: lea eax, [esp + 0xc]
        R.push((R.edx >>> 0)); // 76503c: push edx
        R.push((R.eax >>> 0)); // 76503d: push eax
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 76503e: call 0x945333
        R.eax = (R.m.u32(((0xae234c) | 0) >>> 0)) | 0; // 765043: mov eax, dword ptr [0xae234c]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 765048: add esp, 0x10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76504b: test eax, eax
        R.m.w8(((R.esp + 0x3) | 0) >>> 0, 0x0); // 76504d: mov byte ptr [esp + 3], 0
        if (R.cLE) { pc = 0x7651d6; continue; } // 765052: jle 0x7651d6
        pc = 0x765058; continue;
      case 0x765058:
        R.push((R.ebx >>> 0)); // 765058: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x1b0) | 0) >>> 0)) | 0; // 765059: mov ebx, dword ptr [esp + 0x1b0]
        R.push((R.ebp >>> 0)); // 765060: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x1ac) | 0) >>> 0)) | 0; // 765061: mov ebp, dword ptr [esp + 0x1ac]
        R.push((R.esi >>> 0)); // 765068: push esi
        R.push((R.edi >>> 0)); // 765069: push edi
        R.edi = (R.m.u32(((R.esp + 0x1b8) | 0) >>> 0)) | 0; // 76506a: mov edi, dword ptr [esp + 0x1b8]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 765071: xor eax, eax
        pc = 0x765073; continue;
      case 0x765073:
        R.ecx = (((R.m.u8(((R.esp + R.eax + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 765073: movsx ecx, byte ptr [esp + eax + 0x14]
        R.edx = (R.m.u32(((0xae23a4) | 0) >>> 0)) | 0; // 765078: mov edx, dword ptr [0xae23a4]
        R.eax = ((R.ecx >>> 0)) | 0; // 76507e: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 765080: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 765083: add eax, ecx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 765085: lea ecx, [eax + eax*2]
        R.esi = (((R.edx + R.ecx * 2) | 0)) | 0; // 765088: lea esi, [edx + ecx*2]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 76508b: test esi, esi
        if (R.zf) { pc = 0x7651b7; continue; } // 76508d: je 0x7651b7
        pc = 0x765093; continue;
      case 0x765093:
        R.eax = (((R.esi + 0x4) | 0)) | 0; // 765093: lea eax, [esi + 4]
        R.ecx = (((R.esp + 0xe8) | 0)) | 0; // 765096: lea ecx, [esp + 0xe8]
        R.push((R.eax >>> 0)); // 76509d: push eax
        R.push(0x991944); // 76509e: push 0x991944
        R.push((R.ecx >>> 0)); // 7650a3: push ecx
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 7650a4: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7650a9: add esp, 0xc
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 7650ac: test ebx, ebx
        if (R.zf) { pc = 0x765167; continue; } // 7650ae: je 0x765167
        pc = 0x7650b4; continue;
      case 0x7650b4:
        R.edx = (((R.esp + 0xe8) | 0)) | 0; // 7650b4: lea edx, [esp + 0xe8]
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 7650bb: lea eax, [esp + 0x20]
        R.push((R.edx >>> 0)); // 7650bf: push edx
        R.push(0x98ed14); // 7650c0: push 0x98ed14
        R.push((R.eax >>> 0)); // 7650c5: push eax
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 7650c6: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7650cb: add esp, 0xc
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 7650ce: cmp esi, ebx
        R.push((R.ebp >>> 0)); // 7650d0: push ebp
        R.push((R.esi >>> 0)); // 7650d1: push esi
        R.push((R.edi >>> 0)); // 7650d2: push edi
        R.push(0x0); // 7650d3: push 0
        if (!R.zf) { pc = 0x765122; continue; } // 7650d5: jne 0x765122
        pc = 0x7650d7; continue;
      case 0x7650d7:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7650d7: mov dx, word ptr [0xaebdea]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7650de: mov ax, word ptr [0xaebdec]
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 7650e4: lea ecx, [esp + 0x30]
        R.push((R.ecx >>> 0)); // 7650e8: push ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7650e9: mov cx, word ptr [0xae31aa]
        R.push((R.edx >>> 0)); // 7650f0: push edx
        R.push(0x1); // 7650f1: push 1
        R.push(0x1); // 7650f3: push 1
        R.push((R.eax >>> 0)); // 7650f5: push eax
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7650f6: movsx eax, word ptr [0xb77c7a]
        R.push((R.ecx >>> 0)); // 7650fd: push ecx
        R.push(0x10); // 7650fe: push 0x10
        R.push(0x0); // 765100: push 0
        R.push(0x0); // 765102: push 0
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 765104: lea edx, [eax + eax*2]
        R.push(0x0); // 765107: push 0
        R.push(0x0); // 765109: push 0
        R.push(0x0); // 76510b: push 0
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 76510d: shl edx, 8
        R.push(0x0); // 765110: push 0
        R.push(0x2002); // 765112: push 0x2002
        R.ecx = (R.m.u32(((R.edx + 0xb74c4c) | 0) >>> 0)) | 0; // 765117: mov ecx, dword ptr [edx + 0xb74c4c]
        pc = 0x7651b2; continue; // 76511d: jmp 0x7651b2
      case 0x765122:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 765122: mov cx, word ptr [0xaebdea]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 765129: mov dx, word ptr [0xaebdec]
        R.eax = (((R.esp + 0x30) | 0)) | 0; // 765130: lea eax, [esp + 0x30]
        R.push((R.eax >>> 0)); // 765134: push eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 765135: mov ax, word ptr [0xae31aa]
        R.push((R.ecx >>> 0)); // 76513b: push ecx
        R.push(0x1); // 76513c: push 1
        R.push(0x1); // 76513e: push 1
        R.push((R.edx >>> 0)); // 765140: push edx
        R.push((R.eax >>> 0)); // 765141: push eax
        R.push(0x10); // 765142: push 0x10
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 765144: movsx eax, word ptr [0xb77c7a]
        R.push(0x0); // 76514b: push 0
        R.push(0x0); // 76514d: push 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 76514f: lea ecx, [eax + eax*2]
        R.push(0x0); // 765152: push 0
        R.push(0x0); // 765154: push 0
        R.push(0x0); // 765156: push 0
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 765158: shl ecx, 8
        R.push(0x0); // 76515b: push 0
        R.push(0x2); // 76515d: push 2
        R.ecx = (R.m.u32(((R.ecx + 0xb74c4c) | 0) >>> 0)) | 0; // 76515f: mov ecx, dword ptr [ecx + 0xb74c4c]
        pc = 0x7651b2; continue; // 765165: jmp 0x7651b2
      case 0x765167:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 765167: mov ax, word ptr [0xaebdea]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdec) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76516d: mov cx, word ptr [0xaebdec]
        R.push((R.ebp >>> 0)); // 765174: push ebp
        R.push((R.esi >>> 0)); // 765175: push esi
        R.push((R.edi >>> 0)); // 765176: push edi
        R.edx = (((R.esp + 0xf4) | 0)) | 0; // 765177: lea edx, [esp + 0xf4]
        R.push(0x0); // 76517e: push 0
        R.push((R.edx >>> 0)); // 765180: push edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae31aa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 765181: mov dx, word ptr [0xae31aa]
        R.push((R.eax >>> 0)); // 765188: push eax
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 765189: movsx eax, word ptr [0xb77c7a]
        R.push(0x1); // 765190: push 1
        R.push(0x1); // 765192: push 1
        R.push((R.ecx >>> 0)); // 765194: push ecx
        R.push((R.edx >>> 0)); // 765195: push edx
        R.push(0x10); // 765196: push 0x10
        R.push(0x0); // 765198: push 0
        R.push(0x0); // 76519a: push 0
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 76519c: lea eax, [eax + eax*2]
        R.push(0x0); // 76519f: push 0
        R.push(0x0); // 7651a1: push 0
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 7651a3: shl eax, 8
        R.push(0x0); // 7651a6: push 0
        R.push(0x0); // 7651a8: push 0
        R.ecx = (R.m.u32(((R.eax + 0xb74c4c) | 0) >>> 0)) | 0; // 7651aa: mov ecx, dword ptr [eax + 0xb74c4c]
        R.push(0x2); // 7651b0: push 2
        pc = 0x7651b2; continue;
      case 0x7651b2:
        R.call(0x55f990, { n: 18, thisEcx: true, calleeClean: true }); // 7651b2: call 0x55f990
        pc = 0x7651b7; continue;
      case 0x7651b7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7651b7: mov al, byte ptr [esp + 0x13]
        R.ecx = (R.m.u32(((0xae234c) | 0) >>> 0)) | 0; // 7651bb: mov ecx, dword ptr [0xae234c]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7651c1: inc al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7651c3: mov byte ptr [esp + 0x13], al
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7651c7: movsx eax, al
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 7651ca: cmp eax, ecx
        if (R.cL) { pc = 0x765073; continue; } // 7651cc: jl 0x765073
        pc = 0x7651d2; continue;
      case 0x7651d2:
        R.edi = (R.pop()) | 0; // 7651d2: pop edi
        R.esi = (R.pop()) | 0; // 7651d3: pop esi
        R.ebp = (R.pop()) | 0; // 7651d4: pop ebp
        R.ebx = (R.pop()) | 0; // 7651d5: pop ebx
        pc = 0x7651d6; continue;
      case 0x7651d6:
        R.esp = (R.add((R.esp >>> 0), 0x1a0, 32)) | 0; // 7651d6: add esp, 0x1a0
        return R.ret(0); // 7651dc: ret 
      default: throw new Error(`f_765010: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
