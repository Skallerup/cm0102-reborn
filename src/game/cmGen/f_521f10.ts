// 0x521f10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5a8f60=0, 5cc7d0=0, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_521f10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x521f10;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x521f10:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 521f10: mov cx, word ptr [esp + 0xc]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 521f15: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 521f1b: push ebx
        R.push((R.esi >>> 0)); // 521f1c: push esi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 521f1d: xor esi, esi
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.esi >>> 0) & 0xffff), 16); // 521f1f: cmp cx, si
        if (R.cL) { pc = 0x522118; continue; } // 521f22: jl 0x522118
        pc = 0x521f28; continue;
      case 0x521f28:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x8, 16); // 521f28: cmp cx, 8
        if (!R.cL) { pc = 0x522118; continue; } // 521f2c: jge 0x522118
        pc = 0x521f32; continue;
      case 0x521f32:
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.esp + 0x218) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 521f32: mov bx, word ptr [esp + 0x218]
        R.sub(((R.ebx >>> 0) & 0xffff), 0xffff, 16); // 521f3a: cmp bx, -1
        if (R.cL) { pc = 0x5220ab; continue; } // 521f3e: jl 0x5220ab
        pc = 0x521f44; continue;
      case 0x521f44:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x6, 16); // 521f44: cmp bx, 6
        if (!R.cLE) { pc = 0x5220ab; continue; } // 521f48: jg 0x5220ab
        pc = 0x521f4e; continue;
      case 0x521f4e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x21c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 521f4e: mov al, byte ptr [esp + 0x21c]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 521f55: cmp al, 0xff
        if (R.cL) { pc = 0x52203e; continue; } // 521f57: jl 0x52203e
        pc = 0x521f5d; continue;
      case 0x521f5d:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 521f5d: cmp al, 3
        if (!R.cL) { pc = 0x52203e; continue; } // 521f5f: jge 0x52203e
        pc = 0x521f65; continue;
      case 0x521f65:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x220) | 0) >>> 0)) & 0xff) << 0)) | 0; // 521f65: mov dl, byte ptr [esp + 0x220]
        R.sub(((R.edx >>> 0) & 0xff), 0xff, 8); // 521f6c: cmp dl, 0xff
        if (R.cL) { pc = 0x521fd1; continue; } // 521f6f: jl 0x521fd1
        pc = 0x521f71; continue;
      case 0x521f71:
        R.sub(((R.edx >>> 0) & 0xff), 0x3, 8); // 521f71: cmp dl, 3
        if (!R.cLE) { pc = 0x521fd1; continue; } // 521f74: jg 0x521fd1
        pc = 0x521f76; continue;
      case 0x521f76:
        R.eax = (((R.m.u16(((R.esp + 0x210) | 0) >>> 0)) << 16 >> 16)) | 0; // 521f76: movsx eax, word ptr [esp + 0x210]
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 521f7e: movsx ecx, cx
        R.esi = (((R.eax + R.eax * 2) | 0)) | 0; // 521f81: lea esi, [eax + eax*2]
        R.push((R.edi >>> 0)); // 521f84: push edi
        R.edi = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 521f85: mov edi, dword ptr [esp + 0x210]
        R.eax = (((R.eax + R.esi * 4) | 0)) | 0; // 521f8c: lea eax, [eax + esi*4]
        R.esi = (((R.ecx * 8) | 0)) | 0; // 521f8f: lea esi, [ecx*8]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 521f96: shl eax, 3
        R.esi = (R.sub((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 521f99: sub esi, ecx
        R.ecx = (R.add((R.ecx >>> 0), 0x5, 32)) | 0; // 521f9b: add ecx, 5
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 521f9e: add esi, eax
        R.esi = (R.add((R.esi >>> 0), (R.edi >>> 0), 32)) | 0; // 521fa0: add esi, edi
        R.m.w8(((R.esi + 0x27) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 521fa2: mov byte ptr [esi + 0x27], bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x220) | 0) >>> 0)) & 0xff) << 0)) | 0; // 521fa5: mov bl, byte ptr [esp + 0x220]
        R.m.w8(((R.esi + 0x28) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 521fac: mov byte ptr [esi + 0x28], bl
        R.m.w8(((R.esi + 0x29) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 521faf: mov byte ptr [esi + 0x29], dl
        R.edx = (((R.ecx * 8) | 0)) | 0; // 521fb2: lea edx, [ecx*8]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 521fb9: sub edx, ecx
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 521fbb: add edx, eax
        R.eax = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 521fbd: mov eax, dword ptr [esp + 0x228]
        R.m.w32(((R.edx + R.edi) | 0) >>> 0, (R.eax >>> 0)); // 521fc4: mov dword ptr [edx + edi], eax
        R.edi = (R.pop()) | 0; // 521fc7: pop edi
        R.esi = (R.pop()) | 0; // 521fc8: pop esi
        R.ebx = (R.pop()) | 0; // 521fc9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 521fca: add esp, 0x200
        return R.ret(0); // 521fd0: ret 
      case 0x521fd1:
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 521fd1: lea ecx, [esp + 8]
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 521fd5: lea edx, [esp + 0x108]
        R.push((R.ecx >>> 0)); // 521fdc: push ecx
        R.push((R.edx >>> 0)); // 521fdd: push edx
        R.push((R.esi >>> 0)); // 521fde: push esi
        R.push((R.esi >>> 0)); // 521fdf: push esi
        R.push(0x9b55ac); // 521fe0: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 521fe5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 521fea: add esp, 0x14
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 521fed: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 521ff1: lea ecx, [esp + 0x108]
        R.push(0x16f7); // 521ff8: push 0x16f7
        R.push((R.eax >>> 0)); // 521ffd: push eax
        R.push((R.ecx >>> 0)); // 521ffe: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 521fff: call 0x90d130
        R.push((R.eax >>> 0)); // 522004: push eax
        R.push(0x9870e8); // 522005: push 0x9870e8
        R.push(0xae24d0); // 52200a: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 52200f: call 0x944c9f
        R.push((R.esi >>> 0)); // 522014: push esi
        R.push(0xae24d0); // 522015: push 0xae24d0
        R.push(0x9870e0); // 52201a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 52201f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 522024: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 522027: mov dword ptr [0xb67a34], esi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 52202d: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 522032: call 0x5a8f60
        R.push(0xffffffff); // 522037: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 522039: call 0x945934
        pc = 0x52203e; continue;
      case 0x52203e:
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 52203e: lea edx, [esp + 0x108]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 522045: lea eax, [esp + 8]
        R.push((R.edx >>> 0)); // 522049: push edx
        R.push((R.eax >>> 0)); // 52204a: push eax
        R.push((R.esi >>> 0)); // 52204b: push esi
        R.push((R.esi >>> 0)); // 52204c: push esi
        R.push(0x9b55ac); // 52204d: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 522052: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 522057: add esp, 0x14
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 52205a: lea ecx, [esp + 0x108]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 522061: lea edx, [esp + 8]
        R.push(0x16f3); // 522065: push 0x16f3
        R.push((R.ecx >>> 0)); // 52206a: push ecx
        R.push((R.edx >>> 0)); // 52206b: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 52206c: call 0x90d130
        R.push((R.eax >>> 0)); // 522071: push eax
        R.push(0x9870e8); // 522072: push 0x9870e8
        R.push(0xae24d0); // 522077: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 52207c: call 0x944c9f
        R.push((R.esi >>> 0)); // 522081: push esi
        R.push(0xae24d0); // 522082: push 0xae24d0
        R.push(0x9870e0); // 522087: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 52208c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 522091: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 522094: mov dword ptr [0xb67a34], esi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 52209a: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 52209f: call 0x5a8f60
        R.push(0xffffffff); // 5220a4: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 5220a6: call 0x945934
        pc = 0x5220ab; continue;
      case 0x5220ab:
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 5220ab: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 5220b2: lea ecx, [esp + 8]
        R.push((R.eax >>> 0)); // 5220b6: push eax
        R.push((R.ecx >>> 0)); // 5220b7: push ecx
        R.push((R.esi >>> 0)); // 5220b8: push esi
        R.push((R.esi >>> 0)); // 5220b9: push esi
        R.push(0x9b55ac); // 5220ba: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5220bf: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5220c4: add esp, 0x14
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 5220c7: lea edx, [esp + 0x108]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 5220ce: lea eax, [esp + 8]
        R.push(0x16ef); // 5220d2: push 0x16ef
        R.push((R.edx >>> 0)); // 5220d7: push edx
        R.push((R.eax >>> 0)); // 5220d8: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5220d9: call 0x90d130
        R.push((R.eax >>> 0)); // 5220de: push eax
        R.push(0x9870e8); // 5220df: push 0x9870e8
        R.push(0xae24d0); // 5220e4: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5220e9: call 0x944c9f
        R.push((R.esi >>> 0)); // 5220ee: push esi
        R.push(0xae24d0); // 5220ef: push 0xae24d0
        R.push(0x9870e0); // 5220f4: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5220f9: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5220fe: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 522101: mov dword ptr [0xb67a34], esi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 522107: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 52210c: call 0x5a8f60
        R.push(0xffffffff); // 522111: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 522113: call 0x945934
        pc = 0x522118; continue;
      case 0x522118:
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 522118: lea ecx, [esp + 0x108]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 52211f: lea edx, [esp + 8]
        R.push((R.ecx >>> 0)); // 522123: push ecx
        R.push((R.edx >>> 0)); // 522124: push edx
        R.push((R.esi >>> 0)); // 522125: push esi
        R.push((R.esi >>> 0)); // 522126: push esi
        R.push(0x9b55ac); // 522127: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 52212c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 522131: add esp, 0x14
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 522134: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 52213b: lea ecx, [esp + 8]
        R.push(0x16eb); // 52213f: push 0x16eb
        R.push((R.eax >>> 0)); // 522144: push eax
        R.push((R.ecx >>> 0)); // 522145: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 522146: call 0x90d130
        R.push((R.eax >>> 0)); // 52214b: push eax
        R.push(0x9870e8); // 52214c: push 0x9870e8
        R.push(0xae24d0); // 522151: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 522156: call 0x944c9f
        R.push((R.esi >>> 0)); // 52215b: push esi
        R.push(0xae24d0); // 52215c: push 0xae24d0
        R.push(0x9870e0); // 522161: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 522166: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 52216b: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 52216e: mov dword ptr [0xb67a34], esi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 522174: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 522179: call 0x5a8f60
        R.push(0xffffffff); // 52217e: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 522180: call 0x945934
      default: throw new Error(`f_521f10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
