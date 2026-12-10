// 0x687430 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_687430(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x687430;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x687430:
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 687430: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 687436: push ebx
        R.push((R.ebp >>> 0)); // 687437: push ebp
        R.push((R.esi >>> 0)); // 687438: push esi
        R.push((R.edi >>> 0)); // 687439: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 68743a: mov edi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 68743c: xor ebx, ebx
        R.ecx = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 68743e: mov ecx, dword ptr [esp + 0x220]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 687445: cmp ecx, ebx
        if (R.zf) { pc = 0x687453; continue; } // 687447: je 0x687453
        pc = 0x687449; continue;
      case 0x687449:
        R.sub(R.m.u8(((R.ecx + 0x64) | 0) >>> 0), 0x3, 8); // 687449: cmp byte ptr [ecx + 0x64], 3
        if (!R.zf) { pc = 0x687453; continue; } // 68744d: jne 0x687453
        pc = 0x68744f; continue;
      case 0x68744f:
        R.m.w8(((R.ecx + 0x64) | 0) >>> 0, 0x2); // 68744f: mov byte ptr [ecx + 0x64], 2
        pc = 0x687453; continue;
      case 0x687453:
        R.sub(R.m.u16(((R.edi + 0xa7) | 0) >>> 0), 0xffff, 16); // 687453: cmp word ptr [edi + 0xa7], -1
        if (!R.zf) { pc = 0x6874e5; continue; } // 68745b: jne 0x6874e5
        pc = 0x687461; continue;
      case 0x687461:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 687461: mov ax, word ptr [edi + 0x3e]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 687465: cmp ax, bx
        if (R.cLE) { pc = 0x6874e5; continue; } // 687468: jle 0x6874e5
        pc = 0x68746a; continue;
      case 0x68746a:
        R.sub(((R.eax >>> 0) & 0xffff), 0x32, 16); // 68746a: cmp ax, 0x32
        if (R.cLE) { pc = 0x6874d3; continue; } // 68746e: jle 0x6874d3
        pc = 0x687470; continue;
      case 0x687470:
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 687470: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 687474: lea ecx, [esp + 0x118]
        R.push((R.eax >>> 0)); // 68747b: push eax
        R.push((R.ecx >>> 0)); // 68747c: push ecx
        R.push((R.ebx >>> 0)); // 68747d: push ebx
        R.push((R.ebx >>> 0)); // 68747e: push ebx
        R.push(0x9f15f4); // 68747f: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 687484: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 687489: add esp, 0x14
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 68748c: lea edx, [esp + 0x18]
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 687490: lea eax, [esp + 0x118]
        R.push(0xfe9); // 687497: push 0xfe9
        R.push((R.edx >>> 0)); // 68749c: push edx
        R.push((R.eax >>> 0)); // 68749d: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 68749e: call 0x90d130
        R.push((R.eax >>> 0)); // 6874a3: push eax
        R.push(0x9870e8); // 6874a4: push 0x9870e8
        R.push(0xae24d0); // 6874a9: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6874ae: call 0x944c9f
        R.push((R.ebx >>> 0)); // 6874b3: push ebx
        R.push(0xae24d0); // 6874b4: push 0xae24d0
        R.push(0x9870e0); // 6874b9: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6874be: call 0x5e8290
        R.ecx = (R.m.u32(((R.esp + 0x244) | 0) >>> 0)) | 0; // 6874c3: mov ecx, dword ptr [esp + 0x244]
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6874ca: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 6874cd: mov dword ptr [0xb67a34], ebx
        pc = 0x6874d3; continue;
      case 0x6874d3:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6874d3: mov dx, word ptr [edi + 0x3e]
        R.edx = ((R.edx & 0xffff0000) | (((R.incdec(((R.edx >>> 0) & 0xffff), -1, 16)) & 0xffff) << 0)) | 0; // 6874d7: dec dx
        { const p = BigInt(((R.m.u16(((R.edi + 0x3c) | 0) >>> 0)) << 16 >> 16)) * BigInt(((((R.edx >>> 0) & 0xffff)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = ((R.edx & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 6874d9: imul dx, word ptr [edi + 0x3c]
        R.m.w16(((R.edi + 0xa7) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6874de: mov word ptr [edi + 0xa7], dx
        pc = 0x6874e5; continue;
      case 0x6874e5:
        R.sub(R.m.u32(((R.esp + 0x228) | 0) >>> 0), (R.ebx >>> 0), 32); // 6874e5: cmp dword ptr [esp + 0x228], ebx
        if (!R.zf) { pc = 0x6874fb; continue; } // 6874ec: jne 0x6874fb
        pc = 0x6874ee; continue;
      case 0x6874ee:
        R.eax = (R.m.u32(((R.edi + 0xb1) | 0) >>> 0)) | 0; // 6874ee: mov eax, dword ptr [edi + 0xb1]
        R.m.w32(((R.esp + 0x228) | 0) >>> 0, (R.eax >>> 0)); // 6874f4: mov dword ptr [esp + 0x228], eax
        pc = 0x6874fb; continue;
      case 0x6874fb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x21c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6874fb: mov al, byte ptr [esp + 0x21c]
        R.esi = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 687502: mov esi, dword ptr [esp + 0x228]
        R.ebp = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 687509: movsx ebp, al
        R.edx = (((R.ebp * 8) | 0)) | 0; // 68750c: lea edx, [ebp*8]
        R.edx = (R.sub((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 687513: sub edx, ebp
        R.esi = (R.add((R.esi >>> 0), (R.ebp >>> 0), 32)) | 0; // 687515: add esi, ebp
        R.edx = (((R.ebp + R.edx * 4) | 0)) | 0; // 687517: lea edx, [ebp + edx*4]
        R.esi = (((R.esi + R.edx * 2) | 0)) | 0; // 68751b: lea esi, [esi + edx*2]
        R.m.w32(((R.esi) | 0) >>> 0, (R.ecx >>> 0)); // 68751e: mov dword ptr [esi], ecx
        R.m.w8(((R.esi + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 687520: mov byte ptr [esi + 4], al
        R.eax = (((R.esi + 0x11) | 0)) | 0; // 687523: lea eax, [esi + 0x11]
        R.ecx = (0x3) | 0; // 687526: mov ecx, 3
        pc = 0x68752b; continue;
      case 0x68752b:
        R.m.w32(((R.eax + -0x4) | 0) >>> 0, (R.ebx >>> 0)); // 68752b: mov dword ptr [eax - 4], ebx
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 68752e: mov byte ptr [eax], bl
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 687530: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 687533: mov byte ptr [eax + 2], bl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 687536: mov byte ptr [eax + 3], bl
        R.m.w16(((R.eax + 0x4) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 687539: mov word ptr [eax + 4], bx
        R.m.w16(((R.eax + 0x6) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 68753d: mov word ptr [eax + 6], bx
        R.m.w16(((R.eax + 0x8) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 687541: mov word ptr [eax + 8], bx
        R.eax = (R.add((R.eax >>> 0), 0xe, 32)) | 0; // 687545: add eax, 0xe
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 687548: dec ecx
        if (!R.zf) { pc = 0x68752b; continue; } // 687549: jne 0x68752b
        pc = 0x68754b; continue;
      case 0x68754b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x224) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68754b: mov al, byte ptr [esp + 0x224]
        R.m.w8(((R.esi + 0x38) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 687552: mov byte ptr [esi + 0x38], al
        R.m.w8(((R.esi + 0x37) | 0) >>> 0, 0xff); // 687555: mov byte ptr [esi + 0x37], 0xff
        R.m.w8(((R.esi + 0x39) | 0) >>> 0, 0x1); // 687559: mov byte ptr [esi + 0x39], 1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x3e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68755d: mov cl, byte ptr [edi + 0x3e]
        R.m.w8(((R.esi + 0x3a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 687560: mov byte ptr [esi + 0x3a], cl
        R.m.w32(((R.esi + 0x5) | 0) >>> 0, (R.ebx >>> 0)); // 687563: mov dword ptr [esi + 5], ebx
        R.sub(R.m.u16(((R.edi + 0x3c) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 687566: cmp word ptr [edi + 0x3c], bx
        if (R.cLE) { pc = 0x6875f0; continue; } // 68756a: jle 0x6875f0
        pc = 0x687570; continue;
      case 0x687570:
        R.edx = (((R.m.u16(((R.edi + 0xa7) | 0) >>> 0)) << 16 >> 16)) | 0; // 687570: movsx edx, word ptr [edi + 0xa7]
        R.push((R.edx >>> 0)); // 687577: push edx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 687578: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68757d: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 687580: cmp eax, ebx
        R.m.w32(((R.esi + 0x9) | 0) >>> 0, (R.eax >>> 0)); // 687582: mov dword ptr [esi + 9], eax
        if (!R.zf) { pc = 0x6875f3; continue; } // 687585: jne 0x6875f3
        pc = 0x687587; continue;
      case 0x687587:
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 687587: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 68758e: lea ecx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 687592: push eax
        R.push((R.ecx >>> 0)); // 687593: push ecx
        R.push((R.ebx >>> 0)); // 687594: push ebx
        R.push((R.ebx >>> 0)); // 687595: push ebx
        R.push(0x9f15f4); // 687596: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 68759b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6875a0: add esp, 0x14
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 6875a3: lea edx, [esp + 0x118]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 6875aa: lea eax, [esp + 0x18]
        R.push(0x100c); // 6875ae: push 0x100c
        R.push((R.edx >>> 0)); // 6875b3: push edx
        R.push((R.eax >>> 0)); // 6875b4: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6875b5: call 0x90d130
        R.push((R.eax >>> 0)); // 6875ba: push eax
        R.push(0x9870e8); // 6875bb: push 0x9870e8
        R.push(0xae24d0); // 6875c0: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6875c5: call 0x944c9f
        R.push((R.ebx >>> 0)); // 6875ca: push ebx
        R.push(0xae24d0); // 6875cb: push 0xae24d0
        R.push(0x9870e0); // 6875d0: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6875d5: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6875da: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 6875dd: mov dword ptr [0xb67a34], ebx
        R.edi = (R.pop()) | 0; // 6875e3: pop edi
        R.esi = (R.pop()) | 0; // 6875e4: pop esi
        R.ebp = (R.pop()) | 0; // 6875e5: pop ebp
        R.ebx = (R.pop()) | 0; // 6875e6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 6875e7: add esp, 0x208
        return R.ret(4); // 6875ed: ret 0x10
      case 0x6875f0:
        R.m.w32(((R.esi + 0x9) | 0) >>> 0, (R.ebx >>> 0)); // 6875f0: mov dword ptr [esi + 9], ebx
        pc = 0x6875f3; continue;
      case 0x6875f3:
        R.edx = (0xffffff3b) | 0; // 6875f3: mov edx, 0xffffff3b
        R.eax = (((R.edi + 0xc5) | 0)) | 0; // 6875f8: lea eax, [edi + 0xc5]
        R.edx = (R.sub((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 6875fe: sub edx, edi
        pc = 0x687600; continue;
      case 0x687600:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 687600: mov cl, byte ptr [eax]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 687602: cmp cl, bl
        if (R.zf) { pc = 0x68768c; continue; } // 687604: je 0x68768c
        pc = 0x68760a; continue;
      case 0x68760a:
        R.sub(((R.ecx >>> 0) & 0xff), 0x4, 8); // 68760a: cmp cl, 4
        if (R.zf) { pc = 0x68761a; continue; } // 68760d: je 0x68761a
        pc = 0x68760f; continue;
      case 0x68760f:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 68760f: inc eax
        R.ecx = (((R.edx + R.eax) | 0)) | 0; // 687610: lea ecx, [edx + eax]
        R.sub((R.ecx >>> 0), 0x4, 32); // 687613: cmp ecx, 4
        if (R.cL) { pc = 0x687600; continue; } // 687616: jl 0x687600
        pc = 0x687618; continue;
      case 0x687618:
        pc = 0x68768c; continue; // 687618: jmp 0x68768c
      case 0x68761a:
        R.eax = (((R.m.u16(((R.edi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 68761a: movsx eax, word ptr [edi + 0x3e]
        R.edx = (((R.eax * 8) | 0)) | 0; // 68761e: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 687625: sub edx, eax
        R.eax = (((R.edx + R.edx + -0xe) | 0)) | 0; // 687627: lea eax, [edx + edx - 0xe]
        R.push((R.eax >>> 0)); // 68762b: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 68762c: call 0x944e46
        R.m.w32(((R.esi + 0x5) | 0) >>> 0, (R.eax >>> 0)); // 687631: mov dword ptr [esi + 5], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 687634: add esp, 4
        R.edx = (((R.m.u16(((R.edi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 687637: movsx edx, word ptr [edi + 0x3e]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 68763b: xor ecx, ecx
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 68763d: dec edx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 68763e: test edx, edx
        if (R.cLE) { pc = 0x68768c; continue; } // 687640: jle 0x68768c
        pc = 0x687642; continue;
      case 0x687642:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 687642: xor eax, eax
        pc = 0x687644; continue;
      case 0x687644:
        R.edx = (R.m.u32(((R.esi + 0x5) | 0) >>> 0)) | 0; // 687644: mov edx, dword ptr [esi + 5]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 687647: inc ecx
        R.m.w8(((R.eax + R.edx + 0x4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 687648: mov byte ptr [eax + edx + 4], bl
        R.edx = (R.m.u32(((R.esi + 0x5) | 0) >>> 0)) | 0; // 68764c: mov edx, dword ptr [esi + 5]
        R.m.w8(((R.eax + R.edx + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 68764f: mov byte ptr [eax + edx + 5], bl
        R.edx = (R.m.u32(((R.esi + 0x5) | 0) >>> 0)) | 0; // 687653: mov edx, dword ptr [esi + 5]
        R.m.w8(((R.eax + R.edx + 0x4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 687656: mov byte ptr [eax + edx + 4], bl
        R.edx = (R.m.u32(((R.esi + 0x5) | 0) >>> 0)) | 0; // 68765a: mov edx, dword ptr [esi + 5]
        R.m.w8(((R.eax + R.edx + 0x6) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 68765d: mov byte ptr [eax + edx + 6], bl
        R.edx = (R.m.u32(((R.esi + 0x5) | 0) >>> 0)) | 0; // 687661: mov edx, dword ptr [esi + 5]
        R.m.w8(((R.eax + R.edx + 0x7) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 687664: mov byte ptr [eax + edx + 7], bl
        R.edx = (R.m.u32(((R.esi + 0x5) | 0) >>> 0)) | 0; // 687668: mov edx, dword ptr [esi + 5]
        R.m.w16(((R.eax + R.edx + 0x8) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 68766b: mov word ptr [eax + edx + 8], bx
        R.edx = (R.m.u32(((R.esi + 0x5) | 0) >>> 0)) | 0; // 687670: mov edx, dword ptr [esi + 5]
        R.m.w16(((R.eax + R.edx + 0xa) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 687673: mov word ptr [eax + edx + 0xa], bx
        R.edx = (R.m.u32(((R.esi + 0x5) | 0) >>> 0)) | 0; // 687678: mov edx, dword ptr [esi + 5]
        R.m.w16(((R.eax + R.edx + 0xc) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 68767b: mov word ptr [eax + edx + 0xc], bx
        R.eax = (R.add((R.eax >>> 0), 0xe, 32)) | 0; // 687680: add eax, 0xe
        R.edx = (((R.m.u16(((R.edi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 687683: movsx edx, word ptr [edi + 0x3e]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 687687: dec edx
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 687688: cmp ecx, edx
        if (R.cL) { pc = 0x687644; continue; } // 68768a: jl 0x687644
        pc = 0x68768c; continue;
      case 0x68768c:
        R.eax = (((R.m.u16(((R.edi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 68768c: movsx eax, word ptr [edi + 0x3e]
        R.ecx = (((R.eax + -0x1) | 0)) | 0; // 687690: lea ecx, [eax - 1]
        R.sub((R.ebp >>> 0), (R.ecx >>> 0), 32); // 687693: cmp ebp, ecx
        if (!R.zf) { pc = 0x6876fe; continue; } // 687695: jne 0x6876fe
        pc = 0x687697; continue;
      case 0x687697:
        R.sub(R.m.u32(((R.esi + 0x5) | 0) >>> 0), (R.ebx >>> 0), 32); // 687697: cmp dword ptr [esi + 5], ebx
        if (R.zf) { pc = 0x6876fe; continue; } // 68769a: je 0x6876fe
        pc = 0x68769c; continue;
      case 0x68769c:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 68769c: xor esi, esi
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 68769e: cmp eax, ebx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 6876a0: mov dword ptr [esp + 0x14], esi
        if (R.cLE) { pc = 0x6876fe; continue; } // 6876a4: jle 0x6876fe
        pc = 0x6876a6; continue;
      case 0x6876a6:
        R.edx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 6876a6: mov edx, dword ptr [esp + 0x228]
        R.edx = (R.add((R.edx >>> 0), 0x5, 32)) | 0; // 6876ad: add edx, 5
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 6876b0: mov dword ptr [esp + 0x10], edx
        pc = 0x6876b4; continue;
      case 0x6876b4:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6876b4: xor ecx, ecx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 6876b6: cmp eax, ebx
        if (R.cLE) { pc = 0x6876e6; continue; } // 6876b8: jle 0x6876e6
        pc = 0x6876ba; continue;
      case 0x6876ba:
        R.eax = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 6876ba: mov eax, dword ptr [esp + 0x228]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6876c1: xor edx, edx
        pc = 0x6876c3; continue;
      case 0x6876c3:
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 6876c3: cmp esi, ecx
        if (R.zf) { pc = 0x6876da; continue; } // 6876c5: je 0x6876da
        pc = 0x6876c7; continue;
      case 0x6876c7:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6876c7: mov esi, dword ptr [esp + 0x10]
        R.ebp = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6876cb: mov ebp, dword ptr [eax]
        R.edx = (R.add((R.edx >>> 0), 0xe, 32)) | 0; // 6876cd: add edx, 0xe
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6876d0: mov esi, dword ptr [esi]
        R.m.w32(((R.edx + R.esi + -0xe) | 0) >>> 0, (R.ebp >>> 0)); // 6876d2: mov dword ptr [edx + esi - 0xe], ebp
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6876d6: mov esi, dword ptr [esp + 0x14]
        pc = 0x6876da; continue;
      case 0x6876da:
        R.ebp = (((R.m.u16(((R.edi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 6876da: movsx ebp, word ptr [edi + 0x3e]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 6876de: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x3b, 32)) | 0; // 6876df: add eax, 0x3b
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6876e2: cmp ecx, ebp
        if (R.cL) { pc = 0x6876c3; continue; } // 6876e4: jl 0x6876c3
        pc = 0x6876e6; continue;
      case 0x6876e6:
        R.eax = (((R.m.u16(((R.edi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 6876e6: movsx eax, word ptr [edi + 0x3e]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6876ea: mov edx, dword ptr [esp + 0x10]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 6876ee: inc esi
        R.edx = (R.add((R.edx >>> 0), 0x3b, 32)) | 0; // 6876ef: add edx, 0x3b
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 6876f2: cmp esi, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 6876f4: mov dword ptr [esp + 0x14], esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 6876f8: mov dword ptr [esp + 0x10], edx
        if (R.cL) { pc = 0x6876b4; continue; } // 6876fc: jl 0x6876b4
        pc = 0x6876fe; continue;
      case 0x6876fe:
        R.edi = (R.pop()) | 0; // 6876fe: pop edi
        R.esi = (R.pop()) | 0; // 6876ff: pop esi
        R.ebp = (R.pop()) | 0; // 687700: pop ebp
        R.ebx = (R.pop()) | 0; // 687701: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 687702: add esp, 0x208
        return R.ret(4); // 687708: ret 0x10
      default: throw new Error(`f_687430: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
