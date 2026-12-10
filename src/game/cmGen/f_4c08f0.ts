// 0x4c08f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4c0720=1, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4c08f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4c08f0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4c08f0:
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 4c08f0: sub esp, 0x204
        R.push((R.ebx >>> 0)); // 4c08f6: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 4c08f7: mov ebx, dword ptr [esp + 0x210]
        R.push((R.esi >>> 0)); // 4c08fe: push esi
        R.esi = (((R.ebx * 4) | 0)) | 0; // 4c08ff: lea esi, [ebx*4]
        R.push((R.esi >>> 0)); // 4c0906: push esi
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 4c0907: call 0x944e46
        R.edx = ((R.eax >>> 0)) | 0; // 4c090c: mov edx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4c090e: add esp, 4
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 4c0911: test edx, edx
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 4c0913: mov dword ptr [esp + 8], edx
        if (!R.zf) { pc = 0x4c0983; continue; } // 4c0917: jne 0x4c0983
        pc = 0x4c0919; continue;
      case 0x4c0919:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 4c0919: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 4c091d: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 4c0924: push eax
        R.push((R.ecx >>> 0)); // 4c0925: push ecx
        R.push((R.edx >>> 0)); // 4c0926: push edx
        R.push((R.edx >>> 0)); // 4c0927: push edx
        R.push(0x99ec20); // 4c0928: push 0x99ec20
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4c092d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4c0932: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 4c0935: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 4c0939: lea eax, [esp + 0x10c]
        R.push(0x292d); // 4c0940: push 0x292d
        R.push((R.edx >>> 0)); // 4c0945: push edx
        R.push((R.eax >>> 0)); // 4c0946: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4c0947: call 0x90d130
        R.push((R.eax >>> 0)); // 4c094c: push eax
        R.push(0x9870e8); // 4c094d: push 0x9870e8
        R.push(0xae24d0); // 4c0952: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4c0957: call 0x944c9f
        R.push(0x0); // 4c095c: push 0
        R.push(0xae24d0); // 4c095e: push 0xae24d0
        R.push(0x9870e0); // 4c0963: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4c0968: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4c096d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 4c0970: mov dword ptr [0xb67a34], 0
        R.esi = (R.pop()) | 0; // 4c097a: pop esi
        R.ebx = (R.pop()) | 0; // 4c097b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4c097c: add esp, 0x204
        return R.ret(0); // 4c0982: ret 
      case 0x4c0983:
        R.push((R.ebp >>> 0)); // 4c0983: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 4c0984: mov ecx, esi
        R.push((R.edi >>> 0)); // 4c0986: push edi
        R.eax = (0x60606060) | 0; // 4c0987: mov eax, 0x60606060
        R.edi = ((R.edx >>> 0)) | 0; // 4c098c: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 4c098e: shr ecx, 2
        R.str('rep stosd'); // 4c0991: rep stosd dword ptr es:[edi], eax
        R.ecx = ((R.esi >>> 0)) | 0; // 4c0993: mov ecx, esi
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 4c0995: and ecx, 3
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 4c0998: test ebx, ebx
        R.str('rep stosb'); // 4c099a: rep stosb byte ptr es:[edi], al
        if (R.cLE) { pc = 0x4c09cf; continue; } // 4c099c: jle 0x4c09cf
        pc = 0x4c099e; continue;
      case 0x4c099e:
        R.edi = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 4c099e: mov edi, dword ptr [esp + 0x218]
        R.esi = ((R.edx >>> 0)) | 0; // 4c09a5: mov esi, edx
        R.edi = (R.sub((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 4c09a7: sub edi, edx
        R.ebp = ((R.ebx >>> 0)) | 0; // 4c09a9: mov ebp, ebx
        pc = 0x4c09ab; continue;
      case 0x4c09ab:
        R.eax = (R.m.u32(((R.edi + R.esi) | 0) >>> 0)) | 0; // 4c09ab: mov eax, dword ptr [edi + esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c09ae: test eax, eax
        if (R.zf) { pc = 0x4c09c3; continue; } // 4c09b0: je 0x4c09c3
        pc = 0x4c09b2; continue;
      case 0x4c09b2:
        R.push((R.eax >>> 0)); // 4c09b2: push eax
        R.call(0x4c0720, { n: 1, thisEcx: false, calleeClean: false }); // 4c09b3: call 0x4c0720
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4c09b8: mov edx, dword ptr [esp + 0x14]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4c09bc: add esp, 4
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 4c09bf: mov dword ptr [esi], eax
        pc = 0x4c09c9; continue; // 4c09c1: jmp 0x4c09c9
      case 0x4c09c3:
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 4c09c3: mov dword ptr [esi], 0
        pc = 0x4c09c9; continue;
      case 0x4c09c9:
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 4c09c9: add esi, 4
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 4c09cc: dec ebp
        if (!R.zf) { pc = 0x4c09ab; continue; } // 4c09cd: jne 0x4c09ab
        pc = 0x4c09cf; continue;
      case 0x4c09cf:
        R.eax = (((R.ebx + -0x1) | 0)) | 0; // 4c09cf: lea eax, [ebx - 1]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c09d2: test eax, eax
        if (R.cLE) { pc = 0x4c0a28; continue; } // 4c09d4: jle 0x4c0a28
        pc = 0x4c09d6; continue;
      case 0x4c09d6:
        R.ebp = (0x1) | 0; // 4c09d6: mov ebp, 1
        pc = 0x4c09db; continue;
      case 0x4c09db:
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 4c09db: cmp ebp, ebx
        if (!R.cL) { pc = 0x4c0a16; continue; } // 4c09dd: jge 0x4c0a16
        pc = 0x4c09df; continue;
      case 0x4c09df:
        R.ecx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 4c09df: mov ecx, dword ptr [esp + 0x218]
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4c09e6: mov edi, dword ptr [esp + 0x10]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 4c09ea: sub ecx, edi
        R.eax = (((R.edx + 0x4) | 0)) | 0; // 4c09ec: lea eax, [edx + 4]
        R.ebx = (R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32)) | 0; // 4c09ef: sub ebx, ebp
        pc = 0x4c09f1; continue;
      case 0x4c09f1:
        R.esi = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 4c09f1: mov esi, dword ptr [edx]
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4c09f3: mov edi, dword ptr [eax]
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 4c09f5: cmp esi, edi
        if (!R.cL) { pc = 0x4c0a09; continue; } // 4c09f7: jge 0x4c0a09
        pc = 0x4c09f9; continue;
      case 0x4c09f9:
        R.m.w32(((R.edx) | 0) >>> 0, (R.edi >>> 0)); // 4c09f9: mov dword ptr [edx], edi
        R.m.w32(((R.eax) | 0) >>> 0, (R.esi >>> 0)); // 4c09fb: mov dword ptr [eax], esi
        R.edi = (R.m.u32(((R.eax + R.ecx) | 0) >>> 0)) | 0; // 4c09fd: mov edi, dword ptr [eax + ecx]
        R.esi = (R.m.u32(((R.edx + R.ecx) | 0) >>> 0)) | 0; // 4c0a00: mov esi, dword ptr [edx + ecx]
        R.m.w32(((R.edx + R.ecx) | 0) >>> 0, (R.edi >>> 0)); // 4c0a03: mov dword ptr [edx + ecx], edi
        R.m.w32(((R.eax + R.ecx) | 0) >>> 0, (R.esi >>> 0)); // 4c0a06: mov dword ptr [eax + ecx], esi
        pc = 0x4c0a09; continue;
      case 0x4c0a09:
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 4c0a09: add eax, 4
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 4c0a0c: dec ebx
        if (!R.zf) { pc = 0x4c09f1; continue; } // 4c0a0d: jne 0x4c09f1
        pc = 0x4c0a0f; continue;
      case 0x4c0a0f:
        R.ebx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 4c0a0f: mov ebx, dword ptr [esp + 0x21c]
        pc = 0x4c0a16; continue;
      case 0x4c0a16:
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 4c0a16: inc ebp
        R.eax = (((R.ebx + -0x1) | 0)) | 0; // 4c0a17: lea eax, [ebx - 1]
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 4c0a1a: add edx, 4
        R.ecx = (((R.ebp + -0x1) | 0)) | 0; // 4c0a1d: lea ecx, [ebp - 1]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 4c0a20: cmp ecx, eax
        if (R.cL) { pc = 0x4c09db; continue; } // 4c0a22: jl 0x4c09db
        pc = 0x4c0a24; continue;
      case 0x4c0a24:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4c0a24: mov edx, dword ptr [esp + 0x10]
        pc = 0x4c0a28; continue;
      case 0x4c0a28:
        R.push((R.edx >>> 0)); // 4c0a28: push edx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 4c0a29: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4c0a2e: add esp, 4
        R.edi = (R.pop()) | 0; // 4c0a31: pop edi
        R.ebp = (R.pop()) | 0; // 4c0a32: pop ebp
        R.esi = (R.pop()) | 0; // 4c0a33: pop esi
        R.ebx = (R.pop()) | 0; // 4c0a34: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4c0a35: add esp, 0x204
        return R.ret(0); // 4c0a3b: ret 
      default: throw new Error(`f_4c08f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
