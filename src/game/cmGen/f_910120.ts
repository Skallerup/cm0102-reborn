// 0x910120 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_910120(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x910120;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x910120:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 910120: sub esp, 0x200
        R.push((R.esi >>> 0)); // 910126: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 910127: mov esi, ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xba) | 0) >>> 0)) & 0xff) << 0)) | 0; // 910129: mov al, byte ptr [esi + 0xba]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 91012f: test al, al
        if (!R.zf) { pc = 0x91013b; continue; } // 910131: jne 0x91013b
        pc = 0x910133; continue;
      case 0x910133:
        R.m.w16(((R.esi + 0x3e) | 0) >>> 0, 0x32); // 910133: mov word ptr [esi + 0x3e], 0x32
        pc = 0x91014d; continue; // 910139: jmp 0x91014d
      case 0x91013b:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 91013b: cmp al, 3
        if (!R.cL) { pc = 0x910147; continue; } // 91013d: jge 0x910147
        pc = 0x91013f; continue;
      case 0x91013f:
        R.m.w16(((R.esi + 0x3e) | 0) >>> 0, 0x30); // 91013f: mov word ptr [esi + 0x3e], 0x30
        pc = 0x91014d; continue; // 910145: jmp 0x91014d
      case 0x910147:
        R.m.w16(((R.esi + 0x3e) | 0) >>> 0, 0x2e); // 910147: mov word ptr [esi + 0x3e], 0x2e
        pc = 0x91014d; continue;
      case 0x91014d:
        R.eax = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 91014d: movsx eax, word ptr [esi + 0x3e]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 910151: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 910154: shl eax, 1
        R.push((R.eax >>> 0)); // 910156: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 910157: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 91015c: add esp, 4
        R.m.w32(((R.esi + 0xa7) | 0) >>> 0, (R.eax >>> 0)); // 91015f: mov dword ptr [esi + 0xa7], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 910165: test eax, eax
        if (!R.zf) { pc = 0x9101d5; continue; } // 910167: jne 0x9101d5
        pc = 0x910169; continue;
      case 0x910169:
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 910169: lea ecx, [esp + 4]
        R.edx = (((R.esp + 0x104) | 0)) | 0; // 91016d: lea edx, [esp + 0x104]
        R.push((R.ecx >>> 0)); // 910174: push ecx
        R.push((R.edx >>> 0)); // 910175: push edx
        R.push((R.eax >>> 0)); // 910176: push eax
        R.push((R.eax >>> 0)); // 910177: push eax
        R.push(0xad443c); // 910178: push 0xad443c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 91017d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 910182: add esp, 0x14
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 910185: lea eax, [esp + 4]
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 910189: lea ecx, [esp + 0x104]
        R.push(0x2c5); // 910190: push 0x2c5
        R.push((R.eax >>> 0)); // 910195: push eax
        R.push((R.ecx >>> 0)); // 910196: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 910197: call 0x90d130
        R.push((R.eax >>> 0)); // 91019c: push eax
        R.push(0x9870e8); // 91019d: push 0x9870e8
        R.push(0xae24d0); // 9101a2: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 9101a7: call 0x944c9f
        R.push(0x0); // 9101ac: push 0
        R.push(0xae24d0); // 9101ae: push 0xae24d0
        R.push(0x9870e0); // 9101b3: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 9101b8: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 9101bd: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 9101c0: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 9101ca: or eax, 0xffffffff
        R.esi = (R.pop()) | 0; // 9101cd: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 9101ce: add esp, 0x200
        return R.ret(0); // 9101d4: ret 
      case 0x9101d5:
        R.eax = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 9101d5: movsx eax, word ptr [esi + 0x3e]
        R.ecx = (R.m.u32(((R.esi + 0xb6) | 0) >>> 0)) | 0; // 9101d9: mov ecx, dword ptr [esi + 0xb6]
        R.push((R.ebp >>> 0)); // 9101df: push ebp
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 9101e0: dec ecx
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 9101e1: xor ebp, ebp
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9101e3: test eax, eax
        if (R.cLE) { pc = 0x91024e; continue; } // 9101e5: jle 0x91024e
        pc = 0x9101e7; continue;
      case 0x9101e7:
        R.push((R.edi >>> 0)); // 9101e7: push edi
        R.edi = (((R.ecx * 4) | 0)) | 0; // 9101e8: lea edi, [ecx*4]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 9101ef: xor ecx, ecx
        pc = 0x9101f1; continue;
      case 0x9101f1:
        R.edx = R.eax < 0 ? -1 : 0; // 9101f1: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 9101f2: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 9101f4: sar eax, 1
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 9101f6: cmp ebp, eax
        if (!R.cL) { pc = 0x910207; continue; } // 9101f8: jge 0x910207
        pc = 0x9101fa; continue;
      case 0x9101fa:
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 9101fa: mov edx, dword ptr [esi + 0xa7]
        R.m.w8(((R.edx + R.ecx + 0x4) | 0) >>> 0, 0x1); // 910200: mov byte ptr [edx + ecx + 4], 1
        pc = 0x910212; continue; // 910205: jmp 0x910212
      case 0x910207:
        R.eax = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 910207: mov eax, dword ptr [esi + 0xa7]
        R.m.w8(((R.eax + R.ecx + 0x4) | 0) >>> 0, 0x2); // 91020d: mov byte ptr [eax + ecx + 4], 2
        pc = 0x910212; continue;
      case 0x910212:
        R.edx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 910212: mov edx, dword ptr [esi + 0xb2]
        R.eax = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 910218: mov eax, dword ptr [esi + 0xa7]
        R.ecx = (R.add((R.ecx >>> 0), 0x6, 32)) | 0; // 91021e: add ecx, 6
        R.edx = (R.m.u32(((R.edx + R.edi) | 0) >>> 0)) | 0; // 910221: mov edx, dword ptr [edx + edi]
        R.edi = (R.sub((R.edi >>> 0), 0x4, 32)) | 0; // 910224: sub edi, 4
        R.m.w32(((R.eax + R.ecx + -0x6) | 0) >>> 0, (R.edx >>> 0)); // 910227: mov dword ptr [eax + ecx - 6], edx
        R.eax = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 91022b: mov eax, dword ptr [esi + 0xa7]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 910231: inc ebp
        R.m.w8(((R.eax + R.ecx + -0x1) | 0) >>> 0, 0x0); // 910232: mov byte ptr [eax + ecx - 1], 0
        R.edx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 910237: mov edx, dword ptr [esi + 0xb2]
        R.m.w32(((R.edx + R.edi + 0x4) | 0) >>> 0, 0x0); // 91023d: mov dword ptr [edx + edi + 4], 0
        R.eax = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 910245: movsx eax, word ptr [esi + 0x3e]
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 910249: cmp ebp, eax
        if (R.cL) { pc = 0x9101f1; continue; } // 91024b: jl 0x9101f1
        pc = 0x91024d; continue;
      case 0x91024d:
        R.edi = (R.pop()) | 0; // 91024d: pop edi
        pc = 0x91024e; continue;
      case 0x91024e:
        R.ebp = (R.pop()) | 0; // 91024e: pop ebp
        R.eax = (0x1) | 0; // 91024f: mov eax, 1
        R.esi = (R.pop()) | 0; // 910254: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 910255: add esp, 0x200
        return R.ret(0); // 91025b: ret 
      default: throw new Error(`f_910120: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
