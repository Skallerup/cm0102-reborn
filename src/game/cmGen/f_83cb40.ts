// 0x83cb40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 4cb250=3tc, 4cc0b0=2tc, 4cc0f0=2tc, 4cc9e0=2tc, 4cf5f0=2tc, 4cf6d0=1tc, 53b900=1, 53c590=3, 53ca90=1, 540a50=3, 541f90=3, 549ef0=2tc, 54c5b0=2tc, 54cdb0=2tc, 5fd210=1c, 5fea50=2c, 600a50=5, 600e90=0, 62c3d0=1tc, 62ece0=1tc, 62ed70=1tc, 690890=2c, 69d1b0=4c, 6e2000=15, 6e6340=6, 6e86d0=5t, 7a7ed0=2tc, 7bca90=3, 83bf40=1tc, 83c090=1tc, 842320=2tc, 843e10=4tc, 844540=2tc, 849ce0=4tc, 85fa00=0t, 8c16b0=3tc, 8c1870=1tc, 8c5cf0=3tc, 8c5e40=2tc, 8cca10=2tc, 945333=4, 946464=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_83cb40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x83cb40;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x83cb40:
        R.esp = (R.sub((R.esp >>> 0), 0x8a4, 32)) | 0; // 83cb40: sub esp, 0x8a4
        R.eax = (R.m.u32(((0xdd6ecc) | 0) >>> 0)) | 0; // 83cb46: mov eax, dword ptr [0xdd6ecc]
        R.push((R.ebx >>> 0)); // 83cb4b: push ebx
        R.push((R.ebp >>> 0)); // 83cb4c: push ebp
        R.push((R.esi >>> 0)); // 83cb4d: push esi
        R.push((R.edi >>> 0)); // 83cb4e: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 83cb4f: mov edi, ecx
        R.ecx = (R.m.u32(((0xdd6ec8) | 0) >>> 0)) | 0; // 83cb51: mov ecx, dword ptr [0xdd6ec8]
        R.push((R.eax >>> 0)); // 83cb57: push eax
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 83cb58: xor esi, esi
        R.push((R.ecx >>> 0)); // 83cb5a: push ecx
        R.ecx = (0xae2c90) | 0; // 83cb5b: mov ecx, 0xae2c90
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.edi >>> 0)); // 83cb60: mov dword ptr [esp + 0x64], edi
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.esi >>> 0)); // 83cb64: mov dword ptr [esp + 0x34], esi
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.esi >>> 0)); // 83cb68: mov dword ptr [esp + 0x38], esi
        R.m.w32(((R.esp + 0x68) | 0) >>> 0, (R.esi >>> 0)); // 83cb6c: mov dword ptr [esp + 0x68], esi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 83cb70: mov dword ptr [esp + 0x20], esi
        R.m.w32(((R.esp + 0x80) | 0) >>> 0, (R.esi >>> 0)); // 83cb74: mov dword ptr [esp + 0x80], esi
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 83cb7b: call 0x54cdb0
        R.ebp = (R.m.u32(((R.esp + 0x8bc) | 0) >>> 0)) | 0; // 83cb80: mov ebp, dword ptr [esp + 0x8bc]
        R.push((R.esi >>> 0)); // 83cb87: push esi
        R.push((R.esi >>> 0)); // 83cb88: push esi
        R.push(0x1); // 83cb89: push 1
        R.push((R.esi >>> 0)); // 83cb8b: push esi
        R.push((R.ebp >>> 0)); // 83cb8c: push ebp
        R.m.w32(((R.esp + 0x7c) | 0) >>> 0, (R.eax >>> 0)); // 83cb8d: mov dword ptr [esp + 0x7c], eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 83cb91: call 0x600a50
        R.ebx = (R.m.u32(((R.esp + 0x8cc) | 0) >>> 0)) | 0; // 83cb96: mov ebx, dword ptr [esp + 0x8cc]
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 83cb9d: add esp, 0x14
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 83cba0: neg eax
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 83cba2: mov edx, dword ptr [ebx]
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 83cba4: sbb eax, eax
        R.eax = (R.logic((R.eax >>> 0) & 0xffffeffe, 32)) | 0; // 83cba6: and eax, 0xffffeffe
        R.eax = (R.add((R.eax >>> 0), 0x1802, 32)) | 0; // 83cbab: add eax, 0x1802
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 83cbb0: mov dword ptr [esp + 0x44], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x23) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83cbb4: mov al, byte ptr [edx + 0x23]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 83cbb7: cmp al, 0xff
        if (!R.zf) { pc = 0x83cbc3; continue; } // 83cbb9: jne 0x83cbc3
        pc = 0x83cbbb; continue;
      case 0x83cbbb:
        R.m.w8(((R.esp + 0x8c4) | 0) >>> 0, 0x1); // 83cbbb: mov byte ptr [esp + 0x8c4], 1
        pc = 0x83cbc3; continue;
      case 0x83cbc3:
        R.push((R.ebp >>> 0)); // 83cbc3: push ebp
        R.m.w8(((R.ebx + 0x8) | 0) >>> 0, 0x0); // 83cbc4: mov byte ptr [ebx + 8], 0
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 83cbc8: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 83cbcd: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83cbd0: test eax, eax
        if (!R.zf) { pc = 0x83cc16; continue; } // 83cbd2: jne 0x83cc16
        pc = 0x83cbd4; continue;
      case 0x83cbd4:
        R.sub(R.m.u32(((R.ebp + 0x53) | 0) >>> 0), (R.esi >>> 0), 32); // 83cbd4: cmp dword ptr [ebp + 0x53], esi
        if (R.zf) { pc = 0x83cc16; continue; } // 83cbd7: je 0x83cc16
        pc = 0x83cbd9; continue;
      case 0x83cbd9:
        R.push((R.esi >>> 0)); // 83cbd9: push esi
        R.push((R.esi >>> 0)); // 83cbda: push esi
        R.push(0x1); // 83cbdb: push 1
        R.push((R.esi >>> 0)); // 83cbdd: push esi
        R.push((R.ebp >>> 0)); // 83cbde: push ebp
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 83cbdf: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 83cbe4: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83cbe7: test eax, eax
        if (R.zf) { pc = 0x83cbf6; continue; } // 83cbe9: je 0x83cbf6
        pc = 0x83cbeb; continue;
      case 0x83cbeb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x8c0) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83cbeb: mov al, byte ptr [esp + 0x8c0]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 83cbf2: test al, al
        if (!R.zf) { pc = 0x83cc16; continue; } // 83cbf4: jne 0x83cc16
        pc = 0x83cbf6; continue;
      case 0x83cbf6:
        R.sub(R.m.u8(((R.ebp + 0x64) | 0) >>> 0), 0x3, 8); // 83cbf6: cmp byte ptr [ebp + 0x64], 3
        if (R.zf) { pc = 0x83cc16; continue; } // 83cbfa: je 0x83cc16
        pc = 0x83cbfc; continue;
      case 0x83cbfc:
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 83cbfc: lea eax, [esp + 0x3c]
        R.push(0x1); // 83cc00: push 1
        R.push((R.eax >>> 0)); // 83cc02: push eax
        R.push((R.ebp >>> 0)); // 83cc03: push ebp
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 83cc04: call 0x540a50
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 83cc09: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83cc0c: test eax, eax
        if (R.zf) { pc = 0x83cc27; continue; } // 83cc0e: je 0x83cc27
        pc = 0x83cc10; continue;
      case 0x83cc10:
        R.sub(R.m.u32(((R.esp + 0x3c) | 0) >>> 0), (R.esi >>> 0), 32); // 83cc10: cmp dword ptr [esp + 0x3c], esi
        if (!R.zf) { pc = 0x83cc2b; continue; } // 83cc14: jne 0x83cc2b
        pc = 0x83cc16; continue;
      case 0x83cc16:
        R.m.w8(((R.ebx + 0x4) | 0) >>> 0, 0x0); // 83cc16: mov byte ptr [ebx + 4], 0
        pc = 0x83cc1a; continue;
      case 0x83cc1a:
        R.edi = (R.pop()) | 0; // 83cc1a: pop edi
        R.esi = (R.pop()) | 0; // 83cc1b: pop esi
        R.ebp = (R.pop()) | 0; // 83cc1c: pop ebp
        R.ebx = (R.pop()) | 0; // 83cc1d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8a4, 32)) | 0; // 83cc1e: add esp, 0x8a4
        return R.ret(4); // 83cc24: ret 0x10
      case 0x83cc27:
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.esi >>> 0)); // 83cc27: mov dword ptr [esp + 0x3c], esi
        pc = 0x83cc2b; continue;
      case 0x83cc2b:
        R.push(0xffffffff); // 83cc2b: push -1
        R.push((R.ebp >>> 0)); // 83cc2d: push ebp
        R.ecx = ((R.edi >>> 0)) | 0; // 83cc2e: mov ecx, edi
        R.call(0x844540, { n: 2, thisEcx: true, calleeClean: true }); // 83cc30: call 0x844540
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 83cc35: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83cc37: mov al, byte ptr [ebx + 4]
        if (!R.zf) { pc = 0x83ccc8; continue; } // 83cc3a: jne 0x83ccc8
        pc = 0x83cc40; continue;
      case 0x83cc40:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 83cc40: cmp al, 2
        if (!R.zf) { pc = 0x83cc68; continue; } // 83cc42: jne 0x83cc68
        pc = 0x83cc44; continue;
      case 0x83cc44:
        R.push((R.esi >>> 0)); // 83cc44: push esi
        R.push((R.esi >>> 0)); // 83cc45: push esi
        R.push(0x1); // 83cc46: push 1
        R.push(0x1); // 83cc48: push 1
        R.push((R.ebp >>> 0)); // 83cc4a: push ebp
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 83cc4b: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 83cc50: add esp, 0x14
        R.m.w8(((R.ebx + 0x4) | 0) >>> 0, 0x1); // 83cc53: mov byte ptr [ebx + 4], 1
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 83cc57: neg eax
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 83cc59: sbb eax, eax
        R.m.w8(((R.esp + 0x8c4) | 0) >>> 0, 0x1); // 83cc5b: mov byte ptr [esp + 0x8c4], 1
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 83cc63: inc eax
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.eax >>> 0)); // 83cc64: mov dword ptr [esp + 0x60], eax
        pc = 0x83cc68; continue;
      case 0x83cc68:
        R.ecx = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 83cc68: mov ecx, dword ptr [ebp + 0x53]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83cc6b: mov al, byte ptr [ecx + 0x11c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 83cc71: test al, al
        if (R.zf) { pc = 0x83cc88; continue; } // 83cc73: je 0x83cc88
        pc = 0x83cc75; continue;
      case 0x83cc75:
        R.eax = (R.m.u32(((R.ebp + 0x57) | 0) >>> 0)) | 0; // 83cc75: mov eax, dword ptr [ebp + 0x57]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 83cc78: cmp eax, esi
        if (R.zf) { pc = 0x83cc88; continue; } // 83cc7a: je 0x83cc88
        pc = 0x83cc7c; continue;
      case 0x83cc7c:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83cc7c: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 83cc7e: mov eax, dword ptr [0xadadfc]
        R.sub(R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0), (R.esi >>> 0), 32); // 83cc83: cmp dword ptr [eax + edx*4], esi
        if (!R.zf) { pc = 0x83ccd0; continue; } // 83cc86: jne 0x83ccd0
        pc = 0x83cc88; continue;
      case 0x83cc88:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 83cc88: mov ax, word ptr [ebp + 0x80]
        R.sub(((R.eax >>> 0) & 0xffff), 0xfa0, 16); // 83cc8f: cmp ax, 0xfa0
        if (!R.cL) { pc = 0x83ccd0; continue; } // 83cc93: jge 0x83ccd0
        pc = 0x83cc95; continue;
      case 0x83cc95:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 83cc95: movsx ecx, ax
        R.ecx = (R.add((R.ecx >>> 0), 0x3e8, 32)) | 0; // 83cc98: add ecx, 0x3e8
        R.push((R.ecx >>> 0)); // 83cc9e: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 83cc9f: call 0x90cfc0
        R.push(0x1388); // 83cca4: push 0x1388
        R.edi = ((R.eax >>> 0)) | 0; // 83cca9: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 83ccab: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 83ccb0: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 83ccb3: cmp edi, eax
        if (!R.cL) { pc = 0x83ccd0; continue; } // 83ccb5: jge 0x83ccd0
        pc = 0x83ccb7; continue;
      case 0x83ccb7:
        R.edi = (R.pop()) | 0; // 83ccb7: pop edi
        R.esi = (R.pop()) | 0; // 83ccb8: pop esi
        R.m.w8(((R.ebx + 0x4) | 0) >>> 0, 0x0); // 83ccb9: mov byte ptr [ebx + 4], 0
        R.ebp = (R.pop()) | 0; // 83ccbd: pop ebp
        R.ebx = (R.pop()) | 0; // 83ccbe: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8a4, 32)) | 0; // 83ccbf: add esp, 0x8a4
        return R.ret(4); // 83ccc5: ret 0x10
      case 0x83ccc8:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 83ccc8: cmp al, 2
        if (R.zf) { pc = 0x83cc1a; continue; } // 83ccca: je 0x83cc1a
        pc = 0x83ccd0; continue;
      case 0x83ccd0:
        R.ecx = (0x19) | 0; // 83ccd0: mov ecx, 0x19
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 83ccd5: xor eax, eax
        R.edi = (((R.esp + 0x80) | 0)) | 0; // 83ccd7: lea edi, [esp + 0x80]
        R.m.w8(((R.ebx + 0x4) | 0) >>> 0, 0x1); // 83ccde: mov byte ptr [ebx + 4], 1
        R.str('rep stosd'); // 83cce2: rep stosd dword ptr es:[edi], eax
        R.ecx = (0x19) | 0; // 83cce4: mov ecx, 0x19
        R.edi = (((R.esp + 0x468) | 0)) | 0; // 83cce9: lea edi, [esp + 0x468]
        R.str('rep stosd'); // 83ccf0: rep stosd dword ptr es:[edi], eax
        R.ecx = (0x19) | 0; // 83ccf2: mov ecx, 0x19
        R.edi = (((R.esp + 0x274) | 0)) | 0; // 83ccf7: lea edi, [esp + 0x274]
        R.str('rep stosd'); // 83ccfe: rep stosd dword ptr es:[edi], eax
        R.ecx = (0x32) | 0; // 83cd00: mov ecx, 0x32
        R.edi = (((R.esp + 0x4cc) | 0)) | 0; // 83cd05: lea edi, [esp + 0x4cc]
        R.str('rep stosd'); // 83cd0c: rep stosd dword ptr es:[edi], eax
        R.ecx = (0x32) | 0; // 83cd0e: mov ecx, 0x32
        R.edi = (((R.esp + 0x594) | 0)) | 0; // 83cd13: lea edi, [esp + 0x594]
        R.str('rep stosd'); // 83cd1a: rep stosd dword ptr es:[edi], eax
        R.ecx = (0x32) | 0; // 83cd1c: mov ecx, 0x32
        R.edi = (((R.esp + 0x65c) | 0)) | 0; // 83cd21: lea edi, [esp + 0x65c]
        R.str('rep stosd'); // 83cd28: rep stosd dword ptr es:[edi], eax
        R.ecx = (0x64) | 0; // 83cd2a: mov ecx, 0x64
        R.edi = (((R.esp + 0x2d8) | 0)) | 0; // 83cd2f: lea edi, [esp + 0x2d8]
        R.str('rep stosd'); // 83cd36: rep stosd dword ptr es:[edi], eax
        R.ecx = (0x32) | 0; // 83cd38: mov ecx, 0x32
        R.edi = (((R.esp + 0x724) | 0)) | 0; // 83cd3d: lea edi, [esp + 0x724]
        R.str('rep stosd'); // 83cd44: rep stosd dword ptr es:[edi], eax
        R.eax = (R.m.u32(((R.ebp + 0x1db) | 0) >>> 0)) | 0; // 83cd46: mov eax, dword ptr [ebp + 0x1db]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 83cd4c: cmp eax, -1
        if (R.cLE) { pc = 0x83cd64; continue; } // 83cd4f: jle 0x83cd64
        pc = 0x83cd51; continue;
      case 0x83cd51:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf6f8) | 0) >>> 0), 32); // 83cd51: cmp eax, dword ptr [0x9cf6f8]
        if (!R.zf) { pc = 0x83cd77; continue; } // 83cd57: jne 0x83cd77
        pc = 0x83cd59; continue;
      case 0x83cd59:
        R.sub(R.m.u16(((R.ebp + 0x80) | 0) >>> 0), 0x1388, 16); // 83cd59: cmp word ptr [ebp + 0x80], 0x1388
        if (R.cL) { pc = 0x83cd77; continue; } // 83cd62: jl 0x83cd77
        pc = 0x83cd64; continue;
      case 0x83cd64:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 83cd64: mov eax, dword ptr [ebp]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 83cd67: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((0xae2d14) | 0) >>> 0)) | 0; // 83cd6a: mov eax, dword ptr [0xae2d14]
        R.eax = (R.m.u32(((R.eax + R.edx * 2) | 0) >>> 0)) | 0; // 83cd6f: mov eax, dword ptr [eax + edx*2]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 83cd72: cmp eax, -1
        if (R.cLE) { pc = 0x83cd8d; continue; } // 83cd75: jle 0x83cd8d
        pc = 0x83cd77; continue;
      case 0x83cd77:
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 83cd77: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 83cd7a: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 83cd7d: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 83cd80: sub ecx, eax
        R.eax = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 83cd82: mov eax, dword ptr [0xae23d0]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 83cd87: add ecx, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 83cd89: mov dword ptr [esp + 0x18], ecx
        pc = 0x83cd8d; continue;
      case 0x83cd8d:
        R.ecx = (((R.esp + 0x74) | 0)) | 0; // 83cd8d: lea ecx, [esp + 0x74]
        R.push((R.esi >>> 0)); // 83cd91: push esi
        R.push((R.ecx >>> 0)); // 83cd92: push ecx
        R.push((R.ebp >>> 0)); // 83cd93: push ebp
        R.call(0x7bca90, { n: 3, thisEcx: false, calleeClean: false }); // 83cd94: call 0x7bca90
        R.edi = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 83cd99: mov edi, dword ptr [esp + 0x68]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 83cd9d: add esp, 0xc
        R.ecx = ((R.edi >>> 0)) | 0; // 83cda0: mov ecx, edi
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.eax >>> 0)); // 83cda2: mov dword ptr [esp + 0x64], eax
        R.push((R.ebp >>> 0)); // 83cda6: push ebp
        R.call(0x83bf40, { n: 1, thisEcx: true, calleeClean: true }); // 83cda7: call 0x83bf40
        R.push((R.esi >>> 0)); // 83cdac: push esi
        R.push((R.esi >>> 0)); // 83cdad: push esi
        R.push(0x1); // 83cdae: push 1
        R.push(0x1); // 83cdb0: push 1
        R.push((R.ebp >>> 0)); // 83cdb2: push ebp
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 83cdb3: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 83cdb8: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83cdbb: test eax, eax
        if (R.zf) { pc = 0x83cde2; continue; } // 83cdbd: je 0x83cde2
        pc = 0x83cdbf; continue;
      case 0x83cdbf:
        R.push((R.ebp >>> 0)); // 83cdbf: push ebp
        R.call(0x600e90, { n: 0, thisEcx: false, calleeClean: false }); // 83cdc0: call 0x600e90
        R.push((R.ebp >>> 0)); // 83cdc5: push ebp
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 83cdc6: mov dword ptr [esp + 0x34], eax
        R.call(0x53ca90, { n: 2, thisEcx: false, calleeClean: false }); // 83cdca: call 0x53ca90
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 83cdcf: mov ecx, dword ptr [0xb63c98]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 83cdd5: add esp, 8
        R.push((R.eax >>> 0)); // 83cdd8: push eax
        R.call(0x5fd210, { n: 1, thisEcx: false, calleeClean: true }); // 83cdd9: call 0x5fd210
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 83cdde: mov dword ptr [esp + 0x30], eax
        pc = 0x83cde2; continue;
      case 0x83cde2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x8c4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83cde2: mov al, byte ptr [esp + 0x8c4]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 83cde9: test al, al
        if (R.zf) { pc = 0x83cfe5; continue; } // 83cdeb: je 0x83cfe5
        pc = 0x83cdf1; continue;
      case 0x83cdf1:
        R.push((R.esi >>> 0)); // 83cdf1: push esi
        R.push((R.esi >>> 0)); // 83cdf2: push esi
        R.push(0x1); // 83cdf3: push 1
        R.push((R.esi >>> 0)); // 83cdf5: push esi
        R.push((R.ebp >>> 0)); // 83cdf6: push ebp
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 83cdf7: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 83cdfc: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83cdff: test eax, eax
        if (!R.zf) { pc = 0x83ce57; continue; } // 83ce01: jne 0x83ce57
        pc = 0x83ce03; continue;
      case 0x83ce03:
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 83ce03: mov eax, dword ptr [ebp + 0xcf]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 83ce09: cmp eax, esi
        if (R.zf) { pc = 0x83ce57; continue; } // 83ce0b: je 0x83ce57
        pc = 0x83ce0d; continue;
      case 0x83ce0d:
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 83ce0d: mov eax, dword ptr [eax + 0x69]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 83ce10: cmp eax, esi
        if (R.zf) { pc = 0x83ce1b; continue; } // 83ce12: je 0x83ce1b
        pc = 0x83ce14; continue;
      case 0x83ce14:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83ce14: mov cl, byte ptr [eax + 0x43]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 83ce17: test cl, cl
        if (R.zf) { pc = 0x83ce57; continue; } // 83ce19: je 0x83ce57
        pc = 0x83ce1b; continue;
      case 0x83ce1b:
        R.sub(R.m.u32(((R.esp + 0x30) | 0) >>> 0), (R.esi >>> 0), 32); // 83ce1b: cmp dword ptr [esp + 0x30], esi
        if (R.zf) { pc = 0x83ce3c; continue; } // 83ce1f: je 0x83ce3c
        pc = 0x83ce21; continue;
      case 0x83ce21:
        R.push((R.ebp >>> 0)); // 83ce21: push ebp
        R.call(0x53ca90, { n: 1, thisEcx: false, calleeClean: false }); // 83ce22: call 0x53ca90
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 83ce27: mov ecx, dword ptr [0xb63c98]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 83ce2d: add esp, 4
        R.push((R.eax >>> 0)); // 83ce30: push eax
        R.push(0x2); // 83ce31: push 2
        R.call(0x5fea50, { n: 2, thisEcx: false, calleeClean: true }); // 83ce33: call 0x5fea50
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 83ce38: test al, al
        if (!R.zf) { pc = 0x83ce57; continue; } // 83ce3a: jne 0x83ce57
        pc = 0x83ce3c; continue;
      case 0x83ce3c:
        R.edx = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 83ce3c: mov edx, dword ptr [ebp + 0xcf]
        R.eax = (R.m.u32(((R.edx + 0x69) | 0) >>> 0)) | 0; // 83ce42: mov eax, dword ptr [edx + 0x69]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 83ce45: cmp eax, esi
        if (R.zf) { pc = 0x83ce51; continue; } // 83ce47: je 0x83ce51
        pc = 0x83ce49; continue;
      case 0x83ce49:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83ce49: mov al, byte ptr [eax + 0x43]
        R.m.w8(((R.ebx + 0x7) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 83ce4c: mov byte ptr [ebx + 7], al
        pc = 0x83ce5b; continue; // 83ce4f: jmp 0x83ce5b
      case 0x83ce51:
        R.m.w8(((R.ebx + 0x7) | 0) >>> 0, 0x3); // 83ce51: mov byte ptr [ebx + 7], 3
        pc = 0x83ce5b; continue; // 83ce55: jmp 0x83ce5b
      case 0x83ce57:
        R.m.w8(((R.ebx + 0x7) | 0) >>> 0, 0x0); // 83ce57: mov byte ptr [ebx + 7], 0
        pc = 0x83ce5b; continue;
      case 0x83ce5b:
        R.push((R.ebx >>> 0)); // 83ce5b: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 83ce5c: mov ecx, edi
        R.call(0x83c090, { n: 1, thisEcx: true, calleeClean: true }); // 83ce5e: call 0x83c090
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 83ce63: mov byte ptr [esp + 0x13], 0
        R.edi = (0x1) | 0; // 83ce68: mov edi, 1
        pc = 0x83ce6d; continue;
      case 0x83ce6d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83ce6d: mov al, byte ptr [esp + 0x13]
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 83ce71: mov edx, dword ptr [ebx]
        R.esi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83ce73: movsx esi, al
        R.push(0x7cd); // 83ce76: push 0x7cd
        R.push((R.edi >>> 0)); // 83ce7b: push edi
        R.ecx = (((R.esi + R.esi * 8) | 0)) | 0; // 83ce7c: lea ecx, [esi + esi*8]
        R.esi = (((R.esi + R.ecx * 4) | 0)) | 0; // 83ce7f: lea esi, [esi + ecx*4]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 83ce82: lea ecx, [esp + 0x2c]
        R.m.w8(((R.edx + R.esi + 0x23) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 83ce86: mov byte ptr [edx + esi + 0x23], al
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 83ce8a: call 0x549ef0
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 83ce8f: mov ecx, dword ptr [ebx]
        R.push((R.eax >>> 0)); // 83ce91: push eax
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 83ce92: lea eax, [esp + 0x20]
        R.push((R.eax >>> 0)); // 83ce96: push eax
        R.ecx = (((R.ecx + R.esi + 0x1b) | 0)) | 0; // 83ce97: lea ecx, [ecx + esi + 0x1b]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 83ce9b: call 0x417c10
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83cea0: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 83cea4: test al, al
        if (!R.zf) { pc = 0x83cebb; continue; } // 83cea6: jne 0x83cebb
        pc = 0x83cea8; continue;
      case 0x83cea8:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 83cea8: mov eax, dword ptr [ebx]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83ceaa: mov dl, byte ptr [eax + 0x24]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xe5, 8)) & 0xff) << 0)) | 0; // 83cead: and dl, 0xe5
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0x4, 8)) & 0xff) << 0)) | 0; // 83ceb0: or dl, 4
        R.m.w8(((R.eax + 0x24) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 83ceb3: mov byte ptr [eax + 0x24], dl
        pc = 0x83cfd1; continue; // 83ceb6: jmp 0x83cfd1
      case 0x83cebb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83cebb: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 83cebf: test al, al
        if (R.cLE) { pc = 0x83cee2; continue; } // 83cec1: jle 0x83cee2
        pc = 0x83cec3; continue;
      case 0x83cec3:
        R.sub(((R.eax >>> 0) & 0xff), 0x18, 8); // 83cec3: cmp al, 0x18
        if (!R.cL) { pc = 0x83cee2; continue; } // 83cec5: jge 0x83cee2
        pc = 0x83cec7; continue;
      case 0x83cec7:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 83cec7: mov eax, dword ptr [ebx]
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 83cec9: add eax, esi
        R.sub(R.m.u16(((R.eax + 0x1) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 83cecb: cmp word ptr [eax + 1], di
        if (!R.zf) { pc = 0x83cee2; continue; } // 83cecf: jne 0x83cee2
        pc = 0x83ced1; continue;
      case 0x83ced1:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83ced1: mov cl, byte ptr [eax + 0x24]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xe9, 8)) & 0xff) << 0)) | 0; // 83ced4: and cl, 0xe9
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0x8, 8)) & 0xff) << 0)) | 0; // 83ced7: or cl, 8
        R.m.w8(((R.eax + 0x24) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 83ceda: mov byte ptr [eax + 0x24], cl
        pc = 0x83cfd1; continue; // 83cedd: jmp 0x83cfd1
      case 0x83cee2:
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 83cee2: mov eax, dword ptr [esp + 0x3c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83cee6: test eax, eax
        if (!R.zf) { pc = 0x83cf48; continue; } // 83cee8: jne 0x83cf48
        pc = 0x83ceea; continue;
      case 0x83ceea:
        R.push((R.eax >>> 0)); // 83ceea: push eax
        R.push((R.eax >>> 0)); // 83ceeb: push eax
        R.push((R.edi >>> 0)); // 83ceec: push edi
        R.push((R.edi >>> 0)); // 83ceed: push edi
        R.push((R.ebp >>> 0)); // 83ceee: push ebp
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 83ceef: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 83cef4: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83cef7: test eax, eax
        if (!R.zf) { pc = 0x83cf44; continue; } // 83cef9: jne 0x83cf44
        pc = 0x83cefb; continue;
      case 0x83cefb:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 83cefb: mov eax, dword ptr [esp + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83ceff: test eax, eax
        R.eax = (R.m.u32(((R.esp + 0x74) | 0) >>> 0)) | 0; // 83cf01: mov eax, dword ptr [esp + 0x74]
        if (R.zf) { pc = 0x83cf0e; continue; } // 83cf05: je 0x83cf0e
        pc = 0x83cf07; continue;
      case 0x83cf07:
        R.sub((R.eax >>> 0), 0x1770, 32); // 83cf07: cmp eax, 0x1770
        if (!R.cL) { pc = 0x83cf15; continue; } // 83cf0c: jge 0x83cf15
        pc = 0x83cf0e; continue;
      case 0x83cf0e:
        R.sub((R.eax >>> 0), 0x2134, 32); // 83cf0e: cmp eax, 0x2134
        if (R.cL) { pc = 0x83cf3a; continue; } // 83cf13: jl 0x83cf3a
        pc = 0x83cf15; continue;
      case 0x83cf15:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83cf15: mov al, byte ptr [esp + 0x13]
        R.m.w32(((R.esp + 0x78) | 0) >>> 0, (R.edi >>> 0)); // 83cf19: mov dword ptr [esp + 0x78], edi
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 83cf1d: cmp al, 0x14
        if (!R.cL) { pc = 0x83cfbf; continue; } // 83cf1f: jge 0x83cfbf
        pc = 0x83cf25; continue;
      case 0x83cf25:
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 83cf25: mov edx, dword ptr [ebx]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.esi + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83cf27: mov al, byte ptr [edx + esi + 0x24]
        R.esi = (((R.edx + R.esi + 0x24) | 0)) | 0; // 83cf2b: lea esi, [edx + esi + 0x24]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xe7, 8)) & 0xff) << 0)) | 0; // 83cf2f: and al, 0xe7
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x6, 8)) & 0xff) << 0)) | 0; // 83cf31: or al, 6
        R.m.w8(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 83cf33: mov byte ptr [esi], al
        pc = 0x83cfd1; continue; // 83cf35: jmp 0x83cfd1
      case 0x83cf3a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83cf3a: mov al, byte ptr [esp + 0x13]
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 83cf3e: cmp al, 0xb
        if (!R.cL) { pc = 0x83cf72; continue; } // 83cf40: jge 0x83cf72
        pc = 0x83cf42; continue;
      case 0x83cf42:
        pc = 0x83cf5e; continue; // 83cf42: jmp 0x83cf5e
      case 0x83cf44:
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 83cf44: mov eax, dword ptr [esp + 0x3c]
        pc = 0x83cf48; continue;
      case 0x83cf48:
        R.sub(R.m.u32(((R.esp + 0x74) | 0) >>> 0), 0x1770, 32); // 83cf48: cmp dword ptr [esp + 0x74], 0x1770
        if (!R.cL) { pc = 0x83cf88; continue; } // 83cf50: jge 0x83cf88
        pc = 0x83cf52; continue;
      case 0x83cf52:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83cf52: test eax, eax
        if (!R.zf) { pc = 0x83cf88; continue; } // 83cf54: jne 0x83cf88
        pc = 0x83cf56; continue;
      case 0x83cf56:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83cf56: mov al, byte ptr [esp + 0x13]
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 83cf5a: cmp al, 0xb
        if (!R.cL) { pc = 0x83cf72; continue; } // 83cf5c: jge 0x83cf72
        pc = 0x83cf5e; continue;
      case 0x83cf5e:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 83cf5e: mov eax, dword ptr [ebx]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.esi + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83cf60: mov cl, byte ptr [eax + esi + 0x24]
        R.esi = (((R.eax + R.esi + 0x24) | 0)) | 0; // 83cf64: lea esi, [eax + esi + 0x24]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xe5, 8)) & 0xff) << 0)) | 0; // 83cf68: and cl, 0xe5
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0x4, 8)) & 0xff) << 0)) | 0; // 83cf6b: or cl, 4
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 83cf6e: mov byte ptr [esi], cl
        pc = 0x83cfd1; continue; // 83cf70: jmp 0x83cfd1
      case 0x83cf72:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 83cf72: cmp al, 0x14
        if (!R.cL) { pc = 0x83cfbf; continue; } // 83cf74: jge 0x83cfbf
        pc = 0x83cf76; continue;
      case 0x83cf76:
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 83cf76: mov edx, dword ptr [ebx]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.esi + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83cf78: mov al, byte ptr [edx + esi + 0x24]
        R.esi = (((R.edx + R.esi + 0x24) | 0)) | 0; // 83cf7c: lea esi, [edx + esi + 0x24]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xe9, 8)) & 0xff) << 0)) | 0; // 83cf80: and al, 0xe9
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x8, 8)) & 0xff) << 0)) | 0; // 83cf82: or al, 8
        R.m.w8(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 83cf84: mov byte ptr [esi], al
        pc = 0x83cfd1; continue; // 83cf86: jmp 0x83cfd1
      case 0x83cf88:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83cf88: mov cl, byte ptr [esp + 0x13]
        R.m.w32(((R.esp + 0x78) | 0) >>> 0, (R.edi >>> 0)); // 83cf8c: mov dword ptr [esp + 0x78], edi
        R.sub(((R.ecx >>> 0) & 0xff), 0x13, 8); // 83cf90: cmp cl, 0x13
        if (!R.cL) { pc = 0x83cfa9; continue; } // 83cf93: jge 0x83cfa9
        pc = 0x83cf95; continue;
      case 0x83cf95:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 83cf95: mov eax, dword ptr [ebx]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.esi + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83cf97: mov cl, byte ptr [eax + esi + 0x24]
        R.esi = (((R.eax + R.esi + 0x24) | 0)) | 0; // 83cf9b: lea esi, [eax + esi + 0x24]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xe7, 8)) & 0xff) << 0)) | 0; // 83cf9f: and cl, 0xe7
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0x6, 8)) & 0xff) << 0)) | 0; // 83cfa2: or cl, 6
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 83cfa5: mov byte ptr [esi], cl
        pc = 0x83cfd1; continue; // 83cfa7: jmp 0x83cfd1
      case 0x83cfa9:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83cfa9: test eax, eax
        if (R.zf) { pc = 0x83cfbf; continue; } // 83cfab: je 0x83cfbf
        pc = 0x83cfad; continue;
      case 0x83cfad:
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 83cfad: mov edx, dword ptr [ebx]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.esi + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83cfaf: mov al, byte ptr [edx + esi + 0x24]
        R.esi = (((R.edx + R.esi + 0x24) | 0)) | 0; // 83cfb3: lea esi, [edx + esi + 0x24]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xe9, 8)) & 0xff) << 0)) | 0; // 83cfb7: and al, 0xe9
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x8, 8)) & 0xff) << 0)) | 0; // 83cfb9: or al, 8
        R.m.w8(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 83cfbb: mov byte ptr [esi], al
        pc = 0x83cfd1; continue; // 83cfbd: jmp 0x83cfd1
      case 0x83cfbf:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 83cfbf: mov ecx, dword ptr [ebx]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.esi + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83cfc1: mov dl, byte ptr [ecx + esi + 0x24]
        R.esi = (((R.ecx + R.esi + 0x24) | 0)) | 0; // 83cfc5: lea esi, [ecx + esi + 0x24]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xeb, 8)) & 0xff) << 0)) | 0; // 83cfc9: and dl, 0xeb
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0xa, 8)) & 0xff) << 0)) | 0; // 83cfcc: or dl, 0xa
        R.m.w8(((R.esi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 83cfcf: mov byte ptr [esi], dl
        pc = 0x83cfd1; continue;
      case 0x83cfd1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83cfd1: mov al, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 83cfd5: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x28, 8); // 83cfd7: cmp al, 0x28
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 83cfd9: mov byte ptr [esp + 0x13], al
        if (R.cL) { pc = 0x83ce6d; continue; } // 83cfdd: jl 0x83ce6d
        pc = 0x83cfe3; continue;
      case 0x83cfe3:
        pc = 0x83cff9; continue; // 83cfe3: jmp 0x83cff9
      case 0x83cfe5:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 83cfe5: mov eax, dword ptr [ebx]
        R.push(0x83b6c0); // 83cfe7: push 0x83b6c0
        R.push(0x25); // 83cfec: push 0x25
        R.push(0x28); // 83cfee: push 0x28
        R.push((R.eax >>> 0)); // 83cff0: push eax
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 83cff1: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 83cff6: add esp, 0x10
        pc = 0x83cff9; continue;
      case 0x83cff9:
        R.m.w8(((R.esp + 0x40) | 0) >>> 0, 0x0); // 83cff9: mov byte ptr [esp + 0x40], 0
        R.m.w8(((R.esp + 0x6c) | 0) >>> 0, 0x0); // 83cffe: mov byte ptr [esp + 0x6c], 0
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, 0x0); // 83d003: mov byte ptr [esp + 0x58], 0
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 83d008: xor esi, esi
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, 0x28); // 83d00a: mov dword ptr [esp + 0x50], 0x28
        pc = 0x83d012; continue;
      case 0x83d012:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 83d012: mov ecx, dword ptr [ebx]
        R.edx = (R.logic((R.edx >>> 0) | 0xffffffff, 32)) | 0; // 83d014: or edx, 0xffffffff
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 83d017: add ecx, esi
        R.eax = (R.m.u32(((R.ecx + 0xf) | 0) >>> 0)) | 0; // 83d019: mov eax, dword ptr [ecx + 0xf]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 83d01c: cmp eax, edx
        if (R.cLE) { pc = 0x83d133; continue; } // 83d01e: jle 0x83d133
        pc = 0x83d024; continue;
      case 0x83d024:
        R.sub(R.m.u32(((R.ecx + 0x17) | 0) >>> 0), (R.edx >>> 0), 32); // 83d024: cmp dword ptr [ecx + 0x17], edx
        if (!R.zf) { pc = 0x83d1b5; continue; } // 83d027: jne 0x83d1b5
        pc = 0x83d02d; continue;
      case 0x83d02d:
        R.edi = (R.m.u32(((R.ecx + 0x1b) | 0) >>> 0)) | 0; // 83d02d: mov edi, dword ptr [ecx + 0x1b]
        R.edx = (R.m.u32(((R.ecx + 0x1f) | 0) >>> 0)) | 0; // 83d030: mov edx, dword ptr [ecx + 0x1f]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 83d033: mov cx, word ptr [0xae2c92]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 83d03a: mov dword ptr [esp + 0x1c], edi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 83d03e: mov dword ptr [esp + 0x20], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 83d042: mov dx, word ptr [esp + 0x1e]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 83d047: cmp dx, cx
        if (R.cf) { pc = 0x83d078; continue; } // 83d04a: jb 0x83d078
        pc = 0x83d04c; continue;
      case 0x83d04c:
        if (!R.cBE) { pc = 0x83d05e; continue; } // 83d04c: ja 0x83d05e
        pc = 0x83d04e; continue;
      case 0x83d04e:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 83d04e: xor ecx, ecx
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((0xae2c90) | 0) >>> 0), 16); // 83d050: cmp di, word ptr [0xae2c90]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 83d057: setl cl
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 83d05a: test ecx, ecx
        if (!R.zf) { pc = 0x83d078; continue; } // 83d05c: jne 0x83d078
        pc = 0x83d05e; continue;
      case 0x83d05e:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 83d05e: lea ecx, [eax + eax*4]
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 83d061: lea ecx, [eax + ecx*2]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 83d064: lea edx, [ecx + ecx*4]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 83d067: mov ecx, dword ptr [0xae23bc]
        R.sub(R.m.u8(((R.ecx + R.edx * 2 + 0x3d) | 0) >>> 0), 0x10, 8); // 83d06d: cmp byte ptr [ecx + edx*2 + 0x3d], 0x10
        if (!R.zf) { pc = 0x83d1b5; continue; } // 83d072: jne 0x83d1b5
        pc = 0x83d078; continue;
      case 0x83d078:
        R.edx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 83d078: mov edx, dword ptr [esp + 0x5c]
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 83d07c: mov ecx, dword ptr [edx]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 83d07e: test ecx, ecx
        if (R.zf) { pc = 0x83d0f2; continue; } // 83d080: je 0x83d0f2
        pc = 0x83d082; continue;
      case 0x83d082:
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 83d082: lea edx, [eax + eax*4]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 83d085: test ebp, ebp
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 83d087: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 83d08a: mov edx, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 83d090: lea eax, [eax + eax*4]
        R.eax = (R.m.u32(((R.edx + R.eax * 2) | 0) >>> 0)) | 0; // 83d093: mov eax, dword ptr [edx + eax*2]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 83d096: mov dword ptr [esp + 0x24], eax
        if (R.zf) { pc = 0x83d0a5; continue; } // 83d09a: je 0x83d0a5
        pc = 0x83d09c; continue;
      case 0x83d09c:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 83d09c: mov edx, dword ptr [ebp]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 83d09f: mov dword ptr [esp + 0x28], edx
        pc = 0x83d0ad; continue; // 83d0a3: jmp 0x83d0ad
      case 0x83d0a5:
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0xffffffff); // 83d0a5: mov dword ptr [esp + 0x28], 0xffffffff
        pc = 0x83d0ad; continue;
      case 0x83d0ad:
        R.edi = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 83d0ad: mov edi, dword ptr [esp + 0x5c]
        R.push(0x757ea0); // 83d0b1: push 0x757ea0
        R.push(0x8); // 83d0b6: push 8
        R.eax = (R.m.u32(((R.edi + 0x10) | 0) >>> 0)) | 0; // 83d0b8: mov eax, dword ptr [edi + 0x10]
        R.push((R.eax >>> 0)); // 83d0bb: push eax
        R.push((R.ecx >>> 0)); // 83d0bc: push ecx
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 83d0bd: lea ecx, [esp + 0x34]
        R.push((R.ecx >>> 0)); // 83d0c1: push ecx
        R.call(0x946464, { n: 5, thisEcx: false, calleeClean: false }); // 83d0c2: call 0x946464
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 83d0c7: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83d0ca: test eax, eax
        if (R.zf) { pc = 0x83d0f2; continue; } // 83d0cc: je 0x83d0f2
        pc = 0x83d0ce; continue;
      case 0x83d0ce:
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 83d0ce: mov edx, dword ptr [ebx]
        R.push(0x0); // 83d0d0: push 0
        R.push(0x3); // 83d0d2: push 3
        R.push((R.ebp >>> 0)); // 83d0d4: push ebp
        R.eax = (R.m.u32(((R.edx + R.esi + 0xf) | 0) >>> 0)) | 0; // 83d0d5: mov eax, dword ptr [edx + esi + 0xf]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 83d0d9: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 83d0dc: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 83d0df: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 83d0e2: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 83d0e7: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 83d0ea: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 83d0eb: mov ecx, edi
        R.call(0x843e10, { n: 4, thisEcx: true, calleeClean: true }); // 83d0ed: call 0x843e10
        pc = 0x83d0f2; continue;
      case 0x83d0f2:
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 83d0f2: mov edx, dword ptr [ebx]
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 83d0f4: or eax, 0xffffffff
        R.m.w32(((R.edx + R.esi + 0xf) | 0) >>> 0, (R.eax >>> 0)); // 83d0f7: mov dword ptr [edx + esi + 0xf], eax
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 83d0fb: mov ecx, dword ptr [ebx]
        R.m.w32(((R.ecx + R.esi + 0x13) | 0) >>> 0, (R.eax >>> 0)); // 83d0fd: mov dword ptr [ecx + esi + 0x13], eax
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 83d101: mov edx, dword ptr [ebx]
        R.m.w32(((R.edx + R.esi + 0x7) | 0) >>> 0, 0x0); // 83d103: mov dword ptr [edx + esi + 7], 0
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 83d10b: mov eax, dword ptr [ebx]
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 83d10d: add eax, esi
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0xb, 8); // 83d10f: cmp byte ptr [eax], 0xb
        if (!R.zf) { pc = 0x83d1b5; continue; } // 83d112: jne 0x83d1b5
        pc = 0x83d118; continue;
      case 0x83d118:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83d118: mov cl, byte ptr [eax + 0x24]
        R.ecx = (R.shr((R.ecx >>> 0), 0x1, 32)) | 0; // 83d11b: shr ecx, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0xf, 32)) | 0; // 83d11d: and ecx, 0xf
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffffe, 32)) | 0; // 83d120: add ecx, -2
        R.sub((R.ecx >>> 0), 0x3, 32); // 83d123: cmp ecx, 3
        if (!R.cBE) { pc = 0x83d1b5; continue; } // 83d126: ja 0x83d1b5
        pc = 0x83d12c; continue;
      case 0x83d12c:
        pc = [0x83d166, 0x83d166, 0x83d181, 0x83d19c][R.ecx >>> 0]; continue; // 83d12c: jmp dword ptr [ecx*4 + 0x83f330]
      case 0x83d133:
        R.m.w32(((R.ecx + 0xf) | 0) >>> 0, (R.edx >>> 0)); // 83d133: mov dword ptr [ecx + 0xf], edx
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 83d136: mov ecx, dword ptr [ebx]
        R.m.w32(((R.ecx + R.esi + 0x13) | 0) >>> 0, (R.edx >>> 0)); // 83d138: mov dword ptr [ecx + esi + 0x13], edx
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 83d13c: mov edx, dword ptr [ebx]
        R.m.w32(((R.edx + R.esi + 0x7) | 0) >>> 0, 0x0); // 83d13e: mov dword ptr [edx + esi + 7], 0
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 83d146: mov eax, dword ptr [ebx]
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 83d148: add eax, esi
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0xb, 8); // 83d14a: cmp byte ptr [eax], 0xb
        if (!R.zf) { pc = 0x83d1b5; continue; } // 83d14d: jne 0x83d1b5
        pc = 0x83d14f; continue;
      case 0x83d14f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83d14f: mov cl, byte ptr [eax + 0x24]
        R.ecx = (R.shr((R.ecx >>> 0), 0x1, 32)) | 0; // 83d152: shr ecx, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0xf, 32)) | 0; // 83d154: and ecx, 0xf
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffffe, 32)) | 0; // 83d157: add ecx, -2
        R.sub((R.ecx >>> 0), 0x3, 32); // 83d15a: cmp ecx, 3
        if (!R.cBE) { pc = 0x83d1b5; continue; } // 83d15d: ja 0x83d1b5
        pc = 0x83d15f; continue;
      case 0x83d15f:
        pc = [0x83d166, 0x83d166, 0x83d181, 0x83d19c][R.ecx >>> 0]; continue; // 83d15f: jmp dword ptr [ecx*4 + 0x83f340]
      case 0x83d166:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83d166: mov cl, byte ptr [esp + 0x40]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x1) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 83d16a: mov ax, word ptr [eax + 1]
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83d16e: movsx edx, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 83d171: inc cl
        R.m.w16(((R.esp + R.edx * 2 + 0x80) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 83d173: mov word ptr [esp + edx*2 + 0x80], ax
        R.m.w8(((R.esp + 0x40) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 83d17b: mov byte ptr [esp + 0x40], cl
        pc = 0x83d1b5; continue; // 83d17f: jmp 0x83d1b5
      case 0x83d181:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x6c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83d181: mov cl, byte ptr [esp + 0x6c]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x1) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 83d185: mov ax, word ptr [eax + 1]
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83d189: movsx edx, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 83d18c: inc cl
        R.m.w16(((R.esp + R.edx * 2 + 0x468) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 83d18e: mov word ptr [esp + edx*2 + 0x468], ax
        R.m.w8(((R.esp + 0x6c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 83d196: mov byte ptr [esp + 0x6c], cl
        pc = 0x83d1b5; continue; // 83d19a: jmp 0x83d1b5
      case 0x83d19c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x58) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83d19c: mov cl, byte ptr [esp + 0x58]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x1) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 83d1a0: mov ax, word ptr [eax + 1]
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83d1a4: movsx edx, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 83d1a7: inc cl
        R.m.w16(((R.esp + R.edx * 2 + 0x274) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 83d1a9: mov word ptr [esp + edx*2 + 0x274], ax
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 83d1b1: mov byte ptr [esp + 0x58], cl
        pc = 0x83d1b5; continue;
      case 0x83d1b5:
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 83d1b5: mov eax, dword ptr [esp + 0x50]
        R.esi = (R.add((R.esi >>> 0), 0x25, 32)) | 0; // 83d1b9: add esi, 0x25
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 83d1bc: dec eax
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.eax >>> 0)); // 83d1bd: mov dword ptr [esp + 0x50], eax
        if (!R.zf) { pc = 0x83d012; continue; } // 83d1c1: jne 0x83d012
        pc = 0x83d1c7; continue;
      case 0x83d1c7:
        R.ecx = (((R.esp + 0x7ec) | 0)) | 0; // 83d1c7: lea ecx, [esp + 0x7ec]
        R.push(0x0); // 83d1ce: push 0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 83d1d0: xor bl, bl
        R.push((R.ecx >>> 0)); // 83d1d2: push ecx
        R.push((R.ebp >>> 0)); // 83d1d3: push ebp
        R.m.w8(((R.esp + 0x1f) | 0) >>> 0, 0x0); // 83d1d4: mov byte ptr [esp + 0x1f], 0
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 83d1d9: mov byte ptr [esp + 0x20], bl
        R.call(0x541f90, { n: 3, thisEcx: false, calleeClean: false }); // 83d1dd: call 0x541f90
        R.edx = (((R.esp + 0x7f8) | 0)) | 0; // 83d1e2: lea edx, [esp + 0x7f8]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 83d1e9: add esp, 0xc
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.edx >>> 0)); // 83d1ec: mov dword ptr [esp + 0x50], edx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x32); // 83d1f0: mov dword ptr [esp + 0x1c], 0x32
        pc = 0x83d1f8; continue;
      case 0x83d1f8:
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 83d1f8: mov eax, dword ptr [esp + 0x50]
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83d1fc: mov esi, dword ptr [eax]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 83d1fe: test esi, esi
        if (R.zf) { pc = 0x83d45a; continue; } // 83d200: je 0x83d45a
        pc = 0x83d206; continue;
      case 0x83d206:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 83d206: mov ecx, dword ptr [esi]
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 83d208: mov eax, dword ptr [0xae2364]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 83d20d: cmp ecx, eax
        if (!R.cL) { pc = 0x83d45a; continue; } // 83d20f: jge 0x83d45a
        pc = 0x83d215; continue;
      case 0x83d215:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 83d215: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83d218: test eax, eax
        if (R.zf) { pc = 0x83d45a; continue; } // 83d21a: je 0x83d45a
        pc = 0x83d220; continue;
      case 0x83d220:
        R.sub(R.m.u8(((R.esi + 0x3d) | 0) >>> 0), 0x10, 8); // 83d220: cmp byte ptr [esi + 0x3d], 0x10
        if (R.zf) { pc = 0x83d45a; continue; } // 83d224: je 0x83d45a
        pc = 0x83d22a; continue;
      case 0x83d22a:
        R.ecx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 83d22a: mov ecx, dword ptr [esp + 0x5c]
        R.push(0x0); // 83d22e: push 0
        R.push(0x0); // 83d230: push 0
        R.push((R.esi >>> 0)); // 83d232: push esi
        R.push((R.ebp >>> 0)); // 83d233: push ebp
        R.call(0x849ce0, { n: 4, thisEcx: true, calleeClean: true }); // 83d234: call 0x849ce0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83d239: test eax, eax
        if (!R.zf) { pc = 0x83d45a; continue; } // 83d23b: jne 0x83d45a
        pc = 0x83d241; continue;
      case 0x83d241:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 83d241: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 83d247: push ebp
        R.push((R.esi >>> 0)); // 83d248: push esi
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 83d249: call 0x4cf5f0
        R.edi = ((R.eax >>> 0)) | 0; // 83d24e: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 83d250: test edi, edi
        if (R.zf) { pc = 0x83d45a; continue; } // 83d252: je 0x83d45a
        pc = 0x83d258; continue;
      case 0x83d258:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 83d258: mov ecx, dword ptr [0xde1f54]
        R.push(0x0); // 83d25e: push 0
        R.push((R.esi >>> 0)); // 83d260: push esi
        R.call(0x8cca10, { n: 2, thisEcx: true, calleeClean: true }); // 83d261: call 0x8cca10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83d266: test eax, eax
        if (!R.zf) { pc = 0x83d45a; continue; } // 83d268: jne 0x83d45a
        pc = 0x83d26e; continue;
      case 0x83d26e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x49) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83d26e: mov al, byte ptr [edi + 0x49]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 83d271: test al, al
        if (!R.zf) { pc = 0x83d45a; continue; } // 83d273: jne 0x83d45a
        pc = 0x83d279; continue;
      case 0x83d279:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 83d279: mov eax, dword ptr [esp + 0x30]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83d27d: test eax, eax
        if (!R.zf) { pc = 0x83d2de; continue; } // 83d27f: jne 0x83d2de
        pc = 0x83d281; continue;
      case 0x83d281:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83d281: mov cl, byte ptr [edi + 0x4e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xfc, 8)) & 0xff) << 0)) | 0; // 83d284: and cl, 0xfc
        R.m.w8(((R.edi + 0x4e) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 83d287: mov byte ptr [edi + 0x4e], cl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83d28a: mov al, byte ptr [esi + 0x18]
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 83d28d: cmp al, 0x14
        if (!R.cL) { pc = 0x83d2ac; continue; } // 83d28f: jge 0x83d2ac
        pc = 0x83d291; continue;
      case 0x83d291:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83d291: mov dl, byte ptr [edi + 0x4f]
        R.push((R.ebp >>> 0)); // 83d294: push ebp
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 83d295: and dl, 0xf
        R.push((R.esi >>> 0)); // 83d298: push esi
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0x60, 8)) & 0xff) << 0)) | 0; // 83d299: or dl, 0x60
        R.m.w8(((R.edi + 0x4f) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 83d29c: mov byte ptr [edi + 0x4f], dl
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 83d29f: mov ecx, dword ptr [0xae1050]
        R.call(0x4cc0b0, { n: 2, thisEcx: true, calleeClean: true }); // 83d2a5: call 0x4cc0b0
        pc = 0x83d316; continue; // 83d2aa: jmp 0x83d316
      case 0x83d2ac:
        R.push(0x0); // 83d2ac: push 0
        R.push(0x0); // 83d2ae: push 0
        R.push(0x1); // 83d2b0: push 1
        R.push(0x0); // 83d2b2: push 0
        R.push((R.ebp >>> 0)); // 83d2b4: push ebp
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 83d2b5: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 83d2ba: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83d2bd: test eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83d2bf: mov al, byte ptr [edi + 0x4f]
        if (R.zf) { pc = 0x83d2c8; continue; } // 83d2c2: je 0x83d2c8
        pc = 0x83d2c4; continue;
      case 0x83d2c4:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 83d2c4: and al, 0xf
        pc = 0x83d2cc; continue; // 83d2c6: jmp 0x83d2cc
      case 0x83d2c8:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 83d2c8: and al, 0xf
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x70, 8)) & 0xff) << 0)) | 0; // 83d2ca: or al, 0x70
        pc = 0x83d2cc; continue;
      case 0x83d2cc:
        R.m.w8(((R.edi + 0x4f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 83d2cc: mov byte ptr [edi + 0x4f], al
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 83d2cf: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 83d2d5: push ebp
        R.push((R.esi >>> 0)); // 83d2d6: push esi
        R.call(0x4cc0b0, { n: 2, thisEcx: true, calleeClean: true }); // 83d2d7: call 0x4cc0b0
        pc = 0x83d316; continue; // 83d2dc: jmp 0x83d316
      case 0x83d2de:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x8c4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83d2de: mov al, byte ptr [esp + 0x8c4]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 83d2e5: test al, al
        if (R.zf) { pc = 0x83d316; continue; } // 83d2e7: je 0x83d316
        pc = 0x83d2e9; continue;
      case 0x83d2e9:
        R.push(0x0); // 83d2e9: push 0
        R.push(0x0); // 83d2eb: push 0
        R.push(0x1); // 83d2ed: push 1
        R.push(0x1); // 83d2ef: push 1
        R.push((R.ebp >>> 0)); // 83d2f1: push ebp
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 83d2f2: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 83d2f7: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83d2fa: test eax, eax
        if (!R.zf) { pc = 0x83d316; continue; } // 83d2fc: jne 0x83d316
        pc = 0x83d2fe; continue;
      case 0x83d2fe:
        R.sub(R.m.u8(((R.esi + 0x18) | 0) >>> 0), 0x14, 8); // 83d2fe: cmp byte ptr [esi + 0x18], 0x14
        if (!R.cL) { pc = 0x83d312; continue; } // 83d302: jge 0x83d312
        pc = 0x83d304; continue;
      case 0x83d304:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83d304: mov cl, byte ptr [edi + 0x4f]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 83d307: and cl, 0xf
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0x60, 8)) & 0xff) << 0)) | 0; // 83d30a: or cl, 0x60
        R.m.w8(((R.edi + 0x4f) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 83d30d: mov byte ptr [edi + 0x4f], cl
        pc = 0x83d316; continue; // 83d310: jmp 0x83d316
      case 0x83d312:
        R.m.w8(((R.edi + 0x4f) | 0) >>> 0, R.logic(R.m.u8(((R.edi + 0x4f) | 0) >>> 0) & 0xf, 8)); // 83d312: and byte ptr [edi + 0x4f], 0xf
        pc = 0x83d316; continue;
      case 0x83d316:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 83d316: mov ecx, dword ptr [0xb63d28]
        R.push((R.esi >>> 0)); // 83d31c: push esi
        R.call(0x62ed70, { n: 1, thisEcx: true, calleeClean: true }); // 83d31d: call 0x62ed70
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 83d322: mov ecx, dword ptr [0xb63d28]
        R.push((R.esi >>> 0)); // 83d328: push esi
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.eax >>> 0)); // 83d329: mov dword ptr [esp + 0x4c], eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x96); // 83d32d: mov dword ptr [esp + 0x1c], 0x96
        R.call(0x62ece0, { n: 1, thisEcx: true, calleeClean: true }); // 83d335: call 0x62ece0
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83d33a: movsx edx, al
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 83d33d: inc edx
        R.push((R.edx >>> 0)); // 83d33e: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 83d33f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 83d344: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83d347: test eax, eax
        if (R.zf) { pc = 0x83d355; continue; } // 83d349: je 0x83d355
        pc = 0x83d34b; continue;
      case 0x83d34b:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x1e); // 83d34b: mov dword ptr [esp + 0x18], 0x1e
        pc = 0x83d3b0; continue; // 83d353: jmp 0x83d3b0
      case 0x83d355:
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 83d355: mov eax, dword ptr [esp + 0x48]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83d359: test eax, eax
        if (R.zf) { pc = 0x83d3c2; continue; } // 83d35b: je 0x83d3c2
        pc = 0x83d35d; continue;
      case 0x83d35d:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 83d35d: mov eax, dword ptr [esp + 0x2c]
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 83d361: mov ecx, dword ptr [esp + 0x44]
        R.push((R.eax >>> 0)); // 83d365: push eax
        R.push(0xffffffff); // 83d366: push -1
        R.ecx = (R.logic((R.ecx >>> 0) | 0x6c0, 32)) | 0; // 83d368: or ecx, 0x6c0
        R.push((R.ebp >>> 0)); // 83d36e: push ebp
        R.push((R.ecx >>> 0)); // 83d36f: push ecx
        R.push(0xffffffff); // 83d370: push -1
        R.push((R.esi >>> 0)); // 83d372: push esi
        R.call(0x6e6340, { n: 6, thisEcx: false, calleeClean: false }); // 83d373: call 0x6e6340
        R.ecx = (R.m.u32(((R.esp + 0x7c) | 0) >>> 0)) | 0; // 83d378: mov ecx, dword ptr [esp + 0x7c]
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 83d37c: add esp, 0x18
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 83d37f: cmp eax, ecx
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 83d381: mov dword ptr [esp + 0x38], eax
        if (R.cL) { pc = 0x83d391; continue; } // 83d385: jl 0x83d391
        pc = 0x83d387; continue;
      case 0x83d387:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x190); // 83d387: mov dword ptr [esp + 0x18], 0x190
        pc = 0x83d3b0; continue; // 83d38f: jmp 0x83d3b0
      case 0x83d391:
        R.fpush(R.m.s32(((R.esp + 0x38) | 0) >>> 0)); // 83d391: fild dword ptr [esp + 0x38]
        R.fpush(R.m.s32(((R.esp + 0x64) | 0) >>> 0)); // 83d395: fild dword ptr [esp + 0x64]
        R.st[0] = R.st[0] * 0.75; // 83d399: fmul qword ptr [0x969040]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 83d39f: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 83d3a1: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 83d3a3: test ah, 0x41
        if (R.zf) { pc = 0x83d3b0; continue; } // 83d3a6: je 0x83d3b0
        pc = 0x83d3a8; continue;
      case 0x83d3a8:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x12c); // 83d3a8: mov dword ptr [esp + 0x18], 0x12c
        pc = 0x83d3b0; continue;
      case 0x83d3b0:
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 83d3b0: mov eax, dword ptr [esp + 0x48]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83d3b4: test eax, eax
        if (R.zf) { pc = 0x83d3c2; continue; } // 83d3b6: je 0x83d3c2
        pc = 0x83d3b8; continue;
      case 0x83d3b8:
        R.edx = (((R.m.u16(((R.eax + 0x2c) | 0) >>> 0)) << 16 >> 16)) | 0; // 83d3b8: movsx edx, word ptr [eax + 0x2c]
        R.sub((R.edx >>> 0), R.m.u32(((R.esp + 0x18) | 0) >>> 0), 32); // 83d3bc: cmp edx, dword ptr [esp + 0x18]
        if (!R.cL) { pc = 0x83d3d8; continue; } // 83d3c0: jge 0x83d3d8
        pc = 0x83d3c2; continue;
      case 0x83d3c2:
        R.ecx = (R.m.u32(((0xb7434c) | 0) >>> 0)) | 0; // 83d3c2: mov ecx, dword ptr [0xb7434c]
        R.push(0x1); // 83d3c8: push 1
        R.push((R.esi >>> 0)); // 83d3ca: push esi
        R.call(0x7a7ed0, { n: 2, thisEcx: true, calleeClean: true }); // 83d3cb: call 0x7a7ed0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83d3d0: test eax, eax
        if (R.zf) { pc = 0x83d414; continue; } // 83d3d2: je 0x83d414
        pc = 0x83d3d4; continue;
      case 0x83d3d4:
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 83d3d4: mov eax, dword ptr [esp + 0x48]
        pc = 0x83d3d8; continue;
      case 0x83d3d8:
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 83d3d8: mov ecx, dword ptr [esp + 0x3c]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 83d3dc: test ecx, ecx
        if (R.zf) { pc = 0x83d3ec; continue; } // 83d3de: je 0x83d3ec
        pc = 0x83d3e0; continue;
      case 0x83d3e0:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83d3e0: test eax, eax
        if (R.zf) { pc = 0x83d3f9; continue; } // 83d3e2: je 0x83d3f9
        pc = 0x83d3e4; continue;
      case 0x83d3e4:
        R.sub(R.m.u16(((R.eax + 0x2c) | 0) >>> 0), 0x12c, 16); // 83d3e4: cmp word ptr [eax + 0x2c], 0x12c
        if (R.cLE) { pc = 0x83d3f9; continue; } // 83d3ea: jle 0x83d3f9
        pc = 0x83d3ec; continue;
      case 0x83d3ec:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 83d3ec: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 83d3f2: push ebp
        R.push((R.esi >>> 0)); // 83d3f3: push esi
        R.call(0x4cc0f0, { n: 2, thisEcx: true, calleeClean: true }); // 83d3f4: call 0x4cc0f0
        pc = 0x83d3f9; continue;
      case 0x83d3f9:
        R.push(0x0); // 83d3f9: push 0
        R.push(0x0); // 83d3fb: push 0
        R.push(0x1); // 83d3fd: push 1
        R.push(0x0); // 83d3ff: push 0
        R.push((R.ebp >>> 0)); // 83d401: push ebp
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 83d402: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 83d407: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83d40a: test eax, eax
        if (R.zf) { pc = 0x83d45a; continue; } // 83d40c: je 0x83d45a
        pc = 0x83d40e; continue;
      case 0x83d40e:
        R.m.w8(((R.edi + 0x4f) | 0) >>> 0, R.logic(R.m.u8(((R.edi + 0x4f) | 0) >>> 0) & 0xf, 8)); // 83d40e: and byte ptr [edi + 0x4f], 0xf
        pc = 0x83d45a; continue; // 83d412: jmp 0x83d45a
      case 0x83d414:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 83d414: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 83d41a: push esi
        R.call(0x4cf6d0, { n: 1, thisEcx: true, calleeClean: true }); // 83d41b: call 0x4cf6d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83d420: test eax, eax
        if (R.zf) { pc = 0x83d43f; continue; } // 83d422: je 0x83d43f
        pc = 0x83d424; continue;
      case 0x83d424:
        R.sub(R.m.u32(((R.esi + 0x39) | 0) >>> 0), (R.ebp >>> 0), 32); // 83d424: cmp dword ptr [esi + 0x39], ebp
        if (R.zf) { pc = 0x83d43f; continue; } // 83d427: je 0x83d43f
        pc = 0x83d429; continue;
      case 0x83d429:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83d429: mov al, byte ptr [esp + 0x13]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83d42d: movsx ecx, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 83d430: inc al
        R.m.w32(((R.esp + R.ecx * 4 + 0xe4) | 0) >>> 0, (R.esi >>> 0)); // 83d432: mov dword ptr [esp + ecx*4 + 0xe4], esi
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 83d439: mov byte ptr [esp + 0x13], al
        pc = 0x83d44b; continue; // 83d43d: jmp 0x83d44b
      case 0x83d43f:
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83d43f: movsx edx, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 83d442: inc bl
        R.m.w32(((R.esp + R.edx * 4 + 0x2d8) | 0) >>> 0, (R.esi >>> 0)); // 83d444: mov dword ptr [esp + edx*4 + 0x2d8], esi
        pc = 0x83d44b; continue;
      case 0x83d44b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x8c4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83d44b: mov al, byte ptr [esp + 0x8c4]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 83d452: test al, al
        if (R.zf) { pc = 0x83d45a; continue; } // 83d454: je 0x83d45a
        pc = 0x83d456; continue;
      case 0x83d456:
        R.m.w8(((R.edi + 0x3d) | 0) >>> 0, 0x0); // 83d456: mov byte ptr [edi + 0x3d], 0
        pc = 0x83d45a; continue;
      case 0x83d45a:
        R.ecx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 83d45a: mov ecx, dword ptr [esp + 0x50]
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 83d45e: mov eax, dword ptr [esp + 0x1c]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 83d462: add ecx, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 83d465: dec eax
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.ecx >>> 0)); // 83d466: mov dword ptr [esp + 0x50], ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 83d46a: mov dword ptr [esp + 0x1c], eax
        if (!R.zf) { pc = 0x83d1f8; continue; } // 83d46e: jne 0x83d1f8
        pc = 0x83d474; continue;
      case 0x83d474:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83d474: mov al, byte ptr [esp + 0x40]
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 83d478: mov byte ptr [esp + 0x14], bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 83d47c: test al, al
        if (R.zf) { pc = 0x83d594; continue; } // 83d47e: je 0x83d594
        pc = 0x83d484; continue;
      case 0x83d484:
        R.push(0x0); // 83d484: push 0
        R.push(0x0); // 83d486: push 0
        R.push(0x1); // 83d488: push 1
        R.push(0x1); // 83d48a: push 1
        R.push((R.ebp >>> 0)); // 83d48c: push ebp
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 83d48d: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 83d492: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83d495: test eax, eax
        R.push(0x0); // 83d497: push 0
        R.push(0x0); // 83d499: push 0
        R.push(0x0); // 83d49b: push 0
        R.push(0x0); // 83d49d: push 0
        R.push(0x1); // 83d49f: push 1
        if (R.zf) { pc = 0x83d4dc; continue; } // 83d4a1: je 0x83d4dc
        pc = 0x83d4a3; continue;
      case 0x83d4a3:
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 83d4a3: mov eax, dword ptr [esp + 0x40]
        R.ecx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 83d4a7: mov ecx, dword ptr [esp + 0x58]
        R.push((R.eax >>> 0)); // 83d4ab: push eax
        R.eax = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 83d4ac: mov eax, dword ptr [esp + 0x58]
        R.push(0x0); // 83d4b0: push 0
        R.ecx = (R.logic((R.ecx >>> 0) | 0xc100c0, 32)) | 0; // 83d4b2: or ecx, 0xc100c0
        R.push((R.ebp >>> 0)); // 83d4b8: push ebp
        R.edx = (((R.esp + 0x4ec) | 0)) | 0; // 83d4b9: lea edx, [esp + 0x4ec]
        R.push((R.ecx >>> 0)); // 83d4c0: push ecx
        R.push((R.edx >>> 0)); // 83d4c1: push edx
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 83d4c2: mov edx, dword ptr [esp + 0x3c]
        R.push(0x0); // 83d4c6: push 0
        R.ecx = (((R.esp + 0xac) | 0)) | 0; // 83d4c8: lea ecx, [esp + 0xac]
        R.push((R.eax >>> 0)); // 83d4cf: push eax
        R.push((R.ecx >>> 0)); // 83d4d0: push ecx
        R.eax = (((R.esp + 0x30c) | 0)) | 0; // 83d4d1: lea eax, [esp + 0x30c]
        R.push((R.edx >>> 0)); // 83d4d8: push edx
        R.push((R.eax >>> 0)); // 83d4d9: push eax
        pc = 0x83d512; continue; // 83d4da: jmp 0x83d512
      case 0x83d4dc:
        R.ecx = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 83d4dc: mov ecx, dword ptr [ebp + 0xcf]
        R.edx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 83d4e2: mov edx, dword ptr [esp + 0x58]
        R.push((R.ecx >>> 0)); // 83d4e6: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 83d4e7: mov ecx, dword ptr [esp + 0x58]
        R.push(0x0); // 83d4eb: push 0
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0xc0, 8)) & 0xff) << 0)) | 0; // 83d4ed: or dl, 0xc0
        R.push((R.ebp >>> 0)); // 83d4f0: push ebp
        R.eax = (((R.esp + 0x4ec) | 0)) | 0; // 83d4f1: lea eax, [esp + 0x4ec]
        R.push((R.edx >>> 0)); // 83d4f8: push edx
        R.push((R.eax >>> 0)); // 83d4f9: push eax
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 83d4fa: mov eax, dword ptr [esp + 0x3c]
        R.push(0x0); // 83d4fe: push 0
        R.edx = (((R.esp + 0xac) | 0)) | 0; // 83d500: lea edx, [esp + 0xac]
        R.push((R.ecx >>> 0)); // 83d507: push ecx
        R.push((R.edx >>> 0)); // 83d508: push edx
        R.ecx = (((R.esp + 0x30c) | 0)) | 0; // 83d509: lea ecx, [esp + 0x30c]
        R.push((R.eax >>> 0)); // 83d510: push eax
        R.push((R.ecx >>> 0)); // 83d511: push ecx
        pc = 0x83d512; continue;
      case 0x83d512:
        R.call(0x6e2000, { n: 15, thisEcx: false, calleeClean: false }); // 83d512: call 0x6e2000
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x7c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83d517: mov al, byte ptr [esp + 0x7c]
        R.esp = (R.add((R.esp >>> 0), 0x3c, 32)) | 0; // 83d51b: add esp, 0x3c
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 83d51e: test al, al
        if (R.cLE) { pc = 0x83d594; continue; } // 83d520: jle 0x83d594
        pc = 0x83d522; continue;
      case 0x83d522:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83d522: movsx eax, al
        R.edx = (((R.esp + 0x4cc) | 0)) | 0; // 83d525: lea edx, [esp + 0x4cc]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 83d52c: mov dword ptr [esp + 0x1c], eax
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.edx >>> 0)); // 83d530: mov dword ptr [esp + 0x50], edx
        pc = 0x83d534; continue;
      case 0x83d534:
        R.ecx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 83d534: mov ecx, dword ptr [esp + 0x50]
        R.esi = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 83d538: mov esi, dword ptr [ecx]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 83d53a: test esi, esi
        if (R.zf) { pc = 0x83d57e; continue; } // 83d53c: je 0x83d57e
        pc = 0x83d53e; continue;
      case 0x83d53e:
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 83d53e: xor dl, dl
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 83d540: test bl, bl
        if (R.cLE) { pc = 0x83d57e; continue; } // 83d542: jle 0x83d57e
        pc = 0x83d544; continue;
      case 0x83d544:
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83d544: movsx eax, dl
        R.ecx = (((R.esp + R.eax * 4 + 0x2d8) | 0)) | 0; // 83d547: lea ecx, [esp + eax*4 + 0x2d8]
        R.eax = (R.m.u32(((R.esp + R.eax * 4 + 0x2d8) | 0) >>> 0)) | 0; // 83d54e: mov eax, dword ptr [esp + eax*4 + 0x2d8]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 83d555: cmp eax, esi
        if (!R.zf) { pc = 0x83d578; continue; } // 83d557: jne 0x83d578
        pc = 0x83d559; continue;
      case 0x83d559:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83d559: movsx eax, bl
        R.edi = (R.m.u32(((R.esp + R.eax * 4 + 0x2d4) | 0) >>> 0)) | 0; // 83d55c: mov edi, dword ptr [esp + eax*4 + 0x2d4]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 83d563: dec bl
        R.eax = (((R.esp + R.eax * 4 + 0x2d4) | 0)) | 0; // 83d565: lea eax, [esp + eax*4 + 0x2d4]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edi >>> 0)); // 83d56c: mov dword ptr [ecx], edi
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 83d56e: mov byte ptr [esp + 0x14], bl
        R.m.w32(((R.eax) | 0) >>> 0, 0x0); // 83d572: mov dword ptr [eax], 0
        pc = 0x83d578; continue;
      case 0x83d578:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 83d578: inc dl
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 83d57a: cmp dl, bl
        if (R.cL) { pc = 0x83d544; continue; } // 83d57c: jl 0x83d544
        pc = 0x83d57e; continue;
      case 0x83d57e:
        R.ecx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 83d57e: mov ecx, dword ptr [esp + 0x50]
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 83d582: mov eax, dword ptr [esp + 0x1c]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 83d586: add ecx, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 83d589: dec eax
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.ecx >>> 0)); // 83d58a: mov dword ptr [esp + 0x50], ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 83d58e: mov dword ptr [esp + 0x1c], eax
        if (!R.zf) { pc = 0x83d534; continue; } // 83d592: jne 0x83d534
        pc = 0x83d594; continue;
      case 0x83d594:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x6c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83d594: mov al, byte ptr [esp + 0x6c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 83d598: test al, al
        if (R.zf) { pc = 0x83d6bb; continue; } // 83d59a: je 0x83d6bb
        pc = 0x83d5a0; continue;
      case 0x83d5a0:
        R.push(0x0); // 83d5a0: push 0
        R.push(0x0); // 83d5a2: push 0
        R.push(0x1); // 83d5a4: push 1
        R.push(0x1); // 83d5a6: push 1
        R.push((R.ebp >>> 0)); // 83d5a8: push ebp
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 83d5a9: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 83d5ae: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83d5b1: test eax, eax
        R.push(0x0); // 83d5b3: push 0
        R.push(0x0); // 83d5b5: push 0
        R.push(0x0); // 83d5b7: push 0
        R.push(0x0); // 83d5b9: push 0
        R.push(0x1); // 83d5bb: push 1
        if (R.zf) { pc = 0x83d5fb; continue; } // 83d5bd: je 0x83d5fb
        pc = 0x83d5bf; continue;
      case 0x83d5bf:
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 83d5bf: mov ecx, dword ptr [esp + 0x40]
        R.edx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 83d5c3: mov edx, dword ptr [esp + 0x58]
        R.push((R.ecx >>> 0)); // 83d5c7: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x84) | 0) >>> 0)) | 0; // 83d5c8: mov ecx, dword ptr [esp + 0x84]
        R.push(0x0); // 83d5cf: push 0
        R.edx = (R.logic((R.edx >>> 0) | 0x1c0, 32)) | 0; // 83d5d1: or edx, 0x1c0
        R.push((R.ebp >>> 0)); // 83d5d7: push ebp
        R.eax = (((R.esp + 0x67c) | 0)) | 0; // 83d5d8: lea eax, [esp + 0x67c]
        R.push((R.edx >>> 0)); // 83d5df: push edx
        R.push((R.eax >>> 0)); // 83d5e0: push eax
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 83d5e1: mov eax, dword ptr [esp + 0x3c]
        R.push(0x0); // 83d5e5: push 0
        R.edx = (((R.esp + 0x494) | 0)) | 0; // 83d5e7: lea edx, [esp + 0x494]
        R.push((R.ecx >>> 0)); // 83d5ee: push ecx
        R.push((R.edx >>> 0)); // 83d5ef: push edx
        R.ecx = (((R.esp + 0x30c) | 0)) | 0; // 83d5f0: lea ecx, [esp + 0x30c]
        R.push((R.eax >>> 0)); // 83d5f7: push eax
        R.push((R.ecx >>> 0)); // 83d5f8: push ecx
        pc = 0x83d636; continue; // 83d5f9: jmp 0x83d636
      case 0x83d5fb:
        R.edx = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 83d5fb: mov edx, dword ptr [ebp + 0xcf]
        R.eax = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 83d601: mov eax, dword ptr [esp + 0x58]
        R.push((R.edx >>> 0)); // 83d605: push edx
        R.edx = (R.m.u32(((R.esp + 0x84) | 0) >>> 0)) | 0; // 83d606: mov edx, dword ptr [esp + 0x84]
        R.push(0x0); // 83d60d: push 0
        R.eax = (R.logic((R.eax >>> 0) | 0x1c0, 32)) | 0; // 83d60f: or eax, 0x1c0
        R.push((R.ebp >>> 0)); // 83d614: push ebp
        R.ecx = (((R.esp + 0x67c) | 0)) | 0; // 83d615: lea ecx, [esp + 0x67c]
        R.push((R.eax >>> 0)); // 83d61c: push eax
        R.push((R.ecx >>> 0)); // 83d61d: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 83d61e: mov ecx, dword ptr [esp + 0x3c]
        R.push(0x0); // 83d622: push 0
        R.eax = (((R.esp + 0x494) | 0)) | 0; // 83d624: lea eax, [esp + 0x494]
        R.push((R.edx >>> 0)); // 83d62b: push edx
        R.push((R.eax >>> 0)); // 83d62c: push eax
        R.edx = (((R.esp + 0x30c) | 0)) | 0; // 83d62d: lea edx, [esp + 0x30c]
        R.push((R.ecx >>> 0)); // 83d634: push ecx
        R.push((R.edx >>> 0)); // 83d635: push edx
        pc = 0x83d636; continue;
      case 0x83d636:
        R.call(0x6e2000, { n: 15, thisEcx: false, calleeClean: false }); // 83d636: call 0x6e2000
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xa8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83d63b: mov al, byte ptr [esp + 0xa8]
        R.esp = (R.add((R.esp >>> 0), 0x3c, 32)) | 0; // 83d642: add esp, 0x3c
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 83d645: test al, al
        if (R.cLE) { pc = 0x83d6bb; continue; } // 83d647: jle 0x83d6bb
        pc = 0x83d649; continue;
      case 0x83d649:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83d649: movsx edx, al
        R.ecx = (((R.esp + 0x65c) | 0)) | 0; // 83d64c: lea ecx, [esp + 0x65c]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 83d653: mov dword ptr [esp + 0x1c], edx
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.ecx >>> 0)); // 83d657: mov dword ptr [esp + 0x50], ecx
        pc = 0x83d65b; continue;
      case 0x83d65b:
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 83d65b: mov eax, dword ptr [esp + 0x50]
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83d65f: mov esi, dword ptr [eax]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 83d661: test esi, esi
        if (R.zf) { pc = 0x83d6a5; continue; } // 83d663: je 0x83d6a5
        pc = 0x83d665; continue;
      case 0x83d665:
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 83d665: xor dl, dl
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 83d667: test bl, bl
        if (R.cLE) { pc = 0x83d6a5; continue; } // 83d669: jle 0x83d6a5
        pc = 0x83d66b; continue;
      case 0x83d66b:
        R.ecx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83d66b: movsx ecx, dl
        R.eax = (R.m.u32(((R.esp + R.ecx * 4 + 0x2d8) | 0) >>> 0)) | 0; // 83d66e: mov eax, dword ptr [esp + ecx*4 + 0x2d8]
        R.ecx = (((R.esp + R.ecx * 4 + 0x2d8) | 0)) | 0; // 83d675: lea ecx, [esp + ecx*4 + 0x2d8]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 83d67c: cmp eax, esi
        if (!R.zf) { pc = 0x83d69f; continue; } // 83d67e: jne 0x83d69f
        pc = 0x83d680; continue;
      case 0x83d680:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83d680: movsx eax, bl
        R.edi = (R.m.u32(((R.esp + R.eax * 4 + 0x2d4) | 0) >>> 0)) | 0; // 83d683: mov edi, dword ptr [esp + eax*4 + 0x2d4]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 83d68a: dec bl
        R.eax = (((R.esp + R.eax * 4 + 0x2d4) | 0)) | 0; // 83d68c: lea eax, [esp + eax*4 + 0x2d4]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edi >>> 0)); // 83d693: mov dword ptr [ecx], edi
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 83d695: mov byte ptr [esp + 0x14], bl
        R.m.w32(((R.eax) | 0) >>> 0, 0x0); // 83d699: mov dword ptr [eax], 0
        pc = 0x83d69f; continue;
      case 0x83d69f:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 83d69f: inc dl
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 83d6a1: cmp dl, bl
        if (R.cL) { pc = 0x83d66b; continue; } // 83d6a3: jl 0x83d66b
        pc = 0x83d6a5; continue;
      case 0x83d6a5:
        R.ecx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 83d6a5: mov ecx, dword ptr [esp + 0x50]
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 83d6a9: mov eax, dword ptr [esp + 0x1c]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 83d6ad: add ecx, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 83d6b0: dec eax
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.ecx >>> 0)); // 83d6b1: mov dword ptr [esp + 0x50], ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 83d6b5: mov dword ptr [esp + 0x1c], eax
        if (!R.zf) { pc = 0x83d65b; continue; } // 83d6b9: jne 0x83d65b
        pc = 0x83d6bb; continue;
      case 0x83d6bb:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83d6bb: mov cl, byte ptr [esp + 0x13]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 83d6bf: test cl, cl
        if (R.cLE) { pc = 0x83d6e5; continue; } // 83d6c1: jle 0x83d6e5
        pc = 0x83d6c3; continue;
      case 0x83d6c3:
        R.eax = (((R.esp + 0xe4) | 0)) | 0; // 83d6c3: lea eax, [esp + 0xe4]
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83d6ca: movsx ecx, cl
        pc = 0x83d6cd; continue;
      case 0x83d6cd:
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83d6cd: mov esi, dword ptr [eax]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 83d6cf: add eax, 4
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83d6d2: movsx edx, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 83d6d5: inc bl
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 83d6d7: dec ecx
        R.m.w32(((R.esp + R.edx * 4 + 0x2d8) | 0) >>> 0, (R.esi >>> 0)); // 83d6d8: mov dword ptr [esp + edx*4 + 0x2d8], esi
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 83d6df: mov byte ptr [esp + 0x14], bl
        if (!R.zf) { pc = 0x83d6cd; continue; } // 83d6e3: jne 0x83d6cd
        pc = 0x83d6e5; continue;
      case 0x83d6e5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 83d6e5: xor cl, cl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 83d6e7: mov byte ptr [esp + 0x13], 0
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 83d6ec: test bl, bl
        if (R.cLE) { pc = 0x83d762; continue; } // 83d6ee: jle 0x83d762
        pc = 0x83d6f0; continue;
      case 0x83d6f0:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83d6f0: movsx eax, cl
        R.esi = (R.m.u32(((R.esp + R.eax * 4 + 0x2d8) | 0) >>> 0)) | 0; // 83d6f3: mov esi, dword ptr [esp + eax*4 + 0x2d8]
        R.edi = (((R.esp + R.eax * 4 + 0x2d8) | 0)) | 0; // 83d6fa: lea edi, [esp + eax*4 + 0x2d8]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 83d701: test esi, esi
        if (R.zf) { pc = 0x83d75c; continue; } // 83d703: je 0x83d75c
        pc = 0x83d705; continue;
      case 0x83d705:
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 83d705: mov edx, dword ptr [esi + 0x61]
        R.eax = (0x66666667) | 0; // 83d708: mov eax, 0x66666667
        R.edx = (((R.m.u8(((R.edx + 0xf) | 0) >>> 0)) << 24 >> 24)) | 0; // 83d70d: movsx edx, byte ptr [edx + 0xf]
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 83d711: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 83d713: sar edx, 2
        R.eax = ((R.edx >>> 0)) | 0; // 83d716: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 83d718: shr eax, 0x1f
        R.edx = (((R.edx + R.eax + 0x16) | 0)) | 0; // 83d71b: lea edx, [edx + eax + 0x16]
        R.eax = (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 83d71f: movsx eax, byte ptr [esi + 0x18]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 83d723: cmp eax, edx
        if (R.cLE) { pc = 0x83d75c; continue; } // 83d725: jle 0x83d75c
        pc = 0x83d727; continue;
      case 0x83d727:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83d727: mov al, byte ptr [esp + 0x13]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83d72b: movsx edx, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 83d72e: inc al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 83d730: dec cl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 83d732: mov byte ptr [esp + 0x13], al
        R.m.w32(((R.esp + R.edx * 4 + 0x724) | 0) >>> 0, (R.esi >>> 0)); // 83d736: mov dword ptr [esp + edx*4 + 0x724], esi
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83d73d: movsx eax, bl
        R.edx = (R.m.u32(((R.esp + R.eax * 4 + 0x2d4) | 0) >>> 0)) | 0; // 83d740: mov edx, dword ptr [esp + eax*4 + 0x2d4]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 83d747: dec bl
        R.eax = (((R.esp + R.eax * 4 + 0x2d4) | 0)) | 0; // 83d749: lea eax, [esp + eax*4 + 0x2d4]
        R.m.w32(((R.edi) | 0) >>> 0, (R.edx >>> 0)); // 83d750: mov dword ptr [edi], edx
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 83d752: mov byte ptr [esp + 0x14], bl
        R.m.w32(((R.eax) | 0) >>> 0, 0x0); // 83d756: mov dword ptr [eax], 0
        pc = 0x83d75c; continue;
      case 0x83d75c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 83d75c: inc cl
        R.sub(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 83d75e: cmp cl, bl
        if (R.cL) { pc = 0x83d6f0; continue; } // 83d760: jl 0x83d6f0
        pc = 0x83d762; continue;
      case 0x83d762:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x58) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83d762: mov al, byte ptr [esp + 0x58]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 83d766: test al, al
        if (R.zf) { pc = 0x83d87e; continue; } // 83d768: je 0x83d87e
        pc = 0x83d76e; continue;
      case 0x83d76e:
        R.push(0x0); // 83d76e: push 0
        R.push(0x0); // 83d770: push 0
        R.push(0x1); // 83d772: push 1
        R.push(0x1); // 83d774: push 1
        R.push((R.ebp >>> 0)); // 83d776: push ebp
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 83d777: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 83d77c: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83d77f: test eax, eax
        R.push(0x0); // 83d781: push 0
        R.push(0x0); // 83d783: push 0
        R.push(0x0); // 83d785: push 0
        R.push(0x0); // 83d787: push 0
        R.push(0x1); // 83d789: push 1
        if (R.zf) { pc = 0x83d7c3; continue; } // 83d78b: je 0x83d7c3
        pc = 0x83d78d; continue;
      case 0x83d78d:
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 83d78d: mov eax, dword ptr [esp + 0x40]
        R.ecx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 83d791: mov ecx, dword ptr [esp + 0x58]
        R.push((R.eax >>> 0)); // 83d795: push eax
        R.eax = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 83d796: mov eax, dword ptr [esp + 0x70]
        R.push(0x0); // 83d79a: push 0
        R.ecx = ((R.ecx & 0xffff00ff) | (((R.logic(((R.ecx >>> 8) & 0xff) | 0x1, 8)) & 0xff) << 8)) | 0; // 83d79c: or ch, 1
        R.push((R.ebp >>> 0)); // 83d79f: push ebp
        R.edx = (((R.esp + 0x5b4) | 0)) | 0; // 83d7a0: lea edx, [esp + 0x5b4]
        R.push((R.ecx >>> 0)); // 83d7a7: push ecx
        R.push((R.edx >>> 0)); // 83d7a8: push edx
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 83d7a9: mov edx, dword ptr [esp + 0x3c]
        R.push(0x0); // 83d7ad: push 0
        R.ecx = (((R.esp + 0x2a0) | 0)) | 0; // 83d7af: lea ecx, [esp + 0x2a0]
        R.push((R.eax >>> 0)); // 83d7b6: push eax
        R.push((R.ecx >>> 0)); // 83d7b7: push ecx
        R.eax = (((R.esp + 0x30c) | 0)) | 0; // 83d7b8: lea eax, [esp + 0x30c]
        R.push((R.edx >>> 0)); // 83d7bf: push edx
        R.push((R.eax >>> 0)); // 83d7c0: push eax
        pc = 0x83d7f9; continue; // 83d7c1: jmp 0x83d7f9
      case 0x83d7c3:
        R.ecx = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 83d7c3: mov ecx, dword ptr [ebp + 0xcf]
        R.edx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 83d7c9: mov edx, dword ptr [esp + 0x58]
        R.push((R.ecx >>> 0)); // 83d7cd: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 83d7ce: mov ecx, dword ptr [esp + 0x70]
        R.push(0x0); // 83d7d2: push 0
        R.edx = ((R.edx & 0xffff00ff) | (((R.logic(((R.edx >>> 8) & 0xff) | 0x1, 8)) & 0xff) << 8)) | 0; // 83d7d4: or dh, 1
        R.push((R.ebp >>> 0)); // 83d7d7: push ebp
        R.eax = (((R.esp + 0x5b4) | 0)) | 0; // 83d7d8: lea eax, [esp + 0x5b4]
        R.push((R.edx >>> 0)); // 83d7df: push edx
        R.push((R.eax >>> 0)); // 83d7e0: push eax
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 83d7e1: mov eax, dword ptr [esp + 0x3c]
        R.push(0x0); // 83d7e5: push 0
        R.edx = (((R.esp + 0x2a0) | 0)) | 0; // 83d7e7: lea edx, [esp + 0x2a0]
        R.push((R.ecx >>> 0)); // 83d7ee: push ecx
        R.push((R.edx >>> 0)); // 83d7ef: push edx
        R.ecx = (((R.esp + 0x30c) | 0)) | 0; // 83d7f0: lea ecx, [esp + 0x30c]
        R.push((R.eax >>> 0)); // 83d7f7: push eax
        R.push((R.ecx >>> 0)); // 83d7f8: push ecx
        pc = 0x83d7f9; continue;
      case 0x83d7f9:
        R.call(0x6e2000, { n: 15, thisEcx: false, calleeClean: false }); // 83d7f9: call 0x6e2000
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x94) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83d7fe: mov al, byte ptr [esp + 0x94]
        R.esp = (R.add((R.esp >>> 0), 0x3c, 32)) | 0; // 83d805: add esp, 0x3c
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 83d808: test al, al
        if (R.cLE) { pc = 0x83d87e; continue; } // 83d80a: jle 0x83d87e
        pc = 0x83d80c; continue;
      case 0x83d80c:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83d80c: movsx eax, al
        R.edx = (((R.esp + 0x594) | 0)) | 0; // 83d80f: lea edx, [esp + 0x594]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 83d816: mov dword ptr [esp + 0x1c], eax
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.edx >>> 0)); // 83d81a: mov dword ptr [esp + 0x50], edx
        pc = 0x83d81e; continue;
      case 0x83d81e:
        R.ecx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 83d81e: mov ecx, dword ptr [esp + 0x50]
        R.esi = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 83d822: mov esi, dword ptr [ecx]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 83d824: test esi, esi
        if (R.zf) { pc = 0x83d864; continue; } // 83d826: je 0x83d864
        pc = 0x83d828; continue;
      case 0x83d828:
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 83d828: xor dl, dl
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 83d82a: test bl, bl
        if (R.cLE) { pc = 0x83d864; continue; } // 83d82c: jle 0x83d864
        pc = 0x83d82e; continue;
      case 0x83d82e:
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83d82e: movsx eax, dl
        R.ecx = (((R.esp + R.eax * 4 + 0x2d8) | 0)) | 0; // 83d831: lea ecx, [esp + eax*4 + 0x2d8]
        R.eax = (R.m.u32(((R.esp + R.eax * 4 + 0x2d8) | 0) >>> 0)) | 0; // 83d838: mov eax, dword ptr [esp + eax*4 + 0x2d8]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 83d83f: cmp eax, esi
        if (!R.zf) { pc = 0x83d85e; continue; } // 83d841: jne 0x83d85e
        pc = 0x83d843; continue;
      case 0x83d843:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83d843: movsx eax, bl
        R.edi = (R.m.u32(((R.esp + R.eax * 4 + 0x2d4) | 0) >>> 0)) | 0; // 83d846: mov edi, dword ptr [esp + eax*4 + 0x2d4]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 83d84d: dec bl
        R.eax = (((R.esp + R.eax * 4 + 0x2d4) | 0)) | 0; // 83d84f: lea eax, [esp + eax*4 + 0x2d4]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edi >>> 0)); // 83d856: mov dword ptr [ecx], edi
        R.m.w32(((R.eax) | 0) >>> 0, 0x0); // 83d858: mov dword ptr [eax], 0
        pc = 0x83d85e; continue;
      case 0x83d85e:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 83d85e: inc dl
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 83d860: cmp dl, bl
        if (R.cL) { pc = 0x83d82e; continue; } // 83d862: jl 0x83d82e
        pc = 0x83d864; continue;
      case 0x83d864:
        R.ecx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 83d864: mov ecx, dword ptr [esp + 0x50]
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 83d868: mov eax, dword ptr [esp + 0x1c]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 83d86c: add ecx, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 83d86f: dec eax
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.ecx >>> 0)); // 83d870: mov dword ptr [esp + 0x50], ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 83d874: mov dword ptr [esp + 0x1c], eax
        if (!R.zf) { pc = 0x83d81e; continue; } // 83d878: jne 0x83d81e
        pc = 0x83d87a; continue;
      case 0x83d87a:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 83d87a: mov byte ptr [esp + 0x14], bl
        pc = 0x83d87e; continue;
      case 0x83d87e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83d87e: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 83d882: test al, al
        if (R.cLE) { pc = 0x83d8ac; continue; } // 83d884: jle 0x83d8ac
        pc = 0x83d886; continue;
      case 0x83d886:
        R.ecx = (((R.esp + 0x724) | 0)) | 0; // 83d886: lea ecx, [esp + 0x724]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83d88d: movsx edx, al
        pc = 0x83d890; continue;
      case 0x83d890:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 83d890: mov eax, dword ptr [ecx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83d892: test eax, eax
        if (R.zf) { pc = 0x83d8a2; continue; } // 83d894: je 0x83d8a2
        pc = 0x83d896; continue;
      case 0x83d896:
        R.esi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83d896: movsx esi, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 83d899: inc bl
        R.m.w32(((R.esp + R.esi * 4 + 0x2d8) | 0) >>> 0, (R.eax >>> 0)); // 83d89b: mov dword ptr [esp + esi*4 + 0x2d8], eax
        pc = 0x83d8a2; continue;
      case 0x83d8a2:
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 83d8a2: add ecx, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 83d8a5: dec edx
        if (!R.zf) { pc = 0x83d890; continue; } // 83d8a6: jne 0x83d890
        pc = 0x83d8a8; continue;
      case 0x83d8a8:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 83d8a8: mov byte ptr [esp + 0x14], bl
        pc = 0x83d8ac; continue;
      case 0x83d8ac:
        R.ecx = (((R.esp + 0x2d8) | 0)) | 0; // 83d8ac: lea ecx, [esp + 0x2d8]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x32); // 83d8b3: mov dword ptr [esp + 0x1c], 0x32
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.ecx >>> 0)); // 83d8bb: mov dword ptr [esp + 0x50], ecx
        pc = 0x83d8bf; continue;
      case 0x83d8bf:
        R.edx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 83d8bf: mov edx, dword ptr [esp + 0x50]
        R.esi = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 83d8c3: mov esi, dword ptr [edx]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 83d8c5: test esi, esi
        if (R.zf) { pc = 0x83de6b; continue; } // 83d8c7: je 0x83de6b
        pc = 0x83d8cd; continue;
      case 0x83d8cd:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 83d8cd: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 83d8d3: push esi
        R.call(0x4cf6d0, { n: 1, thisEcx: true, calleeClean: true }); // 83d8d4: call 0x4cf6d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83d8d9: test eax, eax
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 83d8db: mov eax, dword ptr [esi + 0x39]
        if (R.zf) { pc = 0x83d8f9; continue; } // 83d8de: je 0x83d8f9
        pc = 0x83d8e0; continue;
      case 0x83d8e0:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 83d8e0: cmp eax, ebp
        if (R.zf) { pc = 0x83de6b; continue; } // 83d8e2: je 0x83de6b
        pc = 0x83d8e8; continue;
      case 0x83d8e8:
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 83d8e8: mov eax, dword ptr [esp + 0x3c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83d8ec: test eax, eax
        if (R.zf) { pc = 0x83dc5e; continue; } // 83d8ee: je 0x83dc5e
        pc = 0x83d8f4; continue;
      case 0x83d8f4:
        pc = 0x83dc4f; continue; // 83d8f4: jmp 0x83dc4f
      case 0x83d8f9:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 83d8f9: cmp eax, ebp
        if (!R.zf) { pc = 0x83de6b; continue; } // 83d8fb: jne 0x83de6b
        pc = 0x83d901; continue;
      case 0x83d901:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 83d901: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 83d907: push ebp
        R.push((R.esi >>> 0)); // 83d908: push esi
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 83d909: call 0x4cf5f0
        R.edi = ((R.eax >>> 0)) | 0; // 83d90e: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 83d910: test edi, edi
        if (R.zf) { pc = 0x83de6b; continue; } // 83d912: je 0x83de6b
        pc = 0x83d918; continue;
      case 0x83d918:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83d918: mov bl, byte ptr [esi + 0x18]
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 83d91b: mov ecx, dword ptr [0xde1f54]
        R.push((R.esi >>> 0)); // 83d921: push esi
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 83d922: mov byte ptr [esp + 0x17], bl
        R.call(0x8c1870, { n: 1, thisEcx: true, calleeClean: true }); // 83d926: call 0x8c1870
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83d92b: test eax, eax
        if (R.zf) { pc = 0x83d947; continue; } // 83d92d: je 0x83d947
        pc = 0x83d92f; continue;
      case 0x83d92f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x8c4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83d92f: mov al, byte ptr [esp + 0x8c4]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 83d936: test al, al
        if (R.zf) { pc = 0x83de6b; continue; } // 83d938: je 0x83de6b
        pc = 0x83d93e; continue;
      case 0x83d93e:
        R.m.w8(((R.edi + 0x3d) | 0) >>> 0, 0x9c); // 83d93e: mov byte ptr [edi + 0x3d], 0x9c
        pc = 0x83de6b; continue; // 83d942: jmp 0x83de6b
      case 0x83d947:
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83d947: movsx ecx, bl
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 83d94a: mov dword ptr [esp + 0x18], ecx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 83d94e: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.13; // 83d952: fmul qword ptr [0x96d708]
        R.st[0] = R.st[0] - 1.98; // 83d958: fsub qword ptr [0x96f890]
        R.st[0] = R.st[0] * R.m.s32(((R.esp + 0x74) | 0) >>> 0); // 83d95e: fimul dword ptr [esp + 0x74]
        R.st[0] = R.st[0] * 0.02; // 83d962: fmul qword ptr [0x968a98]
        R.ftol(); // 83d968: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x74) | 0) >>> 0)) | 0; // 83d96d: mov ecx, dword ptr [esp + 0x74]
        R.ebx = ((R.eax >>> 0)) | 0; // 83d971: mov ebx, eax
        R.eax = (0x78787879) | 0; // 83d973: mov eax, 0x78787879
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 83d978: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 83d97a: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 83d97d: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 83d97f: shr eax, 0x1f
        R.ecx = (((R.edx + R.eax + -0x23) | 0)) | 0; // 83d982: lea ecx, [edx + eax - 0x23]
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 83d986: mov eax, dword ptr [esi + 0x61]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 83d989: mov dword ptr [esp + 0x24], ecx
        R.edx = (((R.m.u16(((R.eax + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 83d98d: movsx edx, word ptr [eax + 0xb]
        R.ecx = (((R.m.u16(((R.eax + 0x7) | 0) >>> 0)) << 16 >> 16)) | 0; // 83d991: movsx ecx, word ptr [eax + 7]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 83d995: mov dword ptr [esp + 0x48], edx
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 83d999: fild dword ptr [esp + 0x48]
        R.edx = (((R.m.u16(((R.eax + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 83d99d: movsx edx, word ptr [eax + 5]
        R.st[0] = R.st[0] * 0.25; // 83d9a1: fmul qword ptr [0x9689e0]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.ecx >>> 0)); // 83d9a7: mov dword ptr [esp + 0x48], ecx
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 83d9ab: fild dword ptr [esp + 0x48]
        R.eax = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 83d9af: movsx eax, word ptr [ebp + 0x80]
        R.st[0] = R.st[0] * 12.5; // 83d9b6: fmul qword ptr [0x96afc8]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 83d9bc: mov dword ptr [esp + 0x48], edx
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 83d9c0: faddp st(1)
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 83d9c2: fild dword ptr [esp + 0x48]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 83d9c6: mov dword ptr [esp + 0x48], eax
        R.st[0] = R.st[0] * 12.5; // 83d9ca: fmul qword ptr [0x96afc8]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 83d9d0: faddp st(1)
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 83d9d2: fild dword ptr [esp + 0x48]
        R.st[0] = R.st[0] * 0.25; // 83d9d6: fmul qword ptr [0x9689e0]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 83d9dc: faddp st(1)
        R.ftol(); // 83d9de: call 0x945640
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 83d9e3: mov dword ptr [esp + 0x48], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83d9e7: mov al, byte ptr [esi + 0x3d]
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 83d9ea: cmp al, 0xb
        if (!R.zf) { pc = 0x83dc70; continue; } // 83d9ec: jne 0x83dc70
        pc = 0x83d9f2; continue;
      case 0x83d9f2:
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 83d9f2: mov ecx, dword ptr [esp + 0x48]
        R.edx = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 83d9f6: mov edx, dword ptr [ebp + 0xcf]
        R.push((R.ecx >>> 0)); // 83d9fc: push ecx
        R.push(0x1); // 83d9fd: push 1
        R.push((R.ebp >>> 0)); // 83d9ff: push ebp
        R.push((R.esi >>> 0)); // 83da00: push esi
        R.push((R.edx >>> 0)); // 83da01: push edx
        R.call(0x6e86d0, { n: 5, thisEcx: true, calleeClean: false }); // 83da02: call 0x6e86d0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 83da07: add esp, 0x14
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 83da0a: cmp ax, bx
        if (!R.cL) { pc = 0x83dc70; continue; } // 83da0d: jge 0x83dc70
        pc = 0x83da13; continue;
      case 0x83da13:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83da13: mov al, byte ptr [edi + 0x35]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 83da16: and al, 0x3f
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 83da18: cmp al, 2
        if (!R.zf) { pc = 0x83da65; continue; } // 83da1a: jne 0x83da65
        pc = 0x83da1c; continue;
      case 0x83da1c:
        R.ecx = (R.m.u32(((R.esi + 0x42) | 0) >>> 0)) | 0; // 83da1c: mov ecx, dword ptr [esi + 0x42]
        R.edx = (R.m.u32(((R.esi + 0x3e) | 0) >>> 0)) | 0; // 83da1f: mov edx, dword ptr [esi + 0x3e]
        R.push((R.ecx >>> 0)); // 83da22: push ecx
        R.push((R.edx >>> 0)); // 83da23: push edx
        R.ecx = (0xae2c90) | 0; // 83da24: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 83da29: call 0x54cdb0
        R.ecx = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 83da2e: movsx ecx, byte ptr [esi + 0x5b]
        R.edx = (((R.m.u8(((R.esi + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 83da32: movsx edx, byte ptr [esi + 0x5a]
        R.ecx = (((R.ecx + R.edx + 0x1c2) | 0)) | 0; // 83da36: lea ecx, [ecx + edx + 0x1c2]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 83da3d: cmp eax, ecx
        if (R.cLE) { pc = 0x83db75; continue; } // 83da3f: jle 0x83db75
        pc = 0x83da45; continue;
      case 0x83da45:
        R.edx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 83da45: mov edx, dword ptr [0xae2c94]
        R.eax = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 83da4b: mov eax, dword ptr [0xae2c90]
        R.push((R.edx >>> 0)); // 83da50: push edx
        R.push((R.eax >>> 0)); // 83da51: push eax
        R.ecx = (((R.edi + 0x2d) | 0)) | 0; // 83da52: lea ecx, [edi + 0x2d]
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 83da55: call 0x54cdb0
        R.sub((R.eax >>> 0), 0x1c2, 32); // 83da5a: cmp eax, 0x1c2
        if (!R.cL) { pc = 0x83db75; continue; } // 83da5f: jge 0x83db75
        pc = 0x83da65; continue;
      case 0x83da65:
        R.eax = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 83da65: movsx eax, word ptr [ebp + 0x80]
        R.ebx = (R.m.u32(((R.esi + 0x52) | 0) >>> 0)) | 0; // 83da6c: mov ebx, dword ptr [esi + 0x52]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 83da6f: lea eax, [eax + eax*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 83da72: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 83da75: shl ecx, 1
        R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32); // 83da77: cmp ebx, ecx
        if (!R.cL) { pc = 0x83db75; continue; } // 83da79: jge 0x83db75
        pc = 0x83da7f; continue;
      case 0x83da7f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 83da7f: xor eax, eax
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 83da81: xor edx, edx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x2f) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 83da83: mov ax, word ptr [edi + 0x2f]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 83da87: mov dx, word ptr [0xae2c92]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 83da8e: sub eax, edx
        R.edx = (((R.m.u16(((R.edi + 0x2d) | 0) >>> 0)) << 16 >> 16)) | 0; // 83da90: movsx edx, word ptr [edi + 0x2d]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 83da94: lea ecx, [eax + eax*8]
        R.ecx = (((R.eax + R.ecx * 8) | 0)) | 0; // 83da97: lea ecx, [eax + ecx*8]
        R.eax = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 83da9a: movsx eax, word ptr [0xae2c90]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 83daa1: lea ecx, [ecx + ecx*4]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 83daa4: add ecx, edx
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 83daa6: sub ecx, eax
        R.eax = (0x88888889) | 0; // 83daa8: mov eax, 0x88888889
        { const p = BigInt(((R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 83daad: imul ecx, dword ptr [edi + 0xc]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 83dab1: imul ecx
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 83dab3: add edx, ecx
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 83dab5: sar edx, 4
        R.ecx = ((R.edx >>> 0)) | 0; // 83dab8: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 83daba: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 83dabd: add edx, ecx
        R.sub((R.ebx >>> 0), (R.edx >>> 0), 32); // 83dabf: cmp ebx, edx
        if (!R.cL) { pc = 0x83db75; continue; } // 83dac1: jge 0x83db75
        pc = 0x83dac7; continue;
      case 0x83dac7:
        R.push(0x0); // 83dac7: push 0
        R.push(0x0); // 83dac9: push 0
        R.push(0x1); // 83dacb: push 1
        R.push(0x1); // 83dacd: push 1
        R.push((R.ebp >>> 0)); // 83dacf: push ebp
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 83dad0: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 83dad5: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83dad8: test eax, eax
        if (!R.zf) { pc = 0x83dc47; continue; } // 83dada: jne 0x83dc47
        pc = 0x83dae0; continue;
      case 0x83dae0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x8c4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83dae0: mov al, byte ptr [esp + 0x8c4]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 83dae7: test al, al
        if (!R.zf) { pc = 0x83dc47; continue; } // 83dae9: jne 0x83dc47
        pc = 0x83daef; continue;
      case 0x83daef:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 83daef: mov ecx, dword ptr [0xde1f54]
        R.push(0x0); // 83daf5: push 0
        R.push(0x0); // 83daf7: push 0
        R.push((R.esi >>> 0)); // 83daf9: push esi
        R.call(0x8c5cf0, { n: 3, thisEcx: true, calleeClean: true }); // 83dafa: call 0x8c5cf0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83daff: test eax, eax
        if (!R.zf) { pc = 0x83dc47; continue; } // 83db01: jne 0x83dc47
        pc = 0x83db07; continue;
      case 0x83db07:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 83db07: mov ecx, dword ptr [0xde1f54]
        R.push((R.eax >>> 0)); // 83db0d: push eax
        R.push((R.esi >>> 0)); // 83db0e: push esi
        R.call(0x8c5e40, { n: 2, thisEcx: true, calleeClean: true }); // 83db0f: call 0x8c5e40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83db14: test eax, eax
        if (!R.zf) { pc = 0x83dc47; continue; } // 83db16: jne 0x83dc47
        pc = 0x83db1c; continue;
      case 0x83db1c:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 83db1c: mov ecx, dword ptr [0xde1f54]
        R.push((R.esi >>> 0)); // 83db22: push esi
        R.call(0x8c1870, { n: 1, thisEcx: true, calleeClean: true }); // 83db23: call 0x8c1870
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83db28: test eax, eax
        if (!R.zf) { pc = 0x83dc47; continue; } // 83db2a: jne 0x83dc47
        pc = 0x83db30; continue;
      case 0x83db30:
        R.push((R.eax >>> 0)); // 83db30: push eax
        R.push((R.eax >>> 0)); // 83db31: push eax
        R.push((R.ebp >>> 0)); // 83db32: push ebp
        R.call(0x53c590, { n: 3, thisEcx: false, calleeClean: false }); // 83db33: call 0x53c590
        R.ecx = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 83db38: movsx ecx, word ptr [ebp + 0x80]
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83db3f: movsx edi, al
        R.eax = (0x10624dd3) | 0; // 83db42: mov eax, 0x10624dd3
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 83db47: add esp, 0xc
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 83db4a: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 83db4c: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 83db4f: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 83db51: shr eax, 0x1f
        R.ecx = (((R.edx + R.eax + 0x19) | 0)) | 0; // 83db54: lea ecx, [edx + eax + 0x19]
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 83db58: cmp edi, ecx
        if (R.cLE) { pc = 0x83dc47; continue; } // 83db5a: jle 0x83dc47
        pc = 0x83db60; continue;
      case 0x83db60:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 83db60: mov ecx, dword ptr [0xde1f54]
        R.push(0xffffffff); // 83db66: push -1
        R.push(0x0); // 83db68: push 0
        R.push((R.esi >>> 0)); // 83db6a: push esi
        R.call(0x8c16b0, { n: 3, thisEcx: true, calleeClean: true }); // 83db6b: call 0x8c16b0
        pc = 0x83dc47; continue; // 83db70: jmp 0x83dc47
      case 0x83db75:
        R.push(0x0); // 83db75: push 0
        R.push(0x0); // 83db77: push 0
        R.push((R.ebp >>> 0)); // 83db79: push ebp
        R.call(0x53c590, { n: 3, thisEcx: false, calleeClean: false }); // 83db7a: call 0x53c590
        R.ecx = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 83db7f: movsx ecx, word ptr [ebp + 0x80]
        R.ebx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83db86: movsx ebx, al
        R.eax = (0x10624dd3) | 0; // 83db89: mov eax, 0x10624dd3
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 83db8e: add esp, 0xc
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 83db91: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 83db93: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 83db96: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 83db98: shr eax, 0x1f
        R.ecx = (((R.edx + R.eax + 0x14) | 0)) | 0; // 83db9b: lea ecx, [edx + eax + 0x14]
        R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32); // 83db9f: cmp ebx, ecx
        if (R.cLE) { pc = 0x83dc47; continue; } // 83dba1: jle 0x83dc47
        pc = 0x83dba7; continue;
      case 0x83dba7:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x8c4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83dba7: mov bl, byte ptr [esp + 0x8c4]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 83dbae: test bl, bl
        if (R.zf) { pc = 0x83dbcc; continue; } // 83dbb0: je 0x83dbcc
        pc = 0x83dbb2; continue;
      case 0x83dbb2:
        R.push((R.edi >>> 0)); // 83dbb2: push edi
        R.m.w8(((R.edi + 0x3d) | 0) >>> 0, 0x9c); // 83dbb3: mov byte ptr [edi + 0x3d], 0x9c
        R.m.w8(((R.edi + 0x3e) | 0) >>> 0, 0x0); // 83dbb7: mov byte ptr [edi + 0x3e], 0
        R.m.w8(((R.edi + 0x3f) | 0) >>> 0, 0x0); // 83dbbb: mov byte ptr [edi + 0x3f], 0
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 83dbbf: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 83dbc5: push ebp
        R.push((R.esi >>> 0)); // 83dbc6: push esi
        R.call(0x4cb250, { n: 3, thisEcx: true, calleeClean: true }); // 83dbc7: call 0x4cb250
        pc = 0x83dbcc; continue;
      case 0x83dbcc:
        R.push(0x0); // 83dbcc: push 0
        R.push(0x0); // 83dbce: push 0
        R.push(0x1); // 83dbd0: push 1
        R.push(0x1); // 83dbd2: push 1
        R.push((R.ebp >>> 0)); // 83dbd4: push ebp
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 83dbd5: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 83dbda: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83dbdd: test eax, eax
        if (!R.zf) { pc = 0x83dc47; continue; } // 83dbdf: jne 0x83dc47
        pc = 0x83dbe1; continue;
      case 0x83dbe1:
        R.edx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 83dbe1: mov edx, dword ptr [esp + 0x48]
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 83dbe5: mov eax, dword ptr [ebp + 0xcf]
        R.push((R.edx >>> 0)); // 83dbeb: push edx
        R.push(0x2); // 83dbec: push 2
        R.push((R.ebp >>> 0)); // 83dbee: push ebp
        R.push((R.esi >>> 0)); // 83dbef: push esi
        R.push((R.eax >>> 0)); // 83dbf0: push eax
        R.call(0x6e86d0, { n: 5, thisEcx: true, calleeClean: false }); // 83dbf1: call 0x6e86d0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 83dbf6: add esp, 0x14
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x24) | 0) >>> 0), 16); // 83dbf9: cmp ax, word ptr [esp + 0x24]
        if (!R.cL) { pc = 0x83dc47; continue; } // 83dbfe: jge 0x83dc47
        pc = 0x83dc00; continue;
      case 0x83dc00:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 83dc00: mov ecx, dword ptr [esi + 0x61]
        R.eax = (0x66666667) | 0; // 83dc03: mov eax, 0x66666667
        R.edx = (((R.m.u8(((R.ecx + 0xf) | 0) >>> 0)) << 24 >> 24)) | 0; // 83dc08: movsx edx, byte ptr [ecx + 0xf]
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 83dc0c: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 83dc0e: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 83dc10: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 83dc12: shr eax, 0x1f
        R.edx = (((R.edx + R.eax + 0x15) | 0)) | 0; // 83dc15: lea edx, [edx + eax + 0x15]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 83dc19: mov eax, dword ptr [esp + 0x18]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 83dc1d: cmp eax, edx
        if (!R.cLE) { pc = 0x83dc35; continue; } // 83dc1f: jg 0x83dc35
        pc = 0x83dc21; continue;
      case 0x83dc21:
        R.eax = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 83dc21: movsx eax, word ptr [ebp + 0x80]
        R.ecx = (((R.m.u16(((R.ecx + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 83dc28: movsx ecx, word ptr [ecx + 0xb]
        R.edx = R.eax < 0 ? -1 : 0; // 83dc2c: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 83dc2d: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 83dc2f: sar eax, 1
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 83dc31: cmp ecx, eax
        if (R.cLE) { pc = 0x83dc47; continue; } // 83dc33: jle 0x83dc47
        pc = 0x83dc35; continue;
      case 0x83dc35:
        R.ecx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 83dc35: mov ecx, dword ptr [esp + 0x5c]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 83dc39: xor edx, edx
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 83dc3b: test bl, bl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 83dc3d: sete dl
        R.push((R.edx >>> 0)); // 83dc40: push edx
        R.push((R.esi >>> 0)); // 83dc41: push esi
        R.call(0x842320, { n: 2, thisEcx: true, calleeClean: true }); // 83dc42: call 0x842320
        pc = 0x83dc47; continue;
      case 0x83dc47:
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 83dc47: mov eax, dword ptr [esp + 0x3c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83dc4b: test eax, eax
        if (R.zf) { pc = 0x83dc5e; continue; } // 83dc4d: je 0x83dc5e
        pc = 0x83dc4f; continue;
      case 0x83dc4f:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 83dc4f: mov eax, dword ptr [esi + 0x61]
        R.sub(R.m.u16(((R.eax + 0xd) | 0) >>> 0), 0x1388, 16); // 83dc52: cmp word ptr [eax + 0xd], 0x1388
        if (!R.cL) { pc = 0x83de6b; continue; } // 83dc58: jge 0x83de6b
        pc = 0x83dc5e; continue;
      case 0x83dc5e:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 83dc5e: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 83dc64: push ebp
        R.push((R.esi >>> 0)); // 83dc65: push esi
        R.call(0x4cc0f0, { n: 2, thisEcx: true, calleeClean: true }); // 83dc66: call 0x4cc0f0
        pc = 0x83de6b; continue; // 83dc6b: jmp 0x83de6b
      case 0x83dc70:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 83dc70: mov eax, dword ptr [esp + 0x30]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83dc74: test eax, eax
        if (!R.zf) { pc = 0x83de6b; continue; } // 83dc76: jne 0x83de6b
        pc = 0x83dc7c; continue;
      case 0x83dc7c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x8c4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83dc7c: mov al, byte ptr [esp + 0x8c4]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 83dc83: test al, al
        if (R.zf) { pc = 0x83dca1; continue; } // 83dc85: je 0x83dca1
        pc = 0x83dc87; continue;
      case 0x83dc87:
        R.push((R.edi >>> 0)); // 83dc87: push edi
        R.m.w8(((R.edi + 0x3d) | 0) >>> 0, 0xce); // 83dc88: mov byte ptr [edi + 0x3d], 0xce
        R.m.w8(((R.edi + 0x3e) | 0) >>> 0, 0x0); // 83dc8c: mov byte ptr [edi + 0x3e], 0
        R.m.w8(((R.edi + 0x3f) | 0) >>> 0, 0x0); // 83dc90: mov byte ptr [edi + 0x3f], 0
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 83dc94: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 83dc9a: push ebp
        R.push((R.esi >>> 0)); // 83dc9b: push esi
        R.call(0x4cb250, { n: 3, thisEcx: true, calleeClean: true }); // 83dc9c: call 0x4cb250
        pc = 0x83dca1; continue;
      case 0x83dca1:
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 83dca1: mov eax, dword ptr [esp + 0x3c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83dca5: test eax, eax
        if (R.zf) { pc = 0x83dcb4; continue; } // 83dca7: je 0x83dcb4
        pc = 0x83dca9; continue;
      case 0x83dca9:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 83dca9: mov ecx, dword ptr [esi + 0x61]
        R.sub(R.m.u16(((R.ecx + 0xd) | 0) >>> 0), 0x1388, 16); // 83dcac: cmp word ptr [ecx + 0xd], 0x1388
        if (!R.cL) { pc = 0x83dcc1; continue; } // 83dcb2: jge 0x83dcc1
        pc = 0x83dcb4; continue;
      case 0x83dcb4:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 83dcb4: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 83dcba: push ebp
        R.push((R.esi >>> 0)); // 83dcbb: push esi
        R.call(0x4cc0f0, { n: 2, thisEcx: true, calleeClean: true }); // 83dcbc: call 0x4cc0f0
        pc = 0x83dcc1; continue;
      case 0x83dcc1:
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 83dcc1: mov eax, dword ptr [esp + 0x3c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83dcc5: test eax, eax
        if (!R.zf) { pc = 0x83ddb7; continue; } // 83dcc7: jne 0x83ddb7
        pc = 0x83dccd; continue;
      case 0x83dccd:
        R.push(0x0); // 83dccd: push 0
        R.push(0x0); // 83dccf: push 0
        R.push(0x1); // 83dcd1: push 1
        R.push(0x0); // 83dcd3: push 0
        R.push((R.ebp >>> 0)); // 83dcd5: push ebp
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 83dcd6: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 83dcdb: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83dcde: test eax, eax
        if (!R.zf) { pc = 0x83ddb7; continue; } // 83dce0: jne 0x83ddb7
        pc = 0x83dce6; continue;
      case 0x83dce6:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83dce6: mov bl, byte ptr [edi + 0x3d]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 83dce9: test bl, bl
        if (!R.cL) { pc = 0x83de6b; continue; } // 83dceb: jge 0x83de6b
        pc = 0x83dcf1; continue;
      case 0x83dcf1:
        R.sub(R.m.u8(((R.esi + 0x3d) | 0) >>> 0), 0xb, 8); // 83dcf1: cmp byte ptr [esi + 0x3d], 0xb
        if (!R.zf) { pc = 0x83de6b; continue; } // 83dcf5: jne 0x83de6b
        pc = 0x83dcfb; continue;
      case 0x83dcfb:
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 83dcfb: mov edx, dword ptr [esi + 0x61]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83dcfe: mov al, byte ptr [edx + 0xf]
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 83dd01: cmp al, 0x14
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83dd03: mov al, byte ptr [esp + 0x13]
        if (!R.zf) { pc = 0x83dd5f; continue; } // 83dd07: jne 0x83dd5f
        pc = 0x83dd09; continue;
      case 0x83dd09:
        R.sub(((R.eax >>> 0) & 0xff), 0x13, 8); // 83dd09: cmp al, 0x13
        if (R.cLE) { pc = 0x83de6b; continue; } // 83dd0b: jle 0x83de6b
        pc = 0x83dd11; continue;
      case 0x83dd11:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 83dd11: mov eax, dword ptr [esp + 0x18]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 83dd15: lea eax, [eax + eax*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 83dd18: lea ecx, [eax + eax*4]
        R.eax = (0x55555556) | 0; // 83dd1b: mov eax, 0x55555556
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 83dd20: shl ecx, 1
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 83dd22: imul ecx
        R.eax = ((R.edx >>> 0)) | 0; // 83dd24: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 83dd26: shr eax, 0x1f
        R.ecx = (((R.edx + R.eax + -0x1b1) | 0)) | 0; // 83dd29: lea ecx, [edx + eax - 0x1b1]
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83dd30: movsx edx, bl
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 83dd33: cmp edx, ecx
        if (!R.cLE) { pc = 0x83de6b; continue; } // 83dd35: jg 0x83de6b
        pc = 0x83dd3b; continue;
      case 0x83dd3b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83dd3b: mov cl, byte ptr [edi + 0x4e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83dd3e: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0x2, 8)) & 0xff) << 0)) | 0; // 83dd42: or cl, 2
        R.sub(((R.eax >>> 0) & 0xff), 0x18, 8); // 83dd45: cmp al, 0x18
        R.m.w8(((R.edi + 0x4e) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 83dd47: mov byte ptr [edi + 0x4e], cl
        if (!R.cL) { pc = 0x83de6b; continue; } // 83dd4a: jge 0x83de6b
        pc = 0x83dd50; continue;
      case 0x83dd50:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83dd50: mov al, byte ptr [edi + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 83dd53: and al, 0xf
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x60, 8)) & 0xff) << 0)) | 0; // 83dd55: or al, 0x60
        R.m.w8(((R.edi + 0x4f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 83dd57: mov byte ptr [edi + 0x4f], al
        pc = 0x83de6b; continue; // 83dd5a: jmp 0x83de6b
      case 0x83dd5f:
        R.sub(((R.eax >>> 0) & 0xff), 0x11, 8); // 83dd5f: cmp al, 0x11
        if (R.cLE) { pc = 0x83de6b; continue; } // 83dd61: jle 0x83de6b
        pc = 0x83dd67; continue;
      case 0x83dd67:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 83dd67: mov eax, dword ptr [esp + 0x18]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 83dd6b: lea eax, [eax + eax*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 83dd6e: lea ecx, [eax + eax*4]
        R.eax = (0x55555556) | 0; // 83dd71: mov eax, 0x55555556
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 83dd76: shl ecx, 1
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 83dd78: imul ecx
        R.ecx = ((R.edx >>> 0)) | 0; // 83dd7a: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 83dd7c: shr ecx, 0x1f
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83dd7f: movsx eax, bl
        R.edx = (((R.edx + R.ecx + -0x190) | 0)) | 0; // 83dd82: lea edx, [edx + ecx - 0x190]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 83dd89: cmp eax, edx
        if (!R.cLE) { pc = 0x83de6b; continue; } // 83dd8b: jg 0x83de6b
        pc = 0x83dd91; continue;
      case 0x83dd91:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83dd91: mov cl, byte ptr [edi + 0x4e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83dd94: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0x2, 8)) & 0xff) << 0)) | 0; // 83dd98: or cl, 2
        R.sub(((R.eax >>> 0) & 0xff), 0x18, 8); // 83dd9b: cmp al, 0x18
        R.m.w8(((R.edi + 0x4e) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 83dd9d: mov byte ptr [edi + 0x4e], cl
        if (!R.cL) { pc = 0x83de6b; continue; } // 83dda0: jge 0x83de6b
        pc = 0x83dda6; continue;
      case 0x83dda6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83dda6: mov cl, byte ptr [edi + 0x4f]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 83dda9: and cl, 0xf
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0x60, 8)) & 0xff) << 0)) | 0; // 83ddac: or cl, 0x60
        R.m.w8(((R.edi + 0x4f) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 83ddaf: mov byte ptr [edi + 0x4f], cl
        pc = 0x83de6b; continue; // 83ddb2: jmp 0x83de6b
      case 0x83ddb7:
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 83ddb7: mov edx, dword ptr [esi + 0x61]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83ddba: mov al, byte ptr [edx + 0xf]
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 83ddbd: cmp al, 0x14
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83ddbf: mov al, byte ptr [esp + 0x13]
        if (!R.zf) { pc = 0x83de14; continue; } // 83ddc3: jne 0x83de14
        pc = 0x83ddc5; continue;
      case 0x83ddc5:
        R.sub(((R.eax >>> 0) & 0xff), 0x1b, 8); // 83ddc5: cmp al, 0x1b
        if (!R.cL) { pc = 0x83de6b; continue; } // 83ddc7: jge 0x83de6b
        pc = 0x83ddcd; continue;
      case 0x83ddcd:
        R.eax = (((R.m.u16(((R.esp + 0x48) | 0) >>> 0)) << 16 >> 16)) | 0; // 83ddcd: movsx eax, word ptr [esp + 0x48]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 83ddd2: mov dword ptr [esp + 0x24], eax
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 83ddd6: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.75; // 83ddda: fmul qword ptr [0x969040]
        R.ftol(); // 83dde0: call 0x945640
        R.ecx = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 83dde5: mov ecx, dword ptr [ebp + 0xcf]
        R.push((R.eax >>> 0)); // 83ddeb: push eax
        R.push(0x1); // 83ddec: push 1
        R.push((R.ebp >>> 0)); // 83ddee: push ebp
        R.push((R.esi >>> 0)); // 83ddef: push esi
        R.push((R.ecx >>> 0)); // 83ddf0: push ecx
        R.call(0x6e86d0, { n: 5, thisEcx: true, calleeClean: false }); // 83ddf1: call 0x6e86d0
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 83ddf6: movsx edx, ax
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 83ddf9: movsx eax, bx
        R.eax = (R.add((R.eax >>> 0), 0x14, 32)) | 0; // 83ddfc: add eax, 0x14
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 83ddff: add esp, 0x14
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 83de02: cmp edx, eax
        if (R.cLE) { pc = 0x83de5f; continue; } // 83de04: jle 0x83de5f
        pc = 0x83de06; continue;
      case 0x83de06:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83de06: mov cl, byte ptr [edi + 0x4f]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 83de09: and cl, 0xf
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0x50, 8)) & 0xff) << 0)) | 0; // 83de0c: or cl, 0x50
        R.m.w8(((R.edi + 0x4f) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 83de0f: mov byte ptr [edi + 0x4f], cl
        pc = 0x83de6b; continue; // 83de12: jmp 0x83de6b
      case 0x83de14:
        R.sub(((R.eax >>> 0) & 0xff), 0x17, 8); // 83de14: cmp al, 0x17
        if (!R.cL) { pc = 0x83de6b; continue; } // 83de16: jge 0x83de6b
        pc = 0x83de18; continue;
      case 0x83de18:
        R.eax = (((R.m.u16(((R.esp + 0x48) | 0) >>> 0)) << 16 >> 16)) | 0; // 83de18: movsx eax, word ptr [esp + 0x48]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 83de1d: mov dword ptr [esp + 0x24], eax
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 83de21: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.75; // 83de25: fmul qword ptr [0x969040]
        R.ftol(); // 83de2b: call 0x945640
        R.ecx = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 83de30: mov ecx, dword ptr [ebp + 0xcf]
        R.push((R.eax >>> 0)); // 83de36: push eax
        R.push(0x1); // 83de37: push 1
        R.push((R.ebp >>> 0)); // 83de39: push ebp
        R.push((R.esi >>> 0)); // 83de3a: push esi
        R.push((R.ecx >>> 0)); // 83de3b: push ecx
        R.call(0x6e86d0, { n: 5, thisEcx: true, calleeClean: false }); // 83de3c: call 0x6e86d0
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 83de41: movsx edx, ax
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 83de44: movsx eax, bx
        R.eax = (R.add((R.eax >>> 0), 0x14, 32)) | 0; // 83de47: add eax, 0x14
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 83de4a: add esp, 0x14
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 83de4d: cmp edx, eax
        if (R.cLE) { pc = 0x83de5f; continue; } // 83de4f: jle 0x83de5f
        pc = 0x83de51; continue;
      case 0x83de51:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83de51: mov cl, byte ptr [edi + 0x4f]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 83de54: and cl, 0xf
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0x50, 8)) & 0xff) << 0)) | 0; // 83de57: or cl, 0x50
        R.m.w8(((R.edi + 0x4f) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 83de5a: mov byte ptr [edi + 0x4f], cl
        pc = 0x83de6b; continue; // 83de5d: jmp 0x83de6b
      case 0x83de5f:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83de5f: mov dl, byte ptr [edi + 0x4f]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 83de62: and dl, 0xf
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0x60, 8)) & 0xff) << 0)) | 0; // 83de65: or dl, 0x60
        R.m.w8(((R.edi + 0x4f) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 83de68: mov byte ptr [edi + 0x4f], dl
        pc = 0x83de6b; continue;
      case 0x83de6b:
        R.ecx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 83de6b: mov ecx, dword ptr [esp + 0x50]
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 83de6f: mov eax, dword ptr [esp + 0x1c]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 83de73: add ecx, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 83de76: dec eax
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.ecx >>> 0)); // 83de77: mov dword ptr [esp + 0x50], ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 83de7b: mov dword ptr [esp + 0x1c], eax
        if (!R.zf) { pc = 0x83d8bf; continue; } // 83de7f: jne 0x83d8bf
        pc = 0x83de85; continue;
      case 0x83de85:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83de85: mov cl, byte ptr [esp + 0x40]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 83de89: xor al, al
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 83de8b: test cl, cl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 83de8d: mov byte ptr [esp + 0x13], al
        if (R.cLE) { pc = 0x83e185; continue; } // 83de91: jle 0x83e185
        pc = 0x83de97; continue;
      case 0x83de97:
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 83de97: mov ecx, dword ptr [esp + 0x30]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 83de9b: test ecx, ecx
        if (!R.zf) { pc = 0x83e185; continue; } // 83de9d: jne 0x83e185
        pc = 0x83dea3; continue;
      case 0x83dea3:
        R.ebx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83dea3: movsx ebx, al
        R.esi = (R.m.u32(((R.esp + R.ebx * 4 + 0x4cc) | 0) >>> 0)) | 0; // 83dea6: mov esi, dword ptr [esp + ebx*4 + 0x4cc]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 83dead: test esi, esi
        if (R.zf) { pc = 0x83deba; continue; } // 83deaf: je 0x83deba
        pc = 0x83deb1; continue;
      case 0x83deb1:
        R.sub(R.m.u32(((R.esi + 0x39) | 0) >>> 0), (R.ebp >>> 0), 32); // 83deb1: cmp dword ptr [esi + 0x39], ebp
        if (!R.zf) { pc = 0x83e16f; continue; } // 83deb4: jne 0x83e16f
        pc = 0x83deba; continue;
      case 0x83deba:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 83deba: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 83dec0: push ebp
        R.push((R.esi >>> 0)); // 83dec1: push esi
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 83dec2: call 0x4cf5f0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83dec7: test eax, eax
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 83dec9: mov dword ptr [esp + 0x48], eax
        if (R.zf) { pc = 0x83e168; continue; } // 83decd: je 0x83e168
        pc = 0x83ded3; continue;
      case 0x83ded3:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 83ded3: test esi, esi
        if (R.zf) { pc = 0x83e168; continue; } // 83ded5: je 0x83e168
        pc = 0x83dedb; continue;
      case 0x83dedb:
        R.edi = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 83dedb: mov edi, dword ptr [esp + 0x44]
        R.push(0x0); // 83dedf: push 0
        R.push(0x0); // 83dee1: push 0
        R.push(0x1); // 83dee3: push 1
        R.push(0x1); // 83dee5: push 1
        R.push((R.ebp >>> 0)); // 83dee7: push ebp
        R.edi = (R.logic((R.edi >>> 0) | 0xc0, 32)) | 0; // 83dee8: or edi, 0xc0
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 83deee: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 83def3: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83def6: test eax, eax
        if (R.zf) { pc = 0x83df00; continue; } // 83def8: je 0x83df00
        pc = 0x83defa; continue;
      case 0x83defa:
        R.edi = (R.logic((R.edi >>> 0) | 0x810000, 32)) | 0; // 83defa: or edi, 0x810000
        pc = 0x83df00; continue;
      case 0x83df00:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 83df00: mov eax, dword ptr [esp + 0x2c]
        R.ecx = (R.m.u32(((R.esp + 0x8bc) | 0) >>> 0)) | 0; // 83df04: mov ecx, dword ptr [esp + 0x8bc]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + R.ebx * 2 + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 83df0b: mov dx, word ptr [esp + ebx*2 + 0x80]
        R.ebx = (((R.esp + R.ebx * 2 + 0x80) | 0)) | 0; // 83df13: lea ebx, [esp + ebx*2 + 0x80]
        R.push((R.eax >>> 0)); // 83df1a: push eax
        R.push(0xffffffff); // 83df1b: push -1
        R.push((R.ecx >>> 0)); // 83df1d: push ecx
        R.push((R.edi >>> 0)); // 83df1e: push edi
        R.push((R.edx >>> 0)); // 83df1f: push edx
        R.push((R.esi >>> 0)); // 83df20: push esi
        R.call(0x6e6340, { n: 6, thisEcx: false, calleeClean: false }); // 83df21: call 0x6e6340
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 83df26: add esp, 0x18
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 83df29: xor esi, esi
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 83df2b: mov dword ptr [esp + 0x38], eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 83df2f: mov dword ptr [esp + 0x18], esi
        R.m.w8(((R.esp + 0x37) | 0) >>> 0, 0x0); // 83df33: mov byte ptr [esp + 0x37], 0
        R.ebp = (((R.esp + 0x4cc) | 0)) | 0; // 83df38: lea ebp, [esp + 0x4cc]
        pc = 0x83df3f; continue;
      case 0x83df3f:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 83df3f: mov eax, dword ptr [ebp]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83df42: test eax, eax
        if (R.zf) { pc = 0x83df75; continue; } // 83df44: je 0x83df75
        pc = 0x83df46; continue;
      case 0x83df46:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x37) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83df46: mov cl, byte ptr [esp + 0x37]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83df4a: mov dl, byte ptr [esp + 0x13]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 83df4e: cmp cl, dl
        if (R.zf) { pc = 0x83df75; continue; } // 83df50: je 0x83df75
        pc = 0x83df52; continue;
      case 0x83df52:
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 83df52: mov edx, dword ptr [esp + 0x2c]
        R.ecx = (R.m.u32(((R.esp + 0x8bc) | 0) >>> 0)) | 0; // 83df56: mov ecx, dword ptr [esp + 0x8bc]
        R.push((R.edx >>> 0)); // 83df5d: push edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 83df5e: mov dx, word ptr [ebx]
        R.push(0xffffffff); // 83df61: push -1
        R.push((R.ecx >>> 0)); // 83df63: push ecx
        R.push((R.edi >>> 0)); // 83df64: push edi
        R.push((R.edx >>> 0)); // 83df65: push edx
        R.push((R.eax >>> 0)); // 83df66: push eax
        R.call(0x6e6340, { n: 6, thisEcx: false, calleeClean: false }); // 83df67: call 0x6e6340
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 83df6c: add esp, 0x18
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 83df6f: cmp esi, eax
        if (!R.cLE) { pc = 0x83df75; continue; } // 83df71: jg 0x83df75
        pc = 0x83df73; continue;
      case 0x83df73:
        R.esi = ((R.eax >>> 0)) | 0; // 83df73: mov esi, eax
        pc = 0x83df75; continue;
      case 0x83df75:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x37) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83df75: mov al, byte ptr [esp + 0x37]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83df79: mov cl, byte ptr [esp + 0x40]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 83df7d: inc al
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 83df7f: add ebp, 4
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 83df82: cmp al, cl
        R.m.w8(((R.esp + 0x37) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 83df84: mov byte ptr [esp + 0x37], al
        if (R.cL) { pc = 0x83df3f; continue; } // 83df88: jl 0x83df3f
        pc = 0x83df8a; continue;
      case 0x83df8a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x6c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83df8a: mov al, byte ptr [esp + 0x6c]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 83df8e: mov dword ptr [esp + 0x18], esi
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 83df92: test al, al
        if (R.cLE) { pc = 0x83dfe0; continue; } // 83df94: jle 0x83dfe0
        pc = 0x83df96; continue;
      case 0x83df96:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83df96: movsx eax, al
        R.ebp = (((R.esp + 0x65c) | 0)) | 0; // 83df99: lea ebp, [esp + 0x65c]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 83dfa0: mov dword ptr [esp + 0x1c], eax
        pc = 0x83dfa4; continue;
      case 0x83dfa4:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 83dfa4: mov eax, dword ptr [ebp]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83dfa7: test eax, eax
        if (R.zf) { pc = 0x83dfce; continue; } // 83dfa9: je 0x83dfce
        pc = 0x83dfab; continue;
      case 0x83dfab:
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 83dfab: mov ecx, dword ptr [esp + 0x2c]
        R.edx = (R.m.u32(((R.esp + 0x8bc) | 0) >>> 0)) | 0; // 83dfaf: mov edx, dword ptr [esp + 0x8bc]
        R.push((R.ecx >>> 0)); // 83dfb6: push ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 83dfb7: mov cx, word ptr [ebx]
        R.push(0xffffffff); // 83dfba: push -1
        R.push((R.edx >>> 0)); // 83dfbc: push edx
        R.push((R.edi >>> 0)); // 83dfbd: push edi
        R.push((R.ecx >>> 0)); // 83dfbe: push ecx
        R.push((R.eax >>> 0)); // 83dfbf: push eax
        R.call(0x6e6340, { n: 6, thisEcx: false, calleeClean: false }); // 83dfc0: call 0x6e6340
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 83dfc5: add esp, 0x18
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 83dfc8: cmp esi, eax
        if (!R.cLE) { pc = 0x83dfce; continue; } // 83dfca: jg 0x83dfce
        pc = 0x83dfcc; continue;
      case 0x83dfcc:
        R.esi = ((R.eax >>> 0)) | 0; // 83dfcc: mov esi, eax
        pc = 0x83dfce; continue;
      case 0x83dfce:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 83dfce: mov eax, dword ptr [esp + 0x1c]
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 83dfd2: add ebp, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 83dfd5: dec eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 83dfd6: mov dword ptr [esp + 0x1c], eax
        if (!R.zf) { pc = 0x83dfa4; continue; } // 83dfda: jne 0x83dfa4
        pc = 0x83dfdc; continue;
      case 0x83dfdc:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 83dfdc: mov dword ptr [esp + 0x18], esi
        pc = 0x83dfe0; continue;
      case 0x83dfe0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x58) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83dfe0: mov al, byte ptr [esp + 0x58]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 83dfe4: test al, al
        if (R.cLE) { pc = 0x83e032; continue; } // 83dfe6: jle 0x83e032
        pc = 0x83dfe8; continue;
      case 0x83dfe8:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83dfe8: movsx edx, al
        R.ebp = (((R.esp + 0x594) | 0)) | 0; // 83dfeb: lea ebp, [esp + 0x594]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 83dff2: mov dword ptr [esp + 0x1c], edx
        pc = 0x83dff6; continue;
      case 0x83dff6:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 83dff6: mov eax, dword ptr [ebp]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83dff9: test eax, eax
        if (R.zf) { pc = 0x83e020; continue; } // 83dffb: je 0x83e020
        pc = 0x83dffd; continue;
      case 0x83dffd:
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 83dffd: mov ecx, dword ptr [esp + 0x2c]
        R.edx = (R.m.u32(((R.esp + 0x8bc) | 0) >>> 0)) | 0; // 83e001: mov edx, dword ptr [esp + 0x8bc]
        R.push((R.ecx >>> 0)); // 83e008: push ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 83e009: mov cx, word ptr [ebx]
        R.push(0xffffffff); // 83e00c: push -1
        R.push((R.edx >>> 0)); // 83e00e: push edx
        R.push((R.edi >>> 0)); // 83e00f: push edi
        R.push((R.ecx >>> 0)); // 83e010: push ecx
        R.push((R.eax >>> 0)); // 83e011: push eax
        R.call(0x6e6340, { n: 6, thisEcx: false, calleeClean: false }); // 83e012: call 0x6e6340
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 83e017: add esp, 0x18
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 83e01a: cmp esi, eax
        if (!R.cLE) { pc = 0x83e020; continue; } // 83e01c: jg 0x83e020
        pc = 0x83e01e; continue;
      case 0x83e01e:
        R.esi = ((R.eax >>> 0)) | 0; // 83e01e: mov esi, eax
        pc = 0x83e020; continue;
      case 0x83e020:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 83e020: mov eax, dword ptr [esp + 0x1c]
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 83e024: add ebp, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 83e027: dec eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 83e028: mov dword ptr [esp + 0x1c], eax
        if (!R.zf) { pc = 0x83dff6; continue; } // 83e02c: jne 0x83dff6
        pc = 0x83e02e; continue;
      case 0x83e02e:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 83e02e: mov dword ptr [esp + 0x18], esi
        pc = 0x83e032; continue;
      case 0x83e032:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83e032: mov al, byte ptr [esp + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 83e036: test al, al
        if (R.cLE) { pc = 0x83e084; continue; } // 83e038: jle 0x83e084
        pc = 0x83e03a; continue;
      case 0x83e03a:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83e03a: movsx edx, al
        R.ebp = (((R.esp + 0x2d8) | 0)) | 0; // 83e03d: lea ebp, [esp + 0x2d8]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 83e044: mov dword ptr [esp + 0x1c], edx
        pc = 0x83e048; continue;
      case 0x83e048:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 83e048: mov eax, dword ptr [ebp]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83e04b: test eax, eax
        if (R.zf) { pc = 0x83e072; continue; } // 83e04d: je 0x83e072
        pc = 0x83e04f; continue;
      case 0x83e04f:
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 83e04f: mov ecx, dword ptr [esp + 0x2c]
        R.edx = (R.m.u32(((R.esp + 0x8bc) | 0) >>> 0)) | 0; // 83e053: mov edx, dword ptr [esp + 0x8bc]
        R.push((R.ecx >>> 0)); // 83e05a: push ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 83e05b: mov cx, word ptr [ebx]
        R.push(0xffffffff); // 83e05e: push -1
        R.push((R.edx >>> 0)); // 83e060: push edx
        R.push((R.edi >>> 0)); // 83e061: push edi
        R.push((R.ecx >>> 0)); // 83e062: push ecx
        R.push((R.eax >>> 0)); // 83e063: push eax
        R.call(0x6e6340, { n: 6, thisEcx: false, calleeClean: false }); // 83e064: call 0x6e6340
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 83e069: add esp, 0x18
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 83e06c: cmp esi, eax
        if (!R.cLE) { pc = 0x83e072; continue; } // 83e06e: jg 0x83e072
        pc = 0x83e070; continue;
      case 0x83e070:
        R.esi = ((R.eax >>> 0)) | 0; // 83e070: mov esi, eax
        pc = 0x83e072; continue;
      case 0x83e072:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 83e072: mov eax, dword ptr [esp + 0x1c]
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 83e076: add ebp, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 83e079: dec eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 83e07a: mov dword ptr [esp + 0x1c], eax
        if (!R.zf) { pc = 0x83e048; continue; } // 83e07e: jne 0x83e048
        pc = 0x83e080; continue;
      case 0x83e080:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 83e080: mov dword ptr [esp + 0x18], esi
        pc = 0x83e084; continue;
      case 0x83e084:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 83e084: mov eax, dword ptr [esp + 0x38]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 83e088: cmp esi, eax
        if (R.cLE) { pc = 0x83e090; continue; } // 83e08a: jle 0x83e090
        pc = 0x83e08c; continue;
      case 0x83e08c:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 83e08c: mov dword ptr [esp + 0x18], eax
        pc = 0x83e090; continue;
      case 0x83e090:
        R.sub((R.eax >>> 0), 0x1, 32); // 83e090: cmp eax, 1
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x1); // 83e093: mov dword ptr [esp + 0x1c], 1
        if (R.cL) { pc = 0x83e0a1; continue; } // 83e09b: jl 0x83e0a1
        pc = 0x83e09d; continue;
      case 0x83e09d:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 83e09d: mov dword ptr [esp + 0x1c], eax
        pc = 0x83e0a1; continue;
      case 0x83e0a1:
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 83e0a1: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x1c) | 0) >>> 0); // 83e0a5: fidiv dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 100.0; // 83e0a9: fmul qword ptr [0x9688a8]
        R.st[0] = 100.0 - R.st[0]; // 83e0af: fsubr dword ptr [0x968960]
        R.st[0] = R.st[0] * 0.5; // 83e0b5: fmul dword ptr [0x968f18]
        R.ftol(); // 83e0bb: call 0x945640
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 83e0c0: mov cl, al
        R.eax = (0x66666667) | 0; // 83e0c2: mov eax, 0x66666667
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83e0c7: movsx edx, cl
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 83e0ca: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 83e0cc: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 83e0ce: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 83e0d0: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 83e0d3: add edx, eax
        R.eax = ((R.eax & 0xffffff00) | (((0x14) & 0xff) << 0)) | 0; // 83e0d5: mov al, 0x14
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 83e0d7: sub al, dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 83e0d9: add cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x8c4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83e0db: mov al, byte ptr [esp + 0x8c4]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 83e0e2: test al, al
        if (R.zf) { pc = 0x83e130; continue; } // 83e0e4: je 0x83e130
        pc = 0x83e0e6; continue;
      case 0x83e0e6:
        R.edi = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 83e0e6: mov edi, dword ptr [esp + 0x48]
        R.esi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83e0ea: movsx esi, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83e0ed: mov al, byte ptr [edi + 0x3d]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83e0f0: movsx edx, al
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 83e0f3: add edx, esi
        R.sub((R.edx >>> 0), 0x64, 32); // 83e0f5: cmp edx, 0x64
        if (R.cLE) { pc = 0x83e100; continue; } // 83e0f8: jle 0x83e100
        pc = 0x83e0fa; continue;
      case 0x83e0fa:
        R.m.w8(((R.edi + 0x3d) | 0) >>> 0, 0x64); // 83e0fa: mov byte ptr [edi + 0x3d], 0x64
        pc = 0x83e110; continue; // 83e0fe: jmp 0x83e110
      case 0x83e100:
        R.sub((R.edx >>> 0), 0xffffff9c, 32); // 83e100: cmp edx, -0x64
        if (!R.cL) { pc = 0x83e10b; continue; } // 83e103: jge 0x83e10b
        pc = 0x83e105; continue;
      case 0x83e105:
        R.m.w8(((R.edi + 0x3d) | 0) >>> 0, 0x9c); // 83e105: mov byte ptr [edi + 0x3d], 0x9c
        pc = 0x83e110; continue; // 83e109: jmp 0x83e110
      case 0x83e10b:
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 83e10b: add al, cl
        R.m.w8(((R.edi + 0x3d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 83e10d: mov byte ptr [edi + 0x3d], al
        pc = 0x83e110; continue;
      case 0x83e110:
        R.eax = (0x66666667) | 0; // 83e110: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 83e115: imul esi
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 83e117: sar edx, 2
        R.esi = ((R.edx >>> 0)) | 0; // 83e11a: mov esi, edx
        R.eax = ((R.edx >>> 0)) | 0; // 83e11c: mov eax, edx
        R.esi = (R.shr((R.esi >>> 0), 0x1f, 32)) | 0; // 83e11e: shr esi, 0x1f
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 83e121: add eax, esi
        R.sub(((R.eax >>> 0) & 0xff), 0x64, 8); // 83e123: cmp al, 0x64
        if (R.cLE) { pc = 0x83e129; continue; } // 83e125: jle 0x83e129
        pc = 0x83e127; continue;
      case 0x83e127:
        R.eax = ((R.eax & 0xffffff00) | (((0x64) & 0xff) << 0)) | 0; // 83e127: mov al, 0x64
        pc = 0x83e129; continue;
      case 0x83e129:
        R.m.w8(((R.edi + 0x3f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 83e129: mov byte ptr [edi + 0x3f], al
        R.m.w8(((R.edi + 0x3e) | 0) >>> 0, 0x0); // 83e12c: mov byte ptr [edi + 0x3e], 0
        pc = 0x83e130; continue;
      case 0x83e130:
        R.sub(((R.ecx >>> 0) & 0xff), 0x14, 8); // 83e130: cmp cl, 0x14
        if (R.cLE) { pc = 0x83e168; continue; } // 83e133: jle 0x83e168
        pc = 0x83e135; continue;
      case 0x83e135:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1e, 8); // 83e135: cmp cl, 0x1e
        if (R.cL) { pc = 0x83e158; continue; } // 83e138: jl 0x83e158
        pc = 0x83e13a; continue;
      case 0x83e13a:
        R.eax = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 83e13a: mov eax, dword ptr [esp + 0x64]
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 83e13e: mov ecx, dword ptr [esp + 0x38]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 83e142: cmp ecx, eax
        if (R.cLE) { pc = 0x83e158; continue; } // 83e144: jle 0x83e158
        pc = 0x83e146; continue;
      case 0x83e146:
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 83e146: mov eax, dword ptr [esp + 0x48]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83e14a: mov cl, byte ptr [eax + 0x4f]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 83e14d: and cl, 0xf
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0x10, 8)) & 0xff) << 0)) | 0; // 83e150: or cl, 0x10
        R.m.w8(((R.eax + 0x4f) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 83e153: mov byte ptr [eax + 0x4f], cl
        pc = 0x83e168; continue; // 83e156: jmp 0x83e168
      case 0x83e158:
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 83e158: mov eax, dword ptr [esp + 0x48]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83e15c: mov dl, byte ptr [eax + 0x4f]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 83e15f: and dl, 0xf
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0x20, 8)) & 0xff) << 0)) | 0; // 83e162: or dl, 0x20
        R.m.w8(((R.eax + 0x4f) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 83e165: mov byte ptr [eax + 0x4f], dl
        pc = 0x83e168; continue;
      case 0x83e168:
        R.ebp = (R.m.u32(((R.esp + 0x8bc) | 0) >>> 0)) | 0; // 83e168: mov ebp, dword ptr [esp + 0x8bc]
        pc = 0x83e16f; continue;
      case 0x83e16f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83e16f: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83e173: mov cl, byte ptr [esp + 0x40]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 83e177: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 83e179: cmp al, cl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 83e17b: mov byte ptr [esp + 0x13], al
        if (R.cL) { pc = 0x83de97; continue; } // 83e17f: jl 0x83de97
        pc = 0x83e185; continue;
      case 0x83e185:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83e185: mov al, byte ptr [esp + 0x40]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 83e189: xor bl, bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 83e18b: test al, al
        if (R.cLE) { pc = 0x83e2e0; continue; } // 83e18d: jle 0x83e2e0
        pc = 0x83e193; continue;
      case 0x83e193:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83e193: movsx edx, al
        R.ecx = (((R.esp + 0x4cc) | 0)) | 0; // 83e196: lea ecx, [esp + 0x4cc]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 83e19d: mov dword ptr [esp + 0x1c], edx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 83e1a1: mov dword ptr [esp + 0x18], ecx
        pc = 0x83e1a5; continue;
      case 0x83e1a5:
        R.eax = (R.m.u32(((R.esp + 0x8b8) | 0) >>> 0)) | 0; // 83e1a5: mov eax, dword ptr [esp + 0x8b8]
        R.edx = (R.logic((R.edx >>> 0) | 0xffffffff, 32)) | 0; // 83e1ac: or edx, 0xffffffff
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83e1af: mov ecx, dword ptr [eax]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83e1b1: movsx eax, bl
        R.esi = (((R.eax + R.eax * 8) | 0)) | 0; // 83e1b4: lea esi, [eax + eax*8]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 83e1b7: add eax, ecx
        R.sub(R.m.u32(((R.eax + R.esi * 4 + 0xf) | 0) >>> 0), (R.edx >>> 0), 32); // 83e1b9: cmp dword ptr [eax + esi*4 + 0xf], edx
        if (R.cLE) { pc = 0x83e1cf; continue; } // 83e1bd: jle 0x83e1cf
        pc = 0x83e1bf; continue;
      case 0x83e1bf:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 83e1bf: inc bl
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83e1c1: movsx eax, bl
        R.esi = (((R.eax + R.eax * 8) | 0)) | 0; // 83e1c4: lea esi, [eax + eax*8]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 83e1c7: add eax, ecx
        R.sub(R.m.u32(((R.eax + R.esi * 4 + 0xf) | 0) >>> 0), (R.edx >>> 0), 32); // 83e1c9: cmp dword ptr [eax + esi*4 + 0xf], edx
        if (!R.cLE) { pc = 0x83e1bf; continue; } // 83e1cd: jg 0x83e1bf
        pc = 0x83e1cf; continue;
      case 0x83e1cf:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 83e1cf: mov edx, dword ptr [esp + 0x18]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83e1d3: movsx eax, bl
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 83e1d6: mov edx, dword ptr [edx]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 83e1d8: test edx, edx
        if (!R.zf) { pc = 0x83e1fb; continue; } // 83e1da: jne 0x83e1fb
        pc = 0x83e1dc; continue;
      case 0x83e1dc:
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 83e1dc: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 83e1df: lea eax, [eax + edx*4]
        R.edx = (R.logic((R.edx >>> 0) | 0xffffffff, 32)) | 0; // 83e1e2: or edx, 0xffffffff
        R.m.w32(((R.eax + R.ecx + 0x13) | 0) >>> 0, (R.edx >>> 0)); // 83e1e5: mov dword ptr [eax + ecx + 0x13], edx
        R.ecx = (R.m.u32(((R.esp + 0x8b8) | 0) >>> 0)) | 0; // 83e1e9: mov ecx, dword ptr [esp + 0x8b8]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 83e1f0: mov ecx, dword ptr [ecx]
        R.m.w32(((R.eax + R.ecx + 0xf) | 0) >>> 0, (R.edx >>> 0)); // 83e1f2: mov dword ptr [eax + ecx + 0xf], edx
        pc = 0x83e2c4; continue; // 83e1f6: jmp 0x83e2c4
      case 0x83e1fb:
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 83e1fb: mov edx, dword ptr [edx]
        R.esi = (((R.eax + R.eax * 8) | 0)) | 0; // 83e1fd: lea esi, [eax + eax*8]
        R.push((R.ebp >>> 0)); // 83e200: push ebp
        R.edi = (((R.eax + R.esi * 4) | 0)) | 0; // 83e201: lea edi, [eax + esi*4]
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 83e204: mov eax, dword ptr [esp + 0x1c]
        R.m.w32(((R.edi + R.ecx + 0x13) | 0) >>> 0, (R.edx >>> 0)); // 83e208: mov dword ptr [edi + ecx + 0x13], edx
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83e20c: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 83e20e: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 83e20f: mov ecx, dword ptr [0xae1050]
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 83e215: call 0x4cf5f0
        R.esi = ((R.eax >>> 0)) | 0; // 83e21a: mov esi, eax
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 83e21c: mov eax, dword ptr [esp + 0x30]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83e220: test eax, eax
        if (!R.zf) { pc = 0x83e252; continue; } // 83e222: jne 0x83e252
        pc = 0x83e224; continue;
      case 0x83e224:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 83e224: test esi, esi
        if (R.zf) { pc = 0x83e252; continue; } // 83e226: je 0x83e252
        pc = 0x83e228; continue;
      case 0x83e228:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83e228: mov cl, byte ptr [esi + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 83e22b: mov al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf0, 8)) & 0xff) << 0)) | 0; // 83e22d: and al, 0xf0
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 83e22f: cmp al, 0x10
        if (R.zf) { pc = 0x83e252; continue; } // 83e231: je 0x83e252
        pc = 0x83e233; continue;
      case 0x83e233:
        R.sub(((R.eax >>> 0) & 0xff), 0x20, 8); // 83e233: cmp al, 0x20
        if (R.zf) { pc = 0x83e252; continue; } // 83e235: je 0x83e252
        pc = 0x83e237; continue;
      case 0x83e237:
        R.edx = (R.m.u32(((R.esp + 0x8b8) | 0) >>> 0)) | 0; // 83e237: mov edx, dword ptr [esp + 0x8b8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 83e23e: and cl, 0xf
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 83e241: mov eax, dword ptr [edx]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + R.eax + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83e243: mov dl, byte ptr [edi + eax + 0x24]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 83e247: and dl, 0xfe
        R.edx = ((R.edx & 0xffffff00) | (((R.shl(((R.edx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 83e24a: shl dl, 3
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 83e24d: or dl, cl
        R.m.w8(((R.esi + 0x4f) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 83e24f: mov byte ptr [esi + 0x4f], dl
        pc = 0x83e252; continue;
      case 0x83e252:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x8c4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83e252: mov al, byte ptr [esp + 0x8c4]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 83e259: test al, al
        if (R.zf) { pc = 0x83e2c4; continue; } // 83e25b: je 0x83e2c4
        pc = 0x83e25d; continue;
      case 0x83e25d:
        R.esi = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 83e25d: mov esi, dword ptr [ebp + 0xcf]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 83e263: test esi, esi
        if (R.zf) { pc = 0x83e2c4; continue; } // 83e265: je 0x83e2c4
        pc = 0x83e267; continue;
      case 0x83e267:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 83e267: mov eax, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83e26b: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x3e) | 0) >>> 0)) | 0; // 83e26d: mov edx, dword ptr [eax + 0x3e]
        R.ecx = (((R.eax + 0x3e) | 0)) | 0; // 83e270: lea ecx, [eax + 0x3e]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 83e273: mov dword ptr [esp + 0x24], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x26) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 83e277: mov dx, word ptr [esp + 0x26]
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 83e27c: mov eax, dword ptr [ecx + 4]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 83e27f: mov dword ptr [esp + 0x28], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 83e283: mov ax, word ptr [esi + 0x40]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 83e287: cmp dx, ax
        if (!R.cBE) { pc = 0x83e2a0; continue; } // 83e28a: ja 0x83e2a0
        pc = 0x83e28c; continue;
      case 0x83e28c:
        if (R.cf) { pc = 0x83e2c4; continue; } // 83e28c: jb 0x83e2c4
        pc = 0x83e28e; continue;
      case 0x83e28e:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x24) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 83e28e: mov dx, word ptr [esp + 0x24]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 83e293: xor eax, eax
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 16); // 83e295: cmp dx, word ptr [esi + 0x3e]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 83e299: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83e29c: test eax, eax
        if (R.zf) { pc = 0x83e2c4; continue; } // 83e29e: je 0x83e2c4
        pc = 0x83e2a0; continue;
      case 0x83e2a0:
        R.eax = (((R.esp + 0x50) | 0)) | 0; // 83e2a0: lea eax, [esp + 0x50]
        R.push(0x78); // 83e2a4: push 0x78
        R.push((R.eax >>> 0)); // 83e2a6: push eax
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 83e2a7: call 0x54c5b0
        R.edx = (R.m.u32(((R.esp + 0x8b8) | 0) >>> 0)) | 0; // 83e2ac: mov edx, dword ptr [esp + 0x8b8]
        R.push((R.eax >>> 0)); // 83e2b3: push eax
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 83e2b4: lea ecx, [esp + 0x4c]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 83e2b8: mov eax, dword ptr [edx]
        R.push((R.ecx >>> 0)); // 83e2ba: push ecx
        R.ecx = (((R.edi + R.eax + 0x1b) | 0)) | 0; // 83e2bb: lea ecx, [edi + eax + 0x1b]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 83e2bf: call 0x417c10
        pc = 0x83e2c4; continue;
      case 0x83e2c4:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 83e2c4: mov ecx, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 83e2c8: mov eax, dword ptr [esp + 0x1c]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 83e2cc: inc bl
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 83e2ce: add ecx, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 83e2d1: dec eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 83e2d2: mov dword ptr [esp + 0x18], ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 83e2d6: mov dword ptr [esp + 0x1c], eax
        if (!R.zf) { pc = 0x83e1a5; continue; } // 83e2da: jne 0x83e1a5
        pc = 0x83e2e0; continue;
      case 0x83e2e0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x6c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83e2e0: mov al, byte ptr [esp + 0x6c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 83e2e4: test al, al
        if (R.cLE) { pc = 0x83e4ba; continue; } // 83e2e6: jle 0x83e4ba
        pc = 0x83e2ec; continue;
      case 0x83e2ec:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83e2ec: movsx edx, al
        R.ecx = (((R.esp + 0x65c) | 0)) | 0; // 83e2ef: lea ecx, [esp + 0x65c]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 83e2f6: mov dword ptr [esp + 0x1c], edx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 83e2fa: mov dword ptr [esp + 0x18], ecx
        pc = 0x83e2fe; continue;
      case 0x83e2fe:
        R.eax = (R.m.u32(((R.esp + 0x8b8) | 0) >>> 0)) | 0; // 83e2fe: mov eax, dword ptr [esp + 0x8b8]
        R.edx = (R.logic((R.edx >>> 0) | 0xffffffff, 32)) | 0; // 83e305: or edx, 0xffffffff
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83e308: mov ecx, dword ptr [eax]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83e30a: movsx eax, bl
        R.esi = (((R.eax + R.eax * 8) | 0)) | 0; // 83e30d: lea esi, [eax + eax*8]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 83e310: add eax, ecx
        R.sub(R.m.u32(((R.eax + R.esi * 4 + 0xf) | 0) >>> 0), (R.edx >>> 0), 32); // 83e312: cmp dword ptr [eax + esi*4 + 0xf], edx
        if (R.cLE) { pc = 0x83e328; continue; } // 83e316: jle 0x83e328
        pc = 0x83e318; continue;
      case 0x83e318:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 83e318: inc bl
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83e31a: movsx eax, bl
        R.esi = (((R.eax + R.eax * 8) | 0)) | 0; // 83e31d: lea esi, [eax + eax*8]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 83e320: add eax, ecx
        R.sub(R.m.u32(((R.eax + R.esi * 4 + 0xf) | 0) >>> 0), (R.edx >>> 0), 32); // 83e322: cmp dword ptr [eax + esi*4 + 0xf], edx
        if (!R.cLE) { pc = 0x83e318; continue; } // 83e326: jg 0x83e318
        pc = 0x83e328; continue;
      case 0x83e328:
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 83e328: mov edi, dword ptr [esp + 0x18]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83e32c: movsx eax, bl
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 83e32f: mov edx, dword ptr [edi]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 83e331: test edx, edx
        if (!R.zf) { pc = 0x83e356; continue; } // 83e333: jne 0x83e356
        pc = 0x83e335; continue;
      case 0x83e335:
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 83e335: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 83e338: lea eax, [eax + edx*4]
        R.edx = (R.logic((R.edx >>> 0) | 0xffffffff, 32)) | 0; // 83e33b: or edx, 0xffffffff
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 83e33e: inc bl
        R.m.w32(((R.eax + R.ecx + 0x13) | 0) >>> 0, (R.edx >>> 0)); // 83e340: mov dword ptr [eax + ecx + 0x13], edx
        R.ecx = (R.m.u32(((R.esp + 0x8b8) | 0) >>> 0)) | 0; // 83e344: mov ecx, dword ptr [esp + 0x8b8]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 83e34b: mov ecx, dword ptr [ecx]
        R.m.w32(((R.eax + R.ecx + 0xf) | 0) >>> 0, (R.edx >>> 0)); // 83e34d: mov dword ptr [eax + ecx + 0xf], edx
        pc = 0x83e4a0; continue; // 83e351: jmp 0x83e4a0
      case 0x83e356:
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 83e356: mov edx, dword ptr [edx]
        R.esi = (((R.eax + R.eax * 8) | 0)) | 0; // 83e358: lea esi, [eax + eax*8]
        R.push((R.ebp >>> 0)); // 83e35b: push ebp
        R.esi = (((R.eax + R.esi * 4) | 0)) | 0; // 83e35c: lea esi, [eax + esi*4]
        R.m.w32(((R.esi + R.ecx + 0x13) | 0) >>> 0, (R.edx >>> 0)); // 83e35f: mov dword ptr [esi + ecx + 0x13], edx
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 83e363: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 83e365: mov ecx, dword ptr [0xae1050]
        R.push((R.eax >>> 0)); // 83e36b: push eax
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 83e36c: call 0x4cf5f0
        R.edi = ((R.eax >>> 0)) | 0; // 83e371: mov edi, eax
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 83e373: mov eax, dword ptr [esp + 0x30]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83e377: test eax, eax
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edi >>> 0)); // 83e379: mov dword ptr [esp + 0x48], edi
        if (!R.zf) { pc = 0x83e3a0; continue; } // 83e37d: jne 0x83e3a0
        pc = 0x83e37f; continue;
      case 0x83e37f:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 83e37f: test edi, edi
        if (R.zf) { pc = 0x83e3a0; continue; } // 83e381: je 0x83e3a0
        pc = 0x83e383; continue;
      case 0x83e383:
        R.ecx = (R.m.u32(((R.esp + 0x8b8) | 0) >>> 0)) | 0; // 83e383: mov ecx, dword ptr [esp + 0x8b8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 83e38a: mov edx, dword ptr [ecx]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83e38c: mov cl, byte ptr [edi + 0x4f]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 83e38f: and cl, 0xf
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + R.edx + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83e392: mov al, byte ptr [esi + edx + 0x24]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 83e396: and al, 0xfe
        R.eax = ((R.eax & 0xffffff00) | (((R.shl(((R.eax >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 83e398: shl al, 3
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 83e39b: or al, cl
        R.m.w8(((R.edi + 0x4f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 83e39d: mov byte ptr [edi + 0x4f], al
        pc = 0x83e3a0; continue;
      case 0x83e3a0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x8c4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83e3a0: mov al, byte ptr [esp + 0x8c4]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 83e3a7: test al, al
        if (R.zf) { pc = 0x83e412; continue; } // 83e3a9: je 0x83e412
        pc = 0x83e3ab; continue;
      case 0x83e3ab:
        R.edi = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 83e3ab: mov edi, dword ptr [ebp + 0xcf]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 83e3b1: test edi, edi
        if (R.zf) { pc = 0x83e412; continue; } // 83e3b3: je 0x83e412
        pc = 0x83e3b5; continue;
      case 0x83e3b5:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 83e3b5: mov edx, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 83e3b9: mov eax, dword ptr [edx]
        R.edx = (R.m.u32(((R.eax + 0x42) | 0) >>> 0)) | 0; // 83e3bb: mov edx, dword ptr [eax + 0x42]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 83e3be: mov dword ptr [esp + 0x28], edx
        R.ecx = (((R.eax + 0x3e) | 0)) | 0; // 83e3c2: lea ecx, [eax + 0x3e]
        R.eax = (R.m.u32(((R.eax + 0x3e) | 0) >>> 0)) | 0; // 83e3c5: mov eax, dword ptr [eax + 0x3e]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 83e3c8: mov dword ptr [esp + 0x24], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 83e3cc: mov ax, word ptr [edi + 0x40]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x26) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 83e3d0: mov dx, word ptr [esp + 0x26]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 83e3d5: cmp dx, ax
        if (!R.cBE) { pc = 0x83e3ee; continue; } // 83e3d8: ja 0x83e3ee
        pc = 0x83e3da; continue;
      case 0x83e3da:
        if (R.cf) { pc = 0x83e412; continue; } // 83e3da: jb 0x83e412
        pc = 0x83e3dc; continue;
      case 0x83e3dc:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x24) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 83e3dc: mov dx, word ptr [esp + 0x24]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 83e3e1: xor eax, eax
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.edi + 0x3e) | 0) >>> 0), 16); // 83e3e3: cmp dx, word ptr [edi + 0x3e]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 83e3e7: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83e3ea: test eax, eax
        if (R.zf) { pc = 0x83e412; continue; } // 83e3ec: je 0x83e412
        pc = 0x83e3ee; continue;
      case 0x83e3ee:
        R.eax = (((R.esp + 0x50) | 0)) | 0; // 83e3ee: lea eax, [esp + 0x50]
        R.push(0x78); // 83e3f2: push 0x78
        R.push((R.eax >>> 0)); // 83e3f4: push eax
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 83e3f5: call 0x54c5b0
        R.edx = (R.m.u32(((R.esp + 0x8b8) | 0) >>> 0)) | 0; // 83e3fa: mov edx, dword ptr [esp + 0x8b8]
        R.push((R.eax >>> 0)); // 83e401: push eax
        R.ecx = (((R.esp + 0x70) | 0)) | 0; // 83e402: lea ecx, [esp + 0x70]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 83e406: mov eax, dword ptr [edx]
        R.push((R.ecx >>> 0)); // 83e408: push ecx
        R.ecx = (((R.esi + R.eax + 0x1b) | 0)) | 0; // 83e409: lea ecx, [esi + eax + 0x1b]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 83e40d: call 0x417c10
        pc = 0x83e412; continue;
      case 0x83e412:
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 83e412: mov eax, dword ptr [esp + 0x3c]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 83e416: inc bl
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83e418: test eax, eax
        if (!R.zf) { pc = 0x83e431; continue; } // 83e41a: jne 0x83e431
        pc = 0x83e41c; continue;
      case 0x83e41c:
        R.push(0x0); // 83e41c: push 0
        R.push(0x0); // 83e41e: push 0
        R.push(0x1); // 83e420: push 1
        R.push(0x0); // 83e422: push 0
        R.push((R.ebp >>> 0)); // 83e424: push ebp
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 83e425: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 83e42a: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83e42d: test eax, eax
        if (R.zf) { pc = 0x83e45b; continue; } // 83e42f: je 0x83e45b
        pc = 0x83e431; continue;
      case 0x83e431:
        R.sub(((R.ebx >>> 0) & 0xff), 0x19, 8); // 83e431: cmp bl, 0x19
        if (!R.zf) { pc = 0x83e45b; continue; } // 83e434: jne 0x83e45b
        pc = 0x83e436; continue;
      case 0x83e436:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 83e436: mov ecx, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 83e43a: mov eax, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 83e43c: mov ecx, dword ptr [ebp + 0xcf]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 83e442: cmp eax, ecx
        if (R.zf) { pc = 0x83e45b; continue; } // 83e444: je 0x83e45b
        pc = 0x83e446; continue;
      case 0x83e446:
        R.ecx = (R.m.u32(((R.esp + 0x78) | 0) >>> 0)) | 0; // 83e446: mov ecx, dword ptr [esp + 0x78]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 83e44a: test ecx, ecx
        if (!R.zf) { pc = 0x83e45b; continue; } // 83e44c: jne 0x83e45b
        pc = 0x83e44e; continue;
      case 0x83e44e:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 83e44e: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 83e454: push ebp
        R.push((R.eax >>> 0)); // 83e455: push eax
        R.call(0x4cc0f0, { n: 2, thisEcx: true, calleeClean: true }); // 83e456: call 0x4cc0f0
        pc = 0x83e45b; continue;
      case 0x83e45b:
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 83e45b: mov esi, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 83e45f: mov ecx, dword ptr [0xb63d28]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 83e465: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 83e467: mov eax, dword ptr [edx]
        R.push((R.eax >>> 0)); // 83e469: push eax
        R.call(0x62c3d0, { n: 1, thisEcx: true, calleeClean: true }); // 83e46a: call 0x62c3d0
        R.sub(((R.eax >>> 0) & 0xffff), 0xfc18, 16); // 83e46f: cmp ax, 0xfc18
        if (!R.cL) { pc = 0x83e4a0; continue; } // 83e473: jge 0x83e4a0
        pc = 0x83e475; continue;
      case 0x83e475:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 83e475: mov ecx, dword ptr [esi]
        R.eax = (R.m.u32(((R.ecx + 0x61) | 0) >>> 0)) | 0; // 83e477: mov eax, dword ptr [ecx + 0x61]
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), 0x1194, 16); // 83e47a: cmp word ptr [eax + 0xb], 0x1194
        if (!R.cL) { pc = 0x83e4a0; continue; } // 83e480: jge 0x83e4a0
        pc = 0x83e482; continue;
      case 0x83e482:
        R.edx = (((R.m.u8(((R.eax + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 83e482: movsx edx, byte ptr [eax + 0x44]
        R.sub((R.edx >>> 0), 0xcb2, 32); // 83e486: cmp edx, 0xcb2
        if (!R.cL) { pc = 0x83e4a0; continue; } // 83e48c: jge 0x83e4a0
        pc = 0x83e48e; continue;
      case 0x83e48e:
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 83e48e: mov eax, dword ptr [esp + 0x48]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83e492: test eax, eax
        if (R.zf) { pc = 0x83e4a0; continue; } // 83e494: je 0x83e4a0
        pc = 0x83e496; continue;
      case 0x83e496:
        R.sub(R.m.u8(((R.eax + 0x3d) | 0) >>> 0), 0xce, 8); // 83e496: cmp byte ptr [eax + 0x3d], 0xce
        if (!R.cL) { pc = 0x83e4a0; continue; } // 83e49a: jge 0x83e4a0
        pc = 0x83e49c; continue;
      case 0x83e49c:
        R.m.w8(((R.eax + 0x4e) | 0) >>> 0, R.logic(R.m.u8(((R.eax + 0x4e) | 0) >>> 0) | 0x2, 8)); // 83e49c: or byte ptr [eax + 0x4e], 2
        pc = 0x83e4a0; continue;
      case 0x83e4a0:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 83e4a0: mov ecx, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 83e4a4: mov eax, dword ptr [esp + 0x1c]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 83e4a8: add ecx, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 83e4ab: dec eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 83e4ac: mov dword ptr [esp + 0x18], ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 83e4b0: mov dword ptr [esp + 0x1c], eax
        if (!R.zf) { pc = 0x83e2fe; continue; } // 83e4b4: jne 0x83e2fe
        pc = 0x83e4ba; continue;
      case 0x83e4ba:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x58) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83e4ba: mov al, byte ptr [esp + 0x58]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 83e4be: test al, al
        if (R.cLE) { pc = 0x83e66f; continue; } // 83e4c0: jle 0x83e66f
        pc = 0x83e4c6; continue;
      case 0x83e4c6:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83e4c6: movsx edx, al
        R.ecx = (((R.esp + 0x594) | 0)) | 0; // 83e4c9: lea ecx, [esp + 0x594]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 83e4d0: mov dword ptr [esp + 0x1c], edx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 83e4d4: mov dword ptr [esp + 0x18], ecx
        pc = 0x83e4d8; continue;
      case 0x83e4d8:
        R.eax = (R.m.u32(((R.esp + 0x8b8) | 0) >>> 0)) | 0; // 83e4d8: mov eax, dword ptr [esp + 0x8b8]
        R.edx = (R.logic((R.edx >>> 0) | 0xffffffff, 32)) | 0; // 83e4df: or edx, 0xffffffff
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83e4e2: mov ecx, dword ptr [eax]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83e4e4: movsx eax, bl
        R.esi = (((R.eax + R.eax * 8) | 0)) | 0; // 83e4e7: lea esi, [eax + eax*8]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 83e4ea: add eax, ecx
        R.sub(R.m.u32(((R.eax + R.esi * 4 + 0xf) | 0) >>> 0), (R.edx >>> 0), 32); // 83e4ec: cmp dword ptr [eax + esi*4 + 0xf], edx
        if (R.cLE) { pc = 0x83e502; continue; } // 83e4f0: jle 0x83e502
        pc = 0x83e4f2; continue;
      case 0x83e4f2:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 83e4f2: inc bl
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83e4f4: movsx eax, bl
        R.esi = (((R.eax + R.eax * 8) | 0)) | 0; // 83e4f7: lea esi, [eax + eax*8]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 83e4fa: add eax, ecx
        R.sub(R.m.u32(((R.eax + R.esi * 4 + 0xf) | 0) >>> 0), (R.edx >>> 0), 32); // 83e4fc: cmp dword ptr [eax + esi*4 + 0xf], edx
        if (!R.cLE) { pc = 0x83e4f2; continue; } // 83e500: jg 0x83e4f2
        pc = 0x83e502; continue;
      case 0x83e502:
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 83e502: mov edi, dword ptr [esp + 0x18]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83e506: movsx eax, bl
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 83e509: mov edx, dword ptr [edi]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 83e50b: test edx, edx
        if (!R.zf) { pc = 0x83e530; continue; } // 83e50d: jne 0x83e530
        pc = 0x83e50f; continue;
      case 0x83e50f:
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 83e50f: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 83e512: lea eax, [eax + edx*4]
        R.edx = (R.logic((R.edx >>> 0) | 0xffffffff, 32)) | 0; // 83e515: or edx, 0xffffffff
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 83e518: inc bl
        R.m.w32(((R.eax + R.ecx + 0x13) | 0) >>> 0, (R.edx >>> 0)); // 83e51a: mov dword ptr [eax + ecx + 0x13], edx
        R.ecx = (R.m.u32(((R.esp + 0x8b8) | 0) >>> 0)) | 0; // 83e51e: mov ecx, dword ptr [esp + 0x8b8]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 83e525: mov ecx, dword ptr [ecx]
        R.m.w32(((R.eax + R.ecx + 0xf) | 0) >>> 0, (R.edx >>> 0)); // 83e527: mov dword ptr [eax + ecx + 0xf], edx
        pc = 0x83e655; continue; // 83e52b: jmp 0x83e655
      case 0x83e530:
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 83e530: mov edx, dword ptr [edx]
        R.esi = (((R.eax + R.eax * 8) | 0)) | 0; // 83e532: lea esi, [eax + eax*8]
        R.push((R.ebp >>> 0)); // 83e535: push ebp
        R.esi = (((R.eax + R.esi * 4) | 0)) | 0; // 83e536: lea esi, [eax + esi*4]
        R.m.w32(((R.esi + R.ecx + 0x13) | 0) >>> 0, (R.edx >>> 0)); // 83e539: mov dword ptr [esi + ecx + 0x13], edx
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 83e53d: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 83e53f: mov ecx, dword ptr [0xae1050]
        R.push((R.eax >>> 0)); // 83e545: push eax
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 83e546: call 0x4cf5f0
        R.edi = ((R.eax >>> 0)) | 0; // 83e54b: mov edi, eax
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 83e54d: mov eax, dword ptr [esp + 0x30]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83e551: test eax, eax
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edi >>> 0)); // 83e553: mov dword ptr [esp + 0x48], edi
        if (!R.zf) { pc = 0x83e57a; continue; } // 83e557: jne 0x83e57a
        pc = 0x83e559; continue;
      case 0x83e559:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 83e559: test edi, edi
        if (R.zf) { pc = 0x83e57a; continue; } // 83e55b: je 0x83e57a
        pc = 0x83e55d; continue;
      case 0x83e55d:
        R.ecx = (R.m.u32(((R.esp + 0x8b8) | 0) >>> 0)) | 0; // 83e55d: mov ecx, dword ptr [esp + 0x8b8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 83e564: mov edx, dword ptr [ecx]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83e566: mov cl, byte ptr [edi + 0x4f]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 83e569: and cl, 0xf
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + R.edx + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83e56c: mov al, byte ptr [esi + edx + 0x24]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 83e570: and al, 0xfe
        R.eax = ((R.eax & 0xffffff00) | (((R.shl(((R.eax >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 83e572: shl al, 3
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 83e575: or al, cl
        R.m.w8(((R.edi + 0x4f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 83e577: mov byte ptr [edi + 0x4f], al
        pc = 0x83e57a; continue;
      case 0x83e57a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x8c4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83e57a: mov al, byte ptr [esp + 0x8c4]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 83e581: test al, al
        if (R.zf) { pc = 0x83e5ec; continue; } // 83e583: je 0x83e5ec
        pc = 0x83e585; continue;
      case 0x83e585:
        R.edi = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 83e585: mov edi, dword ptr [ebp + 0xcf]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 83e58b: test edi, edi
        if (R.zf) { pc = 0x83e5ec; continue; } // 83e58d: je 0x83e5ec
        pc = 0x83e58f; continue;
      case 0x83e58f:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 83e58f: mov edx, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 83e593: mov eax, dword ptr [edx]
        R.edx = (R.m.u32(((R.eax + 0x42) | 0) >>> 0)) | 0; // 83e595: mov edx, dword ptr [eax + 0x42]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 83e598: mov dword ptr [esp + 0x28], edx
        R.ecx = (((R.eax + 0x3e) | 0)) | 0; // 83e59c: lea ecx, [eax + 0x3e]
        R.eax = (R.m.u32(((R.eax + 0x3e) | 0) >>> 0)) | 0; // 83e59f: mov eax, dword ptr [eax + 0x3e]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 83e5a2: mov dword ptr [esp + 0x24], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 83e5a6: mov ax, word ptr [edi + 0x40]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x26) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 83e5aa: mov dx, word ptr [esp + 0x26]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 83e5af: cmp dx, ax
        if (!R.cBE) { pc = 0x83e5c8; continue; } // 83e5b2: ja 0x83e5c8
        pc = 0x83e5b4; continue;
      case 0x83e5b4:
        if (R.cf) { pc = 0x83e5ec; continue; } // 83e5b4: jb 0x83e5ec
        pc = 0x83e5b6; continue;
      case 0x83e5b6:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x24) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 83e5b6: mov dx, word ptr [esp + 0x24]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 83e5bb: xor eax, eax
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.edi + 0x3e) | 0) >>> 0), 16); // 83e5bd: cmp dx, word ptr [edi + 0x3e]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 83e5c1: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83e5c4: test eax, eax
        if (R.zf) { pc = 0x83e5ec; continue; } // 83e5c6: je 0x83e5ec
        pc = 0x83e5c8; continue;
      case 0x83e5c8:
        R.eax = (((R.esp + 0x78) | 0)) | 0; // 83e5c8: lea eax, [esp + 0x78]
        R.push(0x78); // 83e5cc: push 0x78
        R.push((R.eax >>> 0)); // 83e5ce: push eax
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 83e5cf: call 0x54c5b0
        R.edx = (R.m.u32(((R.esp + 0x8b8) | 0) >>> 0)) | 0; // 83e5d4: mov edx, dword ptr [esp + 0x8b8]
        R.push((R.eax >>> 0)); // 83e5db: push eax
        R.ecx = (((R.esp + 0x54) | 0)) | 0; // 83e5dc: lea ecx, [esp + 0x54]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 83e5e0: mov eax, dword ptr [edx]
        R.push((R.ecx >>> 0)); // 83e5e2: push ecx
        R.ecx = (((R.esi + R.eax + 0x1b) | 0)) | 0; // 83e5e3: lea ecx, [esi + eax + 0x1b]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 83e5e7: call 0x417c10
        pc = 0x83e5ec; continue;
      case 0x83e5ec:
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 83e5ec: mov eax, dword ptr [esp + 0x3c]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 83e5f0: inc bl
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83e5f2: test eax, eax
        if (!R.zf) { pc = 0x83e613; continue; } // 83e5f4: jne 0x83e613
        pc = 0x83e5f6; continue;
      case 0x83e5f6:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 83e5f6: mov ecx, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 83e5fa: mov eax, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 83e5fc: mov ecx, dword ptr [ebp + 0xcf]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 83e602: cmp eax, ecx
        if (R.zf) { pc = 0x83e613; continue; } // 83e604: je 0x83e613
        pc = 0x83e606; continue;
      case 0x83e606:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 83e606: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 83e60c: push ebp
        R.push((R.eax >>> 0)); // 83e60d: push eax
        R.call(0x4cc0f0, { n: 2, thisEcx: true, calleeClean: true }); // 83e60e: call 0x4cc0f0
        pc = 0x83e613; continue;
      case 0x83e613:
        R.push(0x12c); // 83e613: push 0x12c
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 83e618: call 0x90cfc0
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 83e61d: mov edx, dword ptr [esp + 0x1c]
        R.esi = (0xfffffe0c) | 0; // 83e621: mov esi, 0xfffffe0c
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 83e626: sub esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 83e628: add esp, 4
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 83e62b: mov eax, dword ptr [edx]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83e62d: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 83e62f: push ecx
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 83e630: mov ecx, dword ptr [0xb63d28]
        R.call(0x62c3d0, { n: 1, thisEcx: true, calleeClean: true }); // 83e636: call 0x62c3d0
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 83e63b: movsx edx, ax
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 83e63e: cmp edx, esi
        if (!R.cL) { pc = 0x83e655; continue; } // 83e640: jge 0x83e655
        pc = 0x83e642; continue;
      case 0x83e642:
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 83e642: mov eax, dword ptr [esp + 0x48]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83e646: test eax, eax
        if (R.zf) { pc = 0x83e655; continue; } // 83e648: je 0x83e655
        pc = 0x83e64a; continue;
      case 0x83e64a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83e64a: mov cl, byte ptr [eax + 0x3d]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 83e64d: test cl, cl
        if (!R.cL) { pc = 0x83e655; continue; } // 83e64f: jge 0x83e655
        pc = 0x83e651; continue;
      case 0x83e651:
        R.m.w8(((R.eax + 0x4e) | 0) >>> 0, R.logic(R.m.u8(((R.eax + 0x4e) | 0) >>> 0) | 0x2, 8)); // 83e651: or byte ptr [eax + 0x4e], 2
        pc = 0x83e655; continue;
      case 0x83e655:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 83e655: mov ecx, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 83e659: mov eax, dword ptr [esp + 0x1c]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 83e65d: add ecx, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 83e660: dec eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 83e661: mov dword ptr [esp + 0x18], ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 83e665: mov dword ptr [esp + 0x1c], eax
        if (!R.zf) { pc = 0x83e4d8; continue; } // 83e669: jne 0x83e4d8
        pc = 0x83e66f; continue;
      case 0x83e66f:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 83e66f: xor edi, edi
        R.m.w32(((R.esp + 0x78) | 0) >>> 0, 0x28); // 83e671: mov dword ptr [esp + 0x78], 0x28
        pc = 0x83e679; continue;
      case 0x83e679:
        R.ecx = (R.m.u32(((R.esp + 0x8b8) | 0) >>> 0)) | 0; // 83e679: mov ecx, dword ptr [esp + 0x8b8]
        R.edx = (R.logic((R.edx >>> 0) | 0xffffffff, 32)) | 0; // 83e680: or edx, 0xffffffff
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 83e683: mov eax, dword ptr [ecx]
        R.esi = (((R.eax + R.edi) | 0)) | 0; // 83e685: lea esi, [eax + edi]
        R.eax = (R.m.u32(((R.eax + R.edi + 0xf) | 0) >>> 0)) | 0; // 83e688: mov eax, dword ptr [eax + edi + 0xf]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 83e68c: cmp eax, edx
        if (!R.cLE) { pc = 0x83ebe9; continue; } // 83e68e: jg 0x83ebe9
        pc = 0x83e694; continue;
      case 0x83e694:
        R.sub(R.m.u8(((R.esi) | 0) >>> 0), 0xb, 8); // 83e694: cmp byte ptr [esi], 0xb
        if (!R.zf) { pc = 0x83ebe9; continue; } // 83e697: jne 0x83ebe9
        pc = 0x83e69d; continue;
      case 0x83e69d:
        R.eax = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 83e69d: mov eax, dword ptr [esp + 0x64]
        R.sub((R.eax >>> 0), 0x8ca0, 32); // 83e6a1: cmp eax, 0x8ca0
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 83e6a6: mov dword ptr [esp + 0x14], eax
        if (R.cL) { pc = 0x83e6b4; continue; } // 83e6aa: jl 0x83e6b4
        pc = 0x83e6ac; continue;
      case 0x83e6ac:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x8ca0); // 83e6ac: mov dword ptr [esp + 0x14], 0x8ca0
        pc = 0x83e6b4; continue;
      case 0x83e6b4:
        R.sub(R.m.u16(((R.esi + 0x1) | 0) >>> 0), 0x1, 16); // 83e6b4: cmp word ptr [esi + 1], 1
        if (!R.zf) { pc = 0x83e6dd; continue; } // 83e6b9: jne 0x83e6dd
        pc = 0x83e6bb; continue;
      case 0x83e6bb:
        R.sub(R.m.u32(((R.esi + 0x13) | 0) >>> 0), (R.edx >>> 0), 32); // 83e6bb: cmp dword ptr [esi + 0x13], edx
        if (!R.zf) { pc = 0x83e6dd; continue; } // 83e6be: jne 0x83e6dd
        pc = 0x83e6c0; continue;
      case 0x83e6c0:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 83e6c0: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.75; // 83e6c4: fmul qword ptr [0x969040]
        R.ftol(); // 83e6ca: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x8b8) | 0) >>> 0)) | 0; // 83e6cf: mov ecx, dword ptr [esp + 0x8b8]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 83e6d6: mov dword ptr [esp + 0x14], eax
        R.edx = (R.logic((R.edx >>> 0) | 0xffffffff, 32)) | 0; // 83e6da: or edx, 0xffffffff
        pc = 0x83e6dd; continue;
      case 0x83e6dd:
        R.eax = (R.m.u32(((R.esi + 0x13) | 0) >>> 0)) | 0; // 83e6dd: mov eax, dword ptr [esi + 0x13]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 83e6e0: cmp eax, edx
        if (R.cLE) { pc = 0x83eb2a; continue; } // 83e6e2: jle 0x83eb2a
        pc = 0x83e6e8; continue;
      case 0x83e6e8:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 83e6e8: lea ecx, [eax + eax*4]
        R.push((R.ebp >>> 0)); // 83e6eb: push ebp
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 83e6ec: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 83e6ef: mov ecx, dword ptr [0xae1050]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 83e6f5: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 83e6f8: mov eax, dword ptr [0xae23bc]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 83e6fd: lea esi, [eax + edx*2]
        R.push((R.esi >>> 0)); // 83e700: push esi
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 83e701: call 0x4cf5f0
        R.ecx = (R.m.u32(((R.esp + 0x8b8) | 0) >>> 0)) | 0; // 83e706: mov ecx, dword ptr [esp + 0x8b8]
        R.ebx = ((R.eax >>> 0)) | 0; // 83e70d: mov ebx, eax
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 83e70f: mov edx, dword ptr [ecx]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.edi + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83e711: mov al, byte ptr [edx + edi + 0x24]
        R.eax = (R.shr((R.eax >>> 0), 0x1, 32)) | 0; // 83e715: shr eax, 1
        R.eax = (R.logic((R.eax >>> 0) & 0xf, 32)) | 0; // 83e717: and eax, 0xf
        R.eax = (R.add((R.eax >>> 0), 0xfffffffe, 32)) | 0; // 83e71a: add eax, -2
        R.sub((R.eax >>> 0), 0x3, 32); // 83e71d: cmp eax, 3
        if (!R.cBE) { pc = 0x83e87b; continue; } // 83e720: ja 0x83e87b
        pc = 0x83e726; continue;
      case 0x83e726:
        pc = [0x83e72d, 0x83e72d, 0x83e807, 0x83e827][R.eax >>> 0]; continue; // 83e726: jmp dword ptr [eax*4 + 0x83f350]
      case 0x83e72d:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 83e72d: test ebx, ebx
        if (R.zf) { pc = 0x83e768; continue; } // 83e72f: je 0x83e768
        pc = 0x83e731; continue;
      case 0x83e731:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x8c4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83e731: mov al, byte ptr [esp + 0x8c4]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 83e738: test al, al
        if (R.zf) { pc = 0x83e768; continue; } // 83e73a: je 0x83e768
        pc = 0x83e73c; continue;
      case 0x83e73c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83e73c: mov al, byte ptr [ebx + 0x3d]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83e73f: movsx ecx, al
        R.ecx = (R.add((R.ecx >>> 0), 0x32, 32)) | 0; // 83e742: add ecx, 0x32
        R.sub((R.ecx >>> 0), 0x64, 32); // 83e745: cmp ecx, 0x64
        if (R.cLE) { pc = 0x83e750; continue; } // 83e748: jle 0x83e750
        pc = 0x83e74a; continue;
      case 0x83e74a:
        R.m.w8(((R.ebx + 0x3d) | 0) >>> 0, 0x64); // 83e74a: mov byte ptr [ebx + 0x3d], 0x64
        pc = 0x83e760; continue; // 83e74e: jmp 0x83e760
      case 0x83e750:
        R.sub((R.ecx >>> 0), 0xffffff9c, 32); // 83e750: cmp ecx, -0x64
        if (!R.cL) { pc = 0x83e75b; continue; } // 83e753: jge 0x83e75b
        pc = 0x83e755; continue;
      case 0x83e755:
        R.m.w8(((R.ebx + 0x3d) | 0) >>> 0, 0x9c); // 83e755: mov byte ptr [ebx + 0x3d], 0x9c
        pc = 0x83e760; continue; // 83e759: jmp 0x83e760
      case 0x83e75b:
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x32, 8)) & 0xff) << 0)) | 0; // 83e75b: add al, 0x32
        R.m.w8(((R.ebx + 0x3d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 83e75d: mov byte ptr [ebx + 0x3d], al
        pc = 0x83e760; continue;
      case 0x83e760:
        R.m.w8(((R.ebx + 0x3f) | 0) >>> 0, 0xa); // 83e760: mov byte ptr [ebx + 0x3f], 0xa
        R.m.w8(((R.ebx + 0x3e) | 0) >>> 0, 0x0); // 83e764: mov byte ptr [ebx + 0x3e], 0
        pc = 0x83e768; continue;
      case 0x83e768:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 83e768: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 83e76e: push ebp
        R.push((R.esi >>> 0)); // 83e76f: push esi
        R.call(0x4cc0b0, { n: 2, thisEcx: true, calleeClean: true }); // 83e770: call 0x4cc0b0
        R.push(0x0); // 83e775: push 0
        R.push(0x0); // 83e777: push 0
        R.push(0x1); // 83e779: push 1
        R.push(0x1); // 83e77b: push 1
        R.push((R.ebp >>> 0)); // 83e77d: push ebp
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 83e77e: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 83e783: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83e786: test eax, eax
        if (R.zf) { pc = 0x83e7ae; continue; } // 83e788: je 0x83e7ae
        pc = 0x83e78a; continue;
      case 0x83e78a:
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 83e78a: mov ecx, dword ptr [esp + 0x2c]
        R.eax = (R.m.u32(((R.esp + 0x8b8) | 0) >>> 0)) | 0; // 83e78e: mov eax, dword ptr [esp + 0x8b8]
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 83e795: mov edx, dword ptr [esp + 0x44]
        R.push((R.ecx >>> 0)); // 83e799: push ecx
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83e79a: mov ecx, dword ptr [eax]
        R.push(0xffffffff); // 83e79c: push -1
        R.edx = (R.logic((R.edx >>> 0) | 0x8100c0, 32)) | 0; // 83e79e: or edx, 0x8100c0
        R.push((R.ebp >>> 0)); // 83e7a4: push ebp
        R.push((R.edx >>> 0)); // 83e7a5: push edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + R.edi + 0x1) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 83e7a6: mov dx, word ptr [ecx + edi + 1]
        R.push((R.edx >>> 0)); // 83e7ab: push edx
        pc = 0x83e7cd; continue; // 83e7ac: jmp 0x83e7cd
      case 0x83e7ae:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 83e7ae: mov eax, dword ptr [esp + 0x2c]
        R.edx = (R.m.u32(((R.esp + 0x8b8) | 0) >>> 0)) | 0; // 83e7b2: mov edx, dword ptr [esp + 0x8b8]
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 83e7b9: mov ecx, dword ptr [esp + 0x44]
        R.push((R.eax >>> 0)); // 83e7bd: push eax
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 83e7be: mov eax, dword ptr [edx]
        R.push(0xffffffff); // 83e7c0: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0xc0, 8)) & 0xff) << 0)) | 0; // 83e7c2: or cl, 0xc0
        R.push((R.ebp >>> 0)); // 83e7c5: push ebp
        R.push((R.ecx >>> 0)); // 83e7c6: push ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + R.edi + 0x1) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 83e7c7: mov cx, word ptr [eax + edi + 1]
        R.push((R.ecx >>> 0)); // 83e7cc: push ecx
        pc = 0x83e7cd; continue;
      case 0x83e7cd:
        R.push((R.esi >>> 0)); // 83e7cd: push esi
        R.call(0x6e6340, { n: 6, thisEcx: false, calleeClean: false }); // 83e7ce: call 0x6e6340
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.eax >>> 0)); // 83e7d3: mov dword ptr [esp + 0x50], eax
        R.eax = (R.m.u32(((R.esp + 0x80) | 0) >>> 0)) | 0; // 83e7d7: mov eax, dword ptr [esp + 0x80]
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 83e7de: add esp, 0x18
        R.sub((R.eax >>> 0), 0xc8, 32); // 83e7e1: cmp eax, 0xc8
        if (!R.cL) { pc = 0x83e87b; continue; } // 83e7e6: jge 0x83e87b
        pc = 0x83e7ec; continue;
      case 0x83e7ec:
        R.fpush(R.m.s32(((R.esp + 0x68) | 0) >>> 0)); // 83e7ec: fild dword ptr [esp + 0x68]
        R.st[0] = R.st[0] * 0.00125; // 83e7f0: fmul qword ptr [0x96f888]
        R.st[0] = 1.25 - R.st[0]; // 83e7f6: fsubr qword ptr [0x968928]
        R.st[0] = R.st[0] * R.m.s32(((R.esp + 0x38) | 0) >>> 0); // 83e7fc: fimul dword ptr [esp + 0x38]
        R.ftol(); // 83e800: call 0x945640
        pc = 0x83e877; continue; // 83e805: jmp 0x83e877
      case 0x83e807:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 83e807: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 83e80d: push ebp
        R.push((R.esi >>> 0)); // 83e80e: push esi
        R.call(0x4cc0b0, { n: 2, thisEcx: true, calleeClean: true }); // 83e80f: call 0x4cc0b0
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 83e814: mov edx, dword ptr [esp + 0x2c]
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 83e818: mov eax, dword ptr [esp + 0x44]
        R.push((R.edx >>> 0)); // 83e81c: push edx
        R.push(0xffffffff); // 83e81d: push -1
        R.push((R.ebp >>> 0)); // 83e81f: push ebp
        R.eax = (R.logic((R.eax >>> 0) | 0x1c0, 32)) | 0; // 83e820: or eax, 0x1c0
        pc = 0x83e85e; continue; // 83e825: jmp 0x83e85e
      case 0x83e827:
        R.sub((R.esi >>> 0), R.m.u32(((R.ebp + 0xcf) | 0) >>> 0), 32); // 83e827: cmp esi, dword ptr [ebp + 0xcf]
        if (R.zf) { pc = 0x83e84f; continue; } // 83e82d: je 0x83e84f
        pc = 0x83e82f; continue;
      case 0x83e82f:
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 83e82f: mov eax, dword ptr [esp + 0x3c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83e833: test eax, eax
        if (R.zf) { pc = 0x83e842; continue; } // 83e835: je 0x83e842
        pc = 0x83e837; continue;
      case 0x83e837:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 83e837: mov ecx, dword ptr [esi + 0x61]
        R.sub(R.m.u16(((R.ecx + 0xd) | 0) >>> 0), 0x1388, 16); // 83e83a: cmp word ptr [ecx + 0xd], 0x1388
        if (!R.cL) { pc = 0x83e84f; continue; } // 83e840: jge 0x83e84f
        pc = 0x83e842; continue;
      case 0x83e842:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 83e842: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 83e848: push ebp
        R.push((R.esi >>> 0)); // 83e849: push esi
        R.call(0x4cc0f0, { n: 2, thisEcx: true, calleeClean: true }); // 83e84a: call 0x4cc0f0
        pc = 0x83e84f; continue;
      case 0x83e84f:
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 83e84f: mov edx, dword ptr [esp + 0x2c]
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 83e853: mov eax, dword ptr [esp + 0x44]
        R.push((R.edx >>> 0)); // 83e857: push edx
        R.push(0xffffffff); // 83e858: push -1
        R.push((R.ebp >>> 0)); // 83e85a: push ebp
        R.eax = ((R.eax & 0xffff00ff) | (((R.logic(((R.eax >>> 8) & 0xff) | 0x1, 8)) & 0xff) << 8)) | 0; // 83e85b: or ah, 1
        pc = 0x83e85e; continue;
      case 0x83e85e:
        R.ecx = (R.m.u32(((R.esp + 0x8c4) | 0) >>> 0)) | 0; // 83e85e: mov ecx, dword ptr [esp + 0x8c4]
        R.push((R.eax >>> 0)); // 83e865: push eax
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 83e866: mov edx, dword ptr [ecx]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + R.edi + 0x1) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 83e868: mov ax, word ptr [edx + edi + 1]
        R.push((R.eax >>> 0)); // 83e86d: push eax
        R.push((R.esi >>> 0)); // 83e86e: push esi
        R.call(0x6e6340, { n: 6, thisEcx: false, calleeClean: false }); // 83e86f: call 0x6e6340
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 83e874: add esp, 0x18
        pc = 0x83e877; continue;
      case 0x83e877:
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 83e877: mov dword ptr [esp + 0x38], eax
        pc = 0x83e87b; continue;
      case 0x83e87b:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 83e87b: mov eax, dword ptr [esp + 0x38]
        R.sub((R.eax >>> 0), 0xffffd8f0, 32); // 83e87f: cmp eax, 0xffffd8f0
        if (!R.cL) { pc = 0x83e88d; continue; } // 83e884: jge 0x83e88d
        pc = 0x83e886; continue;
      case 0x83e886:
        R.eax = (0xffffd8f0) | 0; // 83e886: mov eax, 0xffffd8f0
        pc = 0x83e899; continue; // 83e88b: jmp 0x83e899
      case 0x83e88d:
        R.sub((R.eax >>> 0), 0xea60, 32); // 83e88d: cmp eax, 0xea60
        if (R.cLE) { pc = 0x83e89d; continue; } // 83e892: jle 0x83e89d
        pc = 0x83e894; continue;
      case 0x83e894:
        R.eax = (0xea60) | 0; // 83e894: mov eax, 0xea60
        pc = 0x83e899; continue;
      case 0x83e899:
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 83e899: mov dword ptr [esp + 0x38], eax
        pc = 0x83e89d; continue;
      case 0x83e89d:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x14) | 0) >>> 0), 32); // 83e89d: cmp eax, dword ptr [esp + 0x14]
        if (R.cL) { pc = 0x83e8d8; continue; } // 83e8a1: jl 0x83e8d8
        pc = 0x83e8a3; continue;
      case 0x83e8a3:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 83e8a3: test ebx, ebx
        if (R.zf) { pc = 0x83e8c4; continue; } // 83e8a5: je 0x83e8c4
        pc = 0x83e8a7; continue;
      case 0x83e8a7:
        R.eax = (R.m.u32(((R.ebx + 0x45) | 0) >>> 0)) | 0; // 83e8a7: mov eax, dword ptr [ebx + 0x45]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83e8aa: test eax, eax
        if (R.zf) { pc = 0x83e8c4; continue; } // 83e8ac: je 0x83e8c4
        pc = 0x83e8ae; continue;
      case 0x83e8ae:
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 83e8ae: test ah, 1
        if (!R.zf) { pc = 0x83e8d8; continue; } // 83e8b1: jne 0x83e8d8
        pc = 0x83e8b3; continue;
      case 0x83e8b3:
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 83e8b3: test al, 1
        if (!R.zf) { pc = 0x83e8d8; continue; } // 83e8b5: jne 0x83e8d8
        pc = 0x83e8b7; continue;
      case 0x83e8b7:
        R.ecx = ((R.ebx >>> 0)) | 0; // 83e8b7: mov ecx, ebx
        R.call(0x85fa00, { n: 0, thisEcx: true, calleeClean: false }); // 83e8b9: call 0x85fa00
        R.sub(((R.eax >>> 0) & 0xffff), 0x16d, 16); // 83e8be: cmp ax, 0x16d
        if (R.cL) { pc = 0x83e8d8; continue; } // 83e8c2: jl 0x83e8d8
        pc = 0x83e8c4; continue;
      case 0x83e8c4:
        R.ecx = (R.m.u32(((R.esp + 0x8b8) | 0) >>> 0)) | 0; // 83e8c4: mov ecx, dword ptr [esp + 0x8b8]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 83e8cb: mov eax, dword ptr [esi]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 83e8cd: mov edx, dword ptr [ecx]
        R.m.w32(((R.edx + R.edi + 0xf) | 0) >>> 0, (R.eax >>> 0)); // 83e8cf: mov dword ptr [edx + edi + 0xf], eax
        pc = 0x83ebe9; continue; // 83e8d3: jmp 0x83ebe9
      case 0x83e8d8:
        R.fpush(R.m.s32(((R.esp + 0x38) | 0) >>> 0)); // 83e8d8: fild dword ptr [esp + 0x38]
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 83e8dc: fild dword ptr [esp + 0x14]
        R.fpush(R.st[1]); // 83e8e0: fld st(1)
        R.st[0] = R.st[0] / R.st[1]; // 83e8e2: fdiv st(1)
        R.st[0] = 1.0 - R.st[0]; // 83e8e4: fsubr qword ptr [0x967890]
        R.st[0] = R.st[0] * -100.0; // 83e8ea: fmul qword ptr [0x96f880]
        R.ftol(); // 83e8f0: call 0x945640
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 83e8f5: test ebx, ebx
        if (R.zf) { pc = 0x83e99e; continue; } // 83e8f7: je 0x83e99e
        pc = 0x83e8fd; continue;
      case 0x83e8fd:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x8c4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83e8fd: mov cl, byte ptr [esp + 0x8c4]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 83e904: test cl, cl
        if (R.zf) { pc = 0x83e92e; continue; } // 83e906: je 0x83e92e
        pc = 0x83e908; continue;
      case 0x83e908:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83e908: mov cl, byte ptr [ebx + 0x3d]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83e90b: movsx edx, al
        R.esi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83e90e: movsx esi, cl
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 83e911: add edx, esi
        R.sub((R.edx >>> 0), 0x64, 32); // 83e913: cmp edx, 0x64
        if (R.cLE) { pc = 0x83e91e; continue; } // 83e916: jle 0x83e91e
        pc = 0x83e918; continue;
      case 0x83e918:
        R.m.w8(((R.ebx + 0x3d) | 0) >>> 0, 0x64); // 83e918: mov byte ptr [ebx + 0x3d], 0x64
        pc = 0x83e92e; continue; // 83e91c: jmp 0x83e92e
      case 0x83e91e:
        R.sub((R.edx >>> 0), 0xffffff9c, 32); // 83e91e: cmp edx, -0x64
        if (!R.cL) { pc = 0x83e929; continue; } // 83e921: jge 0x83e929
        pc = 0x83e923; continue;
      case 0x83e923:
        R.m.w8(((R.ebx + 0x3d) | 0) >>> 0, 0x9c); // 83e923: mov byte ptr [ebx + 0x3d], 0x9c
        pc = 0x83e92e; continue; // 83e927: jmp 0x83e92e
      case 0x83e929:
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 83e929: add al, cl
        R.m.w8(((R.ebx + 0x3d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 83e92b: mov byte ptr [ebx + 0x3d], al
        pc = 0x83e92e; continue;
      case 0x83e92e:
        R.ecx = (R.m.u32(((R.esp + 0x8b8) | 0) >>> 0)) | 0; // 83e92e: mov ecx, dword ptr [esp + 0x8b8]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 83e935: mov eax, dword ptr [ecx]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.edi + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83e937: mov al, byte ptr [eax + edi + 0x24]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x1e, 8)) & 0xff) << 0)) | 0; // 83e93b: and al, 0x1e
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 83e93d: cmp al, 4
        if (R.zf) { pc = 0x83e95d; continue; } // 83e93f: je 0x83e95d
        pc = 0x83e941; continue;
      case 0x83e941:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 83e941: cmp al, 6
        if (R.zf) { pc = 0x83e95d; continue; } // 83e943: je 0x83e95d
        pc = 0x83e945; continue;
      case 0x83e945:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83e945: mov al, byte ptr [ebx + 0x3d]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 83e948: test al, al
        if (!R.cL) { pc = 0x83e97c; continue; } // 83e94a: jge 0x83e97c
        pc = 0x83e94c; continue;
      case 0x83e94c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x8c4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83e94c: mov al, byte ptr [esp + 0x8c4]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 83e953: test al, al
        if (R.zf) { pc = 0x83e97c; continue; } // 83e955: je 0x83e97c
        pc = 0x83e957; continue;
      case 0x83e957:
        R.m.w8(((R.ebx + 0x3d) | 0) >>> 0, 0x0); // 83e957: mov byte ptr [ebx + 0x3d], 0
        pc = 0x83e97c; continue; // 83e95b: jmp 0x83e97c
      case 0x83e95d:
        R.sub(R.m.u8(((R.ebx + 0x3d) | 0) >>> 0), 0x19, 8); // 83e95d: cmp byte ptr [ebx + 0x3d], 0x19
        if (!R.cL) { pc = 0x83e972; continue; } // 83e961: jge 0x83e972
        pc = 0x83e963; continue;
      case 0x83e963:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x8c4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83e963: mov al, byte ptr [esp + 0x8c4]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 83e96a: test al, al
        if (R.zf) { pc = 0x83e972; continue; } // 83e96c: je 0x83e972
        pc = 0x83e96e; continue;
      case 0x83e96e:
        R.m.w8(((R.ebx + 0x3d) | 0) >>> 0, 0x19); // 83e96e: mov byte ptr [ebx + 0x3d], 0x19
        pc = 0x83e972; continue;
      case 0x83e972:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 83e972: mov edx, dword ptr [ecx]
        R.m.w32(((R.edx + R.edi + 0xf) | 0) >>> 0, 0xffffffff); // 83e974: mov dword ptr [edx + edi + 0xf], 0xffffffff
        pc = 0x83e97c; continue;
      case 0x83e97c:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 83e97c: mov eax, dword ptr [esp + 0x30]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83e980: test eax, eax
        if (!R.zf) { pc = 0x83e9bd; continue; } // 83e982: jne 0x83e9bd
        pc = 0x83e984; continue;
      case 0x83e984:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 83e984: mov eax, dword ptr [ecx]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.edi + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83e986: mov dl, byte ptr [eax + edi + 0x24]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x1e, 8)) & 0xff) << 0)) | 0; // 83e98a: and dl, 0x1e
        R.sub(((R.edx >>> 0) & 0xff), 0xa, 8); // 83e98d: cmp dl, 0xa
        if (!R.zf) { pc = 0x83e9bd; continue; } // 83e990: jne 0x83e9bd
        pc = 0x83e992; continue;
      case 0x83e992:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83e992: mov al, byte ptr [ebx + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 83e995: and al, 0xf
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x60, 8)) & 0xff) << 0)) | 0; // 83e997: or al, 0x60
        R.m.w8(((R.ebx + 0x4f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 83e999: mov byte ptr [ebx + 0x4f], al
        pc = 0x83e9bd; continue; // 83e99c: jmp 0x83e9bd
      case 0x83e99e:
        R.ecx = (R.m.u32(((R.esp + 0x8b8) | 0) >>> 0)) | 0; // 83e99e: mov ecx, dword ptr [esp + 0x8b8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 83e9a5: mov edx, dword ptr [ecx]
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 83e9a7: add edx, edi
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83e9a9: mov al, byte ptr [edx + 0x24]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x1e, 8)) & 0xff) << 0)) | 0; // 83e9ac: and al, 0x1e
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 83e9ae: cmp al, 4
        if (R.zf) { pc = 0x83e9b6; continue; } // 83e9b0: je 0x83e9b6
        pc = 0x83e9b2; continue;
      case 0x83e9b2:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 83e9b2: cmp al, 6
        if (!R.zf) { pc = 0x83e9bd; continue; } // 83e9b4: jne 0x83e9bd
        pc = 0x83e9b6; continue;
      case 0x83e9b6:
        R.m.w32(((R.edx + 0xf) | 0) >>> 0, 0xffffffff); // 83e9b6: mov dword ptr [edx + 0xf], 0xffffffff
        pc = 0x83e9bd; continue;
      case 0x83e9bd:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 83e9bd: mov eax, dword ptr [ecx]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 83e9bf: mov edx, dword ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 83e9c3: mov dword ptr [esp + 0x1c], edx
        R.m.w32(((R.eax + R.edi + 0x3) | 0) >>> 0, (R.edx >>> 0)); // 83e9c7: mov dword ptr [eax + edi + 3], edx
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 83e9cb: mov ecx, dword ptr [ecx]
        R.m.w32(((R.ecx + R.edi + 0x7) | 0) >>> 0, 0x0); // 83e9cd: mov dword ptr [ecx + edi + 7], 0
        R.ecx = (0x3e8) | 0; // 83e9d5: mov ecx, 0x3e8
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 83e9da: cmp edx, ecx
        if (!R.cLE) { pc = 0x83e9e2; continue; } // 83e9dc: jg 0x83e9e2
        pc = 0x83e9de; continue;
      case 0x83e9de:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 83e9de: mov dword ptr [esp + 0x1c], ecx
        pc = 0x83e9e2; continue;
      case 0x83e9e2:
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 83e9e2: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[2] / R.st[0]; // 83e9e6: fdivr st(2)
        R.st[0] = 1.25 - R.st[0]; // 83e9e8: fsubr qword ptr [0x968928]
        R.fcom(R.st[0], 1.0); R.fpop(); // 83e9ee: fcomp qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 83e9f4: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 83e9f6: test ah, 0x41
        if (!R.zf) { pc = 0x83ea03; continue; } // 83e9f9: jne 0x83ea03
        pc = 0x83e9fb; continue;
      case 0x83e9fb:
        R.fpush(1.0); // 83e9fb: fld qword ptr [0x967890]
        pc = 0x83ea30; continue; // 83ea01: jmp 0x83ea30
      case 0x83ea03:
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 83ea03: cmp edx, ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 83ea05: mov dword ptr [esp + 0x1c], edx
        if (!R.cLE) { pc = 0x83ea0f; continue; } // 83ea09: jg 0x83ea0f
        pc = 0x83ea0b; continue;
      case 0x83ea0b:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 83ea0b: mov dword ptr [esp + 0x1c], ecx
        pc = 0x83ea0f; continue;
      case 0x83ea0f:
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 83ea0f: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[2] / R.st[0]; // 83ea13: fdivr st(2)
        R.st[0] = 1.25 - R.st[0]; // 83ea15: fsubr qword ptr [0x968928]
        R.fcom(R.st[0], 0.5); // 83ea1b: fcom qword ptr [0x968968]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 83ea21: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 83ea23: test ah, 1
        if (R.zf) { pc = 0x83ea30; continue; } // 83ea26: je 0x83ea30
        pc = 0x83ea28; continue;
      case 0x83ea28:
        R.fpop(); // 83ea28: fstp st(0)
        R.fpush(0.5); // 83ea2a: fld qword ptr [0x968968]
        pc = 0x83ea30; continue;
      case 0x83ea30:
        R.edx = (R.m.u32(((R.esp + 0x8b8) | 0) >>> 0)) | 0; // 83ea30: mov edx, dword ptr [esp + 0x8b8]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 83ea37: mov eax, dword ptr [edx]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edi + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83ea39: mov cl, byte ptr [eax + edi + 0x24]
        R.esi = (((R.eax + R.edi) | 0)) | 0; // 83ea3d: lea esi, [eax + edi]
        R.ecx = (R.shr((R.ecx >>> 0), 0x1, 32)) | 0; // 83ea40: shr ecx, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0xf, 32)) | 0; // 83ea42: and ecx, 0xf
        R.eax = (((R.ecx + -0x1) | 0)) | 0; // 83ea45: lea eax, [ecx - 1]
        R.sub((R.eax >>> 0), 0x4, 32); // 83ea48: cmp eax, 4
        if (!R.cBE) { pc = 0x83eb0b; continue; } // 83ea4b: ja 0x83eb0b
        pc = 0x83ea51; continue;
      case 0x83ea51:
        pc = [0x83ea58, 0x83ea8c, 0x83eab8, 0x83eaec, 0x83eaec][R.eax >>> 0]; continue; // 83ea51: jmp dword ptr [eax*4 + 0x83f360]
      case 0x83ea58:
        R.edx = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 83ea58: movsx edx, word ptr [ebp + 0x80]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 83ea5f: mov dword ptr [esp + 0x24], edx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 83ea63: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * R.st[1]; // 83ea67: fmul st(1)
        { const t = R.st[0]; R.st[0] = R.st[2]; R.st[2] = t; } // 83ea69: fxch st(2)
        R.st[0] = R.st[0] * 2.5; // 83ea6b: fmul qword ptr [0x968e18]
        R.st[2] = R.st[2] + R.st[0]; R.fpop(); // 83ea71: faddp st(2)
        { const t = R.st[0]; R.st[0] = R.st[2]; R.st[2] = t; } // 83ea73: fxch st(2)
        R.st[0] = R.st[0] * 2.5; // 83ea75: fmul qword ptr [0x968e18]
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 83ea7b: fsubp st(1)
        R.ftol(); // 83ea7d: call 0x945640
        R.fpop(); // 83ea82: fstp st(0)
        R.m.w32(((R.esi + 0xb) | 0) >>> 0, (R.eax >>> 0)); // 83ea84: mov dword ptr [esi + 0xb], eax
        pc = 0x83ebe9; continue; // 83ea87: jmp 0x83ebe9
      case 0x83ea8c:
        R.eax = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 83ea8c: movsx eax, word ptr [ebp + 0x80]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 83ea93: mov dword ptr [esp + 0x24], eax
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 83ea97: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * R.st[1]; // 83ea9b: fmul st(1)
        { const t = R.st[0]; R.st[0] = R.st[2]; R.st[2] = t; } // 83ea9d: fxch st(2)
        R.st[0] = R.st[0] + R.st[0]; // 83ea9f: fadd st(0), st(0)
        R.st[2] = R.st[2] + R.st[0]; R.fpop(); // 83eaa1: faddp st(2)
        { const t = R.st[0]; R.st[0] = R.st[2]; R.st[2] = t; } // 83eaa3: fxch st(2)
        R.st[0] = R.st[0] + R.st[0]; // 83eaa5: fadd st(0), st(0)
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 83eaa7: fsubp st(1)
        R.ftol(); // 83eaa9: call 0x945640
        R.fpop(); // 83eaae: fstp st(0)
        R.m.w32(((R.esi + 0xb) | 0) >>> 0, (R.eax >>> 0)); // 83eab0: mov dword ptr [esi + 0xb], eax
        pc = 0x83ebe9; continue; // 83eab3: jmp 0x83ebe9
      case 0x83eab8:
        R.ecx = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 83eab8: movsx ecx, word ptr [ebp + 0x80]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 83eabf: mov dword ptr [esp + 0x24], ecx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 83eac3: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * R.st[1]; // 83eac7: fmul st(1)
        { const t = R.st[0]; R.st[0] = R.st[2]; R.st[2] = t; } // 83eac9: fxch st(2)
        R.st[0] = R.st[0] * 1.8; // 83eacb: fmul qword ptr [0x96d640]
        R.st[2] = R.st[2] + R.st[0]; R.fpop(); // 83ead1: faddp st(2)
        { const t = R.st[0]; R.st[0] = R.st[2]; R.st[2] = t; } // 83ead3: fxch st(2)
        R.st[0] = R.st[0] * 1.8; // 83ead5: fmul qword ptr [0x96d640]
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 83eadb: fsubp st(1)
        R.ftol(); // 83eadd: call 0x945640
        R.fpop(); // 83eae2: fstp st(0)
        R.m.w32(((R.esi + 0xb) | 0) >>> 0, (R.eax >>> 0)); // 83eae4: mov dword ptr [esi + 0xb], eax
        pc = 0x83ebe9; continue; // 83eae7: jmp 0x83ebe9
      case 0x83eaec:
        R.fpop(); // 83eaec: fstp st(0)
        R.st[0] = R.st[0] * 0.8; // 83eaee: fmul qword ptr [0x9689b0]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 83eaf4: fxch st(1)
        R.st[0] = R.st[0] * 0.8; // 83eaf6: fmul qword ptr [0x9689b0]
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 83eafc: fsubp st(1)
        R.ftol(); // 83eafe: call 0x945640
        R.m.w32(((R.esi + 0xb) | 0) >>> 0, (R.eax >>> 0)); // 83eb03: mov dword ptr [esi + 0xb], eax
        pc = 0x83ebe9; continue; // 83eb06: jmp 0x83ebe9
      case 0x83eb0b:
        R.fpop(); // 83eb0b: fstp st(0)
        R.st[0] = R.st[0] * 0.5; // 83eb0d: fmul qword ptr [0x968968]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 83eb13: fxch st(1)
        R.st[0] = R.st[0] * 0.5; // 83eb15: fmul qword ptr [0x968968]
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 83eb1b: fsubp st(1)
        R.ftol(); // 83eb1d: call 0x945640
        R.m.w32(((R.esi + 0xb) | 0) >>> 0, (R.eax >>> 0)); // 83eb22: mov dword ptr [esi + 0xb], eax
        pc = 0x83ebe9; continue; // 83eb25: jmp 0x83ebe9
      case 0x83eb2a:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 83eb2a: mov eax, dword ptr [esp + 0x14]
        R.m.w32(((R.esi + 0x3) | 0) >>> 0, (R.eax >>> 0)); // 83eb2e: mov dword ptr [esi + 3], eax
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 83eb31: mov eax, dword ptr [ecx]
        R.m.w32(((R.eax + R.edi + 0xf) | 0) >>> 0, (R.edx >>> 0)); // 83eb33: mov dword ptr [eax + edi + 0xf], edx
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 83eb37: mov edx, dword ptr [ecx]
        R.m.w32(((R.edx + R.edi + 0x7) | 0) >>> 0, 0x0); // 83eb39: mov dword ptr [edx + edi + 7], 0
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 83eb41: mov eax, dword ptr [ecx]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edi + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83eb43: mov cl, byte ptr [eax + edi + 0x24]
        R.esi = (((R.eax + R.edi) | 0)) | 0; // 83eb47: lea esi, [eax + edi]
        R.ecx = (R.shr((R.ecx >>> 0), 0x1, 32)) | 0; // 83eb4a: shr ecx, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0xf, 32)) | 0; // 83eb4c: and ecx, 0xf
        R.eax = (((R.ecx + -0x1) | 0)) | 0; // 83eb4f: lea eax, [ecx - 1]
        R.sub((R.eax >>> 0), 0x4, 32); // 83eb52: cmp eax, 4
        if (!R.cBE) { pc = 0x83ebbd; continue; } // 83eb55: ja 0x83ebbd
        pc = 0x83eb57; continue;
      case 0x83eb57:
        pc = [0x83eb5e, 0x83eb7b, 0x83eb94, 0x83ebb1, 0x83ebb1][R.eax >>> 0]; continue; // 83eb57: jmp dword ptr [eax*4 + 0x83f374]
      case 0x83eb5e:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 83eb5e: fild dword ptr [esp + 0x14]
        R.edx = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 83eb62: movsx edx, word ptr [ebp + 0x80]
        R.st[0] = R.st[0] * 2.5; // 83eb69: fmul qword ptr [0x968e18]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 83eb6f: mov dword ptr [esp + 0x24], edx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 83eb73: fild dword ptr [esp + 0x24]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 83eb77: faddp st(1)
        pc = 0x83ebc7; continue; // 83eb79: jmp 0x83ebc7
      case 0x83eb7b:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 83eb7b: fild dword ptr [esp + 0x14]
        R.eax = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 83eb7f: movsx eax, word ptr [ebp + 0x80]
        R.st[0] = R.st[0] + R.st[0]; // 83eb86: fadd st(0), st(0)
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 83eb88: mov dword ptr [esp + 0x24], eax
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 83eb8c: fild dword ptr [esp + 0x24]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 83eb90: faddp st(1)
        pc = 0x83ebc7; continue; // 83eb92: jmp 0x83ebc7
      case 0x83eb94:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 83eb94: fild dword ptr [esp + 0x14]
        R.ecx = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 83eb98: movsx ecx, word ptr [ebp + 0x80]
        R.st[0] = R.st[0] * 1.8; // 83eb9f: fmul qword ptr [0x96d640]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 83eba5: mov dword ptr [esp + 0x24], ecx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 83eba9: fild dword ptr [esp + 0x24]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 83ebad: faddp st(1)
        pc = 0x83ebc7; continue; // 83ebaf: jmp 0x83ebc7
      case 0x83ebb1:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 83ebb1: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.8; // 83ebb5: fmul qword ptr [0x9689b0]
        pc = 0x83ebc7; continue; // 83ebbb: jmp 0x83ebc7
      case 0x83ebbd:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 83ebbd: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.5; // 83ebc1: fmul qword ptr [0x968968]
        pc = 0x83ebc7; continue;
      case 0x83ebc7:
        R.ftol(); // 83ebc7: call 0x945640
        R.edx = (R.m.u32(((R.esp + 0x8b8) | 0) >>> 0)) | 0; // 83ebcc: mov edx, dword ptr [esp + 0x8b8]
        R.m.w32(((R.esi + 0xb) | 0) >>> 0, (R.eax >>> 0)); // 83ebd3: mov dword ptr [esi + 0xb], eax
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 83ebd6: mov eax, dword ptr [edx]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 83ebd8: add eax, edi
        R.logic(R.m.u8(((R.eax + 0x1) | 0) >>> 0) & 0x1, 8); // 83ebda: test byte ptr [eax + 1], 1
        if (R.zf) { pc = 0x83ebe9; continue; } // 83ebde: je 0x83ebe9
        pc = 0x83ebe0; continue;
      case 0x83ebe0:
        R.ecx = (R.m.u32(((R.eax + 0xb) | 0) >>> 0)) | 0; // 83ebe0: mov ecx, dword ptr [eax + 0xb]
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 83ebe3: lea ecx, [ecx + ecx*2]
        R.m.w32(((R.eax + 0xb) | 0) >>> 0, (R.ecx >>> 0)); // 83ebe6: mov dword ptr [eax + 0xb], ecx
        pc = 0x83ebe9; continue;
      case 0x83ebe9:
        R.eax = (R.m.u32(((R.esp + 0x78) | 0) >>> 0)) | 0; // 83ebe9: mov eax, dword ptr [esp + 0x78]
        R.edi = (R.add((R.edi >>> 0), 0x25, 32)) | 0; // 83ebed: add edi, 0x25
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 83ebf0: dec eax
        R.m.w32(((R.esp + 0x78) | 0) >>> 0, (R.eax >>> 0)); // 83ebf1: mov dword ptr [esp + 0x78], eax
        if (!R.zf) { pc = 0x83e679; continue; } // 83ebf5: jne 0x83e679
        pc = 0x83ebfb; continue;
      case 0x83ebfb:
        R.eax = (R.m.u32(((R.ebp + 0xd3) | 0) >>> 0)) | 0; // 83ebfb: mov eax, dword ptr [ebp + 0xd3]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 83ec01: mov byte ptr [esp + 0x13], 0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83ec06: test eax, eax
        if (R.zf) { pc = 0x83ec33; continue; } // 83ec08: je 0x83ec33
        pc = 0x83ec0a; continue;
      case 0x83ec0a:
        R.edi = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 83ec0a: mov edi, dword ptr [esp + 0x5c]
        R.push(0x0); // 83ec0e: push 0
        R.push(0x1); // 83ec10: push 1
        R.push((R.eax >>> 0)); // 83ec12: push eax
        R.push((R.ebp >>> 0)); // 83ec13: push ebp
        R.ecx = ((R.edi >>> 0)) | 0; // 83ec14: mov ecx, edi
        R.call(0x849ce0, { n: 4, thisEcx: true, calleeClean: true }); // 83ec16: call 0x849ce0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83ec1b: test eax, eax
        if (!R.zf) { pc = 0x83ec37; continue; } // 83ec1d: jne 0x83ec37
        pc = 0x83ec1f; continue;
      case 0x83ec1f:
        R.edx = (R.m.u32(((R.ebp + 0xd3) | 0) >>> 0)) | 0; // 83ec1f: mov edx, dword ptr [ebp + 0xd3]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1); // 83ec25: mov byte ptr [esp + 0x13], 1
        R.m.w32(((R.esp + 0xe4) | 0) >>> 0, (R.edx >>> 0)); // 83ec2a: mov dword ptr [esp + 0xe4], edx
        pc = 0x83ec37; continue; // 83ec31: jmp 0x83ec37
      case 0x83ec33:
        R.edi = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 83ec33: mov edi, dword ptr [esp + 0x5c]
        pc = 0x83ec37; continue;
      case 0x83ec37:
        R.esi = (((R.ebp + 0x19f) | 0)) | 0; // 83ec37: lea esi, [ebp + 0x19f]
        R.ebx = (0x5) | 0; // 83ec3d: mov ebx, 5
        pc = 0x83ec42; continue;
      case 0x83ec42:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 83ec42: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83ec44: test eax, eax
        if (R.zf) { pc = 0x83ec6f; continue; } // 83ec46: je 0x83ec6f
        pc = 0x83ec48; continue;
      case 0x83ec48:
        R.push(0x0); // 83ec48: push 0
        R.push(0x1); // 83ec4a: push 1
        R.push((R.eax >>> 0)); // 83ec4c: push eax
        R.push((R.ebp >>> 0)); // 83ec4d: push ebp
        R.ecx = ((R.edi >>> 0)) | 0; // 83ec4e: mov ecx, edi
        R.call(0x849ce0, { n: 4, thisEcx: true, calleeClean: true }); // 83ec50: call 0x849ce0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83ec55: test eax, eax
        if (!R.zf) { pc = 0x83ec6f; continue; } // 83ec57: jne 0x83ec6f
        pc = 0x83ec59; continue;
      case 0x83ec59:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83ec59: mov al, byte ptr [esp + 0x13]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 83ec5d: mov edx, dword ptr [esi]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83ec5f: movsx ecx, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 83ec62: inc al
        R.m.w32(((R.esp + R.ecx * 4 + 0xe4) | 0) >>> 0, (R.edx >>> 0)); // 83ec64: mov dword ptr [esp + ecx*4 + 0xe4], edx
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 83ec6b: mov byte ptr [esp + 0x13], al
        pc = 0x83ec6f; continue;
      case 0x83ec6f:
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 83ec6f: add esi, 4
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 83ec72: dec ebx
        if (!R.zf) { pc = 0x83ec42; continue; } // 83ec73: jne 0x83ec42
        pc = 0x83ec75; continue;
      case 0x83ec75:
        R.esi = (((R.ebp + 0x1cf) | 0)) | 0; // 83ec75: lea esi, [ebp + 0x1cf]
        R.ebx = (0x3) | 0; // 83ec7b: mov ebx, 3
        pc = 0x83ec80; continue;
      case 0x83ec80:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 83ec80: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83ec82: test eax, eax
        if (R.zf) { pc = 0x83ecad; continue; } // 83ec84: je 0x83ecad
        pc = 0x83ec86; continue;
      case 0x83ec86:
        R.push(0x0); // 83ec86: push 0
        R.push(0x1); // 83ec88: push 1
        R.push((R.eax >>> 0)); // 83ec8a: push eax
        R.push((R.ebp >>> 0)); // 83ec8b: push ebp
        R.ecx = ((R.edi >>> 0)) | 0; // 83ec8c: mov ecx, edi
        R.call(0x849ce0, { n: 4, thisEcx: true, calleeClean: true }); // 83ec8e: call 0x849ce0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83ec93: test eax, eax
        if (!R.zf) { pc = 0x83ecad; continue; } // 83ec95: jne 0x83ecad
        pc = 0x83ec97; continue;
      case 0x83ec97:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83ec97: mov al, byte ptr [esp + 0x13]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 83ec9b: mov edx, dword ptr [esi]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83ec9d: movsx ecx, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 83eca0: inc al
        R.m.w32(((R.esp + R.ecx * 4 + 0xe4) | 0) >>> 0, (R.edx >>> 0)); // 83eca2: mov dword ptr [esp + ecx*4 + 0xe4], edx
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 83eca9: mov byte ptr [esp + 0x13], al
        pc = 0x83ecad; continue;
      case 0x83ecad:
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 83ecad: add esi, 4
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 83ecb0: dec ebx
        if (!R.zf) { pc = 0x83ec80; continue; } // 83ecb1: jne 0x83ec80
        pc = 0x83ecb3; continue;
      case 0x83ecb3:
        R.esi = (((R.ebp + 0x1b3) | 0)) | 0; // 83ecb3: lea esi, [ebp + 0x1b3]
        R.ebx = (0x7) | 0; // 83ecb9: mov ebx, 7
        pc = 0x83ecbe; continue;
      case 0x83ecbe:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 83ecbe: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83ecc0: test eax, eax
        if (R.zf) { pc = 0x83eceb; continue; } // 83ecc2: je 0x83eceb
        pc = 0x83ecc4; continue;
      case 0x83ecc4:
        R.push(0x0); // 83ecc4: push 0
        R.push(0x1); // 83ecc6: push 1
        R.push((R.eax >>> 0)); // 83ecc8: push eax
        R.push((R.ebp >>> 0)); // 83ecc9: push ebp
        R.ecx = ((R.edi >>> 0)) | 0; // 83ecca: mov ecx, edi
        R.call(0x849ce0, { n: 4, thisEcx: true, calleeClean: true }); // 83eccc: call 0x849ce0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83ecd1: test eax, eax
        if (!R.zf) { pc = 0x83eceb; continue; } // 83ecd3: jne 0x83eceb
        pc = 0x83ecd5; continue;
      case 0x83ecd5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83ecd5: mov al, byte ptr [esp + 0x13]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 83ecd9: mov edx, dword ptr [esi]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83ecdb: movsx ecx, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 83ecde: inc al
        R.m.w32(((R.esp + R.ecx * 4 + 0xe4) | 0) >>> 0, (R.edx >>> 0)); // 83ece0: mov dword ptr [esp + ecx*4 + 0xe4], edx
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 83ece7: mov byte ptr [esp + 0x13], al
        pc = 0x83eceb; continue;
      case 0x83eceb:
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 83eceb: add esi, 4
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 83ecee: dec ebx
        if (!R.zf) { pc = 0x83ecbe; continue; } // 83ecef: jne 0x83ecbe
        pc = 0x83ecf1; continue;
      case 0x83ecf1:
        R.eax = (0x66666667) | 0; // 83ecf1: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt(((R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 83ecf6: imul dword ptr [esp + 0x64]
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 83ecfa: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 83ecfc: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 83ecfe: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 83ed01: add edx, eax
        R.sub((R.edx >>> 0), 0x1388, 32); // 83ed03: cmp edx, 0x1388
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 83ed09: mov dword ptr [esp + 0x14], edx
        if (R.cL) { pc = 0x83ed17; continue; } // 83ed0d: jl 0x83ed17
        pc = 0x83ed0f; continue;
      case 0x83ed0f:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x1388); // 83ed0f: mov dword ptr [esp + 0x14], 0x1388
        pc = 0x83ed17; continue;
      case 0x83ed17:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 83ed17: xor esi, esi
        R.m.w32(((R.esp + 0x68) | 0) >>> 0, 0x28); // 83ed19: mov dword ptr [esp + 0x68], 0x28
        pc = 0x83ed21; continue;
      case 0x83ed21:
        R.edi = (R.m.u32(((R.esp + 0x8b8) | 0) >>> 0)) | 0; // 83ed21: mov edi, dword ptr [esp + 0x8b8]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 83ed28: mov ecx, dword ptr [edi]
        R.eax = (((R.ecx + R.esi) | 0)) | 0; // 83ed2a: lea eax, [ecx + esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83ed2d: mov cl, byte ptr [ecx + esi]
        R.sub(((R.ecx >>> 0) & 0xff), 0xb, 8); // 83ed30: cmp cl, 0xb
        if (R.zf) { pc = 0x83f30f; continue; } // 83ed33: je 0x83f30f
        pc = 0x83ed39; continue;
      case 0x83ed39:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83ed39: mov dl, byte ptr [eax + 0x24]
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 83ed3c: fild dword ptr [esp + 0x14]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 83ed40: and dl, 0xfe
        R.m.w8(((R.eax + 0x24) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 83ed43: mov byte ptr [eax + 0x24], dl
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 83ed46: mov edx, dword ptr [edi]
        R.st[0] = R.st[0] * 2.5; // 83ed48: fmul qword ptr [0x968e18]
        R.m.w32(((R.edx + R.esi + 0x7) | 0) >>> 0, 0x0); // 83ed4e: mov dword ptr [edx + esi + 7], 0
        R.ftol(); // 83ed56: call 0x945640
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 83ed5b: mov ecx, dword ptr [edi]
        R.m.w32(((R.ecx + R.esi + 0xb) | 0) >>> 0, (R.eax >>> 0)); // 83ed5d: mov dword ptr [ecx + esi + 0xb], eax
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 83ed61: mov edx, dword ptr [edi]
        R.ecx = (R.m.u32(((R.edx + R.esi + 0x17) | 0) >>> 0)) | 0; // 83ed63: mov ecx, dword ptr [edx + esi + 0x17]
        R.eax = (((R.edx + R.esi) | 0)) | 0; // 83ed67: lea eax, [edx + esi]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 83ed6a: cmp ecx, -1
        if (!R.zf) { pc = 0x83f30f; continue; } // 83ed6d: jne 0x83f30f
        pc = 0x83ed73; continue;
      case 0x83ed73:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 83ed73: mov ecx, dword ptr [esp + 0x14]
        R.m.w32(((R.eax + 0x3) | 0) >>> 0, (R.ecx >>> 0)); // 83ed77: mov dword ptr [eax + 3], ecx
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 83ed7a: mov edx, dword ptr [edi]
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 83ed7c: add edx, esi
        R.eax = (((R.m.u8(((R.edx) | 0) >>> 0)) << 24 >> 24)) | 0; // 83ed7e: movsx eax, byte ptr [edx]
        R.eax = (R.add((R.eax >>> 0), 0xfffffffa, 32)) | 0; // 83ed81: add eax, -6
        R.sub((R.eax >>> 0), 0x4, 32); // 83ed84: cmp eax, 4
        if (!R.cBE) { pc = 0x83f30f; continue; } // 83ed87: ja 0x83f30f
        pc = 0x83ed8d; continue;
      case 0x83ed8d:
        pc = [0x83ed94, 0x83eea0, 0x83efb0, 0x83f0c0, 0x83f1da][R.eax >>> 0]; continue; // 83ed8d: jmp dword ptr [eax*4 + 0x83f388]
      case 0x83ed94:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83ed94: mov bl, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 83ed98: xor al, al
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 83ed9a: test bl, bl
        if (R.cLE) { pc = 0x83f30f; continue; } // 83ed9c: jle 0x83f30f
        pc = 0x83eda2; continue;
      case 0x83eda2:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83eda2: movsx ecx, al
        R.ecx = (R.m.u32(((R.esp + R.ecx * 4 + 0xe4) | 0) >>> 0)) | 0; // 83eda5: mov ecx, dword ptr [esp + ecx*4 + 0xe4]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83edac: mov cl, byte ptr [ecx + 0x3d]
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 83edaf: cmp cl, 6
        if (R.zf) { pc = 0x83edc4; continue; } // 83edb2: je 0x83edc4
        pc = 0x83edb4; continue;
      case 0x83edb4:
        R.sub(((R.ecx >>> 0) & 0xff), 0xd, 8); // 83edb4: cmp cl, 0xd
        if (R.zf) { pc = 0x83edc4; continue; } // 83edb7: je 0x83edc4
        pc = 0x83edb9; continue;
      case 0x83edb9:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 83edb9: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 83edbb: cmp al, bl
        if (R.cL) { pc = 0x83eda2; continue; } // 83edbd: jl 0x83eda2
        pc = 0x83edbf; continue;
      case 0x83edbf:
        pc = 0x83f30f; continue; // 83edbf: jmp 0x83f30f
      case 0x83edc4:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83edc4: movsx eax, al
        R.edi = (R.m.u32(((R.esp + R.eax * 4 + 0xe4) | 0) >>> 0)) | 0; // 83edc7: mov edi, dword ptr [esp + eax*4 + 0xe4]
        R.push(0x0); // 83edce: push 0
        R.eax = (((R.esp + R.eax * 4 + 0xe8) | 0)) | 0; // 83edd0: lea eax, [esp + eax*4 + 0xe8]
        R.push(0x0); // 83edd7: push 0
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 83edd9: mov ecx, dword ptr [edi]
        R.push(0x1); // 83eddb: push 1
        R.push(0x1); // 83eddd: push 1
        R.push((R.ebp >>> 0)); // 83eddf: push ebp
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 83ede0: mov dword ptr [esp + 0x44], eax
        R.m.w32(((R.edx + 0x13) | 0) >>> 0, (R.ecx >>> 0)); // 83ede4: mov dword ptr [edx + 0x13], ecx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 83ede7: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 83edec: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83edef: test eax, eax
        if (R.zf) { pc = 0x83ee07; continue; } // 83edf1: je 0x83ee07
        pc = 0x83edf3; continue;
      case 0x83edf3:
        R.edx = (R.m.u32(((R.esp + 0x8b8) | 0) >>> 0)) | 0; // 83edf3: mov edx, dword ptr [esp + 0x8b8]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 83edfa: mov eax, dword ptr [edx]
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 83edfc: mov edx, dword ptr [esp + 0x2c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83ee00: mov cl, byte ptr [eax + esi]
        R.push((R.ecx >>> 0)); // 83ee03: push ecx
        R.push((R.edx >>> 0)); // 83ee04: push edx
        pc = 0x83ee1b; continue; // 83ee05: jmp 0x83ee1b
      case 0x83ee07:
        R.eax = (R.m.u32(((R.esp + 0x8b8) | 0) >>> 0)) | 0; // 83ee07: mov eax, dword ptr [esp + 0x8b8]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83ee0e: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 83ee10: mov eax, dword ptr [ebp + 0xcf]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83ee16: mov dl, byte ptr [ecx + esi]
        R.push((R.edx >>> 0)); // 83ee19: push edx
        R.push((R.eax >>> 0)); // 83ee1a: push eax
        pc = 0x83ee1b; continue;
      case 0x83ee1b:
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 83ee1b: mov ecx, dword ptr [0xb67a44]
        R.push((R.ebp >>> 0)); // 83ee21: push ebp
        R.push((R.edi >>> 0)); // 83ee22: push edi
        R.call(0x69d1b0, { n: 4, thisEcx: false, calleeClean: true }); // 83ee23: call 0x69d1b0
        R.ebx = ((R.eax >>> 0)) | 0; // 83ee28: mov ebx, eax
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 83ee2a: mov eax, dword ptr [esp + 0x14]
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 83ee2e: cmp ebx, eax
        if (!R.cL) { pc = 0x83f2dc; continue; } // 83ee30: jge 0x83f2dc
        pc = 0x83ee36; continue;
      case 0x83ee36:
        R.eax = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 83ee36: mov eax, dword ptr [esp + 0x60]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83ee3a: test eax, eax
        if (R.zf) { pc = 0x83ee7c; continue; } // 83ee3c: je 0x83ee7c
        pc = 0x83ee3e; continue;
      case 0x83ee3e:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 83ee3e: mov ecx, dword ptr [ebp]
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 83ee41: mov edx, dword ptr [edi]
        R.push((R.ecx >>> 0)); // 83ee43: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 83ee44: mov ecx, dword ptr [0xae1050]
        R.push((R.edx >>> 0)); // 83ee4a: push edx
        R.call(0x4cc9e0, { n: 2, thisEcx: true, calleeClean: true }); // 83ee4b: call 0x4cc9e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83ee50: test eax, eax
        if (!R.zf) { pc = 0x83ee7c; continue; } // 83ee52: jne 0x83ee7c
        pc = 0x83ee54; continue;
      case 0x83ee54:
        R.eax = (R.m.u32(((R.esp + 0x8b8) | 0) >>> 0)) | 0; // 83ee54: mov eax, dword ptr [esp + 0x8b8]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 83ee5b: or ecx, 0xffffffff
        R.push((R.ebp >>> 0)); // 83ee5e: push ebp
        R.push((R.edi >>> 0)); // 83ee5f: push edi
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83ee60: mov edx, dword ptr [eax]
        R.m.w32(((R.edx + R.esi + 0x13) | 0) >>> 0, (R.ecx >>> 0)); // 83ee62: mov dword ptr [edx + esi + 0x13], ecx
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83ee66: mov eax, dword ptr [eax]
        R.m.w32(((R.eax + R.esi + 0xf) | 0) >>> 0, (R.ecx >>> 0)); // 83ee68: mov dword ptr [eax + esi + 0xf], ecx
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 83ee6c: mov ecx, dword ptr [0xb67a44]
        R.call(0x690890, { n: 2, thisEcx: false, calleeClean: true }); // 83ee72: call 0x690890
        pc = 0x83f2f5; continue; // 83ee77: jmp 0x83f2f5
      case 0x83ee7c:
        R.edi = (R.m.u32(((R.esp + 0x8b8) | 0) >>> 0)) | 0; // 83ee7c: mov edi, dword ptr [esp + 0x8b8]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 83ee83: mov edx, dword ptr [esp + 0x14]
        R.edx = (R.sub((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 83ee87: sub edx, ebx
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 83ee89: mov ecx, dword ptr [edi]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 83ee8b: mov dword ptr [esp + 0x24], edx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 83ee8f: fild dword ptr [esp + 0x24]
        R.m.w32(((R.ecx + R.esi + 0xf) | 0) >>> 0, 0xffffffff); // 83ee93: mov dword ptr [ecx + esi + 0xf], 0xffffffff
        pc = 0x83f1c4; continue; // 83ee9b: jmp 0x83f1c4
      case 0x83eea0:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83eea0: mov cl, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 83eea4: xor al, al
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 83eea6: test cl, cl
        if (R.cLE) { pc = 0x83f30f; continue; } // 83eea8: jle 0x83f30f
        pc = 0x83eeae; continue;
      case 0x83eeae:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83eeae: movsx ecx, al
        R.ecx = (R.m.u32(((R.esp + R.ecx * 4 + 0xe4) | 0) >>> 0)) | 0; // 83eeb1: mov ecx, dword ptr [esp + ecx*4 + 0xe4]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83eeb8: mov cl, byte ptr [ecx + 0x3d]
        R.sub(((R.ecx >>> 0) & 0xff), 0x7, 8); // 83eebb: cmp cl, 7
        if (R.zf) { pc = 0x83eed4; continue; } // 83eebe: je 0x83eed4
        pc = 0x83eec0; continue;
      case 0x83eec0:
        R.sub(((R.ecx >>> 0) & 0xff), 0xe, 8); // 83eec0: cmp cl, 0xe
        if (R.zf) { pc = 0x83eed4; continue; } // 83eec3: je 0x83eed4
        pc = 0x83eec5; continue;
      case 0x83eec5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83eec5: mov cl, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 83eec9: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 83eecb: cmp al, cl
        if (R.cL) { pc = 0x83eeae; continue; } // 83eecd: jl 0x83eeae
        pc = 0x83eecf; continue;
      case 0x83eecf:
        pc = 0x83f30f; continue; // 83eecf: jmp 0x83f30f
      case 0x83eed4:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83eed4: movsx eax, al
        R.edi = (R.m.u32(((R.esp + R.eax * 4 + 0xe4) | 0) >>> 0)) | 0; // 83eed7: mov edi, dword ptr [esp + eax*4 + 0xe4]
        R.push(0x0); // 83eede: push 0
        R.eax = (((R.esp + R.eax * 4 + 0xe8) | 0)) | 0; // 83eee0: lea eax, [esp + eax*4 + 0xe8]
        R.push(0x0); // 83eee7: push 0
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 83eee9: mov ecx, dword ptr [edi]
        R.push(0x1); // 83eeeb: push 1
        R.push(0x1); // 83eeed: push 1
        R.push((R.ebp >>> 0)); // 83eeef: push ebp
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 83eef0: mov dword ptr [esp + 0x44], eax
        R.m.w32(((R.edx + 0x13) | 0) >>> 0, (R.ecx >>> 0)); // 83eef4: mov dword ptr [edx + 0x13], ecx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 83eef7: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 83eefc: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83eeff: test eax, eax
        if (R.zf) { pc = 0x83ef17; continue; } // 83ef01: je 0x83ef17
        pc = 0x83ef03; continue;
      case 0x83ef03:
        R.edx = (R.m.u32(((R.esp + 0x8b8) | 0) >>> 0)) | 0; // 83ef03: mov edx, dword ptr [esp + 0x8b8]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 83ef0a: mov eax, dword ptr [edx]
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 83ef0c: mov edx, dword ptr [esp + 0x2c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83ef10: mov cl, byte ptr [eax + esi]
        R.push((R.ecx >>> 0)); // 83ef13: push ecx
        R.push((R.edx >>> 0)); // 83ef14: push edx
        pc = 0x83ef2b; continue; // 83ef15: jmp 0x83ef2b
      case 0x83ef17:
        R.eax = (R.m.u32(((R.esp + 0x8b8) | 0) >>> 0)) | 0; // 83ef17: mov eax, dword ptr [esp + 0x8b8]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83ef1e: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 83ef20: mov eax, dword ptr [ebp + 0xcf]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83ef26: mov dl, byte ptr [ecx + esi]
        R.push((R.edx >>> 0)); // 83ef29: push edx
        R.push((R.eax >>> 0)); // 83ef2a: push eax
        pc = 0x83ef2b; continue;
      case 0x83ef2b:
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 83ef2b: mov ecx, dword ptr [0xb67a44]
        R.push((R.ebp >>> 0)); // 83ef31: push ebp
        R.push((R.edi >>> 0)); // 83ef32: push edi
        R.call(0x69d1b0, { n: 4, thisEcx: false, calleeClean: true }); // 83ef33: call 0x69d1b0
        R.ebx = ((R.eax >>> 0)) | 0; // 83ef38: mov ebx, eax
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 83ef3a: mov eax, dword ptr [esp + 0x14]
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 83ef3e: cmp ebx, eax
        if (!R.cL) { pc = 0x83f2dc; continue; } // 83ef40: jge 0x83f2dc
        pc = 0x83ef46; continue;
      case 0x83ef46:
        R.eax = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 83ef46: mov eax, dword ptr [esp + 0x60]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83ef4a: test eax, eax
        if (R.zf) { pc = 0x83ef8c; continue; } // 83ef4c: je 0x83ef8c
        pc = 0x83ef4e; continue;
      case 0x83ef4e:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 83ef4e: mov ecx, dword ptr [ebp]
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 83ef51: mov edx, dword ptr [edi]
        R.push((R.ecx >>> 0)); // 83ef53: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 83ef54: mov ecx, dword ptr [0xae1050]
        R.push((R.edx >>> 0)); // 83ef5a: push edx
        R.call(0x4cc9e0, { n: 2, thisEcx: true, calleeClean: true }); // 83ef5b: call 0x4cc9e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83ef60: test eax, eax
        if (!R.zf) { pc = 0x83ef8c; continue; } // 83ef62: jne 0x83ef8c
        pc = 0x83ef64; continue;
      case 0x83ef64:
        R.eax = (R.m.u32(((R.esp + 0x8b8) | 0) >>> 0)) | 0; // 83ef64: mov eax, dword ptr [esp + 0x8b8]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 83ef6b: or ecx, 0xffffffff
        R.push((R.ebp >>> 0)); // 83ef6e: push ebp
        R.push((R.edi >>> 0)); // 83ef6f: push edi
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83ef70: mov edx, dword ptr [eax]
        R.m.w32(((R.edx + R.esi + 0x13) | 0) >>> 0, (R.ecx >>> 0)); // 83ef72: mov dword ptr [edx + esi + 0x13], ecx
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83ef76: mov eax, dword ptr [eax]
        R.m.w32(((R.eax + R.esi + 0xf) | 0) >>> 0, (R.ecx >>> 0)); // 83ef78: mov dword ptr [eax + esi + 0xf], ecx
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 83ef7c: mov ecx, dword ptr [0xb67a44]
        R.call(0x690890, { n: 2, thisEcx: false, calleeClean: true }); // 83ef82: call 0x690890
        pc = 0x83f2f5; continue; // 83ef87: jmp 0x83f2f5
      case 0x83ef8c:
        R.edi = (R.m.u32(((R.esp + 0x8b8) | 0) >>> 0)) | 0; // 83ef8c: mov edi, dword ptr [esp + 0x8b8]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 83ef93: mov edx, dword ptr [esp + 0x14]
        R.edx = (R.sub((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 83ef97: sub edx, ebx
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 83ef99: mov ecx, dword ptr [edi]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 83ef9b: mov dword ptr [esp + 0x24], edx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 83ef9f: fild dword ptr [esp + 0x24]
        R.m.w32(((R.ecx + R.esi + 0xf) | 0) >>> 0, 0xffffffff); // 83efa3: mov dword ptr [ecx + esi + 0xf], 0xffffffff
        pc = 0x83f1c4; continue; // 83efab: jmp 0x83f1c4
      case 0x83efb0:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83efb0: mov cl, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 83efb4: xor al, al
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 83efb6: test cl, cl
        if (R.cLE) { pc = 0x83f30f; continue; } // 83efb8: jle 0x83f30f
        pc = 0x83efbe; continue;
      case 0x83efbe:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83efbe: movsx ecx, al
        R.ecx = (R.m.u32(((R.esp + R.ecx * 4 + 0xe4) | 0) >>> 0)) | 0; // 83efc1: mov ecx, dword ptr [esp + ecx*4 + 0xe4]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83efc8: mov cl, byte ptr [ecx + 0x3d]
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 83efcb: cmp cl, 8
        if (R.zf) { pc = 0x83efe4; continue; } // 83efce: je 0x83efe4
        pc = 0x83efd0; continue;
      case 0x83efd0:
        R.sub(((R.ecx >>> 0) & 0xff), 0xf, 8); // 83efd0: cmp cl, 0xf
        if (R.zf) { pc = 0x83efe4; continue; } // 83efd3: je 0x83efe4
        pc = 0x83efd5; continue;
      case 0x83efd5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83efd5: mov cl, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 83efd9: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 83efdb: cmp al, cl
        if (R.cL) { pc = 0x83efbe; continue; } // 83efdd: jl 0x83efbe
        pc = 0x83efdf; continue;
      case 0x83efdf:
        pc = 0x83f30f; continue; // 83efdf: jmp 0x83f30f
      case 0x83efe4:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83efe4: movsx eax, al
        R.edi = (R.m.u32(((R.esp + R.eax * 4 + 0xe4) | 0) >>> 0)) | 0; // 83efe7: mov edi, dword ptr [esp + eax*4 + 0xe4]
        R.push(0x0); // 83efee: push 0
        R.eax = (((R.esp + R.eax * 4 + 0xe8) | 0)) | 0; // 83eff0: lea eax, [esp + eax*4 + 0xe8]
        R.push(0x0); // 83eff7: push 0
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 83eff9: mov ecx, dword ptr [edi]
        R.push(0x1); // 83effb: push 1
        R.push(0x1); // 83effd: push 1
        R.push((R.ebp >>> 0)); // 83efff: push ebp
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 83f000: mov dword ptr [esp + 0x44], eax
        R.m.w32(((R.edx + 0x13) | 0) >>> 0, (R.ecx >>> 0)); // 83f004: mov dword ptr [edx + 0x13], ecx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 83f007: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 83f00c: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83f00f: test eax, eax
        if (R.zf) { pc = 0x83f027; continue; } // 83f011: je 0x83f027
        pc = 0x83f013; continue;
      case 0x83f013:
        R.edx = (R.m.u32(((R.esp + 0x8b8) | 0) >>> 0)) | 0; // 83f013: mov edx, dword ptr [esp + 0x8b8]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 83f01a: mov eax, dword ptr [edx]
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 83f01c: mov edx, dword ptr [esp + 0x2c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83f020: mov cl, byte ptr [eax + esi]
        R.push((R.ecx >>> 0)); // 83f023: push ecx
        R.push((R.edx >>> 0)); // 83f024: push edx
        pc = 0x83f03b; continue; // 83f025: jmp 0x83f03b
      case 0x83f027:
        R.eax = (R.m.u32(((R.esp + 0x8b8) | 0) >>> 0)) | 0; // 83f027: mov eax, dword ptr [esp + 0x8b8]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83f02e: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 83f030: mov eax, dword ptr [ebp + 0xcf]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83f036: mov dl, byte ptr [ecx + esi]
        R.push((R.edx >>> 0)); // 83f039: push edx
        R.push((R.eax >>> 0)); // 83f03a: push eax
        pc = 0x83f03b; continue;
      case 0x83f03b:
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 83f03b: mov ecx, dword ptr [0xb67a44]
        R.push((R.ebp >>> 0)); // 83f041: push ebp
        R.push((R.edi >>> 0)); // 83f042: push edi
        R.call(0x69d1b0, { n: 4, thisEcx: false, calleeClean: true }); // 83f043: call 0x69d1b0
        R.ebx = ((R.eax >>> 0)) | 0; // 83f048: mov ebx, eax
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 83f04a: mov eax, dword ptr [esp + 0x14]
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 83f04e: cmp ebx, eax
        if (!R.cL) { pc = 0x83f2dc; continue; } // 83f050: jge 0x83f2dc
        pc = 0x83f056; continue;
      case 0x83f056:
        R.eax = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 83f056: mov eax, dword ptr [esp + 0x60]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83f05a: test eax, eax
        if (R.zf) { pc = 0x83f09c; continue; } // 83f05c: je 0x83f09c
        pc = 0x83f05e; continue;
      case 0x83f05e:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 83f05e: mov ecx, dword ptr [ebp]
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 83f061: mov edx, dword ptr [edi]
        R.push((R.ecx >>> 0)); // 83f063: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 83f064: mov ecx, dword ptr [0xae1050]
        R.push((R.edx >>> 0)); // 83f06a: push edx
        R.call(0x4cc9e0, { n: 2, thisEcx: true, calleeClean: true }); // 83f06b: call 0x4cc9e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83f070: test eax, eax
        if (!R.zf) { pc = 0x83f09c; continue; } // 83f072: jne 0x83f09c
        pc = 0x83f074; continue;
      case 0x83f074:
        R.eax = (R.m.u32(((R.esp + 0x8b8) | 0) >>> 0)) | 0; // 83f074: mov eax, dword ptr [esp + 0x8b8]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 83f07b: or ecx, 0xffffffff
        R.push((R.ebp >>> 0)); // 83f07e: push ebp
        R.push((R.edi >>> 0)); // 83f07f: push edi
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83f080: mov edx, dword ptr [eax]
        R.m.w32(((R.edx + R.esi + 0x13) | 0) >>> 0, (R.ecx >>> 0)); // 83f082: mov dword ptr [edx + esi + 0x13], ecx
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83f086: mov eax, dword ptr [eax]
        R.m.w32(((R.eax + R.esi + 0xf) | 0) >>> 0, (R.ecx >>> 0)); // 83f088: mov dword ptr [eax + esi + 0xf], ecx
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 83f08c: mov ecx, dword ptr [0xb67a44]
        R.call(0x690890, { n: 2, thisEcx: false, calleeClean: true }); // 83f092: call 0x690890
        pc = 0x83f2f5; continue; // 83f097: jmp 0x83f2f5
      case 0x83f09c:
        R.edi = (R.m.u32(((R.esp + 0x8b8) | 0) >>> 0)) | 0; // 83f09c: mov edi, dword ptr [esp + 0x8b8]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 83f0a3: mov edx, dword ptr [esp + 0x14]
        R.edx = (R.sub((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 83f0a7: sub edx, ebx
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 83f0a9: mov ecx, dword ptr [edi]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 83f0ab: mov dword ptr [esp + 0x24], edx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 83f0af: fild dword ptr [esp + 0x24]
        R.m.w32(((R.ecx + R.esi + 0xf) | 0) >>> 0, 0xffffffff); // 83f0b3: mov dword ptr [ecx + esi + 0xf], 0xffffffff
        pc = 0x83f1c4; continue; // 83f0bb: jmp 0x83f1c4
      case 0x83f0c0:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83f0c0: mov cl, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 83f0c4: xor al, al
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 83f0c6: test cl, cl
        if (R.cLE) { pc = 0x83f30f; continue; } // 83f0c8: jle 0x83f30f
        pc = 0x83f0ce; continue;
      case 0x83f0ce:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83f0ce: movsx ecx, al
        R.ecx = (R.m.u32(((R.esp + R.ecx * 4 + 0xe4) | 0) >>> 0)) | 0; // 83f0d1: mov ecx, dword ptr [esp + ecx*4 + 0xe4]
        R.sub(R.m.u8(((R.ecx + 0x3d) | 0) >>> 0), 0x9, 8); // 83f0d8: cmp byte ptr [ecx + 0x3d], 9
        if (R.zf) { pc = 0x83f0ed; continue; } // 83f0dc: je 0x83f0ed
        pc = 0x83f0de; continue;
      case 0x83f0de:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83f0de: mov cl, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 83f0e2: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 83f0e4: cmp al, cl
        if (R.cL) { pc = 0x83f0ce; continue; } // 83f0e6: jl 0x83f0ce
        pc = 0x83f0e8; continue;
      case 0x83f0e8:
        pc = 0x83f30f; continue; // 83f0e8: jmp 0x83f30f
      case 0x83f0ed:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83f0ed: movsx eax, al
        R.edi = (R.m.u32(((R.esp + R.eax * 4 + 0xe4) | 0) >>> 0)) | 0; // 83f0f0: mov edi, dword ptr [esp + eax*4 + 0xe4]
        R.push(0x0); // 83f0f7: push 0
        R.eax = (((R.esp + R.eax * 4 + 0xe8) | 0)) | 0; // 83f0f9: lea eax, [esp + eax*4 + 0xe8]
        R.push(0x0); // 83f100: push 0
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 83f102: mov ecx, dword ptr [edi]
        R.push(0x1); // 83f104: push 1
        R.push(0x1); // 83f106: push 1
        R.push((R.ebp >>> 0)); // 83f108: push ebp
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 83f109: mov dword ptr [esp + 0x44], eax
        R.m.w32(((R.edx + 0x13) | 0) >>> 0, (R.ecx >>> 0)); // 83f10d: mov dword ptr [edx + 0x13], ecx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 83f110: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 83f115: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83f118: test eax, eax
        if (R.zf) { pc = 0x83f130; continue; } // 83f11a: je 0x83f130
        pc = 0x83f11c; continue;
      case 0x83f11c:
        R.edx = (R.m.u32(((R.esp + 0x8b8) | 0) >>> 0)) | 0; // 83f11c: mov edx, dword ptr [esp + 0x8b8]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 83f123: mov eax, dword ptr [edx]
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 83f125: mov edx, dword ptr [esp + 0x2c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83f129: mov cl, byte ptr [eax + esi]
        R.push((R.ecx >>> 0)); // 83f12c: push ecx
        R.push((R.edx >>> 0)); // 83f12d: push edx
        pc = 0x83f144; continue; // 83f12e: jmp 0x83f144
      case 0x83f130:
        R.eax = (R.m.u32(((R.esp + 0x8b8) | 0) >>> 0)) | 0; // 83f130: mov eax, dword ptr [esp + 0x8b8]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83f137: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 83f139: mov eax, dword ptr [ebp + 0xcf]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83f13f: mov dl, byte ptr [ecx + esi]
        R.push((R.edx >>> 0)); // 83f142: push edx
        R.push((R.eax >>> 0)); // 83f143: push eax
        pc = 0x83f144; continue;
      case 0x83f144:
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 83f144: mov ecx, dword ptr [0xb67a44]
        R.push((R.ebp >>> 0)); // 83f14a: push ebp
        R.push((R.edi >>> 0)); // 83f14b: push edi
        R.call(0x69d1b0, { n: 4, thisEcx: false, calleeClean: true }); // 83f14c: call 0x69d1b0
        R.ebx = ((R.eax >>> 0)) | 0; // 83f151: mov ebx, eax
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 83f153: mov eax, dword ptr [esp + 0x14]
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 83f157: cmp ebx, eax
        if (!R.cL) { pc = 0x83f2dc; continue; } // 83f159: jge 0x83f2dc
        pc = 0x83f15f; continue;
      case 0x83f15f:
        R.eax = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 83f15f: mov eax, dword ptr [esp + 0x60]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83f163: test eax, eax
        if (R.zf) { pc = 0x83f1a5; continue; } // 83f165: je 0x83f1a5
        pc = 0x83f167; continue;
      case 0x83f167:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 83f167: mov ecx, dword ptr [ebp]
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 83f16a: mov edx, dword ptr [edi]
        R.push((R.ecx >>> 0)); // 83f16c: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 83f16d: mov ecx, dword ptr [0xae1050]
        R.push((R.edx >>> 0)); // 83f173: push edx
        R.call(0x4cc9e0, { n: 2, thisEcx: true, calleeClean: true }); // 83f174: call 0x4cc9e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83f179: test eax, eax
        if (!R.zf) { pc = 0x83f1a5; continue; } // 83f17b: jne 0x83f1a5
        pc = 0x83f17d; continue;
      case 0x83f17d:
        R.eax = (R.m.u32(((R.esp + 0x8b8) | 0) >>> 0)) | 0; // 83f17d: mov eax, dword ptr [esp + 0x8b8]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 83f184: or ecx, 0xffffffff
        R.push((R.ebp >>> 0)); // 83f187: push ebp
        R.push((R.edi >>> 0)); // 83f188: push edi
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83f189: mov edx, dword ptr [eax]
        R.m.w32(((R.edx + R.esi + 0x13) | 0) >>> 0, (R.ecx >>> 0)); // 83f18b: mov dword ptr [edx + esi + 0x13], ecx
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83f18f: mov eax, dword ptr [eax]
        R.m.w32(((R.eax + R.esi + 0xf) | 0) >>> 0, (R.ecx >>> 0)); // 83f191: mov dword ptr [eax + esi + 0xf], ecx
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 83f195: mov ecx, dword ptr [0xb67a44]
        R.call(0x690890, { n: 2, thisEcx: false, calleeClean: true }); // 83f19b: call 0x690890
        pc = 0x83f2f5; continue; // 83f1a0: jmp 0x83f2f5
      case 0x83f1a5:
        R.edi = (R.m.u32(((R.esp + 0x8b8) | 0) >>> 0)) | 0; // 83f1a5: mov edi, dword ptr [esp + 0x8b8]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 83f1ac: mov edx, dword ptr [esp + 0x14]
        R.edx = (R.sub((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 83f1b0: sub edx, ebx
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 83f1b2: mov ecx, dword ptr [edi]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 83f1b4: mov dword ptr [esp + 0x24], edx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 83f1b8: fild dword ptr [esp + 0x24]
        R.m.w32(((R.ecx + R.esi + 0xf) | 0) >>> 0, 0xffffffff); // 83f1bc: mov dword ptr [ecx + esi + 0xf], 0xffffffff
        pc = 0x83f1c4; continue;
      case 0x83f1c4:
        R.st[0] = R.st[0] * 2.5; // 83f1c4: fmul qword ptr [0x968e18]
        R.ftol(); // 83f1ca: call 0x945640
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 83f1cf: mov ecx, dword ptr [edi]
        R.m.w32(((R.ecx + R.esi + 0xb) | 0) >>> 0, (R.eax >>> 0)); // 83f1d1: mov dword ptr [ecx + esi + 0xb], eax
        pc = 0x83f2f5; continue; // 83f1d5: jmp 0x83f2f5
      case 0x83f1da:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83f1da: mov cl, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 83f1de: xor al, al
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 83f1e0: test cl, cl
        if (R.cLE) { pc = 0x83f30f; continue; } // 83f1e2: jle 0x83f30f
        pc = 0x83f1e8; continue;
      case 0x83f1e8:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83f1e8: movsx ecx, al
        R.ecx = (R.m.u32(((R.esp + R.ecx * 4 + 0xe4) | 0) >>> 0)) | 0; // 83f1eb: mov ecx, dword ptr [esp + ecx*4 + 0xe4]
        R.sub(R.m.u8(((R.ecx + 0x3d) | 0) >>> 0), 0xa, 8); // 83f1f2: cmp byte ptr [ecx + 0x3d], 0xa
        if (R.zf) { pc = 0x83f207; continue; } // 83f1f6: je 0x83f207
        pc = 0x83f1f8; continue;
      case 0x83f1f8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83f1f8: mov cl, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 83f1fc: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 83f1fe: cmp al, cl
        if (R.cL) { pc = 0x83f1e8; continue; } // 83f200: jl 0x83f1e8
        pc = 0x83f202; continue;
      case 0x83f202:
        pc = 0x83f30f; continue; // 83f202: jmp 0x83f30f
      case 0x83f207:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83f207: movsx eax, al
        R.edi = (R.m.u32(((R.esp + R.eax * 4 + 0xe4) | 0) >>> 0)) | 0; // 83f20a: mov edi, dword ptr [esp + eax*4 + 0xe4]
        R.push(0x0); // 83f211: push 0
        R.eax = (((R.esp + R.eax * 4 + 0xe8) | 0)) | 0; // 83f213: lea eax, [esp + eax*4 + 0xe8]
        R.push(0x0); // 83f21a: push 0
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 83f21c: mov ecx, dword ptr [edi]
        R.push(0x1); // 83f21e: push 1
        R.push(0x1); // 83f220: push 1
        R.push((R.ebp >>> 0)); // 83f222: push ebp
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 83f223: mov dword ptr [esp + 0x44], eax
        R.m.w32(((R.edx + 0x13) | 0) >>> 0, (R.ecx >>> 0)); // 83f227: mov dword ptr [edx + 0x13], ecx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 83f22a: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 83f22f: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83f232: test eax, eax
        if (R.zf) { pc = 0x83f24a; continue; } // 83f234: je 0x83f24a
        pc = 0x83f236; continue;
      case 0x83f236:
        R.edx = (R.m.u32(((R.esp + 0x8b8) | 0) >>> 0)) | 0; // 83f236: mov edx, dword ptr [esp + 0x8b8]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 83f23d: mov eax, dword ptr [edx]
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 83f23f: mov edx, dword ptr [esp + 0x2c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83f243: mov cl, byte ptr [eax + esi]
        R.push((R.ecx >>> 0)); // 83f246: push ecx
        R.push((R.edx >>> 0)); // 83f247: push edx
        pc = 0x83f25e; continue; // 83f248: jmp 0x83f25e
      case 0x83f24a:
        R.eax = (R.m.u32(((R.esp + 0x8b8) | 0) >>> 0)) | 0; // 83f24a: mov eax, dword ptr [esp + 0x8b8]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83f251: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 83f253: mov eax, dword ptr [ebp + 0xcf]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83f259: mov dl, byte ptr [ecx + esi]
        R.push((R.edx >>> 0)); // 83f25c: push edx
        R.push((R.eax >>> 0)); // 83f25d: push eax
        pc = 0x83f25e; continue;
      case 0x83f25e:
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 83f25e: mov ecx, dword ptr [0xb67a44]
        R.push((R.ebp >>> 0)); // 83f264: push ebp
        R.push((R.edi >>> 0)); // 83f265: push edi
        R.call(0x69d1b0, { n: 4, thisEcx: false, calleeClean: true }); // 83f266: call 0x69d1b0
        R.ebx = ((R.eax >>> 0)) | 0; // 83f26b: mov ebx, eax
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 83f26d: mov eax, dword ptr [esp + 0x14]
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 83f271: cmp ebx, eax
        if (!R.cL) { pc = 0x83f2dc; continue; } // 83f273: jge 0x83f2dc
        pc = 0x83f275; continue;
      case 0x83f275:
        R.eax = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 83f275: mov eax, dword ptr [esp + 0x60]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83f279: test eax, eax
        if (R.zf) { pc = 0x83f2b8; continue; } // 83f27b: je 0x83f2b8
        pc = 0x83f27d; continue;
      case 0x83f27d:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 83f27d: mov ecx, dword ptr [ebp]
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 83f280: mov edx, dword ptr [edi]
        R.push((R.ecx >>> 0)); // 83f282: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 83f283: mov ecx, dword ptr [0xae1050]
        R.push((R.edx >>> 0)); // 83f289: push edx
        R.call(0x4cc9e0, { n: 2, thisEcx: true, calleeClean: true }); // 83f28a: call 0x4cc9e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83f28f: test eax, eax
        if (!R.zf) { pc = 0x83f2b8; continue; } // 83f291: jne 0x83f2b8
        pc = 0x83f293; continue;
      case 0x83f293:
        R.eax = (R.m.u32(((R.esp + 0x8b8) | 0) >>> 0)) | 0; // 83f293: mov eax, dword ptr [esp + 0x8b8]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 83f29a: or ecx, 0xffffffff
        R.push((R.ebp >>> 0)); // 83f29d: push ebp
        R.push((R.edi >>> 0)); // 83f29e: push edi
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83f29f: mov edx, dword ptr [eax]
        R.m.w32(((R.edx + R.esi + 0x13) | 0) >>> 0, (R.ecx >>> 0)); // 83f2a1: mov dword ptr [edx + esi + 0x13], ecx
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83f2a5: mov eax, dword ptr [eax]
        R.m.w32(((R.eax + R.esi + 0xf) | 0) >>> 0, (R.ecx >>> 0)); // 83f2a7: mov dword ptr [eax + esi + 0xf], ecx
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 83f2ab: mov ecx, dword ptr [0xb67a44]
        R.call(0x690890, { n: 2, thisEcx: false, calleeClean: true }); // 83f2b1: call 0x690890
        pc = 0x83f2f5; continue; // 83f2b6: jmp 0x83f2f5
      case 0x83f2b8:
        R.edi = (R.m.u32(((R.esp + 0x8b8) | 0) >>> 0)) | 0; // 83f2b8: mov edi, dword ptr [esp + 0x8b8]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 83f2bf: mov edx, dword ptr [esp + 0x14]
        R.edx = (R.sub((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 83f2c3: sub edx, ebx
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 83f2c5: mov ecx, dword ptr [edi]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 83f2c7: mov dword ptr [esp + 0x24], edx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 83f2cb: fild dword ptr [esp + 0x24]
        R.m.w32(((R.ecx + R.esi + 0xf) | 0) >>> 0, 0xffffffff); // 83f2cf: mov dword ptr [ecx + esi + 0xf], 0xffffffff
        pc = 0x83f1c4; continue; // 83f2d7: jmp 0x83f1c4
      case 0x83f2dc:
        R.eax = (R.m.u32(((R.esp + 0x8b8) | 0) >>> 0)) | 0; // 83f2dc: mov eax, dword ptr [esp + 0x8b8]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 83f2e3: mov ecx, dword ptr [edi]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83f2e5: mov edx, dword ptr [eax]
        R.m.w32(((R.edx + R.esi + 0xf) | 0) >>> 0, (R.ecx >>> 0)); // 83f2e7: mov dword ptr [edx + esi + 0xf], ecx
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 83f2eb: mov edx, dword ptr [eax]
        R.m.w32(((R.edx + R.esi + 0xb) | 0) >>> 0, 0x0); // 83f2ed: mov dword ptr [edx + esi + 0xb], 0
        pc = 0x83f2f5; continue;
      case 0x83f2f5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 83f2f5: mov al, byte ptr [esp + 0x13]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 83f2f9: movsx ecx, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 83f2fc: dec al
        R.edx = (R.m.u32(((R.esp + R.ecx * 4 + 0xe0) | 0) >>> 0)) | 0; // 83f2fe: mov edx, dword ptr [esp + ecx*4 + 0xe0]
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 83f305: mov ecx, dword ptr [esp + 0x30]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 83f309: mov byte ptr [esp + 0x13], al
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edx >>> 0)); // 83f30d: mov dword ptr [ecx], edx
        pc = 0x83f30f; continue;
      case 0x83f30f:
        R.eax = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 83f30f: mov eax, dword ptr [esp + 0x68]
        R.esi = (R.add((R.esi >>> 0), 0x25, 32)) | 0; // 83f313: add esi, 0x25
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 83f316: dec eax
        R.m.w32(((R.esp + 0x68) | 0) >>> 0, (R.eax >>> 0)); // 83f317: mov dword ptr [esp + 0x68], eax
        if (!R.zf) { pc = 0x83ed21; continue; } // 83f31b: jne 0x83ed21
        pc = 0x83f321; continue;
      case 0x83f321:
        R.edi = (R.pop()) | 0; // 83f321: pop edi
        R.esi = (R.pop()) | 0; // 83f322: pop esi
        R.ebp = (R.pop()) | 0; // 83f323: pop ebp
        R.ebx = (R.pop()) | 0; // 83f324: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8a4, 32)) | 0; // 83f325: add esp, 0x8a4
        return R.ret(4); // 83f32b: ret 0x10
      default: throw new Error(`f_83cb40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
