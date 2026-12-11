// 0x4cb0a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 867240=1tc, 8674e0=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4cb0a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4cb0a0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4cb0a0:
        R.push((R.esi >>> 0)); // 4cb0a0: push esi
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4cb0a1: mov esi, dword ptr [esp + 0x10]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4cb0a5: test esi, esi
        if (R.zf) { pc = 0x4cb243; continue; } // 4cb0a7: je 0x4cb243
        pc = 0x4cb0ad; continue;
      case 0x4cb0ad:
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 4cb0ad: mov edx, dword ptr [esp + 0xc]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 4cb0b1: test edx, edx
        if (R.zf) { pc = 0x4cb243; continue; } // 4cb0b3: je 0x4cb243
        pc = 0x4cb0b9; continue;
      case 0x4cb0b9:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 4cb0b9: mov ecx, dword ptr [esp + 8]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 4cb0bd: test ecx, ecx
        if (R.zf) { pc = 0x4cb243; continue; } // 4cb0bf: je 0x4cb243
        pc = 0x4cb0c5; continue;
      case 0x4cb0c5:
        R.eax = (R.m.u32(((R.ecx + 0x61) | 0) >>> 0)) | 0; // 4cb0c5: mov eax, dword ptr [ecx + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cb0c8: test eax, eax
        if (R.zf) { pc = 0x4cb243; continue; } // 4cb0ca: je 0x4cb243
        pc = 0x4cb0d0; continue;
      case 0x4cb0d0:
        R.eax = (((R.m.u16(((R.eax + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 4cb0d0: movsx eax, word ptr [eax + 0xb]
        R.edx = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 4cb0d4: movsx edx, word ptr [edx + 0x80]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 4cb0db: sub eax, edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 4cb0dd: mov dword ptr [esp + 0x10], eax
        R.eax = (((R.m.u8(((R.ecx + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 4cb0e1: movsx eax, byte ptr [ecx + 0x18]
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 4cb0e5: fild dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 4cb0e9: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 4cb0ed: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 417.0; // 4cb0f1: fmul qword ptr [0x968d90]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 4cb0f7: faddp st(1)
        R.st[0] = R.st[0] - 11680.0; // 4cb0f9: fsub qword ptr [0x968d88]
        R.fcom(R.st[0], 0.0); // 4cb0ff: fcom qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4cb105: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 4cb107: test ah, 1
        if (R.zf) { pc = 0x4cb114; continue; } // 4cb10a: je 0x4cb114
        pc = 0x4cb10c; continue;
      case 0x4cb10c:
        R.st[0] = R.st[0] * 6.6e-05; // 4cb10c: fmul qword ptr [0x968d80]
        pc = 0x4cb11a; continue; // 4cb112: jmp 0x4cb11a
      case 0x4cb114:
        R.st[0] = R.st[0] * 6.666666666666667e-05; // 4cb114: fmul qword ptr [0x968d78]
        pc = 0x4cb11a; continue;
      case 0x4cb11a:
        R.st[0] = R.st[0] + 1.0; // 4cb11a: fadd qword ptr [0x967890]
        R.fpush(R.st[0]); // 4cb120: fld st(0)
        R.fcom(R.st[0], 0.01); R.fpop(); // 4cb122: fcomp qword ptr [0x967898]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4cb128: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 4cb12a: test ah, 1
        if (R.zf) { pc = 0x4cb139; continue; } // 4cb12d: je 0x4cb139
        pc = 0x4cb12f; continue;
      case 0x4cb12f:
        R.fpop(); // 4cb12f: fstp st(0)
        R.fpush(0.01); // 4cb131: fld qword ptr [0x967898]
        pc = 0x4cb150; continue; // 4cb137: jmp 0x4cb150
      case 0x4cb139:
        R.fpush(R.st[0]); // 4cb139: fld st(0)
        R.fcom(R.st[0], 2.0); R.fpop(); // 4cb13b: fcomp qword ptr [0x968950]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4cb141: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4cb143: test ah, 0x41
        if (!R.zf) { pc = 0x4cb150; continue; } // 4cb146: jne 0x4cb150
        pc = 0x4cb148; continue;
      case 0x4cb148:
        R.fpop(); // 4cb148: fstp st(0)
        R.fpush(2.0); // 4cb14a: fld qword ptr [0x968950]
        pc = 0x4cb150; continue;
      case 0x4cb150:
        R.ecx = (((R.m.u8(((R.esi + 0x3f) | 0) >>> 0)) << 24 >> 24)) | 0; // 4cb150: movsx ecx, byte ptr [esi + 0x3f]
        R.ecx = (R.add((R.ecx >>> 0), 0x5, 32)) | 0; // 4cb154: add ecx, 5
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 4cb157: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 4cb15b: fild dword ptr [esp + 0x10]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 4cb15f: fxch st(1)
        R.st[1] = R.st[1] / R.st[0]; R.fpop(); // 4cb161: fdivp st(1)
        R.ftol(); // 4cb163: call 0x945640
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 4cb168: cmp al, 0xa
        if (R.cLE) { pc = 0x4cb16e; continue; } // 4cb16a: jle 0x4cb16e
        pc = 0x4cb16c; continue;
      case 0x4cb16c:
        R.eax = ((R.eax & 0xffffff00) | (((0xa) & 0xff) << 0)) | 0; // 4cb16c: mov al, 0xa
        pc = 0x4cb16e; continue;
      case 0x4cb16e:
        R.push((R.ebx >>> 0)); // 4cb16e: push ebx
        R.ebx = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 4cb16f: mov ebx, dword ptr [esi + 0x45]
        R.logic(((R.ebx >>> 0) & 0xff) & 0x2, 8); // 4cb172: test bl, 2
        R.push((R.ebp >>> 0)); // 4cb175: push ebp
        R.edx = ((R.edx & 0xffffff00) | (((0x64) & 0xff) << 0)) | 0; // 4cb176: mov dl, 0x64
        if (R.zf) { pc = 0x4cb17c; continue; } // 4cb178: je 0x4cb17c
        pc = 0x4cb17a; continue;
      case 0x4cb17a:
        R.edx = ((R.edx & 0xffffff00) | (((0x32) & 0xff) << 0)) | 0; // 4cb17a: mov dl, 0x32
        pc = 0x4cb17c; continue;
      case 0x4cb17c:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x1, 8); // 4cb17c: test bl, 1
        if (R.zf) { pc = 0x4cb184; continue; } // 4cb17f: je 0x4cb184
        pc = 0x4cb181; continue;
      case 0x4cb181:
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0xce, 8)) & 0xff) << 0)) | 0; // 4cb181: add dl, 0xce
        pc = 0x4cb184; continue;
      case 0x4cb184:
        R.sub(((R.edx >>> 0) & 0xff), 0xce, 8); // 4cb184: cmp dl, 0xce
        if (R.cL) { pc = 0x4cb1c5; continue; } // 4cb187: jl 0x4cb1c5
        pc = 0x4cb189; continue;
      case 0x4cb189:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x8, 8); // 4cb189: test bl, 8
        if (R.zf) { pc = 0x4cb191; continue; } // 4cb18c: je 0x4cb191
        pc = 0x4cb18e; continue;
      case 0x4cb18e:
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0xce, 8)) & 0xff) << 0)) | 0; // 4cb18e: add dl, 0xce
        pc = 0x4cb191; continue;
      case 0x4cb191:
        R.sub(((R.edx >>> 0) & 0xff), 0xce, 8); // 4cb191: cmp dl, 0xce
        if (R.cL) { pc = 0x4cb1c5; continue; } // 4cb194: jl 0x4cb1c5
        pc = 0x4cb196; continue;
      case 0x4cb196:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x20, 8); // 4cb196: test bl, 0x20
        if (R.zf) { pc = 0x4cb19e; continue; } // 4cb199: je 0x4cb19e
        pc = 0x4cb19b; continue;
      case 0x4cb19b:
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0xce, 8)) & 0xff) << 0)) | 0; // 4cb19b: add dl, 0xce
        pc = 0x4cb19e; continue;
      case 0x4cb19e:
        R.sub(((R.edx >>> 0) & 0xff), 0xce, 8); // 4cb19e: cmp dl, 0xce
        if (R.cL) { pc = 0x4cb1c5; continue; } // 4cb1a1: jl 0x4cb1c5
        pc = 0x4cb1a3; continue;
      case 0x4cb1a3:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x40, 8); // 4cb1a3: test bl, 0x40
        if (R.zf) { pc = 0x4cb1ab; continue; } // 4cb1a6: je 0x4cb1ab
        pc = 0x4cb1a8; continue;
      case 0x4cb1a8:
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0xce, 8)) & 0xff) << 0)) | 0; // 4cb1a8: add dl, 0xce
        pc = 0x4cb1ab; continue;
      case 0x4cb1ab:
        R.sub(((R.edx >>> 0) & 0xff), 0xce, 8); // 4cb1ab: cmp dl, 0xce
        if (R.cL) { pc = 0x4cb1c5; continue; } // 4cb1ae: jl 0x4cb1c5
        pc = 0x4cb1b0; continue;
      case 0x4cb1b0:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x80, 8); // 4cb1b0: test bl, 0x80
        if (R.zf) { pc = 0x4cb1b8; continue; } // 4cb1b3: je 0x4cb1b8
        pc = 0x4cb1b5; continue;
      case 0x4cb1b5:
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0xce, 8)) & 0xff) << 0)) | 0; // 4cb1b5: add dl, 0xce
        pc = 0x4cb1b8; continue;
      case 0x4cb1b8:
        R.sub(((R.edx >>> 0) & 0xff), 0xce, 8); // 4cb1b8: cmp dl, 0xce
        if (R.cL) { pc = 0x4cb1c5; continue; } // 4cb1bb: jl 0x4cb1c5
        pc = 0x4cb1bd; continue;
      case 0x4cb1bd:
        R.logic(((R.ebx >>> 8) & 0xff) & 0x1, 8); // 4cb1bd: test bh, 1
        if (R.zf) { pc = 0x4cb1c5; continue; } // 4cb1c0: je 0x4cb1c5
        pc = 0x4cb1c2; continue;
      case 0x4cb1c2:
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0xce, 8)) & 0xff) << 0)) | 0; // 4cb1c2: add dl, 0xce
        pc = 0x4cb1c5; continue;
      case 0x4cb1c5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cb1c5: mov cl, byte ptr [esi + 0x44]
        R.push((R.edi >>> 0)); // 4cb1c8: push edi
        R.ebp = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4cb1c9: movsx ebp, al
        R.edi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4cb1cc: movsx edi, cl
        R.edi = (R.add((R.edi >>> 0), (R.ebp >>> 0), 32)) | 0; // 4cb1cf: add edi, ebp
        R.sub((R.edi >>> 0), 0x64, 32); // 4cb1d1: cmp edi, 0x64
        if (R.cLE) { pc = 0x4cb1dc; continue; } // 4cb1d4: jle 0x4cb1dc
        pc = 0x4cb1d6; continue;
      case 0x4cb1d6:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x64); // 4cb1d6: mov byte ptr [esi + 0x44], 0x64
        pc = 0x4cb1ec; continue; // 4cb1da: jmp 0x4cb1ec
      case 0x4cb1dc:
        R.sub((R.edi >>> 0), 0xffffff9c, 32); // 4cb1dc: cmp edi, -0x64
        if (!R.cL) { pc = 0x4cb1e7; continue; } // 4cb1df: jge 0x4cb1e7
        pc = 0x4cb1e1; continue;
      case 0x4cb1e1:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x9c); // 4cb1e1: mov byte ptr [esi + 0x44], 0x9c
        pc = 0x4cb1ec; continue; // 4cb1e5: jmp 0x4cb1ec
      case 0x4cb1e7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cb1e7: add cl, al
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4cb1e9: mov byte ptr [esi + 0x44], cl
        pc = 0x4cb1ec; continue;
      case 0x4cb1ec:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cb1ec: mov cl, byte ptr [esi + 0x44]
        R.edi = (R.pop()) | 0; // 4cb1ef: pop edi
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 4cb1f0: cmp cl, dl
        if (R.cLE) { pc = 0x4cb1f7; continue; } // 4cb1f2: jle 0x4cb1f7
        pc = 0x4cb1f4; continue;
      case 0x4cb1f4:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4cb1f4: mov byte ptr [esi + 0x44], dl
        pc = 0x4cb1f7; continue;
      case 0x4cb1f7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x49) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cb1f7: mov cl, byte ptr [esi + 0x49]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 4cb1fa: test cl, cl
        if (!R.zf) { pc = 0x4cb238; continue; } // 4cb1fc: jne 0x4cb238
        pc = 0x4cb1fe; continue;
      case 0x4cb1fe:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 4cb1fe: cmp al, 5
        if (R.cLE) { pc = 0x4cb20c; continue; } // 4cb200: jle 0x4cb20c
        pc = 0x4cb202; continue;
      case 0x4cb202:
        R.edx = (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 4cb202: movsx edx, byte ptr [esi + 0x44]
        R.edx = (R.add((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 4cb206: add edx, ebp
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 4cb208: test edx, edx
        if (!R.cLE) { pc = 0x4cb21b; continue; } // 4cb20a: jg 0x4cb21b
        pc = 0x4cb20c; continue;
      case 0x4cb20c:
        R.eax = (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) << 24 >> 24)) | 0; // 4cb20c: movsx eax, byte ptr [esi + 0x3d]
        R.ecx = (0x4b) | 0; // 4cb210: mov ecx, 0x4b
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 4cb215: sub ecx, ebp
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4cb217: cmp eax, ecx
        if (R.cL) { pc = 0x4cb238; continue; } // 4cb219: jl 0x4cb238
        pc = 0x4cb21b; continue;
      case 0x4cb21b:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x4, 8); // 4cb21b: test bl, 4
        if (R.zf) { pc = 0x4cb229; continue; } // 4cb21e: je 0x4cb229
        pc = 0x4cb220; continue;
      case 0x4cb220:
        R.push(0x4); // 4cb220: push 4
        R.ecx = ((R.esi >>> 0)) | 0; // 4cb222: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 4cb224: call 0x8674e0
        pc = 0x4cb229; continue;
      case 0x4cb229:
        R.logic(R.m.u8(((R.esi + 0x45) | 0) >>> 0) & 0x10, 8); // 4cb229: test byte ptr [esi + 0x45], 0x10
        if (R.zf) { pc = 0x4cb238; continue; } // 4cb22d: je 0x4cb238
        pc = 0x4cb22f; continue;
      case 0x4cb22f:
        R.push(0x10); // 4cb22f: push 0x10
        R.ecx = ((R.esi >>> 0)) | 0; // 4cb231: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 4cb233: call 0x8674e0
        pc = 0x4cb238; continue;
      case 0x4cb238:
        R.push(0x0); // 4cb238: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 4cb23a: mov ecx, esi
        R.call(0x867240, { n: 1, thisEcx: true, calleeClean: true }); // 4cb23c: call 0x867240
        R.ebp = (R.pop()) | 0; // 4cb241: pop ebp
        R.ebx = (R.pop()) | 0; // 4cb242: pop ebx
        pc = 0x4cb243; continue;
      case 0x4cb243:
        R.esi = (R.pop()) | 0; // 4cb243: pop esi
        return R.ret(3); // 4cb244: ret 0xc
      default: throw new Error(`f_4cb0a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
