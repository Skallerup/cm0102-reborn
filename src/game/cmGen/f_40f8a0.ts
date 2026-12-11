// 0x40f8a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 684230=262t, 68b100=22tc, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1, 9452ca=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_40f8a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x40f8a0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x40f8a0:
        R.eax = (0) | 0; // 40f8a0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 40f8a6: push -1
        R.push(0x95390e); // 40f8a8: push 0x95390e
        R.push((R.eax >>> 0)); // 40f8ad: push eax
        /* fs */ // 40f8ae: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x40c, 32)) | 0; // 40f8b5: sub esp, 0x40c
        R.push((R.ebp >>> 0)); // 40f8bb: push ebp
        R.push((R.esi >>> 0)); // 40f8bc: push esi
        R.push((R.edi >>> 0)); // 40f8bd: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 40f8be: mov esi, ecx
        R.push(0x10); // 40f8c0: push 0x10
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 40f8c2: call 0x944e46
        R.ebp = ((R.eax >>> 0)) | 0; // 40f8c7: mov ebp, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 40f8c9: add esp, 4
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 40f8cc: test ebp, ebp
        if (!R.zf) { pc = 0x40f902; continue; } // 40f8ce: jne 0x40f902
        pc = 0x40f8d0; continue;
      case 0x40f8d0:
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 40f8d0: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x218) | 0)) | 0; // 40f8d4: lea ecx, [esp + 0x218]
        R.push((R.eax >>> 0)); // 40f8db: push eax
        R.push((R.ecx >>> 0)); // 40f8dc: push ecx
        R.push((R.ebp >>> 0)); // 40f8dd: push ebp
        R.push((R.ebp >>> 0)); // 40f8de: push ebp
        R.push(0x987ba0); // 40f8df: push 0x987ba0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 40f8e4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 40f8e9: add esp, 0x14
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 40f8ec: lea edx, [esp + 0x18]
        R.eax = (((R.esp + 0x218) | 0)) | 0; // 40f8f0: lea eax, [esp + 0x218]
        R.push(0x2cf); // 40f8f7: push 0x2cf
        R.push((R.edx >>> 0)); // 40f8fc: push edx
        pc = 0x40fa25; continue; // 40f8fd: jmp 0x40fa25
      case 0x40f902:
        R.edi = (R.m.u32(((R.esp + 0x428) | 0) >>> 0)) | 0; // 40f902: mov edi, dword ptr [esp + 0x428]
        R.push((R.ebx >>> 0)); // 40f909: push ebx
        R.ecx = ((R.ebp >>> 0)) | 0; // 40f90a: mov ecx, ebp
        R.edx = (0x4) | 0; // 40f90c: mov edx, 4
        R.eax = (((R.edi + 0x1) | 0)) | 0; // 40f911: lea eax, [edi + 1]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 40f914: shl eax, 4
        pc = 0x40f917; continue;
      case 0x40f917:
        R.ebx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 40f917: mov ebx, dword ptr [esi + 0xee]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 40f91d: add eax, 4
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 40f920: add ecx, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 40f923: dec edx
        R.ebx = (R.m.u32(((R.eax + R.ebx + -0x4) | 0) >>> 0)) | 0; // 40f924: mov ebx, dword ptr [eax + ebx - 4]
        R.m.w32(((R.ecx + -0x4) | 0) >>> 0, (R.ebx >>> 0)); // 40f928: mov dword ptr [ecx - 4], ebx
        if (!R.zf) { pc = 0x40f917; continue; } // 40f92b: jne 0x40f917
        pc = 0x40f92d; continue;
      case 0x40f92d:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 40f92d: mov edx, dword ptr [esi]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 40f92f: lea eax, [esp + 0x14]
        R.push(0x0); // 40f933: push 0
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 40f935: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 40f939: push eax
        R.push((R.ecx >>> 0)); // 40f93a: push ecx
        R.push((R.edi >>> 0)); // 40f93b: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 40f93c: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x3c) | 0) >>> 0)); // 40f93e: call dword ptr [edx + 0x3c]
        R.push(0xee); // 40f941: push 0xee
        R.ebx = ((R.eax >>> 0)) | 0; // 40f946: mov ebx, eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 40f948: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 40f94d: add esp, 4
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 40f950: mov dword ptr [esp + 0x18], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 40f954: test eax, eax
        R.m.w32(((R.esp + 0x424) | 0) >>> 0, 0x0); // 40f956: mov dword ptr [esp + 0x424], 0
        if (R.zf) { pc = 0x40f9c0; continue; } // 40f961: je 0x40f9c0
        pc = 0x40f963; continue;
      case 0x40f963:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0xd9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 40f963: mov dx, word ptr [esi + 0xd9]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x51) | 0) >>> 0)) & 0xff) << 0)) | 0; // 40f96a: mov cl, byte ptr [esi + 0x51]
        R.push(0x2); // 40f96d: push 2
        R.push(0x0); // 40f96f: push 0
        R.push(0xffffffff); // 40f971: push -1
        R.push((R.edx >>> 0)); // 40f973: push edx
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 40f974: mov edx, dword ptr [esp + 0x24]
        R.push(0x0); // 40f978: push 0
        R.push(0x4); // 40f97a: push 4
        R.push((R.ecx >>> 0)); // 40f97c: push ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 40f97d: mov cx, word ptr [esi + 0x40]
        R.push((R.edx >>> 0)); // 40f981: push edx
        R.push((R.edi >>> 0)); // 40f982: push edi
        R.push((R.ecx >>> 0)); // 40f983: push ecx
        R.edx = (((R.esi + 0xbe) | 0)) | 0; // 40f984: lea edx, [esi + 0xbe]
        R.ecx = (((R.esi + 0xc5) | 0)) | 0; // 40f98a: lea ecx, [esi + 0xc5]
        R.push((R.edx >>> 0)); // 40f990: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 40f991: mov dl, byte ptr [esi + 0xc4]
        R.push((R.ecx >>> 0)); // 40f997: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 40f998: mov cl, byte ptr [esi + 0xc3]
        R.push((R.edx >>> 0)); // 40f99e: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 40f99f: mov dl, byte ptr [esi + 0xc2]
        R.push((R.ecx >>> 0)); // 40f9a5: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 40f9a6: mov ecx, dword ptr [esp + 0x48]
        R.push((R.edx >>> 0)); // 40f9aa: push edx
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 40f9ab: mov edx, dword ptr [esi + 4]
        R.push((R.ecx >>> 0)); // 40f9ae: push ecx
        R.push((R.ebx >>> 0)); // 40f9af: push ebx
        R.push((R.edx >>> 0)); // 40f9b0: push edx
        R.push(0x1); // 40f9b1: push 1
        R.push((R.ebp >>> 0)); // 40f9b3: push ebp
        R.push(0x4); // 40f9b4: push 4
        R.push((R.esi >>> 0)); // 40f9b6: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 40f9b7: mov ecx, eax
        R.call(0x68b100, { n: 22, thisEcx: true, calleeClean: true }); // 40f9b9: call 0x68b100
        pc = 0x40f9c2; continue; // 40f9be: jmp 0x40f9c2
      case 0x40f9c0:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 40f9c0: xor eax, eax
        pc = 0x40f9c2; continue;
      case 0x40f9c2:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 40f9c2: mov ecx, dword ptr [esi + 0xc]
        R.push((R.ebp >>> 0)); // 40f9c5: push ebp
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, 0xffffffff); // 40f9c6: mov dword ptr [esp + 0x428], 0xffffffff
        R.m.w32(((R.ecx + R.edi * 4) | 0) >>> 0, (R.eax >>> 0)); // 40f9d1: mov dword ptr [ecx + edi*4], eax
        R.call(0x9452ca, { n: 0, thisEcx: true, calleeClean: false }); // 40f9d4: call 0x9452ca
        R.push((R.ebx >>> 0)); // 40f9d9: push ebx
        R.call(0x9452ca, { n: 2, thisEcx: true, calleeClean: false }); // 40f9da: call 0x9452ca
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 40f9df: mov edx, dword ptr [esi + 0xc]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 40f9e2: add esp, 8
        R.ecx = (R.m.u32(((R.edx + R.edi * 4) | 0) >>> 0)) | 0; // 40f9e5: mov ecx, dword ptr [edx + edi*4]
        R.eax = (((R.edx + R.edi * 4) | 0)) | 0; // 40f9e8: lea eax, [edx + edi*4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 40f9eb: test ecx, ecx
        R.ebx = (R.pop()) | 0; // 40f9ed: pop ebx
        if (!R.zf) { pc = 0x40fa5d; continue; } // 40f9ee: jne 0x40fa5d
        pc = 0x40f9f0; continue;
      case 0x40f9f0:
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 40f9f0: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x318) | 0)) | 0; // 40f9f7: lea ecx, [esp + 0x318]
        R.push((R.eax >>> 0)); // 40f9fe: push eax
        R.push((R.ecx >>> 0)); // 40f9ff: push ecx
        R.push(0x0); // 40fa00: push 0
        R.push(0x0); // 40fa02: push 0
        R.push(0x987ba0); // 40fa04: push 0x987ba0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 40fa09: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 40fa0e: add esp, 0x14
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 40fa11: lea edx, [esp + 0x118]
        R.eax = (((R.esp + 0x318) | 0)) | 0; // 40fa18: lea eax, [esp + 0x318]
        R.push(0x2e5); // 40fa1f: push 0x2e5
        R.push((R.edx >>> 0)); // 40fa24: push edx
        pc = 0x40fa25; continue;
      case 0x40fa25:
        R.push((R.eax >>> 0)); // 40fa25: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 40fa26: call 0x90d130
        R.push((R.eax >>> 0)); // 40fa2b: push eax
        R.push(0x9870e8); // 40fa2c: push 0x9870e8
        R.push(0xae24d0); // 40fa31: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 40fa36: call 0x944c9f
        R.push(0x0); // 40fa3b: push 0
        R.push(0xae24d0); // 40fa3d: push 0xae24d0
        R.push(0x9870e0); // 40fa42: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 40fa47: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 40fa4c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 40fa4f: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 40fa59: xor eax, eax
        pc = 0x40fa6c; continue; // 40fa5b: jmp 0x40fa6c
      case 0x40fa5d:
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, (R.edi >>> 0)); // 40fa5d: mov dword ptr [esi + 0x30], edi
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 40fa60: mov ecx, dword ptr [eax]
        R.call(0x684230, { n: 262, thisEcx: true, calleeClean: false }); // 40fa62: call 0x684230
        R.eax = (0x1) | 0; // 40fa67: mov eax, 1
        pc = 0x40fa6c; continue;
      case 0x40fa6c:
        R.ecx = (R.m.u32(((R.esp + 0x418) | 0) >>> 0)) | 0; // 40fa6c: mov ecx, dword ptr [esp + 0x418]
        R.edi = (R.pop()) | 0; // 40fa73: pop edi
        R.esi = (R.pop()) | 0; // 40fa74: pop esi
        R.ebp = (R.pop()) | 0; // 40fa75: pop ebp
        /* fs */ // 40fa76: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x418, 32)) | 0; // 40fa7d: add esp, 0x418
        return R.ret(1); // 40fa83: ret 4
      default: throw new Error(`f_40f8a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
