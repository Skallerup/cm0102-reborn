// 0x5c5f40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b900=1, 54a3f0=0t, 5aa680=2tc, 5c6740=4tc, 5c87b0=2tc, 600a50=5, 68d1b0=0t, 68d1f0=1tc, 77bbe0=2tc, 785790=2tc, 7861e0=2c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5c5f40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5c5f40;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5c5f40:
        R.push(0xffffffff); // 5c5f40: push -1
        R.push(0x95a0bb); // 5c5f42: push 0x95a0bb
        R.eax = (0) | 0; // 5c5f47: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5c5f4d: push eax
        /* fs */ // 5c5f4e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x140, 32)) | 0; // 5c5f55: sub esp, 0x140
        R.push((R.ebp >>> 0)); // 5c5f5b: push ebp
        R.push((R.esi >>> 0)); // 5c5f5c: push esi
        R.esi = (R.m.u32(((R.esp + 0x158) | 0) >>> 0)) | 0; // 5c5f5d: mov esi, dword ptr [esp + 0x158]
        R.push((R.edi >>> 0)); // 5c5f64: push edi
        R.ebp = ((R.ecx >>> 0)) | 0; // 5c5f65: mov ebp, ecx
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 5c5f67: mov eax, dword ptr [esi + 0xc]
        R.edi = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 5c5f6a: mov edi, dword ptr [esi + 0x10]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5c5f6d: cmp eax, edi
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.ebp >>> 0)); // 5c5f6f: mov dword ptr [esp + 0x64], ebp
        if (!R.zf) { pc = 0x5c5f78; continue; } // 5c5f73: jne 0x5c5f78
        pc = 0x5c5f75; continue;
      case 0x5c5f75:
        R.edi = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 5c5f75: mov edi, dword ptr [esi + 0x14]
        pc = 0x5c5f78; continue;
      case 0x5c5f78:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c5f78: test eax, eax
        if (R.zf) { pc = 0x5c6335; continue; } // 5c5f7a: je 0x5c6335
        pc = 0x5c5f80; continue;
      case 0x5c5f80:
        R.push((R.ebx >>> 0)); // 5c5f80: push ebx
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 5c5f81: or ebx, 0xffffffff
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5c5f84: test edi, edi
        if (R.zf) { pc = 0x5c615c; continue; } // 5c5f86: je 0x5c615c
        pc = 0x5c5f8c; continue;
      case 0x5c5f8c:
        R.sub(R.m.u8(((R.esi + 0x18) | 0) >>> 0), 0x1, 8); // 5c5f8c: cmp byte ptr [esi + 0x18], 1
        if (!R.zf) { pc = 0x5c615c; continue; } // 5c5f90: jne 0x5c615c
        pc = 0x5c5f96; continue;
      case 0x5c5f96:
        R.push(0x0); // 5c5f96: push 0
        R.push(0x0); // 5c5f98: push 0
        R.push(0x1); // 5c5f9a: push 1
        R.push(0x0); // 5c5f9c: push 0
        R.push((R.edi >>> 0)); // 5c5f9e: push edi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 5c5f9f: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5c5fa4: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c5fa7: test eax, eax
        if (R.zf) { pc = 0x5c5fba; continue; } // 5c5fa9: je 0x5c5fba
        pc = 0x5c5fab; continue;
      case 0x5c5fab:
        R.eax = (R.m.u32(((R.esp + 0x164) | 0) >>> 0)) | 0; // 5c5fab: mov eax, dword ptr [esp + 0x164]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c5fb2: test eax, eax
        if (R.zf) { pc = 0x5c615c; continue; } // 5c5fb4: je 0x5c615c
        pc = 0x5c5fba; continue;
      case 0x5c5fba:
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 5c5fba: mov edx, dword ptr [esi + 0xc]
        R.eax = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 5c5fbd: mov eax, dword ptr [edx + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c5fc0: test eax, eax
        if (R.zf) { pc = 0x5c5fcb; continue; } // 5c5fc2: je 0x5c5fcb
        pc = 0x5c5fc4; continue;
      case 0x5c5fc4:
        R.eax = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 5c5fc4: mov eax, dword ptr [edi + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c5fc7: test eax, eax
        if (!R.zf) { pc = 0x5c5fcf; continue; } // 5c5fc9: jne 0x5c5fcf
        pc = 0x5c5fcb; continue;
      case 0x5c5fcb:
        R.m.w8(((R.esi + 0x18) | 0) >>> 0, 0x4); // 5c5fcb: mov byte ptr [esi + 0x18], 4
        pc = 0x5c5fcf; continue;
      case 0x5c5fcf:
        R.eax = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 5c5fcf: mov eax, dword ptr [esi + 0x10]
        R.fpush(1.65); // 5c5fd2: fld qword ptr [0x96af20]
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 5c5fd8: cmp edi, eax
        if (!R.zf) { pc = 0x5c5fe4; continue; } // 5c5fda: jne 0x5c5fe4
        pc = 0x5c5fdc; continue;
      case 0x5c5fdc:
        R.fpop(); // 5c5fdc: fstp st(0)
        R.fpush(1.32); // 5c5fde: fld qword ptr [0x96af38]
        pc = 0x5c5fe4; continue;
      case 0x5c5fe4:
        R.eax = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 5c5fe4: mov eax, dword ptr [edi + 0x53]
        R.ebp = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 5c5fe7: mov ebp, dword ptr [edx + 0x53]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 5c5fea: cmp eax, ebp
        if (R.zf) { pc = 0x5c5ff4; continue; } // 5c5fec: je 0x5c5ff4
        pc = 0x5c5fee; continue;
      case 0x5c5fee:
        R.st[0] = R.st[0] * 0.925; // 5c5fee: fmul qword ptr [0x96af30]
        pc = 0x5c5ff4; continue;
      case 0x5c5ff4:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x76) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c5ff4: mov cl, byte ptr [eax + 0x76]
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.ebp + 0x76) | 0) >>> 0), 8); // 5c5ff7: cmp cl, byte ptr [ebp + 0x76]
        if (R.zf) { pc = 0x5c6002; continue; } // 5c5ffa: je 0x5c6002
        pc = 0x5c5ffc; continue;
      case 0x5c5ffc:
        R.st[0] = R.st[0] * 0.85; // 5c5ffc: fmul qword ptr [0x969520]
        pc = 0x5c6002; continue;
      case 0x5c6002:
        R.eax = (R.m.u32(((R.eax + 0x71) | 0) >>> 0)) | 0; // 5c6002: mov eax, dword ptr [eax + 0x71]
        R.ecx = (R.m.u32(((R.ebp + 0x71) | 0) >>> 0)) | 0; // 5c6005: mov ecx, dword ptr [ebp + 0x71]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5c6008: cmp eax, ecx
        if (R.zf) { pc = 0x5c6012; continue; } // 5c600a: je 0x5c6012
        pc = 0x5c600c; continue;
      case 0x5c600c:
        R.st[0] = R.st[0] * 0.85; // 5c600c: fmul qword ptr [0x969520]
        pc = 0x5c6012; continue;
      case 0x5c6012:
        R.sub((R.edi >>> 0), R.m.u32(((R.esi + 0x10) | 0) >>> 0), 32); // 5c6012: cmp edi, dword ptr [esi + 0x10]
        if (!R.zf) { pc = 0x5c606e; continue; } // 5c6015: jne 0x5c606e
        pc = 0x5c6017; continue;
      case 0x5c6017:
        R.eax = (R.m.u32(((R.edx + 0x69) | 0) >>> 0)) | 0; // 5c6017: mov eax, dword ptr [edx + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c601a: test eax, eax
        if (R.zf) { pc = 0x5c606e; continue; } // 5c601c: je 0x5c606e
        pc = 0x5c601e; continue;
      case 0x5c601e:
        R.ecx = (R.m.u32(((R.eax + 0x38) | 0) >>> 0)) | 0; // 5c601e: mov ecx, dword ptr [eax + 0x38]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5c6021: test ecx, ecx
        if (R.zf) { pc = 0x5c606e; continue; } // 5c6023: je 0x5c606e
        pc = 0x5c6025; continue;
      case 0x5c6025:
        R.eax = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 5c6025: mov eax, dword ptr [edi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c6028: test eax, eax
        if (R.zf) { pc = 0x5c606e; continue; } // 5c602a: je 0x5c606e
        pc = 0x5c602c; continue;
      case 0x5c602c:
        R.eax = (R.m.u32(((R.eax + 0x38) | 0) >>> 0)) | 0; // 5c602c: mov eax, dword ptr [eax + 0x38]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c602f: test eax, eax
        if (R.zf) { pc = 0x5c606e; continue; } // 5c6031: je 0x5c606e
        pc = 0x5c6033; continue;
      case 0x5c6033:
        R.fpush(R.f64(((R.ecx + 0x2b) | 0))); // 5c6033: fld qword ptr [ecx + 0x2b]
        R.st[0] = R.st[0] - R.f64(((R.eax + 0x2b) | 0)); // 5c6036: fsub qword ptr [eax + 0x2b]
        R.fpush(R.f64(((R.ecx + 0x23) | 0))); // 5c6039: fld qword ptr [ecx + 0x23]
        R.st[0] = R.st[0] - R.f64(((R.eax + 0x23) | 0)); // 5c603c: fsub qword ptr [eax + 0x23]
        R.fpush(R.m.s32(((R.edx + 0x77) | 0) >>> 0)); // 5c603f: fild dword ptr [edx + 0x77]
        R.fpush(R.st[1]); // 5c6042: fld st(1)
        R.st[0] = R.st[0] * R.st[2]; // 5c6044: fmul st(2)
        R.fpush(R.st[3]); // 5c6046: fld st(3)
        R.st[0] = R.st[0] * R.st[4]; // 5c6048: fmul st(4)
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 5c604a: faddp st(1)
        R.st[0] = Math.sqrt(R.st[0]); // 5c604c: fsqrt 
        R.st[0] = R.st[0] * 0.55; // 5c604e: fmul qword ptr [0x96a5d8]
        R.st[0] = R.st[0] + 1.0; // 5c6054: fadd qword ptr [0x967890]
        R.st[0] = R.st[0] * 40000.0; // 5c605a: fmul qword ptr [0x96af28]
        R.st[1] = R.st[1] / R.st[0]; R.fpop(); // 5c6060: fdivp st(1)
        R.st[0] = R.st[0] + 1.0; // 5c6062: fadd qword ptr [0x967890]
        R.st[2] = R.st[0]; R.fpop(); // 5c6068: fstp st(2)
        R.fpop(); // 5c606a: fstp st(0)
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 5c606c: fmulp st(1)
        pc = 0x5c606e; continue;
      case 0x5c606e:
        R.ecx = (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 5c606e: movsx ecx, word ptr [edi + 0x80]
        R.m.w32(((R.esp + 0x6c) | 0) >>> 0, (R.ecx >>> 0)); // 5c6075: mov dword ptr [esp + 0x6c], ecx
        R.fpush(R.m.s32(((R.esp + 0x6c) | 0) >>> 0)); // 5c6079: fild dword ptr [esp + 0x6c]
        R.edx = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 5c607d: movsx edx, word ptr [edx + 0x80]
        R.st[0] = R.st[0] / R.st[1]; // 5c6084: fdiv st(1)
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 5c6086: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 5c608a: fild dword ptr [esp + 0x10]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 5c608e: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5c6090: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5c6092: test ah, 1
        if (R.zf) { pc = 0x5c60b8; continue; } // 5c6095: je 0x5c60b8
        pc = 0x5c6097; continue;
      case 0x5c6097:
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5c6097: sub ecx, edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 5c6099: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 5c609d: fild dword ptr [esp + 0x10]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 5c60a1: fxch st(1)
        R.st[0] = R.st[0] * 600.0; // 5c60a3: fmul qword ptr [0x96a690]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 5c60a9: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5c60ab: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5c60ad: test ah, 1
        if (R.zf) { pc = 0x5c60ba; continue; } // 5c60b0: je 0x5c60ba
        pc = 0x5c60b2; continue;
      case 0x5c60b2:
        R.m.w8(((R.esi + 0x18) | 0) >>> 0, 0x4); // 5c60b2: mov byte ptr [esi + 0x18], 4
        pc = 0x5c60be; continue; // 5c60b6: jmp 0x5c60be
      case 0x5c60b8:
        R.fpop(); // 5c60b8: fstp st(0)
        pc = 0x5c60ba; continue;
      case 0x5c60ba:
        R.m.w8(((R.esi + 0x18) | 0) >>> 0, 0x3); // 5c60ba: mov byte ptr [esi + 0x18], 3
        pc = 0x5c60be; continue;
      case 0x5c60be:
        R.push(0x0); // 5c60be: push 0
        R.push(0x7); // 5c60c0: push 7
        R.ecx = (((R.esp + 0x78) | 0)) | 0; // 5c60c2: lea ecx, [esp + 0x78]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 5c60c6: call 0x77bbe0
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 5c60cb: mov ecx, dword ptr [esi + 0x10]
        R.m.w32(((R.esp + 0x158) | 0) >>> 0, 0x0); // 5c60ce: mov dword ptr [esp + 0x158], 0
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5c60d9: mov edx, dword ptr [ecx]
        R.ecx = (((R.esp + 0x70) | 0)) | 0; // 5c60db: lea ecx, [esp + 0x70]
        R.push((R.edx >>> 0)); // 5c60df: push edx
        R.push(0x0); // 5c60e0: push 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5c60e2: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 5c60e7: mov eax, dword ptr [esi + 0x14]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5c60ea: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 5c60ec: push ecx
        R.push(0x1); // 5c60ed: push 1
        R.ecx = (((R.esp + 0x78) | 0)) | 0; // 5c60ef: lea ecx, [esp + 0x78]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5c60f3: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 5c60f8: mov edx, dword ptr [esi + 0xc]
        R.ecx = (((R.esp + 0x70) | 0)) | 0; // 5c60fb: lea ecx, [esp + 0x70]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5c60ff: mov eax, dword ptr [edx]
        R.push((R.eax >>> 0)); // 5c6101: push eax
        R.push(0x2); // 5c6102: push 2
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5c6104: call 0x785790
        R.ecx = (((R.m.u16(((R.esi) | 0) >>> 0)) << 16 >> 16)) | 0; // 5c6109: movsx ecx, word ptr [esi]
        R.push((R.ecx >>> 0)); // 5c610c: push ecx
        R.push(0x3); // 5c610d: push 3
        R.ecx = (((R.esp + 0x78) | 0)) | 0; // 5c610f: lea ecx, [esp + 0x78]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5c6113: call 0x785790
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c6118: mov ax, word ptr [esi + 2]
        R.ecx = (((R.esp + 0x70) | 0)) | 0; // 5c611c: lea ecx, [esp + 0x70]
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 5c6120: and eax, 0xffff
        R.push((R.eax >>> 0)); // 5c6125: push eax
        R.push(0x4); // 5c6126: push 4
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5c6128: call 0x785790
        R.edx = (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 5c612d: movsx edx, byte ptr [esi + 0x18]
        R.push((R.edx >>> 0)); // 5c6131: push edx
        R.push(0x5); // 5c6132: push 5
        R.ecx = (((R.esp + 0x78) | 0)) | 0; // 5c6134: lea ecx, [esp + 0x78]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5c6138: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 5c613d: mov eax, dword ptr [esi + 0xc]
        R.ecx = (((R.esp + 0x70) | 0)) | 0; // 5c6140: lea ecx, [esp + 0x70]
        R.push((R.eax >>> 0)); // 5c6144: push eax
        R.push((R.ecx >>> 0)); // 5c6145: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 5c6146: mov ecx, dword ptr [0xb7431c]
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 5c614c: call 0x7861e0
        R.ebp = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 5c6151: mov ebp, dword ptr [esp + 0x68]
        R.m.w32(((R.esp + 0x158) | 0) >>> 0, (R.ebx >>> 0)); // 5c6155: mov dword ptr [esp + 0x158], ebx
        pc = 0x5c615c; continue;
      case 0x5c615c:
        R.sub(R.m.u8(((R.esi + 0x18) | 0) >>> 0), 0x3, 8); // 5c615c: cmp byte ptr [esi + 0x18], 3
        if (!R.zf) { pc = 0x5c6290; continue; } // 5c6160: jne 0x5c6290
        pc = 0x5c6166; continue;
      case 0x5c6166:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 5c6166: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5c6169: mov edx, dword ptr [eax]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 5c616b: mov dword ptr [esp + 0x28], eax
        R.eax = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 5c616f: mov eax, dword ptr [esi + 0x10]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 5c6172: mov dword ptr [esp + 0x14], edx
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 5c6176: mov ecx, dword ptr [eax + 0x69]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5c6179: test ecx, ecx
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 5c617b: mov dword ptr [esp + 0x2c], ecx
        if (R.zf) { pc = 0x5c6189; continue; } // 5c617f: je 0x5c6189
        pc = 0x5c6181; continue;
      case 0x5c6181:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5c6181: mov ecx, dword ptr [ecx]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 5c6183: mov dword ptr [esp + 0x18], ecx
        pc = 0x5c618d; continue; // 5c6187: jmp 0x5c618d
      case 0x5c6189:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 5c6189: mov dword ptr [esp + 0x18], ebx
        pc = 0x5c618d; continue;
      case 0x5c618d:
        R.push((R.eax >>> 0)); // 5c618d: push eax
        R.m.w8(((R.esp + 0x54) | 0) >>> 0, 0x0); // 5c618e: mov byte ptr [esp + 0x54], 0
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 5c6193: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c6198: add esp, 4
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c619b: mov dx, word ptr [0xae2c92]
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 5c61a2: neg eax
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 5c61a4: sbb al, al
        R.m.w16(((R.esp + 0x61) | 0) >>> 0, R.logic(R.m.u16(((R.esp + 0x61) | 0) >>> 0) & 0xf8ff, 16)); // 5c61a6: and word ptr [esp + 0x61], 0xf8ff
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8)) & 0xff) << 0)) | 0; // 5c61ad: and al, 8
        R.m.w16(((R.esp + 0x40) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5c61af: mov word ptr [esp + 0x40], dx
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5c61b4: inc al
        R.m.w8(((R.esp + 0x54) | 0) >>> 0, 0x1); // 5c61b6: mov byte ptr [esp + 0x54], 1
        R.m.w8(((R.esp + 0x4e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5c61bb: mov byte ptr [esp + 0x4e], al
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c61bf: xor eax, eax
        R.m.w16(((R.esp + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5c61c1: mov word ptr [esp + 0x44], ax
        R.m.w16(((R.esp + 0x46) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5c61c6: mov word ptr [esp + 0x46], ax
        R.m.w16(((R.esp + 0x48) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5c61cb: mov word ptr [esp + 0x48], ax
        R.m.w16(((R.esp + 0x4a) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5c61d0: mov word ptr [esp + 0x4a], ax
        R.m.w16(((R.esp + 0x4c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5c61d5: mov word ptr [esp + 0x4c], ax
        R.eax = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 5c61da: mov eax, dword ptr [esi + 0x10]
        R.m.w8(((R.esp + 0x55) | 0) >>> 0, 0x1); // 5c61dd: mov byte ptr [esp + 0x55], 1
        R.m.w8(((R.esp + 0x57) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5c61e2: mov byte ptr [esp + 0x57], bl
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5c61e6: mov byte ptr [esp + 0x58], bl
        R.m.w8(((R.esp + 0x5f) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5c61ea: mov byte ptr [esp + 0x5f], bl
        R.m.w8(((R.esp + 0x60) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5c61ee: mov byte ptr [esp + 0x60], bl
        R.m.w8(((R.esp + 0x59) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5c61f2: mov byte ptr [esp + 0x59], bl
        R.m.w8(((R.esp + 0x5a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5c61f6: mov byte ptr [esp + 0x5a], bl
        R.m.w8(((R.esp + 0x5b) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5c61fa: mov byte ptr [esp + 0x5b], bl
        R.m.w8(((R.esp + 0x5c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5c61fe: mov byte ptr [esp + 0x5c], bl
        R.m.w8(((R.esp + 0x5d) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5c6202: mov byte ptr [esp + 0x5d], bl
        R.m.w8(((R.esp + 0x5e) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5c6206: mov byte ptr [esp + 0x5e], bl
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 5c620a: mov dword ptr [esp + 0x1c], ebx
        R.m.w8(((R.esp + 0x4f) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5c620e: mov byte ptr [esp + 0x4f], bl
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 5c6212: mov dword ptr [esp + 0x30], eax
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5c6216: mov eax, dword ptr [eax]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c6218: mov dx, word ptr [esi]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 5c621b: mov dword ptr [esp + 0x20], eax
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 5c621f: mov eax, dword ptr [esi + 0x14]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 5c6222: mov dword ptr [esp + 0x34], eax
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5c6226: mov ecx, dword ptr [eax]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c6228: mov ax, word ptr [esi + 2]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 5c622c: mov dword ptr [esp + 0x24], ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 5c6230: mov ecx, esi
        R.m.w16(((R.esp + 0x3e) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5c6232: mov word ptr [esp + 0x3e], dx
        R.m.w16(((R.esp + 0x3c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5c6237: mov word ptr [esp + 0x3c], ax
        R.call(0x54a3f0, { n: 0, thisEcx: true, calleeClean: false }); // 5c623c: call 0x54a3f0
        R.sub(((R.eax >>> 0) & 0xffff), 0x5, 16); // 5c6241: cmp ax, 5
        if (R.zf) { pc = 0x5c6259; continue; } // 5c6245: je 0x5c6259
        pc = 0x5c6247; continue;
      case 0x5c6247:
        R.ecx = ((R.esi >>> 0)) | 0; // 5c6247: mov ecx, esi
        R.call(0x54a3f0, { n: 0, thisEcx: true, calleeClean: false }); // 5c6249: call 0x54a3f0
        R.sub(((R.eax >>> 0) & 0xffff), 0x6, 16); // 5c624e: cmp ax, 6
        R.m.w8(((R.esp + 0x53) | 0) >>> 0, 0x2); // 5c6252: mov byte ptr [esp + 0x53], 2
        if (!R.zf) { pc = 0x5c625e; continue; } // 5c6257: jne 0x5c625e
        pc = 0x5c6259; continue;
      case 0x5c6259:
        R.m.w8(((R.esp + 0x53) | 0) >>> 0, 0x1); // 5c6259: mov byte ptr [esp + 0x53], 1
        pc = 0x5c625e; continue;
      case 0x5c625e:
        R.ecx = (R.m.u32(((R.esp + 0x61) | 0) >>> 0)) | 0; // 5c625e: mov ecx, dword ptr [esp + 0x61]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 5c6262: lea edx, [esp + 0x14]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff99, 32)) | 0; // 5c6266: and ecx, 0xff99
        R.push(0x1); // 5c626c: push 1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0x99, 8)) & 0xff) << 0)) | 0; // 5c626e: or cl, 0x99
        R.push((R.edx >>> 0)); // 5c6271: push edx
        R.m.w16(((R.esp + 0x69) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5c6272: mov word ptr [esp + 0x69], cx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 5c6277: mov ecx, dword ptr [0xae2a58]
        R.m.w8(((R.esp + 0x5e) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5c627d: mov byte ptr [esp + 0x5e], bl
        R.m.w8(((R.esp + 0x59) | 0) >>> 0, 0x0); // 5c6281: mov byte ptr [esp + 0x59], 0
        R.m.w8(((R.esp + 0x5a) | 0) >>> 0, 0x0); // 5c6286: mov byte ptr [esp + 0x5a], 0
        R.call(0x5aa680, { n: 2, thisEcx: true, calleeClean: true }); // 5c628b: call 0x5aa680
        pc = 0x5c6290; continue;
      case 0x5c6290:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c6290: mov al, byte ptr [esi + 0x18]
        R.ebx = (R.pop()) | 0; // 5c6293: pop ebx
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 5c6294: cmp al, 3
        if (R.zf) { pc = 0x5c62f8; continue; } // 5c6296: je 0x5c62f8
        pc = 0x5c6298; continue;
      case 0x5c6298:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 5c6298: cmp al, 4
        if (R.zf) { pc = 0x5c62f8; continue; } // 5c629a: je 0x5c62f8
        pc = 0x5c629c; continue;
      case 0x5c629c:
        R.eax = (R.m.u32(((R.ebp + 0x34d4) | 0) >>> 0)) | 0; // 5c629c: mov eax, dword ptr [ebp + 0x34d4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c62a2: test eax, eax
        if (R.zf) { pc = 0x5c6335; continue; } // 5c62a4: je 0x5c6335
        pc = 0x5c62aa; continue;
      case 0x5c62aa:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 5c62aa: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 5c62ad: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.ebp + 0x34d4) | 0) >>> 0)) | 0; // 5c62b0: mov ecx, dword ptr [ebp + 0x34d4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5c62b6: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c62bb: test eax, eax
        if (R.zf) { pc = 0x5c62ea; continue; } // 5c62bd: je 0x5c62ea
        pc = 0x5c62bf; continue;
      case 0x5c62bf:
        R.sub((R.esi >>> 0), R.m.u32(((R.eax) | 0) >>> 0), 32); // 5c62bf: cmp esi, dword ptr [eax]
        if (!R.zf) { pc = 0x5c62db; continue; } // 5c62c1: jne 0x5c62db
        pc = 0x5c62c3; continue;
      case 0x5c62c3:
        R.ecx = (R.m.u32(((R.ebp + 0x34d4) | 0) >>> 0)) | 0; // 5c62c3: mov ecx, dword ptr [ebp + 0x34d4]
        R.push((R.eax >>> 0)); // 5c62c9: push eax
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 5c62ca: call 0x68d1f0
        R.eax = (R.m.u32(((R.ebp + 0x34d4) | 0) >>> 0)) | 0; // 5c62cf: mov eax, dword ptr [ebp + 0x34d4]
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 5c62d5: mov edx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 5c62d8: mov dword ptr [eax + 0xa], edx
        pc = 0x5c62db; continue;
      case 0x5c62db:
        R.ecx = (R.m.u32(((R.ebp + 0x34d4) | 0) >>> 0)) | 0; // 5c62db: mov ecx, dword ptr [ebp + 0x34d4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5c62e1: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c62e6: test eax, eax
        if (!R.zf) { pc = 0x5c62bf; continue; } // 5c62e8: jne 0x5c62bf
        pc = 0x5c62ea; continue;
      case 0x5c62ea:
        R.ebp = (R.m.u32(((R.ebp + 0x34d4) | 0) >>> 0)) | 0; // 5c62ea: mov ebp, dword ptr [ebp + 0x34d4]
        R.eax = (R.m.u32(((R.ebp + 0x2) | 0) >>> 0)) | 0; // 5c62f0: mov eax, dword ptr [ebp + 2]
        R.m.w32(((R.ebp + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 5c62f3: mov dword ptr [ebp + 0xa], eax
        pc = 0x5c6335; continue; // 5c62f6: jmp 0x5c6335
      case 0x5c62f8:
        R.edx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 5c62f8: mov edx, dword ptr [esi + 0x10]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c62fb: mov ax, word ptr [esi + 2]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c62ff: mov cx, word ptr [esi]
        R.push((R.edx >>> 0)); // 5c6302: push edx
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 5c6303: mov edx, dword ptr [esi + 0x14]
        R.push((R.edx >>> 0)); // 5c6306: push edx
        R.push((R.eax >>> 0)); // 5c6307: push eax
        R.push((R.ecx >>> 0)); // 5c6308: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 5c6309: mov ecx, ebp
        R.call(0x5c6740, { n: 4, thisEcx: true, calleeClean: true }); // 5c630b: call 0x5c6740
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c6310: test eax, eax
        if (R.zf) { pc = 0x5c632b; continue; } // 5c6312: je 0x5c632b
        pc = 0x5c6314; continue;
      case 0x5c6314:
        R.sub(R.m.u8(((R.esi + 0x18) | 0) >>> 0), 0x3, 8); // 5c6314: cmp byte ptr [esi + 0x18], 3
        if (!R.zf) { pc = 0x5c6320; continue; } // 5c6318: jne 0x5c6320
        pc = 0x5c631a; continue;
      case 0x5c631a:
        R.m.w8(((R.eax + 0x18) | 0) >>> 0, 0x3); // 5c631a: mov byte ptr [eax + 0x18], 3
        pc = 0x5c632b; continue; // 5c631e: jmp 0x5c632b
      case 0x5c6320:
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, 0x0); // 5c6320: mov dword ptr [eax + 0x10], 0
        R.m.w8(((R.eax + 0x18) | 0) >>> 0, 0x0); // 5c6327: mov byte ptr [eax + 0x18], 0
        pc = 0x5c632b; continue;
      case 0x5c632b:
        R.push(0x0); // 5c632b: push 0
        R.push((R.esi >>> 0)); // 5c632d: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 5c632e: mov ecx, ebp
        R.call(0x5c87b0, { n: 2, thisEcx: true, calleeClean: true }); // 5c6330: call 0x5c87b0
        pc = 0x5c6335; continue;
      case 0x5c6335:
        R.ecx = (R.m.u32(((R.esp + 0x14c) | 0) >>> 0)) | 0; // 5c6335: mov ecx, dword ptr [esp + 0x14c]
        R.edi = (R.pop()) | 0; // 5c633c: pop edi
        R.esi = (R.pop()) | 0; // 5c633d: pop esi
        R.ebp = (R.pop()) | 0; // 5c633e: pop ebp
        /* fs */ // 5c633f: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x14c, 32)) | 0; // 5c6346: add esp, 0x14c
        return R.ret(2); // 5c634c: ret 8
      default: throw new Error(`f_5c5f40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
