// 0x7775c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5ae6a0=3c, 5c6710=1tc, 5e8290=9, 68d1b0=0t, 90d130=0, 944c9f=0, 944cff=5t, 945501=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7775c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7775c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7775c0:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 7775c0: mov eax, dword ptr [0xae2350]
        R.esp = (R.sub((R.esp >>> 0), 0x20c, 32)) | 0; // 7775c5: sub esp, 0x20c
        R.push((R.ebp >>> 0)); // 7775cb: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 7775cc: mov ebp, ecx
        R.push((R.edi >>> 0)); // 7775ce: push edi
        R.edi = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 7775cf: mov edi, dword ptr [0xae235c]
        R.ecx = (((R.eax + R.eax) | 0)) | 0; // 7775d5: lea ecx, [eax + eax]
        R.eax = (R.m.u32(((R.ebp + 0x24) | 0) >>> 0)) | 0; // 7775d8: mov eax, dword ptr [ebp + 0x24]
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 7775db: sub edi, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7775dd: test eax, eax
        if (!R.zf) { pc = 0x777665; continue; } // 7775df: jne 0x777665
        pc = 0x7775e5; continue;
      case 0x7775e5:
        R.push(0x1); // 7775e5: push 1
        R.push((R.edi >>> 0)); // 7775e7: push edi
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 7775e8: call 0x945501
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7775ed: add esp, 8
        R.m.w32(((R.ebp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 7775f0: mov dword ptr [ebp + 0x24], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7775f3: test eax, eax
        if (!R.zf) { pc = 0x777665; continue; } // 7775f5: jne 0x777665
        pc = 0x7775f7; continue;
      case 0x7775f7:
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 7775f7: lea edx, [esp + 0x14]
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 7775fb: lea eax, [esp + 0x114]
        R.push((R.edx >>> 0)); // 777602: push edx
        R.push((R.eax >>> 0)); // 777603: push eax
        R.push(0x0); // 777604: push 0
        R.push(0x0); // 777606: push 0
        R.push(0xa5b2a4); // 777608: push 0xa5b2a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 77760d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 777612: add esp, 0x14
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 777615: lea ecx, [esp + 0x14]
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 777619: lea edx, [esp + 0x114]
        R.push(0x2229); // 777620: push 0x2229
        R.push((R.ecx >>> 0)); // 777625: push ecx
        R.push((R.edx >>> 0)); // 777626: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 777627: call 0x90d130
        R.push((R.eax >>> 0)); // 77762c: push eax
        R.push(0x9870e8); // 77762d: push 0x9870e8
        R.push(0xae24d0); // 777632: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 777637: call 0x944c9f
        R.push(0x0); // 77763c: push 0
        R.push(0xae24d0); // 77763e: push 0xae24d0
        R.push(0x9870e0); // 777643: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 777648: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 77764d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 777650: mov dword ptr [0xb67a34], 0
        R.edi = (R.pop()) | 0; // 77765a: pop edi
        R.ebp = (R.pop()) | 0; // 77765b: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 77765c: add esp, 0x20c
        return R.ret(1); // 777662: ret 4
      case 0x777665:
        R.push((R.ebx >>> 0)); // 777665: push ebx
        R.push((R.esi >>> 0)); // 777666: push esi
        R.esi = (0xb63df0) | 0; // 777667: mov esi, 0xb63df0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x21); // 77766c: mov dword ptr [esp + 0x18], 0x21
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 777674: mov dword ptr [esp + 0x14], esi
        pc = 0x777678; continue;
      case 0x777678:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 777678: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 77767a: test eax, eax
        if (R.zf) { pc = 0x77768c; continue; } // 77767c: je 0x77768c
        pc = 0x77767e; continue;
      case 0x77767e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 77767e: mov cl, byte ptr [eax + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 777684: test cl, cl
        if (R.zf) { pc = 0x7777b6; continue; } // 777686: je 0x7777b6
        pc = 0x77768c; continue;
      case 0x77768c:
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x0); // 77768c: mov byte ptr [esp + 0x10], 0
        pc = 0x777691; continue;
      case 0x777691:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 777691: mov al, byte ptr [esi + 0x14]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 777694: mov ecx, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 777698: mov edx, dword ptr [esp + 0x220]
        R.push((R.eax >>> 0)); // 77769f: push eax
        R.push((R.ecx >>> 0)); // 7776a0: push ecx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 7776a1: mov ecx, dword ptr [0xae2a58]
        R.push((R.edx >>> 0)); // 7776a7: push edx
        R.call(0x5ae6a0, { n: 3, thisEcx: false, calleeClean: true }); // 7776a8: call 0x5ae6a0
        R.ebx = ((R.eax >>> 0)) | 0; // 7776ad: mov ebx, eax
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 7776af: test ebx, ebx
        if (R.zf) { pc = 0x7777a4; continue; } // 7776b1: je 0x7777a4
        pc = 0x7776b7; continue;
      case 0x7776b7:
        R.eax = (R.m.u32(((R.ebx + 0x2) | 0) >>> 0)) | 0; // 7776b7: mov eax, dword ptr [ebx + 2]
        R.ecx = ((R.ebx >>> 0)) | 0; // 7776ba: mov ecx, ebx
        R.m.w32(((R.ebx + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 7776bc: mov dword ptr [ebx + 0xa], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 7776bf: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 7776c4: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7776c6: test esi, esi
        if (R.zf) { pc = 0x7777a0; continue; } // 7776c8: je 0x7777a0
        pc = 0x7776ce; continue;
      case 0x7776ce:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7776ce: mov ecx, dword ptr [esp + 0x14]
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), 0x0, 32); // 7776d2: cmp dword ptr [ecx], 0
        if (!R.zf) { pc = 0x77773a; continue; } // 7776d5: jne 0x77773a
        pc = 0x7776d7; continue;
      case 0x7776d7:
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 7776d7: mov edx, dword ptr [esi + 0x14]
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 7776da: mov ecx, dword ptr [0xae2c74]
        R.push((R.edx >>> 0)); // 7776e0: push edx
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 7776e1: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7776e6: test eax, eax
        if (!R.zf) { pc = 0x77778f; continue; } // 7776e8: jne 0x77778f
        pc = 0x7776ee; continue;
      case 0x7776ee:
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 7776ee: mov eax, dword ptr [esi + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7776f1: test eax, eax
        if (R.zf) { pc = 0x777713; continue; } // 7776f3: je 0x777713
        pc = 0x7776f5; continue;
      case 0x7776f5:
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 7776f5: mov ecx, dword ptr [eax + 0x53]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7776f8: test ecx, ecx
        if (R.zf) { pc = 0x777713; continue; } // 7776fa: je 0x777713
        pc = 0x7776fc; continue;
      case 0x7776fc:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7776fc: mov dl, byte ptr [ecx + 0x11c]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 777702: test dl, dl
        if (R.zf) { pc = 0x777713; continue; } // 777704: je 0x777713
        pc = 0x777706; continue;
      case 0x777706:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 777706: mov eax, dword ptr [eax]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 777708: cmp eax, edi
        if (!R.cL) { pc = 0x777713; continue; } // 77770a: jge 0x777713
        pc = 0x77770c; continue;
      case 0x77770c:
        R.ecx = (R.m.u32(((R.ebp + 0x24) | 0) >>> 0)) | 0; // 77770c: mov ecx, dword ptr [ebp + 0x24]
        R.m.w8(((R.ecx + R.eax) | 0) >>> 0, 0x3); // 77770f: mov byte ptr [ecx + eax], 3
        pc = 0x777713; continue;
      case 0x777713:
        R.esi = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 777713: mov esi, dword ptr [esi + 0x20]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 777716: test esi, esi
        if (R.zf) { pc = 0x77778f; continue; } // 777718: je 0x77778f
        pc = 0x77771a; continue;
      case 0x77771a:
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 77771a: mov eax, dword ptr [esi + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 77771d: test eax, eax
        if (R.zf) { pc = 0x77778f; continue; } // 77771f: je 0x77778f
        pc = 0x777721; continue;
      case 0x777721:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 777721: mov cl, byte ptr [eax + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 777727: test cl, cl
        if (R.zf) { pc = 0x77778f; continue; } // 777729: je 0x77778f
        pc = 0x77772b; continue;
      case 0x77772b:
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 77772b: mov esi, dword ptr [esi]
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 77772d: cmp esi, edi
        if (!R.cL) { pc = 0x77778f; continue; } // 77772f: jge 0x77778f
        pc = 0x777731; continue;
      case 0x777731:
        R.edx = (R.m.u32(((R.ebp + 0x24) | 0) >>> 0)) | 0; // 777731: mov edx, dword ptr [ebp + 0x24]
        R.m.w8(((R.edx + R.esi) | 0) >>> 0, 0x3); // 777734: mov byte ptr [edx + esi], 3
        pc = 0x77778f; continue; // 777738: jmp 0x77778f
      case 0x77773a:
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 77773a: mov eax, dword ptr [esi + 0x14]
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 77773d: mov ecx, dword ptr [0xae2c74]
        R.push((R.eax >>> 0)); // 777743: push eax
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 777744: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 777749: test eax, eax
        if (!R.zf) { pc = 0x77778f; continue; } // 77774b: jne 0x77778f
        pc = 0x77774d; continue;
      case 0x77774d:
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 77774d: mov eax, dword ptr [esi + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 777750: test eax, eax
        if (R.zf) { pc = 0x77776a; continue; } // 777752: je 0x77776a
        pc = 0x777754; continue;
      case 0x777754:
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 777754: mov ecx, dword ptr [esi + 0x14]
        R.edx = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 777757: mov edx, dword ptr [eax + 0x57]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 77775a: cmp edx, ecx
        if (R.zf) { pc = 0x777766; continue; } // 77775c: je 0x777766
        pc = 0x77775e; continue;
      case 0x77775e:
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 77775e: mov edx, dword ptr [esi + 0x20]
        R.sub(R.m.u32(((R.edx + 0x60) | 0) >>> 0), (R.ecx >>> 0), 32); // 777761: cmp dword ptr [edx + 0x60], ecx
        if (!R.zf) { pc = 0x77776a; continue; } // 777764: jne 0x77776a
        pc = 0x777766; continue;
      case 0x777766:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 777766: mov cl, 1
        pc = 0x77776c; continue; // 777768: jmp 0x77776c
      case 0x77776a:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 77776a: mov cl, 2
        pc = 0x77776c; continue;
      case 0x77776c:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 77776c: test eax, eax
        if (R.zf) { pc = 0x77777c; continue; } // 77776e: je 0x77777c
        pc = 0x777770; continue;
      case 0x777770:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 777770: mov eax, dword ptr [eax]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 777772: cmp eax, edi
        if (!R.cL) { pc = 0x77777c; continue; } // 777774: jge 0x77777c
        pc = 0x777776; continue;
      case 0x777776:
        R.edx = (R.m.u32(((R.ebp + 0x24) | 0) >>> 0)) | 0; // 777776: mov edx, dword ptr [ebp + 0x24]
        R.m.w8(((R.edx + R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 777779: mov byte ptr [edx + eax], cl
        pc = 0x77777c; continue;
      case 0x77777c:
        R.esi = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 77777c: mov esi, dword ptr [esi + 0x20]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 77777f: test esi, esi
        if (R.zf) { pc = 0x77778f; continue; } // 777781: je 0x77778f
        pc = 0x777783; continue;
      case 0x777783:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 777783: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 777785: cmp eax, edi
        if (!R.cL) { pc = 0x77778f; continue; } // 777787: jge 0x77778f
        pc = 0x777789; continue;
      case 0x777789:
        R.edx = (R.m.u32(((R.ebp + 0x24) | 0) >>> 0)) | 0; // 777789: mov edx, dword ptr [ebp + 0x24]
        R.m.w8(((R.edx + R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 77778c: mov byte ptr [edx + eax], cl
        pc = 0x77778f; continue;
      case 0x77778f:
        R.ecx = ((R.ebx >>> 0)) | 0; // 77778f: mov ecx, ebx
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 777791: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 777796: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 777798: test esi, esi
        if (!R.zf) { pc = 0x7776ce; continue; } // 77779a: jne 0x7776ce
        pc = 0x7777a0; continue;
      case 0x7777a0:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7777a0: mov esi, dword ptr [esp + 0x14]
        pc = 0x7777a4; continue;
      case 0x7777a4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7777a4: mov al, byte ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7777a8: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 7777aa: cmp al, 2
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7777ac: mov byte ptr [esp + 0x10], al
        if (R.cLE) { pc = 0x777691; continue; } // 7777b0: jle 0x777691
        pc = 0x7777b6; continue;
      case 0x7777b6:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7777b6: mov eax, dword ptr [esp + 0x18]
        R.esi = (R.add((R.esi >>> 0), 0x48, 32)) | 0; // 7777ba: add esi, 0x48
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 7777bd: dec eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 7777be: mov dword ptr [esp + 0x14], esi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 7777c2: mov dword ptr [esp + 0x18], eax
        if (!R.zf) { pc = 0x777678; continue; } // 7777c6: jne 0x777678
        pc = 0x7777cc; continue;
      case 0x7777cc:
        R.esi = (R.pop()) | 0; // 7777cc: pop esi
        R.ebx = (R.pop()) | 0; // 7777cd: pop ebx
        R.edi = (R.pop()) | 0; // 7777ce: pop edi
        R.ebp = (R.pop()) | 0; // 7777cf: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 7777d0: add esp, 0x20c
        return R.ret(1); // 7777d6: ret 4
      default: throw new Error(`f_7775c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
