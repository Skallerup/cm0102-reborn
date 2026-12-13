// 0x574e60 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 48ece0=4tc, 4afbd0=3, 599e00=4tc, 5a0590=1tc, 5e8290=9, 6826d0=1tc, 6830b0=3c, 6831a0=3c, 90d130=0, 944c9f=0, 944cff=6t, 944e46=1, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_574e60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x574e60;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x574e60:
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 574e60: mov eax, dword ptr [0xadadfc]
        R.edx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 574e65: mov edx, dword ptr [0xae235c]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 574e6b: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 574e71: push ebx
        R.ebx = ((R.ecx >>> 0)) | 0; // 574e72: mov ebx, ecx
        R.ecx = (R.m.u32(((0x9cf5c8) | 0) >>> 0)) | 0; // 574e74: mov ecx, dword ptr [0x9cf5c8]
        R.push((R.ebp >>> 0)); // 574e7a: push ebp
        R.push((R.esi >>> 0)); // 574e7b: push esi
        R.push((R.edi >>> 0)); // 574e7c: push edi
        R.esi = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 574e7d: mov esi, dword ptr [eax + ecx*4]
        R.eax = (((R.edx * 4) | 0)) | 0; // 574e80: lea eax, [edx*4]
        R.push((R.eax >>> 0)); // 574e87: push eax
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 574e88: xor edi, edi
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 574e8a: call 0x944e46
        R.ebp = ((R.eax >>> 0)) | 0; // 574e8f: mov ebp, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 574e91: add esp, 4
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 574e94: test ebp, ebp
        if (!R.zf) { pc = 0x574ec8; continue; } // 574e96: jne 0x574ec8
        pc = 0x574e98; continue;
      case 0x574e98:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 574e98: lea ecx, [esp + 0x10]
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 574e9c: lea edx, [esp + 0x110]
        R.push((R.ecx >>> 0)); // 574ea3: push ecx
        R.push((R.edx >>> 0)); // 574ea4: push edx
        R.push((R.eax >>> 0)); // 574ea5: push eax
        R.push((R.eax >>> 0)); // 574ea6: push eax
        R.push(0x9c43b0); // 574ea7: push 0x9c43b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 574eac: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 574eb1: add esp, 0x14
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 574eb4: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 574eb8: lea ecx, [esp + 0x110]
        R.push(0x2a9); // 574ebf: push 0x2a9
        R.push((R.eax >>> 0)); // 574ec4: push eax
        R.push((R.ecx >>> 0)); // 574ec5: push ecx
        pc = 0x574f3e; continue; // 574ec6: jmp 0x574f3e
      case 0x574ec8:
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 574ec8: mov ecx, dword ptr [0xae235c]
        R.eax = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 574ece: mov eax, dword ptr [0xae23b4]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 574ed3: xor edx, edx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 574ed5: test ecx, ecx
        if (R.cLE) { pc = 0x574f08; continue; } // 574ed7: jle 0x574f08
        pc = 0x574ed9; continue;
      case 0x574ed9:
        R.ecx = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 574ed9: mov ecx, dword ptr [eax + 0x57]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 574edc: test ecx, ecx
        if (R.zf) { pc = 0x574ef2; continue; } // 574ede: je 0x574ef2
        pc = 0x574ee0; continue;
      case 0x574ee0:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 574ee0: mov ecx, dword ptr [ecx]
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf69c) | 0) >>> 0), 32); // 574ee2: cmp ecx, dword ptr [0x9cf69c]
        if (!R.zf) { pc = 0x574ef2; continue; } // 574ee8: jne 0x574ef2
        pc = 0x574eea; continue;
      case 0x574eea:
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 574eea: movsx ecx, di
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 574eed: inc edi
        R.m.w32(((R.ebp + R.ecx * 4) | 0) >>> 0, (R.eax >>> 0)); // 574eee: mov dword ptr [ebp + ecx*4], eax
        pc = 0x574ef2; continue;
      case 0x574ef2:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 574ef2: inc edx
        R.eax = (R.add((R.eax >>> 0), 0x245, 32)) | 0; // 574ef3: add eax, 0x245
        R.ecx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 574ef8: movsx ecx, dx
        R.sub((R.ecx >>> 0), R.m.u32(((0xae235c) | 0) >>> 0), 32); // 574efb: cmp ecx, dword ptr [0xae235c]
        if (R.cL) { pc = 0x574ed9; continue; } // 574f01: jl 0x574ed9
        pc = 0x574f03; continue;
      case 0x574f03:
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 574f03: test di, di
        if (!R.zf) { pc = 0x574f7c; continue; } // 574f06: jne 0x574f7c
        pc = 0x574f08; continue;
      case 0x574f08:
        R.push((R.ebp >>> 0)); // 574f08: push ebp
        R.call(0x9452ca, { n: 0, thisEcx: true, calleeClean: false }); // 574f09: call 0x9452ca
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 574f0e: lea edx, [esp + 0x114]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 574f15: lea eax, [esp + 0x14]
        R.push((R.edx >>> 0)); // 574f19: push edx
        R.push((R.eax >>> 0)); // 574f1a: push eax
        R.push(0x0); // 574f1b: push 0
        R.push(0x0); // 574f1d: push 0
        R.push(0x9c43b0); // 574f1f: push 0x9c43b0
        R.call(0x944cff, { n: 6, thisEcx: true, calleeClean: false }); // 574f24: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 574f29: add esp, 0x18
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 574f2c: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 574f33: lea edx, [esp + 0x10]
        R.push(0x2be); // 574f37: push 0x2be
        R.push((R.ecx >>> 0)); // 574f3c: push ecx
        R.push((R.edx >>> 0)); // 574f3d: push edx
        pc = 0x574f3e; continue;
      case 0x574f3e:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 574f3e: call 0x90d130
        R.push((R.eax >>> 0)); // 574f43: push eax
        R.push(0x9870e8); // 574f44: push 0x9870e8
        R.push(0xae24d0); // 574f49: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 574f4e: call 0x944c9f
        R.push(0x0); // 574f53: push 0
        R.push(0xae24d0); // 574f55: push 0xae24d0
        R.push(0x9870e0); // 574f5a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 574f5f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 574f64: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 574f67: mov dword ptr [0xb67a34], 0
        R.edi = (R.pop()) | 0; // 574f71: pop edi
        R.esi = (R.pop()) | 0; // 574f72: pop esi
        R.ebp = (R.pop()) | 0; // 574f73: pop ebp
        R.ebx = (R.pop()) | 0; // 574f74: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 574f75: add esp, 0x200
        return R.ret(0); // 574f7b: ret 
      case 0x574f7c:
        R.push(0x1); // 574f7c: push 1
        R.push((R.edi >>> 0)); // 574f7e: push edi
        R.push((R.ebp >>> 0)); // 574f7f: push ebp
        R.call(0x4afbd0, { n: 3, thisEcx: false, calleeClean: false }); // 574f80: call 0x4afbd0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0xe2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 574f85: mov ax, word ptr [esi + 0xe2]
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 574f8c: mov edx, dword ptr [esi + 4]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0xe4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 574f8f: mov cx, word ptr [esi + 0xe4]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 574f96: add esp, 0xc
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 574f99: mov edx, dword ptr [edx]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 574f9b: movsx eax, ax
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 574f9e: movsx ecx, cx
        R.push(0x1); // 574fa1: push 1
        R.push((R.edx >>> 0)); // 574fa3: push edx
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 574fa4: mov edx, dword ptr [ebp]
        R.push((R.eax >>> 0)); // 574fa7: push eax
        R.push((R.ecx >>> 0)); // 574fa8: push ecx
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 574fa9: mov ecx, dword ptr [0xae2a38]
        R.push((R.edx >>> 0)); // 574faf: push edx
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 574fb0: call 0x5a0590
        R.ecx = ((R.eax >>> 0)) | 0; // 574fb5: mov ecx, eax
        R.call(0x599e00, { n: 4, thisEcx: true, calleeClean: true }); // 574fb7: call 0x599e00
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 574fbc: test al, al
        if (!R.zf) { pc = 0x57500d; continue; } // 574fbe: jne 0x57500d
        pc = 0x574fc0; continue;
      case 0x574fc0:
        R.eax = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 574fc0: movsx eax, word ptr [esi + 0x3e]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 574fc4: dec eax
        R.ecx = ((R.esi >>> 0)) | 0; // 574fc5: mov ecx, esi
        R.push((R.eax >>> 0)); // 574fc7: push eax
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 574fc8: call 0x6826d0
        R.m.w8(((R.eax + 0x37) | 0) >>> 0, 0xfe); // 574fcd: mov byte ptr [eax + 0x37], 0xfe
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 574fd1: mov ecx, dword ptr [ebp]
        R.eax = (R.m.u32(((0x9cf69c) | 0) >>> 0)) | 0; // 574fd4: mov eax, dword ptr [0x9cf69c]
        R.push(0x2); // 574fd9: push 2
        R.push(0x0); // 574fdb: push 0
        R.push((R.ecx >>> 0)); // 574fdd: push ecx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 574fde: lea ecx, [eax + eax*2]
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 574fe1: lea edx, [ecx + ecx*8]
        R.ecx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 574fe4: mov ecx, dword ptr [0xae23d0]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 574fea: shl edx, 2
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 574fed: sub edx, eax
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 574fef: add edx, ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 574ff1: mov ecx, esi
        R.push((R.edx >>> 0)); // 574ff3: push edx
        R.call(0x48ece0, { n: 4, thisEcx: true, calleeClean: true }); // 574ff4: call 0x48ece0
        R.push((R.ebp >>> 0)); // 574ff9: push ebp
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 574ffa: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 574fff: add esp, 4
        R.edi = (R.pop()) | 0; // 575002: pop edi
        R.esi = (R.pop()) | 0; // 575003: pop esi
        R.ebp = (R.pop()) | 0; // 575004: pop ebp
        R.ebx = (R.pop()) | 0; // 575005: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 575006: add esp, 0x200
        return R.ret(0); // 57500c: ret 
      case 0x57500d:
        R.eax = (R.m.u32(((0x9cf5c8) | 0) >>> 0)) | 0; // 57500d: mov eax, dword ptr [0x9cf5c8]
        R.edi = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 575012: mov edi, dword ptr [0xae23d0]
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 575018: mov edx, dword ptr [ebp]
        R.push(0x1); // 57501b: push 1
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 57501d: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 575020: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 575023: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 575026: sub ecx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 575028: add ecx, edi
        R.push((R.ecx >>> 0)); // 57502a: push ecx
        R.push((R.edx >>> 0)); // 57502b: push edx
        R.ecx = ((R.ebx >>> 0)) | 0; // 57502c: mov ecx, ebx
        R.call(0x6830b0, { n: 3, thisEcx: false, calleeClean: true }); // 57502e: call 0x6830b0
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 575033: xor edi, edi
        R.sub(R.m.u16(((R.esi + 0x3e) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 575035: cmp word ptr [esi + 0x3e], di
        if (R.cLE) { pc = 0x57507e; continue; } // 575039: jle 0x57507e
        pc = 0x57503b; continue;
      case 0x57503b:
        R.push((R.edi >>> 0)); // 57503b: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 57503c: mov ecx, esi
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 57503e: call 0x6826d0
        R.sub(R.m.u8(((R.eax + 0x37) | 0) >>> 0), 0x3, 8); // 575043: cmp byte ptr [eax + 0x37], 3
        if (!R.zf) { pc = 0x575075; continue; } // 575047: jne 0x575075
        pc = 0x575049; continue;
      case 0x575049:
        R.eax = (R.m.u32(((0x9cf69c) | 0) >>> 0)) | 0; // 575049: mov eax, dword ptr [0x9cf69c]
        R.push(0x1); // 57504e: push 1
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 575050: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 575053: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 575056: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 575059: sub ecx, eax
        R.eax = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 57505b: mov eax, dword ptr [0xae23d0]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 575060: add ecx, eax
        R.push((R.ecx >>> 0)); // 575062: push ecx
        R.push((R.edi >>> 0)); // 575063: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 575064: mov ecx, esi
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 575066: call 0x6826d0
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 57506b: mov edx, dword ptr [eax]
        R.ecx = ((R.ebx >>> 0)) | 0; // 57506d: mov ecx, ebx
        R.push((R.edx >>> 0)); // 57506f: push edx
        R.call(0x6831a0, { n: 3, thisEcx: false, calleeClean: true }); // 575070: call 0x6831a0
        pc = 0x575075; continue;
      case 0x575075:
        R.eax = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 575075: movsx eax, word ptr [esi + 0x3e]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 575079: inc edi
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 57507a: cmp edi, eax
        if (R.cL) { pc = 0x57503b; continue; } // 57507c: jl 0x57503b
        pc = 0x57507e; continue;
      case 0x57507e:
        R.push((R.ebp >>> 0)); // 57507e: push ebp
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 57507f: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 575084: add esp, 4
        R.edi = (R.pop()) | 0; // 575087: pop edi
        R.esi = (R.pop()) | 0; // 575088: pop esi
        R.ebp = (R.pop()) | 0; // 575089: pop ebp
        R.ebx = (R.pop()) | 0; // 57508a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 57508b: add esp, 0x200
        return R.ret(0); // 575091: ret 
      default: throw new Error(`f_574e60: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
