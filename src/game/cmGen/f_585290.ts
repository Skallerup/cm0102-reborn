// 0x585290 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 48e3e0=7tc, 5999a0=1tc, 5a0590=1tc, 5a8f60=0, 5cc7d0=0, 5e8290=9, 684230=0t, 68b100=22tc, 9058b0=2tc, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 9452ca=1t, 945333=4, 945501=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_585290(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x585290;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x585290:
        R.push(0xffffffff); // 585290: push -1
        R.push(0x958ade); // 585292: push 0x958ade
        R.eax = (0) | 0; // 585297: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 58529d: push eax
        /* fs */ // 58529e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x434, 32)) | 0; // 5852a5: sub esp, 0x434
        R.push((R.ebx >>> 0)); // 5852ab: push ebx
        R.push((R.ebp >>> 0)); // 5852ac: push ebp
        R.push((R.esi >>> 0)); // 5852ad: push esi
        R.push((R.edi >>> 0)); // 5852ae: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 5852af: mov edi, ecx
        R.push(0x9); // 5852b1: push 9
        R.push(0x20); // 5852b3: push 0x20
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edi >>> 0)); // 5852b5: mov dword ptr [esp + 0x3c], edi
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, 0x4); // 5852b9: mov byte ptr [esp + 0x2c], 4
        R.m.w8(((R.esp + 0x2d) | 0) >>> 0, 0x1); // 5852be: mov byte ptr [esp + 0x2d], 1
        R.m.w8(((R.esp + 0x2e) | 0) >>> 0, 0x2); // 5852c3: mov byte ptr [esp + 0x2e], 2
        R.m.w8(((R.esp + 0x2f) | 0) >>> 0, 0x0); // 5852c8: mov byte ptr [esp + 0x2f], 0
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, 0x2); // 5852cd: mov byte ptr [esp + 0x30], 2
        R.m.w8(((R.esp + 0x31) | 0) >>> 0, 0x0); // 5852d2: mov byte ptr [esp + 0x31], 0
        R.m.w8(((R.esp + 0x32) | 0) >>> 0, 0x0); // 5852d7: mov byte ptr [esp + 0x32], 0
        R.m.w8(((R.esp + 0x33) | 0) >>> 0, 0x0); // 5852dc: mov byte ptr [esp + 0x33], 0
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 5852e1: xor ebp, ebp
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5852e3: xor esi, esi
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 5852e5: call 0x945501
        R.ebx = ((R.eax >>> 0)) | 0; // 5852ea: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5852ec: add esp, 8
        R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32); // 5852ef: cmp ebx, ebp
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.ebx >>> 0)); // 5852f1: mov dword ptr [esp + 0x38], ebx
        if (!R.zf) { pc = 0x585358; continue; } // 5852f5: jne 0x585358
        pc = 0x5852f7; continue;
      case 0x5852f7:
        R.eax = (((R.esp + 0x144) | 0)) | 0; // 5852f7: lea eax, [esp + 0x144]
        R.ecx = (((R.esp + 0x44) | 0)) | 0; // 5852fe: lea ecx, [esp + 0x44]
        R.push((R.eax >>> 0)); // 585302: push eax
        R.push((R.ecx >>> 0)); // 585303: push ecx
        R.push((R.ebp >>> 0)); // 585304: push ebp
        R.push((R.ebp >>> 0)); // 585305: push ebp
        R.push(0x9c4900); // 585306: push 0x9c4900
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58530b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 585310: add esp, 0x14
        R.edx = (((R.esp + 0x144) | 0)) | 0; // 585313: lea edx, [esp + 0x144]
        R.eax = (((R.esp + 0x44) | 0)) | 0; // 58531a: lea eax, [esp + 0x44]
        R.push(0x4cc); // 58531e: push 0x4cc
        R.push((R.edx >>> 0)); // 585323: push edx
        R.push((R.eax >>> 0)); // 585324: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 585325: call 0x90d130
        R.push((R.eax >>> 0)); // 58532a: push eax
        R.push(0x9870e8); // 58532b: push 0x9870e8
        R.push(0xae24d0); // 585330: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 585335: call 0x944c9f
        R.push((R.ebp >>> 0)); // 58533a: push ebp
        R.push(0xae24d0); // 58533b: push 0xae24d0
        R.push(0x9870e0); // 585340: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 585345: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 58534a: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 58534d: mov dword ptr [0xb67a34], ebp
        pc = 0x585a89; continue; // 585353: jmp 0x585a89
      case 0x585358:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 585358: xor eax, eax
        pc = 0x58535a; continue;
      case 0x58535a:
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 58535a: movsx ecx, si
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 58535d: add eax, 6
        R.edx = (((R.ebx + R.ecx * 8) | 0)) | 0; // 585360: lea edx, [ebx + ecx*8]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 585363: add ecx, edx
        R.edx = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 585365: mov edx, dword ptr [edi + 0x14]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 585368: inc esi
        R.sub((R.eax >>> 0), 0x60, 32); // 585369: cmp eax, 0x60
        R.edx = (R.m.u32(((R.edx + R.eax + -0x6) | 0) >>> 0)) | 0; // 58536c: mov edx, dword ptr [edx + eax - 6]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edx >>> 0)); // 585370: mov dword ptr [ecx], edx
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.ebp >>> 0)); // 585372: mov dword ptr [ecx + 4], ebp
        if (R.cL) { pc = 0x58535a; continue; } // 585375: jl 0x58535a
        pc = 0x585377; continue;
      case 0x585377:
        R.sub(R.m.u16(((R.edi + 0x3e) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 585377: cmp word ptr [edi + 0x3e], bp
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 58537b: mov dword ptr [esp + 0x14], ebp
        if (R.cLE) { pc = 0x5853ba; continue; } // 58537f: jle 0x5853ba
        pc = 0x585381; continue;
      case 0x585381:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 585381: xor edx, edx
        pc = 0x585383; continue;
      case 0x585383:
        R.eax = (R.m.u32(((R.edi + 0xa7) | 0) >>> 0)) | 0; // 585383: mov eax, dword ptr [edi + 0xa7]
        R.ecx = (((R.eax + R.edx) | 0)) | 0; // 585389: lea ecx, [eax + edx]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.edx + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 58538c: mov al, byte ptr [eax + edx + 5]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 585390: cmp al, 1
        if (!R.zf) { pc = 0x5853a6; continue; } // 585392: jne 0x5853a6
        pc = 0x585394; continue;
      case 0x585394:
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 585394: movsx eax, si
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 585397: mov ecx, dword ptr [ecx]
        R.ebp = (((R.ebx + R.eax * 8) | 0)) | 0; // 585399: lea ebp, [ebx + eax*8]
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 58539c: add eax, ebp
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 58539e: xor ebp, ebp
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5853a0: inc esi
        R.m.w32(((R.eax) | 0) >>> 0, (R.ecx >>> 0)); // 5853a1: mov dword ptr [eax], ecx
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.ebp >>> 0)); // 5853a3: mov dword ptr [eax + 4], ebp
        pc = 0x5853a6; continue;
      case 0x5853a6:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5853a6: mov eax, dword ptr [esp + 0x14]
        R.edx = (R.add((R.edx >>> 0), 0x6, 32)) | 0; // 5853aa: add edx, 6
        R.ecx = (((R.m.u16(((R.edi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 5853ad: movsx ecx, word ptr [edi + 0x3e]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5853b1: inc eax
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5853b2: cmp eax, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5853b4: mov dword ptr [esp + 0x14], eax
        if (R.cL) { pc = 0x585383; continue; } // 5853b8: jl 0x585383
        pc = 0x5853ba; continue;
      case 0x5853ba:
        R.sub(((R.esi >>> 0) & 0xffff), 0x20, 16); // 5853ba: cmp si, 0x20
        if (!R.cL) { pc = 0x585435; continue; } // 5853be: jge 0x585435
        pc = 0x5853c0; continue;
      case 0x5853c0:
        R.edx = (((R.esp + 0x44) | 0)) | 0; // 5853c0: lea edx, [esp + 0x44]
        R.eax = (((R.esp + 0x144) | 0)) | 0; // 5853c4: lea eax, [esp + 0x144]
        R.push((R.edx >>> 0)); // 5853cb: push edx
        R.push((R.eax >>> 0)); // 5853cc: push eax
        R.push((R.ebp >>> 0)); // 5853cd: push ebp
        R.push((R.ebp >>> 0)); // 5853ce: push ebp
        R.push(0x9c4900); // 5853cf: push 0x9c4900
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5853d4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5853d9: add esp, 0x14
        R.ecx = (((R.esp + 0x44) | 0)) | 0; // 5853dc: lea ecx, [esp + 0x44]
        R.edx = (((R.esp + 0x144) | 0)) | 0; // 5853e0: lea edx, [esp + 0x144]
        R.push(0x4ee); // 5853e7: push 0x4ee
        R.push((R.ecx >>> 0)); // 5853ec: push ecx
        R.push((R.edx >>> 0)); // 5853ed: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5853ee: call 0x90d130
        R.push((R.eax >>> 0)); // 5853f3: push eax
        R.push(0x9870e8); // 5853f4: push 0x9870e8
        R.push(0xae24d0); // 5853f9: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5853fe: call 0x944c9f
        R.push((R.ebp >>> 0)); // 585403: push ebp
        R.push(0xae24d0); // 585404: push 0xae24d0
        R.push(0x9870e0); // 585409: push 0x9870e0
        R.call(0x5e8290, { n: 0, thisEcx: false, calleeClean: false }); // 58540e: call 0x5e8290
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 585413: mov dword ptr [0xb67a34], ebp
        R.push((R.ebx >>> 0)); // 585419: push ebx
        R.m.w32(((R.edi + 0x30) | 0) >>> 0, 0xffffffff); // 58541a: mov dword ptr [edi + 0x30], 0xffffffff
        R.call(0x9452ca, { n: 10, thisEcx: true, calleeClean: false }); // 585421: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x28, 32)) | 0; // 585426: add esp, 0x28
        R.m.w8(((R.edi + 0xb1) | 0) >>> 0, 0x0); // 585429: mov byte ptr [edi + 0xb1], 0
        pc = 0x585a89; continue; // 585430: jmp 0x585a89
      case 0x585435:
        R.push(0x586f60); // 585435: push 0x586f60
        R.push(0x9); // 58543a: push 9
        R.push(0x20); // 58543c: push 0x20
        R.push((R.ebx >>> 0)); // 58543e: push ebx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 58543f: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 585444: add esp, 0x10
        R.esi = (0x1) | 0; // 585447: mov esi, 1
        R.edx = (((R.ebx + 0x4) | 0)) | 0; // 58544c: lea edx, [ebx + 4]
        pc = 0x58544f; continue;
      case 0x58544f:
        R.sub(R.m.u32(((R.edx) | 0) >>> 0), 0x0, 32); // 58544f: cmp dword ptr [edx], 0
        if (!R.zf) { pc = 0x58548c; continue; } // 585452: jne 0x58548c
        pc = 0x585454; continue;
      case 0x585454:
        R.sub((R.esi >>> 0), 0x20, 32); // 585454: cmp esi, 0x20
        R.eax = ((R.esi >>> 0)) | 0; // 585457: mov eax, esi
        if (!R.cL) { pc = 0x58548c; continue; } // 585459: jge 0x58548c
        pc = 0x58545b; continue;
      case 0x58545b:
        R.ecx = (((R.edx + 0x5) | 0)) | 0; // 58545b: lea ecx, [edx + 5]
        pc = 0x58545e; continue;
      case 0x58545e:
        R.edi = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 58545e: mov edi, dword ptr [ecx + 4]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 585461: test edi, edi
        if (!R.zf) { pc = 0x585472; continue; } // 585463: jne 0x585472
        pc = 0x585465; continue;
      case 0x585465:
        R.edi = (R.m.u32(((R.edx + -0x4) | 0) >>> 0)) | 0; // 585465: mov edi, dword ptr [edx - 4]
        R.ebp = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 585468: mov ebp, dword ptr [ecx]
        R.edi = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 58546a: mov edi, dword ptr [edi + 0x53]
        R.sub((R.edi >>> 0), R.m.u32(((R.ebp + 0x53) | 0) >>> 0), 32); // 58546d: cmp edi, dword ptr [ebp + 0x53]
        if (R.zf) { pc = 0x58547d; continue; } // 585470: je 0x58547d
        pc = 0x585472; continue;
      case 0x585472:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 585472: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x9, 32)) | 0; // 585473: add ecx, 9
        R.sub((R.eax >>> 0), 0x20, 32); // 585476: cmp eax, 0x20
        if (R.cL) { pc = 0x58545e; continue; } // 585479: jl 0x58545e
        pc = 0x58547b; continue;
      case 0x58547b:
        pc = 0x58548c; continue; // 58547b: jmp 0x58548c
      case 0x58547d:
        R.ecx = (((R.ebx + R.eax * 8) | 0)) | 0; // 58547d: lea ecx, [ebx + eax*8]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 585480: add eax, ecx
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 585482: mov ecx, dword ptr [eax]
        R.m.w32(((R.edx) | 0) >>> 0, (R.ecx >>> 0)); // 585484: mov dword ptr [edx], ecx
        R.ecx = (R.m.u32(((R.edx + -0x4) | 0) >>> 0)) | 0; // 585486: mov ecx, dword ptr [edx - 4]
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 585489: mov dword ptr [eax + 4], ecx
        pc = 0x58548c; continue;
      case 0x58548c:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 58548c: inc esi
        R.edx = (R.add((R.edx >>> 0), 0x9, 32)) | 0; // 58548d: add edx, 9
        R.eax = (((R.esi + -0x1) | 0)) | 0; // 585490: lea eax, [esi - 1]
        R.sub((R.eax >>> 0), 0x20, 32); // 585493: cmp eax, 0x20
        if (R.cL) { pc = 0x58544f; continue; } // 585496: jl 0x58544f
        pc = 0x585498; continue;
      case 0x585498:
        R.push(0x4); // 585498: push 4
        R.push(0x20); // 58549a: push 0x20
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 58549c: call 0x945501
        R.ebp = ((R.eax >>> 0)) | 0; // 5854a1: mov ebp, eax
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5854a3: xor esi, esi
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5854a5: add esp, 8
        R.sub((R.ebp >>> 0), (R.esi >>> 0), 32); // 5854a8: cmp ebp, esi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 5854aa: mov dword ptr [esp + 0x1c], ebp
        if (!R.zf) { pc = 0x58551d; continue; } // 5854ae: jne 0x58551d
        pc = 0x5854b0; continue;
      case 0x5854b0:
        R.ecx = (((R.esp + 0x44) | 0)) | 0; // 5854b0: lea ecx, [esp + 0x44]
        R.edx = (((R.esp + 0x144) | 0)) | 0; // 5854b4: lea edx, [esp + 0x144]
        R.push((R.ecx >>> 0)); // 5854bb: push ecx
        R.push((R.edx >>> 0)); // 5854bc: push edx
        R.push((R.esi >>> 0)); // 5854bd: push esi
        R.push((R.esi >>> 0)); // 5854be: push esi
        R.push(0x9c4900); // 5854bf: push 0x9c4900
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5854c4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5854c9: add esp, 0x14
        R.eax = (((R.esp + 0x44) | 0)) | 0; // 5854cc: lea eax, [esp + 0x44]
        R.ecx = (((R.esp + 0x144) | 0)) | 0; // 5854d0: lea ecx, [esp + 0x144]
        R.push(0x515); // 5854d7: push 0x515
        R.push((R.eax >>> 0)); // 5854dc: push eax
        R.push((R.ecx >>> 0)); // 5854dd: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5854de: call 0x90d130
        R.push((R.eax >>> 0)); // 5854e3: push eax
        R.push(0x9870e8); // 5854e4: push 0x9870e8
        R.push(0xae24d0); // 5854e9: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5854ee: call 0x944c9f
        R.push((R.esi >>> 0)); // 5854f3: push esi
        R.push(0xae24d0); // 5854f4: push 0xae24d0
        R.push(0x9870e0); // 5854f9: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5854fe: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 585503: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 585506: mov dword ptr [0xb67a34], esi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 58550c: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 585511: call 0x5a8f60
        R.push(0xffffffff); // 585516: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 585518: call 0x945934
        pc = 0x58551d; continue;
      case 0x58551d:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 58551d: mov dword ptr [esp + 0x14], esi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 585521: mov dword ptr [esp + 0x18], esi
        R.eax = (((R.ebx + 0x8) | 0)) | 0; // 585525: lea eax, [ebx + 8]
        pc = 0x585528; continue;
      case 0x585528:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 585528: mov bl, 4
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x4); // 58552a: mov byte ptr [esp + 0x13], 4
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 58552f: mov byte ptr [esp + 0x12], bl
        R.ecx = ((R.eax >>> 0)) | 0; // 585533: mov ecx, eax
        R.edx = (0x8) | 0; // 585535: mov edx, 8
        pc = 0x58553a; continue;
      case 0x58553a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 58553a: mov al, byte ptr [ecx]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 58553c: cmp al, 2
        if (!R.zf) { pc = 0x585544; continue; } // 58553e: jne 0x585544
        pc = 0x585540; continue;
      case 0x585540:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 585540: dec bl
        pc = 0x58554c; continue; // 585542: jmp 0x58554c
      case 0x585544:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 585544: cmp al, 1
        if (!R.zf) { pc = 0x58554c; continue; } // 585546: jne 0x58554c
        pc = 0x585548; continue;
      case 0x585548:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x13) | 0) >>> 0), -1, 8)); // 585548: dec byte ptr [esp + 0x13]
        pc = 0x58554c; continue;
      case 0x58554c:
        R.ecx = (R.add((R.ecx >>> 0), 0x9, 32)) | 0; // 58554c: add ecx, 9
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 58554f: dec edx
        if (!R.zf) { pc = 0x58553a; continue; } // 585550: jne 0x58553a
        pc = 0x585552; continue;
      case 0x585552:
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 585552: mov dword ptr [esp + 0x2c], ecx
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 585556: mov byte ptr [esp + 0x12], bl
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x8); // 58555a: mov dword ptr [esp + 0x20], 8
        pc = 0x585562; continue;
      case 0x585562:
        R.push(0x8); // 585562: push 8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 585564: call 0x90cfc0
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 585569: mov ebx, dword ptr [esp + 0x1c]
        R.edi = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 58556d: mov edi, dword ptr [esp + 0x3c]
        R.esi = ((R.eax >>> 0)) | 0; // 585571: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 585573: add esp, 4
        R.esi = (R.add((R.esi >>> 0), (R.ebx >>> 0), 32)) | 0; // 585576: add esi, ebx
        R.edx = (((R.edi + R.esi * 8) | 0)) | 0; // 585578: lea edx, [edi + esi*8]
        R.sub(R.m.u32(((R.esi + R.edx) | 0) >>> 0), 0x0, 32); // 58557b: cmp dword ptr [esi + edx], 0
        if (!R.zf) { pc = 0x585598; continue; } // 58557f: jne 0x585598
        pc = 0x585581; continue;
      case 0x585581:
        R.push(0x8); // 585581: push 8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 585583: call 0x90cfc0
        R.esi = ((R.eax >>> 0)) | 0; // 585588: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 58558a: add esp, 4
        R.esi = (R.add((R.esi >>> 0), (R.ebx >>> 0), 32)) | 0; // 58558d: add esi, ebx
        R.eax = (((R.edi + R.esi * 8) | 0)) | 0; // 58558f: lea eax, [edi + esi*8]
        R.sub(R.m.u32(((R.esi + R.eax) | 0) >>> 0), 0x0, 32); // 585592: cmp dword ptr [esi + eax], 0
        if (R.zf) { pc = 0x585581; continue; } // 585596: je 0x585581
        pc = 0x585598; continue;
      case 0x585598:
        R.ecx = (((R.edi + R.esi * 8) | 0)) | 0; // 585598: lea ecx, [edi + esi*8]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + R.ecx + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 58559b: mov al, byte ptr [esi + ecx + 8]
        R.edi = (((R.esi + R.ecx) | 0)) | 0; // 58559f: lea edi, [esi + ecx]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5855a2: test al, al
        if (!R.zf) { pc = 0x58565a; continue; } // 5855a4: jne 0x58565a
        pc = 0x5855aa; continue;
      case 0x5855aa:
        R.ebx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 5855aa: movsx ebx, byte ptr [esp + 0x12]
        R.edx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 5855af: movsx edx, byte ptr [esp + 0x13]
        R.edx = (R.add((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 5855b4: add edx, ebx
        R.push((R.edx >>> 0)); // 5855b6: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5855b7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5855bc: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5855bf: cmp eax, ebx
        if (!R.cL) { pc = 0x5855d3; continue; } // 5855c1: jge 0x5855d3
        pc = 0x5855c3; continue;
      case 0x5855c3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5855c3: mov al, byte ptr [esp + 0x12]
        R.m.w8(((R.edi + 0x8) | 0) >>> 0, 0x2); // 5855c7: mov byte ptr [edi + 8], 2
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 5855cb: dec al
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5855cd: mov byte ptr [esp + 0x12], al
        pc = 0x5855e1; continue; // 5855d1: jmp 0x5855e1
      case 0x5855d3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5855d3: mov al, byte ptr [esp + 0x13]
        R.m.w8(((R.edi + 0x8) | 0) >>> 0, 0x1); // 5855d7: mov byte ptr [edi + 8], 1
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 5855db: dec al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5855dd: mov byte ptr [esp + 0x13], al
        pc = 0x5855e1; continue;
      case 0x5855e1:
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 5855e1: mov edx, dword ptr [edi + 4]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5855e4: test edx, edx
        if (R.zf) { pc = 0x58565a; continue; } // 5855e6: je 0x58565a
        pc = 0x5855e8; continue;
      case 0x5855e8:
        R.ebx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5855e8: mov ebx, dword ptr [esp + 0x38]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5855ec: xor ecx, ecx
        R.eax = ((R.ebx >>> 0)) | 0; // 5855ee: mov eax, ebx
        pc = 0x5855f0; continue;
      case 0x5855f0:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.edx >>> 0), 32); // 5855f0: cmp dword ptr [eax], edx
        if (R.zf) { pc = 0x5855ff; continue; } // 5855f2: je 0x5855ff
        pc = 0x5855f4; continue;
      case 0x5855f4:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5855f4: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x9, 32)) | 0; // 5855f5: add eax, 9
        R.sub((R.ecx >>> 0), 0x20, 32); // 5855f8: cmp ecx, 0x20
        if (R.cL) { pc = 0x5855f0; continue; } // 5855fb: jl 0x5855f0
        pc = 0x5855fd; continue;
      case 0x5855fd:
        pc = 0x58565a; continue; // 5855fd: jmp 0x58565a
      case 0x5855ff:
        R.eax = ((R.ecx >>> 0)) | 0; // 5855ff: mov eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 585601: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x7, 32)) | 0; // 585602: and edx, 7
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 585605: add edx, eax
        R.eax = ((R.esi >>> 0)) | 0; // 585607: mov eax, esi
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 585609: sar edx, 3
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 58560c: mov dword ptr [esp + 0x30], edx
        R.edx = R.eax < 0 ? -1 : 0; // 585610: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x7, 32)) | 0; // 585611: and edx, 7
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 585614: add eax, edx
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 585616: mov edx, dword ptr [esp + 0x30]
        R.eax = (R.sar((R.eax >>> 0), 0x3, 32)) | 0; // 58561a: sar eax, 3
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 58561d: cmp edx, eax
        if (!R.zf) { pc = 0x58564a; continue; } // 58561f: jne 0x58564a
        pc = 0x585621; continue;
      case 0x585621:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 585621: mov al, byte ptr [edi + 8]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 585624: cmp al, 2
        if (!R.zf) { pc = 0x585630; continue; } // 585626: jne 0x585630
        pc = 0x585628; continue;
      case 0x585628:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 585628: mov dl, byte ptr [esp + 0x13]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 58562c: test dl, dl
        if (R.zf) { pc = 0x58565a; continue; } // 58562e: je 0x58565a
        pc = 0x585630; continue;
      case 0x585630:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 585630: cmp al, 1
        if (!R.zf) { pc = 0x58563c; continue; } // 585632: jne 0x58563c
        pc = 0x585634; continue;
      case 0x585634:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 585634: mov dl, byte ptr [esp + 0x12]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 585638: test dl, dl
        if (R.zf) { pc = 0x58565a; continue; } // 58563a: je 0x58565a
        pc = 0x58563c; continue;
      case 0x58563c:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 58563c: cmp al, 2
        if (!R.zf) { pc = 0x585646; continue; } // 58563e: jne 0x585646
        pc = 0x585640; continue;
      case 0x585640:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x13) | 0) >>> 0), -1, 8)); // 585640: dec byte ptr [esp + 0x13]
        pc = 0x58564a; continue; // 585644: jmp 0x58564a
      case 0x585646:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x12) | 0) >>> 0), -1, 8)); // 585646: dec byte ptr [esp + 0x12]
        pc = 0x58564a; continue;
      case 0x58564a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 58564a: mov al, byte ptr [edi + 8]
        R.edx = (((R.ebx + R.ecx * 8) | 0)) | 0; // 58564d: lea edx, [ebx + ecx*8]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 585650: cmp al, 2
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 585652: setne al
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 585655: inc eax
        R.m.w8(((R.ecx + R.edx + 0x8) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 585656: mov byte ptr [ecx + edx + 8], al
        pc = 0x58565a; continue;
      case 0x58565a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 58565a: mov al, byte ptr [edi + 8]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 58565d: dec al
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 58565f: neg al
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 585661: sbb al, al
        R.eax = (R.logic((R.eax >>> 0) & 0x4, 32)) | 0; // 585663: and eax, 4
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 585666: movsx eax, al
        R.edx = (((R.eax + 0x4) | 0)) | 0; // 585669: lea edx, [eax + 4]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 58566c: cmp eax, edx
        if (!R.cL) { pc = 0x585699; continue; } // 58566e: jge 0x585699
        pc = 0x585670; continue;
      case 0x585670:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 585670: mov esi, dword ptr [esp + 0x14]
        R.ecx = (((R.esi + R.eax * 4) | 0)) | 0; // 585674: lea ecx, [esi + eax*4]
        R.ecx = (((R.ebp + R.ecx * 4) | 0)) | 0; // 585677: lea ecx, [ebp + ecx*4]
        pc = 0x58567b; continue;
      case 0x58567b:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), 0x0, 32); // 58567b: cmp dword ptr [ecx], 0
        if (R.zf) { pc = 0x58568a; continue; } // 58567e: je 0x58568a
        pc = 0x585680; continue;
      case 0x585680:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 585680: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x10, 32)) | 0; // 585681: add ecx, 0x10
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 585684: cmp eax, edx
        if (R.cL) { pc = 0x58567b; continue; } // 585686: jl 0x58567b
        pc = 0x585688; continue;
      case 0x585688:
        pc = 0x585699; continue; // 585688: jmp 0x585699
      case 0x58568a:
        R.edx = (((R.esi + R.eax * 4) | 0)) | 0; // 58568a: lea edx, [esi + eax*4]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 58568d: mov eax, dword ptr [edi]
        R.m.w32(((R.ebp + R.edx * 4) | 0) >>> 0, (R.eax >>> 0)); // 58568f: mov dword ptr [ebp + edx*4], eax
        R.m.w32(((R.edi) | 0) >>> 0, 0x0); // 585693: mov dword ptr [edi], 0
        pc = 0x585699; continue;
      case 0x585699:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 585699: mov eax, dword ptr [esp + 0x20]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 58569d: dec eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 58569e: mov dword ptr [esp + 0x20], eax
        if (!R.zf) { pc = 0x585562; continue; } // 5856a2: jne 0x585562
        pc = 0x5856a8; continue;
      case 0x5856a8:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5856a8: mov ecx, dword ptr [esp + 0x18]
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5856ac: mov edi, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5856b0: mov eax, dword ptr [esp + 0x2c]
        R.ecx = (R.add((R.ecx >>> 0), 0x8, 32)) | 0; // 5856b4: add ecx, 8
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 5856b7: inc edi
        R.sub((R.ecx >>> 0), 0x20, 32); // 5856b8: cmp ecx, 0x20
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 5856bb: mov dword ptr [esp + 0x14], edi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 5856bf: mov dword ptr [esp + 0x18], ecx
        if (R.cL) { pc = 0x585528; continue; } // 5856c3: jl 0x585528
        pc = 0x5856c9; continue;
      case 0x5856c9:
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5856c9: mov ecx, dword ptr [esp + 0x38]
        R.push((R.ecx >>> 0)); // 5856cd: push ecx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5856ce: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5856d3: add esp, 4
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5856d6: xor ecx, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 5856d8: mov dword ptr [esp + 0x14], ecx
        pc = 0x5856dc; continue;
      case 0x5856dc:
        R.eax = ((R.eax & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5856dc: mov al, cl
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5856de: xor edi, edi
        R.eax = ((R.eax & 0xffffff00) | (((R.shl(((R.eax >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 5856e0: shl al, 2
        R.edx = (((R.ecx * 4 + 0x4) | 0)) | 0; // 5856e3: lea edx, [ecx*4 + 4]
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5856ea: mov byte ptr [esp + 0x12], al
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 5856ee: mov dword ptr [esp + 0x20], edx
        pc = 0x5856f2; continue;
      case 0x5856f2:
        R.esi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5856f2: movsx esi, al
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 5856f5: cmp esi, edx
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5856f7: mov byte ptr [esp + 0x18], al
        if (!R.cL) { pc = 0x5857ae; continue; } // 5856fb: jge 0x5857ae
        pc = 0x585701; continue;
      case 0x585701:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 585701: xor eax, eax
        pc = 0x585703; continue;
      case 0x585703:
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 585703: cmp edi, eax
        if (R.zf) { pc = 0x58571d; continue; } // 585705: je 0x58571d
        pc = 0x585707; continue;
      case 0x585707:
        R.ebx = (((R.edi + R.esi * 4) | 0)) | 0; // 585707: lea ebx, [edi + esi*4]
        R.ecx = (((R.eax + R.esi * 4) | 0)) | 0; // 58570a: lea ecx, [eax + esi*4]
        R.ebx = (R.m.u32(((R.ebp + R.ebx * 4) | 0) >>> 0)) | 0; // 58570d: mov ebx, dword ptr [ebp + ebx*4]
        R.ecx = (R.m.u32(((R.ebp + R.ecx * 4) | 0) >>> 0)) | 0; // 585711: mov ecx, dword ptr [ebp + ecx*4]
        R.ebx = (R.m.u32(((R.ebx + 0x53) | 0) >>> 0)) | 0; // 585715: mov ebx, dword ptr [ebx + 0x53]
        R.sub((R.ebx >>> 0), R.m.u32(((R.ecx + 0x53) | 0) >>> 0), 32); // 585718: cmp ebx, dword ptr [ecx + 0x53]
        if (R.zf) { pc = 0x585725; continue; } // 58571b: je 0x585725
        pc = 0x58571d; continue;
      case 0x58571d:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 58571d: inc eax
        R.sub((R.eax >>> 0), 0x4, 32); // 58571e: cmp eax, 4
        if (R.cL) { pc = 0x585703; continue; } // 585721: jl 0x585703
        pc = 0x585723; continue;
      case 0x585723:
        pc = 0x585791; continue; // 585723: jmp 0x585791
      case 0x585725:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 585725: mov bl, byte ptr [esp + 0x12]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 585729: movsx eax, bl
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 58572c: cmp eax, edx
        if (!R.cL) { pc = 0x585791; continue; } // 58572e: jge 0x585791
        pc = 0x585730; continue;
      case 0x585730:
        R.sub(R.m.u8(((R.esp + 0x18) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 585730: cmp byte ptr [esp + 0x18], bl
        if (R.zf) { pc = 0x585761; continue; } // 585734: je 0x585761
        pc = 0x585736; continue;
      case 0x585736:
        R.edx = (((R.edi + R.esi * 4) | 0)) | 0; // 585736: lea edx, [edi + esi*4]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 585739: xor ecx, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 58573b: shl eax, 4
        R.edx = (R.m.u32(((R.ebp + R.edx * 4) | 0) >>> 0)) | 0; // 58573e: mov edx, dword ptr [ebp + edx*4]
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 585742: add eax, ebp
        R.edx = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 585744: mov edx, dword ptr [edx + 0x53]
        pc = 0x585747; continue;
      case 0x585747:
        R.ebp = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 585747: mov ebp, dword ptr [eax]
        R.sub((R.edx >>> 0), R.m.u32(((R.ebp + 0x53) | 0) >>> 0), 32); // 585749: cmp edx, dword ptr [ebp + 0x53]
        if (R.zf) { pc = 0x585759; continue; } // 58574c: je 0x585759
        pc = 0x58574e; continue;
      case 0x58574e:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 58574e: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 58574f: add eax, 4
        R.sub((R.ecx >>> 0), 0x4, 32); // 585752: cmp ecx, 4
        if (!R.cL) { pc = 0x58576c; continue; } // 585755: jge 0x58576c
        pc = 0x585757; continue;
      case 0x585757:
        pc = 0x585747; continue; // 585757: jmp 0x585747
      case 0x585759:
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 585759: mov ebp, dword ptr [esp + 0x1c]
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 58575d: mov edx, dword ptr [esp + 0x20]
        pc = 0x585761; continue;
      case 0x585761:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 585761: inc bl
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 585763: movsx eax, bl
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 585766: cmp eax, edx
        if (!R.cL) { pc = 0x585791; continue; } // 585768: jge 0x585791
        pc = 0x58576a; continue;
      case 0x58576a:
        pc = 0x585730; continue; // 58576a: jmp 0x585730
      case 0x58576c:
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 58576c: mov ebp, dword ptr [esp + 0x1c]
        R.eax = (((R.edi + R.esi * 4) | 0)) | 0; // 585770: lea eax, [edi + esi*4]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 585773: movsx ecx, bl
        R.edx = (R.m.u32(((R.ebp + R.eax * 4) | 0) >>> 0)) | 0; // 585776: mov edx, dword ptr [ebp + eax*4]
        R.eax = (((R.ebp + R.eax * 4) | 0)) | 0; // 58577a: lea eax, [ebp + eax*4]
        R.ecx = (((R.edi + R.ecx * 4) | 0)) | 0; // 58577e: lea ecx, [edi + ecx*4]
        R.esi = (R.m.u32(((R.ebp + R.ecx * 4) | 0) >>> 0)) | 0; // 585781: mov esi, dword ptr [ebp + ecx*4]
        R.ecx = (((R.ebp + R.ecx * 4) | 0)) | 0; // 585785: lea ecx, [ebp + ecx*4]
        R.m.w32(((R.eax) | 0) >>> 0, (R.esi >>> 0)); // 585789: mov dword ptr [eax], esi
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edx >>> 0)); // 58578b: mov dword ptr [ecx], edx
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 58578d: mov edx, dword ptr [esp + 0x20]
        pc = 0x585791; continue;
      case 0x585791:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 585791: mov al, byte ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 585795: inc al
        R.esi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 585797: movsx esi, al
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 58579a: cmp esi, edx
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 58579c: mov byte ptr [esp + 0x18], al
        if (R.cL) { pc = 0x585701; continue; } // 5857a0: jl 0x585701
        pc = 0x5857a6; continue;
      case 0x5857a6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5857a6: mov al, byte ptr [esp + 0x12]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5857aa: mov ecx, dword ptr [esp + 0x14]
        pc = 0x5857ae; continue;
      case 0x5857ae:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 5857ae: inc edi
        R.sub((R.edi >>> 0), 0x4, 32); // 5857af: cmp edi, 4
        if (R.cL) { pc = 0x5856f2; continue; } // 5857b2: jl 0x5856f2
        pc = 0x5857b8; continue;
      case 0x5857b8:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5857b8: inc ecx
        R.sub((R.ecx >>> 0), 0x2, 32); // 5857b9: cmp ecx, 2
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 5857bc: mov dword ptr [esp + 0x14], ecx
        if (R.cL) { pc = 0x5856dc; continue; } // 5857c0: jl 0x5856dc
        pc = 0x5857c6; continue;
      case 0x5857c6:
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x0); // 5857c6: mov byte ptr [esp + 0x18], 0
        pc = 0x5857cb; continue;
      case 0x5857cb:
        R.eax = (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 5857cb: movsx eax, byte ptr [esp + 0x18]
        R.edi = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5857d0: mov edi, dword ptr [esp + 0x34]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 5857d4: mov dword ptr [esp + 0x30], eax
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 5857d8: shl eax, 4
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x4); // 5857db: mov dword ptr [esp + 0x1c], 4
        R.ebx = (((R.eax + R.ebp) | 0)) | 0; // 5857e3: lea ebx, [eax + ebp]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ebx >>> 0)); // 5857e6: mov dword ptr [esp + 0x2c], ebx
        pc = 0x5857ea; continue;
      case 0x5857ea:
        R.esi = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5857ea: mov esi, dword ptr [ebx]
        R.ecx = (R.m.u32(((0xde1f58) | 0) >>> 0)) | 0; // 5857ec: mov ecx, dword ptr [0xde1f58]
        R.push(0x1); // 5857f2: push 1
        R.edx = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 5857f4: mov edx, dword ptr [esi + 0x53]
        R.push((R.edx >>> 0)); // 5857f7: push edx
        R.call(0x9058b0, { n: 2, thisEcx: true, calleeClean: true }); // 5857f8: call 0x9058b0
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 5857fd: mov ecx, dword ptr [0xae2a38]
        R.push(0x1b7740); // 585803: push 0x1b7740
        R.push((R.esi >>> 0)); // 585808: push esi
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 585809: call 0x5a0590
        R.ecx = ((R.eax >>> 0)) | 0; // 58580e: mov ecx, eax
        R.call(0x5999a0, { n: 1, thisEcx: true, calleeClean: true }); // 585810: call 0x5999a0
        R.push(0xfffffffe); // 585815: push -2
        R.push(0x0); // 585817: push 0
        R.push(0x449); // 585819: push 0x449
        R.push(0xffffffff); // 58581e: push -1
        R.push(0x0); // 585820: push 0
        R.push(0x1b7740); // 585822: push 0x1b7740
        R.push((R.esi >>> 0)); // 585827: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 585828: mov ecx, edi
        R.call(0x48e3e0, { n: 7, thisEcx: true, calleeClean: true }); // 58582a: call 0x48e3e0
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 58582f: mov eax, dword ptr [esp + 0x1c]
        R.ebx = (R.add((R.ebx >>> 0), 0x4, 32)) | 0; // 585833: add ebx, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 585836: dec eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 585837: mov dword ptr [esp + 0x1c], eax
        if (!R.zf) { pc = 0x5857ea; continue; } // 58583b: jne 0x5857ea
        pc = 0x58583d; continue;
      case 0x58583d:
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 58583d: mov ebx, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 585841: mov eax, dword ptr [edi]
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 585843: lea ecx, [esp + 0x40]
        R.push(0x0); // 585847: push 0
        R.edx = (((R.esp + 0x40) | 0)) | 0; // 585849: lea edx, [esp + 0x40]
        R.push((R.ecx >>> 0)); // 58584d: push ecx
        R.push((R.edx >>> 0)); // 58584e: push edx
        R.push((R.ebx >>> 0)); // 58584f: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 585850: mov ecx, edi
        R.callInd(R.m.u32(((R.eax + 0x3c) | 0) >>> 0)); // 585852: call dword ptr [eax + 0x3c]
        R.push(0xee); // 585855: push 0xee
        R.esi = ((R.eax >>> 0)) | 0; // 58585a: mov esi, eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 58585c: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 585861: add esp, 4
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 585864: mov dword ptr [esp + 0x1c], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 585868: test eax, eax
        R.m.w32(((R.esp + 0x44c) | 0) >>> 0, 0x0); // 58586a: mov dword ptr [esp + 0x44c], 0
        if (R.zf) { pc = 0x5858bd; continue; } // 585875: je 0x5858bd
        pc = 0x585877; continue;
      case 0x585877:
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 585877: mov ecx, dword ptr [esp + 0x40]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 58587b: mov dx, word ptr [edi + 0x40]
        R.push(0x2); // 58587f: push 2
        R.push(0x0); // 585881: push 0
        R.push(0xffffffff); // 585883: push -1
        R.push(0x8); // 585885: push 8
        R.push(0x0); // 585887: push 0
        R.push(0x2); // 585889: push 2
        R.push(0xf); // 58588b: push 0xf
        R.push((R.ecx >>> 0)); // 58588d: push ecx
        R.push((R.ebx >>> 0)); // 58588e: push ebx
        R.push((R.edx >>> 0)); // 58588f: push edx
        R.ecx = (((R.esp + 0x50) | 0)) | 0; // 585890: lea ecx, [esp + 0x50]
        R.edx = (((R.esp + 0x4c) | 0)) | 0; // 585894: lea edx, [esp + 0x4c]
        R.push((R.ecx >>> 0)); // 585898: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 585899: mov ecx, dword ptr [esp + 0x68]
        R.push((R.edx >>> 0)); // 58589d: push edx
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 58589e: mov edx, dword ptr [edi + 4]
        R.push(0x8); // 5858a1: push 8
        R.push(0x1); // 5858a3: push 1
        R.push(0x3); // 5858a5: push 3
        R.push((R.ecx >>> 0)); // 5858a7: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 5858a8: mov ecx, dword ptr [esp + 0x6c]
        R.push((R.esi >>> 0)); // 5858ac: push esi
        R.push((R.edx >>> 0)); // 5858ad: push edx
        R.push(0x2); // 5858ae: push 2
        R.push((R.ecx >>> 0)); // 5858b0: push ecx
        R.push(0x4); // 5858b1: push 4
        R.push((R.edi >>> 0)); // 5858b3: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 5858b4: mov ecx, eax
        R.call(0x68b100, { n: 22, thisEcx: true, calleeClean: true }); // 5858b6: call 0x68b100
        pc = 0x5858bf; continue; // 5858bb: jmp 0x5858bf
      case 0x5858bd:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5858bd: xor eax, eax
        pc = 0x5858bf; continue;
      case 0x5858bf:
        R.edx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 5858bf: mov edx, dword ptr [edi + 0xc]
        R.ebx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5858c2: mov ebx, dword ptr [esp + 0x30]
        R.m.w32(((R.esp + 0x44c) | 0) >>> 0, 0xffffffff); // 5858c6: mov dword ptr [esp + 0x44c], 0xffffffff
        R.m.w32(((R.edx + R.ebx * 4) | 0) >>> 0, (R.eax >>> 0)); // 5858d1: mov dword ptr [edx + ebx*4], eax
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 5858d4: mov eax, dword ptr [edi + 0xc]
        R.sub(R.m.u32(((R.eax + R.ebx * 4) | 0) >>> 0), 0x0, 32); // 5858d7: cmp dword ptr [eax + ebx*4], 0
        if (R.zf) { pc = 0x585992; continue; } // 5858db: je 0x585992
        pc = 0x5858e1; continue;
      case 0x5858e1:
        R.push((R.esi >>> 0)); // 5858e1: push esi
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5858e2: call 0x9452ca
        R.ecx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 5858e7: mov ecx, dword ptr [edi + 0xc]
        R.m.w32(((R.edi + 0x30) | 0) >>> 0, (R.ebx >>> 0)); // 5858ea: mov dword ptr [edi + 0x30], ebx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5858ed: add esp, 4
        R.ecx = (R.m.u32(((R.ecx + R.ebx * 4) | 0) >>> 0)) | 0; // 5858f0: mov ecx, dword ptr [ecx + ebx*4]
        R.call(0x684230, { n: 0, thisEcx: true, calleeClean: false }); // 5858f3: call 0x684230
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5858f8: mov al, byte ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5858fc: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 5858fe: cmp al, 8
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 585900: mov byte ptr [esp + 0x18], al
        if (R.cL) { pc = 0x5857cb; continue; } // 585904: jl 0x5857cb
        pc = 0x58590a; continue;
      case 0x58590a:
        R.push((R.ebp >>> 0)); // 58590a: push ebp
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 58590b: call 0x9452ca
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 585910: mov eax, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((0x9cf6f0) | 0) >>> 0)) | 0; // 585915: mov ecx, dword ptr [0x9cf6f0]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 58591b: xor edi, edi
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 58591d: add esp, 4
        R.ecx = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 585920: mov ecx, dword ptr [eax + ecx*4]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 585923: cmp ecx, edi
        if (!R.zf) { pc = 0x5859fa; continue; } // 585925: jne 0x5859fa
        pc = 0x58592b; continue;
      case 0x58592b:
        R.edx = (((R.esp + 0x244) | 0)) | 0; // 58592b: lea edx, [esp + 0x244]
        R.eax = (((R.esp + 0x344) | 0)) | 0; // 585932: lea eax, [esp + 0x344]
        R.push((R.edx >>> 0)); // 585939: push edx
        R.push((R.eax >>> 0)); // 58593a: push eax
        R.push((R.edi >>> 0)); // 58593b: push edi
        R.push((R.edi >>> 0)); // 58593c: push edi
        R.push(0x9c4900); // 58593d: push 0x9c4900
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 585942: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 585947: add esp, 0x14
        R.ecx = (((R.esp + 0x244) | 0)) | 0; // 58594a: lea ecx, [esp + 0x244]
        R.edx = (((R.esp + 0x344) | 0)) | 0; // 585951: lea edx, [esp + 0x344]
        R.push(0x5d8); // 585958: push 0x5d8
        R.push((R.ecx >>> 0)); // 58595d: push ecx
        R.push((R.edx >>> 0)); // 58595e: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 58595f: call 0x90d130
        R.push((R.eax >>> 0)); // 585964: push eax
        R.push(0x9870e8); // 585965: push 0x9870e8
        R.push(0xae24d0); // 58596a: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 58596f: call 0x944c9f
        R.push((R.edi >>> 0)); // 585974: push edi
        R.push(0xae24d0); // 585975: push 0xae24d0
        R.push(0x9870e0); // 58597a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 58597f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 585984: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 585987: mov dword ptr [0xb67a34], edi
        pc = 0x585a89; continue; // 58598d: jmp 0x585a89
      case 0x585992:
        R.edx = (((R.esp + 0x44) | 0)) | 0; // 585992: lea edx, [esp + 0x44]
        R.eax = (((R.esp + 0x144) | 0)) | 0; // 585996: lea eax, [esp + 0x144]
        R.push((R.edx >>> 0)); // 58599d: push edx
        R.push((R.eax >>> 0)); // 58599e: push eax
        R.push(0x0); // 58599f: push 0
        R.push(0x0); // 5859a1: push 0
        R.push(0x9c4900); // 5859a3: push 0x9c4900
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5859a8: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5859ad: add esp, 0x14
        R.ecx = (((R.esp + 0x44) | 0)) | 0; // 5859b0: lea ecx, [esp + 0x44]
        R.edx = (((R.esp + 0x144) | 0)) | 0; // 5859b4: lea edx, [esp + 0x144]
        R.push(0x5c9); // 5859bb: push 0x5c9
        R.push((R.ecx >>> 0)); // 5859c0: push ecx
        R.push((R.edx >>> 0)); // 5859c1: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5859c2: call 0x90d130
        R.push((R.eax >>> 0)); // 5859c7: push eax
        R.push(0x9870e8); // 5859c8: push 0x9870e8
        R.push(0xae24d0); // 5859cd: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5859d2: call 0x944c9f
        R.push(0x0); // 5859d7: push 0
        R.push(0xae24d0); // 5859d9: push 0xae24d0
        R.push(0x9870e0); // 5859de: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5859e3: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5859e8: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5859eb: mov dword ptr [0xb67a34], 0
        pc = 0x585a89; continue; // 5859f5: jmp 0x585a89
      case 0x5859fa:
        R.eax = (((R.m.u16(((R.ecx + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 5859fa: movsx eax, word ptr [ecx + 0x3e]
        R.ebx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5859fe: mov ebx, dword ptr [esp + 0x34]
        R.eax = (R.sub((R.eax >>> 0), 0x18, 32)) | 0; // 585a02: sub eax, 0x18
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 585a05: mov dword ptr [esp + 0x14], edi
        R.sub(R.m.u16(((R.ebx + 0x3e) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 585a09: cmp word ptr [ebx + 0x3e], di
        if (R.cLE) { pc = 0x585a84; continue; } // 585a0d: jle 0x585a84
        pc = 0x585a0f; continue;
      case 0x585a0f:
        R.esi = (((R.eax + R.eax * 2) | 0)) | 0; // 585a0f: lea esi, [eax + eax*2]
        R.esi = (R.shl((R.esi >>> 0), 0x1, 32)) | 0; // 585a12: shl esi, 1
        pc = 0x585a14; continue;
      case 0x585a14:
        R.eax = (R.m.u32(((R.ebx + 0xa7) | 0) >>> 0)) | 0; // 585a14: mov eax, dword ptr [ebx + 0xa7]
        R.edx = (((R.eax + R.edi) | 0)) | 0; // 585a1a: lea edx, [eax + edi]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 585a1d: mov al, byte ptr [eax + edi + 5]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 585a21: cmp al, 2
        if (!R.zf) { pc = 0x585a70; continue; } // 585a23: jne 0x585a70
        pc = 0x585a25; continue;
      case 0x585a25:
        R.eax = (R.m.u32(((R.ecx + 0xa7) | 0) >>> 0)) | 0; // 585a25: mov eax, dword ptr [ecx + 0xa7]
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 585a2b: mov edx, dword ptr [edx]
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 585a2d: add eax, esi
        R.esi = (R.add((R.esi >>> 0), 0x6, 32)) | 0; // 585a2f: add esi, 6
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 585a32: mov dword ptr [eax], edx
        R.ebp = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 585a34: mov ebp, dword ptr [eax]
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x0); // 585a36: mov byte ptr [eax + 4], 0
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, 0x0); // 585a3a: mov byte ptr [eax + 5], 0
        R.edx = (((R.m.u16(((R.ecx + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 585a3e: movsx edx, word ptr [ecx + 0x36]
        R.ebx = (R.m.u32(((R.ecx + 0x14) | 0) >>> 0)) | 0; // 585a42: mov ebx, dword ptr [ecx + 0x14]
        R.edx = (((R.edx + R.edx * 2) | 0)) | 0; // 585a45: lea edx, [edx + edx*2]
        R.m.w32(((R.ebx + R.edx * 2) | 0) >>> 0, (R.ebp >>> 0)); // 585a48: mov dword ptr [ebx + edx*2], ebp
        R.ebx = (R.m.u32(((R.ecx + 0x14) | 0) >>> 0)) | 0; // 585a4b: mov ebx, dword ptr [ecx + 0x14]
        R.edx = (((R.m.u16(((R.ecx + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 585a4e: movsx edx, word ptr [ecx + 0x36]
        R.edx = (((R.edx + R.edx * 2) | 0)) | 0; // 585a52: lea edx, [edx + edx*2]
        R.m.w8(((R.ebx + R.edx * 2 + 0x4) | 0) >>> 0, 0x5); // 585a55: mov byte ptr [ebx + edx*2 + 4], 5
        R.m.w16(((R.ecx + 0x36) | 0) >>> 0, R.incdec(R.m.u16(((R.ecx + 0x36) | 0) >>> 0), 1, 16)); // 585a5a: inc word ptr [ecx + 0x36]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 585a5e: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((0x9cf6f0) | 0) >>> 0)) | 0; // 585a60: mov edx, dword ptr [0x9cf6f0]
        R.ebx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 585a66: mov ebx, dword ptr [esp + 0x34]
        R.m.w32(((R.eax + 0x1db) | 0) >>> 0, (R.edx >>> 0)); // 585a6a: mov dword ptr [eax + 0x1db], edx
        pc = 0x585a70; continue;
      case 0x585a70:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 585a70: mov eax, dword ptr [esp + 0x14]
        R.edi = (R.add((R.edi >>> 0), 0x6, 32)) | 0; // 585a74: add edi, 6
        R.edx = (((R.m.u16(((R.ebx + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 585a77: movsx edx, word ptr [ebx + 0x3e]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 585a7b: inc eax
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 585a7c: cmp eax, edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 585a7e: mov dword ptr [esp + 0x14], eax
        if (R.cL) { pc = 0x585a14; continue; } // 585a82: jl 0x585a14
        pc = 0x585a84; continue;
      case 0x585a84:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 585a84: mov eax, dword ptr [ecx]
        R.callInd(R.m.u32(((R.eax + 0x5c) | 0) >>> 0)); // 585a86: call dword ptr [eax + 0x5c]
        pc = 0x585a89; continue;
      case 0x585a89:
        R.ecx = (R.m.u32(((R.esp + 0x444) | 0) >>> 0)) | 0; // 585a89: mov ecx, dword ptr [esp + 0x444]
        R.edi = (R.pop()) | 0; // 585a90: pop edi
        R.esi = (R.pop()) | 0; // 585a91: pop esi
        R.ebp = (R.pop()) | 0; // 585a92: pop ebp
        R.ebx = (R.pop()) | 0; // 585a93: pop ebx
        /* fs */ // 585a94: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x440, 32)) | 0; // 585a9b: add esp, 0x440
        return R.ret(0); // 585aa1: ret 
      default: throw new Error(`f_585290: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
