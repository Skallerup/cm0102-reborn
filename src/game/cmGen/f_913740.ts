// 0x913740 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 6826d0=1tc, 684230=0t, 68b100=22tc, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1, 9452ca=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_913740(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x913740;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x913740:
        R.push(0xffffffff); // 913740: push -1
        R.push(0x9657bc); // 913742: push 0x9657bc
        R.eax = (0) | 0; // 913747: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 91374d: push eax
        /* fs */ // 91374e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x420, 32)) | 0; // 913755: sub esp, 0x420
        R.push((R.ebx >>> 0)); // 91375b: push ebx
        R.push((R.ebp >>> 0)); // 91375c: push ebp
        R.push((R.esi >>> 0)); // 91375d: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 91375e: mov esi, ecx
        R.push((R.edi >>> 0)); // 913760: push edi
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x1); // 913761: mov byte ptr [esp + 0x10], 1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xee) | 0) >>> 0)) & 0xff) << 0)) | 0; // 913766: mov al, byte ptr [esi + 0xee]
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0x1); // 91376c: mov byte ptr [esp + 0x11], 1
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 913771: test al, al
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x0); // 913773: mov byte ptr [esp + 0x12], 0
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 913778: mov byte ptr [esp + 0x13], 0
        if (!R.zf) { pc = 0x913784; continue; } // 91377d: jne 0x913784
        pc = 0x91377f; continue;
      case 0x91377f:
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x2); // 91377f: mov byte ptr [esp + 0x10], 2
        pc = 0x913784; continue;
      case 0x913784:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 913784: xor eax, eax
        R.push(0x14); // 913786: push 0x14
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 913788: mov dword ptr [esp + 0x28], eax
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 91378c: mov dword ptr [esp + 0x2c], eax
        R.m.w16(((R.esp + 0x30) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 913790: mov word ptr [esp + 0x30], ax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 913795: call 0x944e46
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 91379a: xor ebp, ebp
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 91379c: add esp, 4
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 91379f: cmp eax, ebp
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 9137a1: mov dword ptr [esp + 0x14], eax
        if (!R.zf) { pc = 0x91380a; continue; } // 9137a5: jne 0x91380a
        pc = 0x9137a7; continue;
      case 0x9137a7:
        R.ecx = (((R.esp + 0x130) | 0)) | 0; // 9137a7: lea ecx, [esp + 0x130]
        R.edx = (((R.esp + 0x30) | 0)) | 0; // 9137ae: lea edx, [esp + 0x30]
        R.push((R.ecx >>> 0)); // 9137b2: push ecx
        R.push((R.edx >>> 0)); // 9137b3: push edx
        R.push((R.ebp >>> 0)); // 9137b4: push ebp
        R.push((R.ebp >>> 0)); // 9137b5: push ebp
        R.push(0xad4680); // 9137b6: push 0xad4680
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 9137bb: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 9137c0: add esp, 0x14
        R.eax = (((R.esp + 0x130) | 0)) | 0; // 9137c3: lea eax, [esp + 0x130]
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 9137ca: lea ecx, [esp + 0x30]
        R.push(0x4d9); // 9137ce: push 0x4d9
        R.push((R.eax >>> 0)); // 9137d3: push eax
        R.push((R.ecx >>> 0)); // 9137d4: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 9137d5: call 0x90d130
        R.push((R.eax >>> 0)); // 9137da: push eax
        R.push(0x9870e8); // 9137db: push 0x9870e8
        R.push(0xae24d0); // 9137e0: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 9137e5: call 0x944c9f
        R.push((R.ebp >>> 0)); // 9137ea: push ebp
        R.push(0xae24d0); // 9137eb: push 0xae24d0
        R.push(0x9870e0); // 9137f0: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 9137f5: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 9137fa: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 9137fd: mov dword ptr [0xb67a34], ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 913803: xor eax, eax
        pc = 0x913b42; continue; // 913805: jmp 0x913b42
      case 0x91380a:
        R.edi = ((R.eax >>> 0)) | 0; // 91380a: mov edi, eax
        pc = 0x91380c; continue;
      case 0x91380c:
        R.push(0xa); // 91380c: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 91380e: call 0x90cfc0
        R.ebx = (((R.esp + R.eax + 0x28) | 0)) | 0; // 913813: lea ebx, [esp + eax + 0x28]
        R.ecx = (((R.eax + -0x1) | 0)) | 0; // 913817: lea ecx, [eax - 1]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 91381a: add esp, 4
        R.sub(R.m.u8(((R.ebx) | 0) >>> 0), 0x0, 8); // 91381d: cmp byte ptr [ebx], 0
        if (!R.zf) { pc = 0x91384c; continue; } // 913820: jne 0x91384c
        pc = 0x913822; continue;
      case 0x913822:
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 913822: cmp ecx, -1
        R.push(0x0); // 913825: push 0
        if (R.cLE) { pc = 0x91383a; continue; } // 913827: jle 0x91383a
        pc = 0x913829; continue;
      case 0x913829:
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 913829: mov edx, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 91382c: mov ecx, dword ptr [edx + ecx*4]
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 91382f: call 0x6826d0
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 913834: mov eax, dword ptr [eax]
        R.m.w32(((R.edi) | 0) >>> 0, (R.eax >>> 0)); // 913836: mov dword ptr [edi], eax
        pc = 0x913845; continue; // 913838: jmp 0x913845
      case 0x91383a:
        R.ecx = ((R.esi >>> 0)) | 0; // 91383a: mov ecx, esi
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 91383c: call 0x6826d0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 913841: mov ecx, dword ptr [eax]
        R.m.w32(((R.edi) | 0) >>> 0, (R.ecx >>> 0)); // 913843: mov dword ptr [edi], ecx
        pc = 0x913845; continue;
      case 0x913845:
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 913845: inc ebp
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 913846: add edi, 4
        R.m.w8(((R.ebx) | 0) >>> 0, 0x1); // 913849: mov byte ptr [ebx], 1
        pc = 0x91384c; continue;
      case 0x91384c:
        R.sub((R.ebp >>> 0), 0x5, 32); // 91384c: cmp ebp, 5
        if (R.cL) { pc = 0x91380c; continue; } // 91384f: jl 0x91380c
        pc = 0x913851; continue;
      case 0x913851:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 913851: mov edx, dword ptr [esi]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 913853: xor ebx, ebx
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 913855: lea eax, [esp + 0x18]
        R.push((R.ebx >>> 0)); // 913859: push ebx
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 91385a: lea ecx, [esp + 0x20]
        R.push((R.eax >>> 0)); // 91385e: push eax
        R.push((R.ecx >>> 0)); // 91385f: push ecx
        R.push(0x9); // 913860: push 9
        R.ecx = ((R.esi >>> 0)) | 0; // 913862: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x3c) | 0) >>> 0)); // 913864: call dword ptr [edx + 0x3c]
        R.push(0xee); // 913867: push 0xee
        R.edi = ((R.eax >>> 0)) | 0; // 91386c: mov edi, eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 91386e: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 913873: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 913876: mov dword ptr [esp + 0x20], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 91387a: cmp eax, ebx
        R.m.w32(((R.esp + 0x438) | 0) >>> 0, (R.ebx >>> 0)); // 91387c: mov dword ptr [esp + 0x438], ebx
        if (R.zf) { pc = 0x9138db; continue; } // 913883: je 0x9138db
        pc = 0x913885; continue;
      case 0x913885:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 913885: mov edx, dword ptr [esp + 0x18]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 913889: mov cx, word ptr [esi + 0x40]
        R.push(0x2); // 91388d: push 2
        R.push((R.ebx >>> 0)); // 91388f: push ebx
        R.push(0xffffffff); // 913890: push -1
        R.push(0x4); // 913892: push 4
        R.push((R.ebx >>> 0)); // 913894: push ebx
        R.push(0x4); // 913895: push 4
        R.push(0xf); // 913897: push 0xf
        R.push((R.edx >>> 0)); // 913899: push edx
        R.push(0x9); // 91389a: push 9
        R.push((R.ecx >>> 0)); // 91389c: push ecx
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 91389d: lea edx, [esp + 0x38]
        R.ecx = (((R.esi + 0xc5) | 0)) | 0; // 9138a1: lea ecx, [esi + 0xc5]
        R.push((R.edx >>> 0)); // 9138a7: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9138a8: mov dl, byte ptr [esi + 0xc4]
        R.push((R.ecx >>> 0)); // 9138ae: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9138af: mov cl, byte ptr [esi + 0xc3]
        R.push((R.edx >>> 0)); // 9138b5: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9138b6: mov dl, byte ptr [esi + 0xc2]
        R.push((R.ecx >>> 0)); // 9138bc: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 9138bd: mov ecx, dword ptr [esp + 0x54]
        R.push((R.edx >>> 0)); // 9138c1: push edx
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 9138c2: mov edx, dword ptr [esi + 4]
        R.push((R.ecx >>> 0)); // 9138c5: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 9138c6: mov ecx, dword ptr [esp + 0x54]
        R.push((R.edi >>> 0)); // 9138ca: push edi
        R.push((R.edx >>> 0)); // 9138cb: push edx
        R.push(0x2); // 9138cc: push 2
        R.push((R.ecx >>> 0)); // 9138ce: push ecx
        R.push(0x5); // 9138cf: push 5
        R.push((R.esi >>> 0)); // 9138d1: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 9138d2: mov ecx, eax
        R.call(0x68b100, { n: 22, thisEcx: true, calleeClean: true }); // 9138d4: call 0x68b100
        pc = 0x9138dd; continue; // 9138d9: jmp 0x9138dd
      case 0x9138db:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 9138db: xor eax, eax
        pc = 0x9138dd; continue;
      case 0x9138dd:
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 9138dd: mov edx, dword ptr [esi + 0xc]
        R.m.w32(((R.esp + 0x438) | 0) >>> 0, 0xffffffff); // 9138e0: mov dword ptr [esp + 0x438], 0xffffffff
        R.m.w32(((R.edx + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 9138eb: mov dword ptr [edx + 0x24], eax
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 9138ee: mov eax, dword ptr [esp + 0x14]
        R.push((R.eax >>> 0)); // 9138f2: push eax
        R.call(0x9452ca, { n: 0, thisEcx: true, calleeClean: false }); // 9138f3: call 0x9452ca
        R.push((R.edi >>> 0)); // 9138f8: push edi
        R.call(0x9452ca, { n: 2, thisEcx: true, calleeClean: false }); // 9138f9: call 0x9452ca
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 9138fe: mov ecx, dword ptr [esi + 0xc]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 913901: add esp, 8
        R.ecx = (R.m.u32(((R.ecx + 0x24) | 0) >>> 0)) | 0; // 913904: mov ecx, dword ptr [ecx + 0x24]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 913907: cmp ecx, ebx
        if (!R.zf) { pc = 0x91396e; continue; } // 913909: jne 0x91396e
        pc = 0x91390b; continue;
      case 0x91390b:
        R.edx = (((R.esp + 0x30) | 0)) | 0; // 91390b: lea edx, [esp + 0x30]
        R.eax = (((R.esp + 0x130) | 0)) | 0; // 91390f: lea eax, [esp + 0x130]
        R.push((R.edx >>> 0)); // 913916: push edx
        R.push((R.eax >>> 0)); // 913917: push eax
        R.push((R.ebx >>> 0)); // 913918: push ebx
        R.push((R.ebx >>> 0)); // 913919: push ebx
        R.push(0xad4680); // 91391a: push 0xad4680
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 91391f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 913924: add esp, 0x14
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 913927: lea ecx, [esp + 0x30]
        R.edx = (((R.esp + 0x130) | 0)) | 0; // 91392b: lea edx, [esp + 0x130]
        R.push(0x502); // 913932: push 0x502
        R.push((R.ecx >>> 0)); // 913937: push ecx
        R.push((R.edx >>> 0)); // 913938: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 913939: call 0x90d130
        R.push((R.eax >>> 0)); // 91393e: push eax
        R.push(0x9870e8); // 91393f: push 0x9870e8
        R.push(0xae24d0); // 913944: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 913949: call 0x944c9f
        R.push((R.ebx >>> 0)); // 91394e: push ebx
        R.push(0xae24d0); // 91394f: push 0xae24d0
        R.push(0x9870e0); // 913954: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 913959: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 91395e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 913961: mov dword ptr [0xb67a34], ebx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 913967: xor eax, eax
        pc = 0x913b42; continue; // 913969: jmp 0x913b42
      case 0x91396e:
        R.call(0x684230, { n: 0, thisEcx: true, calleeClean: false }); // 91396e: call 0x684230
        R.push(0x14); // 913973: push 0x14
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, 0x9); // 913975: mov dword ptr [esi + 0x30], 9
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 91397c: call 0x944e46
        R.ebx = ((R.eax >>> 0)) | 0; // 913981: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 913983: add esp, 4
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 913986: test ebx, ebx
        if (!R.zf) { pc = 0x9139bd; continue; } // 913988: jne 0x9139bd
        pc = 0x91398a; continue;
      case 0x91398a:
        R.eax = (((R.esp + 0x30) | 0)) | 0; // 91398a: lea eax, [esp + 0x30]
        R.ecx = (((R.esp + 0x130) | 0)) | 0; // 91398e: lea ecx, [esp + 0x130]
        R.push((R.eax >>> 0)); // 913995: push eax
        R.push((R.ecx >>> 0)); // 913996: push ecx
        R.push((R.ebx >>> 0)); // 913997: push ebx
        R.push((R.ebx >>> 0)); // 913998: push ebx
        R.push(0xad4680); // 913999: push 0xad4680
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 91399e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 9139a3: add esp, 0x14
        R.edx = (((R.esp + 0x30) | 0)) | 0; // 9139a6: lea edx, [esp + 0x30]
        R.eax = (((R.esp + 0x130) | 0)) | 0; // 9139aa: lea eax, [esp + 0x130]
        R.push(0x510); // 9139b1: push 0x510
        R.push((R.edx >>> 0)); // 9139b6: push edx
        R.push((R.eax >>> 0)); // 9139b7: push eax
        pc = 0x913af7; continue; // 9139b8: jmp 0x913af7
      case 0x9139bd:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 9139bd: or eax, 0xffffffff
        R.edi = ((R.ebx >>> 0)) | 0; // 9139c0: mov edi, ebx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 9139c2: mov dword ptr [esp + 0x14], eax
        R.ebp = (0xfffffffc) | 0; // 9139c6: mov ebp, 0xfffffffc
        pc = 0x9139cb; continue;
      case 0x9139cb:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + R.eax + 0x25) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9139cb: mov cl, byte ptr [esp + eax + 0x25]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 9139cf: test cl, cl
        if (!R.zf) { pc = 0x9139f9; continue; } // 9139d1: jne 0x9139f9
        pc = 0x9139d3; continue;
      case 0x9139d3:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 9139d3: cmp eax, -1
        R.push(0x0); // 9139d6: push 0
        if (R.cLE) { pc = 0x9139eb; continue; } // 9139d8: jle 0x9139eb
        pc = 0x9139da; continue;
      case 0x9139da:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 9139da: mov ecx, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.ecx + R.ebp) | 0) >>> 0)) | 0; // 9139dd: mov ecx, dword ptr [ecx + ebp]
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 9139e0: call 0x6826d0
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 9139e5: mov edx, dword ptr [eax]
        R.m.w32(((R.edi) | 0) >>> 0, (R.edx >>> 0)); // 9139e7: mov dword ptr [edi], edx
        pc = 0x9139f6; continue; // 9139e9: jmp 0x9139f6
      case 0x9139eb:
        R.ecx = ((R.esi >>> 0)) | 0; // 9139eb: mov ecx, esi
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 9139ed: call 0x6826d0
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 9139f2: mov eax, dword ptr [eax]
        R.m.w32(((R.edi) | 0) >>> 0, (R.eax >>> 0)); // 9139f4: mov dword ptr [edi], eax
        pc = 0x9139f6; continue;
      case 0x9139f6:
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 9139f6: add edi, 4
        pc = 0x9139f9; continue;
      case 0x9139f9:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 9139f9: mov eax, dword ptr [esp + 0x14]
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 9139fd: add ebp, 4
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 913a00: inc eax
        R.sub((R.ebp >>> 0), 0x24, 32); // 913a01: cmp ebp, 0x24
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 913a04: mov dword ptr [esp + 0x14], eax
        if (R.cL) { pc = 0x9139cb; continue; } // 913a08: jl 0x9139cb
        pc = 0x913a0a; continue;
      case 0x913a0a:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 913a0a: mov edx, dword ptr [esi]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 913a0c: lea eax, [esp + 0x18]
        R.push(0x0); // 913a10: push 0
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 913a12: lea ecx, [esp + 0x20]
        R.push((R.eax >>> 0)); // 913a16: push eax
        R.push((R.ecx >>> 0)); // 913a17: push ecx
        R.push(0xa); // 913a18: push 0xa
        R.ecx = ((R.esi >>> 0)) | 0; // 913a1a: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x3c) | 0) >>> 0)); // 913a1c: call dword ptr [edx + 0x3c]
        R.push(0xee); // 913a1f: push 0xee
        R.edi = ((R.eax >>> 0)) | 0; // 913a24: mov edi, eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 913a26: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 913a2b: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 913a2e: mov dword ptr [esp + 0x20], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 913a32: test eax, eax
        R.m.w32(((R.esp + 0x438) | 0) >>> 0, 0x1); // 913a34: mov dword ptr [esp + 0x438], 1
        if (R.zf) { pc = 0x913a95; continue; } // 913a3f: je 0x913a95
        pc = 0x913a41; continue;
      case 0x913a41:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 913a41: mov edx, dword ptr [esp + 0x18]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 913a45: mov cx, word ptr [esi + 0x40]
        R.push(0x2); // 913a49: push 2
        R.push(0x0); // 913a4b: push 0
        R.push(0xffffffff); // 913a4d: push -1
        R.push(0x4); // 913a4f: push 4
        R.push(0x0); // 913a51: push 0
        R.push(0x4); // 913a53: push 4
        R.push(0xf); // 913a55: push 0xf
        R.push((R.edx >>> 0)); // 913a57: push edx
        R.push(0xa); // 913a58: push 0xa
        R.push((R.ecx >>> 0)); // 913a5a: push ecx
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 913a5b: lea edx, [esp + 0x38]
        R.ecx = (((R.esi + 0xc5) | 0)) | 0; // 913a5f: lea ecx, [esi + 0xc5]
        R.push((R.edx >>> 0)); // 913a65: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 913a66: mov dl, byte ptr [esi + 0xc4]
        R.push((R.ecx >>> 0)); // 913a6c: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 913a6d: mov cl, byte ptr [esi + 0xc3]
        R.push((R.edx >>> 0)); // 913a73: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 913a74: mov dl, byte ptr [esi + 0xc2]
        R.push((R.ecx >>> 0)); // 913a7a: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 913a7b: mov ecx, dword ptr [esp + 0x54]
        R.push((R.edx >>> 0)); // 913a7f: push edx
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 913a80: mov edx, dword ptr [esi + 4]
        R.push((R.ecx >>> 0)); // 913a83: push ecx
        R.push((R.edi >>> 0)); // 913a84: push edi
        R.push((R.edx >>> 0)); // 913a85: push edx
        R.push(0x2); // 913a86: push 2
        R.push((R.ebx >>> 0)); // 913a88: push ebx
        R.push(0x5); // 913a89: push 5
        R.push((R.esi >>> 0)); // 913a8b: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 913a8c: mov ecx, eax
        R.call(0x68b100, { n: 22, thisEcx: true, calleeClean: true }); // 913a8e: call 0x68b100
        pc = 0x913a97; continue; // 913a93: jmp 0x913a97
      case 0x913a95:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 913a95: xor eax, eax
        pc = 0x913a97; continue;
      case 0x913a97:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 913a97: mov ecx, dword ptr [esi + 0xc]
        R.push((R.ebx >>> 0)); // 913a9a: push ebx
        R.m.w32(((R.esp + 0x43c) | 0) >>> 0, 0xffffffff); // 913a9b: mov dword ptr [esp + 0x43c], 0xffffffff
        R.m.w32(((R.ecx + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 913aa6: mov dword ptr [ecx + 0x28], eax
        R.call(0x9452ca, { n: 0, thisEcx: true, calleeClean: false }); // 913aa9: call 0x9452ca
        R.push((R.edi >>> 0)); // 913aae: push edi
        R.call(0x9452ca, { n: 2, thisEcx: true, calleeClean: false }); // 913aaf: call 0x9452ca
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 913ab4: mov eax, dword ptr [esi + 0xc]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 913ab7: add esp, 8
        R.ecx = (R.m.u32(((R.eax + 0x28) | 0) >>> 0)) | 0; // 913aba: mov ecx, dword ptr [eax + 0x28]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 913abd: test ecx, ecx
        if (!R.zf) { pc = 0x913b2e; continue; } // 913abf: jne 0x913b2e
        pc = 0x913ac1; continue;
      case 0x913ac1:
        R.edx = (((R.esp + 0x230) | 0)) | 0; // 913ac1: lea edx, [esp + 0x230]
        R.eax = (((R.esp + 0x330) | 0)) | 0; // 913ac8: lea eax, [esp + 0x330]
        R.push((R.edx >>> 0)); // 913acf: push edx
        R.push((R.eax >>> 0)); // 913ad0: push eax
        R.push(0x0); // 913ad1: push 0
        R.push(0x0); // 913ad3: push 0
        R.push(0xad4680); // 913ad5: push 0xad4680
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 913ada: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 913adf: add esp, 0x14
        R.ecx = (((R.esp + 0x230) | 0)) | 0; // 913ae2: lea ecx, [esp + 0x230]
        R.edx = (((R.esp + 0x330) | 0)) | 0; // 913ae9: lea edx, [esp + 0x330]
        R.push(0x534); // 913af0: push 0x534
        R.push((R.ecx >>> 0)); // 913af5: push ecx
        R.push((R.edx >>> 0)); // 913af6: push edx
        pc = 0x913af7; continue;
      case 0x913af7:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 913af7: call 0x90d130
        R.push((R.eax >>> 0)); // 913afc: push eax
        R.push(0x9870e8); // 913afd: push 0x9870e8
        R.push(0xae24d0); // 913b02: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 913b07: call 0x944c9f
        R.push(0x0); // 913b0c: push 0
        R.push(0xae24d0); // 913b0e: push 0xae24d0
        R.push(0x9870e0); // 913b13: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 913b18: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 913b1d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 913b20: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 913b2a: xor eax, eax
        pc = 0x913b42; continue; // 913b2c: jmp 0x913b42
      case 0x913b2e:
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, 0xa); // 913b2e: mov dword ptr [esi + 0x30], 0xa
        R.ecx = (R.m.u32(((R.eax + 0x28) | 0) >>> 0)) | 0; // 913b35: mov ecx, dword ptr [eax + 0x28]
        R.call(0x684230, { n: 0, thisEcx: true, calleeClean: false }); // 913b38: call 0x684230
        R.eax = (0x1) | 0; // 913b3d: mov eax, 1
        pc = 0x913b42; continue;
      case 0x913b42:
        R.ecx = (R.m.u32(((R.esp + 0x430) | 0) >>> 0)) | 0; // 913b42: mov ecx, dword ptr [esp + 0x430]
        R.edi = (R.pop()) | 0; // 913b49: pop edi
        R.esi = (R.pop()) | 0; // 913b4a: pop esi
        R.ebp = (R.pop()) | 0; // 913b4b: pop ebp
        R.ebx = (R.pop()) | 0; // 913b4c: pop ebx
        /* fs */ // 913b4d: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x42c, 32)) | 0; // 913b54: add esp, 0x42c
        return R.ret(0); // 913b5a: ret 
      default: throw new Error(`f_913740: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
