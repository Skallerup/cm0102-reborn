// 0x913f60 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4afd80=2, 53b3d0=1, 5e8290=9, 5fa730=5tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_913f60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x913f60;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x913f60:
        R.esp = (R.sub((R.esp >>> 0), 0x20c, 32)) | 0; // 913f60: sub esp, 0x20c
        R.push((R.ebx >>> 0)); // 913f66: push ebx
        R.push((R.ebp >>> 0)); // 913f67: push ebp
        R.push((R.esi >>> 0)); // 913f68: push esi
        R.push((R.edi >>> 0)); // 913f69: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 913f6a: mov esi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 913f6c: xor ebx, ebx
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 913f6e: or edi, 0xffffffff
        R.m.w32(((R.esi + 0xf3) | 0) >>> 0, 0x2c); // 913f71: mov dword ptr [esi + 0xf3], 0x2c
        R.m.w8(((R.esi + 0xee) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 913f7b: mov byte ptr [esi + 0xee], bl
        R.m.w16(((R.esi + 0xa7) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 913f81: mov word ptr [esi + 0xa7], di
        R.ecx = (R.m.u32(((0xb5e134) | 0) >>> 0)) | 0; // 913f88: mov ecx, dword ptr [0xb5e134]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 913f8e: cmp ecx, ebx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 913f90: mov dword ptr [esp + 0x10], edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 913f94: mov dword ptr [esp + 0x14], edi
        if (!R.zf) { pc = 0x913ff8; continue; } // 913f98: jne 0x913ff8
        pc = 0x913f9a; continue;
      case 0x913f9a:
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 913f9a: lea eax, [esp + 0x1c]
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 913f9e: lea ecx, [esp + 0x11c]
        R.push((R.eax >>> 0)); // 913fa5: push eax
        R.push((R.ecx >>> 0)); // 913fa6: push ecx
        R.push((R.ebx >>> 0)); // 913fa7: push ebx
        R.push((R.ebx >>> 0)); // 913fa8: push ebx
        R.push(0xad4680); // 913fa9: push 0xad4680
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 913fae: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 913fb3: add esp, 0x14
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 913fb6: lea edx, [esp + 0x1c]
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 913fba: lea eax, [esp + 0x11c]
        R.push(0x5e1); // 913fc1: push 0x5e1
        R.push((R.edx >>> 0)); // 913fc6: push edx
        R.push((R.eax >>> 0)); // 913fc7: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 913fc8: call 0x90d130
        R.push((R.eax >>> 0)); // 913fcd: push eax
        R.push(0x9870e8); // 913fce: push 0x9870e8
        R.push(0xae24d0); // 913fd3: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 913fd8: call 0x944c9f
        R.push((R.ebx >>> 0)); // 913fdd: push ebx
        R.push(0xae24d0); // 913fde: push 0xae24d0
        R.push(0x9870e0); // 913fe3: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 913fe8: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 913fed: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 913ff0: mov dword ptr [0xb67a34], ebx
        pc = 0x914057; continue; // 913ff6: jmp 0x914057
      case 0x913ff8:
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 913ff8: lea edx, [esp + 0x14]
        R.push(0x1); // 913ffc: push 1
        R.push((R.edx >>> 0)); // 913ffe: push edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 913fff: mov dx, word ptr [esi + 0x40]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 914003: lea eax, [esp + 0x18]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), 0x2, 16)) & 0xffff) << 0)) | 0; // 914007: add dx, 2
        R.push((R.eax >>> 0)); // 91400b: push eax
        R.eax = (R.m.u32(((0x9cf79c) | 0) >>> 0)) | 0; // 91400c: mov eax, dword ptr [0x9cf79c]
        R.push((R.edx >>> 0)); // 914011: push edx
        R.push((R.eax >>> 0)); // 914012: push eax
        R.call(0x5fa730, { n: 5, thisEcx: true, calleeClean: true }); // 914013: call 0x5fa730
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 914018: xor dl, dl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 91401a: test al, al
        if (R.cLE) { pc = 0x914057; continue; } // 91401c: jle 0x914057
        pc = 0x91401e; continue;
      case 0x91401e:
        R.ecx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 91401e: movsx ecx, dl
        R.ecx = (R.m.u32(((R.esp + R.ecx * 4 + 0x10) | 0) >>> 0)) | 0; // 914021: mov ecx, dword ptr [esp + ecx*4 + 0x10]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 914025: cmp ecx, edi
        if (R.zf) { pc = 0x914057; continue; } // 914027: je 0x914057
        pc = 0x914029; continue;
      case 0x914029:
        R.ebp = (((R.ecx + R.ecx * 8) | 0)) | 0; // 914029: lea ebp, [ecx + ecx*8]
        R.ebp = (R.shl((R.ebp >>> 0), 0x4, 32)) | 0; // 91402c: shl ebp, 4
        R.ebp = (R.add((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 91402f: add ebp, ecx
        R.ecx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 914031: mov ecx, dword ptr [0xae23a8]
        R.ecx = (R.m.u32(((R.ecx + R.ebp * 2 + 0x71) | 0) >>> 0)) | 0; // 914037: mov ecx, dword ptr [ecx + ebp*2 + 0x71]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 91403b: test ecx, ecx
        if (R.zf) { pc = 0x914051; continue; } // 91403d: je 0x914051
        pc = 0x91403f; continue;
      case 0x91403f:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 91403f: mov ecx, dword ptr [ecx]
        R.ebp = (R.m.u32(((0x9cfa0c) | 0) >>> 0)) | 0; // 914041: mov ebp, dword ptr [0x9cfa0c]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 914047: cmp ecx, ebp
        if (!R.zf) { pc = 0x914051; continue; } // 914049: jne 0x914051
        pc = 0x91404b; continue;
      case 0x91404b:
        R.m.w8(((R.esi + 0xee) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0xee) | 0) >>> 0), 1, 8)); // 91404b: inc byte ptr [esi + 0xee]
        pc = 0x914051; continue;
      case 0x914051:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 914051: inc dl
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 914053: cmp dl, al
        if (R.cL) { pc = 0x91401e; continue; } // 914055: jl 0x91401e
        pc = 0x914057; continue;
      case 0x914057:
        R.eax = (R.m.u32(((0x9cf79c) | 0) >>> 0)) | 0; // 914057: mov eax, dword ptr [0x9cf79c]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 91405c: xor ebp, ebp
        R.push((R.ebp >>> 0)); // 91405e: push ebp
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 91405f: lea ecx, [eax + eax*2]
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 914062: lea edx, [ecx + ecx*8]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 914065: shl edx, 2
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 914068: sub edx, eax
        R.eax = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 91406a: mov eax, dword ptr [0xae23d0]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 91406f: add edx, eax
        R.push((R.edx >>> 0)); // 914071: push edx
        R.call(0x4afd80, { n: 2, thisEcx: false, calleeClean: false }); // 914072: call 0x4afd80
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 914077: add esp, 8
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 91407a: cmp eax, ebp
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 91407c: mov dword ptr [esp + 0x18], eax
        if (R.zf) { pc = 0x9140b2; continue; } // 914080: je 0x9140b2
        pc = 0x914082; continue;
      case 0x914082:
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 914082: mov eax, dword ptr [eax + 0x53]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 914085: cmp eax, ebp
        if (R.zf) { pc = 0x9140b2; continue; } // 914087: je 0x9140b2
        pc = 0x914089; continue;
      case 0x914089:
        R.ecx = (R.m.u32(((R.eax + 0x71) | 0) >>> 0)) | 0; // 914089: mov ecx, dword ptr [eax + 0x71]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 91408c: cmp ecx, ebp
        if (R.zf) { pc = 0x9140b2; continue; } // 91408e: je 0x9140b2
        pc = 0x914090; continue;
      case 0x914090:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 914090: mov ecx, dword ptr [ecx]
        R.edx = (R.m.u32(((0x9cfa0c) | 0) >>> 0)) | 0; // 914092: mov edx, dword ptr [0x9cfa0c]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 914098: cmp ecx, edx
        if (!R.zf) { pc = 0x9140b2; continue; } // 91409a: jne 0x9140b2
        pc = 0x91409c; continue;
      case 0x91409c:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 91409c: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 91409e: mov ecx, dword ptr [esp + 0x10]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 9140a2: cmp eax, ecx
        if (R.zf) { pc = 0x9140b2; continue; } // 9140a4: je 0x9140b2
        pc = 0x9140a6; continue;
      case 0x9140a6:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x14) | 0) >>> 0), 32); // 9140a6: cmp eax, dword ptr [esp + 0x14]
        if (R.zf) { pc = 0x9140b2; continue; } // 9140aa: je 0x9140b2
        pc = 0x9140ac; continue;
      case 0x9140ac:
        R.m.w8(((R.esi + 0xee) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0xee) | 0) >>> 0), 1, 8)); // 9140ac: inc byte ptr [esi + 0xee]
        pc = 0x9140b2; continue;
      case 0x9140b2:
        R.edx = (((R.m.u8(((R.esi + 0xee) | 0) >>> 0)) << 24 >> 24)) | 0; // 9140b2: movsx edx, byte ptr [esi + 0xee]
        R.eax = (0x2c) | 0; // 9140b9: mov eax, 0x2c
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 9140be: sub eax, edx
        R.m.w32(((R.esi + 0xf3) | 0) >>> 0, (R.eax >>> 0)); // 9140c0: mov dword ptr [esi + 0xf3], eax
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 9140c6: shl eax, 2
        R.push((R.eax >>> 0)); // 9140c9: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 9140ca: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 9140cf: add esp, 4
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 9140d2: cmp eax, ebp
        R.m.w32(((R.esi + 0xef) | 0) >>> 0, (R.eax >>> 0)); // 9140d4: mov dword ptr [esi + 0xef], eax
        if (!R.zf) { pc = 0x914145; continue; } // 9140da: jne 0x914145
        pc = 0x9140dc; continue;
      case 0x9140dc:
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 9140dc: lea ecx, [esp + 0x11c]
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 9140e3: lea edx, [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 9140e7: push ecx
        R.push((R.edx >>> 0)); // 9140e8: push edx
        R.push((R.ebp >>> 0)); // 9140e9: push ebp
        R.push((R.ebp >>> 0)); // 9140ea: push ebp
        R.push(0xad4680); // 9140eb: push 0xad4680
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 9140f0: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 9140f5: add esp, 0x14
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 9140f8: lea eax, [esp + 0x11c]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 9140ff: lea ecx, [esp + 0x1c]
        R.push(0x610); // 914103: push 0x610
        R.push((R.eax >>> 0)); // 914108: push eax
        R.push((R.ecx >>> 0)); // 914109: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 91410a: call 0x90d130
        R.push((R.eax >>> 0)); // 91410f: push eax
        R.push(0x9870e8); // 914110: push 0x9870e8
        R.push(0xae24d0); // 914115: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 91411a: call 0x944c9f
        R.push((R.ebp >>> 0)); // 91411f: push ebp
        R.push(0xae24d0); // 914120: push 0xae24d0
        R.push(0x9870e0); // 914125: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 91412a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 91412f: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 914132: mov dword ptr [0xb67a34], ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 914138: xor eax, eax
        R.edi = (R.pop()) | 0; // 91413a: pop edi
        R.esi = (R.pop()) | 0; // 91413b: pop esi
        R.ebp = (R.pop()) | 0; // 91413c: pop ebp
        R.ebx = (R.pop()) | 0; // 91413d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 91413e: add esp, 0x20c
        return R.ret(0); // 914144: ret 
      case 0x914145:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 914145: mov eax, dword ptr [0xae2350]
        R.edi = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 91414a: mov edi, dword ptr [0xae23a8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 914150: test eax, eax
        if (R.cLE) { pc = 0x9141ab; continue; } // 914152: jle 0x9141ab
        pc = 0x914154; continue;
      case 0x914154:
        R.eax = (R.m.u32(((R.edi + 0x71) | 0) >>> 0)) | 0; // 914154: mov eax, dword ptr [edi + 0x71]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 914157: test eax, eax
        if (R.zf) { pc = 0x914198; continue; } // 914159: je 0x914198
        pc = 0x91415b; continue;
      case 0x91415b:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 91415b: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cfa0c) | 0) >>> 0)) | 0; // 91415d: mov eax, dword ptr [0x9cfa0c]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 914162: cmp edx, eax
        if (!R.zf) { pc = 0x914198; continue; } // 914164: jne 0x914198
        pc = 0x914166; continue;
      case 0x914166:
        R.sub((R.ebx >>> 0), R.m.u32(((R.esi + 0xf3) | 0) >>> 0), 32); // 914166: cmp ebx, dword ptr [esi + 0xf3]
        if (!R.cL) { pc = 0x914198; continue; } // 91416c: jge 0x914198
        pc = 0x91416e; continue;
      case 0x91416e:
        R.push((R.edi >>> 0)); // 91416e: push edi
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 91416f: call 0x53b3d0
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 914174: mov ecx, dword ptr [edi]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 914176: mov edx, dword ptr [esp + 0x14]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 91417a: add esp, 4
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 91417d: cmp ecx, edx
        if (R.zf) { pc = 0x914198; continue; } // 91417f: je 0x914198
        pc = 0x914181; continue;
      case 0x914181:
        R.sub((R.ecx >>> 0), R.m.u32(((R.esp + 0x14) | 0) >>> 0), 32); // 914181: cmp ecx, dword ptr [esp + 0x14]
        if (R.zf) { pc = 0x914198; continue; } // 914185: je 0x914198
        pc = 0x914187; continue;
      case 0x914187:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x18) | 0) >>> 0), 32); // 914187: cmp eax, dword ptr [esp + 0x18]
        if (R.zf) { pc = 0x914198; continue; } // 91418b: je 0x914198
        pc = 0x91418d; continue;
      case 0x91418d:
        R.ecx = (R.m.u32(((R.esi + 0xef) | 0) >>> 0)) | 0; // 91418d: mov ecx, dword ptr [esi + 0xef]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 914193: inc ebx
        R.m.w32(((R.ecx + R.ebx * 4 + -0x4) | 0) >>> 0, (R.eax >>> 0)); // 914194: mov dword ptr [ecx + ebx*4 - 4], eax
        pc = 0x914198; continue;
      case 0x914198:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 914198: mov eax, dword ptr [0xae2350]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 91419d: inc ebp
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 91419e: movsx edx, bp
        R.edi = (R.add((R.edi >>> 0), 0x122, 32)) | 0; // 9141a1: add edi, 0x122
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 9141a7: cmp edx, eax
        if (R.cL) { pc = 0x914154; continue; } // 9141a9: jl 0x914154
        pc = 0x9141ab; continue;
      case 0x9141ab:
        R.sub((R.ebx >>> 0), R.m.u32(((R.esi + 0xf3) | 0) >>> 0), 32); // 9141ab: cmp ebx, dword ptr [esi + 0xf3]
        if (R.zf) { pc = 0x9141c0; continue; } // 9141b1: je 0x9141c0
        pc = 0x9141b3; continue;
      case 0x9141b3:
        R.edi = (R.pop()) | 0; // 9141b3: pop edi
        R.esi = (R.pop()) | 0; // 9141b4: pop esi
        R.ebp = (R.pop()) | 0; // 9141b5: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 9141b6: xor eax, eax
        R.ebx = (R.pop()) | 0; // 9141b8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 9141b9: add esp, 0x20c
        return R.ret(0); // 9141bf: ret 
      case 0x9141c0:
        R.eax = (R.m.u32(((R.esi + 0xef) | 0) >>> 0)) | 0; // 9141c0: mov eax, dword ptr [esi + 0xef]
        R.push(0x4b07d0); // 9141c6: push 0x4b07d0
        R.push(0x4); // 9141cb: push 4
        R.push((R.ebx >>> 0)); // 9141cd: push ebx
        R.push((R.eax >>> 0)); // 9141ce: push eax
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 9141cf: call 0x945333
        R.eax = (R.m.u32(((R.esi + 0xf3) | 0) >>> 0)) | 0; // 9141d4: mov eax, dword ptr [esi + 0xf3]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 9141da: add esp, 0x10
        R.sub((R.eax >>> 0), 0x28, 32); // 9141dd: cmp eax, 0x28
        if (R.cLE) { pc = 0x9141e7; continue; } // 9141e0: jle 0x9141e7
        pc = 0x9141e2; continue;
      case 0x9141e2:
        R.eax = (0x28) | 0; // 9141e2: mov eax, 0x28
        pc = 0x9141e7; continue;
      case 0x9141e7:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 9141e7: movsx ecx, ax
        R.m.w32(((R.esi + 0xf3) | 0) >>> 0, (R.ecx >>> 0)); // 9141ea: mov dword ptr [esi + 0xf3], ecx
        R.edi = (R.pop()) | 0; // 9141f0: pop edi
        R.esi = (R.pop()) | 0; // 9141f1: pop esi
        R.ebp = (R.pop()) | 0; // 9141f2: pop ebp
        R.eax = (0x1) | 0; // 9141f3: mov eax, 1
        R.ebx = (R.pop()) | 0; // 9141f8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 9141f9: add esp, 0x20c
        return R.ret(0); // 9141ff: ret 
      default: throw new Error(`f_913f60: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
