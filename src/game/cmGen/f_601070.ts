// 0x601070 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_601070(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x601070;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x601070:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 601070: mov eax, dword ptr [esp + 8]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 601074: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 60107a: push ebx
        R.push((R.esi >>> 0)); // 60107b: push esi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 60107c: xor esi, esi
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 60107e: cmp eax, esi
        if (!R.zf) { pc = 0x6010cc; continue; } // 601080: jne 0x6010cc
        pc = 0x601082; continue;
      case 0x601082:
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 601082: movsx eax, word ptr [0xb77c7a]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 601089: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 60108c: shl eax, 8
        R.eax = (R.m.u32(((R.eax + 0xb74c26) | 0) >>> 0)) | 0; // 60108f: mov eax, dword ptr [eax + 0xb74c26]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 601095: cmp eax, esi
        if (!R.zf) { pc = 0x6010cc; continue; } // 601097: jne 0x6010cc
        pc = 0x601099; continue;
      case 0x601099:
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 601099: lea ecx, [esp + 8]
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 60109d: lea edx, [esp + 0x108]
        R.push((R.ecx >>> 0)); // 6010a4: push ecx
        R.push((R.edx >>> 0)); // 6010a5: push edx
        R.push((R.esi >>> 0)); // 6010a6: push esi
        R.push((R.esi >>> 0)); // 6010a7: push esi
        R.push(0x9cf11c); // 6010a8: push 0x9cf11c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6010ad: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6010b2: add esp, 0x14
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 6010b5: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 6010b9: lea ecx, [esp + 0x108]
        R.push(0xbf6); // 6010c0: push 0xbf6
        R.push((R.eax >>> 0)); // 6010c5: push eax
        R.push((R.ecx >>> 0)); // 6010c6: push ecx
        pc = 0x6011c4; continue; // 6010c7: jmp 0x6011c4
      case 0x6010cc:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6010cc: mov edx, dword ptr [eax]
        R.ebx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6010ce: mov ebx, dword ptr [0xae2364]
        R.edx = (R.sub((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 6010d4: sub edx, ebx
        R.edx = (R.add((R.edx >>> 0), 0x10, 32)) | 0; // 6010d6: add edx, 0x10
        if (R.sf) { pc = 0x601196; continue; } // 6010d9: js 0x601196
        pc = 0x6010df; continue;
      case 0x6010df:
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 6010df: mov eax, dword ptr [ecx + 4]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6010e2: dec eax
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6010e3: cmp edx, eax
        if (!R.cLE) { pc = 0x601196; continue; } // 6010e5: jg 0x601196
        pc = 0x6010eb; continue;
      case 0x6010eb:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x20c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6010eb: mov bl, byte ptr [esp + 0x20c]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6010f2: test bl, bl
        if (R.cL) { pc = 0x601166; continue; } // 6010f4: jl 0x601166
        pc = 0x6010f6; continue;
      case 0x6010f6:
        R.sub(((R.ebx >>> 0) & 0xff), 0x32, 8); // 6010f6: cmp bl, 0x32
        if (!R.cL) { pc = 0x601166; continue; } // 6010f9: jge 0x601166
        pc = 0x6010fb; continue;
      case 0x6010fb:
        R.eax = (((R.edx + R.edx * 4) | 0)) | 0; // 6010fb: lea eax, [edx + edx*4]
        R.esi = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6010fe: mov esi, dword ptr [ecx]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 601100: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 601103: shl eax, 1
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 601105: sub eax, edx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 601107: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 60110a: add eax, edx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 60110c: lea eax, [eax + eax*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 60110f: lea edx, [eax + eax*4]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + R.edx + 0x9a69) | 0) >>> 0)) & 0xff) << 0)) | 0; // 601112: mov al, byte ptr [esi + edx + 0x9a69]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 601119: cmp al, 1
        if (!R.zf) { pc = 0x60111f; continue; } // 60111b: jne 0x60111f
        pc = 0x60111d; continue;
      case 0x60111d:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 60111d: xor al, al
        pc = 0x60111f; continue;
      case 0x60111f:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 60111f: movsx eax, al
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 601122: add esi, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 601124: lea ecx, [eax + eax*8]
        R.ecx = (((R.eax + R.ecx * 8) | 0)) | 0; // 601127: lea ecx, [eax + ecx*8]
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 60112a: lea ecx, [ecx + ecx*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 60112d: lea ecx, [ecx + ecx*8]
        R.eax = (((R.esi + R.ecx * 4) | 0)) | 0; // 601130: lea eax, [esi + ecx*4]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 601133: movsx ecx, bl
        R.eax = (((R.eax + R.edx + 0x1e05) | 0)) | 0; // 601136: lea eax, [eax + edx + 0x1e05]
        R.eax = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 60113d: mov eax, dword ptr [eax + ecx*4]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 601140: cmp eax, -1
        if (R.zf) { pc = 0x6011f2; continue; } // 601143: je 0x6011f2
        pc = 0x601149; continue;
      case 0x601149:
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 601149: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 60114f: lea edx, [eax + eax*4]
        R.esi = (R.pop()) | 0; // 601152: pop esi
        R.ebx = (R.pop()) | 0; // 601153: pop ebx
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 601154: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 601157: lea eax, [eax + eax*4]
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 60115a: lea eax, [ecx + eax*2]
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 60115d: add esp, 0x200
        return R.ret(2); // 601163: ret 8
      case 0x601166:
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 601166: lea edx, [esp + 0x108]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 60116d: lea eax, [esp + 8]
        R.push((R.edx >>> 0)); // 601171: push edx
        R.push((R.eax >>> 0)); // 601172: push eax
        R.push((R.esi >>> 0)); // 601173: push esi
        R.push((R.esi >>> 0)); // 601174: push esi
        R.push(0x9cf11c); // 601175: push 0x9cf11c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 60117a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 60117f: add esp, 0x14
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 601182: lea ecx, [esp + 0x108]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 601189: lea edx, [esp + 8]
        R.push(0xc09); // 60118d: push 0xc09
        R.push((R.ecx >>> 0)); // 601192: push ecx
        R.push((R.edx >>> 0)); // 601193: push edx
        pc = 0x6011c4; continue; // 601194: jmp 0x6011c4
      case 0x601196:
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 601196: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 60119d: lea ecx, [esp + 8]
        R.push((R.eax >>> 0)); // 6011a1: push eax
        R.push((R.ecx >>> 0)); // 6011a2: push ecx
        R.push((R.esi >>> 0)); // 6011a3: push esi
        R.push((R.esi >>> 0)); // 6011a4: push esi
        R.push(0x9cf11c); // 6011a5: push 0x9cf11c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6011aa: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6011af: add esp, 0x14
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 6011b2: lea edx, [esp + 0x108]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 6011b9: lea eax, [esp + 8]
        R.push(0xc02); // 6011bd: push 0xc02
        R.push((R.edx >>> 0)); // 6011c2: push edx
        R.push((R.eax >>> 0)); // 6011c3: push eax
        pc = 0x6011c4; continue;
      case 0x6011c4:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6011c4: call 0x90d130
        R.push((R.eax >>> 0)); // 6011c9: push eax
        R.push(0x9870e8); // 6011ca: push 0x9870e8
        R.push(0xae24d0); // 6011cf: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6011d4: call 0x944c9f
        R.push((R.esi >>> 0)); // 6011d9: push esi
        R.push(0xae24d0); // 6011da: push 0xae24d0
        R.push(0x9870e0); // 6011df: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6011e4: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6011e9: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 6011ec: mov dword ptr [0xb67a34], esi
        pc = 0x6011f2; continue;
      case 0x6011f2:
        R.esi = (R.pop()) | 0; // 6011f2: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6011f3: xor eax, eax
        R.ebx = (R.pop()) | 0; // 6011f5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 6011f6: add esp, 0x200
        return R.ret(2); // 6011fc: ret 8
      default: throw new Error(`f_601070: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
