// 0x5ad780 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 48dd70=2, 48dee0=2t, 48df40=1t, 53b900=1, 549ef0=2tc, 5adba0=7tc, 5af5b0=2, 5e8290=9, 68d020=0t, 68d040=0t, 776fc0=1tc, 90d130=0, 944c94=1, 944c9f=0, 944cf1=1, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5ad780(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5ad780;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5ad780:
        R.push(0xffffffff); // 5ad780: push -1
        R.push(0x9597c9); // 5ad782: push 0x9597c9
        R.eax = (0) | 0; // 5ad787: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5ad78d: push eax
        /* fs */ // 5ad78e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x42c, 32)) | 0; // 5ad795: sub esp, 0x42c
        R.push((R.ebx >>> 0)); // 5ad79b: push ebx
        R.push((R.ebp >>> 0)); // 5ad79c: push ebp
        R.push((R.esi >>> 0)); // 5ad79d: push esi
        R.esi = (R.m.u32(((R.esp + 0x448) | 0) >>> 0)) | 0; // 5ad79e: mov esi, dword ptr [esp + 0x448]
        R.push((R.edi >>> 0)); // 5ad7a5: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5ad7a6: xor edi, edi
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 5ad7a8: cmp esi, edi
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 5ad7aa: mov dword ptr [esp + 0x2c], ecx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edi >>> 0)); // 5ad7ae: mov dword ptr [esp + 0x24], edi
        if (!R.zf) { pc = 0x5ad7e4; continue; } // 5ad7b2: jne 0x5ad7e4
        pc = 0x5ad7b4; continue;
      case 0x5ad7b4:
        R.eax = (((R.esp + 0x13c) | 0)) | 0; // 5ad7b4: lea eax, [esp + 0x13c]
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 5ad7bb: lea ecx, [esp + 0x3c]
        R.push((R.eax >>> 0)); // 5ad7bf: push eax
        R.push((R.ecx >>> 0)); // 5ad7c0: push ecx
        R.push((R.edi >>> 0)); // 5ad7c1: push edi
        R.push((R.edi >>> 0)); // 5ad7c2: push edi
        R.push(0x9cc208); // 5ad7c3: push 0x9cc208
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5ad7c8: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5ad7cd: add esp, 0x14
        R.edx = (((R.esp + 0x13c) | 0)) | 0; // 5ad7d0: lea edx, [esp + 0x13c]
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 5ad7d7: lea eax, [esp + 0x3c]
        R.push(0xbdf); // 5ad7db: push 0xbdf
        R.push((R.edx >>> 0)); // 5ad7e0: push edx
        R.push((R.eax >>> 0)); // 5ad7e1: push eax
        pc = 0x5ad81d; continue; // 5ad7e2: jmp 0x5ad81d
      case 0x5ad7e4:
        R.eax = (R.m.u32(((R.esp + 0x450) | 0) >>> 0)) | 0; // 5ad7e4: mov eax, dword ptr [esp + 0x450]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5ad7eb: cmp eax, edi
        if (!R.zf) { pc = 0x5ad852; continue; } // 5ad7ed: jne 0x5ad852
        pc = 0x5ad7ef; continue;
      case 0x5ad7ef:
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 5ad7ef: lea ecx, [esp + 0x3c]
        R.edx = (((R.esp + 0x13c) | 0)) | 0; // 5ad7f3: lea edx, [esp + 0x13c]
        R.push((R.ecx >>> 0)); // 5ad7fa: push ecx
        R.push((R.edx >>> 0)); // 5ad7fb: push edx
        R.push((R.edi >>> 0)); // 5ad7fc: push edi
        R.push((R.edi >>> 0)); // 5ad7fd: push edi
        R.push(0x9cc208); // 5ad7fe: push 0x9cc208
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5ad803: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5ad808: add esp, 0x14
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 5ad80b: lea eax, [esp + 0x3c]
        R.ecx = (((R.esp + 0x13c) | 0)) | 0; // 5ad80f: lea ecx, [esp + 0x13c]
        R.push(0xbe4); // 5ad816: push 0xbe4
        R.push((R.eax >>> 0)); // 5ad81b: push eax
        R.push((R.ecx >>> 0)); // 5ad81c: push ecx
        pc = 0x5ad81d; continue;
      case 0x5ad81d:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5ad81d: call 0x90d130
        R.push((R.eax >>> 0)); // 5ad822: push eax
        R.push(0x9870e8); // 5ad823: push 0x9870e8
        R.push(0xae24d0); // 5ad828: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5ad82d: call 0x944c9f
        R.push((R.edi >>> 0)); // 5ad832: push edi
        R.push(0xae24d0); // 5ad833: push 0xae24d0
        R.push(0x9870e0); // 5ad838: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5ad83d: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5ad842: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 5ad845: mov dword ptr [0xb67a34], edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5ad84b: xor eax, eax
        pc = 0x5adb80; continue; // 5ad84d: jmp 0x5adb80
      case 0x5ad852:
        R.edx = (R.logic((R.edx >>> 0) | 0xffffffff, 32)) | 0; // 5ad852: or edx, 0xffffffff
        R.m.w32(((R.eax) | 0) >>> 0, (R.edi >>> 0)); // 5ad855: mov dword ptr [eax], edi
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 5ad857: mov eax, dword ptr [esi + 0x14]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 5ad85a: mov dword ptr [esp + 0x14], edx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 5ad85e: mov dword ptr [esp + 0x18], edx
        R.push((R.esi >>> 0)); // 5ad862: push esi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 5ad863: mov dword ptr [esp + 0x20], edx
        R.push((R.eax >>> 0)); // 5ad867: push eax
        R.m.w16(((R.esp + 0x28) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5ad868: mov word ptr [esp + 0x28], dx
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, 0x0); // 5ad86d: mov byte ptr [esp + 0x1c], 0
        R.m.w8(((R.esp + 0x2a) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5ad872: mov byte ptr [esp + 0x2a], dl
        R.m.w8(((R.esp + 0x1d) | 0) >>> 0, 0x1); // 5ad876: mov byte ptr [esp + 0x1d], 1
        R.m.w8(((R.esp + 0x1e) | 0) >>> 0, 0x2); // 5ad87b: mov byte ptr [esp + 0x1e], 2
        R.m.w8(((R.esp + 0x1f) | 0) >>> 0, 0x3); // 5ad880: mov byte ptr [esp + 0x1f], 3
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x4); // 5ad885: mov byte ptr [esp + 0x20], 4
        R.m.w8(((R.esp + 0x21) | 0) >>> 0, 0x5); // 5ad88a: mov byte ptr [esp + 0x21], 5
        R.m.w8(((R.esp + 0x22) | 0) >>> 0, 0x6); // 5ad88f: mov byte ptr [esp + 0x22], 6
        R.call(0x48dd70, { n: 2, thisEcx: false, calleeClean: false }); // 5ad894: call 0x48dd70
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5ad899: mov byte ptr [esp + 0x1b], al
        R.m.w8(((R.esp + 0x23) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5ad89d: mov byte ptr [esp + 0x23], al
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 5ad8a1: mov eax, dword ptr [esi + 0x1c]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5ad8a4: add esp, 8
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5ad8a7: cmp eax, edi
        R.ebx = ((R.ebx & 0xffffff00) | (((0x8) & 0xff) << 0)) | 0; // 5ad8a9: mov bl, 8
        if (R.zf) { pc = 0x5ad8cb; continue; } // 5ad8ab: je 0x5ad8cb
        pc = 0x5ad8ad; continue;
      case 0x5ad8ad:
        R.eax = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 5ad8ad: mov eax, dword ptr [eax + 0x57]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5ad8b0: cmp eax, edi
        if (R.zf) { pc = 0x5ad8cb; continue; } // 5ad8b2: je 0x5ad8cb
        pc = 0x5ad8b4; continue;
      case 0x5ad8b4:
        R.push((R.edi >>> 0)); // 5ad8b4: push edi
        R.push((R.eax >>> 0)); // 5ad8b5: push eax
        R.call(0x48dd70, { n: 2, thisEcx: false, calleeClean: false }); // 5ad8b6: call 0x48dd70
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, 0x9); // 5ad8bb: mov byte ptr [esp + 0x30], 9
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5ad8c0: add esp, 8
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ad8c3: mov bl, byte ptr [esp + 0x28]
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5ad8c7: mov byte ptr [esp + 0x1c], al
        pc = 0x5ad8cb; continue;
      case 0x5ad8cb:
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 5ad8cb: mov eax, dword ptr [esi + 0x20]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5ad8ce: cmp eax, edi
        if (R.zf) { pc = 0x5ad8ec; continue; } // 5ad8d0: je 0x5ad8ec
        pc = 0x5ad8d2; continue;
      case 0x5ad8d2:
        R.eax = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 5ad8d2: mov eax, dword ptr [eax + 0x57]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5ad8d5: cmp eax, edi
        if (R.zf) { pc = 0x5ad8ec; continue; } // 5ad8d7: je 0x5ad8ec
        pc = 0x5ad8d9; continue;
      case 0x5ad8d9:
        R.push((R.edi >>> 0)); // 5ad8d9: push edi
        R.push((R.eax >>> 0)); // 5ad8da: push eax
        R.call(0x48dd70, { n: 2, thisEcx: false, calleeClean: false }); // 5ad8db: call 0x48dd70
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5ad8e0: movsx ecx, bl
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5ad8e3: add esp, 8
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5ad8e6: inc bl
        R.m.w8(((R.esp + R.ecx + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5ad8e8: mov byte ptr [esp + ecx + 0x14], al
        pc = 0x5ad8ec; continue;
      case 0x5ad8ec:
        R.eax = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 5ad8ec: mov eax, dword ptr [esi + 0x18]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5ad8ef: cmp eax, edi
        if (R.zf) { pc = 0x5ad905; continue; } // 5ad8f1: je 0x5ad905
        pc = 0x5ad8f3; continue;
      case 0x5ad8f3:
        R.push((R.eax >>> 0)); // 5ad8f3: push eax
        R.call(0x48df40, { n: 1, thisEcx: true, calleeClean: false }); // 5ad8f4: call 0x48df40
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5ad8f9: movsx edx, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5ad8fc: add esp, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5ad8ff: inc bl
        R.m.w8(((R.esp + R.edx + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5ad901: mov byte ptr [esp + edx + 0x14], al
        pc = 0x5ad905; continue;
      case 0x5ad905:
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 5ad905: mov eax, dword ptr [esi + 0x1c]
        R.push((R.eax >>> 0)); // 5ad908: push eax
        R.call(0x5af5b0, { n: 0, thisEcx: false, calleeClean: false }); // 5ad909: call 0x5af5b0
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 5ad90e: mov edx, dword ptr [esi + 0x20]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5ad911: movsx ecx, bl
        R.push((R.edx >>> 0)); // 5ad914: push edx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5ad915: inc bl
        R.m.w8(((R.esp + R.ecx + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5ad917: mov byte ptr [esp + ecx + 0x1c], al
        R.call(0x5af5b0, { n: 2, thisEcx: false, calleeClean: false }); // 5ad91b: call 0x5af5b0
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5ad920: mov edx, dword ptr [esi]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5ad922: add esp, 8
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5ad925: movsx ecx, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5ad928: inc bl
        R.m.w8(((R.esp + R.ecx + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5ad92a: mov byte ptr [esp + ecx + 0x14], al
        R.eax = (R.m.u32(((0x9cf7bc) | 0) >>> 0)) | 0; // 5ad92e: mov eax, dword ptr [0x9cf7bc]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5ad933: cmp edx, eax
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5ad935: mov byte ptr [esp + 0x28], bl
        if (R.zf) { pc = 0x5ad94e; continue; } // 5ad939: je 0x5ad94e
        pc = 0x5ad93b; continue;
      case 0x5ad93b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ad93b: mov al, byte ptr [esp + 0x13]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 5ad93f: cmp al, 3
        if (R.zf) { pc = 0x5ad947; continue; } // 5ad941: je 0x5ad947
        pc = 0x5ad943; continue;
      case 0x5ad943:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 5ad943: cmp al, 5
        if (!R.zf) { pc = 0x5ad94e; continue; } // 5ad945: jne 0x5ad94e
        pc = 0x5ad947; continue;
      case 0x5ad947:
        R.m.w32(((R.esp + 0x454) | 0) >>> 0, (R.edi >>> 0)); // 5ad947: mov dword ptr [esp + 0x454], edi
        pc = 0x5ad94e; continue;
      case 0x5ad94e:
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 5ad94e: mov eax, dword ptr [esi + 0x1c]
        R.push((R.eax >>> 0)); // 5ad951: push eax
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 5ad952: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5ad957: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ad95a: test eax, eax
        if (R.zf) { pc = 0x5ad989; continue; } // 5ad95c: je 0x5ad989
        pc = 0x5ad95e; continue;
      case 0x5ad95e:
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 5ad95e: mov ecx, dword ptr [esi + 0x1c]
        R.push((R.ecx >>> 0)); // 5ad961: push ecx
        R.call(0x48dee0, { n: 0, thisEcx: true, calleeClean: false }); // 5ad962: call 0x48dee0
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5ad967: movsx edx, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5ad96a: inc bl
        R.m.w8(((R.esp + R.edx + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5ad96c: mov byte ptr [esp + edx + 0x18], al
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 5ad970: mov eax, dword ptr [esi + 0x20]
        R.push((R.eax >>> 0)); // 5ad973: push eax
        R.call(0x48dee0, { n: 2, thisEcx: true, calleeClean: false }); // 5ad974: call 0x48dee0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5ad979: movsx ecx, bl
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5ad97c: add esp, 8
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5ad97f: inc bl
        R.m.w8(((R.esp + R.ecx + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5ad981: mov byte ptr [esp + ecx + 0x14], al
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5ad985: mov byte ptr [esp + 0x28], bl
        pc = 0x5ad989; continue;
      case 0x5ad989:
        R.edi = (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 5ad989: movsx edi, byte ptr [esp + 0x28]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5ad98e: xor ebx, ebx
        R.ebp = (((R.edi + -0x1) | 0)) | 0; // 5ad990: lea ebp, [edi - 1]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5ad993: test ebp, ebp
        if (R.cLE) { pc = 0x5ad9c6; continue; } // 5ad995: jle 0x5ad9c6
        pc = 0x5ad997; continue;
      case 0x5ad997:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ad997: mov cl, byte ptr [esp + 0x28]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5ad99b: mov al, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5ad99d: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 5ad99f: cmp al, cl
        if (!R.cL) { pc = 0x5ad9c1; continue; } // 5ad9a1: jge 0x5ad9c1
        pc = 0x5ad9a3; continue;
      case 0x5ad9a3:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5ad9a3: movsx eax, al
        R.ecx = ((R.edi >>> 0)) | 0; // 5ad9a6: mov ecx, edi
        R.edx = (((R.esp + R.eax + 0x14) | 0)) | 0; // 5ad9a8: lea edx, [esp + eax + 0x14]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5ad9ac: sub ecx, eax
        pc = 0x5ad9ae; continue;
      case 0x5ad9ae:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.ebx + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ad9ae: mov al, byte ptr [esp + ebx + 0x14]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 5ad9b2: cmp al, 0xff
        if (R.cLE) { pc = 0x5ad9bd; continue; } // 5ad9b4: jle 0x5ad9bd
        pc = 0x5ad9b6; continue;
      case 0x5ad9b6:
        R.sub(((R.eax >>> 0) & 0xff), R.m.u8(((R.edx) | 0) >>> 0), 8); // 5ad9b6: cmp al, byte ptr [edx]
        if (!R.zf) { pc = 0x5ad9bd; continue; } // 5ad9b8: jne 0x5ad9bd
        pc = 0x5ad9ba; continue;
      case 0x5ad9ba:
        R.m.w8(((R.edx) | 0) >>> 0, 0xff); // 5ad9ba: mov byte ptr [edx], 0xff
        pc = 0x5ad9bd; continue;
      case 0x5ad9bd:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5ad9bd: inc edx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5ad9be: dec ecx
        if (!R.zf) { pc = 0x5ad9ae; continue; } // 5ad9bf: jne 0x5ad9ae
        pc = 0x5ad9c1; continue;
      case 0x5ad9c1:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 5ad9c1: inc ebx
        R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32); // 5ad9c2: cmp ebx, ebp
        if (R.cL) { pc = 0x5ad997; continue; } // 5ad9c4: jl 0x5ad997
        pc = 0x5ad9c6; continue;
      case 0x5ad9c6:
        R.push(0xe); // 5ad9c6: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5ad9c8: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5ad9cd: add esp, 4
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 5ad9d0: mov dword ptr [esp + 0x38], eax
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5ad9d4: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5ad9d6: cmp eax, ebx
        R.m.w32(((R.esp + 0x444) | 0) >>> 0, (R.ebx >>> 0)); // 5ad9d8: mov dword ptr [esp + 0x444], ebx
        if (R.zf) { pc = 0x5ad9ec; continue; } // 5ad9df: je 0x5ad9ec
        pc = 0x5ad9e1; continue;
      case 0x5ad9e1:
        R.ecx = ((R.eax >>> 0)) | 0; // 5ad9e1: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5ad9e3: call 0x68d020
        R.edi = ((R.eax >>> 0)) | 0; // 5ad9e8: mov edi, eax
        pc = 0x5ad9ee; continue; // 5ad9ea: jmp 0x5ad9ee
      case 0x5ad9ec:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5ad9ec: xor edi, edi
        pc = 0x5ad9ee; continue;
      case 0x5ad9ee:
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 5ad9ee: cmp edi, ebx
        R.m.w32(((R.esp + 0x444) | 0) >>> 0, 0xffffffff); // 5ad9f0: mov dword ptr [esp + 0x444], 0xffffffff
        if (!R.zf) { pc = 0x5ada66; continue; } // 5ad9fb: jne 0x5ada66
        pc = 0x5ad9fd; continue;
      case 0x5ad9fd:
        R.edx = (((R.esp + 0x23c) | 0)) | 0; // 5ad9fd: lea edx, [esp + 0x23c]
        R.eax = (((R.esp + 0x33c) | 0)) | 0; // 5ada04: lea eax, [esp + 0x33c]
        R.push((R.edx >>> 0)); // 5ada0b: push edx
        R.push((R.eax >>> 0)); // 5ada0c: push eax
        R.push((R.ebx >>> 0)); // 5ada0d: push ebx
        R.push((R.ebx >>> 0)); // 5ada0e: push ebx
        R.push(0x9cc208); // 5ada0f: push 0x9cc208
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5ada14: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5ada19: add esp, 0x14
        R.ecx = (((R.esp + 0x23c) | 0)) | 0; // 5ada1c: lea ecx, [esp + 0x23c]
        R.edx = (((R.esp + 0x33c) | 0)) | 0; // 5ada23: lea edx, [esp + 0x33c]
        R.push(0xc1d); // 5ada2a: push 0xc1d
        R.push((R.ecx >>> 0)); // 5ada2f: push ecx
        R.push((R.edx >>> 0)); // 5ada30: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5ada31: call 0x90d130
        R.push((R.eax >>> 0)); // 5ada36: push eax
        R.push(0x9870e8); // 5ada37: push 0x9870e8
        R.push(0xae24d0); // 5ada3c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5ada41: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5ada46: push ebx
        R.push(0xae24d0); // 5ada47: push 0xae24d0
        R.push(0x9870e0); // 5ada4c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5ada51: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5ada56: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5ada59: mov dword ptr [0xb67a34], ebx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5ada5f: xor eax, eax
        pc = 0x5adb80; continue; // 5ada61: jmp 0x5adb80
      case 0x5ada66:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ada66: mov ax, word ptr [esi + 0x28]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ada6a: mov cx, word ptr [esi + 0x2a]
        R.push((R.eax >>> 0)); // 5ada6e: push eax
        R.push((R.ecx >>> 0)); // 5ada6f: push ecx
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 5ada70: lea ecx, [esp + 0x38]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 5ada74: call 0x549ef0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ada79: mov al, byte ptr [esi + 0x3a]
        R.ebp = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5ada7c: mov ebp, dword ptr [esp + 0x28]
        R.sub(((R.eax >>> 0) & 0xff), 0x17, 8); // 5ada80: cmp al, 0x17
        R.m.w32(((R.esp + 0x444) | 0) >>> 0, 0x1); // 5ada82: mov dword ptr [esp + 0x444], 1
        if (!R.cL) { pc = 0x5adadc; continue; } // 5ada8d: jge 0x5adadc
        pc = 0x5ada8f; continue;
      case 0x5ada8f:
        R.eax = (R.m.u32(((R.esp + 0x454) | 0) >>> 0)) | 0; // 5ada8f: mov eax, dword ptr [esp + 0x454]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ada96: test eax, eax
        if (R.zf) { pc = 0x5adabb; continue; } // 5ada98: je 0x5adabb
        pc = 0x5ada9a; continue;
      case 0x5ada9a:
        R.ebx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5ada9a: mov ebx, dword ptr [esp + 0x2c]
        R.edx = (((R.esp + 0x30) | 0)) | 0; // 5ada9e: lea edx, [esp + 0x30]
        R.push(0xfffffffe); // 5adaa2: push -2
        R.push((R.edx >>> 0)); // 5adaa4: push edx
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 5adaa5: lea eax, [esp + 0x1c]
        R.push((R.ebp >>> 0)); // 5adaa9: push ebp
        R.push((R.eax >>> 0)); // 5adaaa: push eax
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 5adaab: lea ecx, [esp + 0x34]
        R.push((R.edi >>> 0)); // 5adaaf: push edi
        R.push((R.ecx >>> 0)); // 5adab0: push ecx
        R.push((R.esi >>> 0)); // 5adab1: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 5adab2: mov ecx, ebx
        R.call(0x5adba0, { n: 7, thisEcx: true, calleeClean: true }); // 5adab4: call 0x5adba0
        pc = 0x5adabf; continue; // 5adab9: jmp 0x5adabf
      case 0x5adabb:
        R.ebx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5adabb: mov ebx, dword ptr [esp + 0x2c]
        pc = 0x5adabf; continue;
      case 0x5adabf:
        R.edx = (((R.esp + 0x30) | 0)) | 0; // 5adabf: lea edx, [esp + 0x30]
        R.push(0xffffffff); // 5adac3: push -1
        R.push((R.edx >>> 0)); // 5adac5: push edx
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 5adac6: lea eax, [esp + 0x1c]
        R.push((R.ebp >>> 0)); // 5adaca: push ebp
        R.push((R.eax >>> 0)); // 5adacb: push eax
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 5adacc: lea ecx, [esp + 0x34]
        R.push((R.edi >>> 0)); // 5adad0: push edi
        R.push((R.ecx >>> 0)); // 5adad1: push ecx
        R.push((R.esi >>> 0)); // 5adad2: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 5adad3: mov ecx, ebx
        R.call(0x5adba0, { n: 7, thisEcx: true, calleeClean: true }); // 5adad5: call 0x5adba0
        pc = 0x5adae0; continue; // 5adada: jmp 0x5adae0
      case 0x5adadc:
        R.ebx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5adadc: mov ebx, dword ptr [esp + 0x2c]
        pc = 0x5adae0; continue;
      case 0x5adae0:
        R.edx = (((R.esp + 0x30) | 0)) | 0; // 5adae0: lea edx, [esp + 0x30]
        R.push(0x0); // 5adae4: push 0
        R.push((R.edx >>> 0)); // 5adae6: push edx
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 5adae7: lea eax, [esp + 0x1c]
        R.push((R.ebp >>> 0)); // 5adaeb: push ebp
        R.push((R.eax >>> 0)); // 5adaec: push eax
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 5adaed: lea ecx, [esp + 0x34]
        R.push((R.edi >>> 0)); // 5adaf1: push edi
        R.push((R.ecx >>> 0)); // 5adaf2: push ecx
        R.push((R.esi >>> 0)); // 5adaf3: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 5adaf4: mov ecx, ebx
        R.call(0x5adba0, { n: 7, thisEcx: true, calleeClean: true }); // 5adaf6: call 0x5adba0
        R.edx = (((R.esp + 0x30) | 0)) | 0; // 5adafb: lea edx, [esp + 0x30]
        R.push(0x1); // 5adaff: push 1
        R.push((R.edx >>> 0)); // 5adb01: push edx
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 5adb02: lea eax, [esp + 0x1c]
        R.push((R.ebp >>> 0)); // 5adb06: push ebp
        R.push((R.eax >>> 0)); // 5adb07: push eax
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 5adb08: lea ecx, [esp + 0x34]
        R.push((R.edi >>> 0)); // 5adb0c: push edi
        R.push((R.ecx >>> 0)); // 5adb0d: push ecx
        R.push((R.esi >>> 0)); // 5adb0e: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 5adb0f: mov ecx, ebx
        R.call(0x5adba0, { n: 7, thisEcx: true, calleeClean: true }); // 5adb11: call 0x5adba0
        R.eax = (R.m.u32(((R.esp + 0x454) | 0) >>> 0)) | 0; // 5adb16: mov eax, dword ptr [esp + 0x454]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5adb1d: test eax, eax
        if (R.zf) { pc = 0x5adb3c; continue; } // 5adb1f: je 0x5adb3c
        pc = 0x5adb21; continue;
      case 0x5adb21:
        R.edx = (((R.esp + 0x30) | 0)) | 0; // 5adb21: lea edx, [esp + 0x30]
        R.push(0xfffffffe); // 5adb25: push -2
        R.push((R.edx >>> 0)); // 5adb27: push edx
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 5adb28: lea eax, [esp + 0x1c]
        R.push((R.ebp >>> 0)); // 5adb2c: push ebp
        R.push((R.eax >>> 0)); // 5adb2d: push eax
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 5adb2e: lea ecx, [esp + 0x34]
        R.push((R.edi >>> 0)); // 5adb32: push edi
        R.push((R.ecx >>> 0)); // 5adb33: push ecx
        R.push((R.esi >>> 0)); // 5adb34: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 5adb35: mov ecx, ebx
        R.call(0x5adba0, { n: 7, thisEcx: true, calleeClean: true }); // 5adb37: call 0x5adba0
        pc = 0x5adb3c; continue;
      case 0x5adb3c:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5adb3c: mov eax, dword ptr [esp + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5adb40: test eax, eax
        if (!R.zf) { pc = 0x5adb75; continue; } // 5adb42: jne 0x5adb75
        pc = 0x5adb44; continue;
      case 0x5adb44:
        R.ecx = ((R.edi >>> 0)) | 0; // 5adb44: mov ecx, edi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5adb46: call 0x68d040
        R.push((R.edi >>> 0)); // 5adb4b: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5adb4c: call 0x944c94
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 5adb51: mov ecx, dword ptr [0xb74318]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5adb57: add esp, 4
        R.push((R.esi >>> 0)); // 5adb5a: push esi
        R.call(0x776fc0, { n: 1, thisEcx: true, calleeClean: true }); // 5adb5b: call 0x776fc0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5adb60: test eax, eax
        if (!R.zf) { pc = 0x5adb71; continue; } // 5adb62: jne 0x5adb71
        pc = 0x5adb64; continue;
      case 0x5adb64:
        R.edx = (R.m.u32(((R.esp + 0x450) | 0) >>> 0)) | 0; // 5adb64: mov edx, dword ptr [esp + 0x450]
        R.m.w32(((R.edx) | 0) >>> 0, 0x15); // 5adb6b: mov dword ptr [edx], 0x15
        pc = 0x5adb71; continue;
      case 0x5adb71:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5adb71: xor eax, eax
        pc = 0x5adb80; continue; // 5adb73: jmp 0x5adb80
      case 0x5adb75:
        R.ecx = (R.m.u32(((R.esp + 0x450) | 0) >>> 0)) | 0; // 5adb75: mov ecx, dword ptr [esp + 0x450]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 5adb7c: mov dword ptr [ecx], eax
        R.eax = ((R.edi >>> 0)) | 0; // 5adb7e: mov eax, edi
        pc = 0x5adb80; continue;
      case 0x5adb80:
        R.ecx = (R.m.u32(((R.esp + 0x43c) | 0) >>> 0)) | 0; // 5adb80: mov ecx, dword ptr [esp + 0x43c]
        R.edi = (R.pop()) | 0; // 5adb87: pop edi
        R.esi = (R.pop()) | 0; // 5adb88: pop esi
        R.ebp = (R.pop()) | 0; // 5adb89: pop ebp
        R.ebx = (R.pop()) | 0; // 5adb8a: pop ebx
        /* fs */ // 5adb8b: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x438, 32)) | 0; // 5adb92: add esp, 0x438
        return R.ret(3); // 5adb98: ret 0xc
      default: throw new Error(`f_5ad780: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
