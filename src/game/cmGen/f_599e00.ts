// 0x599e00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b900=1, 5a0410=3c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_599e00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x599e00;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x599e00:
        R.esp = (R.sub((R.esp >>> 0), 0x14, 32)) | 0; // 599e00: sub esp, 0x14
        R.push((R.ebx >>> 0)); // 599e03: push ebx
        R.push((R.ebp >>> 0)); // 599e04: push ebp
        R.push((R.esi >>> 0)); // 599e05: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 599e06: mov esi, ecx
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 599e08: mov edx, dword ptr [0xae23b4]
        R.push((R.edi >>> 0)); // 599e0e: push edi
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 599e0f: mov eax, dword ptr [esi + 8]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 599e12: xor ebp, ebp
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 599e14: add edx, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 599e16: mov dword ptr [esp + 0x10], ebp
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 599e1a: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 599e1d: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 599e20: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 599e22: lea eax, [edx + ecx*4]
        R.push((R.eax >>> 0)); // 599e25: push eax
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 599e26: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 599e2b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 599e2e: test eax, eax
        if (R.zf) { pc = 0x599e3e; continue; } // 599e30: je 0x599e3e
        pc = 0x599e32; continue;
      case 0x599e32:
        R.edi = (R.pop()) | 0; // 599e32: pop edi
        R.esi = (R.pop()) | 0; // 599e33: pop esi
        R.ebp = (R.pop()) | 0; // 599e34: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 599e35: xor al, al
        R.ebx = (R.pop()) | 0; // 599e37: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 599e38: add esp, 0x14
        return R.ret(4); // 599e3b: ret 0x10
      case 0x599e3e:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 599e3e: mov eax, dword ptr [esi + 8]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 599e41: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 599e47: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 599e49: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 599e4c: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 599e4f: add ecx, eax
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4 + 0x69) | 0) >>> 0)) | 0; // 599e51: mov ecx, dword ptr [edx + ecx*4 + 0x69]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 599e55: test ecx, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 599e57: mov dword ptr [esp + 0x14], ecx
        if (!R.zf) { pc = 0x599e69; continue; } // 599e5b: jne 0x599e69
        pc = 0x599e5d; continue;
      case 0x599e5d:
        R.edi = (R.pop()) | 0; // 599e5d: pop edi
        R.esi = (R.pop()) | 0; // 599e5e: pop esi
        R.ebp = (R.pop()) | 0; // 599e5f: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 599e60: xor al, al
        R.ebx = (R.pop()) | 0; // 599e62: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 599e63: add esp, 0x14
        return R.ret(4); // 599e66: ret 0x10
      case 0x599e69:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 599e69: mov eax, dword ptr [esp + 0x28]
        R.edx = (R.m.u32(((R.ecx + 0x40) | 0) >>> 0)) | 0; // 599e6d: mov edx, dword ptr [ecx + 0x40]
        R.edi = ((R.eax >>> 0)) | 0; // 599e70: mov edi, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 599e72: mov dword ptr [esp + 0x1c], edx
        R.edi = (R.sub((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 599e76: sub edi, edx
        if (!R.sf) { pc = 0x599e7c; continue; } // 599e78: jns 0x599e7c
        pc = 0x599e7a; continue;
      case 0x599e7a:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 599e7a: xor edi, edi
        pc = 0x599e7c; continue;
      case 0x599e7c:
        R.ebx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 599e7c: mov ebx, dword ptr [esp + 0x2c]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 599e80: cmp eax, ebx
        if (!R.zf) { pc = 0x599ef2; continue; } // 599e82: jne 0x599ef2
        pc = 0x599e84; continue;
      case 0x599e84:
        R.eax = (R.m.u32(((R.ecx + 0x3c) | 0) >>> 0)) | 0; // 599e84: mov eax, dword ptr [ecx + 0x3c]
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 599e87: mov edx, dword ptr [esp + 0x28]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 599e8b: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 599e8d: cmp eax, edx
        if (R.cLE) { pc = 0x599eff; continue; } // 599e8f: jle 0x599eff
        pc = 0x599e91; continue;
      case 0x599e91:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 599e91: mov edx, dword ptr [esp + 0x1c]
        R.ecx = ((R.eax >>> 0)) | 0; // 599e95: mov ecx, eax
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 599e97: sub ecx, edx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 599e99: test ecx, ecx
        if (R.cLE) { pc = 0x599e9f; continue; } // 599e9b: jle 0x599e9f
        pc = 0x599e9d; continue;
      case 0x599e9d:
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 599e9d: add edi, ecx
        pc = 0x599e9f; continue;
      case 0x599e9f:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 599e9f: mov ecx, dword ptr [esp + 0x14]
        pc = 0x599ea3; continue;
      case 0x599ea3:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 599ea3: test edi, edi
        if (!R.zf) { pc = 0x599eaf; continue; } // 599ea5: jne 0x599eaf
        pc = 0x599ea7; continue;
      case 0x599ea7:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 599ea7: test ebx, ebx
        if (R.zf) { pc = 0x59a356; continue; } // 599ea9: je 0x59a356
        pc = 0x599eaf; continue;
      case 0x599eaf:
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 599eaf: cmp edi, edx
        if (R.cLE) { pc = 0x599ed3; continue; } // 599eb1: jle 0x599ed3
        pc = 0x599eb3; continue;
      case 0x599eb3:
        R.ecx = ((R.eax >>> 0)) | 0; // 599eb3: mov ecx, eax
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 599eb5: sub ecx, edx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 599eb7: test ecx, ecx
        if (R.cLE) { pc = 0x599ecf; continue; } // 599eb9: jle 0x599ecf
        pc = 0x599ebb; continue;
      case 0x599ebb:
        R.ebp = ((R.edi >>> 0)) | 0; // 599ebb: mov ebp, edi
        R.ebp = (R.sub((R.ebp >>> 0), (R.edx >>> 0), 32)) | 0; // 599ebd: sub ebp, edx
        R.sub((R.ebp >>> 0), (R.ecx >>> 0), 32); // 599ebf: cmp ebp, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 599ec1: mov dword ptr [esp + 0x10], ebp
        if (R.cL) { pc = 0x599ecb; continue; } // 599ec5: jl 0x599ecb
        pc = 0x599ec7; continue;
      case 0x599ec7:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 599ec7: mov dword ptr [esp + 0x10], ecx
        pc = 0x599ecb; continue;
      case 0x599ecb:
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 599ecb: mov ebp, dword ptr [esp + 0x10]
        pc = 0x599ecf; continue;
      case 0x599ecf:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 599ecf: mov ecx, dword ptr [esp + 0x14]
        pc = 0x599ed3; continue;
      case 0x599ed3:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 599ed3: mov dl, byte ptr [esp + 0x34]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 599ed7: test dl, dl
        if (R.zf) { pc = 0x59a241; continue; } // 599ed9: je 0x59a241
        pc = 0x599edf; continue;
      case 0x599edf:
        R.sub((R.eax >>> 0), 0x1d4c0, 32); // 599edf: cmp eax, 0x1d4c0
        if (R.cLE) { pc = 0x599f05; continue; } // 599ee4: jle 0x599f05
        pc = 0x599ee6; continue;
      case 0x599ee6:
        R.edi = (R.pop()) | 0; // 599ee6: pop edi
        R.esi = (R.pop()) | 0; // 599ee7: pop esi
        R.ebp = (R.pop()) | 0; // 599ee8: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 599ee9: xor al, al
        R.ebx = (R.pop()) | 0; // 599eeb: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 599eec: add esp, 0x14
        return R.ret(4); // 599eef: ret 0x10
      case 0x599ef2:
        R.eax = (R.m.u32(((R.ecx + 0x3c) | 0) >>> 0)) | 0; // 599ef2: mov eax, dword ptr [ecx + 0x3c]
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 599ef5: sub ebx, eax
        R.ebx = (R.sub((R.ebx >>> 0), (R.edi >>> 0), 32)) | 0; // 599ef7: sub ebx, edi
        if (!R.sf) { pc = 0x599ea3; continue; } // 599ef9: jns 0x599ea3
        pc = 0x599efb; continue;
      case 0x599efb:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 599efb: xor ebx, ebx
        pc = 0x599ea3; continue; // 599efd: jmp 0x599ea3
      case 0x599eff:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 599eff: mov edx, dword ptr [esp + 0x1c]
        pc = 0x599ea3; continue; // 599f03: jmp 0x599ea3
      case 0x599f05:
        R.edx = (R.m.u32(((R.ecx + 0x44) | 0) >>> 0)) | 0; // 599f05: mov edx, dword ptr [ecx + 0x44]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 599f08: add eax, ebx
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 599f0a: add eax, edi
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 599f0c: cmp edx, eax
        if (!R.cL) { pc = 0x599f13; continue; } // 599f0e: jge 0x599f13
        pc = 0x599f10; continue;
      case 0x599f10:
        R.m.w32(((R.ecx + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 599f10: mov dword ptr [ecx + 0x44], eax
        pc = 0x599f13; continue;
      case 0x599f13:
        R.eax = (0x10624dd3) | 0; // 599f13: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.edi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 599f18: imul edi
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 599f1a: sar edx, 6
        R.eax = ((R.edx >>> 0)) | 0; // 599f1d: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 599f1f: shr eax, 0x1f
        R.eax = (((R.edx + R.eax + 0x1) | 0)) | 0; // 599f22: lea eax, [edx + eax + 1]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 599f26: lea ecx, [eax + eax*2]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 599f29: lea eax, [eax + ecx*8]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 599f2c: lea eax, [eax + eax*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 599f2f: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 599f32: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 599f35: add edx, edi
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 599f37: movsx eax, bp
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt(125); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 599f3a: imul edx, edx, 0x7d
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 599f3d: lea ecx, [eax + eax*2]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 599f40: lea eax, [eax + ecx*8]
        R.ecx = (((R.ebx + R.ebx * 2) | 0)) | 0; // 599f43: lea ecx, [ebx + ebx*2]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 599f46: lea eax, [eax + eax*2]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 599f49: add edx, eax
        R.eax = (((R.ebx + R.ecx * 8) | 0)) | 0; // 599f4b: lea eax, [ebx + ecx*8]
        R.ebp = (((R.edx + R.eax * 2) | 0)) | 0; // 599f4e: lea ebp, [edx + eax*2]
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 599f51: mov eax, dword ptr [esi + 8]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 599f54: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 599f5a: lea ecx, [eax + eax*8]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 599f5d: add edx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 599f5f: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 599f62: add ecx, eax
        R.eax = (R.m.u32(((R.edx + R.ecx * 4 + 0xbf) | 0) >>> 0)) | 0; // 599f64: mov eax, dword ptr [edx + ecx*4 + 0xbf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 599f6b: test eax, eax
        R.ecx = (((R.edx + R.ecx * 4) | 0)) | 0; // 599f6d: lea ecx, [edx + ecx*4]
        if (R.zf) { pc = 0x59a125; continue; } // 599f70: je 0x59a125
        pc = 0x599f76; continue;
      case 0x599f76:
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 599f76: mov eax, dword ptr [eax + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 599f79: test eax, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 599f7b: mov dword ptr [esp + 0x1c], eax
        if (R.zf) { pc = 0x59a125; continue; } // 599f7f: je 0x59a125
        pc = 0x599f85; continue;
      case 0x599f85:
        R.eax = ((R.ebp >>> 0)) | 0; // 599f85: mov eax, ebp
        R.edx = R.eax < 0 ? -1 : 0; // 599f87: cdq 
        R.sub((R.edx >>> 0), R.m.u32(((R.esi + 0x4) | 0) >>> 0), 32); // 599f88: cmp edx, dword ptr [esi + 4]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 599f8b: mov dword ptr [esp + 0x14], eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 599f8f: mov dword ptr [esp + 0x18], edx
        if (R.cL) { pc = 0x599fe0; continue; } // 599f93: jl 0x599fe0
        pc = 0x599f95; continue;
      case 0x599f95:
        if (!R.cLE) { pc = 0x599f9b; continue; } // 599f95: jg 0x599f9b
        pc = 0x599f97; continue;
      case 0x599f97:
        R.sub((R.eax >>> 0), R.m.u32(((R.esi) | 0) >>> 0), 32); // 599f97: cmp eax, dword ptr [esi]
        if (R.cf) { pc = 0x599fe0; continue; } // 599f99: jb 0x599fe0
        pc = 0x599f9b; continue;
      case 0x599f9b:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 599f9b: mov eax, dword ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 599f9f: mov al, byte ptr [eax + 0x20]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 599fa2: movsx edx, al
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 599fa5: mov byte ptr [esp + 0x34], al
        R.eax = (((R.edx + R.edx * 4) | 0)) | 0; // 599fa9: lea eax, [edx + edx*4]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 599fac: shl eax, 3
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 599faf: sub eax, edx
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 599fb1: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 599fb4: add eax, edx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 599fb6: lea eax, [eax + eax*4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 599fb9: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 599fbc: shl edx, 5
        R.sub((R.ebp >>> 0), (R.edx >>> 0), 32); // 599fbf: cmp ebp, edx
        if (R.cL) { pc = 0x599fe0; continue; } // 599fc1: jl 0x599fe0
        pc = 0x599fc3; continue;
      case 0x599fc3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 599fc3: mov al, byte ptr [esp + 0x34]
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 599fc7: cmp al, 0x14
        if (!R.cL) { pc = 0x599fd4; continue; } // 599fc9: jge 0x599fd4
        pc = 0x599fcb; continue;
      case 0x599fcb:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 599fcb: mov ecx, dword ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 599fcf: inc al
        R.m.w8(((R.ecx + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 599fd1: mov byte ptr [ecx + 0x20], al
        pc = 0x599fd4; continue;
      case 0x599fd4:
        R.edi = (R.pop()) | 0; // 599fd4: pop edi
        R.esi = (R.pop()) | 0; // 599fd5: pop esi
        R.ebp = (R.pop()) | 0; // 599fd6: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 599fd7: xor al, al
        R.ebx = (R.pop()) | 0; // 599fd9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 599fda: add esp, 0x14
        return R.ret(4); // 599fdd: ret 0x10
      case 0x599fe0:
        R.ecx = (R.m.u32(((R.ecx + 0x69) | 0) >>> 0)) | 0; // 599fe0: mov ecx, dword ptr [ecx + 0x69]
        R.edx = (((R.ebx + R.edi) | 0)) | 0; // 599fe3: lea edx, [ebx + edi]
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 599fe6: movsx eax, dx
        R.edx = (R.m.u32(((R.ecx + 0x3c) | 0) >>> 0)) | 0; // 599fe9: mov edx, dword ptr [ecx + 0x3c]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 599fec: add edx, eax
        R.m.w32(((R.ecx + 0x3c) | 0) >>> 0, (R.edx >>> 0)); // 599fee: mov dword ptr [ecx + 0x3c], edx
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 599ff1: mov eax, dword ptr [esi + 8]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 599ff4: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 599ffa: lea ecx, [eax + eax*8]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 599ffd: add edx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 599fff: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 59a002: add ecx, eax
        R.eax = (R.m.u32(((R.edx + R.ecx * 4 + 0x69) | 0) >>> 0)) | 0; // 59a004: mov eax, dword ptr [edx + ecx*4 + 0x69]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 59a008: mov ecx, dword ptr [esp + 0x10]
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 59a00c: add edi, ecx
        R.ecx = (R.m.u32(((R.eax + 0x40) | 0) >>> 0)) | 0; // 59a00e: mov ecx, dword ptr [eax + 0x40]
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 59a011: movsx edx, di
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 59a014: add ecx, edx
        R.m.w32(((R.eax + 0x40) | 0) >>> 0, (R.ecx >>> 0)); // 59a016: mov dword ptr [eax + 0x40], ecx
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 59a019: mov eax, dword ptr [esi + 8]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 59a01c: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 59a022: lea ecx, [eax + eax*8]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59a025: add edx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 59a027: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 59a02a: add ecx, eax
        R.eax = (R.m.u32(((R.edx + R.ecx * 4 + 0xbf) | 0) >>> 0)) | 0; // 59a02c: mov eax, dword ptr [edx + ecx*4 + 0xbf]
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 59a033: mov ecx, dword ptr [eax + 0x69]
        R.edx = (((R.m.u8(((R.ecx + 0x20) | 0) >>> 0)) << 24 >> 24)) | 0; // 59a036: movsx edx, byte ptr [ecx + 0x20]
        R.push((R.edx >>> 0)); // 59a03a: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 59a03b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 59a040: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59a043: test eax, eax
        if (!R.zf) { pc = 0x59a0d0; continue; } // 59a045: jne 0x59a0d0
        pc = 0x59a04b; continue;
      case 0x59a04b:
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 59a04b: mov edx, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 59a04e: mov ecx, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 59a052: mov eax, dword ptr [esi]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 59a054: cmp ecx, edx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 59a056: mov dword ptr [esp + 0x1c], eax
        if (R.cL) { pc = 0x59a0d0; continue; } // 59a05a: jl 0x59a0d0
        pc = 0x59a05c; continue;
      case 0x59a05c:
        if (!R.cLE) { pc = 0x59a064; continue; } // 59a05c: jg 0x59a064
        pc = 0x59a05e; continue;
      case 0x59a05e:
        R.sub(R.m.u32(((R.esp + 0x14) | 0) >>> 0), (R.eax >>> 0), 32); // 59a05e: cmp dword ptr [esp + 0x14], eax
        if (R.cBE) { pc = 0x59a0d0; continue; } // 59a062: jbe 0x59a0d0
        pc = 0x59a064; continue;
      case 0x59a064:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 59a064: mov eax, dword ptr [esi + 8]
        R.edi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 59a067: mov edi, dword ptr [0xae23b4]
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 59a06d: add edi, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 59a06f: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 59a072: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 59a075: add ecx, eax
        R.eax = (R.m.u32(((R.edi + R.ecx * 4 + 0xbf) | 0) >>> 0)) | 0; // 59a077: mov eax, dword ptr [edi + ecx*4 + 0xbf]
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 59a07e: mov ecx, dword ptr [eax + 0x69]
        R.ecx = (((R.m.u8(((R.ecx + 0x20) | 0) >>> 0)) << 24 >> 24)) | 0; // 59a081: movsx ecx, byte ptr [ecx + 0x20]
        R.eax = (((R.ecx + R.ecx * 4) | 0)) | 0; // 59a085: lea eax, [ecx + ecx*4]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 59a088: shl eax, 3
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 59a08b: sub eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 59a08d: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 59a090: add eax, ecx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59a092: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59a095: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 59a098: shl eax, 5
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 59a09b: cmp ebp, eax
        if (!R.cL) { pc = 0x59a0d0; continue; } // 59a09d: jge 0x59a0d0
        pc = 0x59a09f; continue;
      case 0x59a09f:
        R.eax = (R.m.u32(((R.esi + 0x154) | 0) >>> 0)) | 0; // 59a09f: mov eax, dword ptr [esi + 0x154]
        R.ecx = (R.m.u32(((R.esi + 0xb4) | 0) >>> 0)) | 0; // 59a0a5: mov ecx, dword ptr [esi + 0xb4]
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 59a0ab: mov edi, dword ptr [esp + 0x14]
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 59a0af: add eax, ebp
        R.ecx = (R.add((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 59a0b1: add ecx, ebp
        R.m.w32(((R.esi + 0x154) | 0) >>> 0, (R.eax >>> 0)); // 59a0b3: mov dword ptr [esi + 0x154], eax
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 59a0b9: mov eax, dword ptr [esp + 0x1c]
        R.m.w32(((R.esi + 0xb4) | 0) >>> 0, (R.ecx >>> 0)); // 59a0bd: mov dword ptr [esi + 0xb4], ecx
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 59a0c3: mov ecx, dword ptr [esp + 0x18]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 59a0c7: add eax, edi
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 59a0c9: adc edx, ecx
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 59a0cb: mov dword ptr [esi], eax
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 59a0cd: mov dword ptr [esi + 4], edx
        pc = 0x59a0d0; continue;
      case 0x59a0d0:
        R.eax = (R.m.u32(((R.esi + 0x8c) | 0) >>> 0)) | 0; // 59a0d0: mov eax, dword ptr [esi + 0x8c]
        R.edi = (R.m.u32(((R.esi + 0x12c) | 0) >>> 0)) | 0; // 59a0d6: mov edi, dword ptr [esi + 0x12c]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 59a0dc: mov ecx, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 59a0e0: mov edx, dword ptr [esi]
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 59a0e2: add eax, ebp
        R.edi = (R.add((R.edi >>> 0), (R.ebp >>> 0), 32)) | 0; // 59a0e4: add edi, ebp
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 59a0e6: sub edx, ecx
        R.m.w32(((R.esi + 0x8c) | 0) >>> 0, (R.eax >>> 0)); // 59a0e8: mov dword ptr [esi + 0x8c], eax
        R.m.w32(((R.esi) | 0) >>> 0, (R.edx >>> 0)); // 59a0ee: mov dword ptr [esi], edx
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 59a0f0: mov edx, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 59a0f4: mov ecx, dword ptr [esi + 4]
        R.m.w32(((R.esi + 0x12c) | 0) >>> 0, (R.edi >>> 0)); // 59a0f7: mov dword ptr [esi + 0x12c], edi
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 59a0fd: sbb ecx, edx
        R.sub(R.m.u16(((R.esp + 0x10) | 0) >>> 0), 0x0, 16); // 59a0ff: cmp word ptr [esp + 0x10], 0
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 59a105: mov dword ptr [esi + 4], ecx
        if (R.zf) { pc = 0x59a1f3; continue; } // 59a108: je 0x59a1f3
        pc = 0x59a10e; continue;
      case 0x59a10e:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 59a10e: test ebx, ebx
        if (!R.zf) { pc = 0x59a1f3; continue; } // 59a110: jne 0x59a1f3
        pc = 0x59a116; continue;
      case 0x59a116:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 59a116: mov eax, dword ptr [esp + 0x30]
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 59a11a: mov ecx, dword ptr [esi + 8]
        R.push((R.ebx >>> 0)); // 59a11d: push ebx
        R.push((R.eax >>> 0)); // 59a11e: push eax
        R.push((R.ecx >>> 0)); // 59a11f: push ecx
        pc = 0x59a1fe; continue; // 59a120: jmp 0x59a1fe
      case 0x59a125:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 59a125: mov ecx, dword ptr [esi + 4]
        R.eax = ((R.ebp >>> 0)) | 0; // 59a128: mov eax, ebp
        R.edx = R.eax < 0 ? -1 : 0; // 59a12a: cdq 
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 59a12b: cmp edx, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 59a12d: mov dword ptr [esp + 0x14], eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 59a131: mov dword ptr [esp + 0x18], edx
        if (R.cL) { pc = 0x59a15f; continue; } // 59a135: jl 0x59a15f
        pc = 0x59a137; continue;
      case 0x59a137:
        if (!R.cLE) { pc = 0x59a13d; continue; } // 59a137: jg 0x59a13d
        pc = 0x59a139; continue;
      case 0x59a139:
        R.sub((R.eax >>> 0), R.m.u32(((R.esi) | 0) >>> 0), 32); // 59a139: cmp eax, dword ptr [esi]
        if (R.cf) { pc = 0x59a15f; continue; } // 59a13b: jb 0x59a15f
        pc = 0x59a13d; continue;
      case 0x59a13d:
        R.sub((R.ebp >>> 0), 0xf4240, 32); // 59a13d: cmp ebp, 0xf4240
        if (R.cL) { pc = 0x59a15f; continue; } // 59a143: jl 0x59a15f
        pc = 0x59a145; continue;
      case 0x59a145:
        R.push(0x5); // 59a145: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 59a147: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 59a14c: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59a14f: test eax, eax
        if (R.zf) { pc = 0x59a15f; continue; } // 59a151: je 0x59a15f
        pc = 0x59a153; continue;
      case 0x59a153:
        R.edi = (R.pop()) | 0; // 59a153: pop edi
        R.esi = (R.pop()) | 0; // 59a154: pop esi
        R.ebp = (R.pop()) | 0; // 59a155: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 59a156: xor al, al
        R.ebx = (R.pop()) | 0; // 59a158: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 59a159: add esp, 0x14
        return R.ret(4); // 59a15c: ret 0x10
      case 0x59a15f:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 59a15f: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 59a162: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 59a168: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 59a16a: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 59a16d: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59a170: add edx, eax
        R.eax = (R.m.u32(((R.ecx + R.edx * 4 + 0x69) | 0) >>> 0)) | 0; // 59a172: mov eax, dword ptr [ecx + edx*4 + 0x69]
        R.edx = (((R.ebx + R.edi) | 0)) | 0; // 59a176: lea edx, [ebx + edi]
        R.ecx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 59a179: movsx ecx, dx
        R.edx = (R.m.u32(((R.eax + 0x3c) | 0) >>> 0)) | 0; // 59a17c: mov edx, dword ptr [eax + 0x3c]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 59a17f: add edx, ecx
        R.m.w32(((R.eax + 0x3c) | 0) >>> 0, (R.edx >>> 0)); // 59a181: mov dword ptr [eax + 0x3c], edx
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 59a184: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 59a187: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 59a18d: lea edx, [eax + eax*8]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 59a190: add ecx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 59a192: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59a195: add edx, eax
        R.eax = (R.m.u32(((R.ecx + R.edx * 4 + 0x69) | 0) >>> 0)) | 0; // 59a197: mov eax, dword ptr [ecx + edx*4 + 0x69]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 59a19b: mov ecx, dword ptr [esp + 0x10]
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 59a19f: add edi, ecx
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 59a1a1: movsx edx, di
        R.edi = (R.m.u32(((R.eax + 0x40) | 0) >>> 0)) | 0; // 59a1a4: mov edi, dword ptr [eax + 0x40]
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 59a1a7: add edi, edx
        R.m.w32(((R.eax + 0x40) | 0) >>> 0, (R.edi >>> 0)); // 59a1a9: mov dword ptr [eax + 0x40], edi
        R.eax = (R.m.u32(((R.esi + 0x12c) | 0) >>> 0)) | 0; // 59a1ac: mov eax, dword ptr [esi + 0x12c]
        R.edx = (R.m.u32(((R.esi + 0x8c) | 0) >>> 0)) | 0; // 59a1b2: mov edx, dword ptr [esi + 0x8c]
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 59a1b8: add eax, ebp
        R.edx = (R.add((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 59a1ba: add edx, ebp
        R.ebp = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 59a1bc: mov ebp, dword ptr [esi]
        R.m.w32(((R.esi + 0x12c) | 0) >>> 0, (R.eax >>> 0)); // 59a1be: mov dword ptr [esi + 0x12c], eax
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 59a1c4: mov eax, dword ptr [esp + 0x14]
        R.ebp = (R.sub((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 59a1c8: sub ebp, eax
        R.m.w32(((R.esi + 0x8c) | 0) >>> 0, (R.edx >>> 0)); // 59a1ca: mov dword ptr [esi + 0x8c], edx
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 59a1d0: mov edx, dword ptr [esp + 0x18]
        R.m.w32(((R.esi) | 0) >>> 0, (R.ebp >>> 0)); // 59a1d4: mov dword ptr [esi], ebp
        R.edi = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 59a1d6: mov edi, dword ptr [esi + 4]
        R.edi = (R.sub((R.edi >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 59a1d9: sbb edi, edx
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 59a1db: test cx, cx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.edi >>> 0)); // 59a1de: mov dword ptr [esi + 4], edi
        if (R.zf) { pc = 0x59a1f3; continue; } // 59a1e1: je 0x59a1f3
        pc = 0x59a1e3; continue;
      case 0x59a1e3:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 59a1e3: test ebx, ebx
        if (!R.zf) { pc = 0x59a1f3; continue; } // 59a1e5: jne 0x59a1f3
        pc = 0x59a1e7; continue;
      case 0x59a1e7:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 59a1e7: mov eax, dword ptr [esp + 0x30]
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 59a1eb: mov ecx, dword ptr [esi + 8]
        R.push((R.ebx >>> 0)); // 59a1ee: push ebx
        R.push((R.eax >>> 0)); // 59a1ef: push eax
        R.push((R.ecx >>> 0)); // 59a1f0: push ecx
        pc = 0x59a1fe; continue; // 59a1f1: jmp 0x59a1fe
      case 0x59a1f3:
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 59a1f3: mov edx, dword ptr [esp + 0x30]
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 59a1f7: mov eax, dword ptr [esi + 8]
        R.push(0x1); // 59a1fa: push 1
        R.push((R.edx >>> 0)); // 59a1fc: push edx
        R.push((R.eax >>> 0)); // 59a1fd: push eax
        pc = 0x59a1fe; continue;
      case 0x59a1fe:
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 59a1fe: mov ecx, dword ptr [0xae2a38]
        R.call(0x5a0410, { n: 3, thisEcx: false, calleeClean: true }); // 59a204: call 0x5a0410
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 59a209: mov ecx, dword ptr [esp + 0x2c]
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 59a20d: mov eax, dword ptr [esp + 0x28]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 59a211: cmp eax, ecx
        if (!R.zf) { pc = 0x59a356; continue; } // 59a213: jne 0x59a356
        pc = 0x59a219; continue;
      case 0x59a219:
        R.esi = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 59a219: mov esi, dword ptr [esi + 8]
        R.eax = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 59a21c: mov eax, dword ptr [0xae23b4]
        R.edi = (R.pop()) | 0; // 59a221: pop edi
        R.edx = (((R.esi + R.esi * 8) | 0)) | 0; // 59a222: lea edx, [esi + esi*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 59a225: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 59a228: add edx, esi
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 59a22a: add eax, esi
        R.esi = (R.pop()) | 0; // 59a22c: pop esi
        R.ebp = (R.pop()) | 0; // 59a22d: pop ebp
        R.eax = (R.m.u32(((R.eax + R.edx * 4 + 0x69) | 0) >>> 0)) | 0; // 59a22e: mov eax, dword ptr [eax + edx*4 + 0x69]
        R.ebx = (R.pop()) | 0; // 59a232: pop ebx
        R.ecx = (R.m.u32(((R.eax + 0x3c) | 0) >>> 0)) | 0; // 59a233: mov ecx, dword ptr [eax + 0x3c]
        R.m.w32(((R.eax + 0x40) | 0) >>> 0, (R.ecx >>> 0)); // 59a236: mov dword ptr [eax + 0x40], ecx
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 59a239: mov al, 1
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 59a23b: add esp, 0x14
        return R.ret(4); // 59a23e: ret 0x10
      case 0x59a241:
        R.edx = (R.m.u32(((R.ecx + 0x44) | 0) >>> 0)) | 0; // 59a241: mov edx, dword ptr [ecx + 0x44]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 59a244: add eax, ebx
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 59a246: add eax, edi
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 59a248: cmp edx, eax
        if (!R.cL) { pc = 0x59a24f; continue; } // 59a24a: jge 0x59a24f
        pc = 0x59a24c; continue;
      case 0x59a24c:
        R.m.w32(((R.ecx + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 59a24c: mov dword ptr [ecx + 0x44], eax
        pc = 0x59a24f; continue;
      case 0x59a24f:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 59a24f: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 59a252: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 59a258: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 59a25a: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 59a25d: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59a260: add edx, eax
        R.eax = (R.m.u32(((R.ecx + R.edx * 4 + 0x69) | 0) >>> 0)) | 0; // 59a262: mov eax, dword ptr [ecx + edx*4 + 0x69]
        R.edx = (((R.ebx + R.edi) | 0)) | 0; // 59a266: lea edx, [ebx + edi]
        R.ecx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 59a269: movsx ecx, dx
        R.edx = (R.m.u32(((R.eax + 0x3c) | 0) >>> 0)) | 0; // 59a26c: mov edx, dword ptr [eax + 0x3c]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 59a26f: add edx, ecx
        R.m.w32(((R.eax + 0x3c) | 0) >>> 0, (R.edx >>> 0)); // 59a271: mov dword ptr [eax + 0x3c], edx
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 59a274: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 59a277: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 59a27d: lea edx, [eax + eax*8]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 59a280: add ecx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 59a282: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59a285: add edx, eax
        R.eax = (R.m.u32(((R.ecx + R.edx * 4 + 0x69) | 0) >>> 0)) | 0; // 59a287: mov eax, dword ptr [ecx + edx*4 + 0x69]
        R.edx = (((R.edi + R.ebp) | 0)) | 0; // 59a28b: lea edx, [edi + ebp]
        R.ecx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 59a28e: movsx ecx, dx
        R.edx = (R.m.u32(((R.eax + 0x40) | 0) >>> 0)) | 0; // 59a291: mov edx, dword ptr [eax + 0x40]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 59a294: add edx, ecx
        R.m.w32(((R.eax + 0x40) | 0) >>> 0, (R.edx >>> 0)); // 59a296: mov dword ptr [eax + 0x40], edx
        R.eax = (0x10624dd3) | 0; // 59a299: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.edi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 59a29e: imul edi
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 59a2a0: sar edx, 6
        R.eax = ((R.edx >>> 0)) | 0; // 59a2a3: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 59a2a5: shr eax, 0x1f
        R.edx = (((R.edx + R.eax + 0x1) | 0)) | 0; // 59a2a8: lea edx, [edx + eax + 1]
        R.ecx = (((R.edx + R.edx * 2) | 0)) | 0; // 59a2ac: lea ecx, [edx + edx*2]
        R.eax = (((R.edx + R.ecx * 8) | 0)) | 0; // 59a2af: lea eax, [edx + ecx*8]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 59a2b2: lea eax, [eax + eax*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 59a2b5: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 59a2b8: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 59a2bb: add edx, edi
        R.edi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 59a2bd: mov edi, dword ptr [esi]
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 59a2bf: movsx eax, bp
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt(125); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 59a2c2: imul edx, edx, 0x7d
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 59a2c5: lea ecx, [eax + eax*2]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 59a2c8: lea eax, [eax + ecx*8]
        R.ecx = (((R.ebx + R.ebx * 2) | 0)) | 0; // 59a2cb: lea ecx, [ebx + ebx*2]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 59a2ce: lea eax, [eax + eax*2]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59a2d1: add edx, eax
        R.eax = (((R.ebx + R.ecx * 8) | 0)) | 0; // 59a2d3: lea eax, [ebx + ecx*8]
        R.ecx = (R.m.u32(((R.esi + 0x12c) | 0) >>> 0)) | 0; // 59a2d6: mov ecx, dword ptr [esi + 0x12c]
        R.eax = (((R.edx + R.eax * 2) | 0)) | 0; // 59a2dc: lea eax, [edx + eax*2]
        R.edx = (R.m.u32(((R.esi + 0x8c) | 0) >>> 0)) | 0; // 59a2df: mov edx, dword ptr [esi + 0x8c]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59a2e5: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 59a2e7: add ecx, eax
        R.m.w32(((R.esi + 0x8c) | 0) >>> 0, (R.edx >>> 0)); // 59a2e9: mov dword ptr [esi + 0x8c], edx
        R.m.w32(((R.esi + 0x12c) | 0) >>> 0, (R.ecx >>> 0)); // 59a2ef: mov dword ptr [esi + 0x12c], ecx
        R.edx = R.eax < 0 ? -1 : 0; // 59a2f5: cdq 
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 59a2f6: sub edi, eax
        R.m.w32(((R.esi) | 0) >>> 0, (R.edi >>> 0)); // 59a2f8: mov dword ptr [esi], edi
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 59a2fa: mov ecx, dword ptr [esi + 4]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 59a2fd: sbb ecx, edx
        R.logic(((R.ebp >>> 0) & 0xffff) & ((R.ebp >>> 0) & 0xffff), 16); // 59a2ff: test bp, bp
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 59a302: mov dword ptr [esi + 4], ecx
        if (R.zf) { pc = 0x59a317; continue; } // 59a305: je 0x59a317
        pc = 0x59a307; continue;
      case 0x59a307:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 59a307: test ebx, ebx
        if (!R.zf) { pc = 0x59a317; continue; } // 59a309: jne 0x59a317
        pc = 0x59a30b; continue;
      case 0x59a30b:
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 59a30b: mov ecx, dword ptr [esp + 0x30]
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 59a30f: mov edx, dword ptr [esi + 8]
        R.push((R.ebx >>> 0)); // 59a312: push ebx
        R.push((R.ecx >>> 0)); // 59a313: push ecx
        R.push((R.edx >>> 0)); // 59a314: push edx
        pc = 0x59a322; continue; // 59a315: jmp 0x59a322
      case 0x59a317:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 59a317: mov eax, dword ptr [esp + 0x30]
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 59a31b: mov ecx, dword ptr [esi + 8]
        R.push(0x1); // 59a31e: push 1
        R.push((R.eax >>> 0)); // 59a320: push eax
        R.push((R.ecx >>> 0)); // 59a321: push ecx
        pc = 0x59a322; continue;
      case 0x59a322:
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 59a322: mov ecx, dword ptr [0xae2a38]
        R.call(0x5a0410, { n: 3, thisEcx: false, calleeClean: true }); // 59a328: call 0x5a0410
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 59a32d: mov edx, dword ptr [esp + 0x2c]
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 59a331: mov eax, dword ptr [esp + 0x28]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 59a335: cmp eax, edx
        if (!R.zf) { pc = 0x59a356; continue; } // 59a337: jne 0x59a356
        pc = 0x59a339; continue;
      case 0x59a339:
        R.esi = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 59a339: mov esi, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 59a33c: mov ecx, dword ptr [0xae23b4]
        R.eax = (((R.esi + R.esi * 8) | 0)) | 0; // 59a342: lea eax, [esi + esi*8]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 59a345: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 59a348: add eax, esi
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 59a34a: add ecx, esi
        R.eax = (R.m.u32(((R.ecx + R.eax * 4 + 0x69) | 0) >>> 0)) | 0; // 59a34c: mov eax, dword ptr [ecx + eax*4 + 0x69]
        R.edx = (R.m.u32(((R.eax + 0x3c) | 0) >>> 0)) | 0; // 59a350: mov edx, dword ptr [eax + 0x3c]
        R.m.w32(((R.eax + 0x40) | 0) >>> 0, (R.edx >>> 0)); // 59a353: mov dword ptr [eax + 0x40], edx
        pc = 0x59a356; continue;
      case 0x59a356:
        R.edi = (R.pop()) | 0; // 59a356: pop edi
        R.esi = (R.pop()) | 0; // 59a357: pop esi
        R.ebp = (R.pop()) | 0; // 59a358: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 59a359: mov al, 1
        R.ebx = (R.pop()) | 0; // 59a35b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 59a35c: add esp, 0x14
        return R.ret(4); // 59a35f: ret 0x10
      default: throw new Error(`f_599e00: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
