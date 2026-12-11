// 0x92b4b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 49ee70=1tc, 518640=0t, 518790=0t, 51fc00=1tc, 5223a0=133t, 5e8290=9, 90d130=0, 92b8b0=0, 944c9f=0, 944cf1=1, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_92b4b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x92b4b0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x92b4b0:
        R.push(0xffffffff); // 92b4b0: push -1
        R.push(0x965f39); // 92b4b2: push 0x965f39
        R.eax = (0) | 0; // 92b4b7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 92b4bd: push eax
        /* fs */ // 92b4be: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 92b4c5: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 92b4cb: push ebx
        R.push((R.esi >>> 0)); // 92b4cc: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 92b4cd: mov esi, ecx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 92b4cf: mov dword ptr [esp + 0xc], esi
        R.call(0x518640, { n: 0, thisEcx: true, calleeClean: false }); // 92b4d3: call 0x518640
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x220) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92b4d8: mov ax, word ptr [esp + 0x220]
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 92b4e0: mov ecx, dword ptr [esp + 0x224]
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 92b4e7: mov word ptr [esi + 0x40], ax
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 92b4eb: xor ebx, ebx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 92b4ed: mov dword ptr [esi + 4], ecx
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 92b4f0: mov al, 3
        R.push(0x1); // 92b4f2: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 92b4f4: mov ecx, esi
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, (R.ebx >>> 0)); // 92b4f6: mov dword ptr [esp + 0x21c], ebx
        R.m.w32(((R.esi) | 0) >>> 0, 0x971250); // 92b4fd: mov dword ptr [esi], 0x971250
        R.m.w8(((R.esi + 0xab) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 92b503: mov byte ptr [esi + 0xab], bl
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0xff); // 92b509: mov byte ptr [esi + 0x44], 0xff
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, (R.ebx >>> 0)); // 92b50d: mov dword ptr [esi + 0x2c], ebx
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, 0xffffffff); // 92b510: mov dword ptr [esi + 0x30], 0xffffffff
        R.m.w8(((R.esi + 0x42) | 0) >>> 0, 0x2); // 92b517: mov byte ptr [esi + 0x42], 2
        R.m.w8(((R.esi + 0x52) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 92b51b: mov byte ptr [esi + 0x52], al
        R.m.w8(((R.esi + 0x49) | 0) >>> 0, 0x7); // 92b51e: mov byte ptr [esi + 0x49], 7
        R.m.w8(((R.esi + 0x4a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 92b522: mov byte ptr [esi + 0x4a], al
        R.m.w8(((R.esi + 0x50) | 0) >>> 0, 0xff); // 92b525: mov byte ptr [esi + 0x50], 0xff
        R.m.w8(((R.esi + 0xb1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 92b529: mov byte ptr [esi + 0xb1], bl
        R.call(0x51fc00, { n: 1, thisEcx: true, calleeClean: true }); // 92b52f: call 0x51fc00
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92b534: test eax, eax
        if (!R.zf) { pc = 0x92b660; continue; } // 92b536: jne 0x92b660
        pc = 0x92b53c; continue;
      case 0x92b53c:
        R.ecx = ((R.esi >>> 0)) | 0; // 92b53c: mov ecx, esi
        R.call(0x92b8b0, { n: 0, thisEcx: false, calleeClean: false }); // 92b53e: call 0x92b8b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92b543: test eax, eax
        if (!R.cL) { pc = 0x92b577; continue; } // 92b545: jge 0x92b577
        pc = 0x92b547; continue;
      case 0x92b547:
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 92b547: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 92b54b: lea eax, [esp + 0x110]
        R.push((R.edx >>> 0)); // 92b552: push edx
        R.push((R.eax >>> 0)); // 92b553: push eax
        R.push((R.ebx >>> 0)); // 92b554: push ebx
        R.push((R.ebx >>> 0)); // 92b555: push ebx
        R.push(0xad5848); // 92b556: push 0xad5848
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92b55b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92b560: add esp, 0x14
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 92b563: lea ecx, [esp + 0x10]
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 92b567: lea edx, [esp + 0x110]
        R.push(0x41); // 92b56e: push 0x41
        R.push((R.ecx >>> 0)); // 92b570: push ecx
        R.push((R.edx >>> 0)); // 92b571: push edx
        pc = 0x92b629; continue; // 92b572: jmp 0x92b629
      case 0x92b577:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 92b577: mov eax, dword ptr [esi]
        R.ecx = (((R.esi + 0x3a) | 0)) | 0; // 92b579: lea ecx, [esi + 0x3a]
        R.push((R.ebx >>> 0)); // 92b57c: push ebx
        R.edx = (((R.esi + 0x3c) | 0)) | 0; // 92b57d: lea edx, [esi + 0x3c]
        R.push((R.ecx >>> 0)); // 92b580: push ecx
        R.push((R.edx >>> 0)); // 92b581: push edx
        R.push(0xffffffff); // 92b582: push -1
        R.ecx = ((R.esi >>> 0)) | 0; // 92b584: mov ecx, esi
        R.callInd(R.m.u32(((R.eax + 0x3c) | 0) >>> 0)); // 92b586: call dword ptr [eax + 0x3c]
        R.ecx = ((R.esi >>> 0)) | 0; // 92b589: mov ecx, esi
        R.m.w32(((R.esi + 0xa3) | 0) >>> 0, (R.eax >>> 0)); // 92b58b: mov dword ptr [esi + 0xa3], eax
        R.call(0x518790, { n: 0, thisEcx: true, calleeClean: false }); // 92b591: call 0x518790
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92b596: test eax, eax
        if (!R.cL) { pc = 0x92b5c7; continue; } // 92b598: jge 0x92b5c7
        pc = 0x92b59a; continue;
      case 0x92b59a:
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 92b59a: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 92b5a1: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 92b5a5: push eax
        R.push((R.ecx >>> 0)); // 92b5a6: push ecx
        R.push((R.ebx >>> 0)); // 92b5a7: push ebx
        R.push((R.ebx >>> 0)); // 92b5a8: push ebx
        R.push(0xad5848); // 92b5a9: push 0xad5848
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92b5ae: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92b5b3: add esp, 0x14
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 92b5b6: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 92b5bd: lea eax, [esp + 0x10]
        R.push(0x4f); // 92b5c1: push 0x4f
        R.push((R.edx >>> 0)); // 92b5c3: push edx
        R.push((R.eax >>> 0)); // 92b5c4: push eax
        pc = 0x92b629; continue; // 92b5c5: jmp 0x92b629
      case 0x92b5c7:
        R.push(0x5ce); // 92b5c7: push 0x5ce
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 92b5cc: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92b5d1: add esp, 4
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 92b5d4: mov dword ptr [esp + 8], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 92b5d8: cmp eax, ebx
        R.m.w8(((R.esp + 0x218) | 0) >>> 0, 0x1); // 92b5da: mov byte ptr [esp + 0x218], 1
        if (R.zf) { pc = 0x92b5ee; continue; } // 92b5e2: je 0x92b5ee
        pc = 0x92b5e4; continue;
      case 0x92b5e4:
        R.push((R.esi >>> 0)); // 92b5e4: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 92b5e5: mov ecx, eax
        R.call(0x49ee70, { n: 1, thisEcx: true, calleeClean: true }); // 92b5e7: call 0x49ee70
        pc = 0x92b5f0; continue; // 92b5ec: jmp 0x92b5f0
      case 0x92b5ee:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 92b5ee: xor eax, eax
        pc = 0x92b5f0; continue;
      case 0x92b5f0:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 92b5f0: cmp eax, ebx
        R.m.w8(((R.esp + 0x218) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 92b5f2: mov byte ptr [esp + 0x218], bl
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 92b5f9: mov dword ptr [esi + 8], eax
        if (!R.zf) { pc = 0x92b659; continue; } // 92b5fc: jne 0x92b659
        pc = 0x92b5fe; continue;
      case 0x92b5fe:
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 92b5fe: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 92b605: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 92b609: push ecx
        R.push((R.edx >>> 0)); // 92b60a: push edx
        R.push((R.ebx >>> 0)); // 92b60b: push ebx
        R.push((R.ebx >>> 0)); // 92b60c: push ebx
        R.push(0xad5848); // 92b60d: push 0xad5848
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92b612: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92b617: add esp, 0x14
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 92b61a: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 92b621: lea ecx, [esp + 0x10]
        R.push(0x56); // 92b625: push 0x56
        R.push((R.eax >>> 0)); // 92b627: push eax
        R.push((R.ecx >>> 0)); // 92b628: push ecx
        pc = 0x92b629; continue;
      case 0x92b629:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 92b629: call 0x90d130
        R.push((R.eax >>> 0)); // 92b62e: push eax
        R.push(0x9870e8); // 92b62f: push 0x9870e8
        R.push(0xae24d0); // 92b634: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 92b639: call 0x944c9f
        R.push((R.ebx >>> 0)); // 92b63e: push ebx
        R.push(0xae24d0); // 92b63f: push 0xae24d0
        R.push(0x9870e0); // 92b644: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 92b649: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 92b64e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 92b651: mov dword ptr [0xb67a34], ebx
        pc = 0x92b660; continue; // 92b657: jmp 0x92b660
      case 0x92b659:
        R.ecx = ((R.esi >>> 0)) | 0; // 92b659: mov ecx, esi
        R.call(0x5223a0, { n: 133, thisEcx: true, calleeClean: false }); // 92b65b: call 0x5223a0
        pc = 0x92b660; continue;
      case 0x92b660:
        R.ecx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 92b660: mov ecx, dword ptr [esp + 0x210]
        R.eax = ((R.esi >>> 0)) | 0; // 92b667: mov eax, esi
        R.esi = (R.pop()) | 0; // 92b669: pop esi
        R.ebx = (R.pop()) | 0; // 92b66a: pop ebx
        /* fs */ // 92b66b: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 92b672: add esp, 0x214
        return R.ret(2); // 92b678: ret 8
      default: throw new Error(`f_92b4b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
