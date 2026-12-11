// 0x915e40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 51f890=2tc, 549f70=4tc, 775070=2tc, 775220=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_915e40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x915e40;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x915e40:
        R.push(0xffffffff); // 915e40: push -1
        R.push(0x965868); // 915e42: push 0x965868
        R.eax = (0) | 0; // 915e47: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 915e4d: push eax
        /* fs */ // 915e4e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x10, 32)) | 0; // 915e55: sub esp, 0x10
        R.push((R.ebx >>> 0)); // 915e58: push ebx
        R.push((R.ebp >>> 0)); // 915e59: push ebp
        R.push((R.esi >>> 0)); // 915e5a: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 915e5b: mov esi, ecx
        R.push((R.edi >>> 0)); // 915e5d: push edi
        R.push(0xffffffff); // 915e5e: push -1
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 915e60: mov ax, word ptr [esi + 0x40]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 915e64: lea ecx, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 915e68: push eax
        R.push(0x0); // 915e69: push 0
        R.push(0xa); // 915e6b: push 0xa
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 915e6d: call 0x549f70
        R.ebp = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 915e72: mov ebp, dword ptr [esp + 0x30]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x0); // 915e76: mov dword ptr [esp + 0x28], 0
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 915e7e: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 915e81: mov ecx, dword ptr [ebp + 4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 915e84: mov dword ptr [esp + 0x10], eax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 915e88: mov dx, word ptr [esp + 0x12]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x1a) | 0) >>> 0), 16); // 915e8d: cmp dx, word ptr [esp + 0x1a]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 915e92: mov dword ptr [esp + 0x14], ecx
        if (!R.zf) { pc = 0x915fb7; continue; } // 915e96: jne 0x915fb7
        pc = 0x915e9c; continue;
      case 0x915e9c:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x18) | 0) >>> 0), 16); // 915e9c: cmp ax, word ptr [esp + 0x18]
        if (!R.zf) { pc = 0x915fb7; continue; } // 915ea1: jne 0x915fb7
        pc = 0x915ea7; continue;
      case 0x915ea7:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 915ea7: mov eax, dword ptr [esp + 0x34]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 915eab: test eax, eax
        if (R.zf) { pc = 0x915fb7; continue; } // 915ead: je 0x915fb7
        pc = 0x915eb3; continue;
      case 0x915eb3:
        R.ecx = (R.m.u32(((0x9cfa14) | 0) >>> 0)) | 0; // 915eb3: mov ecx, dword ptr [0x9cfa14]
        R.push(0x0); // 915eb9: push 0
        R.eax = ((R.ecx >>> 0)) | 0; // 915ebb: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 915ebd: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 915ec0: add eax, ecx
        R.ecx = (R.m.u32(((0xae23a4) | 0) >>> 0)) | 0; // 915ec2: mov ecx, dword ptr [0xae23a4]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 915ec8: lea eax, [eax + eax*2]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 915ecb: lea edx, [ecx + eax*2]
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 915ece: mov ecx, dword ptr [0xb74318]
        R.push((R.edx >>> 0)); // 915ed4: push edx
        R.call(0x775070, { n: 2, thisEcx: true, calleeClean: true }); // 915ed5: call 0x775070
        R.eax = (R.m.u32(((R.esi + 0xb6) | 0) >>> 0)) | 0; // 915eda: mov eax, dword ptr [esi + 0xb6]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 915ee0: xor edi, edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 915ee2: test eax, eax
        if (R.cLE) { pc = 0x915f16; continue; } // 915ee4: jle 0x915f16
        pc = 0x915ee6; continue;
      case 0x915ee6:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 915ee6: xor eax, eax
        pc = 0x915ee8; continue;
      case 0x915ee8:
        R.ecx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 915ee8: mov ecx, dword ptr [esi + 0xb2]
        R.eax = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 915eee: mov eax, dword ptr [ecx + eax*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 915ef1: test eax, eax
        if (R.zf) { pc = 0x915f08; continue; } // 915ef3: je 0x915f08
        pc = 0x915ef5; continue;
      case 0x915ef5:
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 915ef5: mov edx, dword ptr [esi + 4]
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 915ef8: mov eax, dword ptr [eax + 0x53]
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 915efb: mov ecx, dword ptr [0xb74318]
        R.push((R.edx >>> 0)); // 915f01: push edx
        R.push((R.eax >>> 0)); // 915f02: push eax
        R.call(0x775220, { n: 2, thisEcx: true, calleeClean: true }); // 915f03: call 0x775220
        pc = 0x915f08; continue;
      case 0x915f08:
        R.ecx = (R.m.u32(((R.esi + 0xb6) | 0) >>> 0)) | 0; // 915f08: mov ecx, dword ptr [esi + 0xb6]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 915f0e: inc edi
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 915f0f: movsx eax, di
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 915f12: cmp eax, ecx
        if (R.cL) { pc = 0x915ee8; continue; } // 915f14: jl 0x915ee8
        pc = 0x915f16; continue;
      case 0x915f16:
        R.eax = (R.m.u32(((R.esi + 0x30) | 0) >>> 0)) | 0; // 915f16: mov eax, dword ptr [esi + 0x30]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 915f19: or bl, 0xff
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 915f1c: cmp eax, -1
        if (R.cL) { pc = 0x915fb7; continue; } // 915f1f: jl 0x915fb7
        pc = 0x915f25; continue;
      case 0x915f25:
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 915f25: cmp bl, 0xff
        if (!R.zf) { pc = 0x915f5d; continue; } // 915f28: jne 0x915f5d
        pc = 0x915f2a; continue;
      case 0x915f2a:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 915f2a: xor edi, edi
        R.sub(R.m.u16(((R.esi + 0x3e) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 915f2c: cmp word ptr [esi + 0x3e], di
        if (R.cLE) { pc = 0x915fa3; continue; } // 915f30: jle 0x915fa3
        pc = 0x915f32; continue;
      case 0x915f32:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 915f32: mov ecx, dword ptr [esi + 4]
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 915f35: movsx eax, di
        R.push((R.ecx >>> 0)); // 915f38: push ecx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 915f39: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 915f3c: mov eax, dword ptr [esi + 0xa7]
        R.ecx = (R.m.u32(((R.eax + R.edx * 2) | 0) >>> 0)) | 0; // 915f42: mov ecx, dword ptr [eax + edx*2]
        R.edx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 915f45: mov edx, dword ptr [ecx + 0x53]
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 915f48: mov ecx, dword ptr [0xb74318]
        R.push((R.edx >>> 0)); // 915f4e: push edx
        R.call(0x775220, { n: 2, thisEcx: true, calleeClean: true }); // 915f4f: call 0x775220
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 915f54: inc edi
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 16); // 915f55: cmp di, word ptr [esi + 0x3e]
        if (R.cL) { pc = 0x915f32; continue; } // 915f59: jl 0x915f32
        pc = 0x915f5b; continue;
      case 0x915f5b:
        pc = 0x915fa3; continue; // 915f5b: jmp 0x915fa3
      case 0x915f5d:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 915f5d: mov ecx, dword ptr [esi + 0xc]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 915f60: xor edi, edi
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 915f62: movsx eax, bl
        R.ebp = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 915f65: mov ebp, dword ptr [ecx + eax*4]
        R.sub(R.m.u16(((R.ebp + 0x3e) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 915f68: cmp word ptr [ebp + 0x3e], di
        if (R.cLE) { pc = 0x915fa3; continue; } // 915f6c: jle 0x915fa3
        pc = 0x915f6e; continue;
      case 0x915f6e:
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 915f6e: mov edx, dword ptr [esi + 4]
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 915f71: movsx eax, di
        R.push((R.edx >>> 0)); // 915f74: push edx
        R.ecx = (((R.eax * 8) | 0)) | 0; // 915f75: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 915f7c: sub ecx, eax
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 915f7e: lea edx, [eax + ecx*4]
        R.ecx = (R.m.u32(((R.ebp + 0xb1) | 0) >>> 0)) | 0; // 915f81: mov ecx, dword ptr [ebp + 0xb1]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 915f87: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((R.eax + R.ecx) | 0) >>> 0)) | 0; // 915f8a: mov edx, dword ptr [eax + ecx]
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 915f8d: mov ecx, dword ptr [0xb74318]
        R.eax = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 915f93: mov eax, dword ptr [edx + 0x53]
        R.push((R.eax >>> 0)); // 915f96: push eax
        R.call(0x775220, { n: 2, thisEcx: true, calleeClean: true }); // 915f97: call 0x775220
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 915f9c: inc edi
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.ebp + 0x3e) | 0) >>> 0), 16); // 915f9d: cmp di, word ptr [ebp + 0x3e]
        if (R.cL) { pc = 0x915f6e; continue; } // 915fa1: jl 0x915f6e
        pc = 0x915fa3; continue;
      case 0x915fa3:
        R.eax = (R.m.u32(((R.esi + 0x30) | 0) >>> 0)) | 0; // 915fa3: mov eax, dword ptr [esi + 0x30]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 915fa6: inc bl
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 915fa8: movsx ecx, bl
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 915fab: cmp ecx, eax
        if (R.cLE) { pc = 0x915f25; continue; } // 915fad: jle 0x915f25
        pc = 0x915fb3; continue;
      case 0x915fb3:
        R.ebp = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 915fb3: mov ebp, dword ptr [esp + 0x30]
        pc = 0x915fb7; continue;
      case 0x915fb7:
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 915fb7: mov edx, dword ptr [esp + 0x34]
        R.ecx = ((R.esi >>> 0)) | 0; // 915fbb: mov ecx, esi
        R.push((R.edx >>> 0)); // 915fbd: push edx
        R.push((R.ebp >>> 0)); // 915fbe: push ebp
        R.call(0x51f890, { n: 2, thisEcx: true, calleeClean: true }); // 915fbf: call 0x51f890
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 915fc4: mov ecx, dword ptr [esp + 0x20]
        R.edi = (R.pop()) | 0; // 915fc8: pop edi
        R.esi = (R.pop()) | 0; // 915fc9: pop esi
        R.ebp = (R.pop()) | 0; // 915fca: pop ebp
        R.ebx = (R.pop()) | 0; // 915fcb: pop ebx
        /* fs */ // 915fcc: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 915fd3: add esp, 0x1c
        return R.ret(2); // 915fd6: ret 8
      default: throw new Error(`f_915e40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
