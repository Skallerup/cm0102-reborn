// 0x904210 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4afd80=2, 5e8290=9, 9050d0=6c, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_904210(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x904210;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x904210:
        R.esp = (R.sub((R.esp >>> 0), 0x264, 32)) | 0; // 904210: sub esp, 0x264
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 904216: mov al, 2
        R.push((R.ebx >>> 0)); // 904218: push ebx
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 904219: mov byte ptr [esp + 0x15], al
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 90421d: mov byte ptr [esp + 0x16], al
        R.m.w8(((R.esp + 0x2d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 904221: mov byte ptr [esp + 0x2d], al
        R.eax = (R.m.u32(((0x9cf6e8) | 0) >>> 0)) | 0; // 904225: mov eax, dword ptr [0x9cf6e8]
        R.push((R.ebp >>> 0)); // 90422a: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 90422b: mov ebp, ecx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 90422d: lea ecx, [eax + eax*2]
        R.push((R.esi >>> 0)); // 904230: push esi
        R.push((R.edi >>> 0)); // 904231: push edi
        R.edi = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 904232: mov edi, dword ptr [0xae23d0]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 904238: lea ecx, [ecx + ecx*8]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 90423b: xor ebx, ebx
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 90423d: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 904240: sub ecx, eax
        R.push((R.ebx >>> 0)); // 904242: push ebx
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 904243: add ecx, edi
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.ebp >>> 0)); // 904245: mov dword ptr [esp + 0x48], ebp
        R.push((R.ecx >>> 0)); // 904249: push ecx
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.ebx >>> 0)); // 90424a: mov dword ptr [esp + 0x48], ebx
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 90424e: mov byte ptr [esp + 0x20], bl
        R.m.w8(((R.esp + 0x21) | 0) >>> 0, 0x10); // 904252: mov byte ptr [esp + 0x21], 0x10
        R.m.w8(((R.esp + 0x22) | 0) >>> 0, 0x12); // 904257: mov byte ptr [esp + 0x22], 0x12
        R.m.w8(((R.esp + 0x23) | 0) >>> 0, 0x13); // 90425c: mov byte ptr [esp + 0x23], 0x13
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, 0x12); // 904261: mov byte ptr [esp + 0x24], 0x12
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 904266: mov byte ptr [esp + 0x28], bl
        R.m.w8(((R.esp + 0x2b) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 90426a: mov byte ptr [esp + 0x2b], bl
        R.m.w8(((R.esp + 0x40) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 90426e: mov byte ptr [esp + 0x40], bl
        R.m.w8(((R.esp + 0x42) | 0) >>> 0, 0x1); // 904272: mov byte ptr [esp + 0x42], 1
        R.m.w8(((R.esp + 0x43) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 904277: mov byte ptr [esp + 0x43], bl
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 90427b: mov byte ptr [esp + 0x30], bl
        R.m.w8(((R.esp + 0x31) | 0) >>> 0, 0x1); // 90427f: mov byte ptr [esp + 0x31], 1
        R.m.w8(((R.esp + 0x32) | 0) >>> 0, 0x1); // 904284: mov byte ptr [esp + 0x32], 1
        R.m.w8(((R.esp + 0x33) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 904289: mov byte ptr [esp + 0x33], bl
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 90428d: mov byte ptr [esp + 0x38], bl
        R.m.w8(((R.esp + 0x39) | 0) >>> 0, 0x1); // 904291: mov byte ptr [esp + 0x39], 1
        R.m.w8(((R.esp + 0x3a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 904296: mov byte ptr [esp + 0x3a], bl
        R.m.w8(((R.esp + 0x3b) | 0) >>> 0, 0x1); // 90429a: mov byte ptr [esp + 0x3b], 1
        R.m.w8(((R.esp + 0x50) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 90429f: mov byte ptr [esp + 0x50], bl
        R.m.w8(((R.esp + 0x51) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 9042a3: mov byte ptr [esp + 0x51], bl
        R.m.w8(((R.esp + 0x52) | 0) >>> 0, 0x1); // 9042a7: mov byte ptr [esp + 0x52], 1
        R.m.w8(((R.esp + 0x53) | 0) >>> 0, 0x1); // 9042ac: mov byte ptr [esp + 0x53], 1
        R.m.w8(((R.esp + 0x60) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 9042b1: mov byte ptr [esp + 0x60], bl
        R.m.w8(((R.esp + 0x61) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 9042b5: mov byte ptr [esp + 0x61], bl
        R.m.w8(((R.esp + 0x62) | 0) >>> 0, 0x1); // 9042b9: mov byte ptr [esp + 0x62], 1
        R.m.w8(((R.esp + 0x63) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 9042be: mov byte ptr [esp + 0x63], bl
        R.m.w8(((R.esp + 0x6c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 9042c2: mov byte ptr [esp + 0x6c], bl
        R.m.w8(((R.esp + 0x6d) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 9042c6: mov byte ptr [esp + 0x6d], bl
        R.m.w8(((R.esp + 0x6e) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 9042ca: mov byte ptr [esp + 0x6e], bl
        R.m.w8(((R.esp + 0x6f) | 0) >>> 0, 0x1); // 9042ce: mov byte ptr [esp + 0x6f], 1
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 9042d3: mov byte ptr [esp + 0x58], bl
        R.m.w8(((R.esp + 0x59) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 9042d7: mov byte ptr [esp + 0x59], bl
        R.m.w8(((R.esp + 0x5a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 9042db: mov byte ptr [esp + 0x5a], bl
        R.m.w8(((R.esp + 0x5b) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 9042df: mov byte ptr [esp + 0x5b], bl
        R.call(0x4afd80, { n: 2, thisEcx: false, calleeClean: false }); // 9042e3: call 0x4afd80
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 9042e8: add esp, 8
        R.esi = (R.logic((R.esi >>> 0) | 0xffffffff, 32)) | 0; // 9042eb: or esi, 0xffffffff
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 9042ee: cmp eax, ebx
        if (R.zf) { pc = 0x904367; continue; } // 9042f0: je 0x904367
        pc = 0x9042f2; continue;
      case 0x9042f2:
        R.edx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 9042f2: mov edx, dword ptr [eax + 0x53]
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 9042f5: cmp edx, ebx
        if (R.zf) { pc = 0x904367; continue; } // 9042f7: je 0x904367
        pc = 0x9042f9; continue;
      case 0x9042f9:
        R.sub(R.m.u32(((R.eax + 0x1db) | 0) >>> 0), (R.esi >>> 0), 32); // 9042f9: cmp dword ptr [eax + 0x1db], esi
        if (!R.zf) { pc = 0x904367; continue; } // 9042ff: jne 0x904367
        pc = 0x904301; continue;
      case 0x904301:
        R.ecx = (R.m.u32(((0x9cf6e8) | 0) >>> 0)) | 0; // 904301: mov ecx, dword ptr [0x9cf6e8]
        R.m.w8(((R.eax + 0x1df) | 0) >>> 0, 0x1); // 904307: mov byte ptr [eax + 0x1df], 1
        R.m.w32(((R.eax + 0x1db) | 0) >>> 0, (R.ecx >>> 0)); // 90430e: mov dword ptr [eax + 0x1db], ecx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 904314: xor eax, eax
        R.ecx = (((R.m.u8(((R.ebp + 0x438) | 0) >>> 0)) << 24 >> 24)) | 0; // 904316: movsx ecx, byte ptr [ebp + 0x438]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 90431d: cmp ecx, ebx
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, 0x1); // 90431f: mov dword ptr [esp + 0x40], 1
        if (R.cLE) { pc = 0x90433d; continue; } // 904327: jle 0x90433d
        pc = 0x904329; continue;
      case 0x904329:
        R.edi = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 904329: mov edi, dword ptr [edx]
        R.edx = ((R.ebp >>> 0)) | 0; // 90432b: mov edx, ebp
        pc = 0x90432d; continue;
      case 0x90432d:
        R.sub(R.m.u32(((R.edx) | 0) >>> 0), (R.edi >>> 0), 32); // 90432d: cmp dword ptr [edx], edi
        if (R.zf) { pc = 0x90433b; continue; } // 90432f: je 0x90433b
        pc = 0x904331; continue;
      case 0x904331:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 904331: inc eax
        R.edx = (R.add((R.edx >>> 0), 0x12, 32)) | 0; // 904332: add edx, 0x12
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 904335: cmp eax, ecx
        if (R.cL) { pc = 0x90432d; continue; } // 904337: jl 0x90432d
        pc = 0x904339; continue;
      case 0x904339:
        pc = 0x90433d; continue; // 904339: jmp 0x90433d
      case 0x90433b:
        R.esi = ((R.eax >>> 0)) | 0; // 90433b: mov esi, eax
        pc = 0x90433d; continue;
      case 0x90433d:
        R.edx = (((R.esi + R.esi * 8) | 0)) | 0; // 90433d: lea edx, [esi + esi*8]
        R.m.w8(((R.esp + 0x19) | 0) >>> 0, 0xf); // 904340: mov byte ptr [esp + 0x19], 0xf
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + R.edx * 2 + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 904345: mov cl, byte ptr [ebp + edx*2 + 0x11]
        R.eax = (((R.ebp + R.edx * 2 + 0x11) | 0)) | 0; // 904349: lea eax, [ebp + edx*2 + 0x11]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 90434d: inc cl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 90434f: mov byte ptr [eax], cl
        pc = 0x904351; continue;
      case 0x904351:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x438) | 0) >>> 0)) & 0xff) << 0)) | 0; // 904351: mov al, byte ptr [ebp + 0x438]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 904357: xor cl, cl
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 904359: cmp al, bl
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 90435b: mov byte ptr [esp + 0x17], cl
        if (R.cLE) { pc = 0x904571; continue; } // 90435f: jle 0x904571
        pc = 0x904365; continue;
      case 0x904365:
        pc = 0x9043c9; continue; // 904365: jmp 0x9043c9
      case 0x904367:
        R.eax = (((R.esp + 0x74) | 0)) | 0; // 904367: lea eax, [esp + 0x74]
        R.ecx = (((R.esp + 0x174) | 0)) | 0; // 90436b: lea ecx, [esp + 0x174]
        R.push((R.eax >>> 0)); // 904372: push eax
        R.push((R.ecx >>> 0)); // 904373: push ecx
        R.push((R.ebx >>> 0)); // 904374: push ebx
        R.push((R.ebx >>> 0)); // 904375: push ebx
        R.push(0xaa1a1c); // 904376: push 0xaa1a1c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 90437b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 904380: add esp, 0x14
        R.edx = (((R.esp + 0x74) | 0)) | 0; // 904383: lea edx, [esp + 0x74]
        R.eax = (((R.esp + 0x174) | 0)) | 0; // 904387: lea eax, [esp + 0x174]
        R.push(0x35d); // 90438e: push 0x35d
        R.push((R.edx >>> 0)); // 904393: push edx
        R.push((R.eax >>> 0)); // 904394: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 904395: call 0x90d130
        R.push((R.eax >>> 0)); // 90439a: push eax
        R.push(0x9870e8); // 90439b: push 0x9870e8
        R.push(0xae24d0); // 9043a0: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 9043a5: call 0x944c9f
        R.push((R.ebx >>> 0)); // 9043aa: push ebx
        R.push(0xae24d0); // 9043ab: push 0xae24d0
        R.push(0x9870e0); // 9043b0: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 9043b5: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 9043ba: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 9043bd: mov dword ptr [0xb67a34], ebx
        pc = 0x904351; continue; // 9043c3: jmp 0x904351
      case 0x9043c5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9043c5: mov cl, byte ptr [esp + 0x17]
        pc = 0x9043c9; continue;
      case 0x9043c9:
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 9043c9: cmp cl, 3
        if (!R.cL) { pc = 0x9043da; continue; } // 9043cc: jge 0x9043da
        pc = 0x9043ce; continue;
      case 0x9043ce:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 9043ce: mov edx, dword ptr [esp + 0x20]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 9043d2: xor al, al
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 9043d4: mov dword ptr [esp + 0x10], edx
        pc = 0x90444a; continue; // 9043d8: jmp 0x90444a
      case 0x9043da:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 9043da: cmp cl, 6
        if (!R.cL) { pc = 0x9043eb; continue; } // 9043dd: jge 0x9043eb
        pc = 0x9043df; continue;
      case 0x9043df:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 9043df: mov eax, dword ptr [esp + 0x38]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 9043e3: mov dword ptr [esp + 0x10], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 9043e7: xor al, al
        pc = 0x90444a; continue; // 9043e9: jmp 0x90444a
      case 0x9043eb:
        R.sub(((R.ecx >>> 0) & 0xff), 0x9, 8); // 9043eb: cmp cl, 9
        if (!R.cL) { pc = 0x9043fc; continue; } // 9043ee: jge 0x9043fc
        pc = 0x9043f0; continue;
      case 0x9043f0:
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 9043f0: mov edx, dword ptr [esp + 0x28]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 9043f4: xor al, al
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 9043f6: mov dword ptr [esp + 0x10], edx
        pc = 0x90444a; continue; // 9043fa: jmp 0x90444a
      case 0x9043fc:
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 9043fc: cmp cl, 0xa
        if (!R.cL) { pc = 0x90440d; continue; } // 9043ff: jge 0x90440d
        pc = 0x904401; continue;
      case 0x904401:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 904401: mov eax, dword ptr [esp + 0x30]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 904405: mov dword ptr [esp + 0x10], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 904409: xor al, al
        pc = 0x90444a; continue; // 90440b: jmp 0x90444a
      case 0x90440d:
        R.sub(((R.ecx >>> 0) & 0xff), 0xf, 8); // 90440d: cmp cl, 0xf
        if (!R.cL) { pc = 0x90441e; continue; } // 904410: jge 0x90441e
        pc = 0x904412; continue;
      case 0x904412:
        R.edx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 904412: mov edx, dword ptr [esp + 0x48]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 904416: xor al, al
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 904418: mov dword ptr [esp + 0x10], edx
        pc = 0x90444a; continue; // 90441c: jmp 0x90444a
      case 0x90441e:
        R.sub(((R.ecx >>> 0) & 0xff), 0x10, 8); // 90441e: cmp cl, 0x10
        if (!R.cL) { pc = 0x90442f; continue; } // 904421: jge 0x90442f
        pc = 0x904423; continue;
      case 0x904423:
        R.eax = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 904423: mov eax, dword ptr [esp + 0x58]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 904427: mov dword ptr [esp + 0x10], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 90442b: xor al, al
        pc = 0x90444a; continue; // 90442d: jmp 0x90444a
      case 0x90442f:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1d, 8); // 90442f: cmp cl, 0x1d
        if (!R.cL) { pc = 0x904440; continue; } // 904432: jge 0x904440
        pc = 0x904434; continue;
      case 0x904434:
        R.edx = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 904434: mov edx, dword ptr [esp + 0x64]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 904438: xor al, al
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 90443a: mov dword ptr [esp + 0x10], edx
        pc = 0x90444a; continue; // 90443e: jmp 0x90444a
      case 0x904440:
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 904440: mov eax, dword ptr [esp + 0x50]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 904444: mov dword ptr [esp + 0x10], eax
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 904448: mov al, 1
        pc = 0x90444a; continue;
      case 0x90444a:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 90444a: mov byte ptr [esp + 0x14], al
        R.m.w8(((R.esp + 0x60) | 0) >>> 0, 0x1); // 90444e: mov byte ptr [esp + 0x60], 1
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 904453: movsx eax, cl
        R.m.w32(((R.esp + 0x6c) | 0) >>> 0, (R.eax >>> 0)); // 904456: mov dword ptr [esp + 0x6c], eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 90445a: lea ecx, [eax + eax*8]
        R.edx = (((R.ebp + R.ecx * 2) | 0)) | 0; // 90445d: lea edx, [ebp + ecx*2]
        R.m.w32(((R.esp + 0x70) | 0) >>> 0, (R.edx >>> 0)); // 904461: mov dword ptr [esp + 0x70], edx
        pc = 0x904465; continue;
      case 0x904465:
        R.ecx = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 904465: mov ecx, dword ptr [esp + 0x70]
        R.eax = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 904469: mov eax, dword ptr [esp + 0x60]
        R.push((R.ebx >>> 0)); // 90446d: push ebx
        R.push((R.ebx >>> 0)); // 90446e: push ebx
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 90446f: mov edx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.esp + 0x280) | 0) >>> 0)) | 0; // 904471: mov ecx, dword ptr [esp + 0x280]
        R.push((R.eax >>> 0)); // 904478: push eax
        R.eax = (R.m.u32(((R.esp + 0x288) | 0) >>> 0)) | 0; // 904479: mov eax, dword ptr [esp + 0x288]
        R.push((R.edx >>> 0)); // 904480: push edx
        R.push((R.eax >>> 0)); // 904481: push eax
        R.push((R.ecx >>> 0)); // 904482: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 904483: mov ecx, ebp
        R.call(0x9050d0, { n: 6, thisEcx: false, calleeClean: true }); // 904485: call 0x9050d0
        R.edx = ((R.edx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 90448a: mov dl, 1
        pc = 0x90448c; continue;
      case 0x90448c:
        R.ecx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 90448c: movsx ecx, dl
        R.sub(R.m.u8(((R.esp + R.ecx + 0x10) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 90448f: cmp byte ptr [esp + ecx + 0x10], bl
        R.esi = (((R.esp + R.ecx + 0x10) | 0)) | 0; // 904493: lea esi, [esp + ecx + 0x10]
        if (R.zf) { pc = 0x9044b1; continue; } // 904497: je 0x9044b1
        pc = 0x904499; continue;
      case 0x904499:
        R.sub(R.m.u8(((R.esp + R.ecx + 0x18) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 904499: cmp byte ptr [esp + ecx + 0x18], bl
        if (!R.zf) { pc = 0x9044bd; continue; } // 90449d: jne 0x9044bd
        pc = 0x90449f; continue;
      case 0x90449f:
        R.edi = (((R.ecx + 0x1) | 0)) | 0; // 90449f: lea edi, [ecx + 1]
        R.sub((R.edi >>> 0), 0x5, 32); // 9044a2: cmp edi, 5
        if (!R.cL) { pc = 0x9044af; continue; } // 9044a5: jge 0x9044af
        pc = 0x9044a7; continue;
      case 0x9044a7:
        R.m.w8(((R.esp + R.ecx + 0x11) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + R.ecx + 0x11) | 0) >>> 0), 1, 8)); // 9044a7: inc byte ptr [esp + ecx + 0x11]
        R.ecx = (((R.esp + R.ecx + 0x11) | 0)) | 0; // 9044ab: lea ecx, [esp + ecx + 0x11]
        pc = 0x9044af; continue;
      case 0x9044af:
        R.m.w8(((R.esi) | 0) >>> 0, R.incdec(R.m.u8(((R.esi) | 0) >>> 0), -1, 8)); // 9044af: dec byte ptr [esi]
        pc = 0x9044b1; continue;
      case 0x9044b1:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 9044b1: inc dl
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 9044b3: cmp dl, 5
        if (R.cL) { pc = 0x90448c; continue; } // 9044b6: jl 0x90448c
        pc = 0x9044b8; continue;
      case 0x9044b8:
        pc = 0x904547; continue; // 9044b8: jmp 0x904547
      case 0x9044bd:
        R.esi = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 9044bd: mov esi, dword ptr [esp + 0x6c]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 9044c1: cmp eax, ebx
        if (R.zf) { pc = 0x90453e; continue; } // 9044c3: je 0x90453e
        pc = 0x9044c5; continue;
      case 0x9044c5:
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 9044c5: mov ecx, dword ptr [eax + 0x53]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 9044c8: cmp ecx, ebx
        if (R.zf) { pc = 0x90453e; continue; } // 9044ca: je 0x90453e
        pc = 0x9044cc; continue;
      case 0x9044cc:
        R.sub(R.m.u32(((R.eax + 0x1db) | 0) >>> 0), 0xffffffff, 32); // 9044cc: cmp dword ptr [eax + 0x1db], -1
        if (!R.zf) { pc = 0x90453e; continue; } // 9044d3: jne 0x90453e
        pc = 0x9044d5; continue;
      case 0x9044d5:
        R.edi = (R.m.u32(((0x9cf6e8) | 0) >>> 0)) | 0; // 9044d5: mov edi, dword ptr [0x9cf6e8]
        R.m.w8(((R.eax + 0x1df) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 9044db: mov byte ptr [eax + 0x1df], dl
        R.m.w32(((R.eax + 0x1db) | 0) >>> 0, (R.edi >>> 0)); // 9044e1: mov dword ptr [eax + 0x1db], edi
        R.edi = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 9044e7: mov edi, dword ptr [esp + 0x40]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 9044eb: inc edi
        R.sub((R.esi >>> 0), 0xffffffff, 32); // 9044ec: cmp esi, -1
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.edi >>> 0)); // 9044ef: mov dword ptr [esp + 0x40], edi
        if (!R.zf) { pc = 0x90451c; continue; } // 9044f3: jne 0x90451c
        pc = 0x9044f5; continue;
      case 0x9044f5:
        R.edi = (((R.m.u8(((R.ebp + 0x438) | 0) >>> 0)) << 24 >> 24)) | 0; // 9044f5: movsx edi, byte ptr [ebp + 0x438]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 9044fc: xor eax, eax
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 9044fe: cmp edi, ebx
        if (R.cLE) { pc = 0x90451c; continue; } // 904500: jle 0x90451c
        pc = 0x904502; continue;
      case 0x904502:
        R.ebp = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 904502: mov ebp, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 904504: mov ecx, dword ptr [esp + 0x44]
        pc = 0x904508; continue;
      case 0x904508:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), (R.ebp >>> 0), 32); // 904508: cmp dword ptr [ecx], ebp
        if (R.zf) { pc = 0x904516; continue; } // 90450a: je 0x904516
        pc = 0x90450c; continue;
      case 0x90450c:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 90450c: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x12, 32)) | 0; // 90450d: add ecx, 0x12
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 904510: cmp eax, edi
        if (R.cL) { pc = 0x904508; continue; } // 904512: jl 0x904508
        pc = 0x904514; continue;
      case 0x904514:
        pc = 0x904518; continue; // 904514: jmp 0x904518
      case 0x904516:
        R.esi = ((R.eax >>> 0)) | 0; // 904516: mov esi, eax
        pc = 0x904518; continue;
      case 0x904518:
        R.ebp = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 904518: mov ebp, dword ptr [esp + 0x44]
        pc = 0x90451c; continue;
      case 0x90451c:
        R.eax = (((R.esi + R.esi * 8) | 0)) | 0; // 90451c: lea eax, [esi + esi*8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + R.eax * 2 + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90451f: mov cl, byte ptr [ebp + eax*2 + 0x11]
        R.eax = (((R.ebp + R.eax * 2 + 0x11) | 0)) | 0; // 904523: lea eax, [ebp + eax*2 + 0x11]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 904527: inc cl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 904529: mov byte ptr [eax], cl
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 90452b: movsx eax, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + R.eax + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90452e: mov dl, byte ptr [esp + eax + 0x18]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 904532: dec dl
        R.m.w8(((R.esp + R.eax + 0x18) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 904534: mov byte ptr [esp + eax + 0x18], dl
        R.eax = (((R.esp + R.eax + 0x10) | 0)) | 0; // 904538: lea eax, [esp + eax + 0x10]
        pc = 0x904545; continue; // 90453c: jmp 0x904545
      case 0x90453e:
        R.ecx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 90453e: movsx ecx, dl
        R.eax = (((R.esp + R.ecx + 0x10) | 0)) | 0; // 904541: lea eax, [esp + ecx + 0x10]
        pc = 0x904545; continue;
      case 0x904545:
        R.m.w8(((R.eax) | 0) >>> 0, R.incdec(R.m.u8(((R.eax) | 0) >>> 0), -1, 8)); // 904545: dec byte ptr [eax]
        pc = 0x904547; continue;
      case 0x904547:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x60) | 0) >>> 0)) & 0xff) << 0)) | 0; // 904547: mov al, byte ptr [esp + 0x60]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 90454b: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 90454d: cmp al, 8
        R.m.w8(((R.esp + 0x60) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 90454f: mov byte ptr [esp + 0x60], al
        if (R.cL) { pc = 0x904465; continue; } // 904553: jl 0x904465
        pc = 0x904559; continue;
      case 0x904559:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 904559: mov al, byte ptr [esp + 0x17]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x438) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90455d: mov cl, byte ptr [ebp + 0x438]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 904563: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 904565: cmp al, cl
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 904567: mov byte ptr [esp + 0x17], al
        if (R.cL) { pc = 0x9043c5; continue; } // 90456b: jl 0x9043c5
        pc = 0x904571; continue;
      case 0x904571:
        R.edi = (R.pop()) | 0; // 904571: pop edi
        R.esi = (R.pop()) | 0; // 904572: pop esi
        R.ebp = (R.pop()) | 0; // 904573: pop ebp
        R.ebx = (R.pop()) | 0; // 904574: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x264, 32)) | 0; // 904575: add esp, 0x264
        return R.ret(2); // 90457b: ret 8
      default: throw new Error(`f_904210: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
