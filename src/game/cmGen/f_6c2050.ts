// 0x6c2050 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 717410=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6c2050(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6c2050;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6c2050:
        R.esp = (R.sub((R.esp >>> 0), 0x10, 32)) | 0; // 6c2050: sub esp, 0x10
        R.edx = (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c2053: movsx edx, byte ptr [esp + 0x14]
        R.push((R.ebx >>> 0)); // 6c2058: push ebx
        R.push((R.esi >>> 0)); // 6c2059: push esi
        R.eax = (((R.edx * 8) | 0)) | 0; // 6c205a: lea eax, [edx*8]
        R.push((R.edi >>> 0)); // 6c2061: push edi
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c2062: sub eax, edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 6c2064: mov dword ptr [esp + 0x14], 0
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6c206c: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c206f: sub eax, edx
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, 0xff); // 6c2071: mov byte ptr [esp + 0xf], 0xff
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c2076: xor bl, bl
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6c2078: lea eax, [eax + eax*4]
        R.esi = (((R.ecx + R.eax * 8 + 0x4796) | 0)) | 0; // 6c207b: lea esi, [ecx + eax*8 + 0x4796]
        pc = 0x6c2082; continue;
      case 0x6c2082:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2082: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c2085: test al, al
        if (R.cL) { pc = 0x6c22e6; continue; } // 6c2087: jl 0x6c22e6
        pc = 0x6c208d; continue;
      case 0x6c208d:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c208d: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c208f: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 6c2094: test al, 1
        if (!R.zf) { pc = 0x6c22e6; continue; } // 6c2096: jne 0x6c22e6
        pc = 0x6c209c; continue;
      case 0x6c209c:
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 6c209c: test al, 2
        if (R.zf) { pc = 0x6c20aa; continue; } // 6c209e: je 0x6c20aa
        pc = 0x6c20a0; continue;
      case 0x6c20a0:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x3ecccccd); // 6c20a0: mov dword ptr [esp + 0x20], 0x3ecccccd
        pc = 0x6c2127; continue; // 6c20a8: jmp 0x6c2127
      case 0x6c20aa:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 6c20aa: test al, 4
        if (R.zf) { pc = 0x6c20b8; continue; } // 6c20ac: je 0x6c20b8
        pc = 0x6c20ae; continue;
      case 0x6c20ae:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x3ee66666); // 6c20ae: mov dword ptr [esp + 0x20], 0x3ee66666
        pc = 0x6c2127; continue; // 6c20b6: jmp 0x6c2127
      case 0x6c20b8:
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 6c20b8: test al, 8
        if (R.zf) { pc = 0x6c20c6; continue; } // 6c20ba: je 0x6c20c6
        pc = 0x6c20bc; continue;
      case 0x6c20bc:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x3f000000); // 6c20bc: mov dword ptr [esp + 0x20], 0x3f000000
        pc = 0x6c2127; continue; // 6c20c4: jmp 0x6c2127
      case 0x6c20c6:
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 6c20c6: test al, 0x10
        if (R.zf) { pc = 0x6c20d4; continue; } // 6c20c8: je 0x6c20d4
        pc = 0x6c20ca; continue;
      case 0x6c20ca:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x3f400000); // 6c20ca: mov dword ptr [esp + 0x20], 0x3f400000
        pc = 0x6c2127; continue; // 6c20d2: jmp 0x6c2127
      case 0x6c20d4:
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 6c20d4: test al, 0x20
        if (R.zf) { pc = 0x6c20e2; continue; } // 6c20d6: je 0x6c20e2
        pc = 0x6c20d8; continue;
      case 0x6c20d8:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x3f59999a); // 6c20d8: mov dword ptr [esp + 0x20], 0x3f59999a
        pc = 0x6c2127; continue; // 6c20e0: jmp 0x6c2127
      case 0x6c20e2:
        R.ecx = ((R.eax >>> 0)) | 0; // 6c20e2: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x40, 32)) | 0; // 6c20e4: and ecx, 0x40
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 6c20e7: test cx, cx
        if (R.zf) { pc = 0x6c2127; continue; } // 6c20ea: je 0x6c2127
        pc = 0x6c20ec; continue;
      case 0x6c20ec:
        R.edx = ((R.eax >>> 0)) | 0; // 6c20ec: mov edx, eax
        R.edx = (R.logic((R.edx >>> 0) & 0x100, 32)) | 0; // 6c20ee: and edx, 0x100
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 6c20f4: test dx, dx
        if (!R.zf) { pc = 0x6c2110; continue; } // 6c20f7: jne 0x6c2110
        pc = 0x6c20f9; continue;
      case 0x6c20f9:
        R.edx = ((R.eax >>> 0)) | 0; // 6c20f9: mov edx, eax
        R.edx = (R.logic((R.edx >>> 0) & 0x200, 32)) | 0; // 6c20fb: and edx, 0x200
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 6c2101: test dx, dx
        if (!R.zf) { pc = 0x6c2110; continue; } // 6c2104: jne 0x6c2110
        pc = 0x6c2106; continue;
      case 0x6c2106:
        R.eax = (R.logic((R.eax >>> 0) & 0x400, 32)) | 0; // 6c2106: and eax, 0x400
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6c210b: test ax, ax
        if (R.zf) { pc = 0x6c211a; continue; } // 6c210e: je 0x6c211a
        pc = 0x6c2110; continue;
      case 0x6c2110:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x3f8ccccd); // 6c2110: mov dword ptr [esp + 0x20], 0x3f8ccccd
        pc = 0x6c2127; continue; // 6c2118: jmp 0x6c2127
      case 0x6c211a:
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 6c211a: test cx, cx
        if (R.zf) { pc = 0x6c2127; continue; } // 6c211d: je 0x6c2127
        pc = 0x6c211f; continue;
      case 0x6c211f:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x3f800000); // 6c211f: mov dword ptr [esp + 0x20], 0x3f800000
        pc = 0x6c2127; continue;
      case 0x6c2127:
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6c2127: mov eax, dword ptr [esi + 0x6d]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c212a: test eax, eax
        if (R.zf) { pc = 0x6c2198; continue; } // 6c212c: je 0x6c2198
        pc = 0x6c212e; continue;
      case 0x6c212e:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x5) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6c212e: mov cx, word ptr [eax + 5]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x8c, 16); // 6c2132: cmp cx, 0x8c
        if (R.cLE) { pc = 0x6c2145; continue; } // 6c2137: jle 0x6c2145
        pc = 0x6c2139; continue;
      case 0x6c2139:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 6c2139: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 1.399999976158142; // 6c213d: fmul dword ptr [0x96d3d4]
        pc = 0x6c216c; continue; // 6c2143: jmp 0x6c216c
      case 0x6c2145:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x3c, 16); // 6c2145: cmp cx, 0x3c
        if (!R.cL) { pc = 0x6c2157; continue; } // 6c2149: jge 0x6c2157
        pc = 0x6c214b; continue;
      case 0x6c214b:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 6c214b: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.6000000238418579; // 6c214f: fmul dword ptr [0x96d3d0]
        pc = 0x6c216c; continue; // 6c2155: jmp 0x6c216c
      case 0x6c2157:
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c2157: movsx ecx, cx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 6c215a: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6c215e: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.01; // 6c2162: fmul qword ptr [0x967898]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x20) | 0)); // 6c2168: fmul dword ptr [esp + 0x20]
        pc = 0x6c216c; continue;
      case 0x6c216c:
        R.edx = (((R.m.u8(((R.eax + 0x21) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c216c: movsx edx, byte ptr [eax + 0x21]
        R.m.wf32(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 6c2170: fstp dword ptr [esp + 0x20]
        R.push((R.edx >>> 0)); // 6c2174: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c2175: call 0x90cfc0
        R.push(0x14); // 6c217a: push 0x14
        R.edi = ((R.eax >>> 0)) | 0; // 6c217c: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c217e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6c2183: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 6c2186: cmp edi, eax
        if (!R.cL) { pc = 0x6c2198; continue; } // 6c2188: jge 0x6c2198
        pc = 0x6c218a; continue;
      case 0x6c218a:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 6c218a: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.699999988079071; // 6c218e: fmul dword ptr [0x96d3cc]
        R.m.wf32(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 6c2194: fstp dword ptr [esp + 0x20]
        pc = 0x6c2198; continue;
      case 0x6c2198:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2198: mov al, byte ptr [esp + 0x24]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c219c: test al, al
        if (R.zf) { pc = 0x6c21c1; continue; } // 6c219e: je 0x6c21c1
        pc = 0x6c21a0; continue;
      case 0x6c21a0:
        R.fpush(R.f32(((R.esi + 0xc9) | 0))); // 6c21a0: fld dword ptr [esi + 0xc9]
        R.ftol(); // 6c21a6: call 0x945640
        R.push((R.eax >>> 0)); // 6c21ab: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c21ac: call 0x90cfc0
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6c21b1: mov dword ptr [esp + 0x14], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c21b5: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6c21b8: fild dword ptr [esp + 0x10]
        pc = 0x6c229f; continue; // 6c21bc: jmp 0x6c229f
      case 0x6c21c1:
        R.push(0x7); // 6c21c1: push 7
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c21c3: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c21c8: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c21cb: test eax, eax
        if (!R.zf) { pc = 0x6c21f6; continue; } // 6c21cd: jne 0x6c21f6
        pc = 0x6c21cf; continue;
      case 0x6c21cf:
        R.fpush(R.f32(((R.esi + 0xa1) | 0))); // 6c21cf: fld dword ptr [esi + 0xa1]
        R.st[0] = R.st[0] + 15.0; // 6c21d5: fadd dword ptr [0x96b020]
        R.ftol(); // 6c21db: call 0x945640
        R.push((R.eax >>> 0)); // 6c21e0: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c21e1: call 0x90cfc0
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6c21e6: mov dword ptr [esp + 0x14], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c21ea: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6c21ed: fild dword ptr [esp + 0x10]
        pc = 0x6c229f; continue; // 6c21f1: jmp 0x6c229f
      case 0x6c21f6:
        R.push(0x3); // 6c21f6: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c21f8: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c21fd: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c2200: test eax, eax
        if (R.zf) { pc = 0x6c225b; continue; } // 6c2202: je 0x6c225b
        pc = 0x6c2204; continue;
      case 0x6c2204:
        R.fpush(R.f32(((R.esi + 0x9d) | 0))); // 6c2204: fld dword ptr [esi + 0x9d]
        R.st[0] = R.st[0] * 0.1; // 6c220a: fmul qword ptr [0x967880]
        R.fpush(R.f32(((R.esi + 0x95) | 0))); // 6c2210: fld dword ptr [esi + 0x95]
        R.st[0] = R.st[0] * 0.45; // 6c2216: fmul qword ptr [0x96a6a8]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6c221c: faddp st(1)
        R.fpush(R.f32(((R.esi + 0xb1) | 0))); // 6c221e: fld dword ptr [esi + 0xb1]
        R.st[0] = R.st[0] * 0.35; // 6c2224: fmul qword ptr [0x969510]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6c222a: faddp st(1)
        R.fpush(R.f32(((R.esi + 0x7d) | 0))); // 6c222c: fld dword ptr [esi + 0x7d]
        R.st[0] = R.st[0] * 0.35; // 6c222f: fmul qword ptr [0x969510]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6c2235: faddp st(1)
        R.st[0] = R.st[0] + R.f32(((R.esi + 0x99) | 0)); // 6c2237: fadd dword ptr [esi + 0x99]
        R.st[0] = R.st[0] + 18.0; // 6c223d: fadd qword ptr [0x969550]
        R.ftol(); // 6c2243: call 0x945640
        R.push((R.eax >>> 0)); // 6c2248: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c2249: call 0x90cfc0
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6c224e: mov dword ptr [esp + 0x14], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c2252: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6c2255: fild dword ptr [esp + 0x10]
        pc = 0x6c229b; continue; // 6c2259: jmp 0x6c229b
      case 0x6c225b:
        R.fpush(R.f32(((R.esi + 0xd9) | 0))); // 6c225b: fld dword ptr [esi + 0xd9]
        R.st[0] = R.st[0] * 0.25; // 6c2261: fmul qword ptr [0x9689e0]
        R.fpush(R.f32(((R.esi + 0xad) | 0))); // 6c2267: fld dword ptr [esi + 0xad]
        R.st[0] = R.st[0] * 0.75; // 6c226d: fmul qword ptr [0x969040]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 6c2273: fxch st(1)
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 6c2275: fxch st(1)
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6c2277: faddp st(1)
        R.st[0] = R.st[0] + R.f32(((R.esi + 0xa9) | 0)); // 6c2279: fadd dword ptr [esi + 0xa9]
        R.st[0] = R.st[0] + 10.0; // 6c227f: fadd dword ptr [0x968a78]
        R.ftol(); // 6c2285: call 0x945640
        R.push((R.eax >>> 0)); // 6c228a: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c228b: call 0x90cfc0
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6c2290: mov dword ptr [esp + 0x14], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c2294: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6c2297: fild dword ptr [esp + 0x10]
        pc = 0x6c229b; continue;
      case 0x6c229b:
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x20) | 0)); // 6c229b: fmul dword ptr [esp + 0x20]
        pc = 0x6c229f; continue;
      case 0x6c229f:
        R.fcom(R.st[0], 25.0); // 6c229f: fcom dword ptr [0x96af88]
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); // 6c22a5: fst dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c22a9: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6c22ab: test ah, 0x41
        if (!R.zf) { pc = 0x6c22c8; continue; } // 6c22ae: jne 0x6c22c8
        pc = 0x6c22b0; continue;
      case 0x6c22b0:
        R.push(0x5); // 6c22b0: push 5
        R.fpop(); // 6c22b2: fstp st(0)
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c22b4: call 0x90cfc0
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 6c22b9: mov dword ptr [esp + 0x1c], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c22bd: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6c22c0: fild dword ptr [esp + 0x18]
        R.st[0] = R.f32(((R.esp + 0x10) | 0)) - R.st[0]; // 6c22c4: fsubr dword ptr [esp + 0x10]
        pc = 0x6c22c8; continue;
      case 0x6c22c8:
        R.sub(R.m.u8(((R.esp + 0xf) | 0) >>> 0), 0xff, 8); // 6c22c8: cmp byte ptr [esp + 0xf], 0xff
        if (R.zf) { pc = 0x6c22da; continue; } // 6c22cd: je 0x6c22da
        pc = 0x6c22cf; continue;
      case 0x6c22cf:
        R.fcom(R.st[0], R.f32(((R.esp + 0x14) | 0))); // 6c22cf: fcom dword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c22d3: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6c22d5: test ah, 0x41
        if (!R.zf) { pc = 0x6c22e4; continue; } // 6c22d8: jne 0x6c22e4
        pc = 0x6c22da; continue;
      case 0x6c22da:
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 6c22da: fstp dword ptr [esp + 0x14]
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6c22de: mov byte ptr [esp + 0xf], bl
        pc = 0x6c22e6; continue; // 6c22e2: jmp 0x6c22e6
      case 0x6c22e4:
        R.fpop(); // 6c22e4: fstp st(0)
        pc = 0x6c22e6; continue;
      case 0x6c22e6:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6c22e6: inc bl
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c22e8: add esi, 0x1be
        R.sub(((R.ebx >>> 0) & 0xff), 0x14, 8); // 6c22ee: cmp bl, 0x14
        if (R.cL) { pc = 0x6c2082; continue; } // 6c22f1: jl 0x6c2082
        pc = 0x6c22f7; continue;
      case 0x6c22f7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c22f7: mov al, byte ptr [esp + 0xf]
        R.edi = (R.pop()) | 0; // 6c22fb: pop edi
        R.esi = (R.pop()) | 0; // 6c22fc: pop esi
        R.ebx = (R.pop()) | 0; // 6c22fd: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6c22fe: add esp, 0x10
        return R.ret(2); // 6c2301: ret 8
      default: throw new Error(`f_6c2050: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
