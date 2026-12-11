// 0x91fa80 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4afd80=2, 53b3d0=1, 5e8290=9, 5fa730=5tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_91fa80(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x91fa80;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x91fa80:
        R.esp = (R.sub((R.esp >>> 0), 0x20c, 32)) | 0; // 91fa80: sub esp, 0x20c
        R.push((R.ebx >>> 0)); // 91fa86: push ebx
        R.push((R.ebp >>> 0)); // 91fa87: push ebp
        R.push((R.esi >>> 0)); // 91fa88: push esi
        R.push((R.edi >>> 0)); // 91fa89: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 91fa8a: mov esi, ecx
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 91fa8c: or edi, 0xffffffff
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 91fa8f: xor ebp, ebp
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 91fa91: mov dword ptr [esp + 0x10], edi
        R.m.w32(((R.esi + 0xf3) | 0) >>> 0, 0xa); // 91fa95: mov dword ptr [esi + 0xf3], 0xa
        R.m.w8(((R.esi + 0xee) | 0) >>> 0, 0x0); // 91fa9f: mov byte ptr [esi + 0xee], 0
        R.m.w16(((R.esi + 0xa7) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 91faa6: mov word ptr [esi + 0xa7], di
        R.ecx = (R.m.u32(((0xb5e134) | 0) >>> 0)) | 0; // 91faad: mov ecx, dword ptr [0xb5e134]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 91fab3: cmp ecx, ebp
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 91fab5: mov dword ptr [esp + 0x14], edi
        if (!R.zf) { pc = 0x91fb19; continue; } // 91fab9: jne 0x91fb19
        pc = 0x91fabb; continue;
      case 0x91fabb:
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 91fabb: lea eax, [esp + 0x1c]
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 91fabf: lea ecx, [esp + 0x11c]
        R.push((R.eax >>> 0)); // 91fac6: push eax
        R.push((R.ecx >>> 0)); // 91fac7: push ecx
        R.push((R.ebp >>> 0)); // 91fac8: push ebp
        R.push((R.ebp >>> 0)); // 91fac9: push ebp
        R.push(0xad4afc); // 91faca: push 0xad4afc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 91facf: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 91fad4: add esp, 0x14
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 91fad7: lea edx, [esp + 0x1c]
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 91fadb: lea eax, [esp + 0x11c]
        R.push(0x452); // 91fae2: push 0x452
        R.push((R.edx >>> 0)); // 91fae7: push edx
        R.push((R.eax >>> 0)); // 91fae8: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 91fae9: call 0x90d130
        R.push((R.eax >>> 0)); // 91faee: push eax
        R.push(0x9870e8); // 91faef: push 0x9870e8
        R.push(0xae24d0); // 91faf4: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 91faf9: call 0x944c9f
        R.push((R.ebp >>> 0)); // 91fafe: push ebp
        R.push(0xae24d0); // 91faff: push 0xae24d0
        R.push(0x9870e0); // 91fb04: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 91fb09: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 91fb0e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 91fb11: mov dword ptr [0xb67a34], ebp
        pc = 0x91fb78; continue; // 91fb17: jmp 0x91fb78
      case 0x91fb19:
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 91fb19: lea edx, [esp + 0x14]
        R.push(0x1); // 91fb1d: push 1
        R.push((R.edx >>> 0)); // 91fb1f: push edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 91fb20: mov dx, word ptr [esi + 0x40]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 91fb24: lea eax, [esp + 0x18]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), 0x2, 16)) & 0xffff) << 0)) | 0; // 91fb28: add dx, 2
        R.push((R.eax >>> 0)); // 91fb2c: push eax
        R.eax = (R.m.u32(((0x9cf79c) | 0) >>> 0)) | 0; // 91fb2d: mov eax, dword ptr [0x9cf79c]
        R.push((R.edx >>> 0)); // 91fb32: push edx
        R.push((R.eax >>> 0)); // 91fb33: push eax
        R.call(0x5fa730, { n: 5, thisEcx: true, calleeClean: true }); // 91fb34: call 0x5fa730
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 91fb39: xor dl, dl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 91fb3b: test al, al
        if (R.cLE) { pc = 0x91fb78; continue; } // 91fb3d: jle 0x91fb78
        pc = 0x91fb3f; continue;
      case 0x91fb3f:
        R.ecx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 91fb3f: movsx ecx, dl
        R.ecx = (R.m.u32(((R.esp + R.ecx * 4 + 0x10) | 0) >>> 0)) | 0; // 91fb42: mov ecx, dword ptr [esp + ecx*4 + 0x10]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 91fb46: cmp ecx, edi
        if (R.zf) { pc = 0x91fb78; continue; } // 91fb48: je 0x91fb78
        pc = 0x91fb4a; continue;
      case 0x91fb4a:
        R.ebx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 91fb4a: lea ebx, [ecx + ecx*8]
        R.ebx = (R.shl((R.ebx >>> 0), 0x4, 32)) | 0; // 91fb4d: shl ebx, 4
        R.ebx = (R.add((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 91fb50: add ebx, ecx
        R.ecx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 91fb52: mov ecx, dword ptr [0xae23a8]
        R.ecx = (R.m.u32(((R.ecx + R.ebx * 2 + 0x71) | 0) >>> 0)) | 0; // 91fb58: mov ecx, dword ptr [ecx + ebx*2 + 0x71]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 91fb5c: test ecx, ecx
        if (R.zf) { pc = 0x91fb72; continue; } // 91fb5e: je 0x91fb72
        pc = 0x91fb60; continue;
      case 0x91fb60:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 91fb60: mov ecx, dword ptr [ecx]
        R.ebx = (R.m.u32(((0x9cfa18) | 0) >>> 0)) | 0; // 91fb62: mov ebx, dword ptr [0x9cfa18]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 91fb68: cmp ecx, ebx
        if (!R.zf) { pc = 0x91fb72; continue; } // 91fb6a: jne 0x91fb72
        pc = 0x91fb6c; continue;
      case 0x91fb6c:
        R.m.w8(((R.esi + 0xee) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0xee) | 0) >>> 0), 1, 8)); // 91fb6c: inc byte ptr [esi + 0xee]
        pc = 0x91fb72; continue;
      case 0x91fb72:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 91fb72: inc dl
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 91fb74: cmp dl, al
        if (R.cL) { pc = 0x91fb3f; continue; } // 91fb76: jl 0x91fb3f
        pc = 0x91fb78; continue;
      case 0x91fb78:
        R.eax = (R.m.u32(((0x9cf79c) | 0) >>> 0)) | 0; // 91fb78: mov eax, dword ptr [0x9cf79c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 91fb7d: xor ebx, ebx
        R.push((R.ebx >>> 0)); // 91fb7f: push ebx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 91fb80: lea ecx, [eax + eax*2]
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 91fb83: lea edx, [ecx + ecx*8]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 91fb86: shl edx, 2
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 91fb89: sub edx, eax
        R.eax = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 91fb8b: mov eax, dword ptr [0xae23d0]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 91fb90: add edx, eax
        R.push((R.edx >>> 0)); // 91fb92: push edx
        R.call(0x4afd80, { n: 2, thisEcx: false, calleeClean: false }); // 91fb93: call 0x4afd80
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 91fb98: add esp, 8
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 91fb9b: cmp eax, ebx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 91fb9d: mov dword ptr [esp + 0x18], eax
        if (R.zf) { pc = 0x91fbd3; continue; } // 91fba1: je 0x91fbd3
        pc = 0x91fba3; continue;
      case 0x91fba3:
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 91fba3: mov eax, dword ptr [eax + 0x53]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 91fba6: cmp eax, ebx
        if (R.zf) { pc = 0x91fbd3; continue; } // 91fba8: je 0x91fbd3
        pc = 0x91fbaa; continue;
      case 0x91fbaa:
        R.ecx = (R.m.u32(((R.eax + 0x71) | 0) >>> 0)) | 0; // 91fbaa: mov ecx, dword ptr [eax + 0x71]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 91fbad: cmp ecx, ebx
        if (R.zf) { pc = 0x91fbd3; continue; } // 91fbaf: je 0x91fbd3
        pc = 0x91fbb1; continue;
      case 0x91fbb1:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 91fbb1: mov ecx, dword ptr [ecx]
        R.edx = (R.m.u32(((0x9cfa18) | 0) >>> 0)) | 0; // 91fbb3: mov edx, dword ptr [0x9cfa18]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 91fbb9: cmp ecx, edx
        if (!R.zf) { pc = 0x91fbd3; continue; } // 91fbbb: jne 0x91fbd3
        pc = 0x91fbbd; continue;
      case 0x91fbbd:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 91fbbd: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 91fbbf: mov ecx, dword ptr [esp + 0x10]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 91fbc3: cmp eax, ecx
        if (R.zf) { pc = 0x91fbd3; continue; } // 91fbc5: je 0x91fbd3
        pc = 0x91fbc7; continue;
      case 0x91fbc7:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x14) | 0) >>> 0), 32); // 91fbc7: cmp eax, dword ptr [esp + 0x14]
        if (R.zf) { pc = 0x91fbd3; continue; } // 91fbcb: je 0x91fbd3
        pc = 0x91fbcd; continue;
      case 0x91fbcd:
        R.m.w8(((R.esi + 0xee) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0xee) | 0) >>> 0), 1, 8)); // 91fbcd: inc byte ptr [esi + 0xee]
        pc = 0x91fbd3; continue;
      case 0x91fbd3:
        R.edx = (((R.m.u8(((R.esi + 0xee) | 0) >>> 0)) << 24 >> 24)) | 0; // 91fbd3: movsx edx, byte ptr [esi + 0xee]
        R.eax = (0xa) | 0; // 91fbda: mov eax, 0xa
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 91fbdf: sub eax, edx
        R.m.w32(((R.esi + 0xf3) | 0) >>> 0, (R.eax >>> 0)); // 91fbe1: mov dword ptr [esi + 0xf3], eax
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 91fbe7: shl eax, 2
        R.push((R.eax >>> 0)); // 91fbea: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 91fbeb: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 91fbf0: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 91fbf3: cmp eax, ebx
        R.m.w32(((R.esi + 0xef) | 0) >>> 0, (R.eax >>> 0)); // 91fbf5: mov dword ptr [esi + 0xef], eax
        if (!R.zf) { pc = 0x91fc66; continue; } // 91fbfb: jne 0x91fc66
        pc = 0x91fbfd; continue;
      case 0x91fbfd:
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 91fbfd: lea ecx, [esp + 0x11c]
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 91fc04: lea edx, [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 91fc08: push ecx
        R.push((R.edx >>> 0)); // 91fc09: push edx
        R.push((R.ebx >>> 0)); // 91fc0a: push ebx
        R.push((R.ebx >>> 0)); // 91fc0b: push ebx
        R.push(0xad4afc); // 91fc0c: push 0xad4afc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 91fc11: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 91fc16: add esp, 0x14
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 91fc19: lea eax, [esp + 0x11c]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 91fc20: lea ecx, [esp + 0x1c]
        R.push(0x481); // 91fc24: push 0x481
        R.push((R.eax >>> 0)); // 91fc29: push eax
        R.push((R.ecx >>> 0)); // 91fc2a: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 91fc2b: call 0x90d130
        R.push((R.eax >>> 0)); // 91fc30: push eax
        R.push(0x9870e8); // 91fc31: push 0x9870e8
        R.push(0xae24d0); // 91fc36: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 91fc3b: call 0x944c9f
        R.push((R.ebx >>> 0)); // 91fc40: push ebx
        R.push(0xae24d0); // 91fc41: push 0xae24d0
        R.push(0x9870e0); // 91fc46: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 91fc4b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 91fc50: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 91fc53: mov dword ptr [0xb67a34], ebx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 91fc59: xor eax, eax
        R.edi = (R.pop()) | 0; // 91fc5b: pop edi
        R.esi = (R.pop()) | 0; // 91fc5c: pop esi
        R.ebp = (R.pop()) | 0; // 91fc5d: pop ebp
        R.ebx = (R.pop()) | 0; // 91fc5e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 91fc5f: add esp, 0x20c
        return R.ret(0); // 91fc65: ret 
      case 0x91fc66:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 91fc66: mov eax, dword ptr [0xae2350]
        R.edi = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 91fc6b: mov edi, dword ptr [0xae23a8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 91fc71: test eax, eax
        if (R.cLE) { pc = 0x91fce0; continue; } // 91fc73: jle 0x91fce0
        pc = 0x91fc75; continue;
      case 0x91fc75:
        R.eax = (R.m.u32(((R.edi + 0x71) | 0) >>> 0)) | 0; // 91fc75: mov eax, dword ptr [edi + 0x71]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 91fc78: test eax, eax
        if (R.zf) { pc = 0x91fccd; continue; } // 91fc7a: je 0x91fccd
        pc = 0x91fc7c; continue;
      case 0x91fc7c:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 91fc7c: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cfa18) | 0) >>> 0)) | 0; // 91fc7e: mov eax, dword ptr [0x9cfa18]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 91fc83: cmp edx, eax
        if (!R.zf) { pc = 0x91fccd; continue; } // 91fc85: jne 0x91fccd
        pc = 0x91fc87; continue;
      case 0x91fc87:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 91fc87: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((0x9cf530) | 0) >>> 0)) | 0; // 91fc89: mov ecx, dword ptr [0x9cf530]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 91fc8f: cmp eax, ecx
        if (R.zf) { pc = 0x91fccd; continue; } // 91fc91: je 0x91fccd
        pc = 0x91fc93; continue;
      case 0x91fc93:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf41c) | 0) >>> 0), 32); // 91fc93: cmp eax, dword ptr [0x9cf41c]
        if (R.zf) { pc = 0x91fccd; continue; } // 91fc99: je 0x91fccd
        pc = 0x91fc9b; continue;
      case 0x91fc9b:
        R.sub((R.ebp >>> 0), R.m.u32(((R.esi + 0xf3) | 0) >>> 0), 32); // 91fc9b: cmp ebp, dword ptr [esi + 0xf3]
        if (!R.cL) { pc = 0x91fccd; continue; } // 91fca1: jge 0x91fccd
        pc = 0x91fca3; continue;
      case 0x91fca3:
        R.push((R.edi >>> 0)); // 91fca3: push edi
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 91fca4: call 0x53b3d0
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 91fca9: mov ecx, dword ptr [edi]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 91fcab: mov edx, dword ptr [esp + 0x14]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 91fcaf: add esp, 4
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 91fcb2: cmp ecx, edx
        if (R.zf) { pc = 0x91fccd; continue; } // 91fcb4: je 0x91fccd
        pc = 0x91fcb6; continue;
      case 0x91fcb6:
        R.sub((R.ecx >>> 0), R.m.u32(((R.esp + 0x14) | 0) >>> 0), 32); // 91fcb6: cmp ecx, dword ptr [esp + 0x14]
        if (R.zf) { pc = 0x91fccd; continue; } // 91fcba: je 0x91fccd
        pc = 0x91fcbc; continue;
      case 0x91fcbc:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x18) | 0) >>> 0), 32); // 91fcbc: cmp eax, dword ptr [esp + 0x18]
        if (R.zf) { pc = 0x91fccd; continue; } // 91fcc0: je 0x91fccd
        pc = 0x91fcc2; continue;
      case 0x91fcc2:
        R.ecx = (R.m.u32(((R.esi + 0xef) | 0) >>> 0)) | 0; // 91fcc2: mov ecx, dword ptr [esi + 0xef]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 91fcc8: inc ebp
        R.m.w32(((R.ecx + R.ebp * 4 + -0x4) | 0) >>> 0, (R.eax >>> 0)); // 91fcc9: mov dword ptr [ecx + ebp*4 - 4], eax
        pc = 0x91fccd; continue;
      case 0x91fccd:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 91fccd: mov eax, dword ptr [0xae2350]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 91fcd2: inc ebx
        R.edx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 91fcd3: movsx edx, bx
        R.edi = (R.add((R.edi >>> 0), 0x122, 32)) | 0; // 91fcd6: add edi, 0x122
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 91fcdc: cmp edx, eax
        if (R.cL) { pc = 0x91fc75; continue; } // 91fcde: jl 0x91fc75
        pc = 0x91fce0; continue;
      case 0x91fce0:
        R.sub((R.ebp >>> 0), R.m.u32(((R.esi + 0xf3) | 0) >>> 0), 32); // 91fce0: cmp ebp, dword ptr [esi + 0xf3]
        if (R.zf) { pc = 0x91fcf5; continue; } // 91fce6: je 0x91fcf5
        pc = 0x91fce8; continue;
      case 0x91fce8:
        R.edi = (R.pop()) | 0; // 91fce8: pop edi
        R.esi = (R.pop()) | 0; // 91fce9: pop esi
        R.ebp = (R.pop()) | 0; // 91fcea: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 91fceb: xor eax, eax
        R.ebx = (R.pop()) | 0; // 91fced: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 91fcee: add esp, 0x20c
        return R.ret(0); // 91fcf4: ret 
      case 0x91fcf5:
        R.eax = (R.m.u32(((R.esi + 0xef) | 0) >>> 0)) | 0; // 91fcf5: mov eax, dword ptr [esi + 0xef]
        R.push(0x4b07d0); // 91fcfb: push 0x4b07d0
        R.push(0x4); // 91fd00: push 4
        R.push((R.ebp >>> 0)); // 91fd02: push ebp
        R.push((R.eax >>> 0)); // 91fd03: push eax
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 91fd04: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 91fd09: add esp, 0x10
        R.eax = (0x1) | 0; // 91fd0c: mov eax, 1
        R.edi = (R.pop()) | 0; // 91fd11: pop edi
        R.esi = (R.pop()) | 0; // 91fd12: pop esi
        R.ebp = (R.pop()) | 0; // 91fd13: pop ebp
        R.ebx = (R.pop()) | 0; // 91fd14: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 91fd15: add esp, 0x20c
        return R.ret(0); // 91fd1b: ret 
      default: throw new Error(`f_91fa80: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
