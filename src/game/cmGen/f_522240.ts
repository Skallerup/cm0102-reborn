// 0x522240 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 48e3e0=7tc, 5999a0=1tc, 5a0590=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_522240(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x522240;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x522240:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 522240: sub esp, 8
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 522243: mov eax, dword ptr [esp + 0xc]
        R.push((R.ebx >>> 0)); // 522247: push ebx
        R.push((R.ebp >>> 0)); // 522248: push ebp
        R.push((R.esi >>> 0)); // 522249: push esi
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 52224a: mov al, byte ptr [eax + 5]
        R.push((R.edi >>> 0)); // 52224d: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 52224e: mov edi, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 522250: mov dword ptr [esp + 0x14], 0
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 522258: mov ecx, dword ptr [esp + 0x28]
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 52225c: mov byte ptr [esp + 0x10], al
        R.sub(R.m.u16(((R.ecx + 0x30) | 0) >>> 0), 0x136, 16); // 522260: cmp word ptr [ecx + 0x30], 0x136
        if (!R.zf) { pc = 0x522271; continue; } // 522266: jne 0x522271
        pc = 0x522268; continue;
      case 0x522268:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 522268: cmp al, 1
        if (!R.zf) { pc = 0x522271; continue; } // 52226a: jne 0x522271
        pc = 0x52226c; continue;
      case 0x52226c:
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x3); // 52226c: mov byte ptr [esp + 0x10], 3
        pc = 0x522271; continue;
      case 0x522271:
        R.ecx = (((R.m.u16(((R.esp + 0x24) | 0) >>> 0)) << 16 >> 16)) | 0; // 522271: movsx ecx, word ptr [esp + 0x24]
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 522276: lea edx, [ecx + ecx*2]
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 522279: lea eax, [ecx + edx*4]
        R.edx = (R.m.u32(((R.edi + 0xa3) | 0) >>> 0)) | 0; // 52227c: mov edx, dword ptr [edi + 0xa3]
        R.esi = (R.m.u32(((R.edx + R.eax * 8 + 0x60) | 0) >>> 0)) | 0; // 522282: mov esi, dword ptr [edx + eax*8 + 0x60]
        R.ebx = (R.m.u32(((R.edx + R.eax * 8 + 0x64) | 0) >>> 0)) | 0; // 522286: mov ebx, dword ptr [edx + eax*8 + 0x64]
        R.ebp = (((R.edx + R.eax * 8) | 0)) | 0; // 52228a: lea ebp, [edx + eax*8]
        R.sub((R.esi >>> 0), 0xffffffff, 32); // 52228d: cmp esi, -1
        if (!R.zf) { pc = 0x5222cf; continue; } // 522290: jne 0x5222cf
        pc = 0x522292; continue;
      case 0x522292:
        R.esi = (((R.m.u16(((R.edi + 0x3c) | 0) >>> 0)) << 16 >> 16)) | 0; // 522292: movsx esi, word ptr [edi + 0x3c]
        R.eax = (R.m.u32(((R.edi + 0x28) | 0) >>> 0)) | 0; // 522296: mov eax, dword ptr [edi + 0x28]
        R.esi = (R.sub((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 522299: sub esi, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 52229b: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.esi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 52229c: idiv esi
        R.esi = (((R.m.u16(((R.ebp + 0x1a) | 0) >>> 0)) << 16 >> 16)) | 0; // 52229e: movsx esi, word ptr [ebp + 0x1a]
        R.edx = R.eax < 0 ? -1 : 0; // 5222a2: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.esi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5222a3: idiv esi
        R.sub((R.ebx >>> 0), 0xffffffff, 32); // 5222a5: cmp ebx, -1
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 5222a8: mov dword ptr [esp + 0x24], eax
        if (!R.zf) { pc = 0x5222cd; continue; } // 5222ac: jne 0x5222cd
        pc = 0x5222ae; continue;
      case 0x5222ae:
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5222ae: lea eax, [eax + eax*2]
        R.edx = R.eax < 0 ? -1 : 0; // 5222b1: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 5222b2: and edx, 3
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5222b5: add eax, edx
        R.esi = ((R.eax >>> 0)) | 0; // 5222b7: mov esi, eax
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5222b9: mov eax, dword ptr [esp + 0x24]
        R.edx = R.eax < 0 ? -1 : 0; // 5222bd: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 5222be: and edx, 3
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5222c1: add eax, edx
        R.ebx = ((R.eax >>> 0)) | 0; // 5222c3: mov ebx, eax
        R.esi = (R.sar((R.esi >>> 0), 0x2, 32)) | 0; // 5222c5: sar esi, 2
        R.ebx = (R.sar((R.ebx >>> 0), 0x2, 32)) | 0; // 5222c8: sar ebx, 2
        pc = 0x5222cf; continue; // 5222cb: jmp 0x5222cf
      case 0x5222cd:
        R.esi = ((R.eax >>> 0)) | 0; // 5222cd: mov esi, eax
        pc = 0x5222cf; continue;
      case 0x5222cf:
        R.eax = (((R.m.u16(((R.edi + 0x3c) | 0) >>> 0)) << 16 >> 16)) | 0; // 5222cf: movsx eax, word ptr [edi + 0x3c]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5222d3: inc ecx
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5222d4: cmp ecx, eax
        if (!R.cL) { pc = 0x5222e7; continue; } // 5222d6: jge 0x5222e7
        pc = 0x5222d8; continue;
      case 0x5222d8:
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.ebp + 0x6f) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5222d8: mov bp, word ptr [ebp + 0x6f]
        R.sub(((R.ebp >>> 0) & 0xffff), 0x8c, 16); // 5222dc: cmp bp, 0x8c
        if (R.zf) { pc = 0x5222e7; continue; } // 5222e1: je 0x5222e7
        pc = 0x5222e3; continue;
      case 0x5222e3:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 5222e3: mov dword ptr [esp + 0x14], ebp
        pc = 0x5222e7; continue;
      case 0x5222e7:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5222e7: test esi, esi
        if (R.zf) { pc = 0x52232a; continue; } // 5222e9: je 0x52232a
        pc = 0x5222eb; continue;
      case 0x5222eb:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5222eb: mov ecx, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5222ef: mov edx, dword ptr [esp + 0x28]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5222f3: mov eax, dword ptr [esp + 0x14]
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5222f7: mov ebp, dword ptr [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 5222fb: push ecx
        R.push((R.edx >>> 0)); // 5222fc: push edx
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5222fd: mov ecx, dword ptr [ebp]
        R.push((R.eax >>> 0)); // 522300: push eax
        R.eax = ((R.esi >>> 0)) | 0; // 522301: mov eax, esi
        R.push(0xffffffff); // 522303: push -1
        R.edx = R.eax < 0 ? -1 : 0; // 522305: cdq 
        R.push((R.edx >>> 0)); // 522306: push edx
        R.push((R.eax >>> 0)); // 522307: push eax
        R.push((R.ecx >>> 0)); // 522308: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 522309: mov ecx, edi
        R.call(0x48e3e0, { n: 7, thisEcx: true, calleeClean: true }); // 52230b: call 0x48e3e0
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 522310: mov edx, dword ptr [ebp]
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 522313: mov ecx, dword ptr [0xae2a38]
        R.push((R.esi >>> 0)); // 522319: push esi
        R.push((R.edx >>> 0)); // 52231a: push edx
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 52231b: call 0x5a0590
        R.ecx = ((R.eax >>> 0)) | 0; // 522320: mov ecx, eax
        R.call(0x5999a0, { n: 1, thisEcx: true, calleeClean: true }); // 522322: call 0x5999a0
        R.m.w32(((R.edi + 0x28) | 0) >>> 0, R.sub(R.m.u32(((R.edi + 0x28) | 0) >>> 0), (R.esi >>> 0), 32)); // 522327: sub dword ptr [edi + 0x28], esi
        pc = 0x52232a; continue;
      case 0x52232a:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 52232a: test ebx, ebx
        if (R.zf) { pc = 0x52234b; continue; } // 52232c: je 0x52234b
        pc = 0x52232e; continue;
      case 0x52232e:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 52232e: mov eax, dword ptr [esp + 0x20]
        R.push((R.ebx >>> 0)); // 522332: push ebx
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 522333: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 522335: push ecx
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 522336: mov ecx, dword ptr [0xae2a38]
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 52233c: call 0x5a0590
        R.ecx = ((R.eax >>> 0)) | 0; // 522341: mov ecx, eax
        R.call(0x5999a0, { n: 1, thisEcx: true, calleeClean: true }); // 522343: call 0x5999a0
        R.m.w32(((R.edi + 0x28) | 0) >>> 0, R.sub(R.m.u32(((R.edi + 0x28) | 0) >>> 0), (R.ebx >>> 0), 32)); // 522348: sub dword ptr [edi + 0x28], ebx
        pc = 0x52234b; continue;
      case 0x52234b:
        R.edi = (R.pop()) | 0; // 52234b: pop edi
        R.esi = (R.pop()) | 0; // 52234c: pop esi
        R.ebp = (R.pop()) | 0; // 52234d: pop ebp
        R.ebx = (R.pop()) | 0; // 52234e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 52234f: add esp, 8
        return R.ret(4); // 522352: ret 0x10
      default: throw new Error(`f_522240: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
