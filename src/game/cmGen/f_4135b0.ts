// 0x4135b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 40a350=1tc, 412540=1tc, 424480=1tc, 43d2b0=1tc, 517f10=1tc, 554dc0=1tc, 578780=1tc, 583400=1tc, 5a8f70=1tc, 5c0980=1tc, 5df650=1tc, 5ec850=1tc, 5f8fe0=1tc, 632ac0=1tc, 63b640=1tc, 65fe30=1tc, 666690=1tc, 6699d0=1, 66e030=1tc, 792d80=1tc, 793940=1tc, 79d540=1tc, 79dcf0=1tc, 79e580=1tc, 79ea00=1tc, 7cd130=1tc, 7d3630=1tc, 7ec210=1tc, 7f5170=1tc, 858ea0=1tc, 893720=1tc, 901c70=1tc, 906980=1tc, 90ead0=1tc, 92fc10=1tc, 944cf1=1, 945501=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4135b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4135b0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4135b0:
        R.push(0xffffffff); // 4135b0: push -1
        R.push(0x953d06); // 4135b2: push 0x953d06
        R.eax = (0) | 0; // 4135b7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 4135bd: push eax
        /* fs */ // 4135be: mov dword ptr fs:[0], esp
        R.push((R.ecx >>> 0)); // 4135c5: push ecx
        R.push((R.esi >>> 0)); // 4135c6: push esi
        R.push((R.edi >>> 0)); // 4135c7: push edi
        R.push(0x4); // 4135c8: push 4
        R.esi = ((R.ecx >>> 0)) | 0; // 4135ca: mov esi, ecx
        R.push(0x1e); // 4135cc: push 0x1e
        R.call(0x945501, { n: 0, thisEcx: false, calleeClean: false }); // 4135ce: call 0x945501
        R.push(0x17); // 4135d3: push 0x17
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 4135d5: mov dword ptr [esi + 8], eax
        R.call(0x944cf1, { n: 3, thisEcx: false, calleeClean: false }); // 4135d8: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4135dd: add esp, 0xc
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 4135e0: mov dword ptr [esp + 8], eax
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 4135e4: mov edi, dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 4135e8: mov dword ptr [esp + 0x14], 0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4135f0: test eax, eax
        if (R.zf) { pc = 0x4135fe; continue; } // 4135f2: je 0x4135fe
        pc = 0x4135f4; continue;
      case 0x4135f4:
        R.push((R.edi >>> 0)); // 4135f4: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 4135f5: mov ecx, eax
        R.call(0x92fc10, { n: 1, thisEcx: true, calleeClean: true }); // 4135f7: call 0x92fc10
        pc = 0x413600; continue; // 4135fc: jmp 0x413600
      case 0x4135fe:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4135fe: xor eax, eax
        pc = 0x413600; continue;
      case 0x413600:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 413600: mov ecx, dword ptr [esi + 8]
        R.push((R.ebx >>> 0)); // 413603: push ebx
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 413604: or ebx, 0xffffffff
        R.push(0x17); // 413607: push 0x17
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 413609: mov dword ptr [ecx], eax
        R.eax = (R.m.u32(((0x9cff70) | 0) >>> 0)) | 0; // 41360b: mov eax, dword ptr [0x9cff70]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 413610: cmp eax, ebx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 413612: mov dword ptr [esp + 0x1c], ebx
        if (R.zf) { pc = 0x413652; continue; } // 413616: je 0x413652
        pc = 0x413618; continue;
      case 0x413618:
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 413618: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 41361d: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 413620: mov dword ptr [esp + 0x20], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 413624: test eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x1); // 413626: mov dword ptr [esp + 0x18], 1
        if (R.zf) { pc = 0x413644; continue; } // 41362e: je 0x413644
        pc = 0x413630; continue;
      case 0x413630:
        R.push((R.edi >>> 0)); // 413630: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 413631: mov ecx, eax
        R.call(0x632ac0, { n: 1, thisEcx: true, calleeClean: true }); // 413633: call 0x632ac0
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 413638: mov edx, dword ptr [esi + 8]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 41363b: mov dword ptr [esp + 0x18], ebx
        R.m.w32(((R.edx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 41363f: mov dword ptr [edx + 4], eax
        pc = 0x413680; continue; // 413642: jmp 0x413680
      case 0x413644:
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 413644: mov edx, dword ptr [esi + 8]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 413647: xor eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 413649: mov dword ptr [esp + 0x18], ebx
        R.m.w32(((R.edx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 41364d: mov dword ptr [edx + 4], eax
        pc = 0x413680; continue; // 413650: jmp 0x413680
      case 0x413652:
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 413652: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 413657: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 41365a: mov dword ptr [esp + 0x20], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41365e: test eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x2); // 413660: mov dword ptr [esp + 0x18], 2
        if (R.zf) { pc = 0x413674; continue; } // 413668: je 0x413674
        pc = 0x41366a; continue;
      case 0x41366a:
        R.push((R.edi >>> 0)); // 41366a: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 41366b: mov ecx, eax
        R.call(0x79e580, { n: 1, thisEcx: true, calleeClean: true }); // 41366d: call 0x79e580
        pc = 0x413676; continue; // 413672: jmp 0x413676
      case 0x413674:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 413674: xor eax, eax
        pc = 0x413676; continue;
      case 0x413676:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 413676: mov ecx, dword ptr [esi + 8]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 413679: mov dword ptr [esp + 0x18], ebx
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 41367d: mov dword ptr [ecx + 4], eax
        pc = 0x413680; continue;
      case 0x413680:
        R.ecx = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 413680: mov ecx, dword ptr [0x9cfa10]
        R.eax = ((R.ecx >>> 0)) | 0; // 413686: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 413688: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 41368b: add eax, ecx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 41368d: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((0xae23a4) | 0) >>> 0)) | 0; // 413690: mov eax, dword ptr [0xae23a4]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 413695: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 413698: push ecx
        R.call(0x6699d0, { n: 1, thisEcx: false, calleeClean: false }); // 413699: call 0x6699d0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 41369e: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4136a1: test eax, eax
        if (R.zf) { pc = 0x4136d5; continue; } // 4136a3: je 0x4136d5
        pc = 0x4136a5; continue;
      case 0x4136a5:
        R.push(0x17); // 4136a5: push 0x17
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 4136a7: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4136ac: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 4136af: mov dword ptr [esp + 0x20], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4136b3: test eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x3); // 4136b5: mov dword ptr [esp + 0x18], 3
        if (R.zf) { pc = 0x4136c9; continue; } // 4136bd: je 0x4136c9
        pc = 0x4136bf; continue;
      case 0x4136bf:
        R.push((R.edi >>> 0)); // 4136bf: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 4136c0: mov ecx, eax
        R.call(0x583400, { n: 1, thisEcx: true, calleeClean: true }); // 4136c2: call 0x583400
        pc = 0x4136cb; continue; // 4136c7: jmp 0x4136cb
      case 0x4136c9:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4136c9: xor eax, eax
        pc = 0x4136cb; continue;
      case 0x4136cb:
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4136cb: mov edx, dword ptr [esi + 8]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 4136ce: mov dword ptr [esp + 0x18], ebx
        R.m.w32(((R.edx + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 4136d2: mov dword ptr [edx + 8], eax
        pc = 0x4136d5; continue;
      case 0x4136d5:
        R.eax = (R.m.u32(((0x9cf218) | 0) >>> 0)) | 0; // 4136d5: mov eax, dword ptr [0x9cf218]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 4136da: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 4136e0: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4136e3: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4136e6: add ecx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4136e8: mov al, byte ptr [edx + ecx*2 + 0x11c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4136ef: test al, al
        if (R.zf) { pc = 0x413723; continue; } // 4136f1: je 0x413723
        pc = 0x4136f3; continue;
      case 0x4136f3:
        R.push(0x17); // 4136f3: push 0x17
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 4136f5: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4136fa: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 4136fd: mov dword ptr [esp + 0x20], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 413701: test eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x4); // 413703: mov dword ptr [esp + 0x18], 4
        if (R.zf) { pc = 0x413717; continue; } // 41370b: je 0x413717
        pc = 0x41370d; continue;
      case 0x41370d:
        R.push((R.edi >>> 0)); // 41370d: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 41370e: mov ecx, eax
        R.call(0x40a350, { n: 1, thisEcx: true, calleeClean: true }); // 413710: call 0x40a350
        pc = 0x413719; continue; // 413715: jmp 0x413719
      case 0x413717:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 413717: xor eax, eax
        pc = 0x413719; continue;
      case 0x413719:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 413719: mov ecx, dword ptr [esi + 8]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 41371c: mov dword ptr [esp + 0x18], ebx
        R.m.w32(((R.ecx + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 413720: mov dword ptr [ecx + 0xc], eax
        pc = 0x413723; continue;
      case 0x413723:
        R.eax = (R.m.u32(((0x9cf244) | 0) >>> 0)) | 0; // 413723: mov eax, dword ptr [0x9cf244]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 413728: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 41372b: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 41372e: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 413730: mov eax, dword ptr [0xae23a8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 413735: mov cl, byte ptr [eax + edx*2 + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 41373c: test cl, cl
        if (R.zf) { pc = 0x413770; continue; } // 41373e: je 0x413770
        pc = 0x413740; continue;
      case 0x413740:
        R.push(0x17); // 413740: push 0x17
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 413742: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 413747: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 41374a: mov dword ptr [esp + 0x20], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41374e: test eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x5); // 413750: mov dword ptr [esp + 0x18], 5
        if (R.zf) { pc = 0x413764; continue; } // 413758: je 0x413764
        pc = 0x41375a; continue;
      case 0x41375a:
        R.push((R.edi >>> 0)); // 41375a: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 41375b: mov ecx, eax
        R.call(0x424480, { n: 1, thisEcx: true, calleeClean: true }); // 41375d: call 0x424480
        pc = 0x413766; continue; // 413762: jmp 0x413766
      case 0x413764:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 413764: xor eax, eax
        pc = 0x413766; continue;
      case 0x413766:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 413766: mov ecx, dword ptr [esi + 8]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 413769: mov dword ptr [esp + 0x18], ebx
        R.m.w32(((R.ecx + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 41376d: mov dword ptr [ecx + 0x10], eax
        pc = 0x413770; continue;
      case 0x413770:
        R.eax = (R.m.u32(((0x9cf260) | 0) >>> 0)) | 0; // 413770: mov eax, dword ptr [0x9cf260]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 413775: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 413778: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 41377b: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 41377d: mov eax, dword ptr [0xae23a8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 413782: mov cl, byte ptr [eax + edx*2 + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 413789: test cl, cl
        if (R.zf) { pc = 0x4137bd; continue; } // 41378b: je 0x4137bd
        pc = 0x41378d; continue;
      case 0x41378d:
        R.push(0x17); // 41378d: push 0x17
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 41378f: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 413794: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 413797: mov dword ptr [esp + 0x20], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41379b: test eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x6); // 41379d: mov dword ptr [esp + 0x18], 6
        if (R.zf) { pc = 0x4137b1; continue; } // 4137a5: je 0x4137b1
        pc = 0x4137a7; continue;
      case 0x4137a7:
        R.push((R.edi >>> 0)); // 4137a7: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 4137a8: mov ecx, eax
        R.call(0x43d2b0, { n: 1, thisEcx: true, calleeClean: true }); // 4137aa: call 0x43d2b0
        pc = 0x4137b3; continue; // 4137af: jmp 0x4137b3
      case 0x4137b1:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4137b1: xor eax, eax
        pc = 0x4137b3; continue;
      case 0x4137b3:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4137b3: mov ecx, dword ptr [esi + 8]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 4137b6: mov dword ptr [esp + 0x18], ebx
        R.m.w32(((R.ecx + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 4137ba: mov dword ptr [ecx + 0x14], eax
        pc = 0x4137bd; continue;
      case 0x4137bd:
        R.eax = (R.m.u32(((0x9cf2c0) | 0) >>> 0)) | 0; // 4137bd: mov eax, dword ptr [0x9cf2c0]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4137c2: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4137c5: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4137c8: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 4137ca: mov eax, dword ptr [0xae23a8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4137cf: mov cl, byte ptr [eax + edx*2 + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 4137d6: test cl, cl
        if (R.zf) { pc = 0x41380a; continue; } // 4137d8: je 0x41380a
        pc = 0x4137da; continue;
      case 0x4137da:
        R.push(0x17); // 4137da: push 0x17
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 4137dc: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4137e1: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 4137e4: mov dword ptr [esp + 0x20], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4137e8: test eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x7); // 4137ea: mov dword ptr [esp + 0x18], 7
        if (R.zf) { pc = 0x4137fe; continue; } // 4137f2: je 0x4137fe
        pc = 0x4137f4; continue;
      case 0x4137f4:
        R.push((R.edi >>> 0)); // 4137f4: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 4137f5: mov ecx, eax
        R.call(0x554dc0, { n: 1, thisEcx: true, calleeClean: true }); // 4137f7: call 0x554dc0
        pc = 0x413800; continue; // 4137fc: jmp 0x413800
      case 0x4137fe:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4137fe: xor eax, eax
        pc = 0x413800; continue;
      case 0x413800:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 413800: mov ecx, dword ptr [esi + 8]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 413803: mov dword ptr [esp + 0x18], ebx
        R.m.w32(((R.ecx + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 413807: mov dword ptr [ecx + 0x18], eax
        pc = 0x41380a; continue;
      case 0x41380a:
        R.eax = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 41380a: mov eax, dword ptr [0x9cf2e4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 41380f: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 413812: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 413815: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 413817: mov eax, dword ptr [0xae23a8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 41381c: mov cl, byte ptr [eax + edx*2 + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 413823: test cl, cl
        if (R.zf) { pc = 0x413857; continue; } // 413825: je 0x413857
        pc = 0x413827; continue;
      case 0x413827:
        R.push(0x17); // 413827: push 0x17
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 413829: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 41382e: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 413831: mov dword ptr [esp + 0x20], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 413835: test eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x8); // 413837: mov dword ptr [esp + 0x18], 8
        if (R.zf) { pc = 0x41384b; continue; } // 41383f: je 0x41384b
        pc = 0x413841; continue;
      case 0x413841:
        R.push((R.edi >>> 0)); // 413841: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 413842: mov ecx, eax
        R.call(0x578780, { n: 1, thisEcx: true, calleeClean: true }); // 413844: call 0x578780
        pc = 0x41384d; continue; // 413849: jmp 0x41384d
      case 0x41384b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 41384b: xor eax, eax
        pc = 0x41384d; continue;
      case 0x41384d:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 41384d: mov ecx, dword ptr [esi + 8]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 413850: mov dword ptr [esp + 0x18], ebx
        R.m.w32(((R.ecx + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 413854: mov dword ptr [ecx + 0x1c], eax
        pc = 0x413857; continue;
      case 0x413857:
        R.eax = (R.m.u32(((0x9cf2fc) | 0) >>> 0)) | 0; // 413857: mov eax, dword ptr [0x9cf2fc]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 41385c: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 41385f: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 413862: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 413864: mov eax, dword ptr [0xae23a8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 413869: mov cl, byte ptr [eax + edx*2 + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 413870: test cl, cl
        if (R.zf) { pc = 0x4138e7; continue; } // 413872: je 0x4138e7
        pc = 0x413874; continue;
      case 0x413874:
        R.eax = (R.m.u32(((0x9cff7c) | 0) >>> 0)) | 0; // 413874: mov eax, dword ptr [0x9cff7c]
        R.push(0x17); // 413879: push 0x17
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 41387b: cmp eax, ebx
        if (R.zf) { pc = 0x4138b9; continue; } // 41387d: je 0x4138b9
        pc = 0x41387f; continue;
      case 0x41387f:
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 41387f: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 413884: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 413887: mov dword ptr [esp + 0x20], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41388b: test eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x9); // 41388d: mov dword ptr [esp + 0x18], 9
        if (R.zf) { pc = 0x4138ab; continue; } // 413895: je 0x4138ab
        pc = 0x413897; continue;
      case 0x413897:
        R.push((R.edi >>> 0)); // 413897: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 413898: mov ecx, eax
        R.call(0x5a8f70, { n: 1, thisEcx: true, calleeClean: true }); // 41389a: call 0x5a8f70
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 41389f: mov ecx, dword ptr [esi + 8]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 4138a2: mov dword ptr [esp + 0x18], ebx
        R.m.w32(((R.ecx + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 4138a6: mov dword ptr [ecx + 0x20], eax
        pc = 0x4138e7; continue; // 4138a9: jmp 0x4138e7
      case 0x4138ab:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4138ab: mov ecx, dword ptr [esi + 8]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4138ae: xor eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 4138b0: mov dword ptr [esp + 0x18], ebx
        R.m.w32(((R.ecx + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 4138b4: mov dword ptr [ecx + 0x20], eax
        pc = 0x4138e7; continue; // 4138b7: jmp 0x4138e7
      case 0x4138b9:
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 4138b9: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4138be: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 4138c1: mov dword ptr [esp + 0x20], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4138c5: test eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0xa); // 4138c7: mov dword ptr [esp + 0x18], 0xa
        if (R.zf) { pc = 0x4138db; continue; } // 4138cf: je 0x4138db
        pc = 0x4138d1; continue;
      case 0x4138d1:
        R.push((R.edi >>> 0)); // 4138d1: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 4138d2: mov ecx, eax
        R.call(0x79d540, { n: 1, thisEcx: true, calleeClean: true }); // 4138d4: call 0x79d540
        pc = 0x4138dd; continue; // 4138d9: jmp 0x4138dd
      case 0x4138db:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4138db: xor eax, eax
        pc = 0x4138dd; continue;
      case 0x4138dd:
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4138dd: mov edx, dword ptr [esi + 8]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 4138e0: mov dword ptr [esp + 0x18], ebx
        R.m.w32(((R.edx + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 4138e4: mov dword ptr [edx + 0x20], eax
        pc = 0x4138e7; continue;
      case 0x4138e7:
        R.eax = (R.m.u32(((0x9cf300) | 0) >>> 0)) | 0; // 4138e7: mov eax, dword ptr [0x9cf300]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 4138ec: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 4138f2: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4138f5: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4138f8: add ecx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4138fa: mov al, byte ptr [edx + ecx*2 + 0x11c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 413901: test al, al
        if (R.zf) { pc = 0x413978; continue; } // 413903: je 0x413978
        pc = 0x413905; continue;
      case 0x413905:
        R.eax = (R.m.u32(((0x9cff58) | 0) >>> 0)) | 0; // 413905: mov eax, dword ptr [0x9cff58]
        R.push(0x17); // 41390a: push 0x17
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 41390c: cmp eax, ebx
        if (R.zf) { pc = 0x41394a; continue; } // 41390e: je 0x41394a
        pc = 0x413910; continue;
      case 0x413910:
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 413910: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 413915: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 413918: mov dword ptr [esp + 0x20], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41391c: test eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0xb); // 41391e: mov dword ptr [esp + 0x18], 0xb
        if (R.zf) { pc = 0x41393c; continue; } // 413926: je 0x41393c
        pc = 0x413928; continue;
      case 0x413928:
        R.push((R.edi >>> 0)); // 413928: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 413929: mov ecx, eax
        R.call(0x5c0980, { n: 1, thisEcx: true, calleeClean: true }); // 41392b: call 0x5c0980
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 413930: mov ecx, dword ptr [esi + 8]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 413933: mov dword ptr [esp + 0x18], ebx
        R.m.w32(((R.ecx + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 413937: mov dword ptr [ecx + 0x24], eax
        pc = 0x413978; continue; // 41393a: jmp 0x413978
      case 0x41393c:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 41393c: mov ecx, dword ptr [esi + 8]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 41393f: xor eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 413941: mov dword ptr [esp + 0x18], ebx
        R.m.w32(((R.ecx + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 413945: mov dword ptr [ecx + 0x24], eax
        pc = 0x413978; continue; // 413948: jmp 0x413978
      case 0x41394a:
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 41394a: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 41394f: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 413952: mov dword ptr [esp + 0x20], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 413956: test eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0xc); // 413958: mov dword ptr [esp + 0x18], 0xc
        if (R.zf) { pc = 0x41396c; continue; } // 413960: je 0x41396c
        pc = 0x413962; continue;
      case 0x413962:
        R.push((R.edi >>> 0)); // 413962: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 413963: mov ecx, eax
        R.call(0x79dcf0, { n: 1, thisEcx: true, calleeClean: true }); // 413965: call 0x79dcf0
        pc = 0x41396e; continue; // 41396a: jmp 0x41396e
      case 0x41396c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 41396c: xor eax, eax
        pc = 0x41396e; continue;
      case 0x41396e:
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 41396e: mov edx, dword ptr [esi + 8]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 413971: mov dword ptr [esp + 0x18], ebx
        R.m.w32(((R.edx + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 413975: mov dword ptr [edx + 0x24], eax
        pc = 0x413978; continue;
      case 0x413978:
        R.eax = (R.m.u32(((0x9cf314) | 0) >>> 0)) | 0; // 413978: mov eax, dword ptr [0x9cf314]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 41397d: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 413983: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 413986: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 413989: add ecx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 41398b: mov al, byte ptr [edx + ecx*2 + 0x11c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 413992: test al, al
        if (R.zf) { pc = 0x4139c6; continue; } // 413994: je 0x4139c6
        pc = 0x413996; continue;
      case 0x413996:
        R.push(0x17); // 413996: push 0x17
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 413998: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 41399d: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 4139a0: mov dword ptr [esp + 0x20], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4139a4: test eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0xd); // 4139a6: mov dword ptr [esp + 0x18], 0xd
        if (R.zf) { pc = 0x4139ba; continue; } // 4139ae: je 0x4139ba
        pc = 0x4139b0; continue;
      case 0x4139b0:
        R.push((R.edi >>> 0)); // 4139b0: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 4139b1: mov ecx, eax
        R.call(0x5df650, { n: 1, thisEcx: true, calleeClean: true }); // 4139b3: call 0x5df650
        pc = 0x4139bc; continue; // 4139b8: jmp 0x4139bc
      case 0x4139ba:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4139ba: xor eax, eax
        pc = 0x4139bc; continue;
      case 0x4139bc:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4139bc: mov ecx, dword ptr [esi + 8]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 4139bf: mov dword ptr [esp + 0x18], ebx
        R.m.w32(((R.ecx + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 4139c3: mov dword ptr [ecx + 0x28], eax
        pc = 0x4139c6; continue;
      case 0x4139c6:
        R.eax = (R.m.u32(((0x9cf338) | 0) >>> 0)) | 0; // 4139c6: mov eax, dword ptr [0x9cf338]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4139cb: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4139ce: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4139d1: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 4139d3: mov eax, dword ptr [0xae23a8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4139d8: mov cl, byte ptr [eax + edx*2 + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 4139df: test cl, cl
        if (R.zf) { pc = 0x413a13; continue; } // 4139e1: je 0x413a13
        pc = 0x4139e3; continue;
      case 0x4139e3:
        R.push(0x17); // 4139e3: push 0x17
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 4139e5: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4139ea: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 4139ed: mov dword ptr [esp + 0x20], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4139f1: test eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0xe); // 4139f3: mov dword ptr [esp + 0x18], 0xe
        if (R.zf) { pc = 0x413a07; continue; } // 4139fb: je 0x413a07
        pc = 0x4139fd; continue;
      case 0x4139fd:
        R.push((R.edi >>> 0)); // 4139fd: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 4139fe: mov ecx, eax
        R.call(0x5f8fe0, { n: 1, thisEcx: true, calleeClean: true }); // 413a00: call 0x5f8fe0
        pc = 0x413a09; continue; // 413a05: jmp 0x413a09
      case 0x413a07:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 413a07: xor eax, eax
        pc = 0x413a09; continue;
      case 0x413a09:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 413a09: mov ecx, dword ptr [esi + 8]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 413a0c: mov dword ptr [esp + 0x18], ebx
        R.m.w32(((R.ecx + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 413a10: mov dword ptr [ecx + 0x2c], eax
        pc = 0x413a13; continue;
      case 0x413a13:
        R.eax = (R.m.u32(((0x9cf2dc) | 0) >>> 0)) | 0; // 413a13: mov eax, dword ptr [0x9cf2dc]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 413a18: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 413a1b: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 413a1e: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 413a20: mov eax, dword ptr [0xae23a8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 413a25: mov cl, byte ptr [eax + edx*2 + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 413a2c: test cl, cl
        if (R.zf) { pc = 0x413aa3; continue; } // 413a2e: je 0x413aa3
        pc = 0x413a30; continue;
      case 0x413a30:
        R.eax = (R.m.u32(((0x9cff70) | 0) >>> 0)) | 0; // 413a30: mov eax, dword ptr [0x9cff70]
        R.push(0x17); // 413a35: push 0x17
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 413a37: cmp eax, ebx
        if (R.zf) { pc = 0x413a75; continue; } // 413a39: je 0x413a75
        pc = 0x413a3b; continue;
      case 0x413a3b:
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 413a3b: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 413a40: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 413a43: mov dword ptr [esp + 0x20], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 413a47: test eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0xf); // 413a49: mov dword ptr [esp + 0x18], 0xf
        if (R.zf) { pc = 0x413a67; continue; } // 413a51: je 0x413a67
        pc = 0x413a53; continue;
      case 0x413a53:
        R.push((R.edi >>> 0)); // 413a53: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 413a54: mov ecx, eax
        R.call(0x63b640, { n: 1, thisEcx: true, calleeClean: true }); // 413a56: call 0x63b640
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 413a5b: mov ecx, dword ptr [esi + 8]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 413a5e: mov dword ptr [esp + 0x18], ebx
        R.m.w32(((R.ecx + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 413a62: mov dword ptr [ecx + 0x30], eax
        pc = 0x413aa3; continue; // 413a65: jmp 0x413aa3
      case 0x413a67:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 413a67: mov ecx, dword ptr [esi + 8]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 413a6a: xor eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 413a6c: mov dword ptr [esp + 0x18], ebx
        R.m.w32(((R.ecx + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 413a70: mov dword ptr [ecx + 0x30], eax
        pc = 0x413aa3; continue; // 413a73: jmp 0x413aa3
      case 0x413a75:
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 413a75: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 413a7a: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 413a7d: mov dword ptr [esp + 0x20], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 413a81: test eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x10); // 413a83: mov dword ptr [esp + 0x18], 0x10
        if (R.zf) { pc = 0x413a97; continue; } // 413a8b: je 0x413a97
        pc = 0x413a8d; continue;
      case 0x413a8d:
        R.push((R.edi >>> 0)); // 413a8d: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 413a8e: mov ecx, eax
        R.call(0x79ea00, { n: 1, thisEcx: true, calleeClean: true }); // 413a90: call 0x79ea00
        pc = 0x413a99; continue; // 413a95: jmp 0x413a99
      case 0x413a97:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 413a97: xor eax, eax
        pc = 0x413a99; continue;
      case 0x413a99:
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 413a99: mov edx, dword ptr [esi + 8]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 413a9c: mov dword ptr [esp + 0x18], ebx
        R.m.w32(((R.edx + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 413aa0: mov dword ptr [edx + 0x30], eax
        pc = 0x413aa3; continue;
      case 0x413aa3:
        R.eax = (R.m.u32(((0x9cf360) | 0) >>> 0)) | 0; // 413aa3: mov eax, dword ptr [0x9cf360]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 413aa8: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 413aae: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 413ab1: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 413ab4: add ecx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 413ab6: mov al, byte ptr [edx + ecx*2 + 0x11c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 413abd: test al, al
        if (R.zf) { pc = 0x413af1; continue; } // 413abf: je 0x413af1
        pc = 0x413ac1; continue;
      case 0x413ac1:
        R.push(0x17); // 413ac1: push 0x17
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 413ac3: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 413ac8: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 413acb: mov dword ptr [esp + 0x20], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 413acf: test eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x11); // 413ad1: mov dword ptr [esp + 0x18], 0x11
        if (R.zf) { pc = 0x413ae5; continue; } // 413ad9: je 0x413ae5
        pc = 0x413adb; continue;
      case 0x413adb:
        R.push((R.edi >>> 0)); // 413adb: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 413adc: mov ecx, eax
        R.call(0x65fe30, { n: 1, thisEcx: true, calleeClean: true }); // 413ade: call 0x65fe30
        pc = 0x413ae7; continue; // 413ae3: jmp 0x413ae7
      case 0x413ae5:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 413ae5: xor eax, eax
        pc = 0x413ae7; continue;
      case 0x413ae7:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 413ae7: mov ecx, dword ptr [esi + 8]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 413aea: mov dword ptr [esp + 0x18], ebx
        R.m.w32(((R.ecx + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 413aee: mov dword ptr [ecx + 0x34], eax
        pc = 0x413af1; continue;
      case 0x413af1:
        R.eax = (R.m.u32(((0x9cf36c) | 0) >>> 0)) | 0; // 413af1: mov eax, dword ptr [0x9cf36c]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 413af6: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 413af9: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 413afc: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 413afe: mov eax, dword ptr [0xae23a8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 413b03: mov cl, byte ptr [eax + edx*2 + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 413b0a: test cl, cl
        if (R.zf) { pc = 0x413b3e; continue; } // 413b0c: je 0x413b3e
        pc = 0x413b0e; continue;
      case 0x413b0e:
        R.push(0x17); // 413b0e: push 0x17
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 413b10: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 413b15: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 413b18: mov dword ptr [esp + 0x20], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 413b1c: test eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x12); // 413b1e: mov dword ptr [esp + 0x18], 0x12
        if (R.zf) { pc = 0x413b32; continue; } // 413b26: je 0x413b32
        pc = 0x413b28; continue;
      case 0x413b28:
        R.push((R.edi >>> 0)); // 413b28: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 413b29: mov ecx, eax
        R.call(0x666690, { n: 1, thisEcx: true, calleeClean: true }); // 413b2b: call 0x666690
        pc = 0x413b34; continue; // 413b30: jmp 0x413b34
      case 0x413b32:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 413b32: xor eax, eax
        pc = 0x413b34; continue;
      case 0x413b34:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 413b34: mov ecx, dword ptr [esi + 8]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 413b37: mov dword ptr [esp + 0x18], ebx
        R.m.w32(((R.ecx + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 413b3b: mov dword ptr [ecx + 0x38], eax
        pc = 0x413b3e; continue;
      case 0x413b3e:
        R.eax = (R.m.u32(((0x9cf408) | 0) >>> 0)) | 0; // 413b3e: mov eax, dword ptr [0x9cf408]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 413b43: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 413b46: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 413b49: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 413b4b: mov eax, dword ptr [0xae23a8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 413b50: mov cl, byte ptr [eax + edx*2 + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 413b57: test cl, cl
        if (R.zf) { pc = 0x413b8b; continue; } // 413b59: je 0x413b8b
        pc = 0x413b5b; continue;
      case 0x413b5b:
        R.push(0x17); // 413b5b: push 0x17
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 413b5d: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 413b62: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 413b65: mov dword ptr [esp + 0x20], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 413b69: test eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x13); // 413b6b: mov dword ptr [esp + 0x18], 0x13
        if (R.zf) { pc = 0x413b7f; continue; } // 413b73: je 0x413b7f
        pc = 0x413b75; continue;
      case 0x413b75:
        R.push((R.edi >>> 0)); // 413b75: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 413b76: mov ecx, eax
        R.call(0x793940, { n: 1, thisEcx: true, calleeClean: true }); // 413b78: call 0x793940
        pc = 0x413b81; continue; // 413b7d: jmp 0x413b81
      case 0x413b7f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 413b7f: xor eax, eax
        pc = 0x413b81; continue;
      case 0x413b81:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 413b81: mov ecx, dword ptr [esi + 8]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 413b84: mov dword ptr [esp + 0x18], ebx
        R.m.w32(((R.ecx + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 413b88: mov dword ptr [ecx + 0x3c], eax
        pc = 0x413b8b; continue;
      case 0x413b8b:
        R.eax = (R.m.u32(((0x9cf434) | 0) >>> 0)) | 0; // 413b8b: mov eax, dword ptr [0x9cf434]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 413b90: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 413b93: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 413b96: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 413b98: mov eax, dword ptr [0xae23a8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 413b9d: mov cl, byte ptr [eax + edx*2 + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 413ba4: test cl, cl
        if (R.zf) { pc = 0x413bd8; continue; } // 413ba6: je 0x413bd8
        pc = 0x413ba8; continue;
      case 0x413ba8:
        R.push(0x17); // 413ba8: push 0x17
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 413baa: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 413baf: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 413bb2: mov dword ptr [esp + 0x20], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 413bb6: test eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x14); // 413bb8: mov dword ptr [esp + 0x18], 0x14
        if (R.zf) { pc = 0x413bcc; continue; } // 413bc0: je 0x413bcc
        pc = 0x413bc2; continue;
      case 0x413bc2:
        R.push((R.edi >>> 0)); // 413bc2: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 413bc3: mov ecx, eax
        R.call(0x7d3630, { n: 1, thisEcx: true, calleeClean: true }); // 413bc5: call 0x7d3630
        pc = 0x413bce; continue; // 413bca: jmp 0x413bce
      case 0x413bcc:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 413bcc: xor eax, eax
        pc = 0x413bce; continue;
      case 0x413bce:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 413bce: mov ecx, dword ptr [esi + 8]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 413bd1: mov dword ptr [esp + 0x18], ebx
        R.m.w32(((R.ecx + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 413bd5: mov dword ptr [ecx + 0x40], eax
        pc = 0x413bd8; continue;
      case 0x413bd8:
        R.eax = (R.m.u32(((0x9cf45c) | 0) >>> 0)) | 0; // 413bd8: mov eax, dword ptr [0x9cf45c]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 413bdd: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 413be0: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 413be3: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 413be5: mov eax, dword ptr [0xae23a8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 413bea: mov cl, byte ptr [eax + edx*2 + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 413bf1: test cl, cl
        if (R.zf) { pc = 0x413c25; continue; } // 413bf3: je 0x413c25
        pc = 0x413bf5; continue;
      case 0x413bf5:
        R.push(0x17); // 413bf5: push 0x17
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 413bf7: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 413bfc: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 413bff: mov dword ptr [esp + 0x20], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 413c03: test eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x15); // 413c05: mov dword ptr [esp + 0x18], 0x15
        if (R.zf) { pc = 0x413c19; continue; } // 413c0d: je 0x413c19
        pc = 0x413c0f; continue;
      case 0x413c0f:
        R.push((R.edi >>> 0)); // 413c0f: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 413c10: mov ecx, eax
        R.call(0x7f5170, { n: 1, thisEcx: true, calleeClean: true }); // 413c12: call 0x7f5170
        pc = 0x413c1b; continue; // 413c17: jmp 0x413c1b
      case 0x413c19:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 413c19: xor eax, eax
        pc = 0x413c1b; continue;
      case 0x413c1b:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 413c1b: mov ecx, dword ptr [esi + 8]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 413c1e: mov dword ptr [esp + 0x18], ebx
        R.m.w32(((R.ecx + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 413c22: mov dword ptr [ecx + 0x44], eax
        pc = 0x413c25; continue;
      case 0x413c25:
        R.eax = (R.m.u32(((0x9cf488) | 0) >>> 0)) | 0; // 413c25: mov eax, dword ptr [0x9cf488]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 413c2a: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 413c2d: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 413c30: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 413c32: mov eax, dword ptr [0xae23a8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 413c37: mov cl, byte ptr [eax + edx*2 + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 413c3e: test cl, cl
        if (R.zf) { pc = 0x413c72; continue; } // 413c40: je 0x413c72
        pc = 0x413c42; continue;
      case 0x413c42:
        R.push(0x17); // 413c42: push 0x17
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 413c44: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 413c49: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 413c4c: mov dword ptr [esp + 0x20], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 413c50: test eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x16); // 413c52: mov dword ptr [esp + 0x18], 0x16
        if (R.zf) { pc = 0x413c66; continue; } // 413c5a: je 0x413c66
        pc = 0x413c5c; continue;
      case 0x413c5c:
        R.push((R.edi >>> 0)); // 413c5c: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 413c5d: mov ecx, eax
        R.call(0x858ea0, { n: 1, thisEcx: true, calleeClean: true }); // 413c5f: call 0x858ea0
        pc = 0x413c68; continue; // 413c64: jmp 0x413c68
      case 0x413c66:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 413c66: xor eax, eax
        pc = 0x413c68; continue;
      case 0x413c68:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 413c68: mov ecx, dword ptr [esi + 8]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 413c6b: mov dword ptr [esp + 0x18], ebx
        R.m.w32(((R.ecx + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 413c6f: mov dword ptr [ecx + 0x48], eax
        pc = 0x413c72; continue;
      case 0x413c72:
        R.eax = (R.m.u32(((0x9cf4a8) | 0) >>> 0)) | 0; // 413c72: mov eax, dword ptr [0x9cf4a8]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 413c77: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 413c7a: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 413c7d: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 413c7f: mov eax, dword ptr [0xae23a8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 413c84: mov cl, byte ptr [eax + edx*2 + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 413c8b: test cl, cl
        if (R.zf) { pc = 0x413cbf; continue; } // 413c8d: je 0x413cbf
        pc = 0x413c8f; continue;
      case 0x413c8f:
        R.push(0x17); // 413c8f: push 0x17
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 413c91: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 413c96: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 413c99: mov dword ptr [esp + 0x20], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 413c9d: test eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x17); // 413c9f: mov dword ptr [esp + 0x18], 0x17
        if (R.zf) { pc = 0x413cb3; continue; } // 413ca7: je 0x413cb3
        pc = 0x413ca9; continue;
      case 0x413ca9:
        R.push((R.edi >>> 0)); // 413ca9: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 413caa: mov ecx, eax
        R.call(0x893720, { n: 1, thisEcx: true, calleeClean: true }); // 413cac: call 0x893720
        pc = 0x413cb5; continue; // 413cb1: jmp 0x413cb5
      case 0x413cb3:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 413cb3: xor eax, eax
        pc = 0x413cb5; continue;
      case 0x413cb5:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 413cb5: mov ecx, dword ptr [esi + 8]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 413cb8: mov dword ptr [esp + 0x18], ebx
        R.m.w32(((R.ecx + 0x4c) | 0) >>> 0, (R.eax >>> 0)); // 413cbc: mov dword ptr [ecx + 0x4c], eax
        pc = 0x413cbf; continue;
      case 0x413cbf:
        R.eax = (R.m.u32(((0x9cf4f8) | 0) >>> 0)) | 0; // 413cbf: mov eax, dword ptr [0x9cf4f8]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 413cc4: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 413cc7: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 413cca: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 413ccc: mov eax, dword ptr [0xae23a8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 413cd1: mov cl, byte ptr [eax + edx*2 + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 413cd8: test cl, cl
        if (R.zf) { pc = 0x413d0c; continue; } // 413cda: je 0x413d0c
        pc = 0x413cdc; continue;
      case 0x413cdc:
        R.push(0x17); // 413cdc: push 0x17
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 413cde: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 413ce3: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 413ce6: mov dword ptr [esp + 0x20], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 413cea: test eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x18); // 413cec: mov dword ptr [esp + 0x18], 0x18
        if (R.zf) { pc = 0x413d00; continue; } // 413cf4: je 0x413d00
        pc = 0x413cf6; continue;
      case 0x413cf6:
        R.push((R.edi >>> 0)); // 413cf6: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 413cf7: mov ecx, eax
        R.call(0x906980, { n: 1, thisEcx: true, calleeClean: true }); // 413cf9: call 0x906980
        pc = 0x413d02; continue; // 413cfe: jmp 0x413d02
      case 0x413d00:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 413d00: xor eax, eax
        pc = 0x413d02; continue;
      case 0x413d02:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 413d02: mov ecx, dword ptr [esi + 8]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 413d05: mov dword ptr [esp + 0x18], ebx
        R.m.w32(((R.ecx + 0x50) | 0) >>> 0, (R.eax >>> 0)); // 413d09: mov dword ptr [ecx + 0x50], eax
        pc = 0x413d0c; continue;
      case 0x413d0c:
        R.eax = (R.m.u32(((0x9cf430) | 0) >>> 0)) | 0; // 413d0c: mov eax, dword ptr [0x9cf430]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 413d11: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 413d14: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 413d17: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 413d19: mov eax, dword ptr [0xae23a8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 413d1e: mov cl, byte ptr [eax + edx*2 + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 413d25: test cl, cl
        if (R.zf) { pc = 0x413d59; continue; } // 413d27: je 0x413d59
        pc = 0x413d29; continue;
      case 0x413d29:
        R.push(0x17); // 413d29: push 0x17
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 413d2b: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 413d30: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 413d33: mov dword ptr [esp + 0x20], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 413d37: test eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x19); // 413d39: mov dword ptr [esp + 0x18], 0x19
        if (R.zf) { pc = 0x413d4d; continue; } // 413d41: je 0x413d4d
        pc = 0x413d43; continue;
      case 0x413d43:
        R.push((R.edi >>> 0)); // 413d43: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 413d44: mov ecx, eax
        R.call(0x7cd130, { n: 1, thisEcx: true, calleeClean: true }); // 413d46: call 0x7cd130
        pc = 0x413d4f; continue; // 413d4b: jmp 0x413d4f
      case 0x413d4d:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 413d4d: xor eax, eax
        pc = 0x413d4f; continue;
      case 0x413d4f:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 413d4f: mov ecx, dword ptr [esi + 8]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 413d52: mov dword ptr [esp + 0x18], ebx
        R.m.w32(((R.ecx + 0x54) | 0) >>> 0, (R.eax >>> 0)); // 413d56: mov dword ptr [ecx + 0x54], eax
        pc = 0x413d59; continue;
      case 0x413d59:
        R.eax = (R.m.u32(((0x9cf31c) | 0) >>> 0)) | 0; // 413d59: mov eax, dword ptr [0x9cf31c]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 413d5e: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 413d61: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 413d64: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 413d66: mov eax, dword ptr [0xae23a8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 413d6b: mov cl, byte ptr [eax + edx*2 + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 413d72: test cl, cl
        if (R.zf) { pc = 0x413da6; continue; } // 413d74: je 0x413da6
        pc = 0x413d76; continue;
      case 0x413d76:
        R.push(0x17); // 413d76: push 0x17
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 413d78: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 413d7d: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 413d80: mov dword ptr [esp + 0x20], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 413d84: test eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x1a); // 413d86: mov dword ptr [esp + 0x18], 0x1a
        if (R.zf) { pc = 0x413d9a; continue; } // 413d8e: je 0x413d9a
        pc = 0x413d90; continue;
      case 0x413d90:
        R.push((R.edi >>> 0)); // 413d90: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 413d91: mov ecx, eax
        R.call(0x5ec850, { n: 1, thisEcx: true, calleeClean: true }); // 413d93: call 0x5ec850
        pc = 0x413d9c; continue; // 413d98: jmp 0x413d9c
      case 0x413d9a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 413d9a: xor eax, eax
        pc = 0x413d9c; continue;
      case 0x413d9c:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 413d9c: mov ecx, dword ptr [esi + 8]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 413d9f: mov dword ptr [esp + 0x18], ebx
        R.m.w32(((R.ecx + 0x58) | 0) >>> 0, (R.eax >>> 0)); // 413da3: mov dword ptr [ecx + 0x58], eax
        pc = 0x413da6; continue;
      case 0x413da6:
        R.eax = (R.m.u32(((0x9cf2ac) | 0) >>> 0)) | 0; // 413da6: mov eax, dword ptr [0x9cf2ac]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 413dab: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 413dae: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 413db1: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 413db3: mov eax, dword ptr [0xae23a8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 413db8: mov cl, byte ptr [eax + edx*2 + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 413dbf: test cl, cl
        if (R.zf) { pc = 0x413df3; continue; } // 413dc1: je 0x413df3
        pc = 0x413dc3; continue;
      case 0x413dc3:
        R.push(0x17); // 413dc3: push 0x17
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 413dc5: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 413dca: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 413dcd: mov dword ptr [esp + 0x20], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 413dd1: test eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x1b); // 413dd3: mov dword ptr [esp + 0x18], 0x1b
        if (R.zf) { pc = 0x413de7; continue; } // 413ddb: je 0x413de7
        pc = 0x413ddd; continue;
      case 0x413ddd:
        R.push((R.edi >>> 0)); // 413ddd: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 413dde: mov ecx, eax
        R.call(0x517f10, { n: 1, thisEcx: true, calleeClean: true }); // 413de0: call 0x517f10
        pc = 0x413de9; continue; // 413de5: jmp 0x413de9
      case 0x413de7:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 413de7: xor eax, eax
        pc = 0x413de9; continue;
      case 0x413de9:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 413de9: mov ecx, dword ptr [esi + 8]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 413dec: mov dword ptr [esp + 0x18], ebx
        R.m.w32(((R.ecx + 0x5c) | 0) >>> 0, (R.eax >>> 0)); // 413df0: mov dword ptr [ecx + 0x5c], eax
        pc = 0x413df3; continue;
      case 0x413df3:
        R.eax = (R.m.u32(((0x9cf224) | 0) >>> 0)) | 0; // 413df3: mov eax, dword ptr [0x9cf224]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 413df8: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 413dfb: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 413dfe: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 413e00: mov eax, dword ptr [0xae23a8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 413e05: mov cl, byte ptr [eax + edx*2 + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 413e0c: test cl, cl
        if (R.zf) { pc = 0x413e40; continue; } // 413e0e: je 0x413e40
        pc = 0x413e10; continue;
      case 0x413e10:
        R.push(0x17); // 413e10: push 0x17
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 413e12: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 413e17: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 413e1a: mov dword ptr [esp + 0x20], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 413e1e: test eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x1c); // 413e20: mov dword ptr [esp + 0x18], 0x1c
        if (R.zf) { pc = 0x413e34; continue; } // 413e28: je 0x413e34
        pc = 0x413e2a; continue;
      case 0x413e2a:
        R.push((R.edi >>> 0)); // 413e2a: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 413e2b: mov ecx, eax
        R.call(0x412540, { n: 1, thisEcx: true, calleeClean: true }); // 413e2d: call 0x412540
        pc = 0x413e36; continue; // 413e32: jmp 0x413e36
      case 0x413e34:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 413e34: xor eax, eax
        pc = 0x413e36; continue;
      case 0x413e36:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 413e36: mov ecx, dword ptr [esi + 8]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 413e39: mov dword ptr [esp + 0x18], ebx
        R.m.w32(((R.ecx + 0x60) | 0) >>> 0, (R.eax >>> 0)); // 413e3d: mov dword ptr [ecx + 0x60], eax
        pc = 0x413e40; continue;
      case 0x413e40:
        R.eax = (R.m.u32(((0x9cf3e4) | 0) >>> 0)) | 0; // 413e40: mov eax, dword ptr [0x9cf3e4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 413e45: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 413e48: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 413e4b: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 413e4d: mov eax, dword ptr [0xae23a8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 413e52: mov cl, byte ptr [eax + edx*2 + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 413e59: test cl, cl
        if (R.zf) { pc = 0x413e8d; continue; } // 413e5b: je 0x413e8d
        pc = 0x413e5d; continue;
      case 0x413e5d:
        R.push(0x17); // 413e5d: push 0x17
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 413e5f: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 413e64: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 413e67: mov dword ptr [esp + 0x20], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 413e6b: test eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x1d); // 413e6d: mov dword ptr [esp + 0x18], 0x1d
        if (R.zf) { pc = 0x413e81; continue; } // 413e75: je 0x413e81
        pc = 0x413e77; continue;
      case 0x413e77:
        R.push((R.edi >>> 0)); // 413e77: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 413e78: mov ecx, eax
        R.call(0x792d80, { n: 1, thisEcx: true, calleeClean: true }); // 413e7a: call 0x792d80
        pc = 0x413e83; continue; // 413e7f: jmp 0x413e83
      case 0x413e81:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 413e81: xor eax, eax
        pc = 0x413e83; continue;
      case 0x413e83:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 413e83: mov ecx, dword ptr [esi + 8]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 413e86: mov dword ptr [esp + 0x18], ebx
        R.m.w32(((R.ecx + 0x64) | 0) >>> 0, (R.eax >>> 0)); // 413e8a: mov dword ptr [ecx + 0x64], eax
        pc = 0x413e8d; continue;
      case 0x413e8d:
        R.eax = (R.m.u32(((0x9cf4dc) | 0) >>> 0)) | 0; // 413e8d: mov eax, dword ptr [0x9cf4dc]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 413e92: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 413e95: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 413e98: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 413e9a: mov eax, dword ptr [0xae23a8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 413e9f: mov cl, byte ptr [eax + edx*2 + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 413ea6: test cl, cl
        if (R.zf) { pc = 0x413eda; continue; } // 413ea8: je 0x413eda
        pc = 0x413eaa; continue;
      case 0x413eaa:
        R.push(0x17); // 413eaa: push 0x17
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 413eac: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 413eb1: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 413eb4: mov dword ptr [esp + 0x20], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 413eb8: test eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x1e); // 413eba: mov dword ptr [esp + 0x18], 0x1e
        if (R.zf) { pc = 0x413ece; continue; } // 413ec2: je 0x413ece
        pc = 0x413ec4; continue;
      case 0x413ec4:
        R.push((R.edi >>> 0)); // 413ec4: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 413ec5: mov ecx, eax
        R.call(0x901c70, { n: 1, thisEcx: true, calleeClean: true }); // 413ec7: call 0x901c70
        pc = 0x413ed0; continue; // 413ecc: jmp 0x413ed0
      case 0x413ece:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 413ece: xor eax, eax
        pc = 0x413ed0; continue;
      case 0x413ed0:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 413ed0: mov ecx, dword ptr [esi + 8]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 413ed3: mov dword ptr [esp + 0x18], ebx
        R.m.w32(((R.ecx + 0x68) | 0) >>> 0, (R.eax >>> 0)); // 413ed7: mov dword ptr [ecx + 0x68], eax
        pc = 0x413eda; continue;
      case 0x413eda:
        R.eax = (R.m.u32(((0x9cf448) | 0) >>> 0)) | 0; // 413eda: mov eax, dword ptr [0x9cf448]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 413edf: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 413ee2: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 413ee5: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 413ee7: mov eax, dword ptr [0xae23a8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 413eec: mov cl, byte ptr [eax + edx*2 + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 413ef3: test cl, cl
        if (R.zf) { pc = 0x413f27; continue; } // 413ef5: je 0x413f27
        pc = 0x413ef7; continue;
      case 0x413ef7:
        R.push(0x17); // 413ef7: push 0x17
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 413ef9: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 413efe: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 413f01: mov dword ptr [esp + 0x20], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 413f05: test eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x1f); // 413f07: mov dword ptr [esp + 0x18], 0x1f
        if (R.zf) { pc = 0x413f1b; continue; } // 413f0f: je 0x413f1b
        pc = 0x413f11; continue;
      case 0x413f11:
        R.push((R.edi >>> 0)); // 413f11: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 413f12: mov ecx, eax
        R.call(0x7ec210, { n: 1, thisEcx: true, calleeClean: true }); // 413f14: call 0x7ec210
        pc = 0x413f1d; continue; // 413f19: jmp 0x413f1d
      case 0x413f1b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 413f1b: xor eax, eax
        pc = 0x413f1d; continue;
      case 0x413f1d:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 413f1d: mov ecx, dword ptr [esi + 8]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 413f20: mov dword ptr [esp + 0x18], ebx
        R.m.w32(((R.ecx + 0x6c) | 0) >>> 0, (R.eax >>> 0)); // 413f24: mov dword ptr [ecx + 0x6c], eax
        pc = 0x413f27; continue;
      case 0x413f27:
        R.eax = (R.m.u32(((0x9cf510) | 0) >>> 0)) | 0; // 413f27: mov eax, dword ptr [0x9cf510]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 413f2c: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 413f2f: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 413f32: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 413f34: mov eax, dword ptr [0xae23a8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 413f39: mov cl, byte ptr [eax + edx*2 + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 413f40: test cl, cl
        if (R.zf) { pc = 0x413f74; continue; } // 413f42: je 0x413f74
        pc = 0x413f44; continue;
      case 0x413f44:
        R.push(0x17); // 413f44: push 0x17
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 413f46: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 413f4b: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 413f4e: mov dword ptr [esp + 0x20], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 413f52: test eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x20); // 413f54: mov dword ptr [esp + 0x18], 0x20
        if (R.zf) { pc = 0x413f68; continue; } // 413f5c: je 0x413f68
        pc = 0x413f5e; continue;
      case 0x413f5e:
        R.push((R.edi >>> 0)); // 413f5e: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 413f5f: mov ecx, eax
        R.call(0x90ead0, { n: 1, thisEcx: true, calleeClean: true }); // 413f61: call 0x90ead0
        pc = 0x413f6a; continue; // 413f66: jmp 0x413f6a
      case 0x413f68:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 413f68: xor eax, eax
        pc = 0x413f6a; continue;
      case 0x413f6a:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 413f6a: mov ecx, dword ptr [esi + 8]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 413f6d: mov dword ptr [esp + 0x18], ebx
        R.m.w32(((R.ecx + 0x70) | 0) >>> 0, (R.eax >>> 0)); // 413f71: mov dword ptr [ecx + 0x70], eax
        pc = 0x413f74; continue;
      case 0x413f74:
        R.eax = (R.m.u32(((0x9cf484) | 0) >>> 0)) | 0; // 413f74: mov eax, dword ptr [0x9cf484]
        R.ebx = (R.pop()) | 0; // 413f79: pop ebx
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 413f7a: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 413f7d: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 413f80: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 413f82: mov eax, dword ptr [0xae23a8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 413f87: mov cl, byte ptr [eax + edx*2 + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 413f8e: test cl, cl
        if (R.zf) { pc = 0x413fbe; continue; } // 413f90: je 0x413fbe
        pc = 0x413f92; continue;
      case 0x413f92:
        R.push(0x17); // 413f92: push 0x17
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 413f94: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 413f99: add esp, 4
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 413f9c: mov dword ptr [esp + 0x1c], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 413fa0: test eax, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x21); // 413fa2: mov dword ptr [esp + 0x14], 0x21
        if (R.zf) { pc = 0x413fb6; continue; } // 413faa: je 0x413fb6
        pc = 0x413fac; continue;
      case 0x413fac:
        R.push((R.edi >>> 0)); // 413fac: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 413fad: mov ecx, eax
        R.call(0x66e030, { n: 1, thisEcx: true, calleeClean: true }); // 413faf: call 0x66e030
        pc = 0x413fb8; continue; // 413fb4: jmp 0x413fb8
      case 0x413fb6:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 413fb6: xor eax, eax
        pc = 0x413fb8; continue;
      case 0x413fb8:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 413fb8: mov ecx, dword ptr [esi + 8]
        R.m.w32(((R.ecx + 0x74) | 0) >>> 0, (R.eax >>> 0)); // 413fbb: mov dword ptr [ecx + 0x74], eax
        pc = 0x413fbe; continue;
      case 0x413fbe:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 413fbe: mov ecx, dword ptr [esp + 0xc]
        R.edi = (R.pop()) | 0; // 413fc2: pop edi
        R.esi = (R.pop()) | 0; // 413fc3: pop esi
        /* fs */ // 413fc4: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 413fcb: add esp, 0x10
        return R.ret(1); // 413fce: ret 4
      default: throw new Error(`f_4135b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
