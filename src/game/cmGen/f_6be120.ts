// 0x6be120 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4b0700=1, 6854a0=2tc, 6ce310=7tc, 6d6f70=7tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6be120(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6be120;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6be120:
        R.esp = (R.sub((R.esp >>> 0), 0x10, 32)) | 0; // 6be120: sub esp, 0x10
        R.push((R.ebx >>> 0)); // 6be123: push ebx
        R.push((R.esi >>> 0)); // 6be124: push esi
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6be125: mov ebx, dword ptr [esp + 0x1c]
        R.esi = ((R.ecx >>> 0)) | 0; // 6be129: mov esi, ecx
        R.m.w8(((R.esp + 0xa) | 0) >>> 0, 0x0); // 6be12b: mov byte ptr [esp + 0xa], 0
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 6be130: mov dword ptr [esp + 0x14], 0
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6be138: mov eax, dword ptr [esi + 0x4792]
        R.sub(R.m.u16(((R.eax + 0x32) | 0) >>> 0), 0x0, 16); // 6be13e: cmp word ptr [eax + 0x32], 0
        if (!R.zf) { pc = 0x6be1b2; continue; } // 6be143: jne 0x6be1b2
        pc = 0x6be145; continue;
      case 0x6be145:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6be145: mov eax, dword ptr [eax]
        R.push((R.eax >>> 0)); // 6be147: push eax
        R.call(0x4b0700, { n: 1, thisEcx: false, calleeClean: false }); // 6be148: call 0x4b0700
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6be14d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6be150: test eax, eax
        if (!R.zf) { pc = 0x6be1b2; continue; } // 6be152: jne 0x6be1b2
        pc = 0x6be154; continue;
      case 0x6be154:
        R.ecx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6be154: mov ecx, dword ptr [esi + 0x4792]
        R.sub(R.m.u16(((R.ecx + 0x30) | 0) >>> 0), 0x82, 16); // 6be15a: cmp word ptr [ecx + 0x30], 0x82
        if (!R.zf) { pc = 0x6be1b2; continue; } // 6be160: jne 0x6be1b2
        pc = 0x6be162; continue;
      case 0x6be162:
        R.push((R.eax >>> 0)); // 6be162: push eax
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 6be163: lea edx, [esp + 0x20]
        R.eax = (((R.esp + 0x12) | 0)) | 0; // 6be167: lea eax, [esp + 0x12]
        R.push((R.edx >>> 0)); // 6be16b: push edx
        R.ecx = (((R.esp + 0x17) | 0)) | 0; // 6be16c: lea ecx, [esp + 0x17]
        R.push((R.eax >>> 0)); // 6be170: push eax
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 6be171: lea edx, [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 6be175: push ecx
        R.eax = (((R.esp + 0x21) | 0)) | 0; // 6be176: lea eax, [esp + 0x21]
        R.push((R.edx >>> 0)); // 6be17a: push edx
        R.push((R.eax >>> 0)); // 6be17b: push eax
        R.push((R.ebx >>> 0)); // 6be17c: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 6be17d: mov ecx, esi
        R.call(0x6ce310, { n: 7, thisEcx: true, calleeClean: true }); // 6be17f: call 0x6ce310
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6be184: test al, al
        if (R.cLE) { pc = 0x6be1b2; continue; } // 6be186: jle 0x6be1b2
        pc = 0x6be188; continue;
      case 0x6be188:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6be188: mov al, byte ptr [esp + 0x1c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6be18c: test al, al
        if (!R.zf) { pc = 0x6be1b2; continue; } // 6be18e: jne 0x6be1b2
        pc = 0x6be190; continue;
      case 0x6be190:
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6be190: mov ecx, dword ptr [esi + 0x8f7a]
        R.push(0x0); // 6be196: push 0
        R.push(0xffffffff); // 6be198: push -1
        R.push(0xffffffff); // 6be19a: push -1
        R.push((R.ebx >>> 0)); // 6be19c: push ebx
        R.push(0xffffffff); // 6be19d: push -1
        R.push((R.esi >>> 0)); // 6be19f: push esi
        R.push(0x2171); // 6be1a0: push 0x2171
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6be1a5: call 0x6d6f70
        R.esi = (R.pop()) | 0; // 6be1aa: pop esi
        R.ebx = (R.pop()) | 0; // 6be1ab: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6be1ac: add esp, 0x10
        return R.ret(1); // 6be1af: ret 4
      case 0x6be1b2:
        R.ecx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6be1b2: mov ecx, dword ptr [esi + 0x4792]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6be1b8: mov edx, dword ptr [ecx]
        R.push((R.edx >>> 0)); // 6be1ba: push edx
        R.call(0x4b0700, { n: 1, thisEcx: false, calleeClean: false }); // 6be1bb: call 0x4b0700
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6be1c0: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6be1c3: test eax, eax
        if (R.zf) { pc = 0x6be211; continue; } // 6be1c5: je 0x6be211
        pc = 0x6be1c7; continue;
      case 0x6be1c7:
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6be1c7: mov eax, dword ptr [esi + 0x4792]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6be1cd: test bl, bl
        if (R.zf) { pc = 0x6be1d6; continue; } // 6be1cf: je 0x6be1d6
        pc = 0x6be1d1; continue;
      case 0x6be1d1:
        R.ecx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6be1d1: mov ecx, dword ptr [eax + 0x20]
        pc = 0x6be1d9; continue; // 6be1d4: jmp 0x6be1d9
      case 0x6be1d6:
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6be1d6: mov ecx, dword ptr [eax + 0x1c]
        pc = 0x6be1d9; continue;
      case 0x6be1d9:
        R.push((R.eax >>> 0)); // 6be1d9: push eax
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6be1da: mov eax, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 6be1dc: push ecx
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6be1dd: mov ecx, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 6be1e3: mov ecx, dword ptr [ecx + eax*4]
        R.call(0x6854a0, { n: 2, thisEcx: true, calleeClean: true }); // 6be1e6: call 0x6854a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6be1eb: test eax, eax
        if (R.zf) { pc = 0x6be24e; continue; } // 6be1ed: je 0x6be24e
        pc = 0x6be1ef; continue;
      case 0x6be1ef:
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6be1ef: mov ecx, dword ptr [esi + 0x8f7a]
        R.push(0x0); // 6be1f5: push 0
        R.push(0xffffffff); // 6be1f7: push -1
        R.push(0xffffffff); // 6be1f9: push -1
        R.push((R.ebx >>> 0)); // 6be1fb: push ebx
        R.push(0xffffffff); // 6be1fc: push -1
        R.push((R.esi >>> 0)); // 6be1fe: push esi
        R.push(0x2170); // 6be1ff: push 0x2170
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6be204: call 0x6d6f70
        R.esi = (R.pop()) | 0; // 6be209: pop esi
        R.ebx = (R.pop()) | 0; // 6be20a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6be20b: add esp, 0x10
        return R.ret(1); // 6be20e: ret 4
      case 0x6be211:
        R.edx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6be211: mov edx, dword ptr [esi + 0x4792]
        R.sub(R.m.u16(((R.edx + 0x30) | 0) >>> 0), 0x96, 16); // 6be217: cmp word ptr [edx + 0x30], 0x96
        if (!R.zf) { pc = 0x6be24e; continue; } // 6be21d: jne 0x6be24e
        pc = 0x6be21f; continue;
      case 0x6be21f:
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 6be21f: lea eax, [esp + 0x1c]
        R.push(0x0); // 6be223: push 0
        R.ecx = (((R.esp + 0x15) | 0)) | 0; // 6be225: lea ecx, [esp + 0x15]
        R.push((R.eax >>> 0)); // 6be229: push eax
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 6be22a: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 6be22e: push ecx
        R.eax = (((R.esp + 0x1b) | 0)) | 0; // 6be22f: lea eax, [esp + 0x1b]
        R.push((R.edx >>> 0)); // 6be233: push edx
        R.ecx = (((R.esp + 0x1e) | 0)) | 0; // 6be234: lea ecx, [esp + 0x1e]
        R.push((R.eax >>> 0)); // 6be238: push eax
        R.push((R.ecx >>> 0)); // 6be239: push ecx
        R.push((R.ebx >>> 0)); // 6be23a: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 6be23b: mov ecx, esi
        R.call(0x6ce310, { n: 7, thisEcx: true, calleeClean: true }); // 6be23d: call 0x6ce310
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6be242: test al, al
        if (R.cLE) { pc = 0x6be24e; continue; } // 6be244: jle 0x6be24e
        pc = 0x6be246; continue;
      case 0x6be246:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6be246: mov al, byte ptr [esp + 0x1c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6be24a: test al, al
        if (R.zf) { pc = 0x6be1ef; continue; } // 6be24c: je 0x6be1ef
        pc = 0x6be24e; continue;
      case 0x6be24e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ebb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6be24e: mov al, byte ptr [esi + 0x8ebb]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6be254: test al, al
        if (R.zf) { pc = 0x6be419; continue; } // 6be256: je 0x6be419
        pc = 0x6be25c; continue;
      case 0x6be25c:
        R.edx = (((R.esp + 0x12) | 0)) | 0; // 6be25c: lea edx, [esp + 0x12]
        R.push(0x0); // 6be260: push 0
        R.eax = (((R.esp + 0x17) | 0)) | 0; // 6be262: lea eax, [esp + 0x17]
        R.push((R.edx >>> 0)); // 6be266: push edx
        R.ecx = (((R.esp + 0x15) | 0)) | 0; // 6be267: lea ecx, [esp + 0x15]
        R.push((R.eax >>> 0)); // 6be26b: push eax
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 6be26c: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 6be270: push ecx
        R.eax = (((R.esp + 0x1b) | 0)) | 0; // 6be271: lea eax, [esp + 0x1b]
        R.push((R.edx >>> 0)); // 6be275: push edx
        R.push((R.eax >>> 0)); // 6be276: push eax
        R.push((R.ebx >>> 0)); // 6be277: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 6be278: mov ecx, esi
        R.call(0x6ce310, { n: 7, thisEcx: true, calleeClean: true }); // 6be27a: call 0x6ce310
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6be27f: mov al, byte ptr [esp + 0xb]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6be283: mov cl, byte ptr [esp + 0xc]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6be287: cmp al, cl
        if (!R.cLE) { pc = 0x6be3ff; continue; } // 6be289: jg 0x6be3ff
        pc = 0x6be28f; continue;
      case 0x6be28f:
        if (!R.zf) { pc = 0x6be29d; continue; } // 6be28f: jne 0x6be29d
        pc = 0x6be291; continue;
      case 0x6be291:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6be291: mov al, byte ptr [esp + 0xd]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6be295: test al, al
        if (!R.zf) { pc = 0x6be3ff; continue; } // 6be297: jne 0x6be3ff
        pc = 0x6be29d; continue;
      case 0x6be29d:
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6be29d: movsx ecx, bl
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6be2a0: fld dword ptr [esp + 0x14]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6be2a4: xor dl, dl
        R.eax = (((R.ecx * 8) | 0)) | 0; // 6be2a6: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6be2ad: sub eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6be2af: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6be2b2: sub eax, ecx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6be2b4: lea ecx, [eax + eax*4]
        R.eax = (((R.esi + R.ecx * 8 + 0x47b1) | 0)) | 0; // 6be2b7: lea eax, [esi + ecx*8 + 0x47b1]
        pc = 0x6be2be; continue;
      case 0x6be2be:
        R.sub(((R.edx >>> 0) & 0xff), 0xa, 8); // 6be2be: cmp dl, 0xa
        if (R.cLE) { pc = 0x6be2c9; continue; } // 6be2c1: jle 0x6be2c9
        pc = 0x6be2c3; continue;
      case 0x6be2c3:
        R.sub(R.m.u8(((R.eax + 0x4) | 0) >>> 0), 0xff, 8); // 6be2c3: cmp byte ptr [eax + 4], 0xff
        if (R.zf) { pc = 0x6be2de; continue; } // 6be2c7: je 0x6be2de
        pc = 0x6be2c9; continue;
      case 0x6be2c9:
        R.ecx = (((R.m.u8(((R.eax) | 0) >>> 0)) << 24 >> 24)) | 0; // 6be2c9: movsx ecx, byte ptr [eax]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 6be2cc: mov dword ptr [esp + 0x1c], ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0xa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6be2d0: mov cl, byte ptr [esp + 0xa]
        R.st[0] = R.st[0] + R.m.s32(((R.esp + 0x1c) | 0) >>> 0); // 6be2d4: fiadd dword ptr [esp + 0x1c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6be2d8: inc cl
        R.m.w8(((R.esp + 0xa) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6be2da: mov byte ptr [esp + 0xa], cl
        pc = 0x6be2de; continue;
      case 0x6be2de:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6be2de: inc dl
        R.eax = (R.add((R.eax >>> 0), 0x1be, 32)) | 0; // 6be2e0: add eax, 0x1be
        R.sub(((R.edx >>> 0) & 0xff), 0x14, 8); // 6be2e5: cmp dl, 0x14
        if (R.cL) { pc = 0x6be2be; continue; } // 6be2e8: jl 0x6be2be
        pc = 0x6be2ea; continue;
      case 0x6be2ea:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6be2ea: mov al, byte ptr [esp + 0xa]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6be2ee: test al, al
        if (R.zf) { pc = 0x6be303; continue; } // 6be2f0: je 0x6be303
        pc = 0x6be2f2; continue;
      case 0x6be2f2:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6be2f2: movsx edx, al
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6be2f5: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6be2f9: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[1] / R.st[0]; // 6be2fd: fdivr st(1)
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 6be2ff: fstp dword ptr [esp + 0x1c]
        pc = 0x6be303; continue;
      case 0x6be303:
        R.fpop(); // 6be303: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 6be305: fld dword ptr [esp + 0x1c]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6be309: test bl, bl
        if (!R.zf) { pc = 0x6be392; continue; } // 6be30b: jne 0x6be392
        pc = 0x6be311; continue;
      case 0x6be311:
        R.fcom(R.st[0], 7.0); R.fpop(); // 6be311: fcomp qword ptr [0x968988]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6be317: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6be319: test ah, 1
        if (R.zf) { pc = 0x6be4d7; continue; } // 6be31c: je 0x6be4d7
        pc = 0x6be322; continue;
      case 0x6be322:
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6be322: mov eax, dword ptr [esi + 0x4792]
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6be328: mov ecx, dword ptr [eax + 0x1c]
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6be32b: mov eax, dword ptr [eax + 0x20]
        R.edx = (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6be32e: movsx edx, word ptr [ecx + 0x80]
        R.ecx = (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6be335: movsx ecx, word ptr [eax + 0x80]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 6be33c: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6be340: fild dword ptr [esp + 0x14]
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 6be344: fld dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.5; // 6be348: fmul qword ptr [0x968968]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 6be34e: mov dword ptr [esp + 0x1c], ecx
        R.st[0] = R.st[0] - 2.0; // 6be352: fsub qword ptr [0x968950]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 6be358: fxch st(1)
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6be35a: fild dword ptr [esp + 0x1c]
        R.st[2] = R.st[2] * R.st[0]; R.fpop(); // 6be35e: fmulp st(2)
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 6be360: fxch st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6be362: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6be364: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6be366: test ah, 1
        if (R.zf) { pc = 0x6be4d7; continue; } // 6be369: je 0x6be4d7
        pc = 0x6be36f; continue;
      case 0x6be36f:
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6be36f: mov ecx, dword ptr [esi + 0x8f7a]
        R.push(0x0); // 6be375: push 0
        R.push(0xffffffff); // 6be377: push -1
        R.push(0xffffffff); // 6be379: push -1
        R.push(0x0); // 6be37b: push 0
        R.push(0xffffffff); // 6be37d: push -1
        R.push((R.esi >>> 0)); // 6be37f: push esi
        R.push(0x2121); // 6be380: push 0x2121
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6be385: call 0x6d6f70
        R.esi = (R.pop()) | 0; // 6be38a: pop esi
        R.ebx = (R.pop()) | 0; // 6be38b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6be38c: add esp, 0x10
        return R.ret(1); // 6be38f: ret 4
      case 0x6be392:
        R.fcom(R.st[0], 6.67); R.fpop(); // 6be392: fcomp qword ptr [0x96d2e8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6be398: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6be39a: test ah, 1
        if (R.zf) { pc = 0x6be419; continue; } // 6be39d: je 0x6be419
        pc = 0x6be39f; continue;
      case 0x6be39f:
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6be39f: mov eax, dword ptr [esi + 0x4792]
        R.edx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6be3a5: mov edx, dword ptr [eax + 0x20]
        R.ecx = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6be3a8: movsx ecx, word ptr [edx + 0x80]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 6be3af: mov dword ptr [esp + 0x14], ecx
        R.edx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6be3b3: mov edx, dword ptr [eax + 0x1c]
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6be3b6: fild dword ptr [esp + 0x14]
        R.eax = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6be3ba: movsx eax, word ptr [edx + 0x80]
        R.st[0] = R.st[0] * 0.8; // 6be3c1: fmul qword ptr [0x9689b0]
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 6be3c7: fld dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.5; // 6be3cb: fmul qword ptr [0x968968]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 6be3d1: mov dword ptr [esp + 0x1c], eax
        R.st[0] = R.st[0] - 2.0; // 6be3d5: fsub qword ptr [0x968950]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 6be3db: fxch st(1)
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6be3dd: fild dword ptr [esp + 0x1c]
        R.st[2] = R.st[2] * R.st[0]; R.fpop(); // 6be3e1: fmulp st(2)
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 6be3e3: fxch st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6be3e5: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6be3e7: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6be3e9: test ah, 1
        if (R.zf) { pc = 0x6be419; continue; } // 6be3ec: je 0x6be419
        pc = 0x6be3ee; continue;
      case 0x6be3ee:
        R.push(0x0); // 6be3ee: push 0
        R.push(0xffffffff); // 6be3f0: push -1
        R.push(0xffffffff); // 6be3f2: push -1
        R.push((R.ebx >>> 0)); // 6be3f4: push ebx
        R.push(0xffffffff); // 6be3f5: push -1
        R.push((R.esi >>> 0)); // 6be3f7: push esi
        R.push(0x2121); // 6be3f8: push 0x2121
        pc = 0x6be40e; continue; // 6be3fd: jmp 0x6be40e
      case 0x6be3ff:
        R.push(0x0); // 6be3ff: push 0
        R.push(0xffffffff); // 6be401: push -1
        R.push(0xffffffff); // 6be403: push -1
        R.push((R.ebx >>> 0)); // 6be405: push ebx
        R.push(0xffffffff); // 6be406: push -1
        R.push((R.esi >>> 0)); // 6be408: push esi
        R.push(0x2120); // 6be409: push 0x2120
        pc = 0x6be40e; continue;
      case 0x6be40e:
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6be40e: mov ecx, dword ptr [esi + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6be414: call 0x6d6f70
        pc = 0x6be419; continue;
      case 0x6be419:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 6be419: cmp bl, 1
        if (!R.zf) { pc = 0x6be4d7; continue; } // 6be41c: jne 0x6be4d7
        pc = 0x6be422; continue;
      case 0x6be422:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1a8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6be422: mov al, byte ptr [esi + 0x1a8]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6be428: test al, al
        if (!R.zf) { pc = 0x6be4d7; continue; } // 6be42a: jne 0x6be4d7
        pc = 0x6be430; continue;
      case 0x6be430:
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6be430: mov eax, dword ptr [esi + 0x4792]
        R.sub(R.m.u16(((R.eax + 0x32) | 0) >>> 0), 0x0, 16); // 6be436: cmp word ptr [eax + 0x32], 0
        if (!R.zf) { pc = 0x6be489; continue; } // 6be43b: jne 0x6be489
        pc = 0x6be43d; continue;
      case 0x6be43d:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6be43d: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 6be43f: push ecx
        R.call(0x4b0700, { n: 1, thisEcx: false, calleeClean: false }); // 6be440: call 0x4b0700
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6be445: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6be448: test eax, eax
        if (!R.zf) { pc = 0x6be489; continue; } // 6be44a: jne 0x6be489
        pc = 0x6be44c; continue;
      case 0x6be44c:
        R.edx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6be44c: mov edx, dword ptr [esi + 0x4792]
        R.sub(R.m.u16(((R.edx + 0x30) | 0) >>> 0), 0x82, 16); // 6be452: cmp word ptr [edx + 0x30], 0x82
        if (!R.zf) { pc = 0x6be489; continue; } // 6be458: jne 0x6be489
        pc = 0x6be45a; continue;
      case 0x6be45a:
        R.push((R.eax >>> 0)); // 6be45a: push eax
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 6be45b: lea eax, [esp + 0x20]
        R.ecx = (((R.esp + 0x15) | 0)) | 0; // 6be45f: lea ecx, [esp + 0x15]
        R.push((R.eax >>> 0)); // 6be463: push eax
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 6be464: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 6be468: push ecx
        R.eax = (((R.esp + 0x1b) | 0)) | 0; // 6be469: lea eax, [esp + 0x1b]
        R.push((R.edx >>> 0)); // 6be46d: push edx
        R.ecx = (((R.esp + 0x1e) | 0)) | 0; // 6be46e: lea ecx, [esp + 0x1e]
        R.push((R.eax >>> 0)); // 6be472: push eax
        R.push((R.ecx >>> 0)); // 6be473: push ecx
        R.push(0x0); // 6be474: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 6be476: mov ecx, esi
        R.call(0x6ce310, { n: 7, thisEcx: true, calleeClean: true }); // 6be478: call 0x6ce310
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6be47d: test al, al
        if (R.cLE) { pc = 0x6be489; continue; } // 6be47f: jle 0x6be489
        pc = 0x6be481; continue;
      case 0x6be481:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6be481: mov al, byte ptr [esp + 0x1c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6be485: test al, al
        if (R.zf) { pc = 0x6be4d7; continue; } // 6be487: je 0x6be4d7
        pc = 0x6be489; continue;
      case 0x6be489:
        R.edx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6be489: mov edx, dword ptr [esi + 0x4792]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 6be48f: mov eax, dword ptr [edx]
        R.push((R.eax >>> 0)); // 6be491: push eax
        R.call(0x4b0700, { n: 1, thisEcx: false, calleeClean: false }); // 6be492: call 0x4b0700
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6be497: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6be49a: test eax, eax
        if (R.zf) { pc = 0x6be4df; continue; } // 6be49c: je 0x6be4df
        pc = 0x6be49e; continue;
      case 0x6be49e:
        R.eax = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6be49e: mov eax, dword ptr [esi + 0x4792]
        R.push((R.eax >>> 0)); // 6be4a4: push eax
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6be4a5: mov ecx, dword ptr [eax + 0x1c]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6be4a8: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6be4aa: mov eax, dword ptr [0xadadfc]
        R.push((R.ecx >>> 0)); // 6be4af: push ecx
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 6be4b0: mov ecx, dword ptr [eax + edx*4]
        R.call(0x6854a0, { n: 2, thisEcx: true, calleeClean: true }); // 6be4b3: call 0x6854a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6be4b8: test eax, eax
        if (!R.zf) { pc = 0x6be4d7; continue; } // 6be4ba: jne 0x6be4d7
        pc = 0x6be4bc; continue;
      case 0x6be4bc:
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6be4bc: mov ecx, dword ptr [esi + 0x8f7a]
        R.push(0x0); // 6be4c2: push 0
        R.push(0xffffffff); // 6be4c4: push -1
        R.push(0xffffffff); // 6be4c6: push -1
        R.push(0x0); // 6be4c8: push 0
        R.push(0xffffffff); // 6be4ca: push -1
        R.push((R.esi >>> 0)); // 6be4cc: push esi
        R.push(0x2001); // 6be4cd: push 0x2001
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6be4d2: call 0x6d6f70
        pc = 0x6be4d7; continue;
      case 0x6be4d7:
        R.esi = (R.pop()) | 0; // 6be4d7: pop esi
        R.ebx = (R.pop()) | 0; // 6be4d8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6be4d9: add esp, 0x10
        return R.ret(1); // 6be4dc: ret 4
      case 0x6be4df:
        R.ecx = (R.m.u32(((R.esi + 0x4792) | 0) >>> 0)) | 0; // 6be4df: mov ecx, dword ptr [esi + 0x4792]
        R.sub(R.m.u16(((R.ecx + 0x30) | 0) >>> 0), 0x96, 16); // 6be4e5: cmp word ptr [ecx + 0x30], 0x96
        if (!R.zf) { pc = 0x6be4bc; continue; } // 6be4eb: jne 0x6be4bc
        pc = 0x6be4ed; continue;
      case 0x6be4ed:
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 6be4ed: lea edx, [esp + 0x1c]
        R.push(0x0); // 6be4f1: push 0
        R.eax = (((R.esp + 0x15) | 0)) | 0; // 6be4f3: lea eax, [esp + 0x15]
        R.push((R.edx >>> 0)); // 6be4f7: push edx
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 6be4f8: lea ecx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 6be4fc: push eax
        R.edx = (((R.esp + 0x1b) | 0)) | 0; // 6be4fd: lea edx, [esp + 0x1b]
        R.push((R.ecx >>> 0)); // 6be501: push ecx
        R.eax = (((R.esp + 0x1e) | 0)) | 0; // 6be502: lea eax, [esp + 0x1e]
        R.push((R.edx >>> 0)); // 6be506: push edx
        R.push((R.eax >>> 0)); // 6be507: push eax
        R.push(0x0); // 6be508: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 6be50a: mov ecx, esi
        R.call(0x6ce310, { n: 7, thisEcx: true, calleeClean: true }); // 6be50c: call 0x6ce310
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6be511: test al, al
        if (R.cLE) { pc = 0x6be4bc; continue; } // 6be513: jle 0x6be4bc
        pc = 0x6be515; continue;
      case 0x6be515:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6be515: mov al, byte ptr [esp + 0x1c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6be519: test al, al
        if (R.zf) { pc = 0x6be4d7; continue; } // 6be51b: je 0x6be4d7
        pc = 0x6be51d; continue;
      case 0x6be51d:
        pc = 0x6be4bc; continue; // 6be51d: jmp 0x6be4bc
      default: throw new Error(`f_6be120: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
