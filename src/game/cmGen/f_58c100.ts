// 0x58c100 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 684230=262t, 68b100=22tc, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1, 9452ca=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_58c100(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x58c100;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x58c100:
        R.eax = (0) | 0; // 58c100: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 58c106: push -1
        R.push(0x958dae); // 58c108: push 0x958dae
        R.push((R.eax >>> 0)); // 58c10d: push eax
        /* fs */ // 58c10e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x40c, 32)) | 0; // 58c115: sub esp, 0x40c
        R.push((R.ebx >>> 0)); // 58c11b: push ebx
        R.push((R.ebp >>> 0)); // 58c11c: push ebp
        R.push((R.esi >>> 0)); // 58c11d: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 58c11e: mov esi, ecx
        R.push(0x10); // 58c120: push 0x10
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 58c122: call 0x944e46
        R.ebx = ((R.eax >>> 0)) | 0; // 58c127: mov ebx, eax
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 58c129: xor ebp, ebp
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 58c12b: add esp, 4
        R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32); // 58c12e: cmp ebx, ebp
        if (!R.zf) { pc = 0x58c164; continue; } // 58c130: jne 0x58c164
        pc = 0x58c132; continue;
      case 0x58c132:
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 58c132: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x218) | 0)) | 0; // 58c136: lea ecx, [esp + 0x218]
        R.push((R.eax >>> 0)); // 58c13d: push eax
        R.push((R.ecx >>> 0)); // 58c13e: push ecx
        R.push((R.ebp >>> 0)); // 58c13f: push ebp
        R.push((R.ebp >>> 0)); // 58c140: push ebp
        R.push(0x9c7474); // 58c141: push 0x9c7474
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58c146: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58c14b: add esp, 0x14
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 58c14e: lea edx, [esp + 0x18]
        R.eax = (((R.esp + 0x218) | 0)) | 0; // 58c152: lea eax, [esp + 0x218]
        R.push(0x2b3); // 58c159: push 0x2b3
        R.push((R.edx >>> 0)); // 58c15e: push edx
        pc = 0x58c26b; continue; // 58c15f: jmp 0x58c26b
      case 0x58c164:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 58c164: xor eax, eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 58c166: mov ecx, ebx
        pc = 0x58c168; continue;
      case 0x58c168:
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 58c168: mov edx, dword ptr [esi + 0xee]
        R.eax = (R.add((R.eax >>> 0), 0x8, 32)) | 0; // 58c16e: add eax, 8
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 58c171: add ecx, 4
        R.sub((R.eax >>> 0), 0x20, 32); // 58c174: cmp eax, 0x20
        R.edx = (R.m.u32(((R.eax + R.edx + -0x4) | 0) >>> 0)) | 0; // 58c177: mov edx, dword ptr [eax + edx - 4]
        R.m.w32(((R.ecx + -0x4) | 0) >>> 0, (R.edx >>> 0)); // 58c17b: mov dword ptr [ecx - 4], edx
        if (R.cL) { pc = 0x58c168; continue; } // 58c17e: jl 0x58c168
        pc = 0x58c180; continue;
      case 0x58c180:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 58c180: mov eax, dword ptr [esi]
        R.push((R.edi >>> 0)); // 58c182: push edi
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 58c183: lea ecx, [esp + 0x14]
        R.push((R.ebp >>> 0)); // 58c187: push ebp
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 58c188: lea edx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 58c18c: push ecx
        R.push((R.edx >>> 0)); // 58c18d: push edx
        R.push((R.ebp >>> 0)); // 58c18e: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 58c18f: mov ecx, esi
        R.callInd(R.m.u32(((R.eax + 0x3c) | 0) >>> 0)); // 58c191: call dword ptr [eax + 0x3c]
        R.push(0xee); // 58c194: push 0xee
        R.edi = ((R.eax >>> 0)) | 0; // 58c199: mov edi, eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 58c19b: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 58c1a0: add esp, 4
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 58c1a3: mov dword ptr [esp + 0x18], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 58c1a7: cmp eax, ebp
        R.m.w32(((R.esp + 0x424) | 0) >>> 0, (R.ebp >>> 0)); // 58c1a9: mov dword ptr [esp + 0x424], ebp
        if (R.zf) { pc = 0x58c20d; continue; } // 58c1b0: je 0x58c20d
        pc = 0x58c1b2; continue;
      case 0x58c1b2:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0xd9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 58c1b2: mov cx, word ptr [esi + 0xd9]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x51) | 0) >>> 0)) & 0xff) << 0)) | 0; // 58c1b9: mov dl, byte ptr [esi + 0x51]
        R.push(0x2); // 58c1bc: push 2
        R.push((R.ebp >>> 0)); // 58c1be: push ebp
        R.push(0xffffffff); // 58c1bf: push -1
        R.push((R.ecx >>> 0)); // 58c1c1: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 58c1c2: mov ecx, dword ptr [esp + 0x24]
        R.push((R.ebp >>> 0)); // 58c1c6: push ebp
        R.push(0x2); // 58c1c7: push 2
        R.push((R.edx >>> 0)); // 58c1c9: push edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 58c1ca: mov dx, word ptr [esi + 0x40]
        R.push((R.ecx >>> 0)); // 58c1ce: push ecx
        R.push((R.ebp >>> 0)); // 58c1cf: push ebp
        R.push((R.edx >>> 0)); // 58c1d0: push edx
        R.ecx = (((R.esi + 0xbe) | 0)) | 0; // 58c1d1: lea ecx, [esi + 0xbe]
        R.edx = (((R.esi + 0xc5) | 0)) | 0; // 58c1d7: lea edx, [esi + 0xc5]
        R.push((R.ecx >>> 0)); // 58c1dd: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 58c1de: mov cl, byte ptr [esi + 0xc4]
        R.push((R.edx >>> 0)); // 58c1e4: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 58c1e5: mov dl, byte ptr [esi + 0xc3]
        R.push((R.ecx >>> 0)); // 58c1eb: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 58c1ec: mov cl, byte ptr [esi + 0xc2]
        R.push((R.edx >>> 0)); // 58c1f2: push edx
        R.edx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 58c1f3: mov edx, dword ptr [esp + 0x48]
        R.push((R.ecx >>> 0)); // 58c1f7: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 58c1f8: mov ecx, dword ptr [esi + 4]
        R.push((R.edx >>> 0)); // 58c1fb: push edx
        R.push((R.edi >>> 0)); // 58c1fc: push edi
        R.push((R.ecx >>> 0)); // 58c1fd: push ecx
        R.push(0x1); // 58c1fe: push 1
        R.push((R.ebx >>> 0)); // 58c200: push ebx
        R.push(0x4); // 58c201: push 4
        R.push((R.esi >>> 0)); // 58c203: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 58c204: mov ecx, eax
        R.call(0x68b100, { n: 22, thisEcx: true, calleeClean: true }); // 58c206: call 0x68b100
        pc = 0x58c20f; continue; // 58c20b: jmp 0x58c20f
      case 0x58c20d:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 58c20d: xor eax, eax
        pc = 0x58c20f; continue;
      case 0x58c20f:
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 58c20f: mov edx, dword ptr [esi + 0xc]
        R.push((R.ebx >>> 0)); // 58c212: push ebx
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, 0xffffffff); // 58c213: mov dword ptr [esp + 0x428], 0xffffffff
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 58c21e: mov dword ptr [edx], eax
        R.call(0x9452ca, { n: 0, thisEcx: true, calleeClean: false }); // 58c220: call 0x9452ca
        R.push((R.edi >>> 0)); // 58c225: push edi
        R.call(0x9452ca, { n: 2, thisEcx: true, calleeClean: false }); // 58c226: call 0x9452ca
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 58c22b: mov eax, dword ptr [esi + 0xc]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 58c22e: add esp, 8
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 58c231: mov ecx, dword ptr [eax]
        R.edi = (R.pop()) | 0; // 58c233: pop edi
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 58c234: cmp ecx, ebp
        if (!R.zf) { pc = 0x58c29e; continue; } // 58c236: jne 0x58c29e
        pc = 0x58c238; continue;
      case 0x58c238:
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 58c238: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x318) | 0)) | 0; // 58c23f: lea ecx, [esp + 0x318]
        R.push((R.eax >>> 0)); // 58c246: push eax
        R.push((R.ecx >>> 0)); // 58c247: push ecx
        R.push((R.ebp >>> 0)); // 58c248: push ebp
        R.push((R.ebp >>> 0)); // 58c249: push ebp
        R.push(0x9c7474); // 58c24a: push 0x9c7474
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58c24f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58c254: add esp, 0x14
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 58c257: lea edx, [esp + 0x118]
        R.eax = (((R.esp + 0x318) | 0)) | 0; // 58c25e: lea eax, [esp + 0x318]
        R.push(0x2ca); // 58c265: push 0x2ca
        R.push((R.edx >>> 0)); // 58c26a: push edx
        pc = 0x58c26b; continue;
      case 0x58c26b:
        R.push((R.eax >>> 0)); // 58c26b: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 58c26c: call 0x90d130
        R.push((R.eax >>> 0)); // 58c271: push eax
        R.push(0x9870e8); // 58c272: push 0x9870e8
        R.push(0xae24d0); // 58c277: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 58c27c: call 0x944c9f
        R.push((R.ebp >>> 0)); // 58c281: push ebp
        R.push(0xae24d0); // 58c282: push 0xae24d0
        R.push(0x9870e0); // 58c287: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 58c28c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 58c291: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 58c294: mov dword ptr [0xb67a34], ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 58c29a: xor eax, eax
        pc = 0x58c2ad; continue; // 58c29c: jmp 0x58c2ad
      case 0x58c29e:
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, (R.ebp >>> 0)); // 58c29e: mov dword ptr [esi + 0x30], ebp
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 58c2a1: mov ecx, dword ptr [eax]
        R.call(0x684230, { n: 262, thisEcx: true, calleeClean: false }); // 58c2a3: call 0x684230
        R.eax = (0x1) | 0; // 58c2a8: mov eax, 1
        pc = 0x58c2ad; continue;
      case 0x58c2ad:
        R.ecx = (R.m.u32(((R.esp + 0x418) | 0) >>> 0)) | 0; // 58c2ad: mov ecx, dword ptr [esp + 0x418]
        R.esi = (R.pop()) | 0; // 58c2b4: pop esi
        R.ebp = (R.pop()) | 0; // 58c2b5: pop ebp
        R.ebx = (R.pop()) | 0; // 58c2b6: pop ebx
        /* fs */ // 58c2b7: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x418, 32)) | 0; // 58c2be: add esp, 0x418
        return R.ret(0); // 58c2c4: ret 
      default: throw new Error(`f_58c100: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
