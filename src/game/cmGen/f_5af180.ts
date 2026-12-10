// 0x5af180 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5af180(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5af180;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5af180:
        R.eax = (R.m.u32(((0xae2a5c) | 0) >>> 0)) | 0; // 5af180: mov eax, dword ptr [0xae2a5c]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 5af185: sub esp, 0x200
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5af18b: test eax, eax
        R.push((R.esi >>> 0)); // 5af18d: push esi
        if (!R.zf) { pc = 0x5af1fb; continue; } // 5af18e: jne 0x5af1fb
        pc = 0x5af190; continue;
      case 0x5af190:
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 5af190: lea eax, [esp + 4]
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 5af194: lea ecx, [esp + 0x104]
        R.push((R.eax >>> 0)); // 5af19b: push eax
        R.push((R.ecx >>> 0)); // 5af19c: push ecx
        R.push(0x0); // 5af19d: push 0
        R.push(0x0); // 5af19f: push 0
        R.push(0x9cc208); // 5af1a1: push 0x9cc208
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5af1a6: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5af1ab: add esp, 0x14
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 5af1ae: lea edx, [esp + 4]
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 5af1b2: lea eax, [esp + 0x104]
        R.push(0x1032); // 5af1b9: push 0x1032
        R.push((R.edx >>> 0)); // 5af1be: push edx
        R.push((R.eax >>> 0)); // 5af1bf: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5af1c0: call 0x90d130
        R.push((R.eax >>> 0)); // 5af1c5: push eax
        R.push(0x9870e8); // 5af1c6: push 0x9870e8
        R.push(0xae24d0); // 5af1cb: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5af1d0: call 0x944c9f
        R.push(0x0); // 5af1d5: push 0
        R.push(0xae24d0); // 5af1d7: push 0xae24d0
        R.push(0x9870e0); // 5af1dc: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5af1e1: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5af1e6: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5af1e9: mov dword ptr [0xb67a34], 0
        R.esi = (R.pop()) | 0; // 5af1f3: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5af1f4: add esp, 0x200
        return R.ret(0); // 5af1fa: ret 
      case 0x5af1fb:
        R.ecx = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 5af1fb: mov ecx, dword ptr [esp + 0x208]
        R.edx = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 5af202: mov edx, dword ptr [ecx + 0xc]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 5af205: lea eax, [eax + edx*2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5af208: mov dx, word ptr [eax]
        R.esi = ((R.edx >>> 0)) | 0; // 5af20b: mov esi, edx
        R.esi = (R.logic((R.esi >>> 0) & 0xfffe, 32)) | 0; // 5af20d: and esi, 0xfffe
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 5af213: test si, si
        if (!R.zf) { pc = 0x5af23e; continue; } // 5af216: jne 0x5af23e
        pc = 0x5af218; continue;
      case 0x5af218:
        R.sub(R.m.u16(((R.ecx + 0x28) | 0) >>> 0), 0x7d1, 16); // 5af218: cmp word ptr [ecx + 0x28], 0x7d1
        if (!R.zf) { pc = 0x5af225; continue; } // 5af21e: jne 0x5af225
        pc = 0x5af220; continue;
      case 0x5af220:
        R.m.w16(((R.eax) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 5af220: mov word ptr [eax], si
        pc = 0x5af22b; continue; // 5af223: jmp 0x5af22b
      case 0x5af225:
        R.edx = (R.logic((R.edx >>> 0) | 0x1, 32)) | 0; // 5af225: or edx, 1
        R.m.w16(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5af228: mov word ptr [eax], dx
        pc = 0x5af22b; continue;
      case 0x5af22b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5af22b: mov dl, byte ptr [eax]
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.ecx + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5af22d: mov si, word ptr [ecx + 0x28]
        R.edx = (R.logic((R.edx >>> 0) & 0x1, 32)) | 0; // 5af231: and edx, 1
        R.esi = ((R.esi & 0xffff0000) | (((R.shl(((R.esi >>> 0) & 0xffff), 0x1, 16)) & 0xffff) << 0)) | 0; // 5af234: shl si, 1
        R.edx = (R.logic((R.edx >>> 0) | (R.esi >>> 0), 32)) | 0; // 5af237: or edx, esi
        R.m.w16(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5af239: mov word ptr [eax], dx
        pc = 0x5af26c; continue; // 5af23c: jmp 0x5af26c
      case 0x5af23e:
        R.logic(((R.edx >>> 0) & 0xff) & 0x1, 8); // 5af23e: test dl, 1
        if (R.zf) { pc = 0x5af24e; continue; } // 5af241: je 0x5af24e
        pc = 0x5af243; continue;
      case 0x5af243:
        R.sub(R.m.u16(((R.ecx + 0x28) | 0) >>> 0), 0x7d1, 16); // 5af243: cmp word ptr [ecx + 0x28], 0x7d1
        if (!R.zf) { pc = 0x5af24e; continue; } // 5af249: jne 0x5af24e
        pc = 0x5af24b; continue;
      case 0x5af24b:
        R.m.w16(((R.eax) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 5af24b: mov word ptr [eax], si
        pc = 0x5af24e; continue;
      case 0x5af24e:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5af24e: mov dx, word ptr [eax]
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.ecx + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5af251: mov si, word ptr [ecx + 0x28]
        R.push((R.ebx >>> 0)); // 5af255: push ebx
        R.ebx = ((R.ebx & 0xffff0000) | (((((R.edx >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 5af256: mov bx, dx
        R.ebx = ((R.ebx & 0xffff0000) | (((R.shr(((R.ebx >>> 0) & 0xffff), 0x1, 16)) & 0xffff) << 0)) | 0; // 5af259: shr bx, 1
        R.sub(((R.esi >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 5af25c: cmp si, bx
        R.ebx = (R.pop()) | 0; // 5af25f: pop ebx
        if (R.cBE) { pc = 0x5af26c; continue; } // 5af260: jbe 0x5af26c
        pc = 0x5af262; continue;
      case 0x5af262:
        R.esi = (R.add((R.esi >>> 0), (R.esi >>> 0), 32)) | 0; // 5af262: add esi, esi
        R.edx = (R.logic((R.edx >>> 0) & 0x1, 32)) | 0; // 5af264: and edx, 1
        R.esi = (R.logic((R.esi >>> 0) | (R.edx >>> 0), 32)) | 0; // 5af267: or esi, edx
        R.m.w16(((R.eax) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 5af269: mov word ptr [eax], si
        pc = 0x5af26c; continue;
      case 0x5af26c:
        R.eax = (R.m.u32(((R.ecx + 0x10) | 0) >>> 0)) | 0; // 5af26c: mov eax, dword ptr [ecx + 0x10]
        R.edx = (R.m.u32(((0xae2a5c) | 0) >>> 0)) | 0; // 5af26f: mov edx, dword ptr [0xae2a5c]
        R.eax = (((R.edx + R.eax * 2) | 0)) | 0; // 5af275: lea eax, [edx + eax*2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5af278: mov dx, word ptr [eax]
        R.esi = ((R.edx >>> 0)) | 0; // 5af27b: mov esi, edx
        R.esi = (R.logic((R.esi >>> 0) & 0xfffe, 32)) | 0; // 5af27d: and esi, 0xfffe
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 5af283: test si, si
        if (!R.zf) { pc = 0x5af2b4; continue; } // 5af286: jne 0x5af2b4
        pc = 0x5af288; continue;
      case 0x5af288:
        R.sub(R.m.u16(((R.ecx + 0x28) | 0) >>> 0), 0x7d1, 16); // 5af288: cmp word ptr [ecx + 0x28], 0x7d1
        if (!R.zf) { pc = 0x5af295; continue; } // 5af28e: jne 0x5af295
        pc = 0x5af290; continue;
      case 0x5af290:
        R.m.w16(((R.eax) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 5af290: mov word ptr [eax], si
        pc = 0x5af29b; continue; // 5af293: jmp 0x5af29b
      case 0x5af295:
        R.edx = (R.logic((R.edx >>> 0) | 0x1, 32)) | 0; // 5af295: or edx, 1
        R.m.w16(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5af298: mov word ptr [eax], dx
        pc = 0x5af29b; continue;
      case 0x5af29b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5af29b: mov dl, byte ptr [eax]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5af29d: mov cx, word ptr [ecx + 0x28]
        R.edx = (R.logic((R.edx >>> 0) & 0x1, 32)) | 0; // 5af2a1: and edx, 1
        R.esi = (R.pop()) | 0; // 5af2a4: pop esi
        R.ecx = ((R.ecx & 0xffff0000) | (((R.shl(((R.ecx >>> 0) & 0xffff), 0x1, 16)) & 0xffff) << 0)) | 0; // 5af2a5: shl cx, 1
        R.edx = (R.logic((R.edx >>> 0) | (R.ecx >>> 0), 32)) | 0; // 5af2a8: or edx, ecx
        R.m.w16(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5af2aa: mov word ptr [eax], dx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5af2ad: add esp, 0x200
        return R.ret(0); // 5af2b3: ret 
      case 0x5af2b4:
        R.logic(((R.edx >>> 0) & 0xff) & 0x1, 8); // 5af2b4: test dl, 1
        if (R.zf) { pc = 0x5af2c4; continue; } // 5af2b7: je 0x5af2c4
        pc = 0x5af2b9; continue;
      case 0x5af2b9:
        R.sub(R.m.u16(((R.ecx + 0x28) | 0) >>> 0), 0x7d1, 16); // 5af2b9: cmp word ptr [ecx + 0x28], 0x7d1
        if (!R.zf) { pc = 0x5af2c4; continue; } // 5af2bf: jne 0x5af2c4
        pc = 0x5af2c1; continue;
      case 0x5af2c1:
        R.m.w16(((R.eax) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 5af2c1: mov word ptr [eax], si
        pc = 0x5af2c4; continue;
      case 0x5af2c4:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5af2c4: mov dx, word ptr [eax]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5af2c7: mov cx, word ptr [ecx + 0x28]
        R.esi = ((R.esi & 0xffff0000) | (((((R.edx >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 5af2cb: mov si, dx
        R.esi = ((R.esi & 0xffff0000) | (((R.shr(((R.esi >>> 0) & 0xffff), 0x1, 16)) & 0xffff) << 0)) | 0; // 5af2ce: shr si, 1
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.esi >>> 0) & 0xffff), 16); // 5af2d1: cmp cx, si
        if (R.cBE) { pc = 0x5af2e0; continue; } // 5af2d4: jbe 0x5af2e0
        pc = 0x5af2d6; continue;
      case 0x5af2d6:
        R.ecx = (R.add((R.ecx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5af2d6: add ecx, ecx
        R.edx = (R.logic((R.edx >>> 0) & 0x1, 32)) | 0; // 5af2d8: and edx, 1
        R.ecx = (R.logic((R.ecx >>> 0) | (R.edx >>> 0), 32)) | 0; // 5af2db: or ecx, edx
        R.m.w16(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5af2dd: mov word ptr [eax], cx
        pc = 0x5af2e0; continue;
      case 0x5af2e0:
        R.esi = (R.pop()) | 0; // 5af2e0: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5af2e1: add esp, 0x200
        return R.ret(0); // 5af2e7: ret 
      default: throw new Error(`f_5af180: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
