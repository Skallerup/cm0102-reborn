// 0x538ec0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53a610=6, 53aa10=3, 8b3640=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_538ec0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x538ec0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x538ec0:
        R.esp = (R.sub((R.esp >>> 0), 0x278, 32)) | 0; // 538ec0: sub esp, 0x278
        R.push((R.esi >>> 0)); // 538ec6: push esi
        R.esi = (R.m.u32(((R.esp + 0x280) | 0) >>> 0)) | 0; // 538ec7: mov esi, dword ptr [esp + 0x280]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 538ece: test esi, esi
        if (R.zf) { pc = 0x53947b; continue; } // 538ed0: je 0x53947b
        pc = 0x538ed6; continue;
      case 0x538ed6:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 538ed6: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 538ed9: test eax, eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 538edb: mov dword ptr [esp + 0x20], eax
        if (R.zf) { pc = 0x53947b; continue; } // 538edf: je 0x53947b
        pc = 0x538ee5; continue;
      case 0x538ee5:
        R.ecx = (R.m.u32(((0xde1f44) | 0) >>> 0)) | 0; // 538ee5: mov ecx, dword ptr [0xde1f44]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 538eeb: test ecx, ecx
        if (R.zf) { pc = 0x538ef7; continue; } // 538eed: je 0x538ef7
        pc = 0x538eef; continue;
      case 0x538eef:
        R.push(0x0); // 538eef: push 0
        R.push((R.esi >>> 0)); // 538ef1: push esi
        R.call(0x8b3640, { n: 2, thisEcx: true, calleeClean: true }); // 538ef2: call 0x8b3640
        pc = 0x538ef7; continue;
      case 0x538ef7:
        R.esi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 538ef7: mov esi, dword ptr [esi + 0x61]
        R.push((R.ebx >>> 0)); // 538efa: push ebx
        R.push((R.edi >>> 0)); // 538efb: push edi
        R.ecx = (((R.m.u8(((R.esi + 0x2f) | 0) >>> 0)) << 24 >> 24)) | 0; // 538efc: movsx ecx, byte ptr [esi + 0x2f]
        R.eax = (((R.m.u8(((R.esi + 0x1b) | 0) >>> 0)) << 24 >> 24)) | 0; // 538f00: movsx eax, byte ptr [esi + 0x1b]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 538f04: mov dword ptr [esp + 0x10], ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 538f08: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 538f0c: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * -0.8; // 538f10: fmul qword ptr [0x969548]
        R.ftol(); // 538f16: call 0x945640
        R.edx = (((R.m.u8(((R.esi + 0x36) | 0) >>> 0)) << 24 >> 24)) | 0; // 538f1b: movsx edx, byte ptr [esi + 0x36]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 538f1f: mov dword ptr [esp + 0x10], edx
        R.ebx = ((R.eax >>> 0)) | 0; // 538f23: mov ebx, eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 538f25: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.5; // 538f29: fmul qword ptr [0x968940]
        R.ftol(); // 538f2f: call 0x945640
        R.edi = ((R.eax >>> 0)) | 0; // 538f34: mov edi, eax
        R.eax = (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) << 24 >> 24)) | 0; // 538f36: movsx eax, byte ptr [esi + 0x2e]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 538f3a: mov dword ptr [esp + 0x10], eax
        R.edi = (R.sub((R.edi >>> 0), (R.ebx >>> 0), 32)) | 0; // 538f3e: sub edi, ebx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 538f40: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * -0.5; // 538f44: fmul qword ptr [0x969540]
        R.ftol(); // 538f4a: call 0x945640
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 538f4f: fild dword ptr [esp + 0x18]
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 538f53: sub edi, eax
        R.st[0] = R.st[0] * -1.2; // 538f55: fmul qword ptr [0x969538]
        R.ftol(); // 538f5b: call 0x945640
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 538f60: mov cl, byte ptr [esi + 0x30]
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 538f63: sub edi, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 538f65: mov al, byte ptr [esi + 0x3b]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 538f68: cmp al, cl
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 538f6a: mov bl, al
        if (R.cL) { pc = 0x538f70; continue; } // 538f6c: jl 0x538f70
        pc = 0x538f6e; continue;
      case 0x538f6e:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 538f6e: mov bl, cl
        pc = 0x538f70; continue;
      case 0x538f70:
        R.ecx = (((R.m.u8(((R.esi + 0x40) | 0) >>> 0)) << 24 >> 24)) | 0; // 538f70: movsx ecx, byte ptr [esi + 0x40]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 538f74: mov dword ptr [esp + 0x10], ecx
        R.push((R.ebp >>> 0)); // 538f78: push ebp
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 538f79: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * -0.8; // 538f7d: fmul qword ptr [0x969548]
        R.ftol(); // 538f83: call 0x945640
        R.edx = (((R.m.u8(((R.esi + 0x3f) | 0) >>> 0)) << 24 >> 24)) | 0; // 538f88: movsx edx, byte ptr [esi + 0x3f]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 538f8c: mov dword ptr [esp + 0x14], edx
        R.ebp = ((R.eax >>> 0)) | 0; // 538f90: mov ebp, eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 538f92: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.8; // 538f96: fmul qword ptr [0x9689b0]
        R.ftol(); // 538f9c: call 0x945640
        R.edx = ((R.eax >>> 0)) | 0; // 538fa1: mov edx, eax
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 538fa3: movsx eax, bl
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 538fa6: mov dword ptr [esp + 0x14], eax
        R.edx = (R.sub((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 538faa: sub edx, ebp
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 538fac: fild dword ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 538fb0: mov dword ptr [esp + 0x14], edx
        R.st[0] = R.st[0] * -0.75; // 538fb4: fmul qword ptr [0x969530]
        R.ftol(); // 538fba: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 538fbf: mov ecx, dword ptr [esp + 0x14]
        R.edx = (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 538fc3: movsx edx, byte ptr [esi + 0x44]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 538fc7: sub ecx, eax
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 538fc9: add edi, ecx
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 538fcb: add edx, edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 538fcd: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 538fd1: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.3605442176870748; // 538fd5: fmul qword ptr [0x969528]
        R.ftol(); // 538fdb: call 0x945640
        R.ebp = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 538fe0: mov ebp, dword ptr [esp + 0x2c]
        R.ecx = ((R.eax >>> 0)) | 0; // 538fe4: mov ecx, eax
        R.eax = (((R.m.u16(((R.ebp + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 538fe6: movsx eax, word ptr [ebp + 5]
        R.edx = R.eax < 0 ? -1 : 0; // 538fea: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 538feb: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 538fed: sar eax, 1
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 538fef: sub eax, ecx
        R.eax = (R.add((R.eax >>> 0), 0x37, 32)) | 0; // 538ff1: add eax, 0x37
        R.edx = R.eax < 0 ? -1 : 0; // 538ff4: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 538ff5: sub eax, edx
        R.edi = ((R.eax >>> 0)) | 0; // 538ff7: mov edi, eax
        R.edi = (R.sar((R.edi >>> 0), 0x1, 32)) | 0; // 538ff9: sar edi, 1
        R.sub((R.edi >>> 0), 0xfffffff2, 32); // 538ffb: cmp edi, -0xe
        if (!R.cL) { pc = 0x5390e6; continue; } // 538ffe: jge 0x5390e6
        pc = 0x539004; continue;
      case 0x539004:
        R.eax = (0x88888889) | 0; // 539004: mov eax, 0x88888889
        { const p = BigInt(R.eax | 0) * BigInt((((R.edi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 539009: imul edi
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 53900b: add edx, edi
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 53900d: sar edx, 3
        R.eax = ((R.edx >>> 0)) | 0; // 539010: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 539012: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 539015: add edx, eax
        R.sub((R.edx >>> 0), 0xfffffffe, 32); // 539017: cmp edx, -2
        R.eax = ((R.edx >>> 0)) | 0; // 53901a: mov eax, edx
        if (!R.cLE) { pc = 0x539023; continue; } // 53901c: jg 0x539023
        pc = 0x53901e; continue;
      case 0x53901e:
        R.eax = (0xfffffffe) | 0; // 53901e: mov eax, 0xfffffffe
        pc = 0x539023; continue;
      case 0x539023:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 539023: mov ecx, dword ptr [esp + 0x1c]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 539027: add eax, ecx
        R.sub((R.eax >>> 0), 0x1, 32); // 539029: cmp eax, 1
        if (!R.cL) { pc = 0x539035; continue; } // 53902c: jge 0x539035
        pc = 0x53902e; continue;
      case 0x53902e:
        R.eax = (0x1) | 0; // 53902e: mov eax, 1
        pc = 0x539043; continue; // 539033: jmp 0x539043
      case 0x539035:
        R.sub((R.edx >>> 0), 0xfffffffe, 32); // 539035: cmp edx, -2
        R.eax = ((R.edx >>> 0)) | 0; // 539038: mov eax, edx
        if (!R.cLE) { pc = 0x539041; continue; } // 53903a: jg 0x539041
        pc = 0x53903c; continue;
      case 0x53903c:
        R.eax = (0xfffffffe) | 0; // 53903c: mov eax, 0xfffffffe
        pc = 0x539041; continue;
      case 0x539041:
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 539041: add eax, ecx
        pc = 0x539043; continue;
      case 0x539043:
        R.sub((R.edx >>> 0), 0xfffffffe, 32); // 539043: cmp edx, -2
        R.m.w8(((R.esi + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 539046: mov byte ptr [esi + 0x1b], al
        R.ecx = ((R.edx >>> 0)) | 0; // 539049: mov ecx, edx
        if (!R.cLE) { pc = 0x539052; continue; } // 53904b: jg 0x539052
        pc = 0x53904d; continue;
      case 0x53904d:
        R.ecx = (0xfffffffe) | 0; // 53904d: mov ecx, 0xfffffffe
        pc = 0x539052; continue;
      case 0x539052:
        R.ebx = (R.m.u32(((R.esp + 0x28c) | 0) >>> 0)) | 0; // 539052: mov ebx, dword ptr [esp + 0x28c]
        R.esi = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 539059: mov esi, dword ptr [ebx + 0x61]
        R.eax = (((R.m.u8(((R.esi + 0x36) | 0) >>> 0)) << 24 >> 24)) | 0; // 53905c: movsx eax, byte ptr [esi + 0x36]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 539060: add ecx, eax
        R.sub((R.ecx >>> 0), 0x1, 32); // 539062: cmp ecx, 1
        if (!R.cL) { pc = 0x53906e; continue; } // 539065: jge 0x53906e
        pc = 0x539067; continue;
      case 0x539067:
        R.eax = (0x1) | 0; // 539067: mov eax, 1
        pc = 0x53907c; continue; // 53906c: jmp 0x53907c
      case 0x53906e:
        R.sub((R.edx >>> 0), 0xfffffffe, 32); // 53906e: cmp edx, -2
        R.ecx = ((R.edx >>> 0)) | 0; // 539071: mov ecx, edx
        if (!R.cLE) { pc = 0x53907a; continue; } // 539073: jg 0x53907a
        pc = 0x539075; continue;
      case 0x539075:
        R.ecx = (0xfffffffe) | 0; // 539075: mov ecx, 0xfffffffe
        pc = 0x53907a; continue;
      case 0x53907a:
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 53907a: add eax, ecx
        pc = 0x53907c; continue;
      case 0x53907c:
        R.sub((R.edx >>> 0), 0xfffffffe, 32); // 53907c: cmp edx, -2
        R.m.w8(((R.esi + 0x36) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 53907f: mov byte ptr [esi + 0x36], al
        R.ecx = ((R.edx >>> 0)) | 0; // 539082: mov ecx, edx
        if (!R.cLE) { pc = 0x53908b; continue; } // 539084: jg 0x53908b
        pc = 0x539086; continue;
      case 0x539086:
        R.ecx = (0xfffffffe) | 0; // 539086: mov ecx, 0xfffffffe
        pc = 0x53908b; continue;
      case 0x53908b:
        R.esi = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 53908b: mov esi, dword ptr [ebx + 0x61]
        R.eax = (((R.m.u8(((R.esi + 0x40) | 0) >>> 0)) << 24 >> 24)) | 0; // 53908e: movsx eax, byte ptr [esi + 0x40]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 539092: add ecx, eax
        R.sub((R.ecx >>> 0), 0x1, 32); // 539094: cmp ecx, 1
        if (!R.cL) { pc = 0x5390a0; continue; } // 539097: jge 0x5390a0
        pc = 0x539099; continue;
      case 0x539099:
        R.eax = (0x1) | 0; // 539099: mov eax, 1
        pc = 0x5390ae; continue; // 53909e: jmp 0x5390ae
      case 0x5390a0:
        R.sub((R.edx >>> 0), 0xfffffffe, 32); // 5390a0: cmp edx, -2
        R.ecx = ((R.edx >>> 0)) | 0; // 5390a3: mov ecx, edx
        if (!R.cLE) { pc = 0x5390ac; continue; } // 5390a5: jg 0x5390ac
        pc = 0x5390a7; continue;
      case 0x5390a7:
        R.ecx = (0xfffffffe) | 0; // 5390a7: mov ecx, 0xfffffffe
        pc = 0x5390ac; continue;
      case 0x5390ac:
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5390ac: add eax, ecx
        pc = 0x5390ae; continue;
      case 0x5390ae:
        R.sub((R.edx >>> 0), 0xfffffffe, 32); // 5390ae: cmp edx, -2
        R.m.w8(((R.esi + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5390b1: mov byte ptr [esi + 0x40], al
        R.ecx = ((R.edx >>> 0)) | 0; // 5390b4: mov ecx, edx
        if (!R.cLE) { pc = 0x5390bd; continue; } // 5390b6: jg 0x5390bd
        pc = 0x5390b8; continue;
      case 0x5390b8:
        R.ecx = (0xfffffffe) | 0; // 5390b8: mov ecx, 0xfffffffe
        pc = 0x5390bd; continue;
      case 0x5390bd:
        R.esi = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 5390bd: mov esi, dword ptr [ebx + 0x61]
        R.eax = (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 5390c0: movsx eax, byte ptr [esi + 0x44]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5390c4: add ecx, eax
        R.sub((R.ecx >>> 0), 0x1, 32); // 5390c6: cmp ecx, 1
        if (!R.cL) { pc = 0x5390d5; continue; } // 5390c9: jge 0x5390d5
        pc = 0x5390cb; continue;
      case 0x5390cb:
        R.eax = (0x1) | 0; // 5390cb: mov eax, 1
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5390d0: mov byte ptr [esi + 0x44], al
        pc = 0x5390ed; continue; // 5390d3: jmp 0x5390ed
      case 0x5390d5:
        R.sub((R.edx >>> 0), 0xfffffffe, 32); // 5390d5: cmp edx, -2
        if (!R.cLE) { pc = 0x5390df; continue; } // 5390d8: jg 0x5390df
        pc = 0x5390da; continue;
      case 0x5390da:
        R.edx = (0xfffffffe) | 0; // 5390da: mov edx, 0xfffffffe
        pc = 0x5390df; continue;
      case 0x5390df:
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5390df: add eax, edx
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5390e1: mov byte ptr [esi + 0x44], al
        pc = 0x5390ed; continue; // 5390e4: jmp 0x5390ed
      case 0x5390e6:
        R.ebx = (R.m.u32(((R.esp + 0x28c) | 0) >>> 0)) | 0; // 5390e6: mov ebx, dword ptr [esp + 0x28c]
        pc = 0x5390ed; continue;
      case 0x5390ed:
        R.ecx = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 5390ed: mov ecx, dword ptr [ebx + 0x61]
        R.esi = (((R.edi + -0x14) | 0)) | 0; // 5390f0: lea esi, [edi - 0x14]
        R.eax = (((R.m.u8(((R.ecx + 0x36) | 0) >>> 0)) << 24 >> 24)) | 0; // 5390f3: movsx eax, byte ptr [ecx + 0x36]
        R.edx = (((R.m.u8(((R.ecx + 0x1b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5390f7: movsx edx, byte ptr [ecx + 0x1b]
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 5390fb: imul eax, edx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x5) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5390fe: mov cx, word ptr [ebp + 5]
        R.edx = R.eax < 0 ? -1 : 0; // 539102: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 539103: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 539105: sar eax, 1
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 539107: cmp ax, cx
        if (R.cLE) { pc = 0x539120; continue; } // 53910a: jle 0x539120
        pc = 0x53910c; continue;
      case 0x53910c:
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 53910c: movsx ecx, cx
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 53910f: movsx eax, ax
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 539112: sub eax, ecx
        R.sub((R.eax >>> 0), 0x19, 32); // 539114: cmp eax, 0x19
        if (R.cL) { pc = 0x53911e; continue; } // 539117: jl 0x53911e
        pc = 0x539119; continue;
      case 0x539119:
        R.eax = (0x19) | 0; // 539119: mov eax, 0x19
        pc = 0x53911e; continue;
      case 0x53911e:
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 53911e: sub esi, eax
        pc = 0x539120; continue;
      case 0x539120:
        R.sub((R.esi >>> 0), 0xffffffd8, 32); // 539120: cmp esi, -0x28
        if (!R.cL) { pc = 0x53912f; continue; } // 539123: jge 0x53912f
        pc = 0x539125; continue;
      case 0x539125:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0xffffffd8); // 539125: mov dword ptr [esp + 0x14], 0xffffffd8
        pc = 0x53913d; continue; // 53912d: jmp 0x53913d
      case 0x53912f:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 53912f: xor edx, edx
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 539131: test esi, esi
        R.edx = ((R.edx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 539133: setg dl
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 539136: dec edx
        R.edx = (R.logic((R.edx >>> 0) & (R.esi >>> 0), 32)) | 0; // 539137: and edx, esi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 539139: mov dword ptr [esp + 0x14], edx
        pc = 0x53913d; continue;
      case 0x53913d:
        R.eax = (((R.esp + 0x3a) | 0)) | 0; // 53913d: lea eax, [esp + 0x3a]
        R.ecx = (0x3f) | 0; // 539141: mov ecx, 0x3f
        R.edx = (0xffffff81) | 0; // 539146: mov edx, 0xffffff81
        pc = 0x53914b; continue;
      case 0x53914b:
        R.m.w16(((R.eax + -0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 53914b: mov word ptr [eax - 2], dx
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 53914f: mov byte ptr [eax], dl
        R.eax = (R.add((R.eax >>> 0), 0x3, 32)) | 0; // 539151: add eax, 3
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 539154: dec ecx
        if (!R.zf) { pc = 0x53914b; continue; } // 539155: jne 0x53914b
        pc = 0x539157; continue;
      case 0x539157:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 539157: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x37) | 0)) | 0; // 53915b: lea ecx, [esp + 0x37]
        R.push((R.eax >>> 0)); // 53915f: push eax
        R.edx = (((R.esp + 0x27) | 0)) | 0; // 539160: lea edx, [esp + 0x27]
        R.push((R.ecx >>> 0)); // 539164: push ecx
        R.eax = (((R.esp + 0x40) | 0)) | 0; // 539165: lea eax, [esp + 0x40]
        R.push((R.edx >>> 0)); // 539169: push edx
        R.push((R.eax >>> 0)); // 53916a: push eax
        R.push((R.ebx >>> 0)); // 53916b: push ebx
        R.push((R.ebp >>> 0)); // 53916c: push ebp
        R.call(0x53a610, { n: 6, thisEcx: false, calleeClean: false }); // 53916d: call 0x53a610
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x3b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 539172: mov al, byte ptr [esp + 0x3b]
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 539176: add esp, 0x18
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 539179: add al, 2
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0x0); // 53917b: mov byte ptr [esp + 0x11], 0
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 539180: mov byte ptr [esp + 0x1b], al
        pc = 0x539184; continue;
      case 0x539184:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 539184: mov al, byte ptr [esp + 0x10]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 539188: xor esi, esi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 53918a: mov dword ptr [esp + 0x1c], esi
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.esi >>> 0)); // 53918e: mov dword ptr [esp + 0x30], esi
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x1e); // 539192: mov dword ptr [esp + 0x28], 0x1e
        pc = 0x53919a; continue;
      case 0x53919a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53919a: mov cl, byte ptr [esp + 0x1b]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 53919e: xor dl, dl
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 5391a0: cmp cl, al
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.esi >>> 0)); // 5391a2: mov dword ptr [esp + 0x24], esi
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5391a6: mov byte ptr [esp + 0x12], dl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0xff); // 5391aa: mov byte ptr [esp + 0x13], 0xff
        if (!R.cL) { pc = 0x53923c; continue; } // 5391af: jge 0x53923c
        pc = 0x5391b5; continue;
      case 0x5391b5:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5391b5: movsx eax, cl
        R.edx = (((R.esp + R.eax + 0x38) | 0)) | 0; // 5391b8: lea edx, [esp + eax + 0x38]
        R.edi = (((R.esp + R.eax * 4 + 0xf8) | 0)) | 0; // 5391bc: lea edi, [esp + eax*4 + 0xf8]
        R.ebx = (((R.edx + R.eax * 2) | 0)) | 0; // 5391c3: lea ebx, [edx + eax*2]
        pc = 0x5391c6; continue;
      case 0x5391c6:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1e, 8); // 5391c6: cmp cl, 0x1e
        if (R.zf) { pc = 0x539221; continue; } // 5391c9: je 0x539221
        pc = 0x5391cb; continue;
      case 0x5391cb:
        R.sub(((R.ecx >>> 0) & 0xff), 0x18, 8); // 5391cb: cmp cl, 0x18
        if (R.zf) { pc = 0x539221; continue; } // 5391ce: je 0x539221
        pc = 0x5391d0; continue;
      case 0x5391d0:
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.ebx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5391d0: mov bp, word ptr [ebx]
        R.esi = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5391d3: movsx esi, bp
        R.eax = ((R.esi >>> 0)) | 0; // 5391d6: mov eax, esi
        R.edx = R.eax < 0 ? -1 : 0; // 5391d8: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5391d9: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5391db: sub eax, edx
        R.edx = (((R.m.u16(((R.esp + 0x28) | 0) >>> 0)) << 16 >> 16)) | 0; // 5391dd: movsx edx, word ptr [esp + 0x28]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5391e2: cmp eax, edx
        if (!R.cLE) { pc = 0x539202; continue; } // 5391e4: jg 0x539202
        pc = 0x5391e6; continue;
      case 0x5391e6:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5391e6: mov edx, dword ptr [esp + 0x24]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5391ea: mov al, byte ptr [esp + 0x12]
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 5391ee: add edx, esi
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5391f0: inc al
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 5391f2: mov dword ptr [esp + 0x24], edx
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5391f6: mov byte ptr [esp + 0x12], al
        R.m.w32(((R.edi) | 0) >>> 0, 0x1); // 5391fa: mov dword ptr [edi], 1
        pc = 0x539221; continue; // 539200: jmp 0x539221
      case 0x539202:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 539202: mov al, byte ptr [esp + 0x13]
        R.m.w32(((R.edi) | 0) >>> 0, 0x0); // 539206: mov dword ptr [edi], 0
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 53920c: cmp al, 0xff
        if (R.zf) { pc = 0x53921d; continue; } // 53920e: je 0x53921d
        pc = 0x539210; continue;
      case 0x539210:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 539210: movsx eax, al
        R.edx = (((R.esp + R.eax + 0x38) | 0)) | 0; // 539213: lea edx, [esp + eax + 0x38]
        R.sub(((R.ebp >>> 0) & 0xffff), R.m.u16(((R.edx + R.eax * 2) | 0) >>> 0), 16); // 539217: cmp bp, word ptr [edx + eax*2]
        if (R.cLE) { pc = 0x539221; continue; } // 53921b: jle 0x539221
        pc = 0x53921d; continue;
      case 0x53921d:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 53921d: mov byte ptr [esp + 0x13], cl
        pc = 0x539221; continue;
      case 0x539221:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 539221: mov al, byte ptr [esp + 0x10]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 539225: inc cl
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 539227: add edi, 4
        R.ebx = (R.add((R.ebx >>> 0), 0x3, 32)) | 0; // 53922a: add ebx, 3
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 53922d: cmp cl, al
        if (R.cL) { pc = 0x5391c6; continue; } // 53922f: jl 0x5391c6
        pc = 0x539231; continue;
      case 0x539231:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 539231: mov dl, byte ptr [esp + 0x12]
        R.sub(((R.edx >>> 0) & 0xff), 0xc, 8); // 539235: cmp dl, 0xc
        if (!R.cL) { pc = 0x539250; continue; } // 539238: jge 0x539250
        pc = 0x53923a; continue;
      case 0x53923a:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 53923a: xor esi, esi
        pc = 0x53923c; continue;
      case 0x53923c:
        R.edi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 53923c: mov edi, dword ptr [esp + 0x28]
        R.edi = (R.add((R.edi >>> 0), 0x5, 32)) | 0; // 539240: add edi, 5
        R.sub(((R.edx >>> 0) & 0xff), 0xc, 8); // 539243: cmp dl, 0xc
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edi >>> 0)); // 539246: mov dword ptr [esp + 0x28], edi
        if (R.cL) { pc = 0x53919a; continue; } // 53924a: jl 0x53919a
        pc = 0x539250; continue;
      case 0x539250:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 539250: mov al, byte ptr [esp + 0x13]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 539254: cmp al, 0xff
        if (R.cLE) { pc = 0x539266; continue; } // 539256: jle 0x539266
        pc = 0x539258; continue;
      case 0x539258:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 539258: movsx eax, al
        R.m.w32(((R.esp + R.eax * 4 + 0xf8) | 0) >>> 0, 0x1); // 53925b: mov dword ptr [esp + eax*4 + 0xf8], 1
        pc = 0x539266; continue;
      case 0x539266:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 539266: mov eax, dword ptr [esp + 0x24]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53926a: mov bl, byte ptr [esp + 0x1b]
        R.ecx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 53926e: movsx ecx, byte ptr [esp + 0x12]
        R.edx = R.eax < 0 ? -1 : 0; // 539273: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 539274: idiv ecx
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 539276: mov edx, dword ptr [esp + 0x14]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 53927a: sub edx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53927c: mov al, byte ptr [esp + 0x10]
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 539280: cmp bl, al
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 539282: mov dword ptr [esp + 0x28], edx
        if (!R.cL) { pc = 0x539483; continue; } // 539286: jge 0x539483
        pc = 0x53928c; continue;
      case 0x53928c:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 53928c: movsx eax, bl
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 53928f: mov edi, dword ptr [esp + 0x1c]
        R.ebp = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 539293: mov ebp, dword ptr [esp + 0x30]
        R.ecx = (((R.esp + R.eax + 0x38) | 0)) | 0; // 539297: lea ecx, [esp + eax + 0x38]
        R.esi = (((R.ecx + R.eax * 2) | 0)) | 0; // 53929b: lea esi, [ecx + eax*2]
        R.ecx = (((R.esp + R.eax * 4 + 0xf8) | 0)) | 0; // 53929e: lea ecx, [esp + eax*4 + 0xf8]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 5392a5: mov dword ptr [esp + 0x24], ecx
        pc = 0x5392af; continue; // 5392a9: jmp 0x5392af
      case 0x5392ab:
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5392ab: mov edx, dword ptr [esp + 0x28]
        pc = 0x5392af; continue;
      case 0x5392af:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1e, 8); // 5392af: cmp bl, 0x1e
        if (R.zf) { pc = 0x539361; continue; } // 5392b2: je 0x539361
        pc = 0x5392b8; continue;
      case 0x5392b8:
        R.sub(((R.ebx >>> 0) & 0xff), 0x18, 8); // 5392b8: cmp bl, 0x18
        if (R.zf) { pc = 0x539361; continue; } // 5392bb: je 0x539361
        pc = 0x5392c1; continue;
      case 0x5392c1:
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esp + 0x13) | 0) >>> 0), 8); // 5392c1: cmp bl, byte ptr [esp + 0x13]
        if (R.zf) { pc = 0x539361; continue; } // 5392c5: je 0x539361
        pc = 0x5392cb; continue;
      case 0x5392cb:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), 0x1, 32); // 5392cb: cmp dword ptr [ecx], 1
        if (!R.zf) { pc = 0x539301; continue; } // 5392ce: jne 0x539301
        pc = 0x5392d0; continue;
      case 0x5392d0:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5392d0: mov ax, word ptr [esi]
        R.eax = ((R.eax & 0xffff0000) | (((R.add(((R.eax >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 5392d3: add ax, dx
        R.sub(((R.eax >>> 0) & 0xffff), 0xff83, 16); // 5392d6: cmp ax, 0xff83
        R.m.w16(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5392da: mov word ptr [esi], ax
        if (!R.cL) { pc = 0x5392e9; continue; } // 5392dd: jge 0x5392e9
        pc = 0x5392df; continue;
      case 0x5392df:
        R.eax = (0xffffff83) | 0; // 5392df: mov eax, 0xffffff83
        R.m.w16(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5392e4: mov word ptr [esi], ax
        pc = 0x53934e; continue; // 5392e7: jmp 0x53934e
      case 0x5392e9:
        R.sub(((R.eax >>> 0) & 0xffff), 0x7d, 16); // 5392e9: cmp ax, 0x7d
        if (R.cLE) { pc = 0x5392f9; continue; } // 5392ed: jle 0x5392f9
        pc = 0x5392ef; continue;
      case 0x5392ef:
        R.eax = (0x7d) | 0; // 5392ef: mov eax, 0x7d
        R.m.w16(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5392f4: mov word ptr [esi], ax
        pc = 0x53934e; continue; // 5392f7: jmp 0x53934e
      case 0x5392f9:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5392f9: movsx eax, ax
        R.m.w16(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5392fc: mov word ptr [esi], ax
        pc = 0x53934e; continue; // 5392ff: jmp 0x53934e
      case 0x539301:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 539301: mov al, byte ptr [esp + 0x11]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 539305: test al, al
        if (!R.zf) { pc = 0x539348; continue; } // 539307: jne 0x539348
        pc = 0x539309; continue;
      case 0x539309:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 539309: mov ax, word ptr [esi]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 53930c: test ax, ax
        if (R.cLE) { pc = 0x539348; continue; } // 53930f: jle 0x539348
        pc = 0x539311; continue;
      case 0x539311:
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 539311: mov edx, dword ptr [esp + 0x2c]
        R.sub(R.m.u8(((R.edx + 0xf) | 0) >>> 0), 0xf, 8); // 539315: cmp byte ptr [edx + 0xf], 0xf
        if (!R.cL) { pc = 0x539348; continue; } // 539319: jge 0x539348
        pc = 0x53931b; continue;
      case 0x53931b:
        R.sub(((R.ebx >>> 0) & 0xff), 0x11, 8); // 53931b: cmp bl, 0x11
        if (R.cL) { pc = 0x539340; continue; } // 53931e: jl 0x539340
        pc = 0x539320; continue;
      case 0x539320:
        R.sub(((R.ebx >>> 0) & 0xff), 0x12, 8); // 539320: cmp bl, 0x12
        if (!R.cLE) { pc = 0x539340; continue; } // 539323: jg 0x539340
        pc = 0x539325; continue;
      case 0x539325:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 539325: movsx eax, ax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 539328: mov dword ptr [esp + 0x1c], eax
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 53932c: inc edi
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 53932d: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] + R.st[0]; // 539331: fadd st(0), st(0)
        R.ftol(); // 539333: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 539338: mov ecx, dword ptr [esp + 0x24]
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 53933c: add ebp, eax
        pc = 0x53934e; continue; // 53933e: jmp 0x53934e
      case 0x539340:
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 539340: movsx edx, ax
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 539343: inc edi
        R.ebp = (R.add((R.ebp >>> 0), (R.edx >>> 0), 32)) | 0; // 539344: add ebp, edx
        pc = 0x53934e; continue; // 539346: jmp 0x53934e
      case 0x539348:
        R.m.w32(((R.ecx) | 0) >>> 0, 0x1); // 539348: mov dword ptr [ecx], 1
        pc = 0x53934e; continue;
      case 0x53934e:
        R.sub(R.m.u16(((R.esp + 0x38) | 0) >>> 0), 0xf, 16); // 53934e: cmp word ptr [esp + 0x38], 0xf
        if (!R.cL) { pc = 0x539361; continue; } // 539354: jge 0x539361
        pc = 0x539356; continue;
      case 0x539356:
        R.sub(R.m.u8(((R.esi + 0x2) | 0) >>> 0), 0x1, 8); // 539356: cmp byte ptr [esi + 2], 1
        if (!R.zf) { pc = 0x539361; continue; } // 53935a: jne 0x539361
        pc = 0x53935c; continue;
      case 0x53935c:
        R.m.w16(((R.esi) | 0) >>> 0, 0xff88); // 53935c: mov word ptr [esi], 0xff88
        pc = 0x539361; continue;
      case 0x539361:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 539361: mov al, byte ptr [esp + 0x10]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 539365: inc bl
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 539367: add ecx, 4
        R.esi = (R.add((R.esi >>> 0), 0x3, 32)) | 0; // 53936a: add esi, 3
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 53936d: cmp bl, al
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 53936f: mov dword ptr [esp + 0x24], ecx
        if (R.cL) { pc = 0x5392ab; continue; } // 539373: jl 0x5392ab
        pc = 0x539379; continue;
      case 0x539379:
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ebp >>> 0)); // 539379: mov dword ptr [esp + 0x30], ebp
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 53937d: mov dword ptr [esp + 0x1c], edi
        pc = 0x539381; continue;
      case 0x539381:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 539381: mov bl, byte ptr [esp + 0x1b]
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 539385: cmp bl, al
        if (!R.cL) { pc = 0x5393d2; continue; } // 539387: jge 0x5393d2
        pc = 0x539389; continue;
      case 0x539389:
        R.esi = (0x1) | 0; // 539389: mov esi, 1
        pc = 0x53938e; continue;
      case 0x53938e:
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 53938e: cmp edi, esi
        if (R.cLE) { pc = 0x5393d2; continue; } // 539390: jle 0x5393d2
        pc = 0x539392; continue;
      case 0x539392:
        R.sub((R.ebp >>> 0), 0x55, 32); // 539392: cmp ebp, 0x55
        if (R.cLE) { pc = 0x5393d2; continue; } // 539395: jle 0x5393d2
        pc = 0x539397; continue;
      case 0x539397:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1e, 8); // 539397: cmp bl, 0x1e
        if (R.zf) { pc = 0x5393c8; continue; } // 53939a: je 0x5393c8
        pc = 0x53939c; continue;
      case 0x53939c:
        R.sub(((R.ebx >>> 0) & 0xff), 0x18, 8); // 53939c: cmp bl, 0x18
        if (R.zf) { pc = 0x5393c8; continue; } // 53939f: je 0x5393c8
        pc = 0x5393a1; continue;
      case 0x5393a1:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5393a1: movsx eax, bl
        R.sub(R.m.u32(((R.esp + R.eax * 4 + 0xf8) | 0) >>> 0), (R.esi >>> 0), 32); // 5393a4: cmp dword ptr [esp + eax*4 + 0xf8], esi
        if (R.zf) { pc = 0x5393c8; continue; } // 5393ab: je 0x5393c8
        pc = 0x5393ad; continue;
      case 0x5393ad:
        R.ecx = (((R.esp + R.eax + 0x38) | 0)) | 0; // 5393ad: lea ecx, [esp + eax + 0x38]
        R.ecx = (((R.ecx + R.eax * 2) | 0)) | 0; // 5393b1: lea ecx, [ecx + eax*2]
        R.eax = (((R.ebp + -0x55) | 0)) | 0; // 5393b4: lea eax, [ebp - 0x55]
        R.edx = R.eax < 0 ? -1 : 0; // 5393b7: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.edi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5393b8: idiv edi
        R.m.w16(((R.ecx) | 0) >>> 0, R.sub(R.m.u16(((R.ecx) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 5393ba: sub word ptr [ecx], ax
        R.sub(R.m.u16(((R.ecx) | 0) >>> 0), 0x0, 16); // 5393bd: cmp word ptr [ecx], 0
        if (!R.cL) { pc = 0x5393c8; continue; } // 5393c1: jge 0x5393c8
        pc = 0x5393c3; continue;
      case 0x5393c3:
        R.m.w16(((R.ecx) | 0) >>> 0, 0x0); // 5393c3: mov word ptr [ecx], 0
        pc = 0x5393c8; continue;
      case 0x5393c8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5393c8: mov al, byte ptr [esp + 0x10]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5393cc: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 5393ce: cmp bl, al
        if (R.cL) { pc = 0x53938e; continue; } // 5393d0: jl 0x53938e
        pc = 0x5393d2; continue;
      case 0x5393d2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5393d2: mov al, byte ptr [esp + 0x11]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5393d6: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 5393d8: cmp al, 2
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5393da: mov byte ptr [esp + 0x11], al
        if (R.cL) { pc = 0x539184; continue; } // 5393de: jl 0x539184
        pc = 0x5393e4; continue;
      case 0x5393e4:
        R.eax = (R.m.u32(((R.esp + 0x28c) | 0) >>> 0)) | 0; // 5393e4: mov eax, dword ptr [esp + 0x28c]
        R.esi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5393eb: mov esi, dword ptr [esp + 0x2c]
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 5393ef: lea edx, [esp + 0x38]
        R.push((R.edx >>> 0)); // 5393f3: push edx
        R.push((R.eax >>> 0)); // 5393f4: push eax
        R.push((R.esi >>> 0)); // 5393f5: push esi
        R.call(0x53aa10, { n: 3, thisEcx: false, calleeClean: false }); // 5393f6: call 0x53aa10
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5393fb: mov al, byte ptr [esi + 0xf]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5393fe: add esp, 0xc
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 539401: cmp al, 0x14
        R.ebp = (R.pop()) | 0; // 539403: pop ebp
        if (!R.zf) { pc = 0x539460; continue; } // 539404: jne 0x539460
        pc = 0x539406; continue;
      case 0x539406:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 539406: mov cl, byte ptr [esi + 0x3a]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 539409: mov bl, byte ptr [esi + 0x2a]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 53940c: movsx eax, bl
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 53940f: movsx edx, cl
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 539412: add eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 539414: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 539415: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 539417: sar eax, 1
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 539419: sub bl, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 53941b: sub cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53941d: mov al, byte ptr [esi + 0x1e]
        R.m.w8(((R.esi + 0x2a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 539420: mov byte ptr [esi + 0x2a], bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 539423: mov bl, byte ptr [esi + 0x24]
        R.m.w8(((R.esp + 0xd) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 539426: mov byte ptr [esp + 0xd], al
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 53942a: movsx edx, al
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 53942d: movsx eax, bl
        R.m.w8(((R.esi + 0x3a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 539430: mov byte ptr [esi + 0x3a], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 539433: mov cl, byte ptr [esi + 0x39]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 539436: add edx, eax
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 539438: movsx eax, cl
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 53943b: add edx, eax
        R.eax = (0x55555556) | 0; // 53943d: mov eax, 0x55555556
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 539442: imul edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 539444: mov al, byte ptr [esp + 0xd]
        R.edi = ((R.edx >>> 0)) | 0; // 539448: mov edi, edx
        R.edx = (R.shr((R.edx >>> 0), 0x1f, 32)) | 0; // 53944a: shr edx, 0x1f
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 53944d: add edi, edx
        R.edx = ((R.edi >>> 0)) | 0; // 53944f: mov edx, edi
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 539451: sub al, dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 539453: sub cl, dl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 539455: sub bl, dl
        R.m.w8(((R.esi + 0x1e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 539457: mov byte ptr [esi + 0x1e], al
        R.m.w8(((R.esi + 0x39) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 53945a: mov byte ptr [esi + 0x39], cl
        R.m.w8(((R.esi + 0x24) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 53945d: mov byte ptr [esi + 0x24], bl
        pc = 0x539460; continue;
      case 0x539460:
        R.ecx = (R.m.u32(((0xde1f44) | 0) >>> 0)) | 0; // 539460: mov ecx, dword ptr [0xde1f44]
        R.edi = (R.pop()) | 0; // 539466: pop edi
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 539467: test ecx, ecx
        R.ebx = (R.pop()) | 0; // 539469: pop ebx
        if (R.zf) { pc = 0x53947b; continue; } // 53946a: je 0x53947b
        pc = 0x53946c; continue;
      case 0x53946c:
        R.eax = (R.m.u32(((R.esp + 0x280) | 0) >>> 0)) | 0; // 53946c: mov eax, dword ptr [esp + 0x280]
        R.push(0x1); // 539473: push 1
        R.push((R.eax >>> 0)); // 539475: push eax
        R.call(0x8b3640, { n: 2, thisEcx: true, calleeClean: true }); // 539476: call 0x8b3640
        pc = 0x53947b; continue;
      case 0x53947b:
        R.esi = (R.pop()) | 0; // 53947b: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x278, 32)) | 0; // 53947c: add esp, 0x278
        return R.ret(0); // 539482: ret 
      case 0x539483:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 539483: mov edi, dword ptr [esp + 0x1c]
        R.ebp = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 539487: mov ebp, dword ptr [esp + 0x30]
        pc = 0x539381; continue; // 53948b: jmp 0x539381
      default: throw new Error(`f_538ec0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
