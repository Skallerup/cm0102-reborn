// 0x4cda70 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 4cc490=7tc, 4cf5f0=2tc, 53b620=1, 53b900=1, 544820=1, 54c5b0=2tc, 54cdb0=2tc, 5968d0=2tc, 597db0=1tc, 5a0590=1tc, 600a50=5, 62ed70=1tc, 849f00=3tc, 85e410=0t, 85fc50=7tc, 867520=1tc, 8c61e0=1tc, 8cca10=2tc, 8e7b50=5tc, 945ff0=0f
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4cda70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4cda70;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4cda70:
        R.push(0xffffffff); // 4cda70: push -1
        R.push(0x956d68); // 4cda72: push 0x956d68
        R.eax = (0) | 0; // 4cda77: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 4cda7d: push eax
        /* fs */ // 4cda7e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x78, 32)) | 0; // 4cda85: sub esp, 0x78
        R.push((R.ebx >>> 0)); // 4cda88: push ebx
        R.push((R.ebp >>> 0)); // 4cda89: push ebp
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 4cda8a: mov dword ptr [esp + 0x18], ecx
        R.push((R.esi >>> 0)); // 4cda8e: push esi
        R.push((R.edi >>> 0)); // 4cda8f: push edi
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 4cda90: lea ecx, [esp + 0x38]
        R.call(0x85e410, { n: 0, thisEcx: true, calleeClean: false }); // 4cda94: call 0x85e410
        R.esi = (R.m.u32(((R.esp + 0x9c) | 0) >>> 0)) | 0; // 4cda99: mov esi, dword ptr [esp + 0x9c]
        R.ebx = (R.m.u32(((R.esp + 0x98) | 0) >>> 0)) | 0; // 4cdaa0: mov ebx, dword ptr [esp + 0x98]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 4cdaa7: xor ebp, ebp
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 4cdaa9: cmp esi, ebp
        R.m.w32(((R.esp + 0x90) | 0) >>> 0, (R.ebp >>> 0)); // 4cdaab: mov dword ptr [esp + 0x90], ebp
        if (!R.zf) { pc = 0x4cdb1d; continue; } // 4cdab2: jne 0x4cdb1d
        pc = 0x4cdab4; continue;
      case 0x4cdab4:
        R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32); // 4cdab4: cmp ebx, ebp
        if (!R.zf) { pc = 0x4cdabc; continue; } // 4cdab6: jne 0x4cdabc
        pc = 0x4cdab8; continue;
      case 0x4cdab8:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cdab8: xor eax, eax
        pc = 0x4cdaf3; continue; // 4cdaba: jmp 0x4cdaf3
      case 0x4cdabc:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4cdabc: mov eax, dword ptr [ebx]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4cdabe: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4cdac4: cmp eax, ecx
        if (R.cL) { pc = 0x4cdacc; continue; } // 4cdac6: jl 0x4cdacc
        pc = 0x4cdac8; continue;
      case 0x4cdac8:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cdac8: xor eax, eax
        pc = 0x4cdaf3; continue; // 4cdaca: jmp 0x4cdaf3
      case 0x4cdacc:
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4cdacc: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4cdad2: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4cdad5: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cdad8: sub ecx, eax
        R.eax = (R.m.u32(((R.ecx + R.edx) | 0) >>> 0)) | 0; // 4cdada: mov eax, dword ptr [ecx + edx]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 4cdadd: cmp eax, ebp
        if (!R.cL) { pc = 0x4cdae5; continue; } // 4cdadf: jge 0x4cdae5
        pc = 0x4cdae1; continue;
      case 0x4cdae1:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cdae1: xor eax, eax
        pc = 0x4cdaf3; continue; // 4cdae3: jmp 0x4cdaf3
      case 0x4cdae5:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 4cdae5: mov ecx, dword ptr [0xae1050]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4cdaeb: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4cdaee: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), R.m.u32(((R.ecx) | 0) >>> 0), 32)) | 0; // 4cdaf1: add eax, dword ptr [ecx]
        pc = 0x4cdaf3; continue;
      case 0x4cdaf3:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 4cdaf3: cmp eax, ebp
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 4cdaf5: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x4cdb16; continue; } // 4cdafa: je 0x4cdb16
        pc = 0x4cdafc; continue;
      case 0x4cdafc:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4cdafc: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4cdaff: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cdb05: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4cdb07: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4cdb0a: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cdb0d: add edx, eax
        R.esi = (((R.ecx + R.edx * 4) | 0)) | 0; // 4cdb0f: lea esi, [ecx + edx*4]
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 4cdb12: cmp esi, ebp
        if (!R.zf) { pc = 0x4cdb1d; continue; } // 4cdb14: jne 0x4cdb1d
        pc = 0x4cdb16; continue;
      case 0x4cdb16:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cdb16: xor eax, eax
        pc = 0x4ce42a; continue; // 4cdb18: jmp 0x4ce42a
      case 0x4cdb1d:
        R.push((R.esi >>> 0)); // 4cdb1d: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 4cdb1e: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4cdb23: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cdb26: test eax, eax
        if (R.zf) { pc = 0x4cdb31; continue; } // 4cdb28: je 0x4cdb31
        pc = 0x4cdb2a; continue;
      case 0x4cdb2a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cdb2a: xor eax, eax
        pc = 0x4ce42a; continue; // 4cdb2c: jmp 0x4ce42a
      case 0x4cdb31:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4cdb31: mov eax, dword ptr [ebx]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 4cdb33: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4cdb36: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cdb39: sub edx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4cdb3b: mov eax, dword ptr [0xae2d0c]
        R.logic(R.m.u8(((R.edx + R.eax + 0xb) | 0) >>> 0) & 0x30, 8); // 4cdb40: test byte ptr [edx + eax + 0xb], 0x30
        if (R.zf) { pc = 0x4cdb4e; continue; } // 4cdb45: je 0x4cdb4e
        pc = 0x4cdb47; continue;
      case 0x4cdb47:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cdb47: xor eax, eax
        pc = 0x4ce42a; continue; // 4cdb49: jmp 0x4ce42a
      case 0x4cdb4e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cdb4e: mov cl, byte ptr [ebx + 0x3d]
        R.push((R.ecx >>> 0)); // 4cdb51: push ecx
        R.call(0x53b620, { n: 1, thisEcx: false, calleeClean: false }); // 4cdb52: call 0x53b620
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4cdb57: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cdb5a: test eax, eax
        if (!R.zf) { pc = 0x4cdb9f; continue; } // 4cdb5c: jne 0x4cdb9f
        pc = 0x4cdb5e; continue;
      case 0x4cdb5e:
        R.eax = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 4cdb5e: mov eax, dword ptr [ebx + 0x39]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 4cdb61: cmp esi, eax
        if (!R.zf) { pc = 0x4cdb9f; continue; } // 4cdb63: jne 0x4cdb9f
        pc = 0x4cdb65; continue;
      case 0x4cdb65:
        R.edx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4cdb65: mov edx, dword ptr [0xde1f54]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4cdb6b: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.edx + 0x856) | 0) >>> 0)) | 0; // 4cdb6d: mov ecx, dword ptr [edx + 0x856]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4cdb73: lea edx, [eax + eax*8]
        R.eax = (R.m.u32(((R.ecx + 0xdc) | 0) >>> 0)) | 0; // 4cdb76: mov eax, dword ptr [ecx + 0xdc]
        R.sub(R.m.u8(((R.eax + R.edx + 0x4) | 0) >>> 0), 0x2, 8); // 4cdb7c: cmp byte ptr [eax + edx + 4], 2
        if (R.zf) { pc = 0x4cdb98; continue; } // 4cdb81: je 0x4cdb98
        pc = 0x4cdb83; continue;
      case 0x4cdb83:
        R.sub(R.m.u32(((R.esi + 0xcf) | 0) >>> 0), (R.ebp >>> 0), 32); // 4cdb83: cmp dword ptr [esi + 0xcf], ebp
        if (!R.zf) { pc = 0x4cdb9f; continue; } // 4cdb89: jne 0x4cdb9f
        pc = 0x4cdb8b; continue;
      case 0x4cdb8b:
        R.push((R.esi >>> 0)); // 4cdb8b: push esi
        R.call(0x544820, { n: 1, thisEcx: false, calleeClean: false }); // 4cdb8c: call 0x544820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4cdb91: add esp, 4
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4cdb94: test al, al
        if (R.zf) { pc = 0x4cdb9f; continue; } // 4cdb96: je 0x4cdb9f
        pc = 0x4cdb98; continue;
      case 0x4cdb98:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cdb98: xor eax, eax
        pc = 0x4ce42a; continue; // 4cdb9a: jmp 0x4ce42a
      case 0x4cdb9f:
        R.push((R.ebp >>> 0)); // 4cdb9f: push ebp
        R.push((R.ebp >>> 0)); // 4cdba0: push ebp
        R.push(0x1); // 4cdba1: push 1
        R.push((R.ebp >>> 0)); // 4cdba3: push ebp
        R.push((R.esi >>> 0)); // 4cdba4: push esi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 4cdba5: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4cdbaa: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cdbad: test eax, eax
        if (R.zf) { pc = 0x4cdbb8; continue; } // 4cdbaf: je 0x4cdbb8
        pc = 0x4cdbb1; continue;
      case 0x4cdbb1:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cdbb1: xor eax, eax
        pc = 0x4ce42a; continue; // 4cdbb3: jmp 0x4ce42a
      case 0x4cdbb8:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4cdbb8: mov ecx, dword ptr [0xde1f54]
        R.push((R.ebp >>> 0)); // 4cdbbe: push ebp
        R.push((R.ebx >>> 0)); // 4cdbbf: push ebx
        R.call(0x8cca10, { n: 2, thisEcx: true, calleeClean: true }); // 4cdbc0: call 0x8cca10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cdbc5: test eax, eax
        if (R.zf) { pc = 0x4cdbd0; continue; } // 4cdbc7: je 0x4cdbd0
        pc = 0x4cdbc9; continue;
      case 0x4cdbc9:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cdbc9: xor eax, eax
        pc = 0x4ce42a; continue; // 4cdbcb: jmp 0x4ce42a
      case 0x4cdbd0:
        R.edi = (R.m.u32(((R.esp + 0xa4) | 0) >>> 0)) | 0; // 4cdbd0: mov edi, dword ptr [esp + 0xa4]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4cdbd7: mov ecx, dword ptr [esi]
        R.sub((R.edi >>> 0), 0xffffffff, 32); // 4cdbd9: cmp edi, -1
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 4cdbdc: mov dword ptr [esp + 0x3c], ecx
        if (R.zf) { pc = 0x4cdbf4; continue; } // 4cdbe0: je 0x4cdbf4
        pc = 0x4cdbe2; continue;
      case 0x4cdbe2:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4cdbe2: mov ecx, dword ptr [0xde1f54]
        R.push((R.edi >>> 0)); // 4cdbe8: push edi
        R.call(0x8c61e0, { n: 1, thisEcx: true, calleeClean: true }); // 4cdbe9: call 0x8c61e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cdbee: test eax, eax
        if (R.zf) { pc = 0x4cdbf4; continue; } // 4cdbf0: je 0x4cdbf4
        pc = 0x4cdbf2; continue;
      case 0x4cdbf2:
        R.ebp = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4cdbf2: mov ebp, dword ptr [eax]
        pc = 0x4cdbf4; continue;
      case 0x4cdbf4:
        R.edx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4cdbf4: mov edx, dword ptr [0xde1f54]
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 4cdbfa: lea eax, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 4cdbfe: push eax
        R.push((R.esi >>> 0)); // 4cdbff: push esi
        R.ecx = (R.m.u32(((R.edx + 0x856) | 0) >>> 0)) | 0; // 4cdc00: mov ecx, dword ptr [edx + 0x856]
        R.push((R.ebx >>> 0)); // 4cdc06: push ebx
        R.call(0x849f00, { n: 3, thisEcx: true, calleeClean: true }); // 4cdc07: call 0x849f00
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 4cdc0c: cmp al, 3
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cdc0e: mov byte ptr [esp + 0x14], al
        if (!R.zf) { pc = 0x4cdc24; continue; } // 4cdc12: jne 0x4cdc24
        pc = 0x4cdc14; continue;
      case 0x4cdc14:
        R.ecx = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 4cdc14: mov ecx, dword ptr [ebx + 0x61]
        R.sub(R.m.u16(((R.ecx + 0xb) | 0) >>> 0), 0x1482, 16); // 4cdc17: cmp word ptr [ecx + 0xb], 0x1482
        if (R.cLE) { pc = 0x4cdc24; continue; } // 4cdc1d: jle 0x4cdc24
        pc = 0x4cdc1f; continue;
      case 0x4cdc1f:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x2); // 4cdc1f: mov byte ptr [esp + 0x14], 2
        pc = 0x4cdc24; continue;
      case 0x4cdc24:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 4cdc24: mov edx, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4cdc28: mov eax, dword ptr [esp + 0x14]
        R.push(0x0); // 4cdc2c: push 0
        R.push(0x0); // 4cdc2e: push 0
        R.push((R.edx >>> 0)); // 4cdc30: push edx
        R.push((R.eax >>> 0)); // 4cdc31: push eax
        R.push((R.edi >>> 0)); // 4cdc32: push edi
        R.push((R.esi >>> 0)); // 4cdc33: push esi
        R.push((R.ebx >>> 0)); // 4cdc34: push ebx
        R.ecx = (((R.esp + 0x54) | 0)) | 0; // 4cdc35: lea ecx, [esp + 0x54]
        R.call(0x85fc50, { n: 7, thisEcx: true, calleeClean: true }); // 4cdc39: call 0x85fc50
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 4cdc3e: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 4cdc42: fild dword ptr [esp + 0x14]
        R.fcom(R.st[0], 0.0); R.fpop(); // 4cdc46: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4cdc4c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 4cdc4e: test ah, 0x40
        if (R.zf) { pc = 0x4cdc5a; continue; } // 4cdc51: je 0x4cdc5a
        pc = 0x4cdc53; continue;
      case 0x4cdc53:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cdc53: xor eax, eax
        pc = 0x4ce42a; continue; // 4cdc55: jmp 0x4ce42a
      case 0x4cdc5a:
        R.fpush(R.m.s32(((R.esp + 0x40) | 0) >>> 0)); // 4cdc5a: fild dword ptr [esp + 0x40]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0xa8) | 0)); // 4cdc5e: fmul qword ptr [esp + 0xa8]
        R.ftol(); // 4cdc65: call 0x945640
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 4cdc6a: fild dword ptr [esp + 0x44]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 4cdc6e: mov dword ptr [esp + 0x40], eax
        R.st[0] = R.st[0] * R.f64(((R.esp + 0xa8) | 0)); // 4cdc72: fmul qword ptr [esp + 0xa8]
        R.ftol(); // 4cdc79: call 0x945640
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 4cdc7e: mov dword ptr [esp + 0x44], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x55) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cdc82: mov al, byte ptr [esp + 0x55]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4cdc86: test al, al
        if (R.zf) { pc = 0x4cdd46; continue; } // 4cdc88: je 0x4cdd46
        pc = 0x4cdc8e; continue;
      case 0x4cdc8e:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 4cdc8e: xor edi, edi
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 4cdc90: test ebp, ebp
        if (R.zf) { pc = 0x4cdd2b; continue; } // 4cdc92: je 0x4cdd2b
        pc = 0x4cdc98; continue;
      case 0x4cdc98:
        R.push(0x1); // 4cdc98: push 1
        R.push((R.edi >>> 0)); // 4cdc9a: push edi
        R.push((R.edi >>> 0)); // 4cdc9b: push edi
        R.push((R.edi >>> 0)); // 4cdc9c: push edi
        R.push((R.edi >>> 0)); // 4cdc9d: push edi
        R.ecx = ((R.ebp >>> 0)) | 0; // 4cdc9e: mov ecx, ebp
        R.call(0x8e7b50, { n: 5, thisEcx: true, calleeClean: true }); // 4cdca0: call 0x8e7b50
        R.sub((R.eax >>> 0), 0x4c4b40, 32); // 4cdca5: cmp eax, 0x4c4b40
        if (R.cLE) { pc = 0x4cdccc; continue; } // 4cdcaa: jle 0x4cdccc
        pc = 0x4cdcac; continue;
      case 0x4cdcac:
        R.eax = (R.add((R.eax >>> 0), 0xffb3b4c0, 32)) | 0; // 4cdcac: add eax, 0xffb3b4c0
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 4cdcb1: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 4cdcb5: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.25; // 4cdcb9: fmul qword ptr [0x968928]
        R.st[0] = R.st[0] + 8425000.0; // 4cdcbf: fadd qword ptr [0x968e28]
        R.ftol(); // 4cdcc5: call 0x945640
        pc = 0x4cdd38; continue; // 4cdcca: jmp 0x4cdd38
      case 0x4cdccc:
        R.sub((R.eax >>> 0), 0xf4240, 32); // 4cdccc: cmp eax, 0xf4240
        if (R.cLE) { pc = 0x4cdcf3; continue; } // 4cdcd1: jle 0x4cdcf3
        pc = 0x4cdcd3; continue;
      case 0x4cdcd3:
        R.eax = (R.add((R.eax >>> 0), 0xfff0bdc0, 32)) | 0; // 4cdcd3: add eax, 0xfff0bdc0
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 4cdcd8: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 4cdcdc: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.5; // 4cdce0: fmul qword ptr [0x968940]
        R.st[0] = R.st[0] + 2425000.0; // 4cdce6: fadd qword ptr [0x968e20]
        R.ftol(); // 4cdcec: call 0x945640
        pc = 0x4cdd38; continue; // 4cdcf1: jmp 0x4cdd38
      case 0x4cdcf3:
        R.sub((R.eax >>> 0), 0xc350, 32); // 4cdcf3: cmp eax, 0xc350
        if (R.cLE) { pc = 0x4cdd1a; continue; } // 4cdcf8: jle 0x4cdd1a
        pc = 0x4cdcfa; continue;
      case 0x4cdcfa:
        R.eax = (R.add((R.eax >>> 0), 0xffff3cb0, 32)) | 0; // 4cdcfa: add eax, 0xffff3cb0
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 4cdcff: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 4cdd03: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 2.5; // 4cdd07: fmul qword ptr [0x968e18]
        R.st[0] = R.st[0] + 100000.0; // 4cdd0d: fadd qword ptr [0x9688f0]
        R.ftol(); // 4cdd13: call 0x945640
        pc = 0x4cdd38; continue; // 4cdd18: jmp 0x4cdd38
      case 0x4cdd1a:
        R.sub(R.m.u32(((R.esp + 0x59) | 0) >>> 0), 0x186a0, 32); // 4cdd1a: cmp dword ptr [esp + 0x59], 0x186a0
        if (!R.cL) { pc = 0x4cdd3a; continue; } // 4cdd22: jge 0x4cdd3a
        pc = 0x4cdd24; continue;
      case 0x4cdd24:
        R.edi = (0x186a0) | 0; // 4cdd24: mov edi, 0x186a0
        pc = 0x4cdd3a; continue; // 4cdd29: jmp 0x4cdd3a
      case 0x4cdd2b:
        R.ecx = (R.m.u32(((R.esp + 0x59) | 0) >>> 0)) | 0; // 4cdd2b: mov ecx, dword ptr [esp + 0x59]
        R.eax = (0xc350) | 0; // 4cdd2f: mov eax, 0xc350
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 4cdd34: cmp ecx, eax
        if (!R.cL) { pc = 0x4cdd3a; continue; } // 4cdd36: jge 0x4cdd3a
        pc = 0x4cdd38; continue;
      case 0x4cdd38:
        R.edi = ((R.eax >>> 0)) | 0; // 4cdd38: mov edi, eax
        pc = 0x4cdd3a; continue;
      case 0x4cdd3a:
        R.sub(R.m.u32(((R.esp + 0x59) | 0) >>> 0), (R.edi >>> 0), 32); // 4cdd3a: cmp dword ptr [esp + 0x59], edi
        if (!R.cL) { pc = 0x4cdd67; continue; } // 4cdd3e: jge 0x4cdd67
        pc = 0x4cdd40; continue;
      case 0x4cdd40:
        R.m.w32(((R.esp + 0x59) | 0) >>> 0, (R.edi >>> 0)); // 4cdd40: mov dword ptr [esp + 0x59], edi
        pc = 0x4cdd67; continue; // 4cdd44: jmp 0x4cdd67
      case 0x4cdd46:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x57) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cdd46: mov al, byte ptr [esp + 0x57]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4cdd4a: test al, al
        if (!R.zf) { pc = 0x4cdd56; continue; } // 4cdd4c: jne 0x4cdd56
        pc = 0x4cdd4e; continue;
      case 0x4cdd4e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x54) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cdd4e: mov al, byte ptr [esp + 0x54]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4cdd52: test al, al
        if (R.zf) { pc = 0x4cdd67; continue; } // 4cdd54: je 0x4cdd67
        pc = 0x4cdd56; continue;
      case 0x4cdd56:
        R.ecx = (R.m.u32(((R.esp + 0x59) | 0) >>> 0)) | 0; // 4cdd56: mov ecx, dword ptr [esp + 0x59]
        R.eax = (0xc350) | 0; // 4cdd5a: mov eax, 0xc350
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 4cdd5f: cmp ecx, eax
        if (!R.cL) { pc = 0x4cdd67; continue; } // 4cdd61: jge 0x4cdd67
        pc = 0x4cdd63; continue;
      case 0x4cdd63:
        R.m.w32(((R.esp + 0x59) | 0) >>> 0, (R.eax >>> 0)); // 4cdd63: mov dword ptr [esp + 0x59], eax
        pc = 0x4cdd67; continue;
      case 0x4cdd67:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 4cdd67: mov eax, dword ptr [esp + 0x1c]
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 4cdd6b: cmp al, 0xb
        if (!R.zf) { pc = 0x4cddad; continue; } // 4cdd6d: jne 0x4cddad
        pc = 0x4cdd6f; continue;
      case 0x4cdd6f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x87) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cdd6f: mov cl, byte ptr [esp + 0x87]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shr(((R.ecx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 4cdd76: shr cl, 4
        R.push((R.ecx >>> 0)); // 4cdd79: push ecx
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 4cdd7a: mov ecx, dword ptr [0xae2a38]
        R.push((R.ebx >>> 0)); // 4cdd80: push ebx
        R.push((R.esi >>> 0)); // 4cdd81: push esi
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 4cdd82: call 0x5a0590
        R.ecx = ((R.eax >>> 0)) | 0; // 4cdd87: mov ecx, eax
        R.call(0x5968d0, { n: 2, thisEcx: true, calleeClean: true }); // 4cdd89: call 0x5968d0
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 4cdd8e: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 4cdd92: fild dword ptr [esp + 0x14]
        R.fpush(R.f64(((R.esp + 0xa8) | 0))); // 4cdd96: fld qword ptr [esp + 0xa8]
        R.st[0] = R.st[0] + 1.0; // 4cdd9d: fadd qword ptr [0x967890]
        R.st[0] = R.st[0] * 0.5; // 4cdda3: fmul qword ptr [0x968968]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 4cdda9: fmulp st(1)
        pc = 0x4cddc9; continue; // 4cddab: jmp 0x4cddc9
      case 0x4cddad:
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 4cddad: mov ecx, dword ptr [0xae2a38]
        R.push((R.eax >>> 0)); // 4cddb3: push eax
        R.push((R.esi >>> 0)); // 4cddb4: push esi
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 4cddb5: call 0x5a0590
        R.ecx = ((R.eax >>> 0)) | 0; // 4cddba: mov ecx, eax
        R.call(0x597db0, { n: 1, thisEcx: true, calleeClean: true }); // 4cddbc: call 0x597db0
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 4cddc1: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 4cddc5: fild dword ptr [esp + 0x14]
        pc = 0x4cddc9; continue;
      case 0x4cddc9:
        R.edi = (R.m.u32(((R.esp + 0x98) | 0) >>> 0)) | 0; // 4cddc9: mov edi, dword ptr [esp + 0x98]
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 4cddd0: mov ecx, dword ptr [esp + 0x20]
        R.m.wf64(((R.esp + 0x28) | 0) >>> 0, R.st[0]); R.fpop(); // 4cddd4: fstp qword ptr [esp + 0x28]
        R.push((R.esi >>> 0)); // 4cddd8: push esi
        R.push((R.edi >>> 0)); // 4cddd9: push edi
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 4cddda: call 0x4cf5f0
        R.ebx = ((R.eax >>> 0)) | 0; // 4cdddf: mov ebx, eax
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 4cdde1: mov eax, dword ptr [edi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cdde4: test eax, eax
        if (R.zf) { pc = 0x4ce169; continue; } // 4cdde6: je 0x4ce169
        pc = 0x4cddec; continue;
      case 0x4cddec:
        R.edx = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 4cddec: mov edx, dword ptr [edi + 0x14]
        R.eax = (R.m.u32(((R.edi + 0x10) | 0) >>> 0)) | 0; // 4cddef: mov eax, dword ptr [edi + 0x10]
        R.push((R.edx >>> 0)); // 4cddf2: push edx
        R.push((R.eax >>> 0)); // 4cddf3: push eax
        R.ecx = (0xae2c90) | 0; // 4cddf4: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 4cddf9: call 0x54cdb0
        R.ecx = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 4cddfe: mov ecx, dword ptr [edi + 0x61]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 4cde01: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 4cde05: fild dword ptr [esp + 0x14]
        R.sub(R.m.u8(((R.ecx + 0xf) | 0) >>> 0), 0x14, 8); // 4cde09: cmp byte ptr [ecx + 0xf], 0x14
        R.st[0] = R.st[0] * 0.0027397260273972603; // 4cde0d: fmul qword ptr [0x968e10]
        if (!R.zf) { pc = 0x4cde1d; continue; } // 4cde13: jne 0x4cde1d
        pc = 0x4cde15; continue;
      case 0x4cde15:
        R.st[0] = R.st[0] - 2.0; // 4cde15: fsub qword ptr [0x968950]
        pc = 0x4cde49; continue; // 4cde1b: jmp 0x4cde49
      case 0x4cde1d:
        R.edx = (((R.m.u8(((R.ecx + 0x3c) | 0) >>> 0)) << 24 >> 24)) | 0; // 4cde1d: movsx edx, byte ptr [ecx + 0x3c]
        R.eax = (((R.m.u8(((R.ecx + 0x34) | 0) >>> 0)) << 24 >> 24)) | 0; // 4cde21: movsx eax, byte ptr [ecx + 0x34]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cde25: add edx, eax
        R.eax = (((R.m.u8(((R.edi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 4cde27: movsx eax, byte ptr [edi + 0x5b]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cde2b: add edx, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 4cde2d: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 4cde31: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.3333333333333333; // 4cde35: fmul qword ptr [0x968a80]
        R.st[0] = R.st[0] - 15.0; // 4cde3b: fsub qword ptr [0x968e08]
        R.st[0] = R.st[0] * 0.4; // 4cde41: fmul qword ptr [0x968e00]
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 4cde47: fsubp st(1)
        pc = 0x4cde49; continue;
      case 0x4cde49:
        R.fcom(R.st[0], 34.0); // 4cde49: fcom qword ptr [0x968df8]
        R.m.wf64(((R.esp + 0x30) | 0) >>> 0, R.st[0]); // 4cde4f: fst qword ptr [esp + 0x30]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4cde53: mov bp, word ptr [0xae2c92]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4cde5a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4cde5c: test ah, 0x41
        if (R.zf) { pc = 0x4cdfa3; continue; } // 4cde5f: je 0x4cdfa3
        pc = 0x4cde65; continue;
      case 0x4cde65:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 4cde65: test ebx, ebx
        if (R.zf) { pc = 0x4cde78; continue; } // 4cde67: je 0x4cde78
        pc = 0x4cde69; continue;
      case 0x4cde69:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cde69: mov dl, byte ptr [ebx + 0x4f]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf0, 8)) & 0xff) << 0)) | 0; // 4cde6c: and dl, 0xf0
        R.sub(((R.edx >>> 0) & 0xff), 0x60, 8); // 4cde6f: cmp dl, 0x60
        if (R.zf) { pc = 0x4cdfa3; continue; } // 4cde72: je 0x4cdfa3
        pc = 0x4cde78; continue;
      case 0x4cde78:
        R.fcom(R.st[0], 31.0); // 4cde78: fcom qword ptr [0x968df0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4cde7e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4cde80: test ah, 0x41
        if (!R.zf) { pc = 0x4cdeea; continue; } // 4cde83: jne 0x4cdeea
        pc = 0x4cde85; continue;
      case 0x4cde85:
        R.ecx = (R.m.u32(((R.esp + 0x67) | 0) >>> 0)) | 0; // 4cde85: mov ecx, dword ptr [esp + 0x67]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cde89: xor eax, eax
        R.eax = ((R.eax & 0xffff0000) | (((((R.ebp >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 4cde8b: mov ax, bp
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 4cde8e: and ecx, 0xffff
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 4cde94: add eax, 2
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 4cde97: cmp ecx, eax
        if (R.cLE) { pc = 0x4cdeba; continue; } // 4cde99: jle 0x4cdeba
        pc = 0x4cde9b; continue;
      case 0x4cde9b:
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 4cde9b: fild dword ptr [esp + 0x44]
        R.eax = ((R.eax & 0xffff0000) | (((((R.ebp >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 4cde9f: mov ax, bp
        R.eax = ((R.eax & 0xffff0000) | (((R.add(((R.eax >>> 0) & 0xffff), 0x2, 16)) & 0xffff) << 0)) | 0; // 4cdea2: add ax, 2
        R.st[0] = R.st[0] * 1.1; // 4cdea6: fmul qword ptr [0x9689c0]
        R.m.w16(((R.esp + 0x67) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 4cdeac: mov word ptr [esp + 0x67], ax
        R.ftol(); // 4cdeb1: call 0x945640
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 4cdeb6: mov dword ptr [esp + 0x44], eax
        pc = 0x4cdeba; continue;
      case 0x4cdeba:
        R.esi = (((R.esp + 0x48) | 0)) | 0; // 4cdeba: lea esi, [esp + 0x48]
        R.edi = (0x3) | 0; // 4cdebe: mov edi, 3
        pc = 0x4cdec3; continue;
      case 0x4cdec3:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4cdec3: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 4cdec5: cmp eax, -1
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 4cdec8: mov dword ptr [esp + 0x14], eax
        if (R.cLE) { pc = 0x4cdedf; continue; } // 4cdecc: jle 0x4cdedf
        pc = 0x4cdece; continue;
      case 0x4cdece:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 4cdece: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.3; // 4cded2: fmul qword ptr [0x968de8]
        R.ftol(); // 4cded8: call 0x945640
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 4cdedd: mov dword ptr [esi], eax
        pc = 0x4cdedf; continue;
      case 0x4cdedf:
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 4cdedf: add esi, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 4cdee2: dec edi
        if (!R.zf) { pc = 0x4cdec3; continue; } // 4cdee3: jne 0x4cdec3
        pc = 0x4cdee5; continue;
      case 0x4cdee5:
        pc = 0x4cdfff; continue; // 4cdee5: jmp 0x4cdfff
      case 0x4cdeea:
        R.fcom(R.st[0], 29.0); // 4cdeea: fcom qword ptr [0x968de0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4cdef0: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4cdef2: test ah, 0x41
        if (!R.zf) { pc = 0x4cdfff; continue; } // 4cdef5: jne 0x4cdfff
        pc = 0x4cdefb; continue;
      case 0x4cdefb:
        R.edx = (((R.m.u16(((R.ecx + 0xd) | 0) >>> 0)) << 16 >> 16)) | 0; // 4cdefb: movsx edx, word ptr [ecx + 0xd]
        R.eax = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 4cdeff: movsx eax, word ptr [esi + 0x80]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 4cdf06: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 4cdf0a: fild dword ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 4cdf0e: mov dword ptr [esp + 0x14], eax
        R.st[0] = R.st[0] * 1.2; // 4cdf12: fmul qword ptr [0x968978]
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 4cdf18: fild dword ptr [esp + 0x14]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 4cdf1c: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4cdf1e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4cdf20: test ah, 0x41
        if (!R.zf) { pc = 0x4cdfff; continue; } // 4cdf23: jne 0x4cdfff
        pc = 0x4cdf29; continue;
      case 0x4cdf29:
        R.fpush(R.st[0]); // 4cdf29: fld st(0)
        R.st[0] = R.st[0] + 0.5; // 4cdf2b: fadd qword ptr [0x968968]
        R.ftol(); // 4cdf31: call 0x945640
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4cdf36: movsx ecx, al
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4cdf39: xor edx, edx
        R.edx = ((R.edx & 0xffff0000) | (((((R.ebp >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 4cdf3b: mov dx, bp
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 4cdf3e: sub edx, ecx
        R.ecx = (R.m.u32(((R.esp + 0x67) | 0) >>> 0)) | 0; // 4cdf40: mov ecx, dword ptr [esp + 0x67]
        R.edx = (R.add((R.edx >>> 0), 0x22, 32)) | 0; // 4cdf44: add edx, 0x22
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 4cdf47: and ecx, 0xffff
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 4cdf4d: cmp ecx, edx
        if (R.cLE) { pc = 0x4cdf76; continue; } // 4cdf4f: jle 0x4cdf76
        pc = 0x4cdf51; continue;
      case 0x4cdf51:
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 4cdf51: fild dword ptr [esp + 0x44]
        R.edx = ((R.edx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 4cdf55: movsx dx, al
        R.st[0] = R.st[0] * 1.1; // 4cdf59: fmul qword ptr [0x9689c0]
        R.eax = ((R.eax & 0xffff0000) | (((((R.ebp >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 4cdf5f: mov ax, bp
        R.eax = ((R.eax & 0xffff0000) | (((R.sub(((R.eax >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 4cdf62: sub ax, dx
        R.eax = (R.add((R.eax >>> 0), 0x22, 32)) | 0; // 4cdf65: add eax, 0x22
        R.m.w16(((R.esp + 0x67) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 4cdf68: mov word ptr [esp + 0x67], ax
        R.ftol(); // 4cdf6d: call 0x945640
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 4cdf72: mov dword ptr [esp + 0x44], eax
        pc = 0x4cdf76; continue;
      case 0x4cdf76:
        R.esi = (((R.esp + 0x48) | 0)) | 0; // 4cdf76: lea esi, [esp + 0x48]
        R.edi = (0x3) | 0; // 4cdf7a: mov edi, 3
        pc = 0x4cdf7f; continue;
      case 0x4cdf7f:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4cdf7f: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 4cdf81: cmp eax, -1
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 4cdf84: mov dword ptr [esp + 0x14], eax
        if (R.cLE) { pc = 0x4cdf9b; continue; } // 4cdf88: jle 0x4cdf9b
        pc = 0x4cdf8a; continue;
      case 0x4cdf8a:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 4cdf8a: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.5; // 4cdf8e: fmul qword ptr [0x968940]
        R.ftol(); // 4cdf94: call 0x945640
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 4cdf99: mov dword ptr [esi], eax
        pc = 0x4cdf9b; continue;
      case 0x4cdf9b:
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 4cdf9b: add esi, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 4cdf9e: dec edi
        if (!R.zf) { pc = 0x4cdf7f; continue; } // 4cdf9f: jne 0x4cdf7f
        pc = 0x4cdfa1; continue;
      case 0x4cdfa1:
        pc = 0x4cdfff; continue; // 4cdfa1: jmp 0x4cdfff
      case 0x4cdfa3:
        R.ecx = (R.m.u32(((R.esp + 0x67) | 0) >>> 0)) | 0; // 4cdfa3: mov ecx, dword ptr [esp + 0x67]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cdfa7: xor eax, eax
        R.eax = ((R.eax & 0xffff0000) | (((((R.ebp >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 4cdfa9: mov ax, bp
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 4cdfac: and ecx, 0xffff
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 4cdfb2: inc eax
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 4cdfb3: cmp ecx, eax
        if (R.cLE) { pc = 0x4cdfd4; continue; } // 4cdfb5: jle 0x4cdfd4
        pc = 0x4cdfb7; continue;
      case 0x4cdfb7:
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 4cdfb7: fild dword ptr [esp + 0x44]
        R.eax = ((R.eax & 0xffff0000) | (((((R.ebp >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 4cdfbb: mov ax, bp
        R.eax = ((R.eax & 0xffff0000) | (((R.incdec(((R.eax >>> 0) & 0xffff), 1, 16)) & 0xffff) << 0)) | 0; // 4cdfbe: inc ax
        R.st[0] = R.st[0] * 1.1; // 4cdfc0: fmul qword ptr [0x9689c0]
        R.m.w16(((R.esp + 0x67) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 4cdfc6: mov word ptr [esp + 0x67], ax
        R.ftol(); // 4cdfcb: call 0x945640
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 4cdfd0: mov dword ptr [esp + 0x44], eax
        pc = 0x4cdfd4; continue;
      case 0x4cdfd4:
        R.esi = (((R.esp + 0x48) | 0)) | 0; // 4cdfd4: lea esi, [esp + 0x48]
        R.edi = (0x3) | 0; // 4cdfd8: mov edi, 3
        pc = 0x4cdfdd; continue;
      case 0x4cdfdd:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4cdfdd: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 4cdfdf: cmp eax, -1
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 4cdfe2: mov dword ptr [esp + 0x14], eax
        if (R.cLE) { pc = 0x4cdff9; continue; } // 4cdfe6: jle 0x4cdff9
        pc = 0x4cdfe8; continue;
      case 0x4cdfe8:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 4cdfe8: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.25; // 4cdfec: fmul qword ptr [0x968928]
        R.ftol(); // 4cdff2: call 0x945640
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 4cdff7: mov dword ptr [esi], eax
        pc = 0x4cdff9; continue;
      case 0x4cdff9:
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 4cdff9: add esi, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 4cdffc: dec edi
        if (!R.zf) { pc = 0x4cdfdd; continue; } // 4cdffd: jne 0x4cdfdd
        pc = 0x4cdfff; continue;
      case 0x4cdfff:
        R.sub(R.m.u32(((R.esp + 0x44) | 0) >>> 0), 0x2710, 32); // 4cdfff: cmp dword ptr [esp + 0x44], 0x2710
        if (R.cLE) { pc = 0x4ce172; continue; } // 4ce007: jle 0x4ce172
        pc = 0x4ce00d; continue;
      case 0x4ce00d:
        R.fcom(R.st[0], 30.0); R.fpop(); // 4ce00d: fcomp qword ptr [0x968dd8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4ce013: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4ce015: test ah, 0x41
        if (!R.zf) { pc = 0x4ce174; continue; } // 4ce018: jne 0x4ce174
        pc = 0x4ce01e; continue;
      case 0x4ce01e:
        R.edx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 4ce01e: mov edx, dword ptr [0xae2c94]
        R.eax = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 4ce024: mov eax, dword ptr [0xae2c90]
        R.push((R.edx >>> 0)); // 4ce029: push edx
        R.push((R.eax >>> 0)); // 4ce02a: push eax
        R.ecx = (((R.esp + 0x6d) | 0)) | 0; // 4ce02b: lea ecx, [esp + 0x6d]
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 4ce02f: call 0x54cdb0
        R.ecx = ((R.eax >>> 0)) | 0; // 4ce034: mov ecx, eax
        R.eax = (0x92492493) | 0; // 4ce036: mov eax, 0x92492493
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 4ce03b: imul ecx
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 4ce03d: add edx, ecx
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 4ce03f: sar edx, 2
        R.ecx = ((R.edx >>> 0)) | 0; // 4ce042: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 4ce044: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 4ce047: add edx, ecx
        R.edi = ((R.edx >>> 0)) | 0; // 4ce049: mov edi, edx
        R.edx = (R.m.u32(((R.esp + 0x98) | 0) >>> 0)) | 0; // 4ce04b: mov edx, dword ptr [esp + 0x98]
        R.esi = ((R.edi >>> 0)) | 0; // 4ce052: mov esi, edi
        R.eax = (R.m.u32(((R.edx + 0x61) | 0) >>> 0)) | 0; // 4ce054: mov eax, dword ptr [edx + 0x61]
        { const p = BigInt(((R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0)) * BigInt((((R.esi >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.esi = (Number(BigInt.asIntN(32, p))) | 0; } // 4ce057: imul esi, dword ptr [esp + 0x44]
        R.ecx = (((R.m.u16(((R.eax + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 4ce05c: movsx ecx, word ptr [eax + 0xb]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 4ce060: mov dword ptr [esp + 0x14], ecx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.esi >>> 0)); // 4ce064: mov dword ptr [esp + 0x24], esi
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 4ce068: fild dword ptr [esp + 0x14]
        R.fpush(2.0); // 4ce06c: fld qword ptr [0x968950]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false, float: true }); // 4ce072: call 0x945ff0
        R.st[0] = R.st[0] * 0.00013333333333333334; // 4ce077: fmul qword ptr [0x968dd0]
        R.fcom(R.st[0], 8000.0); // 4ce07d: fcom qword ptr [0x968dc8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4ce083: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 4ce085: test ah, 1
        if (R.zf) { pc = 0x4ce090; continue; } // 4ce088: je 0x4ce090
        pc = 0x4ce08a; continue;
      case 0x4ce08a:
        R.m.wf64(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 4ce08a: fstp qword ptr [esp + 0x14]
        pc = 0x4ce0a2; continue; // 4ce08e: jmp 0x4ce0a2
      case 0x4ce090:
        R.fpop(); // 4ce090: fstp st(0)
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 4ce092: mov dword ptr [esp + 0x14], 0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x40bf4000); // 4ce09a: mov dword ptr [esp + 0x18], 0x40bf4000
        pc = 0x4ce0a2; continue;
      case 0x4ce0a2:
        R.fpush(R.f64(((R.esp + 0x30) | 0))); // 4ce0a2: fld qword ptr [esp + 0x30]
        R.st[0] = R.st[0] - 30.0; // 4ce0a6: fsub qword ptr [0x968dd8]
        R.fpush(2.0); // 4ce0ac: fld qword ptr [0x968950]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false, float: true }); // 4ce0b2: call 0x945ff0
        R.fcom(R.st[0], 1.0); // 4ce0b7: fcom qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4ce0bd: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4ce0bf: test ah, 0x41
        if (!R.zf) { pc = 0x4ce0ca; continue; } // 4ce0c2: jne 0x4ce0ca
        pc = 0x4ce0c4; continue;
      case 0x4ce0c4:
        R.m.wf64(((R.esp + 0x30) | 0) >>> 0, R.st[0]); R.fpop(); // 4ce0c4: fstp qword ptr [esp + 0x30]
        pc = 0x4ce0dc; continue; // 4ce0c8: jmp 0x4ce0dc
      case 0x4ce0ca:
        R.fpop(); // 4ce0ca: fstp st(0)
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, 0x0); // 4ce0cc: mov dword ptr [esp + 0x30], 0
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, 0x3ff00000); // 4ce0d4: mov dword ptr [esp + 0x34], 0x3ff00000
        pc = 0x4ce0dc; continue;
      case 0x4ce0dc:
        R.fpush(R.f64(((R.esp + 0x14) | 0))); // 4ce0dc: fld qword ptr [esp + 0x14]
        R.fpush(2.0); // 4ce0e0: fld qword ptr [0x968950]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false, float: true }); // 4ce0e6: call 0x945ff0
        R.st[0] = R.st[0] / R.f64(((R.esp + 0x30) | 0)); // 4ce0eb: fdiv qword ptr [esp + 0x30]
        R.ftol(); // 4ce0ef: call 0x945640
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 4ce0f4: fild dword ptr [esp + 0x24]
        R.ebp = ((R.eax >>> 0)) | 0; // 4ce0f8: mov ebp, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 4ce0fa: mov dword ptr [esp + 0x14], ebp
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 4ce0fe: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.5; // 4ce102: fmul qword ptr [0x968940]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 4ce108: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4ce10a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 4ce10c: test ah, 1
        if (R.zf) { pc = 0x4ce13e; continue; } // 4ce10f: je 0x4ce13e
        pc = 0x4ce111; continue;
      case 0x4ce111:
        R.sub((R.edi >>> 0), 0x68, 32); // 4ce111: cmp edi, 0x68
        if (R.cLE) { pc = 0x4ce13e; continue; } // 4ce114: jle 0x4ce13e
        pc = 0x4ce116; continue;
      case 0x4ce116:
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 4ce116: fild dword ptr [esp + 0x44]
        R.edi = (R.sub((R.edi >>> 0), 0x34, 32)) | 0; // 4ce11a: sub edi, 0x34
        R.st[0] = R.st[0] * 1.1; // 4ce11d: fmul qword ptr [0x9689c0]
        R.ftol(); // 4ce123: call 0x945640
        R.esi = ((R.edi >>> 0)) | 0; // 4ce128: mov esi, edi
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 4ce12a: mov dword ptr [esp + 0x44], eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.esi >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.esi = (Number(BigInt.asIntN(32, p))) | 0; } // 4ce12e: imul esi, eax
        R.sub((R.ebp >>> 0), (R.esi >>> 0), 32); // 4ce131: cmp ebp, esi
        if (R.cL) { pc = 0x4ce111; continue; } // 4ce133: jl 0x4ce111
        pc = 0x4ce135; continue;
      case 0x4ce135:
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4ce135: mov bp, word ptr [0xae2c92]
        pc = 0x4ce174; continue; // 4ce13c: jmp 0x4ce174
      case 0x4ce13e:
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 4ce13e: cmp esi, ebp
        if (R.cLE) { pc = 0x4ce169; continue; } // 4ce140: jle 0x4ce169
        pc = 0x4ce142; continue;
      case 0x4ce142:
        R.eax = ((R.ebp >>> 0)) | 0; // 4ce142: mov eax, ebp
        R.edx = R.eax < 0 ? -1 : 0; // 4ce144: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.edi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 4ce145: idiv edi
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 4ce147: mov dword ptr [esp + 0x24], eax
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 4ce14b: fild dword ptr [esp + 0x24]
        R.fcom(R.st[0], R.f64(((R.esp + 0x28) | 0))); // 4ce14f: fcom qword ptr [esp + 0x28]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4ce153: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 4ce155: test ah, 1
        if (R.zf) { pc = 0x4ce167; continue; } // 4ce158: je 0x4ce167
        pc = 0x4ce15a; continue;
      case 0x4ce15a:
        R.m.wf64(((R.esp + 0x28) | 0) >>> 0, R.st[0]); R.fpop(); // 4ce15a: fstp qword ptr [esp + 0x28]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4ce15e: mov bp, word ptr [0xae2c92]
        pc = 0x4ce174; continue; // 4ce165: jmp 0x4ce174
      case 0x4ce167:
        R.fpop(); // 4ce167: fstp st(0)
        pc = 0x4ce169; continue;
      case 0x4ce169:
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4ce169: mov bp, word ptr [0xae2c92]
        pc = 0x4ce174; continue; // 4ce170: jmp 0x4ce174
      case 0x4ce172:
        R.fpop(); // 4ce172: fstp st(0)
        pc = 0x4ce174; continue;
      case 0x4ce174:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 4ce174: test ebx, ebx
        if (R.zf) { pc = 0x4ce1c6; continue; } // 4ce176: je 0x4ce1c6
        pc = 0x4ce178; continue;
      case 0x4ce178:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x67) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4ce178: mov dx, word ptr [esp + 0x67]
        R.sub(R.m.u16(((R.ebx + 0x2f) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16); // 4ce17d: cmp word ptr [ebx + 0x2f], dx
        if (R.cf) { pc = 0x4ce18a; continue; } // 4ce181: jb 0x4ce18a
        pc = 0x4ce183; continue;
      case 0x4ce183:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4ce183: xor eax, eax
        pc = 0x4ce42a; continue; // 4ce185: jmp 0x4ce42a
      case 0x4ce18a:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 4ce18a: mov ecx, dword ptr [0xb63d28]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 4ce190: test ecx, ecx
        if (R.zf) { pc = 0x4ce1c6; continue; } // 4ce192: je 0x4ce1c6
        pc = 0x4ce194; continue;
      case 0x4ce194:
        R.esi = (R.m.u32(((R.esp + 0x98) | 0) >>> 0)) | 0; // 4ce194: mov esi, dword ptr [esp + 0x98]
        R.push((R.esi >>> 0)); // 4ce19b: push esi
        R.call(0x62ed70, { n: 1, thisEcx: true, calleeClean: true }); // 4ce19c: call 0x62ed70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4ce1a1: test eax, eax
        if (R.zf) { pc = 0x4ce1bf; continue; } // 4ce1a3: je 0x4ce1bf
        pc = 0x4ce1a5; continue;
      case 0x4ce1a5:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 4ce1a5: mov ecx, dword ptr [0xb63d28]
        R.push((R.esi >>> 0)); // 4ce1ab: push esi
        R.call(0x62ed70, { n: 1, thisEcx: true, calleeClean: true }); // 4ce1ac: call 0x62ed70
        R.sub(R.m.u16(((R.eax + 0x2c) | 0) >>> 0), 0x46, 16); // 4ce1b1: cmp word ptr [eax + 0x2c], 0x46
        if (R.cLE) { pc = 0x4ce1bf; continue; } // 4ce1b6: jle 0x4ce1bf
        pc = 0x4ce1b8; continue;
      case 0x4ce1b8:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4ce1b8: xor eax, eax
        pc = 0x4ce42a; continue; // 4ce1ba: jmp 0x4ce42a
      case 0x4ce1bf:
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4ce1bf: mov bp, word ptr [0xae2c92]
        pc = 0x4ce1c6; continue;
      case 0x4ce1c6:
        R.sub(R.m.u8(((0xae233c) | 0) >>> 0), 0x1, 8); // 4ce1c6: cmp byte ptr [0xae233c], 1
        if (!R.zf) { pc = 0x4ce1ef; continue; } // 4ce1cd: jne 0x4ce1ef
        pc = 0x4ce1cf; continue;
      case 0x4ce1cf:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4ce1cf: xor eax, eax
        R.eax = ((R.eax & 0xffff0000) | (((((R.ebp >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 4ce1d1: mov ax, bp
        R.ecx = ((R.eax >>> 0)) | 0; // 4ce1d4: mov ecx, eax
        R.eax = (R.m.u32(((R.esp + 0x67) | 0) >>> 0)) | 0; // 4ce1d6: mov eax, dword ptr [esp + 0x67]
        R.ecx = (R.add((R.ecx >>> 0), 0x5, 32)) | 0; // 4ce1da: add ecx, 5
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 4ce1dd: and eax, 0xffff
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4ce1e2: cmp eax, ecx
        if (R.cLE) { pc = 0x4ce1ef; continue; } // 4ce1e4: jle 0x4ce1ef
        pc = 0x4ce1e6; continue;
      case 0x4ce1e6:
        R.ebp = ((R.ebp & 0xffff0000) | (((R.add(((R.ebp >>> 0) & 0xffff), 0x5, 16)) & 0xffff) << 0)) | 0; // 4ce1e6: add bp, 5
        R.m.w16(((R.esp + 0x67) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 4ce1ea: mov word ptr [esp + 0x67], bp
        pc = 0x4ce1ef; continue;
      case 0x4ce1ef:
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 4ce1ef: fild dword ptr [esp + 0x44]
        R.fpush(R.f64(((R.esp + 0x28) | 0))); // 4ce1f3: fld qword ptr [esp + 0x28]
        R.st[0] = R.st[0] * 1.4; // 4ce1f7: fmul qword ptr [0x968dc0]
        R.fpush(R.st[1]); // 4ce1fd: fld st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 4ce1ff: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4ce201: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4ce203: test ah, 0x41
        if (!R.zf) { pc = 0x4ce211; continue; } // 4ce206: jne 0x4ce211
        pc = 0x4ce208; continue;
      case 0x4ce208:
        R.fpop(); // 4ce208: fstp st(0)
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4ce20a: xor eax, eax
        pc = 0x4ce42a; continue; // 4ce20c: jmp 0x4ce42a
      case 0x4ce211:
        R.fcom(R.st[0], R.f64(((R.esp + 0x28) | 0))); // 4ce211: fcom qword ptr [esp + 0x28]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4ce215: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4ce217: test ah, 0x41
        if (!R.zf) { pc = 0x4ce288; continue; } // 4ce21a: jne 0x4ce288
        pc = 0x4ce21c; continue;
      case 0x4ce21c:
        R.fpush(1.0); // 4ce21c: fld qword ptr [0x967890]
        R.fcom(R.st[0], R.f64(((R.esp + 0x28) | 0))); R.fpop(); // 4ce222: fcomp qword ptr [esp + 0x28]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4ce226: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4ce228: test ah, 0x41
        if (!R.zf) { pc = 0x4ce235; continue; } // 4ce22b: jne 0x4ce235
        pc = 0x4ce22d; continue;
      case 0x4ce22d:
        R.fpush(1.0); // 4ce22d: fld qword ptr [0x967890]
        pc = 0x4ce239; continue; // 4ce233: jmp 0x4ce239
      case 0x4ce235:
        R.fpush(R.f64(((R.esp + 0x28) | 0))); // 4ce235: fld qword ptr [esp + 0x28]
        pc = 0x4ce239; continue;
      case 0x4ce239:
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 4ce239: fxch st(1)
        R.st[0] = R.st[0] / R.st[1]; // 4ce23b: fdiv st(1)
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 4ce23d: fxch st(1)
        R.fpop(); // 4ce23f: fstp st(0)
        R.fpush(R.m.s32(((R.esp + 0x40) | 0) >>> 0)); // 4ce241: fild dword ptr [esp + 0x40]
        R.st[0] = R.st[0] * R.st[1]; // 4ce245: fmul st(1)
        R.ftol(); // 4ce247: call 0x945640
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 4ce24c: mov dword ptr [esp + 0x40], eax
        R.esi = (((R.esp + 0x48) | 0)) | 0; // 4ce250: lea esi, [esp + 0x48]
        R.edi = (0x3) | 0; // 4ce254: mov edi, 3
        pc = 0x4ce259; continue;
      case 0x4ce259:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4ce259: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 4ce25b: cmp eax, -1
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 4ce25e: mov dword ptr [esp + 0x24], eax
        if (R.cLE) { pc = 0x4ce271; continue; } // 4ce262: jle 0x4ce271
        pc = 0x4ce264; continue;
      case 0x4ce264:
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 4ce264: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * R.st[1]; // 4ce268: fmul st(1)
        R.ftol(); // 4ce26a: call 0x945640
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 4ce26f: mov dword ptr [esi], eax
        pc = 0x4ce271; continue;
      case 0x4ce271:
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 4ce271: add esi, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 4ce274: dec edi
        if (!R.zf) { pc = 0x4ce259; continue; } // 4ce275: jne 0x4ce259
        pc = 0x4ce277; continue;
      case 0x4ce277:
        R.fpop(); // 4ce277: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x28) | 0))); // 4ce279: fld qword ptr [esp + 0x28]
        R.ftol(); // 4ce27d: call 0x945640
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 4ce282: mov dword ptr [esp + 0x44], eax
        pc = 0x4ce28a; continue; // 4ce286: jmp 0x4ce28a
      case 0x4ce288:
        R.fpop(); // 4ce288: fstp st(0)
        pc = 0x4ce28a; continue;
      case 0x4ce28a:
        R.push(0x0); // 4ce28a: push 0
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 4ce28c: lea ecx, [esp + 0x3c]
        R.call(0x867520, { n: 1, thisEcx: true, calleeClean: true }); // 4ce290: call 0x867520
        R.esi = (R.m.u32(((R.esp + 0xa0) | 0) >>> 0)) | 0; // 4ce295: mov esi, dword ptr [esp + 0xa0]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4ce29c: test esi, esi
        if (R.zf) { pc = 0x4ce3ab; continue; } // 4ce29e: je 0x4ce3ab
        pc = 0x4ce2a4; continue;
      case 0x4ce2a4:
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 4ce2a4: mov edx, dword ptr [esp + 0x38]
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 4ce2a8: mov eax, dword ptr [esp + 0x3c]
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 4ce2ac: mov ecx, dword ptr [esp + 0x40]
        R.m.w32(((R.esi) | 0) >>> 0, (R.edx >>> 0)); // 4ce2b0: mov dword ptr [esi], edx
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 4ce2b2: mov edx, dword ptr [esp + 0x44]
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 4ce2b6: mov dword ptr [esi + 4], eax
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 4ce2b9: mov eax, dword ptr [esp + 0x48]
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 4ce2bd: mov dword ptr [esi + 8], ecx
        R.ecx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 4ce2c0: mov ecx, dword ptr [esp + 0x4c]
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 4ce2c4: mov dword ptr [esi + 0xc], edx
        R.edx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 4ce2c7: mov edx, dword ptr [esp + 0x50]
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 4ce2cb: mov dword ptr [esi + 0x10], eax
        R.eax = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 4ce2ce: mov eax, dword ptr [esp + 0x54]
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 4ce2d2: mov dword ptr [esi + 0x14], ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x58) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ce2d5: mov cl, byte ptr [esp + 0x58]
        R.m.w32(((R.esi + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 4ce2d9: mov dword ptr [esi + 0x18], edx
        R.edx = (R.m.u32(((R.esp + 0x59) | 0) >>> 0)) | 0; // 4ce2dc: mov edx, dword ptr [esp + 0x59]
        R.m.w32(((R.esi + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 4ce2e0: mov dword ptr [esi + 0x1c], eax
        R.m.w8(((R.esi + 0x20) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4ce2e3: mov byte ptr [esi + 0x20], cl
        R.eax = (((R.esp + 0x5d) | 0)) | 0; // 4ce2e6: lea eax, [esp + 0x5d]
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 4ce2ea: lea ecx, [esp + 0x30]
        R.push((R.eax >>> 0)); // 4ce2ee: push eax
        R.push((R.ecx >>> 0)); // 4ce2ef: push ecx
        R.ecx = (((R.esi + 0x25) | 0)) | 0; // 4ce2f0: lea ecx, [esi + 0x25]
        R.m.w32(((R.esi + 0x21) | 0) >>> 0, (R.edx >>> 0)); // 4ce2f3: mov dword ptr [esi + 0x21], edx
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4ce2f6: call 0x417c10
        R.edx = (((R.esp + 0x65) | 0)) | 0; // 4ce2fb: lea edx, [esp + 0x65]
        R.eax = (((R.esp + 0x30) | 0)) | 0; // 4ce2ff: lea eax, [esp + 0x30]
        R.push((R.edx >>> 0)); // 4ce303: push edx
        R.push((R.eax >>> 0)); // 4ce304: push eax
        R.ecx = (((R.esi + 0x2d) | 0)) | 0; // 4ce305: lea ecx, [esi + 0x2d]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4ce308: call 0x417c10
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x6d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ce30d: mov cl, byte ptr [esp + 0x6d]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ce311: mov dl, byte ptr [esi + 0x35]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4ce314: mov al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.shl(((R.eax >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 4ce316: shl al, 2
        R.eax = ((R.eax & 0xffffff00) | (((R.sar(((R.eax >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 4ce319: sar al, 2
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4ce31c: xor al, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 4ce31e: and al, 0x3f
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4ce320: xor al, dl
        R.edx = ((R.edx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4ce322: mov dl, cl
        R.edx = ((R.edx & 0xffffff00) | (((R.shl(((R.edx >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 4ce324: shl dl, 1
        R.edx = ((R.edx & 0xffffff00) | (((R.sar(((R.edx >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 4ce326: sar dl, 1
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4ce328: xor dl, al
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xc0, 8)) & 0xff) << 0)) | 0; // 4ce32a: and dl, 0xc0
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4ce32d: xor dl, cl
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4ce32f: xor dl, al
        R.eax = (R.m.u32(((R.esp + 0x6e) | 0) >>> 0)) | 0; // 4ce331: mov eax, dword ptr [esp + 0x6e]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x7f, 8)) & 0xff) << 0)) | 0; // 4ce335: and dl, 0x7f
        R.m.w32(((R.esi + 0x36) | 0) >>> 0, (R.eax >>> 0)); // 4ce338: mov dword ptr [esi + 0x36], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x75) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ce33b: mov al, byte ptr [esp + 0x75]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4ce33f: xor dl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x72) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ce341: mov cl, byte ptr [esp + 0x72]
        R.m.w8(((R.esi + 0x35) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4ce345: mov byte ptr [esi + 0x35], dl
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x73) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4ce348: mov dx, word ptr [esp + 0x73]
        R.m.w8(((R.esi + 0x3a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4ce34d: mov byte ptr [esi + 0x3a], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x76) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ce350: mov cl, byte ptr [esp + 0x76]
        R.m.w16(((R.esi + 0x3b) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 4ce354: mov word ptr [esi + 0x3b], dx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x77) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ce358: mov dl, byte ptr [esp + 0x77]
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4ce35c: mov byte ptr [esi + 0x3d], al
        R.eax = (R.m.u32(((R.esp + 0x78) | 0) >>> 0)) | 0; // 4ce35f: mov eax, dword ptr [esp + 0x78]
        R.m.w8(((R.esi + 0x3e) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4ce363: mov byte ptr [esi + 0x3e], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x7c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ce366: mov cl, byte ptr [esp + 0x7c]
        R.m.w8(((R.esi + 0x3f) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4ce36a: mov byte ptr [esi + 0x3f], dl
        R.edx = (R.m.u32(((R.esp + 0x7d) | 0) >>> 0)) | 0; // 4ce36d: mov edx, dword ptr [esp + 0x7d]
        R.m.w32(((R.esi + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 4ce371: mov dword ptr [esi + 0x40], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x81) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ce374: mov al, byte ptr [esp + 0x81]
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4ce37b: mov byte ptr [esi + 0x44], cl
        R.ecx = (R.m.u32(((R.esp + 0x82) | 0) >>> 0)) | 0; // 4ce37e: mov ecx, dword ptr [esp + 0x82]
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, (R.edx >>> 0)); // 4ce385: mov dword ptr [esi + 0x45], edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x86) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ce388: mov dl, byte ptr [esp + 0x86]
        R.m.w8(((R.esi + 0x49) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4ce38f: mov byte ptr [esi + 0x49], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ce392: mov al, byte ptr [esi + 0x4f]
        R.m.w32(((R.esi + 0x4a) | 0) >>> 0, (R.ecx >>> 0)); // 4ce395: mov dword ptr [esi + 0x4a], ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x87) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ce398: mov cl, byte ptr [esp + 0x87]
        R.m.w8(((R.esi + 0x4e) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4ce39f: mov byte ptr [esi + 0x4e], dl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4ce3a2: mov byte ptr [esp + 0x13], al
        R.m.w8(((R.esi + 0x4f) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4ce3a6: mov byte ptr [esi + 0x4f], cl
        pc = 0x4ce425; continue; // 4ce3a9: jmp 0x4ce425
      case 0x4ce3ab:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xb0) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ce3ab: mov al, byte ptr [esp + 0xb0]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 4ce3b2: cmp al, 2
        if (R.zf) { pc = 0x4ce3fc; continue; } // 4ce3b4: je 0x4ce3fc
        pc = 0x4ce3b6; continue;
      case 0x4ce3b6:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 4ce3b6: test ebx, ebx
        if (R.zf) { pc = 0x4ce425; continue; } // 4ce3b8: je 0x4ce425
        pc = 0x4ce3ba; continue;
      case 0x4ce3ba:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 4ce3ba: cmp al, 1
        if (!R.zf) { pc = 0x4ce425; continue; } // 4ce3bc: jne 0x4ce425
        pc = 0x4ce3be; continue;
      case 0x4ce3be:
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 4ce3be: lea edx, [esp + 0x28]
        R.push(0x96); // 4ce3c2: push 0x96
        R.push((R.edx >>> 0)); // 4ce3c7: push edx
        R.ecx = (0xae1068) | 0; // 4ce3c8: mov ecx, 0xae1068
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4ce3cd: call 0x54c5b0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4ce3d2: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4ce3d4: mov eax, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ecx >>> 0)); // 4ce3d7: mov dword ptr [esp + 0x30], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x32) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4ce3db: mov dx, word ptr [esp + 0x32]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 4ce3e0: mov dword ptr [esp + 0x34], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x2f) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4ce3e4: mov ax, word ptr [ebx + 0x2f]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 4ce3e8: cmp dx, ax
        if (R.cf) { pc = 0x4ce3fc; continue; } // 4ce3eb: jb 0x4ce3fc
        pc = 0x4ce3ed; continue;
      case 0x4ce3ed:
        if (!R.cBE) { pc = 0x4ce425; continue; } // 4ce3ed: ja 0x4ce425
        pc = 0x4ce3ef; continue;
      case 0x4ce3ef:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4ce3ef: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.ebx + 0x2d) | 0) >>> 0), 16); // 4ce3f1: cmp cx, word ptr [ebx + 0x2d]
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 4ce3f5: setl al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4ce3f8: test eax, eax
        if (R.zf) { pc = 0x4ce425; continue; } // 4ce3fa: je 0x4ce425
        pc = 0x4ce3fc; continue;
      case 0x4ce3fc:
        R.ecx = (R.m.u32(((R.esp + 0x98) | 0) >>> 0)) | 0; // 4ce3fc: mov ecx, dword ptr [esp + 0x98]
        R.eax = (R.m.u32(((R.esp + 0xa4) | 0) >>> 0)) | 0; // 4ce403: mov eax, dword ptr [esp + 0xa4]
        R.push(0x0); // 4ce40a: push 0
        R.push(0x1); // 4ce40c: push 1
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ce40e: mov dl, byte ptr [ecx + 0x3d]
        R.push(0x0); // 4ce411: push 0
        R.push((R.edx >>> 0)); // 4ce413: push edx
        R.push(0xffffffff); // 4ce414: push -1
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 4ce416: lea ecx, [esp + 0x4c]
        R.push((R.eax >>> 0)); // 4ce41a: push eax
        R.push((R.ecx >>> 0)); // 4ce41b: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 4ce41c: mov ecx, dword ptr [esp + 0x3c]
        R.call(0x4cc490, { n: 7, thisEcx: true, calleeClean: true }); // 4ce420: call 0x4cc490
        pc = 0x4ce425; continue;
      case 0x4ce425:
        R.eax = (0x1) | 0; // 4ce425: mov eax, 1
        pc = 0x4ce42a; continue;
      case 0x4ce42a:
        R.ecx = (R.m.u32(((R.esp + 0x88) | 0) >>> 0)) | 0; // 4ce42a: mov ecx, dword ptr [esp + 0x88]
        R.edi = (R.pop()) | 0; // 4ce431: pop edi
        R.esi = (R.pop()) | 0; // 4ce432: pop esi
        R.ebp = (R.pop()) | 0; // 4ce433: pop ebp
        R.ebx = (R.pop()) | 0; // 4ce434: pop ebx
        /* fs */ // 4ce435: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x84, 32)) | 0; // 4ce43c: add esp, 0x84
        return R.ret(7); // 4ce442: ret 0x1c
      default: throw new Error(`f_4cda70: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
