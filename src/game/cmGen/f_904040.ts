// 0x904040 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b900=1, 5e8290=9, 9059e0=2tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_904040(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x904040;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x904040:
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 904040: sub esp, 0x208
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 904046: mov eax, dword ptr [0xae235c]
        R.push((R.ebx >>> 0)); // 90404b: push ebx
        R.push((R.ebp >>> 0)); // 90404c: push ebp
        R.push((R.edi >>> 0)); // 90404d: push edi
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 90404e: lea eax, [eax + eax*2]
        R.ebx = ((R.ecx >>> 0)) | 0; // 904051: mov ebx, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 904053: shl eax, 2
        R.push((R.eax >>> 0)); // 904056: push eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 904057: mov dword ptr [esp + 0x14], ebx
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 90405b: xor ebp, ebp
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 90405d: call 0x944e46
        R.ecx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 904062: mov ecx, dword ptr [esp + 0x21c]
        R.edi = ((R.eax >>> 0)) | 0; // 904069: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 90406b: add esp, 4
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 90406e: cmp edi, ebp
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edi >>> 0)); // 904070: mov dword ptr [ecx], edi
        if (!R.zf) { pc = 0x9040df; continue; } // 904072: jne 0x9040df
        pc = 0x904074; continue;
      case 0x904074:
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 904074: lea edx, [esp + 0x14]
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 904078: lea eax, [esp + 0x114]
        R.push((R.edx >>> 0)); // 90407f: push edx
        R.push((R.eax >>> 0)); // 904080: push eax
        R.push((R.ebp >>> 0)); // 904081: push ebp
        R.push((R.ebp >>> 0)); // 904082: push ebp
        R.push(0xaa1a1c); // 904083: push 0xaa1a1c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 904088: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 90408d: add esp, 0x14
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 904090: lea ecx, [esp + 0x14]
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 904094: lea edx, [esp + 0x114]
        R.push(0x2ed); // 90409b: push 0x2ed
        R.push((R.ecx >>> 0)); // 9040a0: push ecx
        R.push((R.edx >>> 0)); // 9040a1: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 9040a2: call 0x90d130
        R.push((R.eax >>> 0)); // 9040a7: push eax
        R.push(0x9870e8); // 9040a8: push 0x9870e8
        R.push(0xae24d0); // 9040ad: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 9040b2: call 0x944c9f
        R.push((R.ebp >>> 0)); // 9040b7: push ebp
        R.push(0xae24d0); // 9040b8: push 0xae24d0
        R.push(0x9870e0); // 9040bd: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 9040c2: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 9040c7: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 9040ca: mov dword ptr [0xb67a34], ebp
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) ^ ((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 9040d0: xor ax, ax
        R.edi = (R.pop()) | 0; // 9040d3: pop edi
        R.ebp = (R.pop()) | 0; // 9040d4: pop ebp
        R.ebx = (R.pop()) | 0; // 9040d5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 9040d6: add esp, 0x208
        return R.ret(1); // 9040dc: ret 4
      case 0x9040df:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 9040df: mov eax, dword ptr [0xae235c]
        R.push((R.esi >>> 0)); // 9040e4: push esi
        R.esi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 9040e5: mov esi, dword ptr [0xae23b4]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 9040eb: cmp eax, ebp
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 9040ed: mov dword ptr [esp + 0x10], ebp
        if (R.cLE) { pc = 0x9041d8; continue; } // 9040f1: jle 0x9041d8
        pc = 0x9040f7; continue;
      case 0x9040f7:
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 9040f7: or ebx, 0xffffffff
        pc = 0x9040fa; continue;
      case 0x9040fa:
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 9040fa: mov eax, dword ptr [esi + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9040fd: test eax, eax
        if (R.zf) { pc = 0x9041b5; continue; } // 9040ff: je 0x9041b5
        pc = 0x904105; continue;
      case 0x904105:
        R.push((R.esi >>> 0)); // 904105: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 904106: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 90410b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90410e: test eax, eax
        if (!R.zf) { pc = 0x9041b5; continue; } // 904110: jne 0x9041b5
        pc = 0x904116; continue;
      case 0x904116:
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 904116: mov eax, dword ptr [esi + 0x53]
        R.eax = (R.m.u32(((R.eax + 0x71) | 0) >>> 0)) | 0; // 904119: mov eax, dword ptr [eax + 0x71]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90411c: test eax, eax
        if (R.zf) { pc = 0x9041b5; continue; } // 90411e: je 0x9041b5
        pc = 0x904124; continue;
      case 0x904124:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 904124: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 904126: mov eax, dword ptr [0x9cfa10]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 90412b: cmp ecx, eax
        if (!R.zf) { pc = 0x9041b5; continue; } // 90412d: jne 0x9041b5
        pc = 0x904133; continue;
      case 0x904133:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 904133: mov eax, dword ptr [esi]
        R.m.w32(((R.esi + 0x1db) | 0) >>> 0, (R.ebx >>> 0)); // 904135: mov dword ptr [esi + 0x1db], ebx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 90413b: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((0xae2d14) | 0) >>> 0)) | 0; // 90413e: mov eax, dword ptr [0xae2d14]
        R.m.w32(((R.eax + R.edx * 2) | 0) >>> 0, (R.ebx >>> 0)); // 904143: mov dword ptr [eax + edx*2], ebx
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 904146: movsx eax, bp
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 904149: lea ecx, [eax + eax*2]
        R.ecx = (((R.edi + R.ecx * 4) | 0)) | 0; // 90414c: lea ecx, [edi + ecx*4]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.esi >>> 0)); // 90414f: mov dword ptr [ecx], esi
        R.edx = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 904151: mov edx, dword ptr [esi + 0x53]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 904154: mov eax, dword ptr [edx]
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 904156: mov dword ptr [ecx + 4], eax
        R.eax = (0x10624dd3) | 0; // 904159: mov eax, 0x10624dd3
        R.edx = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 90415e: movsx edx, word ptr [esi + 0x80]
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 904165: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 904167: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 90416a: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 90416c: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 90416f: add edx, eax
        R.m.w8(((R.ecx + 0x8) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 904171: mov byte ptr [ecx + 8], dl
        R.eax = (R.m.u32(((R.esi + 0x5b) | 0) >>> 0)) | 0; // 904174: mov eax, dword ptr [esi + 0x5b]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 904177: test eax, eax
        if (R.zf) { pc = 0x9041ac; continue; } // 904179: je 0x9041ac
        pc = 0x90417b; continue;
      case 0x90417b:
        R.edx = ((R.eax >>> 0)) | 0; // 90417b: mov edx, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 90417d: mov ax, word ptr [edx + 0x69]
        R.m.w16(((R.ecx + 0x9) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 904181: mov word ptr [ecx + 9], ax
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x5f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 904185: mov dl, byte ptr [esi + 0x5f]
        R.m.w8(((R.ecx + 0xb) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 904188: mov byte ptr [ecx + 0xb], dl
        R.eax = (R.m.u32(((R.esi + 0x5b) | 0) >>> 0)) | 0; // 90418b: mov eax, dword ptr [esi + 0x5b]
        R.eax = (R.m.u32(((R.eax + 0x5d) | 0) >>> 0)) | 0; // 90418e: mov eax, dword ptr [eax + 0x5d]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 904191: test eax, eax
        if (R.zf) { pc = 0x90419f; continue; } // 904193: je 0x90419f
        pc = 0x904195; continue;
      case 0x904195:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 904195: mov cl, byte ptr [eax + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 90419b: test cl, cl
        if (!R.zf) { pc = 0x9041b4; continue; } // 90419d: jne 0x9041b4
        pc = 0x90419f; continue;
      case 0x90419f:
        R.m.w32(((R.esi + 0x5b) | 0) >>> 0, 0x0); // 90419f: mov dword ptr [esi + 0x5b], 0
        R.m.w8(((R.esi + 0x5f) | 0) >>> 0, 0x0); // 9041a6: mov byte ptr [esi + 0x5f], 0
        pc = 0x9041b4; continue; // 9041aa: jmp 0x9041b4
      case 0x9041ac:
        R.m.w16(((R.ecx + 0x9) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 9041ac: mov word ptr [ecx + 9], bx
        R.m.w8(((R.ecx + 0xb) | 0) >>> 0, 0x7f); // 9041b0: mov byte ptr [ecx + 0xb], 0x7f
        pc = 0x9041b4; continue;
      case 0x9041b4:
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 9041b4: inc ebp
        pc = 0x9041b5; continue;
      case 0x9041b5:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 9041b5: mov eax, dword ptr [esp + 0x10]
        R.esi = (R.add((R.esi >>> 0), 0x245, 32)) | 0; // 9041b9: add esi, 0x245
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 9041bf: inc eax
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 9041c0: movsx ecx, ax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 9041c3: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 9041c7: mov eax, dword ptr [0xae235c]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 9041cc: cmp ecx, eax
        if (R.cL) { pc = 0x9040fa; continue; } // 9041ce: jl 0x9040fa
        pc = 0x9041d4; continue;
      case 0x9041d4:
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 9041d4: mov ebx, dword ptr [esp + 0x14]
        pc = 0x9041d8; continue;
      case 0x9041d8:
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 9041d8: movsx edx, bp
        R.push(0x905ce0); // 9041db: push 0x905ce0
        R.push(0xc); // 9041e0: push 0xc
        R.push((R.edx >>> 0)); // 9041e2: push edx
        R.push((R.edi >>> 0)); // 9041e3: push edi
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 9041e4: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 9041e9: add esp, 0x10
        R.sub(R.m.u16(((R.ebx + 0x439) | 0) >>> 0), 0x7d1, 16); // 9041ec: cmp word ptr [ebx + 0x439], 0x7d1
        R.esi = (R.pop()) | 0; // 9041f5: pop esi
        if (!R.zf) { pc = 0x904201; continue; } // 9041f6: jne 0x904201
        pc = 0x9041f8; continue;
      case 0x9041f8:
        R.push((R.ebp >>> 0)); // 9041f8: push ebp
        R.push((R.edi >>> 0)); // 9041f9: push edi
        R.ecx = ((R.ebx >>> 0)) | 0; // 9041fa: mov ecx, ebx
        R.call(0x9059e0, { n: 2, thisEcx: true, calleeClean: true }); // 9041fc: call 0x9059e0
        pc = 0x904201; continue;
      case 0x904201:
        R.eax = ((R.eax & 0xffff0000) | (((((R.ebp >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 904201: mov ax, bp
        R.edi = (R.pop()) | 0; // 904204: pop edi
        R.ebp = (R.pop()) | 0; // 904205: pop ebp
        R.ebx = (R.pop()) | 0; // 904206: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 904207: add esp, 0x208
        return R.ret(1); // 90420d: ret 4
      default: throw new Error(`f_904040: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
