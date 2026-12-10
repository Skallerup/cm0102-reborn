// 0x8cd240 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 43f460=1tc, 4cf5a0=1tc, 4d1600=6tc, 5a0590=1tc, 867b50=0t, 8e7b50=5tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8cd240(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8cd240;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8cd240:
        R.push(0xffffffff); // 8cd240: push -1
        R.push(0x963f00); // 8cd242: push 0x963f00
        R.eax = (0) | 0; // 8cd247: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 8cd24d: push eax
        /* fs */ // 8cd24e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x10, 32)) | 0; // 8cd255: sub esp, 0x10
        R.push((R.ebx >>> 0)); // 8cd258: push ebx
        R.push((R.ebp >>> 0)); // 8cd259: push ebp
        R.push((R.esi >>> 0)); // 8cd25a: push esi
        R.esi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 8cd25b: mov esi, dword ptr [esp + 0x2c]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8cd25f: mov edx, dword ptr [0xae23b4]
        R.push((R.edi >>> 0)); // 8cd265: push edi
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8cd266: mov eax, dword ptr [esi + 8]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8cd269: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8cd26b: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8cd26e: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8cd271: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8cd273: lea eax, [edx + ecx*4]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 8cd276: mov dword ptr [esp + 0x14], eax
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8cd27a: mov eax, dword ptr [esi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8cd27d: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8cd280: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8cd283: mov ecx, dword ptr [0xae1050]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8cd289: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8cd28c: mov eax, dword ptr [0xae23bc]
        R.ebx = (((R.eax + R.edx * 2) | 0)) | 0; // 8cd291: lea ebx, [eax + edx*2]
        R.push((R.ebx >>> 0)); // 8cd294: push ebx
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8cd295: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cd29a: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8cd29c: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8cd2c8; continue; } // 8cd2a1: je 0x8cd2c8
        pc = 0x8cd2a3; continue;
      case 0x8cd2a3:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cd2a3: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8cd2a6: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 8cd2a9: cmp cl, 5
        if (R.zf) { pc = 0x8cd2c8; continue; } // 8cd2ac: je 0x8cd2c8
        pc = 0x8cd2ae; continue;
      case 0x8cd2ae:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8cd2ae: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8cd2b1: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8cd2b7: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8cd2b9: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8cd2bc: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8cd2bf: add edx, eax
        R.ebp = (((R.ecx + R.edx * 4) | 0)) | 0; // 8cd2c1: lea ebp, [ecx + edx*4]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 8cd2c4: test ebp, ebp
        if (!R.zf) { pc = 0x8cd2d2; continue; } // 8cd2c6: jne 0x8cd2d2
        pc = 0x8cd2c8; continue;
      case 0x8cd2c8:
        R.eax = (0x1) | 0; // 8cd2c8: mov eax, 1
        pc = 0x8cd435; continue; // 8cd2cd: jmp 0x8cd435
      case 0x8cd2d2:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8cd2d2: mov ecx, dword ptr [0xae1050]
        R.push((R.ebx >>> 0)); // 8cd2d8: push ebx
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8cd2d9: call 0x4cf5a0
        R.edi = ((R.eax >>> 0)) | 0; // 8cd2de: mov edi, eax
        R.ecx = ((R.edi >>> 0)) | 0; // 8cd2e0: mov ecx, edi
        R.call(0x867b50, { n: 0, thisEcx: true, calleeClean: false }); // 8cd2e2: call 0x867b50
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cd2e7: test eax, eax
        if (R.zf) { pc = 0x8cd365; continue; } // 8cd2e9: je 0x8cd365
        pc = 0x8cd2eb; continue;
      case 0x8cd2eb:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8cd2eb: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cd2ee: test eax, eax
        if (!R.zf) { pc = 0x8cd365; continue; } // 8cd2f0: jne 0x8cd365
        pc = 0x8cd2f2; continue;
      case 0x8cd2f2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cd2f2: mov al, byte ptr [esi + 0x40]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8cd2f5: test al, al
        if (!R.zf) { pc = 0x8cd365; continue; } // 8cd2f7: jne 0x8cd365
        pc = 0x8cd2f9; continue;
      case 0x8cd2f9:
        R.eax = (R.m.u32(((R.esi + 0x1b) | 0) >>> 0)) | 0; // 8cd2f9: mov eax, dword ptr [esi + 0x1b]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8cd2fc: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.edi + 0x21) | 0) >>> 0)) | 0; // 8cd300: mov eax, dword ptr [edi + 0x21]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x0); // 8cd303: mov dword ptr [esp + 0x28], 0
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 8cd30b: mov dword ptr [esp + 0x30], eax
        R.push(0x4); // 8cd30f: push 4
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 8cd311: lea ecx, [esp + 0x34]
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, 0x1); // 8cd315: mov byte ptr [esp + 0x2c], 1
        R.call(0x43f460, { n: 1, thisEcx: true, calleeClean: true }); // 8cd31a: call 0x43f460
        R.push(0x4); // 8cd31f: push 4
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8cd321: lea ecx, [esp + 0x14]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 8cd325: mov dword ptr [esp + 0x1c], eax
        R.edi = ((R.edx >>> 0)) | 0; // 8cd329: mov edi, edx
        R.call(0x43f460, { n: 1, thisEcx: true, calleeClean: true }); // 8cd32b: call 0x43f460
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 8cd330: cmp edx, edi
        if (R.cL) { pc = 0x8cd340; continue; } // 8cd332: jl 0x8cd340
        pc = 0x8cd334; continue;
      case 0x8cd334:
        if (!R.cLE) { pc = 0x8cd33c; continue; } // 8cd334: jg 0x8cd33c
        pc = 0x8cd336; continue;
      case 0x8cd336:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x18) | 0) >>> 0), 32); // 8cd336: cmp eax, dword ptr [esp + 0x18]
        if (R.cf) { pc = 0x8cd340; continue; } // 8cd33a: jb 0x8cd340
        pc = 0x8cd33c; continue;
      case 0x8cd33c:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 8cd33c: mov al, 1
        pc = 0x8cd342; continue; // 8cd33e: jmp 0x8cd342
      case 0x8cd340:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8cd340: xor al, al
        pc = 0x8cd342; continue;
      case 0x8cd342:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8cd342: test al, al
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0xffffffff); // 8cd344: mov dword ptr [esp + 0x28], 0xffffffff
        if (R.zf) { pc = 0x8cd365; continue; } // 8cd34c: je 0x8cd365
        pc = 0x8cd34e; continue;
      case 0x8cd34e:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 8cd34e: mov eax, dword ptr [esp + 0x38]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cd352: test eax, eax
        if (R.zf) { pc = 0x8cd35b; continue; } // 8cd354: je 0x8cd35b
        pc = 0x8cd356; continue;
      case 0x8cd356:
        R.m.w16(((R.eax) | 0) >>> 0, 0x1b); // 8cd356: mov word ptr [eax], 0x1b
        pc = 0x8cd35b; continue;
      case 0x8cd35b:
        R.eax = (0x1) | 0; // 8cd35b: mov eax, 1
        pc = 0x8cd435; continue; // 8cd360: jmp 0x8cd435
      case 0x8cd365:
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 8cd365: mov ecx, dword ptr [0xae2a38]
        R.push((R.ebp >>> 0)); // 8cd36b: push ebp
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 8cd36c: call 0x5a0590
        R.sub(R.m.u8(((R.eax + 0x165) | 0) >>> 0), 0x1, 8); // 8cd371: cmp byte ptr [eax + 0x165], 1
        if (!R.zf) { pc = 0x8cd433; continue; } // 8cd378: jne 0x8cd433
        pc = 0x8cd37e; continue;
      case 0x8cd37e:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8cd37e: mov edx, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8cd382: mov ecx, dword ptr [0xae1050]
        R.push(0x1); // 8cd388: push 1
        R.push(0x1); // 8cd38a: push 1
        R.push(0x0); // 8cd38c: push 0
        R.push((R.ebx >>> 0)); // 8cd38e: push ebx
        R.push((R.edx >>> 0)); // 8cd38f: push edx
        R.push((R.ebp >>> 0)); // 8cd390: push ebp
        R.call(0x4d1600, { n: 6, thisEcx: true, calleeClean: true }); // 8cd391: call 0x4d1600
        R.push(0x1); // 8cd396: push 1
        R.push(0x0); // 8cd398: push 0
        R.push(0x1); // 8cd39a: push 1
        R.edi = ((R.eax >>> 0)) | 0; // 8cd39c: mov edi, eax
        R.push(0x0); // 8cd39e: push 0
        R.push(0x0); // 8cd3a0: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 8cd3a2: mov ecx, esi
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edi >>> 0)); // 8cd3a4: mov dword ptr [esp + 0x28], edi
        R.call(0x8e7b50, { n: 5, thisEcx: true, calleeClean: true }); // 8cd3a8: call 0x8e7b50
        R.ecx = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 8cd3ad: movsx ecx, word ptr [ebp + 0x80]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 8cd3b4: lea ecx, [ecx + ecx*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 8cd3b7: shl ecx, 2
        R.sub((R.ecx >>> 0), 0x4e20, 32); // 8cd3ba: cmp ecx, 0x4e20
        if (!R.cL) { pc = 0x8cd3c7; continue; } // 8cd3c0: jge 0x8cd3c7
        pc = 0x8cd3c2; continue;
      case 0x8cd3c2:
        R.ecx = (0x4e20) | 0; // 8cd3c2: mov ecx, 0x4e20
        pc = 0x8cd3c7; continue;
      case 0x8cd3c7:
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 8cd3c7: cmp edi, ecx
        if (R.cL) { pc = 0x8cd433; continue; } // 8cd3c9: jl 0x8cd433
        pc = 0x8cd3cb; continue;
      case 0x8cd3cb:
        R.ecx = (((R.eax + R.eax) | 0)) | 0; // 8cd3cb: lea ecx, [eax + eax]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 8cd3ce: cmp ecx, edi
        if (R.cLE) { pc = 0x8cd433; continue; } // 8cd3d0: jle 0x8cd433
        pc = 0x8cd3d2; continue;
      case 0x8cd3d2:
        R.sub((R.eax >>> 0), 0xc350, 32); // 8cd3d2: cmp eax, 0xc350
        if (R.cLE) { pc = 0x8cd433; continue; } // 8cd3d7: jle 0x8cd433
        pc = 0x8cd3d9; continue;
      case 0x8cd3d9:
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 8cd3d9: mov ecx, dword ptr [esp + 0x34]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8cd3dd: test ecx, ecx
        if (R.zf) { pc = 0x8cd41f; continue; } // 8cd3df: je 0x8cd41f
        pc = 0x8cd3e1; continue;
      case 0x8cd3e1:
        R.push(0x1); // 8cd3e1: push 1
        R.push(0x0); // 8cd3e3: push 0
        R.push(0x1); // 8cd3e5: push 1
        R.push(0x0); // 8cd3e7: push 0
        R.push(0x0); // 8cd3e9: push 0
        R.call(0x8e7b50, { n: 5, thisEcx: true, calleeClean: true }); // 8cd3eb: call 0x8e7b50
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 8cd3f0: mov dword ptr [esp + 0x30], eax
        R.fpush(R.m.s32(((R.esp + 0x30) | 0) >>> 0)); // 8cd3f4: fild dword ptr [esp + 0x30]
        R.st[0] = R.st[0] * 1.3; // 8cd3f8: fmul qword ptr [0x968de8]
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 8cd3fe: fild dword ptr [esp + 0x14]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 8cd402: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8cd404: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 8cd406: test ah, 1
        if (R.zf) { pc = 0x8cd433; continue; } // 8cd409: je 0x8cd433
        pc = 0x8cd40b; continue;
      case 0x8cd40b:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 8cd40b: mov eax, dword ptr [esp + 0x38]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cd40f: test eax, eax
        if (R.zf) { pc = 0x8cd42c; continue; } // 8cd411: je 0x8cd42c
        pc = 0x8cd413; continue;
      case 0x8cd413:
        R.m.w16(((R.eax) | 0) >>> 0, 0x1c); // 8cd413: mov word ptr [eax], 0x1c
        R.eax = (0x1) | 0; // 8cd418: mov eax, 1
        pc = 0x8cd435; continue; // 8cd41d: jmp 0x8cd435
      case 0x8cd41f:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 8cd41f: mov eax, dword ptr [esp + 0x38]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cd423: test eax, eax
        if (R.zf) { pc = 0x8cd42c; continue; } // 8cd425: je 0x8cd42c
        pc = 0x8cd427; continue;
      case 0x8cd427:
        R.m.w16(((R.eax) | 0) >>> 0, 0x1c); // 8cd427: mov word ptr [eax], 0x1c
        pc = 0x8cd42c; continue;
      case 0x8cd42c:
        R.eax = (0x1) | 0; // 8cd42c: mov eax, 1
        pc = 0x8cd435; continue; // 8cd431: jmp 0x8cd435
      case 0x8cd433:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8cd433: xor eax, eax
        pc = 0x8cd435; continue;
      case 0x8cd435:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8cd435: mov ecx, dword ptr [esp + 0x20]
        R.edi = (R.pop()) | 0; // 8cd439: pop edi
        R.esi = (R.pop()) | 0; // 8cd43a: pop esi
        R.ebp = (R.pop()) | 0; // 8cd43b: pop ebp
        R.ebx = (R.pop()) | 0; // 8cd43c: pop ebx
        /* fs */ // 8cd43d: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 8cd444: add esp, 0x1c
        return R.ret(3); // 8cd447: ret 0xc
      default: throw new Error(`f_8cd240: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
