// 0x9202b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 49ee70=1tc, 5e8290=9, 682200=0t, 687b10=1tc, 90d130=0, 920d10=0t, 920eb0=0t, 921040=0t, 9216d0=133t, 944c9f=0, 944cf1=1, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9202b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9202b0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x9202b0:
        R.push(0xffffffff); // 9202b0: push -1
        R.push(0x965ba9); // 9202b2: push 0x965ba9
        R.eax = (0) | 0; // 9202b7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 9202bd: push eax
        /* fs */ // 9202be: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 9202c5: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 9202cb: push ebx
        R.push((R.esi >>> 0)); // 9202cc: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 9202cd: mov esi, ecx
        R.push((R.edi >>> 0)); // 9202cf: push edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 9202d0: mov dword ptr [esp + 0x10], esi
        R.call(0x682200, { n: 0, thisEcx: true, calleeClean: false }); // 9202d4: call 0x682200
        R.eax = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 9202d9: mov eax, dword ptr [esp + 0x228]
        R.edi = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 9202e0: mov edi, dword ptr [esp + 0x224]
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 9202e7: mov dword ptr [esi + 4], eax
        R.m.w32(((R.esi) | 0) >>> 0, 0x970e2c); // 9202ea: mov dword ptr [esi], 0x970e2c
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 9202f0: movsx eax, di
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 9202f3: mov word ptr [esi + 0x40], di
        R.ecx = (R.m.u32(((0x9cf76c) | 0) >>> 0)) | 0; // 9202f7: mov ecx, dword ptr [0x9cf76c]
        R.m.w32(((R.esi + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 9202fd: mov dword ptr [esi + 0x1c], ecx
        R.edx = (R.m.u32(((0x9cf77c) | 0) >>> 0)) | 0; // 920300: mov edx, dword ptr [0x9cf77c]
        R.eax = (R.sub((R.eax >>> 0), 0x7d0, 32)) | 0; // 920306: sub eax, 0x7d0
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 92030b: xor ebx, ebx
        R.eax = (R.logic((R.eax >>> 0) & 0x80000003, 32)) | 0; // 92030d: and eax, 0x80000003
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, (R.ebx >>> 0)); // 920312: mov dword ptr [esp + 0x21c], ebx
        R.m.w32(((R.esi + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 920319: mov dword ptr [esi + 0x20], edx
        R.m.w8(((R.esi + 0x42) | 0) >>> 0, 0x4); // 92031c: mov byte ptr [esi + 0x42], 4
        R.m.w8(((R.esi + 0x50) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 920320: mov byte ptr [esi + 0x50], bl
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, (R.ebx >>> 0)); // 920323: mov dword ptr [esi + 0x45], ebx
        if (!R.sf) { pc = 0x92032d; continue; } // 920326: jns 0x92032d
        pc = 0x920328; continue;
      case 0x920328:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 920328: dec eax
        R.eax = (R.logic((R.eax >>> 0) | 0xfffffffc, 32)) | 0; // 920329: or eax, 0xfffffffc
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 92032c: inc eax
        pc = 0x92032d; continue;
      case 0x92032d:
        R.sub((R.eax >>> 0), 0x1, 32); // 92032d: cmp eax, 1
        if (!R.zf) { pc = 0x920339; continue; } // 920330: jne 0x920339
        pc = 0x920332; continue;
      case 0x920332:
        R.ecx = (((R.edi + -0x1) | 0)) | 0; // 920332: lea ecx, [edi - 1]
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 920335: mov word ptr [esi + 0x40], cx
        pc = 0x920339; continue;
      case 0x920339:
        R.edx = (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 920339: movsx edx, word ptr [esi + 0x40]
        R.edx = (R.sub((R.edx >>> 0), 0x7d0, 32)) | 0; // 92033d: sub edx, 0x7d0
        R.edx = (R.logic((R.edx >>> 0) & 0x80000003, 32)) | 0; // 920343: and edx, 0x80000003
        if (!R.sf) { pc = 0x920350; continue; } // 920349: jns 0x920350
        pc = 0x92034b; continue;
      case 0x92034b:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 92034b: dec edx
        R.edx = (R.logic((R.edx >>> 0) | 0xfffffffc, 32)) | 0; // 92034c: or edx, 0xfffffffc
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 92034f: inc edx
        pc = 0x920350; continue;
      case 0x920350:
        if (R.zf) { pc = 0x92036d; continue; } // 920350: je 0x92036d
        pc = 0x920352; continue;
      case 0x920352:
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x40) | 0) >>> 0), 1, 16)); // 920352: inc word ptr [esi + 0x40]
        R.eax = (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 920356: movsx eax, word ptr [esi + 0x40]
        R.eax = (R.sub((R.eax >>> 0), 0x7d0, 32)) | 0; // 92035a: sub eax, 0x7d0
        R.eax = (R.logic((R.eax >>> 0) & 0x80000003, 32)) | 0; // 92035f: and eax, 0x80000003
        if (!R.sf) { pc = 0x92036b; continue; } // 920364: jns 0x92036b
        pc = 0x920366; continue;
      case 0x920366:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 920366: dec eax
        R.eax = (R.logic((R.eax >>> 0) | 0xfffffffc, 32)) | 0; // 920367: or eax, 0xfffffffc
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 92036a: inc eax
        pc = 0x92036b; continue;
      case 0x92036b:
        if (!R.zf) { pc = 0x920352; continue; } // 92036b: jne 0x920352
        pc = 0x92036d; continue;
      case 0x92036d:
        R.eax = (0x7d4) | 0; // 92036d: mov eax, 0x7d4
        R.sub(R.m.u16(((R.esi + 0x40) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 920372: cmp word ptr [esi + 0x40], ax
        if (!R.cL) { pc = 0x92037c; continue; } // 920376: jge 0x92037c
        pc = 0x920378; continue;
      case 0x920378:
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 920378: mov word ptr [esi + 0x40], ax
        pc = 0x92037c; continue;
      case 0x92037c:
        R.push(0x1); // 92037c: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 92037e: mov ecx, esi
        R.call(0x687b10, { n: 1, thisEcx: true, calleeClean: true }); // 920380: call 0x687b10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 920385: test eax, eax
        if (!R.zf) { pc = 0x9204c1; continue; } // 920387: jne 0x9204c1
        pc = 0x92038d; continue;
      case 0x92038d:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 92038d: or eax, 0xffffffff
        R.ecx = ((R.esi >>> 0)) | 0; // 920390: mov ecx, esi
        R.m.w16(((R.esi + 0xd9) | 0) >>> 0, 0x24); // 920392: mov word ptr [esi + 0xd9], 0x24
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 92039b: mov byte ptr [esi + 0x44], al
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 92039e: mov dword ptr [esi + 0x30], eax
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, (R.ebx >>> 0)); // 9203a1: mov dword ptr [esi + 0x2c], ebx
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.ebx >>> 0)); // 9203a4: mov dword ptr [esi + 0xc], ebx
        R.call(0x920d10, { n: 0, thisEcx: true, calleeClean: false }); // 9203a7: call 0x920d10
        R.ecx = ((R.esi >>> 0)) | 0; // 9203ac: mov ecx, esi
        R.call(0x921040, { n: 0, thisEcx: true, calleeClean: false }); // 9203ae: call 0x921040
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9203b3: test eax, eax
        if (!R.zf) { pc = 0x920415; continue; } // 9203b5: jne 0x920415
        pc = 0x9203b7; continue;
      case 0x9203b7:
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 9203b7: lea ecx, [esp + 0x14]
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 9203bb: lea edx, [esp + 0x114]
        R.push((R.ecx >>> 0)); // 9203c2: push ecx
        R.push((R.edx >>> 0)); // 9203c3: push edx
        R.push((R.ebx >>> 0)); // 9203c4: push ebx
        R.push((R.ebx >>> 0)); // 9203c5: push ebx
        R.push(0xad4ce0); // 9203c6: push 0xad4ce0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 9203cb: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 9203d0: add esp, 0x14
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 9203d3: lea eax, [esp + 0x14]
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 9203d7: lea ecx, [esp + 0x114]
        R.push(0x65); // 9203de: push 0x65
        R.push((R.eax >>> 0)); // 9203e0: push eax
        R.push((R.ecx >>> 0)); // 9203e1: push ecx
        pc = 0x9203e2; continue;
      case 0x9203e2:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 9203e2: call 0x90d130
        R.push((R.eax >>> 0)); // 9203e7: push eax
        R.push(0x9870e8); // 9203e8: push 0x9870e8
        R.push(0xae24d0); // 9203ed: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 9203f2: call 0x944c9f
        R.push((R.ebx >>> 0)); // 9203f7: push ebx
        R.push(0xae24d0); // 9203f8: push 0xae24d0
        R.push(0x9870e0); // 9203fd: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 920402: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 920407: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 92040a: mov dword ptr [0xb67a34], ebx
        pc = 0x9204c1; continue; // 920410: jmp 0x9204c1
      case 0x920415:
        R.ecx = ((R.esi >>> 0)) | 0; // 920415: mov ecx, esi
        R.call(0x920eb0, { n: 0, thisEcx: true, calleeClean: false }); // 920417: call 0x920eb0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92041c: test eax, eax
        if (!R.zf) { pc = 0x92044d; continue; } // 92041e: jne 0x92044d
        pc = 0x920420; continue;
      case 0x920420:
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 920420: lea edx, [esp + 0x114]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 920427: lea eax, [esp + 0x14]
        R.push((R.edx >>> 0)); // 92042b: push edx
        R.push((R.eax >>> 0)); // 92042c: push eax
        R.push((R.ebx >>> 0)); // 92042d: push ebx
        R.push((R.ebx >>> 0)); // 92042e: push ebx
        R.push(0xad4ce0); // 92042f: push 0xad4ce0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 920434: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 920439: add esp, 0x14
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 92043c: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 920443: lea edx, [esp + 0x14]
        R.push(0x6c); // 920447: push 0x6c
        R.push((R.ecx >>> 0)); // 920449: push ecx
        R.push((R.edx >>> 0)); // 92044a: push edx
        pc = 0x9203e2; continue; // 92044b: jmp 0x9203e2
      case 0x92044d:
        R.push(0x5ce); // 92044d: push 0x5ce
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 920452: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 920457: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 92045a: mov dword ptr [esp + 0xc], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 92045e: cmp eax, ebx
        R.m.w8(((R.esp + 0x21c) | 0) >>> 0, 0x1); // 920460: mov byte ptr [esp + 0x21c], 1
        if (R.zf) { pc = 0x920474; continue; } // 920468: je 0x920474
        pc = 0x92046a; continue;
      case 0x92046a:
        R.push((R.esi >>> 0)); // 92046a: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 92046b: mov ecx, eax
        R.call(0x49ee70, { n: 1, thisEcx: true, calleeClean: true }); // 92046d: call 0x49ee70
        pc = 0x920476; continue; // 920472: jmp 0x920476
      case 0x920474:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 920474: xor eax, eax
        pc = 0x920476; continue;
      case 0x920476:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 920476: cmp eax, ebx
        R.m.w8(((R.esp + 0x21c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 920478: mov byte ptr [esp + 0x21c], bl
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 92047f: mov dword ptr [esi + 8], eax
        if (!R.zf) { pc = 0x9204b4; continue; } // 920482: jne 0x9204b4
        pc = 0x920484; continue;
      case 0x920484:
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 920484: lea eax, [esp + 0x114]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 92048b: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 92048f: push eax
        R.push((R.ecx >>> 0)); // 920490: push ecx
        R.push((R.ebx >>> 0)); // 920491: push ebx
        R.push((R.ebx >>> 0)); // 920492: push ebx
        R.push(0xad4ce0); // 920493: push 0xad4ce0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 920498: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92049d: add esp, 0x14
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 9204a0: lea edx, [esp + 0x114]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 9204a7: lea eax, [esp + 0x14]
        R.push(0x73); // 9204ab: push 0x73
        R.push((R.edx >>> 0)); // 9204ad: push edx
        R.push((R.eax >>> 0)); // 9204ae: push eax
        pc = 0x9203e2; continue; // 9204af: jmp 0x9203e2
      case 0x9204b4:
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.esi + 0x40) | 0) >>> 0), 16); // 9204b4: cmp di, word ptr [esi + 0x40]
        if (R.cL) { pc = 0x9204c1; continue; } // 9204b8: jl 0x9204c1
        pc = 0x9204ba; continue;
      case 0x9204ba:
        R.ecx = ((R.esi >>> 0)) | 0; // 9204ba: mov ecx, esi
        R.call(0x9216d0, { n: 133, thisEcx: true, calleeClean: false }); // 9204bc: call 0x9216d0
        pc = 0x9204c1; continue;
      case 0x9204c1:
        R.ecx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 9204c1: mov ecx, dword ptr [esp + 0x214]
        R.eax = ((R.esi >>> 0)) | 0; // 9204c8: mov eax, esi
        R.edi = (R.pop()) | 0; // 9204ca: pop edi
        R.esi = (R.pop()) | 0; // 9204cb: pop esi
        R.ebx = (R.pop()) | 0; // 9204cc: pop ebx
        /* fs */ // 9204cd: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 9204d4: add esp, 0x214
        return R.ret(2); // 9204da: ret 8
      default: throw new Error(`f_9202b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
