// 0x9022e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 49ee70=1tc, 518640=0t, 518790=0t, 51fc00=1tc, 5223a0=133t, 5e8290=9, 902b90=0t, 9035a0=1tc, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9022e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9022e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x9022e0:
        R.push(0xffffffff); // 9022e0: push -1
        R.push(0x9651d9); // 9022e2: push 0x9651d9
        R.eax = (0) | 0; // 9022e7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 9022ed: push eax
        /* fs */ // 9022ee: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 9022f5: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 9022fb: push ebx
        R.push((R.esi >>> 0)); // 9022fc: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 9022fd: mov esi, ecx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 9022ff: mov dword ptr [esp + 0xc], esi
        R.call(0x518640, { n: 0, thisEcx: true, calleeClean: false }); // 902303: call 0x518640
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x220) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 902308: mov ax, word ptr [esp + 0x220]
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 902310: mov ecx, dword ptr [esp + 0x224]
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 902317: mov word ptr [esi + 0x40], ax
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 90231b: xor ebx, ebx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 90231d: mov dword ptr [esi + 4], ecx
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 902320: mov al, 3
        R.push(0x1); // 902322: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 902324: mov ecx, esi
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, (R.ebx >>> 0)); // 902326: mov dword ptr [esp + 0x21c], ebx
        R.m.w32(((R.esi) | 0) >>> 0, 0x970790); // 90232d: mov dword ptr [esi], 0x970790
        R.m.w8(((R.esi + 0xab) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 902333: mov byte ptr [esi + 0xab], bl
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0xff); // 902339: mov byte ptr [esi + 0x44], 0xff
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, 0xffffffff); // 90233d: mov dword ptr [esi + 0x30], 0xffffffff
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, (R.ebx >>> 0)); // 902344: mov dword ptr [esi + 0x2c], ebx
        R.m.w8(((R.esi + 0x42) | 0) >>> 0, 0x2); // 902347: mov byte ptr [esi + 0x42], 2
        R.m.w8(((R.esi + 0x52) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 90234b: mov byte ptr [esi + 0x52], al
        R.m.w8(((R.esi + 0x49) | 0) >>> 0, 0x7); // 90234e: mov byte ptr [esi + 0x49], 7
        R.m.w8(((R.esi + 0x4a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 902352: mov byte ptr [esi + 0x4a], al
        R.m.w8(((R.esi + 0x50) | 0) >>> 0, 0x1); // 902355: mov byte ptr [esi + 0x50], 1
        R.m.w8(((R.esi + 0xb1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 902359: mov byte ptr [esi + 0xb1], bl
        R.call(0x51fc00, { n: 1, thisEcx: true, calleeClean: true }); // 90235f: call 0x51fc00
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 902364: test eax, eax
        if (!R.zf) { pc = 0x9024a7; continue; } // 902366: jne 0x9024a7
        pc = 0x90236c; continue;
      case 0x90236c:
        R.ecx = (R.m.u32(((0xde1f58) | 0) >>> 0)) | 0; // 90236c: mov ecx, dword ptr [0xde1f58]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 902372: cmp ecx, ebx
        if (R.zf) { pc = 0x90237c; continue; } // 902374: je 0x90237c
        pc = 0x902376; continue;
      case 0x902376:
        R.push((R.ebx >>> 0)); // 902376: push ebx
        R.call(0x9035a0, { n: 1, thisEcx: true, calleeClean: true }); // 902377: call 0x9035a0
        pc = 0x90237c; continue;
      case 0x90237c:
        R.ecx = ((R.esi >>> 0)) | 0; // 90237c: mov ecx, esi
        R.call(0x902b90, { n: 0, thisEcx: true, calleeClean: false }); // 90237e: call 0x902b90
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 902383: test eax, eax
        if (!R.zf) { pc = 0x9023b7; continue; } // 902385: jne 0x9023b7
        pc = 0x902387; continue;
      case 0x902387:
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 902387: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 90238b: lea eax, [esp + 0x110]
        R.push((R.edx >>> 0)); // 902392: push edx
        R.push((R.eax >>> 0)); // 902393: push eax
        R.push((R.ebx >>> 0)); // 902394: push ebx
        R.push((R.ebx >>> 0)); // 902395: push ebx
        R.push(0xaa19e0); // 902396: push 0xaa19e0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 90239b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 9023a0: add esp, 0x14
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 9023a3: lea ecx, [esp + 0x10]
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 9023a7: lea edx, [esp + 0x110]
        R.push(0x54); // 9023ae: push 0x54
        R.push((R.ecx >>> 0)); // 9023b0: push ecx
        R.push((R.edx >>> 0)); // 9023b1: push edx
        pc = 0x902470; continue; // 9023b2: jmp 0x902470
      case 0x9023b7:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 9023b7: mov eax, dword ptr [esi]
        R.ecx = (((R.esi + 0x3a) | 0)) | 0; // 9023b9: lea ecx, [esi + 0x3a]
        R.push((R.ebx >>> 0)); // 9023bc: push ebx
        R.edx = (((R.esi + 0x3c) | 0)) | 0; // 9023bd: lea edx, [esi + 0x3c]
        R.push((R.ecx >>> 0)); // 9023c0: push ecx
        R.push((R.edx >>> 0)); // 9023c1: push edx
        R.push(0xffffffff); // 9023c2: push -1
        R.ecx = ((R.esi >>> 0)) | 0; // 9023c4: mov ecx, esi
        R.m.w32(((R.esi + 0x28) | 0) >>> 0, 0x2dc6c0); // 9023c6: mov dword ptr [esi + 0x28], 0x2dc6c0
        R.callInd(R.m.u32(((R.eax + 0x3c) | 0) >>> 0)); // 9023cd: call dword ptr [eax + 0x3c]
        R.ecx = ((R.esi >>> 0)) | 0; // 9023d0: mov ecx, esi
        R.m.w32(((R.esi + 0xa3) | 0) >>> 0, (R.eax >>> 0)); // 9023d2: mov dword ptr [esi + 0xa3], eax
        R.call(0x518790, { n: 0, thisEcx: true, calleeClean: false }); // 9023d8: call 0x518790
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9023dd: test eax, eax
        if (!R.zf) { pc = 0x90240e; continue; } // 9023df: jne 0x90240e
        pc = 0x9023e1; continue;
      case 0x9023e1:
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 9023e1: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 9023e8: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 9023ec: push eax
        R.push((R.ecx >>> 0)); // 9023ed: push ecx
        R.push((R.ebx >>> 0)); // 9023ee: push ebx
        R.push((R.ebx >>> 0)); // 9023ef: push ebx
        R.push(0xaa19e0); // 9023f0: push 0xaa19e0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 9023f5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 9023fa: add esp, 0x14
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 9023fd: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 902404: lea eax, [esp + 0x10]
        R.push(0x62); // 902408: push 0x62
        R.push((R.edx >>> 0)); // 90240a: push edx
        R.push((R.eax >>> 0)); // 90240b: push eax
        pc = 0x902470; continue; // 90240c: jmp 0x902470
      case 0x90240e:
        R.push(0x5ce); // 90240e: push 0x5ce
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 902413: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 902418: add esp, 4
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 90241b: mov dword ptr [esp + 8], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 90241f: cmp eax, ebx
        R.m.w8(((R.esp + 0x218) | 0) >>> 0, 0x1); // 902421: mov byte ptr [esp + 0x218], 1
        if (R.zf) { pc = 0x902435; continue; } // 902429: je 0x902435
        pc = 0x90242b; continue;
      case 0x90242b:
        R.push((R.esi >>> 0)); // 90242b: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 90242c: mov ecx, eax
        R.call(0x49ee70, { n: 1, thisEcx: true, calleeClean: true }); // 90242e: call 0x49ee70
        pc = 0x902437; continue; // 902433: jmp 0x902437
      case 0x902435:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 902435: xor eax, eax
        pc = 0x902437; continue;
      case 0x902437:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 902437: cmp eax, ebx
        R.m.w8(((R.esp + 0x218) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 902439: mov byte ptr [esp + 0x218], bl
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 902440: mov dword ptr [esi + 8], eax
        if (!R.zf) { pc = 0x9024a0; continue; } // 902443: jne 0x9024a0
        pc = 0x902445; continue;
      case 0x902445:
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 902445: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 90244c: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 902450: push ecx
        R.push((R.edx >>> 0)); // 902451: push edx
        R.push((R.ebx >>> 0)); // 902452: push ebx
        R.push((R.ebx >>> 0)); // 902453: push ebx
        R.push(0xaa19e0); // 902454: push 0xaa19e0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 902459: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 90245e: add esp, 0x14
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 902461: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 902468: lea ecx, [esp + 0x10]
        R.push(0x69); // 90246c: push 0x69
        R.push((R.eax >>> 0)); // 90246e: push eax
        R.push((R.ecx >>> 0)); // 90246f: push ecx
        pc = 0x902470; continue;
      case 0x902470:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 902470: call 0x90d130
        R.push((R.eax >>> 0)); // 902475: push eax
        R.push(0x9870e8); // 902476: push 0x9870e8
        R.push(0xae24d0); // 90247b: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 902480: call 0x944c9f
        R.push((R.ebx >>> 0)); // 902485: push ebx
        R.push(0xae24d0); // 902486: push 0xae24d0
        R.push(0x9870e0); // 90248b: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 902490: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 902495: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 902498: mov dword ptr [0xb67a34], ebx
        pc = 0x9024a7; continue; // 90249e: jmp 0x9024a7
      case 0x9024a0:
        R.ecx = ((R.esi >>> 0)) | 0; // 9024a0: mov ecx, esi
        R.call(0x5223a0, { n: 133, thisEcx: true, calleeClean: false }); // 9024a2: call 0x5223a0
        pc = 0x9024a7; continue;
      case 0x9024a7:
        R.ecx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 9024a7: mov ecx, dword ptr [esp + 0x210]
        R.eax = ((R.esi >>> 0)) | 0; // 9024ae: mov eax, esi
        R.esi = (R.pop()) | 0; // 9024b0: pop esi
        R.ebx = (R.pop()) | 0; // 9024b1: pop ebx
        /* fs */ // 9024b2: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 9024b9: add esp, 0x214
        return R.ret(2); // 9024bf: ret 8
      default: throw new Error(`f_9022e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
