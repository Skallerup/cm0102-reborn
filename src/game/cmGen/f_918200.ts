// 0x918200 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 49ee70=1tc, 5e8290=9, 682200=0t, 687b10=1tc, 68d020=0t, 90d130=0, 9191e0=0t, 919e30=0t, 91b760=133t, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_918200(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x918200;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x918200:
        R.push(0xffffffff); // 918200: push -1
        R.push(0x965957); // 918202: push 0x965957
        R.eax = (0) | 0; // 918207: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 91820d: push eax
        /* fs */ // 91820e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 918215: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 91821b: push ebx
        R.push((R.ebp >>> 0)); // 91821c: push ebp
        R.push((R.esi >>> 0)); // 91821d: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 91821e: mov esi, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 918220: mov dword ptr [esp + 0x10], esi
        R.call(0x682200, { n: 0, thisEcx: true, calleeClean: false }); // 918224: call 0x682200
        R.ebp = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 918229: mov ebp, dword ptr [esp + 0x224]
        R.eax = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 918230: mov eax, dword ptr [esp + 0x228]
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 918237: movsx edx, bp
        R.m.w32(((R.esi) | 0) >>> 0, 0x970cc4); // 91823a: mov dword ptr [esi], 0x970cc4
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 918240: mov word ptr [esi + 0x40], bp
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 918244: mov dword ptr [esi + 4], eax
        R.m.w8(((R.esi + 0x42) | 0) >>> 0, 0x4); // 918247: mov byte ptr [esi + 0x42], 4
        R.ecx = (R.m.u32(((0x9cf77c) | 0) >>> 0)) | 0; // 91824b: mov ecx, dword ptr [0x9cf77c]
        R.edx = (R.sub((R.edx >>> 0), 0x7d0, 32)) | 0; // 918251: sub edx, 0x7d0
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 918257: xor ebx, ebx
        R.edx = (R.logic((R.edx >>> 0) & 0x80000003, 32)) | 0; // 918259: and edx, 0x80000003
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, (R.ebx >>> 0)); // 91825f: mov dword ptr [esp + 0x21c], ebx
        R.m.w32(((R.esi + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 918266: mov dword ptr [esi + 0x1c], ecx
        R.m.w32(((R.esi + 0x20) | 0) >>> 0, 0xffffffff); // 918269: mov dword ptr [esi + 0x20], 0xffffffff
        R.m.w32(((R.esi + 0xf7) | 0) >>> 0, (R.ebx >>> 0)); // 918270: mov dword ptr [esi + 0xf7], ebx
        R.m.w32(((R.esi + 0xee) | 0) >>> 0, (R.ebx >>> 0)); // 918276: mov dword ptr [esi + 0xee], ebx
        R.m.w32(((R.esi + 0xf2) | 0) >>> 0, (R.ebx >>> 0)); // 91827c: mov dword ptr [esi + 0xf2], ebx
        R.m.w32(((R.esi + 0xfb) | 0) >>> 0, (R.ebx >>> 0)); // 918282: mov dword ptr [esi + 0xfb], ebx
        R.m.w8(((R.esi + 0xf6) | 0) >>> 0, 0x1); // 918288: mov byte ptr [esi + 0xf6], 1
        R.m.w8(((R.esi + 0x50) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 91828f: mov byte ptr [esi + 0x50], bl
        if (!R.sf) { pc = 0x918299; continue; } // 918292: jns 0x918299
        pc = 0x918294; continue;
      case 0x918294:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 918294: dec edx
        R.edx = (R.logic((R.edx >>> 0) | 0xfffffffc, 32)) | 0; // 918295: or edx, 0xfffffffc
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 918298: inc edx
        pc = 0x918299; continue;
      case 0x918299:
        R.sub((R.edx >>> 0), 0x1, 32); // 918299: cmp edx, 1
        if (!R.zf) { pc = 0x9182a5; continue; } // 91829c: jne 0x9182a5
        pc = 0x91829e; continue;
      case 0x91829e:
        R.eax = (((R.ebp + -0x1) | 0)) | 0; // 91829e: lea eax, [ebp - 1]
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 9182a1: mov word ptr [esi + 0x40], ax
        pc = 0x9182a5; continue;
      case 0x9182a5:
        R.ecx = (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 9182a5: movsx ecx, word ptr [esi + 0x40]
        R.ecx = (R.sub((R.ecx >>> 0), 0x7d0, 32)) | 0; // 9182a9: sub ecx, 0x7d0
        R.ecx = (R.logic((R.ecx >>> 0) & 0x80000003, 32)) | 0; // 9182af: and ecx, 0x80000003
        if (!R.sf) { pc = 0x9182bc; continue; } // 9182b5: jns 0x9182bc
        pc = 0x9182b7; continue;
      case 0x9182b7:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 9182b7: dec ecx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xfffffffc, 32)) | 0; // 9182b8: or ecx, 0xfffffffc
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 9182bb: inc ecx
        pc = 0x9182bc; continue;
      case 0x9182bc:
        if (R.zf) { pc = 0x9182db; continue; } // 9182bc: je 0x9182db
        pc = 0x9182be; continue;
      case 0x9182be:
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x40) | 0) >>> 0), 1, 16)); // 9182be: inc word ptr [esi + 0x40]
        R.edx = (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 9182c2: movsx edx, word ptr [esi + 0x40]
        R.edx = (R.sub((R.edx >>> 0), 0x7d0, 32)) | 0; // 9182c6: sub edx, 0x7d0
        R.edx = (R.logic((R.edx >>> 0) & 0x80000003, 32)) | 0; // 9182cc: and edx, 0x80000003
        if (!R.sf) { pc = 0x9182d9; continue; } // 9182d2: jns 0x9182d9
        pc = 0x9182d4; continue;
      case 0x9182d4:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 9182d4: dec edx
        R.edx = (R.logic((R.edx >>> 0) | 0xfffffffc, 32)) | 0; // 9182d5: or edx, 0xfffffffc
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 9182d8: inc edx
        pc = 0x9182d9; continue;
      case 0x9182d9:
        if (!R.zf) { pc = 0x9182be; continue; } // 9182d9: jne 0x9182be
        pc = 0x9182db; continue;
      case 0x9182db:
        R.eax = (0x7d4) | 0; // 9182db: mov eax, 0x7d4
        R.sub(R.m.u16(((R.esi + 0x40) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 9182e0: cmp word ptr [esi + 0x40], ax
        if (!R.cL) { pc = 0x9182ea; continue; } // 9182e4: jge 0x9182ea
        pc = 0x9182e6; continue;
      case 0x9182e6:
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 9182e6: mov word ptr [esi + 0x40], ax
        pc = 0x9182ea; continue;
      case 0x9182ea:
        R.push(0xe); // 9182ea: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 9182ec: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 9182f1: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 9182f4: mov dword ptr [esp + 0xc], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 9182f8: cmp eax, ebx
        R.m.w8(((R.esp + 0x21c) | 0) >>> 0, 0x1); // 9182fa: mov byte ptr [esp + 0x21c], 1
        if (R.zf) { pc = 0x91830d; continue; } // 918302: je 0x91830d
        pc = 0x918304; continue;
      case 0x918304:
        R.ecx = ((R.eax >>> 0)) | 0; // 918304: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 918306: call 0x68d020
        pc = 0x91830f; continue; // 91830b: jmp 0x91830f
      case 0x91830d:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 91830d: xor eax, eax
        pc = 0x91830f; continue;
      case 0x91830f:
        R.push(0x1); // 91830f: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 918311: mov ecx, esi
        R.m.w8(((R.esp + 0x220) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 918313: mov byte ptr [esp + 0x220], bl
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 91831a: mov dword ptr [esi + 0x10], eax
        R.m.w8(((R.esi + 0x51) | 0) >>> 0, 0xf); // 91831d: mov byte ptr [esi + 0x51], 0xf
        R.call(0x687b10, { n: 1, thisEcx: true, calleeClean: true }); // 918321: call 0x687b10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 918326: test eax, eax
        if (!R.zf) { pc = 0x91847c; continue; } // 918328: jne 0x91847c
        pc = 0x91832e; continue;
      case 0x91832e:
        R.ecx = ((R.esi >>> 0)) | 0; // 91832e: mov ecx, esi
        R.m.w16(((R.esi + 0xd9) | 0) >>> 0, 0x24); // 918330: mov word ptr [esi + 0xd9], 0x24
        R.call(0x919e30, { n: 0, thisEcx: true, calleeClean: false }); // 918339: call 0x919e30
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xf6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 91833e: mov al, byte ptr [esi + 0xf6]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 918344: cmp al, bl
        if (!R.zf) { pc = 0x918351; continue; } // 918346: jne 0x918351
        pc = 0x918348; continue;
      case 0x918348:
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, 0xb); // 918348: mov dword ptr [esi + 0x2c], 0xb
        pc = 0x918376; continue; // 91834f: jmp 0x918376
      case 0x918351:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 918351: cmp al, 1
        if (!R.zf) { pc = 0x91835e; continue; } // 918353: jne 0x91835e
        pc = 0x918355; continue;
      case 0x918355:
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, 0xa); // 918355: mov dword ptr [esi + 0x2c], 0xa
        pc = 0x918376; continue; // 91835c: jmp 0x918376
      case 0x91835e:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 91835e: cmp al, 2
        if (!R.zf) { pc = 0x91836b; continue; } // 918360: jne 0x91836b
        pc = 0x918362; continue;
      case 0x918362:
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, 0xa); // 918362: mov dword ptr [esi + 0x2c], 0xa
        pc = 0x918376; continue; // 918369: jmp 0x918376
      case 0x91836b:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 91836b: cmp al, 3
        if (!R.zf) { pc = 0x918376; continue; } // 91836d: jne 0x918376
        pc = 0x91836f; continue;
      case 0x91836f:
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, 0x9); // 91836f: mov dword ptr [esi + 0x2c], 9
        pc = 0x918376; continue;
      case 0x918376:
        R.eax = (R.m.u32(((R.esi + 0x2c) | 0) >>> 0)) | 0; // 918376: mov eax, dword ptr [esi + 0x2c]
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0xff); // 918379: mov byte ptr [esi + 0x44], 0xff
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 91837d: cmp eax, ebx
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, 0xffffffff); // 91837f: mov dword ptr [esi + 0x30], 0xffffffff
        if (R.cLE) { pc = 0x918399; continue; } // 918386: jle 0x918399
        pc = 0x918388; continue;
      case 0x918388:
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 918388: shl eax, 2
        R.push((R.eax >>> 0)); // 91838b: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 91838c: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 918391: add esp, 4
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 918394: mov dword ptr [esi + 0xc], eax
        pc = 0x91839c; continue; // 918397: jmp 0x91839c
      case 0x918399:
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.ebx >>> 0)); // 918399: mov dword ptr [esi + 0xc], ebx
        pc = 0x91839c; continue;
      case 0x91839c:
        R.ecx = ((R.esi >>> 0)) | 0; // 91839c: mov ecx, esi
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, (R.ebx >>> 0)); // 91839e: mov dword ptr [esi + 0x45], ebx
        R.call(0x9191e0, { n: 0, thisEcx: true, calleeClean: false }); // 9183a1: call 0x9191e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9183a6: test eax, eax
        if (!R.zf) { pc = 0x918405; continue; } // 9183a8: jne 0x918405
        pc = 0x9183aa; continue;
      case 0x9183aa:
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 9183aa: lea ecx, [esp + 0x14]
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 9183ae: lea edx, [esp + 0x114]
        R.push((R.ecx >>> 0)); // 9183b5: push ecx
        R.push((R.edx >>> 0)); // 9183b6: push edx
        R.push((R.ebx >>> 0)); // 9183b7: push ebx
        R.push((R.ebx >>> 0)); // 9183b8: push ebx
        R.push(0xad4a6c); // 9183b9: push 0xad4a6c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 9183be: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 9183c3: add esp, 0x14
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 9183c6: lea eax, [esp + 0x14]
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 9183ca: lea ecx, [esp + 0x114]
        R.push(0x7f); // 9183d1: push 0x7f
        R.push((R.eax >>> 0)); // 9183d3: push eax
        R.push((R.ecx >>> 0)); // 9183d4: push ecx
        pc = 0x9183d5; continue;
      case 0x9183d5:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 9183d5: call 0x90d130
        R.push((R.eax >>> 0)); // 9183da: push eax
        R.push(0x9870e8); // 9183db: push 0x9870e8
        R.push(0xae24d0); // 9183e0: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 9183e5: call 0x944c9f
        R.push((R.ebx >>> 0)); // 9183ea: push ebx
        R.push(0xae24d0); // 9183eb: push 0xae24d0
        R.push(0x9870e0); // 9183f0: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 9183f5: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 9183fa: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 9183fd: mov dword ptr [0xb67a34], ebx
        pc = 0x91847c; continue; // 918403: jmp 0x91847c
      case 0x918405:
        R.push(0x5ce); // 918405: push 0x5ce
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 91840a: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 91840f: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 918412: mov dword ptr [esp + 0xc], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 918416: cmp eax, ebx
        R.m.w8(((R.esp + 0x21c) | 0) >>> 0, 0x2); // 918418: mov byte ptr [esp + 0x21c], 2
        if (R.zf) { pc = 0x91842c; continue; } // 918420: je 0x91842c
        pc = 0x918422; continue;
      case 0x918422:
        R.push((R.esi >>> 0)); // 918422: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 918423: mov ecx, eax
        R.call(0x49ee70, { n: 1, thisEcx: true, calleeClean: true }); // 918425: call 0x49ee70
        pc = 0x91842e; continue; // 91842a: jmp 0x91842e
      case 0x91842c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 91842c: xor eax, eax
        pc = 0x91842e; continue;
      case 0x91842e:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 91842e: cmp eax, ebx
        R.m.w8(((R.esp + 0x21c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 918430: mov byte ptr [esp + 0x21c], bl
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 918437: mov dword ptr [esi + 8], eax
        if (!R.zf) { pc = 0x91846f; continue; } // 91843a: jne 0x91846f
        pc = 0x91843c; continue;
      case 0x91843c:
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 91843c: lea edx, [esp + 0x114]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 918443: lea eax, [esp + 0x14]
        R.push((R.edx >>> 0)); // 918447: push edx
        R.push((R.eax >>> 0)); // 918448: push eax
        R.push((R.ebx >>> 0)); // 918449: push ebx
        R.push((R.ebx >>> 0)); // 91844a: push ebx
        R.push(0xad4a6c); // 91844b: push 0xad4a6c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 918450: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 918455: add esp, 0x14
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 918458: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 91845f: lea edx, [esp + 0x14]
        R.push(0x87); // 918463: push 0x87
        R.push((R.ecx >>> 0)); // 918468: push ecx
        R.push((R.edx >>> 0)); // 918469: push edx
        pc = 0x9183d5; continue; // 91846a: jmp 0x9183d5
      case 0x91846f:
        R.sub(((R.ebp >>> 0) & 0xffff), R.m.u16(((R.esi + 0x40) | 0) >>> 0), 16); // 91846f: cmp bp, word ptr [esi + 0x40]
        if (R.cL) { pc = 0x91847c; continue; } // 918473: jl 0x91847c
        pc = 0x918475; continue;
      case 0x918475:
        R.ecx = ((R.esi >>> 0)) | 0; // 918475: mov ecx, esi
        R.call(0x91b760, { n: 133, thisEcx: true, calleeClean: false }); // 918477: call 0x91b760
        pc = 0x91847c; continue;
      case 0x91847c:
        R.ecx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 91847c: mov ecx, dword ptr [esp + 0x214]
        R.eax = ((R.esi >>> 0)) | 0; // 918483: mov eax, esi
        R.esi = (R.pop()) | 0; // 918485: pop esi
        R.ebp = (R.pop()) | 0; // 918486: pop ebp
        R.ebx = (R.pop()) | 0; // 918487: pop ebx
        /* fs */ // 918488: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 91848f: add esp, 0x214
        return R.ret(2); // 918495: ret 8
      default: throw new Error(`f_918200: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
