// 0x768130 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_768130(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x768130;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x768130:
        R.esp = (R.sub((R.esp >>> 0), 0xc, 32)) | 0; // 768130: sub esp, 0xc
        R.push((R.ebx >>> 0)); // 768133: push ebx
        R.push((R.ebp >>> 0)); // 768134: push ebp
        R.push((R.esi >>> 0)); // 768135: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 768136: mov esi, ecx
        R.push((R.edi >>> 0)); // 768138: push edi
        R.push(0x768200); // 768139: push 0x768200
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 76813e: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 768141: mov ecx, dword ptr [esi]
        R.push(0xc); // 768143: push 0xc
        R.push((R.eax >>> 0)); // 768145: push eax
        R.push((R.ecx >>> 0)); // 768146: push ecx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x0); // 768147: mov dword ptr [esp + 0x24], 0
        R.m.w8(((R.esp + 0x23) | 0) >>> 0, 0x3); // 76814f: mov byte ptr [esp + 0x23], 3
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 768154: call 0x945333
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 768159: mov edx, dword ptr [esi]
        R.esi = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 76815b: mov esi, dword ptr [esi + 4]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76815e: mov cl, byte ptr [esp + 0x34]
        R.ebp = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 768162: mov ebp, dword ptr [0xae23bc]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 768168: mov dword ptr [esp + 0x28], edx
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 76816c: mov edx, dword ptr [esp + 0x30]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 768170: add esp, 0x10
        pc = 0x768173; continue;
      case 0x768173:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 768173: mov eax, dword ptr [esp + 0x18]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 768177: xor edi, edi
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 768179: test esi, esi
        if (R.cLE) { pc = 0x7681de; continue; } // 76817b: jle 0x7681de
        pc = 0x76817d; continue;
      case 0x76817d:
        R.sub((R.edx >>> 0), 0xffffffff, 32); // 76817d: cmp edx, -1
        if (R.zf) { pc = 0x768187; continue; } // 768180: je 0x768187
        pc = 0x768182; continue;
      case 0x768182:
        R.sub(R.m.u32(((R.eax + 0x4) | 0) >>> 0), (R.edx >>> 0), 32); // 768182: cmp dword ptr [eax + 4], edx
        if (!R.zf) { pc = 0x7681d6; continue; } // 768185: jne 0x7681d6
        pc = 0x768187; continue;
      case 0x768187:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 768187: mov bl, byte ptr [esp + 0x13]
        R.sub(R.m.u8(((R.eax + 0xa) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 76818b: cmp byte ptr [eax + 0xa], bl
        if (R.cL) { pc = 0x7681d6; continue; } // 76818e: jl 0x7681d6
        pc = 0x768190; continue;
      case 0x768190:
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 768190: cmp cl, 0xff
        if (R.zf) { pc = 0x7681ac; continue; } // 768193: je 0x7681ac
        pc = 0x768195; continue;
      case 0x768195:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 768195: mov bl, byte ptr [eax + 0xb]
        R.sub(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 768198: cmp bl, cl
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 76819a: mov ebx, dword ptr [esp + 0x14]
        if (R.cLE) { pc = 0x7681a7; continue; } // 76819e: jle 0x7681a7
        pc = 0x7681a0; continue;
      case 0x7681a0:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 7681a0: inc ebx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 7681a1: mov dword ptr [esp + 0x14], ebx
        pc = 0x7681d6; continue; // 7681a5: jmp 0x7681d6
      case 0x7681a7:
        R.sub((R.ebx >>> 0), 0x3, 32); // 7681a7: cmp ebx, 3
        if (R.cL) { pc = 0x7681d6; continue; } // 7681aa: jl 0x7681d6
        pc = 0x7681ac; continue;
      case 0x7681ac:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7681ac: mov ecx, dword ptr [eax]
        R.sub((R.edx >>> 0), 0xffffffff, 32); // 7681ae: cmp edx, -1
        R.ebx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 7681b1: lea ebx, [ecx + ecx*4]
        R.ecx = (((R.ecx + R.ebx * 2) | 0)) | 0; // 7681b4: lea ecx, [ecx + ebx*2]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 7681b7: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.ebp + R.ecx * 2) | 0)) | 0; // 7681ba: lea ecx, [ebp + ecx*2]
        if (R.zf) { pc = 0x7681ec; continue; } // 7681be: je 0x7681ec
        pc = 0x7681c0; continue;
      case 0x7681c0:
        R.ecx = (R.m.u32(((R.ecx + 0x39) | 0) >>> 0)) | 0; // 7681c0: mov ecx, dword ptr [ecx + 0x39]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7681c3: test ecx, ecx
        if (R.zf) { pc = 0x7681d2; continue; } // 7681c5: je 0x7681d2
        pc = 0x7681c7; continue;
      case 0x7681c7:
        R.ecx = (R.m.u32(((R.ecx + 0x57) | 0) >>> 0)) | 0; // 7681c7: mov ecx, dword ptr [ecx + 0x57]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7681ca: test ecx, ecx
        if (R.zf) { pc = 0x7681d2; continue; } // 7681cc: je 0x7681d2
        pc = 0x7681ce; continue;
      case 0x7681ce:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), (R.edx >>> 0), 32); // 7681ce: cmp dword ptr [ecx], edx
        if (R.zf) { pc = 0x7681ec; continue; } // 7681d0: je 0x7681ec
        pc = 0x7681d2; continue;
      case 0x7681d2:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7681d2: mov cl, byte ptr [esp + 0x24]
        pc = 0x7681d6; continue;
      case 0x7681d6:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 7681d6: inc edi
        R.eax = (R.add((R.eax >>> 0), 0xc, 32)) | 0; // 7681d7: add eax, 0xc
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 7681da: cmp edi, esi
        if (R.cL) { pc = 0x76817d; continue; } // 7681dc: jl 0x76817d
        pc = 0x7681de; continue;
      case 0x7681de:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7681de: mov al, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 7681e2: dec al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7681e4: mov byte ptr [esp + 0x13], al
        if (!R.sf) { pc = 0x768173; continue; } // 7681e8: jns 0x768173
        pc = 0x7681ea; continue;
      case 0x7681ea:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7681ea: xor eax, eax
        pc = 0x7681ec; continue;
      case 0x7681ec:
        R.edi = (R.pop()) | 0; // 7681ec: pop edi
        R.esi = (R.pop()) | 0; // 7681ed: pop esi
        R.ebp = (R.pop()) | 0; // 7681ee: pop ebp
        R.ebx = (R.pop()) | 0; // 7681ef: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7681f0: add esp, 0xc
        return R.ret(2); // 7681f3: ret 8
      default: throw new Error(`f_768130: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
