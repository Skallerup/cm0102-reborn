// 0x6b4360 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4542f0=5, 53ca90=1, 54ba20=3tc, 5b5960=0t, 5e8160=0, 5e8170=1, 5e8290=9, 5fbd00=1c, 5fbe20=3tc, 5fcff0=1c, 5fd100=2c, 5fd210=1c, 5fd2f0=2c, 5fe290=2c, 600a50=5, 66f4e0=12, 68d520=0, 6b5a70=0t, 6b5ce0=1tc, 6b5f00=1c, 6b66a0=1, 6b7e50=0t, 6b7f20=4tc, 6b97a0=0t, 6b98c0=1tc, 71b1b0=2, 727f00=3, 7293f0=2tc, 765480=2, 788010=2, 7fc7e0=0t, 7fffa0=1tc, 802f80=4tc, 90d130=0, 90d2f0=3tc, 90d6b0=1tc, 944c94=1, 944c9f=0, 944cf1=1, 944cff=5t, 9462bb=4c, 9463af=5c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6b4360(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6b4360;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6b4360:
        R.push(0xffffffff); // 6b4360: push -1
        R.push(0x95d1dc); // 6b4362: push 0x95d1dc
        R.eax = (0) | 0; // 6b4367: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 6b436d: push eax
        /* fs */ // 6b436e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x85c, 32)) | 0; // 6b4375: sub esp, 0x85c
        R.push((R.ebx >>> 0)); // 6b437b: push ebx
        R.push((R.ebp >>> 0)); // 6b437c: push ebp
        R.push((R.esi >>> 0)); // 6b437d: push esi
        R.push((R.edi >>> 0)); // 6b437e: push edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 6b437f: mov dword ptr [esp + 0x14], ecx
        pc = 0x6b4383; continue;
      case 0x6b4383:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6b4383: mov ecx, dword ptr [esp + 0x14]
        R.call(0x6b5a70, { n: 0, thisEcx: true, calleeClean: false }); // 6b4387: call 0x6b5a70
        R.ecx = (0x10) | 0; // 6b438c: mov ecx, 0x10
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b4391: xor eax, eax
        R.edi = (((R.esp + 0x2c) | 0)) | 0; // 6b4393: lea edi, [esp + 0x2c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 6b4397: xor ebx, ebx
        R.str('rep stosd'); // 6b4399: rep stosd dword ptr es:[edi], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0xa5a390) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b439b: mov al, byte ptr [0xa5a390]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 6b43a0: mov dword ptr [esp + 0x18], ebx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b43a4: test al, al
        if (R.zf) { pc = 0x6b4912; continue; } // 6b43a6: je 0x6b4912
        pc = 0x6b43ac; continue;
      case 0x6b43ac:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6b43ac: mov edi, dword ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 6b43b0: mov dword ptr [esp + 0x1c], ebx
        pc = 0x6b43b4; continue;
      case 0x6b43b4:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6b43b4: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.edi + 0x21) | 0) >>> 0)) | 0; // 6b43b8: mov ecx, dword ptr [edi + 0x21]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6b43bb: cmp eax, ecx
        if (!R.cL) { pc = 0x6b47b0; continue; } // 6b43bd: jge 0x6b47b0
        pc = 0x6b43c3; continue;
      case 0x6b43c3:
        R.esi = (R.m.u32(((R.edi + 0x19) | 0) >>> 0)) | 0; // 6b43c3: mov esi, dword ptr [edi + 0x19]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6b43c6: mov edx, dword ptr [esp + 0x1c]
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 6b43ca: add esi, edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x47) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b43cc: mov al, byte ptr [esi + 0x47]
        R.sub(((R.eax >>> 0) & 0xff), 0xfe, 8); // 6b43cf: cmp al, 0xfe
        if (R.zf) { pc = 0x6b478f; continue; } // 6b43d1: je 0x6b478f
        pc = 0x6b43d7; continue;
      case 0x6b43d7:
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6b43d7: cmp al, 0xff
        if (!R.cLE) { pc = 0x6b478f; continue; } // 6b43d9: jg 0x6b478f
        pc = 0x6b43df; continue;
      case 0x6b43df:
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 6b43df: mov eax, dword ptr [esi + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b43e2: test eax, eax
        if (R.zf) { pc = 0x6b478f; continue; } // 6b43e4: je 0x6b478f
        pc = 0x6b43ea; continue;
      case 0x6b43ea:
        R.ecx = (R.m.u32(((0xde2f70) | 0) >>> 0)) | 0; // 6b43ea: mov ecx, dword ptr [0xde2f70]
        R.eax = (((R.esi + 0x4) | 0)) | 0; // 6b43f0: lea eax, [esi + 4]
        R.push(0x0); // 6b43f3: push 0
        R.push(0xffffffff); // 6b43f5: push -1
        R.push((R.eax >>> 0)); // 6b43f7: push eax
        R.call(0x90d2f0, { n: 3, thisEcx: true, calleeClean: true }); // 6b43f8: call 0x90d2f0
        R.push(0x11d); // 6b43fd: push 0x11d
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 6b4402: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b4407: add esp, 4
        R.m.w32(((R.esi + 0x5b) | 0) >>> 0, (R.eax >>> 0)); // 6b440a: mov dword ptr [esi + 0x5b], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b440d: test eax, eax
        if (!R.zf) { pc = 0x6b447d; continue; } // 6b440f: jne 0x6b447d
        pc = 0x6b4411; continue;
      case 0x6b4411:
        R.ecx = (((R.esp + 0x46c) | 0)) | 0; // 6b4411: lea ecx, [esp + 0x46c]
        R.edx = (((R.esp + 0x26c) | 0)) | 0; // 6b4418: lea edx, [esp + 0x26c]
        R.push((R.ecx >>> 0)); // 6b441f: push ecx
        R.push((R.edx >>> 0)); // 6b4420: push edx
        R.push((R.eax >>> 0)); // 6b4421: push eax
        R.push((R.eax >>> 0)); // 6b4422: push eax
        R.push(0xa15708); // 6b4423: push 0xa15708
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6b4428: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6b442d: add esp, 0x14
        R.eax = (((R.esp + 0x46c) | 0)) | 0; // 6b4430: lea eax, [esp + 0x46c]
        R.ecx = (((R.esp + 0x26c) | 0)) | 0; // 6b4437: lea ecx, [esp + 0x26c]
        R.push(0x250); // 6b443e: push 0x250
        R.push((R.eax >>> 0)); // 6b4443: push eax
        R.push((R.ecx >>> 0)); // 6b4444: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6b4445: call 0x90d130
        R.push((R.eax >>> 0)); // 6b444a: push eax
        R.push(0x9870e8); // 6b444b: push 0x9870e8
        R.push(0xae24d0); // 6b4450: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6b4455: call 0x944c9f
        R.push(0x0); // 6b445a: push 0
        R.push(0xae24d0); // 6b445c: push 0xae24d0
        R.push(0x9870e0); // 6b4461: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6b4466: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6b446b: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 6b446e: mov dword ptr [0xb67a34], 0
        pc = 0x6b478f; continue; // 6b4478: jmp 0x6b478f
      case 0x6b447d:
        R.m.w8(((R.eax) | 0) >>> 0, 0x0); // 6b447d: mov byte ptr [eax], 0
        R.edi = (R.m.u32(((R.esi + 0x5b) | 0) >>> 0)) | 0; // 6b4480: mov edi, dword ptr [esi + 0x5b]
        R.ecx = (0x10) | 0; // 6b4483: mov ecx, 0x10
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b4488: xor eax, eax
        R.edi = (R.add((R.edi >>> 0), 0x5, 32)) | 0; // 6b448a: add edi, 5
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6b448d: xor ebp, ebp
        R.str('rep stosd'); // 6b448f: rep stosd dword ptr es:[edi], eax
        R.edi = (R.m.u32(((R.esi + 0x5b) | 0) >>> 0)) | 0; // 6b4491: mov edi, dword ptr [esi + 0x5b]
        R.ecx = (0x10) | 0; // 6b4494: mov ecx, 0x10
        R.edi = (R.add((R.edi >>> 0), 0x45, 32)) | 0; // 6b4499: add edi, 0x45
        R.str('rep stosd'); // 6b449c: rep stosd dword ptr es:[edi], eax
        R.edi = (R.m.u32(((R.esi + 0x5b) | 0) >>> 0)) | 0; // 6b449e: mov edi, dword ptr [esi + 0x5b]
        R.ecx = (0x10) | 0; // 6b44a1: mov ecx, 0x10
        R.edi = (R.add((R.edi >>> 0), 0x85, 32)) | 0; // 6b44a6: add edi, 0x85
        R.str('rep stosd'); // 6b44ac: rep stosd dword ptr es:[edi], eax
        R.edi = (R.m.u32(((R.esi + 0x5b) | 0) >>> 0)) | 0; // 6b44ae: mov edi, dword ptr [esi + 0x5b]
        R.ecx = (0x10) | 0; // 6b44b1: mov ecx, 0x10
        R.edi = (R.add((R.edi >>> 0), 0xc5, 32)) | 0; // 6b44b6: add edi, 0xc5
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6b44bc: xor bl, bl
        R.str('rep stosd'); // 6b44be: rep stosd dword ptr es:[edi], eax
        R.edx = (R.m.u32(((R.esi + 0x5b) | 0) >>> 0)) | 0; // 6b44c0: mov edx, dword ptr [esi + 0x5b]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6b44c3: mov byte ptr [esp + 0x13], bl
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6b44c7: mov byte ptr [esp + 0x12], bl
        R.m.w8(((R.edx + 0x105) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6b44cb: mov byte ptr [edx + 0x105], al
        R.eax = (R.m.u32(((R.esi + 0x5b) | 0) >>> 0)) | 0; // 6b44d1: mov eax, dword ptr [esi + 0x5b]
        R.m.w8(((R.eax + 0x106) | 0) >>> 0, 0x0); // 6b44d4: mov byte ptr [eax + 0x106], 0
        R.ecx = (R.m.u32(((R.esi + 0x5b) | 0) >>> 0)) | 0; // 6b44db: mov ecx, dword ptr [esi + 0x5b]
        R.m.w8(((R.ecx + 0x107) | 0) >>> 0, 0x0); // 6b44de: mov byte ptr [ecx + 0x107], 0
        R.edx = (R.m.u32(((R.esi + 0x5b) | 0) >>> 0)) | 0; // 6b44e5: mov edx, dword ptr [esi + 0x5b]
        R.m.w8(((R.edx + 0x108) | 0) >>> 0, 0x0); // 6b44e8: mov byte ptr [edx + 0x108], 0
        R.eax = (R.m.u32(((R.esi + 0x5b) | 0) >>> 0)) | 0; // 6b44ef: mov eax, dword ptr [esi + 0x5b]
        R.m.w32(((R.eax + 0x109) | 0) >>> 0, (R.ebp >>> 0)); // 6b44f2: mov dword ptr [eax + 0x109], ebp
        R.ecx = (R.m.u32(((R.esi + 0x5b) | 0) >>> 0)) | 0; // 6b44f8: mov ecx, dword ptr [esi + 0x5b]
        R.m.w32(((R.ecx + 0x10d) | 0) >>> 0, (R.ebp >>> 0)); // 6b44fb: mov dword ptr [ecx + 0x10d], ebp
        R.edx = (R.m.u32(((R.esi + 0x5b) | 0) >>> 0)) | 0; // 6b4501: mov edx, dword ptr [esi + 0x5b]
        R.m.w32(((R.edx + 0x111) | 0) >>> 0, 0x1); // 6b4504: mov dword ptr [edx + 0x111], 1
        R.eax = (R.m.u32(((R.esi + 0x5b) | 0) >>> 0)) | 0; // 6b450e: mov eax, dword ptr [esi + 0x5b]
        R.m.w32(((R.eax + 0x115) | 0) >>> 0, (R.ebp >>> 0)); // 6b4511: mov dword ptr [eax + 0x115], ebp
        R.ecx = (R.m.u32(((R.esi + 0x5b) | 0) >>> 0)) | 0; // 6b4517: mov ecx, dword ptr [esi + 0x5b]
        R.m.w32(((R.ecx + 0x119) | 0) >>> 0, (R.ebp >>> 0)); // 6b451a: mov dword ptr [ecx + 0x119], ebp
        pc = 0x6b4520; continue;
      case 0x6b4520:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6b4520: mov eax, dword ptr [0xae2364]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 6b4525: mov ecx, dword ptr [0xae23bc]
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 6b452b: sub eax, ebp
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6b452d: dec eax
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6b452e: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 6b4531: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6b4534: lea eax, [eax + eax*4]
        R.edi = (((R.ecx + R.eax * 2) | 0)) | 0; // 6b4537: lea edi, [ecx + eax*2]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax * 2 + 0x5f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b453a: mov al, byte ptr [ecx + eax*2 + 0x5f]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b453e: test al, al
        if (R.zf) { pc = 0x6b470f; continue; } // 6b4540: je 0x6b470f
        pc = 0x6b4546; continue;
      case 0x6b4546:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b4546: mov dl, byte ptr [esi + 0x44]
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 6b4549: mov eax, dword ptr [esi + 0x20]
        R.push(0x0); // 6b454c: push 0
        R.push((R.edi >>> 0)); // 6b454e: push edi
        R.push((R.edx >>> 0)); // 6b454f: push edx
        R.push(0x0); // 6b4550: push 0
        R.push((R.eax >>> 0)); // 6b4552: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6b4553: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6b4558: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b455b: test eax, eax
        if (R.zf) { pc = 0x6b45b2; continue; } // 6b455d: je 0x6b45b2
        pc = 0x6b455f; continue;
      case 0x6b455f:
        R.push((R.edi >>> 0)); // 6b455f: push edi
        R.call(0x765480, { n: 0, thisEcx: false, calleeClean: false }); // 6b4560: call 0x765480
        R.push((R.edi >>> 0)); // 6b4565: push edi
        R.m.w32(((R.eax + 0xe2) | 0) >>> 0, (R.esi >>> 0)); // 6b4566: mov dword ptr [eax + 0xe2], esi
        R.call(0x765480, { n: 0, thisEcx: false, calleeClean: false }); // 6b456c: call 0x765480
        R.ecx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 6b4571: mov ecx, dword ptr [esi + 0x20]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6b4574: xor edx, edx
        R.m.w32(((R.eax + 0xe6) | 0) >>> 0, (R.ecx >>> 0)); // 6b4576: mov dword ptr [eax + 0xe6], ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b457c: mov cl, byte ptr [esi + 0x44]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6b457f: test cl, cl
        R.push(0x0); // 6b4581: push 0
        R.push(0x0); // 6b4583: push 0
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6b4585: sete dl
        R.push(0x0); // 6b4588: push 0
        R.push((R.edx >>> 0)); // 6b458a: push edx
        R.push((R.edi >>> 0)); // 6b458b: push edi
        R.call(0x4542f0, { n: 7, thisEcx: false, calleeClean: false }); // 6b458c: call 0x4542f0
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6b4591: mov ecx, dword ptr [0xb63c98]
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 6b4597: add esp, 0x1c
        R.ebx = ((R.ebx & 0xffff0000) | (((((R.ebx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 6b459a: movzx bx, bl
        R.push((R.edi >>> 0)); // 6b459e: push edi
        R.call(0x5fcff0, { n: 1, thisEcx: false, calleeClean: true }); // 6b459f: call 0x5fcff0
        R.sub(((R.ebx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 6b45a4: cmp bx, ax
        if (R.cLE) { pc = 0x6b461e; continue; } // 6b45a7: jle 0x6b461e
        pc = 0x6b45a9; continue;
      case 0x6b45a9:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6b45a9: mov byte ptr [esp + 0x13], bl
        pc = 0x6b46ba; continue; // 6b45ad: jmp 0x6b46ba
      case 0x6b45b2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x45) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b45b2: mov al, byte ptr [esi + 0x45]
        R.ecx = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 6b45b5: mov ecx, dword ptr [esi + 0x24]
        R.push(0x0); // 6b45b8: push 0
        R.push((R.edi >>> 0)); // 6b45ba: push edi
        R.push((R.eax >>> 0)); // 6b45bb: push eax
        R.push(0x0); // 6b45bc: push 0
        R.push((R.ecx >>> 0)); // 6b45be: push ecx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6b45bf: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6b45c4: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b45c7: test eax, eax
        R.push((R.edi >>> 0)); // 6b45c9: push edi
        if (R.zf) { pc = 0x6b4633; continue; } // 6b45ca: je 0x6b4633
        pc = 0x6b45cc; continue;
      case 0x6b45cc:
        R.call(0x765480, { n: 0, thisEcx: false, calleeClean: false }); // 6b45cc: call 0x765480
        R.push((R.edi >>> 0)); // 6b45d1: push edi
        R.m.w32(((R.eax + 0xe2) | 0) >>> 0, (R.esi >>> 0)); // 6b45d2: mov dword ptr [eax + 0xe2], esi
        R.call(0x765480, { n: 0, thisEcx: false, calleeClean: false }); // 6b45d8: call 0x765480
        R.edx = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 6b45dd: mov edx, dword ptr [esi + 0x24]
        R.push(0x0); // 6b45e0: push 0
        R.m.w32(((R.eax + 0xe6) | 0) >>> 0, (R.edx >>> 0)); // 6b45e2: mov dword ptr [eax + 0xe6], edx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x45) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b45e8: mov cl, byte ptr [esi + 0x45]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b45eb: xor eax, eax
        R.push(0x0); // 6b45ed: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6b45ef: test cl, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6b45f1: sete al
        R.push(0x0); // 6b45f4: push 0
        R.push((R.eax >>> 0)); // 6b45f6: push eax
        R.push((R.edi >>> 0)); // 6b45f7: push edi
        R.call(0x4542f0, { n: 7, thisEcx: false, calleeClean: false }); // 6b45f8: call 0x4542f0
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6b45fd: mov ecx, dword ptr [0xb63c98]
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 6b4603: add esp, 0x1c
        R.ebx = ((R.ebx & 0xffff0000) | (((((R.ebx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 6b4606: movzx bx, bl
        R.push((R.edi >>> 0)); // 6b460a: push edi
        R.call(0x5fcff0, { n: 1, thisEcx: false, calleeClean: true }); // 6b460b: call 0x5fcff0
        R.sub(((R.ebx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 6b4610: cmp bx, ax
        if (R.cLE) { pc = 0x6b461e; continue; } // 6b4613: jle 0x6b461e
        pc = 0x6b4615; continue;
      case 0x6b4615:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6b4615: mov byte ptr [esp + 0x13], bl
        pc = 0x6b46ba; continue; // 6b4619: jmp 0x6b46ba
      case 0x6b461e:
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6b461e: mov ecx, dword ptr [0xb63c98]
        R.push((R.edi >>> 0)); // 6b4624: push edi
        R.call(0x5fcff0, { n: 1, thisEcx: false, calleeClean: true }); // 6b4625: call 0x5fcff0
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6b462a: mov byte ptr [esp + 0x13], al
        pc = 0x6b46ba; continue; // 6b462e: jmp 0x6b46ba
      case 0x6b4633:
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6b4633: mov ecx, dword ptr [0xb63c98]
        R.eax = (((R.esi + 0x4) | 0)) | 0; // 6b4639: lea eax, [esi + 4]
        R.push((R.eax >>> 0)); // 6b463c: push eax
        R.call(0x5fe290, { n: 2, thisEcx: false, calleeClean: true }); // 6b463d: call 0x5fe290
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b4642: test eax, eax
        if (R.zf) { pc = 0x6b470f; continue; } // 6b4644: je 0x6b470f
        pc = 0x6b464a; continue;
      case 0x6b464a:
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6b464a: mov ecx, dword ptr [0xb63c98]
        R.push((R.edi >>> 0)); // 6b4650: push edi
        R.call(0x5fd210, { n: 1, thisEcx: false, calleeClean: true }); // 6b4651: call 0x5fd210
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b4656: test eax, eax
        if (R.zf) { pc = 0x6b4668; continue; } // 6b4658: je 0x6b4668
        pc = 0x6b465a; continue;
      case 0x6b465a:
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6b465a: mov ecx, dword ptr [0xb63c98]
        R.push((R.edi >>> 0)); // 6b4660: push edi
        R.push(0x0); // 6b4661: push 0
        R.call(0x5fd2f0, { n: 2, thisEcx: false, calleeClean: true }); // 6b4663: call 0x5fd2f0
        pc = 0x6b4668; continue;
      case 0x6b4668:
        R.push((R.edi >>> 0)); // 6b4668: push edi
        R.call(0x765480, { n: 0, thisEcx: false, calleeClean: false }); // 6b4669: call 0x765480
        R.push((R.edi >>> 0)); // 6b466e: push edi
        R.m.w32(((R.eax + 0xe2) | 0) >>> 0, (R.esi >>> 0)); // 6b466f: mov dword ptr [eax + 0xe2], esi
        R.call(0x765480, { n: 0, thisEcx: false, calleeClean: false }); // 6b4675: call 0x765480
        R.push((R.edi >>> 0)); // 6b467a: push edi
        R.m.w32(((R.eax + 0xe6) | 0) >>> 0, 0x0); // 6b467b: mov dword ptr [eax + 0xe6], 0
        R.call(0x727f00, { n: 3, thisEcx: false, calleeClean: false }); // 6b4685: call 0x727f00
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6b468a: mov ecx, dword ptr [0xb63c98]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6b4690: add esp, 0xc
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6b4693: movzx bx, byte ptr [esp + 0x12]
        R.push((R.edi >>> 0)); // 6b4699: push edi
        R.call(0x5fcff0, { n: 1, thisEcx: false, calleeClean: true }); // 6b469a: call 0x5fcff0
        R.sub(((R.ebx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 6b469f: cmp bx, ax
        if (R.cLE) { pc = 0x6b46aa; continue; } // 6b46a2: jle 0x6b46aa
        pc = 0x6b46a4; continue;
      case 0x6b46a4:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6b46a4: mov byte ptr [esp + 0x12], bl
        pc = 0x6b46ba; continue; // 6b46a8: jmp 0x6b46ba
      case 0x6b46aa:
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6b46aa: mov ecx, dword ptr [0xb63c98]
        R.push((R.edi >>> 0)); // 6b46b0: push edi
        R.call(0x5fcff0, { n: 1, thisEcx: false, calleeClean: true }); // 6b46b1: call 0x5fcff0
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6b46b6: mov byte ptr [esp + 0x12], al
        pc = 0x6b46ba; continue;
      case 0x6b46ba:
        R.push((R.edi >>> 0)); // 6b46ba: push edi
        R.ecx = (0xb74450) | 0; // 6b46bb: mov ecx, 0xb74450
        R.call(0x7fffa0, { n: 1, thisEcx: true, calleeClean: true }); // 6b46c0: call 0x7fffa0
        R.edx = (R.m.u32(((R.esi + 0x5b) | 0) >>> 0)) | 0; // 6b46c5: mov edx, dword ptr [esi + 0x5b]
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6b46c8: movsx ecx, ax
        R.eax = (R.m.u32(((R.edx + R.ecx * 4 + 0x5) | 0) >>> 0)) | 0; // 6b46cb: mov eax, dword ptr [edx + ecx*4 + 5]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b46cf: test eax, eax
        if (!R.zf) { pc = 0x6b46f5; continue; } // 6b46d1: jne 0x6b46f5
        pc = 0x6b46d3; continue;
      case 0x6b46d3:
        R.push((R.edi >>> 0)); // 6b46d3: push edi
        R.ecx = (0xb74450) | 0; // 6b46d4: mov ecx, 0xb74450
        R.call(0x7fffa0, { n: 1, thisEcx: true, calleeClean: true }); // 6b46d9: call 0x7fffa0
        R.ecx = (R.m.u32(((R.esi + 0x5b) | 0) >>> 0)) | 0; // 6b46de: mov ecx, dword ptr [esi + 0x5b]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6b46e1: movsx eax, ax
        R.m.w32(((R.ecx + R.eax * 4 + 0x5) | 0) >>> 0, 0x1); // 6b46e4: mov dword ptr [ecx + eax*4 + 5], 1
        R.eax = (R.m.u32(((R.esi + 0x5b) | 0) >>> 0)) | 0; // 6b46ec: mov eax, dword ptr [esi + 0x5b]
        R.m.w8(((R.eax + 0x105) | 0) >>> 0, R.incdec(R.m.u8(((R.eax + 0x105) | 0) >>> 0), 1, 8)); // 6b46ef: inc byte ptr [eax + 0x105]
        pc = 0x6b46f5; continue;
      case 0x6b46f5:
        R.push((R.edi >>> 0)); // 6b46f5: push edi
        R.ecx = (0xb74450) | 0; // 6b46f6: mov ecx, 0xb74450
        R.call(0x7fffa0, { n: 1, thisEcx: true, calleeClean: true }); // 6b46fb: call 0x7fffa0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b4700: mov bl, byte ptr [esp + 0x13]
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6b4704: movsx edx, ax
        R.m.w32(((R.esp + R.edx * 4 + 0x2c) | 0) >>> 0, 0x1); // 6b4707: mov dword ptr [esp + edx*4 + 0x2c], 1
        pc = 0x6b470f; continue;
      case 0x6b470f:
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 6b470f: inc ebp
        R.sub((R.ebp >>> 0), 0x10, 32); // 6b4710: cmp ebp, 0x10
        if (R.cL) { pc = 0x6b4520; continue; } // 6b4713: jl 0x6b4520
        pc = 0x6b4719; continue;
      case 0x6b4719:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 6b4719: xor ebx, ebx
        pc = 0x6b471b; continue;
      case 0x6b471b:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6b471b: mov eax, dword ptr [0xae2364]
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 6b4720: sub eax, ebx
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6b4722: dec eax
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6b4723: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 6b4726: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6b4729: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 6b472c: mov eax, dword ptr [0xae23bc]
        R.edi = (((R.eax + R.edx * 2) | 0)) | 0; // 6b4731: lea edi, [eax + edx*2]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x5f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b4734: mov al, byte ptr [eax + edx*2 + 0x5f]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b4738: test al, al
        if (R.zf) { pc = 0x6b4772; continue; } // 6b473a: je 0x6b4772
        pc = 0x6b473c; continue;
      case 0x6b473c:
        R.push((R.edi >>> 0)); // 6b473c: push edi
        R.call(0x765480, { n: 1, thisEcx: false, calleeClean: false }); // 6b473d: call 0x765480
        R.ecx = (R.m.u32(((R.eax + 0xe2) | 0) >>> 0)) | 0; // 6b4742: mov ecx, dword ptr [eax + 0xe2]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b4748: add esp, 4
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 6b474b: cmp ecx, esi
        if (!R.zf) { pc = 0x6b4772; continue; } // 6b474d: jne 0x6b4772
        pc = 0x6b474f; continue;
      case 0x6b474f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b474f: mov al, byte ptr [esp + 0x13]
        R.push((R.edi >>> 0)); // 6b4753: push edi
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b4754: test al, al
        if (R.cBE) { pc = 0x6b4760; continue; } // 6b4756: jbe 0x6b4760
        pc = 0x6b4758; continue;
      case 0x6b4758:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.logic(((R.ecx >>> 0) & 0xffff) ^ ((R.ecx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 6b4758: xor cx, cx
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6b475b: mov cl, al
        R.push((R.ecx >>> 0)); // 6b475d: push ecx
        pc = 0x6b4767; continue; // 6b475e: jmp 0x6b4767
      case 0x6b4760:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6b4760: movzx dx, byte ptr [esp + 0x16]
        R.push((R.edx >>> 0)); // 6b4766: push edx
        pc = 0x6b4767; continue;
      case 0x6b4767:
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6b4767: mov ecx, dword ptr [0xb63c98]
        R.call(0x5fd100, { n: 2, thisEcx: false, calleeClean: true }); // 6b476d: call 0x5fd100
        pc = 0x6b4772; continue;
      case 0x6b4772:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 6b4772: inc ebx
        R.sub((R.ebx >>> 0), 0x10, 32); // 6b4773: cmp ebx, 0x10
        if (R.cL) { pc = 0x6b471b; continue; } // 6b4776: jl 0x6b471b
        pc = 0x6b4778; continue;
      case 0x6b4778:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6b4778: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.eax + 0x34) | 0) >>> 0)) | 0; // 6b477c: mov ecx, dword ptr [eax + 0x34]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6b477f: test ecx, ecx
        if (!R.zf) { pc = 0x6b4786; continue; } // 6b4781: jne 0x6b4786
        pc = 0x6b4783; continue;
      case 0x6b4783:
        R.m.w32(((R.eax + 0x34) | 0) >>> 0, (R.esi >>> 0)); // 6b4783: mov dword ptr [eax + 0x34], esi
        pc = 0x6b4786; continue;
      case 0x6b4786:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6b4786: mov edi, dword ptr [esp + 0x14]
        R.ebx = (0x1) | 0; // 6b478a: mov ebx, 1
        pc = 0x6b478f; continue;
      case 0x6b478f:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6b478f: mov edx, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6b4793: mov ecx, dword ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0xa5a390) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b4797: mov al, byte ptr [0xa5a390]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 6b479c: inc edx
        R.ecx = (R.add((R.ecx >>> 0), 0x69, 32)) | 0; // 6b479d: add ecx, 0x69
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 6b47a0: mov dword ptr [esp + 0x18], edx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b47a4: test al, al
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 6b47a6: mov dword ptr [esp + 0x1c], ecx
        if (!R.zf) { pc = 0x6b43b4; continue; } // 6b47aa: jne 0x6b43b4
        pc = 0x6b47b0; continue;
      case 0x6b47b0:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 6b47b0: test ebx, ebx
        if (R.zf) { pc = 0x6b4912; continue; } // 6b47b2: je 0x6b4912
        pc = 0x6b47b8; continue;
      case 0x6b47b8:
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6b47b8: mov ebp, dword ptr [esp + 0x14]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6b47bc: xor edi, edi
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 6b47be: xor ebx, ebx
        pc = 0x6b47c0; continue;
      case 0x6b47c0:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6b47c0: mov eax, dword ptr [0xae2364]
        R.eax = (((R.eax + R.edi + -0x10) | 0)) | 0; // 6b47c5: lea eax, [eax + edi - 0x10]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6b47c9: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 6b47cc: lea eax, [eax + ecx*2]
        R.ecx = (0xb74450) | 0; // 6b47cf: mov ecx, 0xb74450
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6b47d4: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 6b47d7: mov eax, dword ptr [0xae23bc]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 6b47dc: lea esi, [eax + edx*2]
        R.push((R.esi >>> 0)); // 6b47df: push esi
        R.call(0x7fffa0, { n: 1, thisEcx: true, calleeClean: true }); // 6b47e0: call 0x7fffa0
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 6b47e5: cmp ax, 0xffff
        if (R.zf) { pc = 0x6b480f; continue; } // 6b47e9: je 0x6b480f
        pc = 0x6b47eb; continue;
      case 0x6b47eb:
        R.push((R.esi >>> 0)); // 6b47eb: push esi
        R.ecx = (0xb74450) | 0; // 6b47ec: mov ecx, 0xb74450
        R.call(0x7fffa0, { n: 1, thisEcx: true, calleeClean: true }); // 6b47f1: call 0x7fffa0
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6b47f6: movsx ecx, ax
        R.sub(R.m.u32(((R.esp + R.ecx * 4 + 0x2c) | 0) >>> 0), (R.ebx >>> 0), 32); // 6b47f9: cmp dword ptr [esp + ecx*4 + 0x2c], ebx
        if (!R.zf) { pc = 0x6b480f; continue; } // 6b47fd: jne 0x6b480f
        pc = 0x6b47ff; continue;
      case 0x6b47ff:
        R.edx = (R.m.u32(((R.ebp + 0x34) | 0) >>> 0)) | 0; // 6b47ff: mov edx, dword ptr [ebp + 0x34]
        R.eax = (R.m.u32(((R.edx + 0x63) | 0) >>> 0)) | 0; // 6b4802: mov eax, dword ptr [edx + 0x63]
        R.push((R.eax >>> 0)); // 6b4805: push eax
        R.push((R.esi >>> 0)); // 6b4806: push esi
        R.call(0x71b1b0, { n: 2, thisEcx: false, calleeClean: false }); // 6b4807: call 0x71b1b0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6b480c: add esp, 8
        pc = 0x6b480f; continue;
      case 0x6b480f:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 6b480f: inc edi
        R.sub((R.edi >>> 0), 0x10, 32); // 6b4810: cmp edi, 0x10
        if (R.cL) { pc = 0x6b47c0; continue; } // 6b4813: jl 0x6b47c0
        pc = 0x6b4815; continue;
      case 0x6b4815:
        R.ecx = (0xb74450) | 0; // 6b4815: mov ecx, 0xb74450
        R.call(0x7fc7e0, { n: 0, thisEcx: true, calleeClean: false }); // 6b481a: call 0x7fc7e0
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 6b481f: xor esi, esi
        pc = 0x6b4821; continue;
      case 0x6b4821:
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6b4821: mov ecx, dword ptr [0xae2364]
        R.eax = (((R.ecx + R.esi + -0x10) | 0)) | 0; // 6b4827: lea eax, [ecx + esi - 0x10]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 6b482b: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6b4831: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 6b4834: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6b4837: lea eax, [eax + eax*4]
        R.edi = (((R.ecx + R.eax * 2) | 0)) | 0; // 6b483a: lea edi, [ecx + eax*2]
        R.push((R.edi >>> 0)); // 6b483d: push edi
        R.call(0x765480, { n: 0, thisEcx: false, calleeClean: false }); // 6b483e: call 0x765480
        R.push((R.edi >>> 0)); // 6b4843: push edi
        R.m.w32(((R.eax + 0xe2) | 0) >>> 0, (R.ebx >>> 0)); // 6b4844: mov dword ptr [eax + 0xe2], ebx
        R.call(0x765480, { n: 2, thisEcx: false, calleeClean: false }); // 6b484a: call 0x765480
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6b484f: add esp, 8
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 6b4852: inc esi
        R.sub((R.esi >>> 0), 0x10, 32); // 6b4853: cmp esi, 0x10
        R.m.w32(((R.eax + 0xe6) | 0) >>> 0, (R.ebx >>> 0)); // 6b4856: mov dword ptr [eax + 0xe6], ebx
        if (R.cL) { pc = 0x6b4821; continue; } // 6b485c: jl 0x6b4821
        pc = 0x6b485e; continue;
      case 0x6b485e:
        R.eax = (R.m.u32(((R.ebp + 0x21) | 0) >>> 0)) | 0; // 6b485e: mov eax, dword ptr [ebp + 0x21]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 6b4861: mov dword ptr [esp + 0x18], ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 6b4865: cmp eax, ebx
        if (R.cLE) { pc = 0x6b4912; continue; } // 6b4867: jle 0x6b4912
        pc = 0x6b486d; continue;
      case 0x6b486d:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 6b486d: xor ebx, ebx
        pc = 0x6b486f; continue;
      case 0x6b486f:
        R.ecx = (R.m.u32(((R.ebp + 0x19) | 0) >>> 0)) | 0; // 6b486f: mov ecx, dword ptr [ebp + 0x19]
        R.esi = ((R.ebx >>> 0)) | 0; // 6b4872: mov esi, ebx
        R.esi = (R.add((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 6b4874: add esi, ecx
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 6b4876: mov eax, dword ptr [esi + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b4879: test eax, eax
        if (R.zf) { pc = 0x6b48fb; continue; } // 6b487b: je 0x6b48fb
        pc = 0x6b487d; continue;
      case 0x6b487d:
        R.eax = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 6b487d: mov eax, dword ptr [esi + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b4880: test eax, eax
        if (R.zf) { pc = 0x6b48fb; continue; } // 6b4882: je 0x6b48fb
        pc = 0x6b4884; continue;
      case 0x6b4884:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x67) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b4884: mov al, byte ptr [esi + 0x67]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6b4887: cmp al, 2
        if (R.zf) { pc = 0x6b48ae; continue; } // 6b4889: je 0x6b48ae
        pc = 0x6b488b; continue;
      case 0x6b488b:
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 6b488b: cmp al, 8
        if (R.zf) { pc = 0x6b48ae; continue; } // 6b488d: je 0x6b48ae
        pc = 0x6b488f; continue;
      case 0x6b488f:
        R.ecx = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 6b488f: mov ecx, dword ptr [esi + 0x57]
        R.push(0xffffffff); // 6b4892: push -1
        R.call(0x6b98c0, { n: 1, thisEcx: true, calleeClean: true }); // 6b4894: call 0x6b98c0
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6b4899: cmp al, 2
        R.m.w8(((R.esi + 0x67) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6b489b: mov byte ptr [esi + 0x67], al
        if (R.zf) { pc = 0x6b48a4; continue; } // 6b489e: je 0x6b48a4
        pc = 0x6b48a0; continue;
      case 0x6b48a0:
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 6b48a0: cmp al, 8
        if (!R.zf) { pc = 0x6b48a7; continue; } // 6b48a2: jne 0x6b48a7
        pc = 0x6b48a4; continue;
      case 0x6b48a4:
        R.m.w32(((R.ebp + 0x25) | 0) >>> 0, R.incdec(R.m.u32(((R.ebp + 0x25) | 0) >>> 0), 1, 32)); // 6b48a4: inc dword ptr [ebp + 0x25]
        pc = 0x6b48a7; continue;
      case 0x6b48a7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x67) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b48a7: mov al, byte ptr [esi + 0x67]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6b48aa: cmp al, 2
        if (!R.zf) { pc = 0x6b488b; continue; } // 6b48ac: jne 0x6b488b
        pc = 0x6b48ae; continue;
      case 0x6b48ae:
        R.edx = (R.m.u32(((R.esi + 0x5f) | 0) >>> 0)) | 0; // 6b48ae: mov edx, dword ptr [esi + 0x5f]
        R.eax = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 6b48b1: mov eax, dword ptr [esi + 0x57]
        R.ecx = (R.m.u32(((0xb6b7c0) | 0) >>> 0)) | 0; // 6b48b4: mov ecx, dword ptr [0xb6b7c0]
        R.push((R.edx >>> 0)); // 6b48ba: push edx
        R.push((R.eax >>> 0)); // 6b48bb: push eax
        R.call(0x7293f0, { n: 2, thisEcx: true, calleeClean: true }); // 6b48bc: call 0x7293f0
        R.edi = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 6b48c1: mov edi, dword ptr [esi + 0x57]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6b48c4: test edi, edi
        if (R.zf) { pc = 0x6b48d8; continue; } // 6b48c6: je 0x6b48d8
        pc = 0x6b48c8; continue;
      case 0x6b48c8:
        R.ecx = ((R.edi >>> 0)) | 0; // 6b48c8: mov ecx, edi
        R.call(0x6b97a0, { n: 0, thisEcx: true, calleeClean: false }); // 6b48ca: call 0x6b97a0
        R.push((R.edi >>> 0)); // 6b48cf: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 6b48d0: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b48d5: add esp, 4
        pc = 0x6b48d8; continue;
      case 0x6b48d8:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6b48d8: xor edi, edi
        R.ecx = (((R.esi + 0x4) | 0)) | 0; // 6b48da: lea ecx, [esi + 4]
        R.m.w32(((R.esi + 0x57) | 0) >>> 0, (R.edi >>> 0)); // 6b48dd: mov dword ptr [esi + 0x57], edi
        R.push((R.ecx >>> 0)); // 6b48e0: push ecx
        R.ecx = (R.m.u32(((0xde2f70) | 0) >>> 0)) | 0; // 6b48e1: mov ecx, dword ptr [0xde2f70]
        R.call(0x90d6b0, { n: 1, thisEcx: true, calleeClean: true }); // 6b48e7: call 0x90d6b0
        R.eax = (R.m.u32(((R.esi + 0x5b) | 0) >>> 0)) | 0; // 6b48ec: mov eax, dword ptr [esi + 0x5b]
        R.push((R.eax >>> 0)); // 6b48ef: push eax
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 6b48f0: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b48f5: add esp, 4
        R.m.w32(((R.esi + 0x5b) | 0) >>> 0, (R.edi >>> 0)); // 6b48f8: mov dword ptr [esi + 0x5b], edi
        pc = 0x6b48fb; continue;
      case 0x6b48fb:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6b48fb: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.ebp + 0x21) | 0) >>> 0)) | 0; // 6b48ff: mov ecx, dword ptr [ebp + 0x21]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6b4902: inc eax
        R.ebx = (R.add((R.ebx >>> 0), 0x69, 32)) | 0; // 6b4903: add ebx, 0x69
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6b4906: cmp eax, ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6b4908: mov dword ptr [esp + 0x18], eax
        if (R.cL) { pc = 0x6b486f; continue; } // 6b490c: jl 0x6b486f
        pc = 0x6b4912; continue;
      case 0x6b4912:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6b4912: xor edi, edi
        R.m.w32(((0xb67a4c) | 0) >>> 0, 0x1); // 6b4914: mov dword ptr [0xb67a4c], 1
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 6b491e: mov dword ptr [esp + 0x20], edi
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 6b4922: mov dword ptr [0xb67a34], edi
        R.call(0x5e8160, { n: 0, thisEcx: false, calleeClean: false }); // 6b4928: call 0x5e8160
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6b492d: mov ebx, dword ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 6b4931: mov dword ptr [esp + 0x28], eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 6b4935: mov dword ptr [esp + 0x18], edi
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edi >>> 0)); // 6b4939: mov dword ptr [esp + 0x24], edi
        pc = 0x6b493d; continue;
      case 0x6b493d:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6b493d: mov edx, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.ebx + 0x21) | 0) >>> 0)) | 0; // 6b4941: mov eax, dword ptr [ebx + 0x21]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6b4944: cmp edx, eax
        if (!R.cL) { pc = 0x6b4e0b; continue; } // 6b4946: jge 0x6b4e0b
        pc = 0x6b494c; continue;
      case 0x6b494c:
        R.sub(R.m.u32(((0xdd7118) | 0) >>> 0), (R.edi >>> 0), 32); // 6b494c: cmp dword ptr [0xdd7118], edi
        if (R.zf) { pc = 0x6b49d2; continue; } // 6b4952: je 0x6b49d2
        pc = 0x6b4954; continue;
      case 0x6b4954:
        R.push(0x2); // 6b4954: push 2
        R.call(0x5e8170, { n: 1, thisEcx: false, calleeClean: false }); // 6b4956: call 0x5e8170
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b495b: add esp, 4
        R.call(0x68d520, { n: 0, thisEcx: false, calleeClean: false }); // 6b495e: call 0x68d520
        R.sub(R.m.u32(((0xb67a34) | 0) >>> 0), (R.edi >>> 0), 32); // 6b4963: cmp dword ptr [0xb67a34], edi
        if (R.zf) { pc = 0x6b49d2; continue; } // 6b4969: je 0x6b49d2
        pc = 0x6b496b; continue;
      case 0x6b496b:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6b496b: xor ecx, ecx
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 6b496d: xor esi, esi
        pc = 0x6b496f; continue;
      case 0x6b496f:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6b496f: mov eax, dword ptr [0xae2364]
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 6b4974: sub eax, esi
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6b4976: dec eax
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6b4977: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 6b497a: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 6b497d: mov edx, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6b4983: lea eax, [eax + eax*4]
        R.eax = (((R.edx + R.eax * 2) | 0)) | 0; // 6b4986: lea eax, [edx + eax*2]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b4989: mov dl, byte ptr [eax + 0x5f]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6b498c: test dl, dl
        if (R.zf) { pc = 0x6b49b8; continue; } // 6b498e: je 0x6b49b8
        pc = 0x6b4990; continue;
      case 0x6b4990:
        R.sub(R.m.u32(((R.eax + 0x39) | 0) >>> 0), (R.edi >>> 0), 32); // 6b4990: cmp dword ptr [eax + 0x39], edi
        if (!R.zf) { pc = 0x6b49a6; continue; } // 6b4993: jne 0x6b49a6
        pc = 0x6b4995; continue;
      case 0x6b4995:
        R.sub(R.m.u32(((R.eax + 0x24) | 0) >>> 0), (R.edi >>> 0), 32); // 6b4995: cmp dword ptr [eax + 0x24], edi
        if (!R.zf) { pc = 0x6b49a6; continue; } // 6b4998: jne 0x6b49a6
        pc = 0x6b499a; continue;
      case 0x6b499a:
        R.push((R.edi >>> 0)); // 6b499a: push edi
        R.push((R.eax >>> 0)); // 6b499b: push eax
        R.call(0x788010, { n: 2, thisEcx: false, calleeClean: false }); // 6b499c: call 0x788010
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6b49a1: add esp, 8
        pc = 0x6b49b3; continue; // 6b49a4: jmp 0x6b49b3
      case 0x6b49a6:
        R.push((R.edi >>> 0)); // 6b49a6: push edi
        R.push((R.edi >>> 0)); // 6b49a7: push edi
        R.push((R.edi >>> 0)); // 6b49a8: push edi
        R.push((R.edi >>> 0)); // 6b49a9: push edi
        R.push((R.eax >>> 0)); // 6b49aa: push eax
        R.call(0x4542f0, { n: 5, thisEcx: false, calleeClean: false }); // 6b49ab: call 0x4542f0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6b49b0: add esp, 0x14
        pc = 0x6b49b3; continue;
      case 0x6b49b3:
        R.ecx = (0x1) | 0; // 6b49b3: mov ecx, 1
        pc = 0x6b49b8; continue;
      case 0x6b49b8:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 6b49b8: inc esi
        R.sub((R.esi >>> 0), 0x10, 32); // 6b49b9: cmp esi, 0x10
        if (R.cL) { pc = 0x6b496f; continue; } // 6b49bc: jl 0x6b496f
        pc = 0x6b49be; continue;
      case 0x6b49be:
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 6b49be: cmp ecx, edi
        if (R.zf) { pc = 0x6b49cc; continue; } // 6b49c0: je 0x6b49cc
        pc = 0x6b49c2; continue;
      case 0x6b49c2:
        R.ecx = (0xb74450) | 0; // 6b49c2: mov ecx, 0xb74450
        R.call(0x7fc7e0, { n: 0, thisEcx: true, calleeClean: false }); // 6b49c7: call 0x7fc7e0
        pc = 0x6b49cc; continue;
      case 0x6b49cc:
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 6b49cc: mov dword ptr [0xb67a34], edi
        pc = 0x6b49d2; continue;
      case 0x6b49d2:
        R.esi = (R.m.u32(((R.ebx + 0x19) | 0) >>> 0)) | 0; // 6b49d2: mov esi, dword ptr [ebx + 0x19]
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6b49d5: mov edx, dword ptr [esp + 0x24]
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 6b49d9: add esi, edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x47) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b49db: mov al, byte ptr [esi + 0x47]
        R.sub(((R.eax >>> 0) & 0xff), 0xfe, 8); // 6b49de: cmp al, 0xfe
        if (R.zf) { pc = 0x6b4dd6; continue; } // 6b49e0: je 0x6b4dd6
        pc = 0x6b49e6; continue;
      case 0x6b49e6:
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6b49e6: cmp al, 0xff
        if (!R.zf) { pc = 0x6b4dd6; continue; } // 6b49e8: jne 0x6b4dd6
        pc = 0x6b49ee; continue;
      case 0x6b49ee:
        R.eax = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 6b49ee: mov eax, dword ptr [esi + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b49f1: test eax, eax
        if (!R.zf) { pc = 0x6b4dd6; continue; } // 6b49f3: jne 0x6b4dd6
        pc = 0x6b49f9; continue;
      case 0x6b49f9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b49f9: mov al, byte ptr [esi + 0x44]
        R.ecx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 6b49fc: mov ecx, dword ptr [esi + 0x20]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6b49ff: xor edi, edi
        R.push((R.edi >>> 0)); // 6b4a01: push edi
        R.push((R.edi >>> 0)); // 6b4a02: push edi
        R.push((R.eax >>> 0)); // 6b4a03: push eax
        R.push((R.edi >>> 0)); // 6b4a04: push edi
        R.push((R.ecx >>> 0)); // 6b4a05: push ecx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6b4a06: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6b4a0b: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b4a0e: test eax, eax
        if (!R.zf) { pc = 0x6b4a29; continue; } // 6b4a10: jne 0x6b4a29
        pc = 0x6b4a12; continue;
      case 0x6b4a12:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x45) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b4a12: mov dl, byte ptr [esi + 0x45]
        R.eax = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 6b4a15: mov eax, dword ptr [esi + 0x24]
        R.push((R.edi >>> 0)); // 6b4a18: push edi
        R.push((R.edi >>> 0)); // 6b4a19: push edi
        R.push((R.edx >>> 0)); // 6b4a1a: push edx
        R.push((R.edi >>> 0)); // 6b4a1b: push edi
        R.push((R.eax >>> 0)); // 6b4a1c: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6b4a1d: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6b4a22: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b4a25: test eax, eax
        if (R.zf) { pc = 0x6b4a36; continue; } // 6b4a27: je 0x6b4a36
        pc = 0x6b4a29; continue;
      case 0x6b4a29:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0xa5a390) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b4a29: mov al, byte ptr [0xa5a390]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b4a2e: test al, al
        if (!R.zf) { pc = 0x6b4df5; continue; } // 6b4a30: jne 0x6b4df5
        pc = 0x6b4a36; continue;
      case 0x6b4a36:
        R.ecx = (R.m.u32(((0xde2f70) | 0) >>> 0)) | 0; // 6b4a36: mov ecx, dword ptr [0xde2f70]
        R.ebx = (((R.esi + 0x4) | 0)) | 0; // 6b4a3c: lea ebx, [esi + 4]
        R.push((R.edi >>> 0)); // 6b4a3f: push edi
        R.push(0xfffffffe); // 6b4a40: push -2
        R.push((R.ebx >>> 0)); // 6b4a42: push ebx
        R.call(0x90d2f0, { n: 3, thisEcx: true, calleeClean: true }); // 6b4a43: call 0x90d2f0
        R.push(0xf63b); // 6b4a48: push 0xf63b
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 6b4a4d: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b4a52: add esp, 4
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 6b4a55: mov dword ptr [esp + 0x1c], eax
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6b4a59: cmp eax, edi
        R.m.w32(((R.esp + 0x874) | 0) >>> 0, (R.edi >>> 0)); // 6b4a5b: mov dword ptr [esp + 0x874], edi
        if (R.zf) { pc = 0x6b4a6d; continue; } // 6b4a62: je 0x6b4a6d
        pc = 0x6b4a64; continue;
      case 0x6b4a64:
        R.ecx = ((R.eax >>> 0)) | 0; // 6b4a64: mov ecx, eax
        R.call(0x6b7e50, { n: 0, thisEcx: true, calleeClean: false }); // 6b4a66: call 0x6b7e50
        pc = 0x6b4a6f; continue; // 6b4a6b: jmp 0x6b4a6f
      case 0x6b4a6d:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b4a6d: xor eax, eax
        pc = 0x6b4a6f; continue;
      case 0x6b4a6f:
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6b4a6f: cmp eax, edi
        R.m.w32(((R.esp + 0x874) | 0) >>> 0, 0xffffffff); // 6b4a71: mov dword ptr [esp + 0x874], 0xffffffff
        R.m.w32(((R.esi + 0x57) | 0) >>> 0, (R.eax >>> 0)); // 6b4a7c: mov dword ptr [esi + 0x57], eax
        if (!R.zf) { pc = 0x6b4ae2; continue; } // 6b4a7f: jne 0x6b4ae2
        pc = 0x6b4a81; continue;
      case 0x6b4a81:
        R.ecx = (((R.esp + 0x66c) | 0)) | 0; // 6b4a81: lea ecx, [esp + 0x66c]
        R.edx = (((R.esp + 0x6c) | 0)) | 0; // 6b4a88: lea edx, [esp + 0x6c]
        R.push((R.ecx >>> 0)); // 6b4a8c: push ecx
        R.push((R.edx >>> 0)); // 6b4a8d: push edx
        R.push((R.edi >>> 0)); // 6b4a8e: push edi
        R.push((R.edi >>> 0)); // 6b4a8f: push edi
        R.push(0xa15708); // 6b4a90: push 0xa15708
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6b4a95: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6b4a9a: add esp, 0x14
        R.eax = (((R.esp + 0x66c) | 0)) | 0; // 6b4a9d: lea eax, [esp + 0x66c]
        R.ecx = (((R.esp + 0x6c) | 0)) | 0; // 6b4aa4: lea ecx, [esp + 0x6c]
        R.push(0x39d); // 6b4aa8: push 0x39d
        R.push((R.eax >>> 0)); // 6b4aad: push eax
        R.push((R.ecx >>> 0)); // 6b4aae: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6b4aaf: call 0x90d130
        R.push((R.eax >>> 0)); // 6b4ab4: push eax
        R.push(0x9870e8); // 6b4ab5: push 0x9870e8
        R.push(0xae24d0); // 6b4aba: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6b4abf: call 0x944c9f
        R.push((R.edi >>> 0)); // 6b4ac4: push edi
        R.push(0xae24d0); // 6b4ac5: push 0xae24d0
        R.push(0x9870e0); // 6b4aca: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6b4acf: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6b4ad4: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 6b4ad7: mov dword ptr [0xb67a34], edi
        pc = 0x6b4dd6; continue; // 6b4add: jmp 0x6b4dd6
      case 0x6b4ae2:
        R.push((R.ebx >>> 0)); // 6b4ae2: push ebx
        R.call(0x6b66a0, { n: 1, thisEcx: false, calleeClean: false }); // 6b4ae3: call 0x6b66a0
        R.ecx = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 6b4ae8: mov ecx, dword ptr [esi + 0x57]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b4aeb: add esp, 4
        R.push((R.edi >>> 0)); // 6b4aee: push edi
        R.push((R.edi >>> 0)); // 6b4aef: push edi
        R.push((R.eax >>> 0)); // 6b4af0: push eax
        R.push((R.ebx >>> 0)); // 6b4af1: push ebx
        R.call(0x6b7f20, { n: 4, thisEcx: true, calleeClean: true }); // 6b4af2: call 0x6b7f20
        R.edx = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 6b4af7: mov edx, dword ptr [esi + 0x57]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x67) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b4afa: mov al, byte ptr [esi + 0x67]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6b4afd: cmp al, 2
        R.ebp = (((R.m.u8(((R.edx) | 0) >>> 0)) << 24 >> 24)) | 0; // 6b4aff: movsx ebp, byte ptr [edx]
        if (R.zf) { pc = 0x6b4b2b; continue; } // 6b4b02: je 0x6b4b2b
        pc = 0x6b4b04; continue;
      case 0x6b4b04:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6b4b04: mov edi, dword ptr [esp + 0x14]
        pc = 0x6b4b08; continue;
      case 0x6b4b08:
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 6b4b08: cmp al, 8
        if (R.zf) { pc = 0x6b4b2b; continue; } // 6b4b0a: je 0x6b4b2b
        pc = 0x6b4b0c; continue;
      case 0x6b4b0c:
        R.ecx = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 6b4b0c: mov ecx, dword ptr [esi + 0x57]
        R.push(0xffffffff); // 6b4b0f: push -1
        R.call(0x6b98c0, { n: 1, thisEcx: true, calleeClean: true }); // 6b4b11: call 0x6b98c0
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6b4b16: cmp al, 2
        R.m.w8(((R.esi + 0x67) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6b4b18: mov byte ptr [esi + 0x67], al
        if (R.zf) { pc = 0x6b4b21; continue; } // 6b4b1b: je 0x6b4b21
        pc = 0x6b4b1d; continue;
      case 0x6b4b1d:
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 6b4b1d: cmp al, 8
        if (!R.zf) { pc = 0x6b4b24; continue; } // 6b4b1f: jne 0x6b4b24
        pc = 0x6b4b21; continue;
      case 0x6b4b21:
        R.m.w32(((R.edi + 0x25) | 0) >>> 0, R.incdec(R.m.u32(((R.edi + 0x25) | 0) >>> 0), 1, 32)); // 6b4b21: inc dword ptr [edi + 0x25]
        pc = 0x6b4b24; continue;
      case 0x6b4b24:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x67) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b4b24: mov al, byte ptr [esi + 0x67]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6b4b27: cmp al, 2
        if (!R.zf) { pc = 0x6b4b08; continue; } // 6b4b29: jne 0x6b4b08
        pc = 0x6b4b2b; continue;
      case 0x6b4b2b:
        R.push(0xd7a); // 6b4b2b: push 0xd7a
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 6b4b30: call 0x944cf1
        R.edi = ((R.eax >>> 0)) | 0; // 6b4b35: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b4b37: add esp, 4
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 6b4b3a: mov dword ptr [esp + 0x1c], edi
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6b4b3e: test edi, edi
        R.m.w32(((R.esp + 0x874) | 0) >>> 0, 0x1); // 6b4b40: mov dword ptr [esp + 0x874], 1
        if (R.zf) { pc = 0x6b4b6e; continue; } // 6b4b4b: je 0x6b4b6e
        pc = 0x6b4b4d; continue;
      case 0x6b4b4d:
        R.push(0x453c10); // 6b4b4d: push 0x453c10
        R.push(0x453c30); // 6b4b52: push 0x453c30
        R.push(0x2); // 6b4b57: push 2
        R.eax = (((R.edi + 0x11f) | 0)) | 0; // 6b4b59: lea eax, [edi + 0x11f]
        R.push(0x625); // 6b4b5f: push 0x625
        R.push((R.eax >>> 0)); // 6b4b64: push eax
        R.call(0x9463af, { n: 5, thisEcx: false, calleeClean: true }); // 6b4b65: call 0x9463af
        R.eax = ((R.edi >>> 0)) | 0; // 6b4b6a: mov eax, edi
        pc = 0x6b4b70; continue; // 6b4b6c: jmp 0x6b4b70
      case 0x6b4b6e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b4b6e: xor eax, eax
        pc = 0x6b4b70; continue;
      case 0x6b4b70:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b4b70: test eax, eax
        R.m.w32(((R.esp + 0x874) | 0) >>> 0, 0xffffffff); // 6b4b72: mov dword ptr [esp + 0x874], 0xffffffff
        R.m.w32(((R.esi + 0x5f) | 0) >>> 0, (R.eax >>> 0)); // 6b4b7d: mov dword ptr [esi + 0x5f], eax
        if (!R.zf) { pc = 0x6b4bee; continue; } // 6b4b80: jne 0x6b4bee
        pc = 0x6b4b82; continue;
      case 0x6b4b82:
        R.ecx = (((R.esp + 0x16c) | 0)) | 0; // 6b4b82: lea ecx, [esp + 0x16c]
        R.edx = (((R.esp + 0x36c) | 0)) | 0; // 6b4b89: lea edx, [esp + 0x36c]
        R.push((R.ecx >>> 0)); // 6b4b90: push ecx
        R.push((R.edx >>> 0)); // 6b4b91: push edx
        R.push((R.eax >>> 0)); // 6b4b92: push eax
        R.push((R.eax >>> 0)); // 6b4b93: push eax
        R.push(0xa15708); // 6b4b94: push 0xa15708
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6b4b99: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6b4b9e: add esp, 0x14
        R.eax = (((R.esp + 0x16c) | 0)) | 0; // 6b4ba1: lea eax, [esp + 0x16c]
        R.ecx = (((R.esp + 0x36c) | 0)) | 0; // 6b4ba8: lea ecx, [esp + 0x36c]
        R.push(0x3b5); // 6b4baf: push 0x3b5
        R.push((R.eax >>> 0)); // 6b4bb4: push eax
        R.push((R.ecx >>> 0)); // 6b4bb5: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6b4bb6: call 0x90d130
        R.push((R.eax >>> 0)); // 6b4bbb: push eax
        R.push(0x9870e8); // 6b4bbc: push 0x9870e8
        R.push(0xae24d0); // 6b4bc1: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6b4bc6: call 0x944c9f
        R.push(0x0); // 6b4bcb: push 0
        R.push(0xae24d0); // 6b4bcd: push 0xae24d0
        R.push(0x9870e0); // 6b4bd2: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6b4bd7: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6b4bdc: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 6b4bdf: mov dword ptr [0xb67a34], 0
        pc = 0x6b4dd6; continue; // 6b4be9: jmp 0x6b4dd6
      case 0x6b4bee:
        R.edx = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 6b4bee: mov edx, dword ptr [esi + 0x57]
        R.ecx = (R.m.u32(((0xb6b7c0) | 0) >>> 0)) | 0; // 6b4bf1: mov ecx, dword ptr [0xb6b7c0]
        R.push((R.eax >>> 0)); // 6b4bf7: push eax
        R.push((R.edx >>> 0)); // 6b4bf8: push edx
        R.call(0x7293f0, { n: 2, thisEcx: true, calleeClean: true }); // 6b4bf9: call 0x7293f0
        R.edi = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 6b4bfe: mov edi, dword ptr [esi + 0x57]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6b4c01: test edi, edi
        if (R.zf) { pc = 0x6b4c15; continue; } // 6b4c03: je 0x6b4c15
        pc = 0x6b4c05; continue;
      case 0x6b4c05:
        R.ecx = ((R.edi >>> 0)) | 0; // 6b4c05: mov ecx, edi
        R.call(0x6b97a0, { n: 0, thisEcx: true, calleeClean: false }); // 6b4c07: call 0x6b97a0
        R.push((R.edi >>> 0)); // 6b4c0c: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 6b4c0d: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b4c12: add esp, 4
        pc = 0x6b4c15; continue;
      case 0x6b4c15:
        R.m.w32(((R.esi + 0x57) | 0) >>> 0, 0x0); // 6b4c15: mov dword ptr [esi + 0x57], 0
        R.ecx = (R.m.u32(((0xde2f70) | 0) >>> 0)) | 0; // 6b4c1c: mov ecx, dword ptr [0xde2f70]
        R.push((R.ebx >>> 0)); // 6b4c22: push ebx
        R.call(0x90d6b0, { n: 1, thisEcx: true, calleeClean: true }); // 6b4c23: call 0x90d6b0
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6b4c28: test ebp, ebp
        if (!R.zf) { pc = 0x6b4dd6; continue; } // 6b4c2a: jne 0x6b4dd6
        pc = 0x6b4c30; continue;
      case 0x6b4c30:
        R.ecx = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 6b4c30: mov ecx, dword ptr [esi + 0x18]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6b4c33: test ecx, ecx
        if (R.zf) { pc = 0x6b4d18; continue; } // 6b4c35: je 0x6b4d18
        pc = 0x6b4c3b; continue;
      case 0x6b4c3b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b4c3b: mov al, byte ptr [esi + 0x4b]
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6b4c3e: mov byte ptr [esp + 0x12], al
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6b4c42: cmp al, 0xff
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6b4c44: mov eax, dword ptr [esp + 0x14]
        R.edi = (R.m.u32(((R.eax + 0x21) | 0) >>> 0)) | 0; // 6b4c48: mov edi, dword ptr [eax + 0x21]
        if (R.cLE) { pc = 0x6b4cc7; continue; } // 6b4c4b: jle 0x6b4cc7
        pc = 0x6b4c4d; continue;
      case 0x6b4c4d:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6b4c4d: test edi, edi
        if (R.zf) { pc = 0x6b4c66; continue; } // 6b4c4f: je 0x6b4c66
        pc = 0x6b4c51; continue;
      case 0x6b4c51:
        R.eax = (R.m.u32(((R.eax + 0x25) | 0) >>> 0)) | 0; // 6b4c51: mov eax, dword ptr [eax + 0x25]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6b4c54: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6b4c57: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 6b4c5a: shl eax, 2
        R.edx = R.eax < 0 ? -1 : 0; // 6b4c5d: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.edi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 6b4c5e: idiv edi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 6b4c60: mov dword ptr [esp + 0x20], eax
        pc = 0x6b4c6e; continue; // 6b4c64: jmp 0x6b4c6e
      case 0x6b4c66:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 6b4c66: mov dword ptr [esp + 0x20], 0
        pc = 0x6b4c6e; continue;
      case 0x6b4c6e:
        R.ebx = (((R.m.u8(((R.ecx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6b4c6e: movsx ebx, byte ptr [ecx + 0x37]
        R.edx = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 6b4c72: mov edx, dword ptr [esi + 0x24]
        R.edi = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 6b4c75: mov edi, dword ptr [esi + 0x20]
        R.esi = (((R.m.u8(((R.esi + 0x4c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6b4c78: movsx esi, byte ptr [esi + 0x4c]
        R.ebp = (((R.m.u8(((R.edx + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6b4c7c: movsx ebp, byte ptr [edx + 0x52]
        R.eax = (((R.m.u8(((R.edi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6b4c80: movsx eax, byte ptr [edi + 0x52]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 6b4c84: mov dword ptr [esp + 0x1c], ebx
        R.push(0xa15850); // 6b4c88: push 0xa15850
        R.ebx = (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) << 24 >> 24)) | 0; // 6b4c8d: movsx ebx, byte ptr [esp + 0x24]
        R.push((R.ebx >>> 0)); // 6b4c92: push ebx
        R.edx = (R.add((R.edx >>> 0), 0x38, 32)) | 0; // 6b4c93: add edx, 0x38
        R.push((R.esi >>> 0)); // 6b4c96: push esi
        R.push((R.edx >>> 0)); // 6b4c97: push edx
        R.edx = (((R.m.u8(((R.esp + 0x22) | 0) >>> 0)) << 24 >> 24)) | 0; // 6b4c98: movsx edx, byte ptr [esp + 0x22]
        pc = 0x6b4c9d; continue;
      case 0x6b4c9d:
        R.edi = (R.add((R.edi >>> 0), 0x38, 32)) | 0; // 6b4c9d: add edi, 0x38
        R.push((R.edx >>> 0)); // 6b4ca0: push edx
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 6b4ca1: add ecx, 4
        R.push((R.edi >>> 0)); // 6b4ca4: push edi
        R.push((R.ecx >>> 0)); // 6b4ca5: push ecx
        R.push((R.ebp >>> 0)); // 6b4ca6: push ebp
        R.push((R.ebp >>> 0)); // 6b4ca7: push ebp
        R.push((R.eax >>> 0)); // 6b4ca8: push eax
        R.push((R.eax >>> 0)); // 6b4ca9: push eax
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 6b4caa: mov eax, dword ptr [esp + 0x48]
        R.push((R.eax >>> 0)); // 6b4cae: push eax
        R.push((R.eax >>> 0)); // 6b4caf: push eax
        R.push(0xa157b4); // 6b4cb0: push 0xa157b4
        R.push(0xde1f64); // 6b4cb5: push 0xde1f64
        R.call(0x66f4e0, { n: 15, thisEcx: false, calleeClean: false }); // 6b4cba: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x3c, 32)) | 0; // 6b4cbf: add esp, 0x3c
        pc = 0x6b4db9; continue; // 6b4cc2: jmp 0x6b4db9
      case 0x6b4cc7:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6b4cc7: test edi, edi
        if (R.zf) { pc = 0x6b4ce0; continue; } // 6b4cc9: je 0x6b4ce0
        pc = 0x6b4ccb; continue;
      case 0x6b4ccb:
        R.eax = (R.m.u32(((R.eax + 0x25) | 0) >>> 0)) | 0; // 6b4ccb: mov eax, dword ptr [eax + 0x25]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6b4cce: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6b4cd1: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 6b4cd4: shl eax, 2
        R.edx = R.eax < 0 ? -1 : 0; // 6b4cd7: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.edi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 6b4cd8: idiv edi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 6b4cda: mov dword ptr [esp + 0x20], eax
        pc = 0x6b4ce8; continue; // 6b4cde: jmp 0x6b4ce8
      case 0x6b4ce0:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 6b4ce0: mov dword ptr [esp + 0x20], 0
        pc = 0x6b4ce8; continue;
      case 0x6b4ce8:
        R.ebx = (((R.m.u8(((R.ecx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 6b4ce8: movsx ebx, byte ptr [ecx + 0x37]
        R.edx = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 6b4cec: mov edx, dword ptr [esi + 0x24]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 6b4cef: mov dword ptr [esp + 0x1c], ebx
        R.ebx = (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) << 24 >> 24)) | 0; // 6b4cf3: movsx ebx, byte ptr [esp + 0x20]
        R.ebp = (((R.m.u8(((R.edx + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6b4cf8: movsx ebp, byte ptr [edx + 0x52]
        R.edi = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 6b4cfc: mov edi, dword ptr [esi + 0x20]
        R.push(0xa15850); // 6b4cff: push 0xa15850
        R.push((R.ebx >>> 0)); // 6b4d04: push ebx
        R.edx = (R.add((R.edx >>> 0), 0x38, 32)) | 0; // 6b4d05: add edx, 0x38
        R.ebx = (((R.m.u8(((R.esi + 0x48) | 0) >>> 0)) << 24 >> 24)) | 0; // 6b4d08: movsx ebx, byte ptr [esi + 0x48]
        R.eax = (((R.m.u8(((R.edi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6b4d0c: movsx eax, byte ptr [edi + 0x52]
        R.push((R.ebx >>> 0)); // 6b4d10: push ebx
        R.push((R.edx >>> 0)); // 6b4d11: push edx
        R.edx = (((R.m.u8(((R.esi + 0x47) | 0) >>> 0)) << 24 >> 24)) | 0; // 6b4d12: movsx edx, byte ptr [esi + 0x47]
        pc = 0x6b4c9d; continue; // 6b4d16: jmp 0x6b4c9d
      case 0x6b4d18:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b4d18: mov bl, byte ptr [esi + 0x4b]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6b4d1b: mov eax, dword ptr [esp + 0x14]
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 6b4d1f: cmp bl, 0xff
        R.ecx = (R.m.u32(((R.eax + 0x21) | 0) >>> 0)) | 0; // 6b4d22: mov ecx, dword ptr [eax + 0x21]
        if (R.cLE) { pc = 0x6b4d63; continue; } // 6b4d25: jle 0x6b4d63
        pc = 0x6b4d27; continue;
      case 0x6b4d27:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6b4d27: test ecx, ecx
        if (R.zf) { pc = 0x6b4d3c; continue; } // 6b4d29: je 0x6b4d3c
        pc = 0x6b4d2b; continue;
      case 0x6b4d2b:
        R.eax = (R.m.u32(((R.eax + 0x25) | 0) >>> 0)) | 0; // 6b4d2b: mov eax, dword ptr [eax + 0x25]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6b4d2e: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6b4d31: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 6b4d34: shl eax, 2
        R.edx = R.eax < 0 ? -1 : 0; // 6b4d37: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 6b4d38: idiv ecx
        pc = 0x6b4d3e; continue; // 6b4d3a: jmp 0x6b4d3e
      case 0x6b4d3c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b4d3c: xor eax, eax
        pc = 0x6b4d3e; continue;
      case 0x6b4d3e:
        R.ecx = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 6b4d3e: mov ecx, dword ptr [esi + 0x24]
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 6b4d41: mov edx, dword ptr [esi + 0x20]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6b4d44: movsx eax, al
        R.edi = (((R.m.u8(((R.ecx + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6b4d47: movsx edi, byte ptr [ecx + 0x52]
        R.ebp = (((R.m.u8(((R.edx + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6b4d4b: movsx ebp, byte ptr [edx + 0x52]
        R.push(0xa15850); // 6b4d4f: push 0xa15850
        R.push((R.eax >>> 0)); // 6b4d54: push eax
        R.eax = (((R.m.u8(((R.esi + 0x4c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6b4d55: movsx eax, byte ptr [esi + 0x4c]
        R.ecx = (R.add((R.ecx >>> 0), 0x38, 32)) | 0; // 6b4d59: add ecx, 0x38
        R.push((R.eax >>> 0)); // 6b4d5c: push eax
        R.push((R.ecx >>> 0)); // 6b4d5d: push ecx
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6b4d5e: movsx ecx, bl
        pc = 0x6b4d9e; continue; // 6b4d61: jmp 0x6b4d9e
      case 0x6b4d63:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6b4d63: test ecx, ecx
        if (R.zf) { pc = 0x6b4d78; continue; } // 6b4d65: je 0x6b4d78
        pc = 0x6b4d67; continue;
      case 0x6b4d67:
        R.eax = (R.m.u32(((R.eax + 0x25) | 0) >>> 0)) | 0; // 6b4d67: mov eax, dword ptr [eax + 0x25]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6b4d6a: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6b4d6d: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 6b4d70: shl eax, 2
        R.edx = R.eax < 0 ? -1 : 0; // 6b4d73: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 6b4d74: idiv ecx
        pc = 0x6b4d7a; continue; // 6b4d76: jmp 0x6b4d7a
      case 0x6b4d78:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b4d78: xor eax, eax
        pc = 0x6b4d7a; continue;
      case 0x6b4d7a:
        R.ecx = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 6b4d7a: mov ecx, dword ptr [esi + 0x24]
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 6b4d7d: mov edx, dword ptr [esi + 0x20]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6b4d80: movsx eax, al
        R.edi = (((R.m.u8(((R.ecx + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6b4d83: movsx edi, byte ptr [ecx + 0x52]
        R.ebp = (((R.m.u8(((R.edx + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 6b4d87: movsx ebp, byte ptr [edx + 0x52]
        R.push(0xa15850); // 6b4d8b: push 0xa15850
        R.push((R.eax >>> 0)); // 6b4d90: push eax
        R.eax = (((R.m.u8(((R.esi + 0x48) | 0) >>> 0)) << 24 >> 24)) | 0; // 6b4d91: movsx eax, byte ptr [esi + 0x48]
        R.ecx = (R.add((R.ecx >>> 0), 0x38, 32)) | 0; // 6b4d95: add ecx, 0x38
        R.push((R.eax >>> 0)); // 6b4d98: push eax
        R.push((R.ecx >>> 0)); // 6b4d99: push ecx
        R.ecx = (((R.m.u8(((R.esi + 0x47) | 0) >>> 0)) << 24 >> 24)) | 0; // 6b4d9a: movsx ecx, byte ptr [esi + 0x47]
        pc = 0x6b4d9e; continue;
      case 0x6b4d9e:
        R.edx = (R.add((R.edx >>> 0), 0x38, 32)) | 0; // 6b4d9e: add edx, 0x38
        R.push((R.ecx >>> 0)); // 6b4da1: push ecx
        R.push((R.edx >>> 0)); // 6b4da2: push edx
        R.push((R.edi >>> 0)); // 6b4da3: push edi
        R.push((R.edi >>> 0)); // 6b4da4: push edi
        R.push((R.ebp >>> 0)); // 6b4da5: push ebp
        R.push((R.ebp >>> 0)); // 6b4da6: push ebp
        R.push(0xa15734); // 6b4da7: push 0xa15734
        R.push(0xde1f64); // 6b4dac: push 0xde1f64
        R.call(0x66f4e0, { n: 12, thisEcx: false, calleeClean: false }); // 6b4db1: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x30, 32)) | 0; // 6b4db6: add esp, 0x30
        pc = 0x6b4db9; continue;
      case 0x6b4db9:
        R.push(0xffffffff); // 6b4db9: push -1
        R.push(0x0); // 6b4dbb: push 0
        R.push(0xffffffff); // 6b4dbd: push -1
        R.push(0xde1f64); // 6b4dbf: push 0xde1f64
        R.ecx = (0xb74450) | 0; // 6b4dc4: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 6b4dc9: call 0x802f80
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x1); // 6b4dce: mov dword ptr [esp + 0x20], 1
        pc = 0x6b4dd6; continue;
      case 0x6b4dd6:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6b4dd6: mov ecx, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6b4dda: mov eax, dword ptr [esp + 0x24]
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6b4dde: mov ebx, dword ptr [esp + 0x14]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 6b4de2: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x69, 32)) | 0; // 6b4de3: add eax, 0x69
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 6b4de6: mov dword ptr [esp + 0x18], ecx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 6b4dea: mov dword ptr [esp + 0x24], eax
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6b4dee: xor edi, edi
        pc = 0x6b493d; continue; // 6b4df0: jmp 0x6b493d
      case 0x6b4df5:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6b4df5: mov ecx, dword ptr [esp + 0x14]
        R.push(0x1); // 6b4df9: push 1
        R.call(0x6b5ce0, { n: 1, thisEcx: true, calleeClean: true }); // 6b4dfb: call 0x6b5ce0
        R.m.w32(((0xb67a4c) | 0) >>> 0, (R.edi >>> 0)); // 6b4e00: mov dword ptr [0xb67a4c], edi
        pc = 0x6b4383; continue; // 6b4e06: jmp 0x6b4383
      case 0x6b4e0b:
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6b4e0b: mov edx, dword ptr [esp + 0x28]
        R.push((R.edx >>> 0)); // 6b4e0f: push edx
        R.call(0x5e8170, { n: 1, thisEcx: false, calleeClean: false }); // 6b4e10: call 0x5e8170
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6b4e15: mov edi, dword ptr [esp + 0x18]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b4e19: add esp, 4
        R.ecx = ((R.edi >>> 0)) | 0; // 6b4e1c: mov ecx, edi
        R.push(0x1); // 6b4e1e: push 1
        R.call(0x6b5ce0, { n: 1, thisEcx: true, calleeClean: true }); // 6b4e20: call 0x6b5ce0
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 6b4e25: xor ebx, ebx
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6b4e27: xor ebp, ebp
        R.m.w32(((0xb67a4c) | 0) >>> 0, (R.ebx >>> 0)); // 6b4e29: mov dword ptr [0xb67a4c], ebx
        R.eax = (R.m.u32(((R.edi + 0x21) | 0) >>> 0)) | 0; // 6b4e2f: mov eax, dword ptr [edi + 0x21]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 6b4e32: cmp eax, ebx
        if (R.cLE) { pc = 0x6b4fe0; continue; } // 6b4e34: jle 0x6b4fe0
        pc = 0x6b4e3a; continue;
      case 0x6b4e3a:
        R.ecx = (R.m.u32(((R.edi + 0x19) | 0) >>> 0)) | 0; // 6b4e3a: mov ecx, dword ptr [edi + 0x19]
        R.esi = ((R.ebx >>> 0)) | 0; // 6b4e3d: mov esi, ebx
        R.esi = (R.add((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 6b4e3f: add esi, ecx
        R.sub(R.m.u8(((R.esi + 0x47) | 0) >>> 0), 0xfe, 8); // 6b4e41: cmp byte ptr [esi + 0x47], 0xfe
        if (R.zf) { pc = 0x6b4fd1; continue; } // 6b4e45: je 0x6b4fd1
        pc = 0x6b4e4b; continue;
      case 0x6b4e4b:
        R.eax = (R.m.u32(((R.esi + 0x5f) | 0) >>> 0)) | 0; // 6b4e4b: mov eax, dword ptr [esi + 0x5f]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b4e4e: test eax, eax
        if (!R.zf) { pc = 0x6b4ec0; continue; } // 6b4e50: jne 0x6b4ec0
        pc = 0x6b4e52; continue;
      case 0x6b4e52:
        R.eax = (((R.esp + 0x56c) | 0)) | 0; // 6b4e52: lea eax, [esp + 0x56c]
        R.ecx = (((R.esp + 0x76c) | 0)) | 0; // 6b4e59: lea ecx, [esp + 0x76c]
        R.push((R.eax >>> 0)); // 6b4e60: push eax
        R.push((R.ecx >>> 0)); // 6b4e61: push ecx
        R.push(0x0); // 6b4e62: push 0
        R.push(0x0); // 6b4e64: push 0
        R.push(0xa15708); // 6b4e66: push 0xa15708
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6b4e6b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6b4e70: add esp, 0x14
        R.edx = (((R.esp + 0x56c) | 0)) | 0; // 6b4e73: lea edx, [esp + 0x56c]
        R.eax = (((R.esp + 0x76c) | 0)) | 0; // 6b4e7a: lea eax, [esp + 0x76c]
        R.push(0x3fb); // 6b4e81: push 0x3fb
        R.push((R.edx >>> 0)); // 6b4e86: push edx
        R.push((R.eax >>> 0)); // 6b4e87: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6b4e88: call 0x90d130
        R.push((R.eax >>> 0)); // 6b4e8d: push eax
        R.push(0x9870e8); // 6b4e8e: push 0x9870e8
        R.push(0xae24d0); // 6b4e93: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6b4e98: call 0x944c9f
        R.push(0x0); // 6b4e9d: push 0
        R.push(0xae24d0); // 6b4e9f: push 0xae24d0
        R.push(0x9870e0); // 6b4ea4: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6b4ea9: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6b4eae: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 6b4eb1: mov dword ptr [0xb67a34], 0
        pc = 0x6b4fd1; continue; // 6b4ebb: jmp 0x6b4fd1
      case 0x6b4ec0:
        R.push((R.esi >>> 0)); // 6b4ec0: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 6b4ec1: mov ecx, edi
        R.call(0x6b5f00, { n: 1, thisEcx: false, calleeClean: true }); // 6b4ec3: call 0x6b5f00
        R.ecx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 6b4ec8: mov ecx, dword ptr [esi + 0x20]
        R.push(0x0); // 6b4ecb: push 0
        R.push(0x0); // 6b4ecd: push 0
        R.push(0x1); // 6b4ecf: push 1
        R.push(0x0); // 6b4ed1: push 0
        R.push((R.ecx >>> 0)); // 6b4ed3: push ecx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6b4ed4: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6b4ed9: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b4edc: test eax, eax
        if (R.zf) { pc = 0x6b4f33; continue; } // 6b4ede: je 0x6b4f33
        pc = 0x6b4ee0; continue;
      case 0x6b4ee0:
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 6b4ee0: mov edx, dword ptr [esi + 0x20]
        R.push((R.edx >>> 0)); // 6b4ee3: push edx
        R.call(0x53ca90, { n: 1, thisEcx: false, calleeClean: false }); // 6b4ee4: call 0x53ca90
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b4ee9: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b4eec: test eax, eax
        if (R.zf) { pc = 0x6b4f33; continue; } // 6b4eee: je 0x6b4f33
        pc = 0x6b4ef0; continue;
      case 0x6b4ef0:
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 6b4ef0: mov eax, dword ptr [esi + 0x20]
        R.push((R.eax >>> 0)); // 6b4ef3: push eax
        R.call(0x53ca90, { n: 1, thisEcx: false, calleeClean: false }); // 6b4ef4: call 0x53ca90
        R.ecx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 6b4ef9: mov ecx, dword ptr [esi + 0x20]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b4efc: add esp, 4
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6b4eff: xor edx, edx
        R.push((R.eax >>> 0)); // 6b4f01: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b4f02: mov al, byte ptr [esi + 0x44]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b4f05: test al, al
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6b4f07: sete dl
        R.push((R.ecx >>> 0)); // 6b4f0a: push ecx
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6b4f0b: mov ecx, dword ptr [0xb63c98]
        R.push((R.edx >>> 0)); // 6b4f11: push edx
        R.call(0x5fbe20, { n: 3, thisEcx: true, calleeClean: true }); // 6b4f12: call 0x5fbe20
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 6b4f17: mov eax, dword ptr [esi + 0x20]
        R.ecx = (R.m.u32(((R.eax + 0xcf) | 0) >>> 0)) | 0; // 6b4f1a: mov ecx, dword ptr [eax + 0xcf]
        R.push((R.ecx >>> 0)); // 6b4f20: push ecx
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6b4f21: mov ecx, dword ptr [0xb63c98]
        R.call(0x5fbd00, { n: 1, thisEcx: false, calleeClean: true }); // 6b4f27: call 0x5fbd00
        R.ecx = ((R.eax >>> 0)) | 0; // 6b4f2c: mov ecx, eax
        R.call(0x5b5960, { n: 0, thisEcx: true, calleeClean: false }); // 6b4f2e: call 0x5b5960
        pc = 0x6b4f33; continue;
      case 0x6b4f33:
        R.edx = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 6b4f33: mov edx, dword ptr [esi + 0x24]
        R.push(0x0); // 6b4f36: push 0
        R.push(0x0); // 6b4f38: push 0
        R.push(0x1); // 6b4f3a: push 1
        R.push(0x0); // 6b4f3c: push 0
        R.push((R.edx >>> 0)); // 6b4f3e: push edx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6b4f3f: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6b4f44: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b4f47: test eax, eax
        if (R.zf) { pc = 0x6b4f9e; continue; } // 6b4f49: je 0x6b4f9e
        pc = 0x6b4f4b; continue;
      case 0x6b4f4b:
        R.eax = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 6b4f4b: mov eax, dword ptr [esi + 0x24]
        R.push((R.eax >>> 0)); // 6b4f4e: push eax
        R.call(0x53ca90, { n: 1, thisEcx: false, calleeClean: false }); // 6b4f4f: call 0x53ca90
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b4f54: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b4f57: test eax, eax
        if (R.zf) { pc = 0x6b4f9e; continue; } // 6b4f59: je 0x6b4f9e
        pc = 0x6b4f5b; continue;
      case 0x6b4f5b:
        R.ecx = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 6b4f5b: mov ecx, dword ptr [esi + 0x24]
        R.push((R.ecx >>> 0)); // 6b4f5e: push ecx
        R.call(0x53ca90, { n: 1, thisEcx: false, calleeClean: false }); // 6b4f5f: call 0x53ca90
        R.edx = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 6b4f64: mov edx, dword ptr [esi + 0x24]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b4f67: add esp, 4
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6b4f6a: mov ecx, dword ptr [0xb63c98]
        R.push((R.eax >>> 0)); // 6b4f70: push eax
        R.push((R.edx >>> 0)); // 6b4f71: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x45) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b4f72: mov dl, byte ptr [esi + 0x45]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b4f75: xor eax, eax
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6b4f77: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6b4f79: sete al
        R.push((R.eax >>> 0)); // 6b4f7c: push eax
        R.call(0x5fbe20, { n: 3, thisEcx: true, calleeClean: true }); // 6b4f7d: call 0x5fbe20
        R.ecx = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 6b4f82: mov ecx, dword ptr [esi + 0x24]
        R.edx = (R.m.u32(((R.ecx + 0xcf) | 0) >>> 0)) | 0; // 6b4f85: mov edx, dword ptr [ecx + 0xcf]
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6b4f8b: mov ecx, dword ptr [0xb63c98]
        R.push((R.edx >>> 0)); // 6b4f91: push edx
        R.call(0x5fbd00, { n: 1, thisEcx: false, calleeClean: true }); // 6b4f92: call 0x5fbd00
        R.ecx = ((R.eax >>> 0)) | 0; // 6b4f97: mov ecx, eax
        R.call(0x5b5960, { n: 0, thisEcx: true, calleeClean: false }); // 6b4f99: call 0x5b5960
        pc = 0x6b4f9e; continue;
      case 0x6b4f9e:
        R.edi = (R.m.u32(((R.esi + 0x5f) | 0) >>> 0)) | 0; // 6b4f9e: mov edi, dword ptr [esi + 0x5f]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6b4fa1: test edi, edi
        if (R.zf) { pc = 0x6b4fc6; continue; } // 6b4fa3: je 0x6b4fc6
        pc = 0x6b4fa5; continue;
      case 0x6b4fa5:
        R.push(0x453c10); // 6b4fa5: push 0x453c10
        R.push(0x2); // 6b4faa: push 2
        R.eax = (((R.edi + 0x11f) | 0)) | 0; // 6b4fac: lea eax, [edi + 0x11f]
        R.push(0x625); // 6b4fb2: push 0x625
        R.push((R.eax >>> 0)); // 6b4fb7: push eax
        R.call(0x9462bb, { n: 4, thisEcx: false, calleeClean: true }); // 6b4fb8: call 0x9462bb
        R.push((R.edi >>> 0)); // 6b4fbd: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 6b4fbe: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b4fc3: add esp, 4
        pc = 0x6b4fc6; continue;
      case 0x6b4fc6:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6b4fc6: mov edi, dword ptr [esp + 0x14]
        R.m.w32(((R.esi + 0x5f) | 0) >>> 0, 0x0); // 6b4fca: mov dword ptr [esi + 0x5f], 0
        pc = 0x6b4fd1; continue;
      case 0x6b4fd1:
        R.eax = (R.m.u32(((R.edi + 0x21) | 0) >>> 0)) | 0; // 6b4fd1: mov eax, dword ptr [edi + 0x21]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 6b4fd4: inc ebp
        R.ebx = (R.add((R.ebx >>> 0), 0x69, 32)) | 0; // 6b4fd5: add ebx, 0x69
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 6b4fd8: cmp ebp, eax
        if (R.cL) { pc = 0x6b4e3a; continue; } // 6b4fda: jl 0x6b4e3a
        pc = 0x6b4fe0; continue;
      case 0x6b4fe0:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6b4fe0: mov eax, dword ptr [esp + 0x20]
        R.edi = (R.pop()) | 0; // 6b4fe4: pop edi
        R.esi = (R.pop()) | 0; // 6b4fe5: pop esi
        R.ebp = (R.pop()) | 0; // 6b4fe6: pop ebp
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b4fe7: test eax, eax
        R.ebx = (R.pop()) | 0; // 6b4fe9: pop ebx
        if (R.zf) { pc = 0x6b501c; continue; } // 6b4fea: je 0x6b501c
        pc = 0x6b4fec; continue;
      case 0x6b4fec:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((0xae2c88) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b4fec: mov cl, byte ptr [0xae2c88]
        R.push((R.ecx >>> 0)); // 6b4ff2: push ecx
        R.push(0x7d0); // 6b4ff3: push 0x7d0
        R.push(0xde1f64); // 6b4ff8: push 0xde1f64
        R.ecx = (0xae2c90) | 0; // 6b4ffd: mov ecx, 0xae2c90
        R.call(0x54ba20, { n: 3, thisEcx: true, calleeClean: true }); // 6b5002: call 0x54ba20
        R.push(0xffffffff); // 6b5007: push -1
        R.push(0x0); // 6b5009: push 0
        R.push(0xffffffff); // 6b500b: push -1
        R.push(0xde1f64); // 6b500d: push 0xde1f64
        R.ecx = (0xb74450) | 0; // 6b5012: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 6b5017: call 0x802f80
        pc = 0x6b501c; continue;
      case 0x6b501c:
        R.ecx = (R.m.u32(((R.esp + 0x85c) | 0) >>> 0)) | 0; // 6b501c: mov ecx, dword ptr [esp + 0x85c]
        R.eax = (0x1) | 0; // 6b5023: mov eax, 1
        /* fs */ // 6b5028: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x868, 32)) | 0; // 6b502f: add esp, 0x868
        return R.ret(0); // 6b5035: ret 
      default: throw new Error(`f_6b4360: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
