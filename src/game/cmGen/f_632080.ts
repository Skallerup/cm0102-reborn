// 0x632080 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 49ee70=1tc, 518640=0t, 518790=0t, 51fc00=1tc, 5223a0=133t, 5e8290=9, 632480=0, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_632080(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x632080;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x632080:
        R.push(0xffffffff); // 632080: push -1
        R.push(0x95b219); // 632082: push 0x95b219
        R.eax = (0) | 0; // 632087: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 63208d: push eax
        /* fs */ // 63208e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 632095: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 63209b: push ebx
        R.push((R.esi >>> 0)); // 63209c: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 63209d: mov esi, ecx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 63209f: mov dword ptr [esp + 0xc], esi
        R.call(0x518640, { n: 0, thisEcx: true, calleeClean: false }); // 6320a3: call 0x518640
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x220) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6320a8: mov ax, word ptr [esp + 0x220]
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 6320b0: mov ecx, dword ptr [esp + 0x224]
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6320b7: mov word ptr [esi + 0x40], ax
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 6320bb: xor ebx, ebx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 6320bd: mov dword ptr [esi + 4], ecx
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 6320c0: mov al, 2
        R.push(0x1); // 6320c2: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 6320c4: mov ecx, esi
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, (R.ebx >>> 0)); // 6320c6: mov dword ptr [esp + 0x21c], ebx
        R.m.w32(((R.esi) | 0) >>> 0, 0x96bad8); // 6320cd: mov dword ptr [esi], 0x96bad8
        R.m.w8(((R.esi + 0xab) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6320d3: mov byte ptr [esi + 0xab], bl
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0xff); // 6320d9: mov byte ptr [esi + 0x44], 0xff
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, (R.ebx >>> 0)); // 6320dd: mov dword ptr [esi + 0x2c], ebx
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, 0xffffffff); // 6320e0: mov dword ptr [esi + 0x30], 0xffffffff
        R.m.w8(((R.esi + 0x42) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6320e7: mov byte ptr [esi + 0x42], al
        R.m.w8(((R.esi + 0x52) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6320ea: mov byte ptr [esi + 0x52], al
        R.m.w8(((R.esi + 0x49) | 0) >>> 0, 0x7); // 6320ed: mov byte ptr [esi + 0x49], 7
        R.m.w8(((R.esi + 0x4a) | 0) >>> 0, 0x3); // 6320f1: mov byte ptr [esi + 0x4a], 3
        R.m.w8(((R.esi + 0x50) | 0) >>> 0, 0xff); // 6320f5: mov byte ptr [esi + 0x50], 0xff
        R.m.w8(((R.esi + 0xb1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6320f9: mov byte ptr [esi + 0xb1], bl
        R.call(0x51fc00, { n: 1, thisEcx: true, calleeClean: true }); // 6320ff: call 0x51fc00
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 632104: test eax, eax
        if (!R.zf) { pc = 0x632230; continue; } // 632106: jne 0x632230
        pc = 0x63210c; continue;
      case 0x63210c:
        R.ecx = ((R.esi >>> 0)) | 0; // 63210c: mov ecx, esi
        R.call(0x632480, { n: 0, thisEcx: false, calleeClean: false }); // 63210e: call 0x632480
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 632113: test eax, eax
        if (!R.cL) { pc = 0x632147; continue; } // 632115: jge 0x632147
        pc = 0x632117; continue;
      case 0x632117:
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 632117: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 63211b: lea eax, [esp + 0x110]
        R.push((R.edx >>> 0)); // 632122: push edx
        R.push((R.eax >>> 0)); // 632123: push eax
        R.push((R.ebx >>> 0)); // 632124: push ebx
        R.push((R.ebx >>> 0)); // 632125: push ebx
        R.push(0x9e9d94); // 632126: push 0x9e9d94
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 63212b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 632130: add esp, 0x14
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 632133: lea ecx, [esp + 0x10]
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 632137: lea edx, [esp + 0x110]
        R.push(0x41); // 63213e: push 0x41
        R.push((R.ecx >>> 0)); // 632140: push ecx
        R.push((R.edx >>> 0)); // 632141: push edx
        pc = 0x6321f9; continue; // 632142: jmp 0x6321f9
      case 0x632147:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 632147: mov eax, dword ptr [esi]
        R.ecx = (((R.esi + 0x3a) | 0)) | 0; // 632149: lea ecx, [esi + 0x3a]
        R.push((R.ebx >>> 0)); // 63214c: push ebx
        R.edx = (((R.esi + 0x3c) | 0)) | 0; // 63214d: lea edx, [esi + 0x3c]
        R.push((R.ecx >>> 0)); // 632150: push ecx
        R.push((R.edx >>> 0)); // 632151: push edx
        R.push(0xffffffff); // 632152: push -1
        R.ecx = ((R.esi >>> 0)) | 0; // 632154: mov ecx, esi
        R.callInd(R.m.u32(((R.eax + 0x3c) | 0) >>> 0)); // 632156: call dword ptr [eax + 0x3c]
        R.ecx = ((R.esi >>> 0)) | 0; // 632159: mov ecx, esi
        R.m.w32(((R.esi + 0xa3) | 0) >>> 0, (R.eax >>> 0)); // 63215b: mov dword ptr [esi + 0xa3], eax
        R.call(0x518790, { n: 0, thisEcx: true, calleeClean: false }); // 632161: call 0x518790
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 632166: test eax, eax
        if (!R.cL) { pc = 0x632197; continue; } // 632168: jge 0x632197
        pc = 0x63216a; continue;
      case 0x63216a:
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 63216a: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 632171: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 632175: push eax
        R.push((R.ecx >>> 0)); // 632176: push ecx
        R.push((R.ebx >>> 0)); // 632177: push ebx
        R.push((R.ebx >>> 0)); // 632178: push ebx
        R.push(0x9e9d94); // 632179: push 0x9e9d94
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 63217e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 632183: add esp, 0x14
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 632186: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 63218d: lea eax, [esp + 0x10]
        R.push(0x4f); // 632191: push 0x4f
        R.push((R.edx >>> 0)); // 632193: push edx
        R.push((R.eax >>> 0)); // 632194: push eax
        pc = 0x6321f9; continue; // 632195: jmp 0x6321f9
      case 0x632197:
        R.push(0x5ce); // 632197: push 0x5ce
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 63219c: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6321a1: add esp, 4
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 6321a4: mov dword ptr [esp + 8], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 6321a8: cmp eax, ebx
        R.m.w8(((R.esp + 0x218) | 0) >>> 0, 0x1); // 6321aa: mov byte ptr [esp + 0x218], 1
        if (R.zf) { pc = 0x6321be; continue; } // 6321b2: je 0x6321be
        pc = 0x6321b4; continue;
      case 0x6321b4:
        R.push((R.esi >>> 0)); // 6321b4: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 6321b5: mov ecx, eax
        R.call(0x49ee70, { n: 1, thisEcx: true, calleeClean: true }); // 6321b7: call 0x49ee70
        pc = 0x6321c0; continue; // 6321bc: jmp 0x6321c0
      case 0x6321be:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6321be: xor eax, eax
        pc = 0x6321c0; continue;
      case 0x6321c0:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 6321c0: cmp eax, ebx
        R.m.w8(((R.esp + 0x218) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6321c2: mov byte ptr [esp + 0x218], bl
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 6321c9: mov dword ptr [esi + 8], eax
        if (!R.zf) { pc = 0x632229; continue; } // 6321cc: jne 0x632229
        pc = 0x6321ce; continue;
      case 0x6321ce:
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 6321ce: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 6321d5: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 6321d9: push ecx
        R.push((R.edx >>> 0)); // 6321da: push edx
        R.push((R.ebx >>> 0)); // 6321db: push ebx
        R.push((R.ebx >>> 0)); // 6321dc: push ebx
        R.push(0x9e9d94); // 6321dd: push 0x9e9d94
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6321e2: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6321e7: add esp, 0x14
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 6321ea: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 6321f1: lea ecx, [esp + 0x10]
        R.push(0x56); // 6321f5: push 0x56
        R.push((R.eax >>> 0)); // 6321f7: push eax
        R.push((R.ecx >>> 0)); // 6321f8: push ecx
        pc = 0x6321f9; continue;
      case 0x6321f9:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6321f9: call 0x90d130
        R.push((R.eax >>> 0)); // 6321fe: push eax
        R.push(0x9870e8); // 6321ff: push 0x9870e8
        R.push(0xae24d0); // 632204: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 632209: call 0x944c9f
        R.push((R.ebx >>> 0)); // 63220e: push ebx
        R.push(0xae24d0); // 63220f: push 0xae24d0
        R.push(0x9870e0); // 632214: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 632219: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 63221e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 632221: mov dword ptr [0xb67a34], ebx
        pc = 0x632230; continue; // 632227: jmp 0x632230
      case 0x632229:
        R.ecx = ((R.esi >>> 0)) | 0; // 632229: mov ecx, esi
        R.call(0x5223a0, { n: 133, thisEcx: true, calleeClean: false }); // 63222b: call 0x5223a0
        pc = 0x632230; continue;
      case 0x632230:
        R.ecx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 632230: mov ecx, dword ptr [esp + 0x210]
        R.eax = ((R.esi >>> 0)) | 0; // 632237: mov eax, esi
        R.esi = (R.pop()) | 0; // 632239: pop esi
        R.ebx = (R.pop()) | 0; // 63223a: pop ebx
        /* fs */ // 63223b: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 632242: add esp, 0x214
        return R.ret(2); // 632248: ret 8
      default: throw new Error(`f_632080: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
