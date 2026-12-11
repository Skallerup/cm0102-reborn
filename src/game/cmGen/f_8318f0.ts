// 0x8318f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4c2f50=2tc, 4c46c0=2tc, 549f70=4tc, 5e8290=6, 6699d0=1, 66f4e0=0, 90d130=0, 944c9f=7, 944cf1=1, 944cff=5t, 945501=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8318f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8318f0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x8318f0:
        R.eax = (0) | 0; // 8318f0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 8318f6: push -1
        R.push(0x9619ec); // 8318f8: push 0x9619ec
        R.push((R.eax >>> 0)); // 8318fd: push eax
        /* fs */ // 8318fe: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x410, 32)) | 0; // 831905: sub esp, 0x410
        R.push((R.ebx >>> 0)); // 83190b: push ebx
        R.push((R.ebp >>> 0)); // 83190c: push ebp
        R.push((R.esi >>> 0)); // 83190d: push esi
        R.esi = (R.m.u32(((R.esp + 0x42c) | 0) >>> 0)) | 0; // 83190e: mov esi, dword ptr [esp + 0x42c]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 831915: xor ebp, ebp
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 831917: cmp esi, ebp
        if (!R.zf) { pc = 0x83197e; continue; } // 831919: jne 0x83197e
        pc = 0x83191b; continue;
      case 0x83191b:
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 83191b: lea eax, [esp + 0x1c]
        R.ecx = (((R.esp + 0x21c) | 0)) | 0; // 83191f: lea ecx, [esp + 0x21c]
        R.push((R.eax >>> 0)); // 831926: push eax
        R.push((R.ecx >>> 0)); // 831927: push ecx
        R.push((R.ebp >>> 0)); // 831928: push ebp
        R.push((R.ebp >>> 0)); // 831929: push ebp
        R.push(0xa801dc); // 83192a: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 83192f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 831934: add esp, 0x14
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 831937: lea edx, [esp + 0x1c]
        R.eax = (((R.esp + 0x21c) | 0)) | 0; // 83193b: lea eax, [esp + 0x21c]
        R.push(0x3045); // 831942: push 0x3045
        R.push((R.edx >>> 0)); // 831947: push edx
        R.push((R.eax >>> 0)); // 831948: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 831949: call 0x90d130
        R.push((R.eax >>> 0)); // 83194e: push eax
        R.push(0x9870e8); // 83194f: push 0x9870e8
        R.push(0xae24d0); // 831954: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 831959: call 0x944c9f
        R.push((R.ebp >>> 0)); // 83195e: push ebp
        R.push(0xae24d0); // 83195f: push 0xae24d0
        R.push(0x9870e0); // 831964: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 831969: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 83196e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 831971: mov dword ptr [0xb67a34], ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 831977: xor eax, eax
        pc = 0x831b7b; continue; // 831979: jmp 0x831b7b
      case 0x83197e:
        R.ebx = (0x1) | 0; // 83197e: mov ebx, 1
        R.eax = (0x5) | 0; // 831983: mov eax, 5
        R.m.w16(((R.esi + 0x32) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 831988: mov word ptr [esi + 0x32], bx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 83198c: mov cx, word ptr [0xae2c92]
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 831993: mov word ptr [esi + 0x35], cx
        R.ecx = ((R.ecx & 0xffffff00) | (((0x6) & 0xff) << 0)) | 0; // 831997: mov cl, 6
        R.m.w8(((R.esi + 0x34) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 831999: mov byte ptr [esi + 0x34], cl
        R.m.w16(((R.esi + 0x37) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 83199c: mov word ptr [esi + 0x37], ax
        R.m.w16(((R.esi + 0x41) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 8319a0: mov word ptr [esi + 0x41], bx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8319a4: mov dx, word ptr [0xae2c92]
        R.m.w16(((R.esi + 0x46) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 8319ab: mov word ptr [esi + 0x46], ax
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8319af: mov eax, dword ptr [esi + 4]
        R.push((R.eax >>> 0)); // 8319b2: push eax
        R.m.w16(((R.esi + 0x44) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 8319b3: mov word ptr [esi + 0x44], dx
        R.m.w8(((R.esi + 0x43) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8319b7: mov byte ptr [esi + 0x43], cl
        R.call(0x6699d0, { n: 1, thisEcx: false, calleeClean: false }); // 8319ba: call 0x6699d0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8319bf: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8319c2: test eax, eax
        if (R.zf) { pc = 0x831b4b; continue; } // 8319c4: je 0x831b4b
        pc = 0x8319ca; continue;
      case 0x8319ca:
        R.push(0x2); // 8319ca: push 2
        R.push(0x4); // 8319cc: push 4
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, 0x2); // 8319ce: mov dword ptr [esi + 0xc], 2
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 8319d5: call 0x945501
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8319da: add esp, 8
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 8319dd: cmp eax, ebp
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8319df: mov dword ptr [esi + 0x10], eax
        if (!R.zf) { pc = 0x831a79; continue; } // 8319e2: jne 0x831a79
        pc = 0x8319e8; continue;
      case 0x8319e8:
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 8319e8: lea ecx, [esp + 0x11c]
        R.edx = (((R.esp + 0x31c) | 0)) | 0; // 8319ef: lea edx, [esp + 0x31c]
        R.push((R.ecx >>> 0)); // 8319f6: push ecx
        R.push((R.edx >>> 0)); // 8319f7: push edx
        R.push((R.ebp >>> 0)); // 8319f8: push ebp
        R.push((R.ebp >>> 0)); // 8319f9: push ebp
        R.push(0xa801dc); // 8319fa: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8319ff: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 831a04: add esp, 0x14
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 831a07: lea eax, [esp + 0x11c]
        R.ecx = (((R.esp + 0x31c) | 0)) | 0; // 831a0e: lea ecx, [esp + 0x31c]
        R.push(0xa81e28); // 831a15: push 0xa81e28
        R.push(0x3065); // 831a1a: push 0x3065
        R.push((R.eax >>> 0)); // 831a1f: push eax
        R.push((R.ecx >>> 0)); // 831a20: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 831a21: call 0x90d130
        R.push((R.eax >>> 0)); // 831a26: push eax
        R.push(0x9a8120); // 831a27: push 0x9a8120
        R.push(0xae24d0); // 831a2c: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 831a31: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 831a36: add esp, 0x1c
        R.push(0x9a8108); // 831a39: push 0x9a8108
        R.push(0xae28bc); // 831a3e: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 831a43: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 831a48: add esp, 8
        R.push(0xae24d0); // 831a4b: push 0xae24d0
        R.push(0x9a7ff8); // 831a50: push 0x9a7ff8
        R.push(0xae26c4); // 831a55: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 831a5a: call 0x66f4e0
        R.push((R.ebp >>> 0)); // 831a5f: push ebp
        R.push(0xae26c4); // 831a60: push 0xae26c4
        R.push(0xae28bc); // 831a65: push 0xae28bc
        R.call(0x5e8290, { n: 6, thisEcx: false, calleeClean: false }); // 831a6a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 831a6f: add esp, 0x18
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 831a72: xor eax, eax
        pc = 0x831b7b; continue; // 831a74: jmp 0x831b7b
      case 0x831a79:
        R.push((R.edi >>> 0)); // 831a79: push edi
        R.push(0xf6); // 831a7a: push 0xf6
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 831a7f: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 831a84: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 831a87: mov dword ptr [esp + 0x14], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 831a8b: cmp eax, ebp
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, (R.ebp >>> 0)); // 831a8d: mov dword ptr [esp + 0x428], ebp
        if (R.zf) { pc = 0x831aca; continue; } // 831a94: je 0x831aca
        pc = 0x831a96; continue;
      case 0x831a96:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 831a96: mov dx, word ptr [0xae2c92]
        R.m.w16(((R.esp + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 831a9d: mov word ptr [esp + 0x10], dx
        R.edx = (R.m.u32(((0x9cf63c) | 0) >>> 0)) | 0; // 831aa2: mov edx, dword ptr [0x9cf63c]
        R.edi = (((R.edx + R.edx * 2) | 0)) | 0; // 831aa8: lea edi, [edx + edx*2]
        R.ecx = (((R.edi + R.edi * 8) | 0)) | 0; // 831aab: lea ecx, [edi + edi*8]
        R.edi = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 831aae: mov edi, dword ptr [0xae23d0]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 831ab4: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 831ab7: sub ecx, edx
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 831ab9: mov edx, dword ptr [esp + 0x10]
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 831abd: add ecx, edi
        R.push((R.ecx >>> 0)); // 831abf: push ecx
        R.push((R.edx >>> 0)); // 831ac0: push edx
        R.ecx = ((R.eax >>> 0)) | 0; // 831ac1: mov ecx, eax
        R.call(0x4c2f50, { n: 2, thisEcx: true, calleeClean: true }); // 831ac3: call 0x4c2f50
        pc = 0x831acc; continue; // 831ac8: jmp 0x831acc
      case 0x831aca:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 831aca: xor eax, eax
        pc = 0x831acc; continue;
      case 0x831acc:
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 831acc: mov ecx, dword ptr [esi + 0x10]
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 831acf: or edi, 0xffffffff
        R.push(0xf6); // 831ad2: push 0xf6
        R.m.w32(((R.esp + 0x42c) | 0) >>> 0, (R.edi >>> 0)); // 831ad7: mov dword ptr [esp + 0x42c], edi
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 831ade: mov dword ptr [ecx], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 831ae0: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 831ae5: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 831ae8: mov dword ptr [esp + 0x14], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 831aec: cmp eax, ebp
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, (R.ebx >>> 0)); // 831aee: mov dword ptr [esp + 0x428], ebx
        if (R.zf) { pc = 0x831b39; continue; } // 831af5: je 0x831b39
        pc = 0x831af7; continue;
      case 0x831af7:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 831af7: mov dx, word ptr [0xae2c92]
        R.ecx = (R.m.u32(((0x9cf698) | 0) >>> 0)) | 0; // 831afe: mov ecx, dword ptr [0x9cf698]
        R.m.w16(((R.esp + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 831b04: mov word ptr [esp + 0x10], dx
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 831b09: lea edx, [ecx + ecx*2]
        R.edx = (((R.edx + R.edx * 8) | 0)) | 0; // 831b0c: lea edx, [edx + edx*8]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 831b0f: shl edx, 2
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 831b12: sub edx, ecx
        R.ecx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 831b14: mov ecx, dword ptr [0xae23d0]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 831b1a: add edx, ecx
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 831b1c: mov ecx, dword ptr [esp + 0x10]
        R.push((R.edx >>> 0)); // 831b20: push edx
        R.push((R.ecx >>> 0)); // 831b21: push ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 831b22: mov ecx, eax
        R.call(0x4c46c0, { n: 2, thisEcx: true, calleeClean: true }); // 831b24: call 0x4c46c0
        R.edx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 831b29: mov edx, dword ptr [esi + 0x10]
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, (R.edi >>> 0)); // 831b2c: mov dword ptr [esp + 0x428], edi
        R.edi = (R.pop()) | 0; // 831b33: pop edi
        R.m.w32(((R.edx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 831b34: mov dword ptr [edx + 4], eax
        pc = 0x831b51; continue; // 831b37: jmp 0x831b51
      case 0x831b39:
        R.edx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 831b39: mov edx, dword ptr [esi + 0x10]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 831b3c: xor eax, eax
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, (R.edi >>> 0)); // 831b3e: mov dword ptr [esp + 0x428], edi
        R.edi = (R.pop()) | 0; // 831b45: pop edi
        R.m.w32(((R.edx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 831b46: mov dword ptr [edx + 4], eax
        pc = 0x831b51; continue; // 831b49: jmp 0x831b51
      case 0x831b4b:
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 831b4b: mov dword ptr [esi + 0xc], ebp
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 831b4e: mov dword ptr [esi + 0x10], ebp
        pc = 0x831b51; continue;
      case 0x831b51:
        R.push(0xffffffff); // 831b51: push -1
        R.push(0x7d1); // 831b53: push 0x7d1
        R.push((R.ebp >>> 0)); // 831b58: push ebp
        R.push(0xa); // 831b59: push 0xa
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 831b5b: lea ecx, [esp + 0x24]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 831b5f: call 0x549f70
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 831b64: mov ax, word ptr [esp + 0x14]
        R.m.w16(((R.esi + 0x1b) | 0) >>> 0, 0x7d1); // 831b69: mov word ptr [esi + 0x1b], 0x7d1
        R.m.w16(((R.esi + 0x15) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 831b6f: mov word ptr [esi + 0x15], ax
        R.m.w8(((R.esi + 0x1d) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 831b73: mov byte ptr [esi + 0x1d], bl
        R.m.w32(((R.esi + 0x26) | 0) >>> 0, (R.ebp >>> 0)); // 831b76: mov dword ptr [esi + 0x26], ebp
        R.eax = ((R.ebx >>> 0)) | 0; // 831b79: mov eax, ebx
        pc = 0x831b7b; continue;
      case 0x831b7b:
        R.ecx = (R.m.u32(((R.esp + 0x41c) | 0) >>> 0)) | 0; // 831b7b: mov ecx, dword ptr [esp + 0x41c]
        R.esi = (R.pop()) | 0; // 831b82: pop esi
        R.ebp = (R.pop()) | 0; // 831b83: pop ebp
        R.ebx = (R.pop()) | 0; // 831b84: pop ebx
        /* fs */ // 831b85: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x41c, 32)) | 0; // 831b8c: add esp, 0x41c
        return R.ret(0); // 831b92: ret 
      default: throw new Error(`f_8318f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
