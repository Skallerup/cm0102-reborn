// 0x8c7070 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=6, 66f4e0=0, 90d130=0, 944c9f=7, 944cff=5t, 944e46=1, 945333=4, 945667=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8c7070(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8c7070;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8c7070:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 8c7070: sub esp, 0x200
        R.push((R.esi >>> 0)); // 8c7076: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 8c7077: mov esi, ecx
        R.eax = (R.m.u32(((R.esi + 0x942) | 0) >>> 0)) | 0; // 8c7079: mov eax, dword ptr [esi + 0x942]
        R.ecx = (R.m.u32(((R.esi + 0x93e) | 0) >>> 0)) | 0; // 8c707f: mov ecx, dword ptr [esi + 0x93e]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 8c7085: cmp ecx, eax
        if (!R.zf) { pc = 0x8c716a; continue; } // 8c7087: jne 0x8c716a
        pc = 0x8c708d; continue;
      case 0x8c708d:
        R.ecx = (R.m.u32(((R.esi + 0x93a) | 0) >>> 0)) | 0; // 8c708d: mov ecx, dword ptr [esi + 0x93a]
        R.eax = (R.add((R.eax >>> 0), 0x1e, 32)) | 0; // 8c7093: add eax, 0x1e
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8c7096: test ecx, ecx
        R.m.w32(((R.esi + 0x942) | 0) >>> 0, (R.eax >>> 0)); // 8c7098: mov dword ptr [esi + 0x942], eax
        if (R.zf) { pc = 0x8c70b7; continue; } // 8c709e: je 0x8c70b7
        pc = 0x8c70a0; continue;
      case 0x8c70a0:
        R.edx = (((R.eax * 8) | 0)) | 0; // 8c70a0: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c70a7: sub edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 8c70a9: shl edx, 1
        R.push((R.edx >>> 0)); // 8c70ab: push edx
        R.push((R.ecx >>> 0)); // 8c70ac: push ecx
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 8c70ad: call 0x945667
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8c70b2: add esp, 8
        pc = 0x8c70cb; continue; // 8c70b5: jmp 0x8c70cb
      case 0x8c70b7:
        R.ecx = (((R.eax * 8) | 0)) | 0; // 8c70b7: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c70be: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 8c70c0: shl ecx, 1
        R.push((R.ecx >>> 0)); // 8c70c2: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 8c70c3: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8c70c8: add esp, 4
        pc = 0x8c70cb; continue;
      case 0x8c70cb:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c70cb: test eax, eax
        R.m.w32(((R.esi + 0x93a) | 0) >>> 0, (R.eax >>> 0)); // 8c70cd: mov dword ptr [esi + 0x93a], eax
        if (!R.zf) { pc = 0x8c716a; continue; } // 8c70d3: jne 0x8c716a
        pc = 0x8c70d9; continue;
      case 0x8c70d9:
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 8c70d9: lea edx, [esp + 4]
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 8c70dd: lea eax, [esp + 0x104]
        R.push((R.edx >>> 0)); // 8c70e4: push edx
        R.push((R.eax >>> 0)); // 8c70e5: push eax
        R.push(0x0); // 8c70e6: push 0
        R.push(0x0); // 8c70e8: push 0
        R.push(0xa8d514); // 8c70ea: push 0xa8d514
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8c70ef: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c70f4: add esp, 0x14
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 8c70f7: lea ecx, [esp + 4]
        R.edx = (((R.esp + 0x104) | 0)) | 0; // 8c70fb: lea edx, [esp + 0x104]
        R.push(0xa8eb04); // 8c7102: push 0xa8eb04
        R.push(0x1b1b); // 8c7107: push 0x1b1b
        R.push((R.ecx >>> 0)); // 8c710c: push ecx
        R.push((R.edx >>> 0)); // 8c710d: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8c710e: call 0x90d130
        R.push((R.eax >>> 0)); // 8c7113: push eax
        R.push(0x9a8120); // 8c7114: push 0x9a8120
        R.push(0xae24d0); // 8c7119: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 8c711e: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 8c7123: add esp, 0x1c
        R.push(0x9a8108); // 8c7126: push 0x9a8108
        R.push(0xae28bc); // 8c712b: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 8c7130: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8c7135: add esp, 8
        R.push(0xae24d0); // 8c7138: push 0xae24d0
        R.push(0x9a7ff8); // 8c713d: push 0x9a7ff8
        R.push(0xae26c4); // 8c7142: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 8c7147: call 0x66f4e0
        R.push(0x0); // 8c714c: push 0
        R.push(0xae26c4); // 8c714e: push 0xae26c4
        R.push(0xae28bc); // 8c7153: push 0xae28bc
        R.call(0x5e8290, { n: 6, thisEcx: false, calleeClean: false }); // 8c7158: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 8c715d: add esp, 0x18
        R.esi = (R.pop()) | 0; // 8c7160: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8c7161: add esp, 0x200
        return R.ret(5); // 8c7167: ret 0x14
      case 0x8c716a:
        R.eax = (R.m.u32(((R.esi + 0x93e) | 0) >>> 0)) | 0; // 8c716a: mov eax, dword ptr [esi + 0x93e]
        R.ecx = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 8c7170: mov ecx, dword ptr [esp + 0x208]
        R.push((R.ebx >>> 0)); // 8c7177: push ebx
        R.ebx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8c7178: mov ebx, dword ptr [ecx]
        R.edx = (((R.eax * 8) | 0)) | 0; // 8c717a: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c7181: sub edx, eax
        R.eax = (R.m.u32(((R.esi + 0x93a) | 0) >>> 0)) | 0; // 8c7183: mov eax, dword ptr [esi + 0x93a]
        R.m.w32(((R.eax + R.edx * 2) | 0) >>> 0, (R.ebx >>> 0)); // 8c7189: mov dword ptr [eax + edx*2], ebx
        R.eax = (R.m.u32(((R.esi + 0x93e) | 0) >>> 0)) | 0; // 8c718c: mov eax, dword ptr [esi + 0x93e]
        R.ebx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 8c7192: mov ebx, dword ptr [esp + 0x210]
        R.edx = (((R.eax * 8) | 0)) | 0; // 8c7199: lea edx, [eax*8]
        R.ebx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8c71a0: mov ebx, dword ptr [ebx]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c71a2: sub edx, eax
        R.eax = (R.m.u32(((R.esi + 0x93a) | 0) >>> 0)) | 0; // 8c71a4: mov eax, dword ptr [esi + 0x93a]
        R.m.w32(((R.eax + R.edx * 2 + 0xa) | 0) >>> 0, (R.ebx >>> 0)); // 8c71aa: mov dword ptr [eax + edx*2 + 0xa], ebx
        R.eax = (R.m.u32(((R.esi + 0x93e) | 0) >>> 0)) | 0; // 8c71ae: mov eax, dword ptr [esi + 0x93e]
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.esp + 0x214) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8c71b4: mov bx, word ptr [esp + 0x214]
        R.edx = (((R.eax * 8) | 0)) | 0; // 8c71bc: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c71c3: sub edx, eax
        R.eax = (R.m.u32(((R.esi + 0x93a) | 0) >>> 0)) | 0; // 8c71c5: mov eax, dword ptr [esi + 0x93a]
        R.m.w16(((R.eax + R.edx * 2 + 0x8) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 8c71cb: mov word ptr [eax + edx*2 + 8], bx
        R.eax = (R.m.u32(((R.esi + 0x93e) | 0) >>> 0)) | 0; // 8c71d0: mov eax, dword ptr [esi + 0x93e]
        R.ebx = (R.pop()) | 0; // 8c71d6: pop ebx
        R.edx = (((R.eax * 8) | 0)) | 0; // 8c71d7: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c71de: sub edx, eax
        R.eax = (R.m.u32(((R.esi + 0x93a) | 0) >>> 0)) | 0; // 8c71e0: mov eax, dword ptr [esi + 0x93a]
        R.m.w16(((R.eax + R.edx * 2 + 0x6) | 0) >>> 0, 0x0); // 8c71e6: mov word ptr [eax + edx*2 + 6], 0
        R.eax = (R.m.u32(((R.esi + 0x93e) | 0) >>> 0)) | 0; // 8c71ed: mov eax, dword ptr [esi + 0x93e]
        R.edx = (((R.eax * 8) | 0)) | 0; // 8c71f3: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c71fa: sub edx, eax
        R.eax = (R.m.u32(((R.esi + 0x93a) | 0) >>> 0)) | 0; // 8c71fc: mov eax, dword ptr [esi + 0x93a]
        R.m.w16(((R.eax + R.edx * 2 + 0x4) | 0) >>> 0, 0x0); // 8c7202: mov word ptr [eax + edx*2 + 4], 0
        R.edx = (R.m.u32(((R.esi + 0x93e) | 0) >>> 0)) | 0; // 8c7209: mov edx, dword ptr [esi + 0x93e]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 8c720f: inc edx
        R.m.w32(((R.esi + 0x93e) | 0) >>> 0, (R.edx >>> 0)); // 8c7210: mov dword ptr [esi + 0x93e], edx
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8c7216: mov ecx, dword ptr [ecx]
        R.edx = (R.m.u32(((R.esi + 0x86e) | 0) >>> 0)) | 0; // 8c7218: mov edx, dword ptr [esi + 0x86e]
        R.eax = (((R.edx + R.ecx * 8) | 0)) | 0; // 8c721e: lea eax, [edx + ecx*8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx * 8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c7221: mov cl, byte ptr [edx + ecx*8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0x20, 8)) & 0xff) << 0)) | 0; // 8c7224: or cl, 0x20
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8c7227: mov byte ptr [eax], cl
        R.eax = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 8c7229: mov eax, dword ptr [esp + 0x218]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c7230: test eax, eax
        if (R.zf) { pc = 0x8c7251; continue; } // 8c7232: je 0x8c7251
        pc = 0x8c7234; continue;
      case 0x8c7234:
        R.eax = (R.m.u32(((R.esi + 0x93e) | 0) >>> 0)) | 0; // 8c7234: mov eax, dword ptr [esi + 0x93e]
        R.ecx = (R.m.u32(((R.esi + 0x93a) | 0) >>> 0)) | 0; // 8c723a: mov ecx, dword ptr [esi + 0x93a]
        R.push(0x8e55c0); // 8c7240: push 0x8e55c0
        R.push(0xe); // 8c7245: push 0xe
        R.push((R.eax >>> 0)); // 8c7247: push eax
        R.push((R.ecx >>> 0)); // 8c7248: push ecx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 8c7249: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 8c724e: add esp, 0x10
        pc = 0x8c7251; continue;
      case 0x8c7251:
        R.esi = (R.pop()) | 0; // 8c7251: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8c7252: add esp, 0x200
        return R.ret(5); // 8c7258: ret 0x14
      default: throw new Error(`f_8c7070: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
