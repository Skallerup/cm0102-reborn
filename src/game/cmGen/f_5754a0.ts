// 0x5754a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 49ee70=1tc, 576630=0t, 576780=0t, 5e8290=9, 682200=0t, 6827d0=1tc, 6835c0=0t, 687b10=1tc, 68a850=133t, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5754a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5754a0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5754a0:
        R.push(0xffffffff); // 5754a0: push -1
        R.push(0x958419); // 5754a2: push 0x958419
        R.eax = (0) | 0; // 5754a7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5754ad: push eax
        /* fs */ // 5754ae: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 5754b5: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 5754bb: push ebx
        R.push((R.esi >>> 0)); // 5754bc: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 5754bd: mov esi, ecx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 5754bf: mov dword ptr [esp + 0xc], esi
        R.call(0x682200, { n: 0, thisEcx: true, calleeClean: false }); // 5754c3: call 0x682200
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 5754c8: mov ecx, dword ptr [esp + 0x224]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x220) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5754cf: mov ax, word ptr [esp + 0x220]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5754d7: xor ebx, ebx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 5754d9: mov dword ptr [esi + 4], ecx
        R.push(0x1); // 5754dc: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 5754de: mov ecx, esi
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, (R.ebx >>> 0)); // 5754e0: mov dword ptr [esp + 0x21c], ebx
        R.m.w32(((R.esi) | 0) >>> 0, 0x969dd0); // 5754e7: mov dword ptr [esi], 0x969dd0
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5754ed: mov word ptr [esi + 0x40], ax
        R.m.w8(((R.esi + 0x50) | 0) >>> 0, 0x9); // 5754f1: mov byte ptr [esi + 0x50], 9
        R.call(0x687b10, { n: 1, thisEcx: true, calleeClean: true }); // 5754f5: call 0x687b10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5754fa: test eax, eax
        if (!R.zf) { pc = 0x5756a1; continue; } // 5754fc: jne 0x5756a1
        pc = 0x575502; continue;
      case 0x575502:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 575502: or eax, 0xffffffff
        R.push(0x4); // 575505: push 4
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 575507: mov byte ptr [esi + 0x44], al
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 57550a: mov dword ptr [esi + 0x30], eax
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, 0x1); // 57550d: mov dword ptr [esi + 0x2c], 1
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 575514: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 575519: add esp, 4
        R.ecx = ((R.esi >>> 0)) | 0; // 57551c: mov ecx, esi
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 57551e: mov dword ptr [esi + 0xc], eax
        R.call(0x576780, { n: 0, thisEcx: true, calleeClean: false }); // 575521: call 0x576780
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 575526: test eax, eax
        if (!R.zf) { pc = 0x57555a; continue; } // 575528: jne 0x57555a
        pc = 0x57552a; continue;
      case 0x57552a:
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 57552a: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 57552e: lea eax, [esp + 0x110]
        R.push((R.edx >>> 0)); // 575535: push edx
        R.push((R.eax >>> 0)); // 575536: push eax
        R.push((R.ebx >>> 0)); // 575537: push ebx
        R.push((R.ebx >>> 0)); // 575538: push ebx
        R.push(0x9c43e8); // 575539: push 0x9c43e8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 57553e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 575543: add esp, 0x14
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 575546: lea ecx, [esp + 0x10]
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 57554a: lea edx, [esp + 0x110]
        R.push(0x4a); // 575551: push 0x4a
        R.push((R.ecx >>> 0)); // 575553: push ecx
        R.push((R.edx >>> 0)); // 575554: push edx
        pc = 0x57566a; continue; // 575555: jmp 0x57566a
      case 0x57555a:
        R.ecx = ((R.esi >>> 0)) | 0; // 57555a: mov ecx, esi
        R.call(0x576630, { n: 0, thisEcx: true, calleeClean: false }); // 57555c: call 0x576630
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 575561: test eax, eax
        if (!R.zf) { pc = 0x575594; continue; } // 575563: jne 0x575594
        pc = 0x575565; continue;
      case 0x575565:
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 575565: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 57556c: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 575570: push eax
        R.push((R.ecx >>> 0)); // 575571: push ecx
        R.push((R.ebx >>> 0)); // 575572: push ebx
        R.push((R.ebx >>> 0)); // 575573: push ebx
        R.push(0x9c43e8); // 575574: push 0x9c43e8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 575579: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57557e: add esp, 0x14
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 575581: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 575588: lea eax, [esp + 0x10]
        R.push(0x51); // 57558c: push 0x51
        R.push((R.edx >>> 0)); // 57558e: push edx
        pc = 0x575669; continue; // 57558f: jmp 0x575669
      case 0x575594:
        R.ecx = ((R.esi >>> 0)) | 0; // 575594: mov ecx, esi
        R.call(0x6835c0, { n: 0, thisEcx: true, calleeClean: false }); // 575596: call 0x6835c0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 57559b: test eax, eax
        if (!R.zf) { pc = 0x5755cf; continue; } // 57559d: jne 0x5755cf
        pc = 0x57559f; continue;
      case 0x57559f:
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 57559f: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 5755a6: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 5755aa: push ecx
        R.push((R.edx >>> 0)); // 5755ab: push edx
        R.push((R.ebx >>> 0)); // 5755ac: push ebx
        R.push((R.ebx >>> 0)); // 5755ad: push ebx
        R.push(0x9c43e8); // 5755ae: push 0x9c43e8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5755b3: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5755b8: add esp, 0x14
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 5755bb: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5755c2: lea ecx, [esp + 0x10]
        R.push(0x58); // 5755c6: push 0x58
        R.push((R.eax >>> 0)); // 5755c8: push eax
        R.push((R.ecx >>> 0)); // 5755c9: push ecx
        pc = 0x57566a; continue; // 5755ca: jmp 0x57566a
      case 0x5755cf:
        R.push((R.ebx >>> 0)); // 5755cf: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 5755d0: mov ecx, esi
        R.call(0x6827d0, { n: 1, thisEcx: true, calleeClean: true }); // 5755d2: call 0x6827d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5755d7: test eax, eax
        if (!R.zf) { pc = 0x575608; continue; } // 5755d9: jne 0x575608
        pc = 0x5755db; continue;
      case 0x5755db:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 5755db: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 5755e2: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 5755e6: push edx
        R.push((R.eax >>> 0)); // 5755e7: push eax
        R.push((R.ebx >>> 0)); // 5755e8: push ebx
        R.push((R.ebx >>> 0)); // 5755e9: push ebx
        R.push(0x9c43e8); // 5755ea: push 0x9c43e8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5755ef: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5755f4: add esp, 0x14
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 5755f7: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 5755fe: lea edx, [esp + 0x10]
        R.push(0x61); // 575602: push 0x61
        R.push((R.ecx >>> 0)); // 575604: push ecx
        R.push((R.edx >>> 0)); // 575605: push edx
        pc = 0x57566a; continue; // 575606: jmp 0x57566a
      case 0x575608:
        R.push(0x5ce); // 575608: push 0x5ce
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 57560d: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 575612: add esp, 4
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 575615: mov dword ptr [esp + 8], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 575619: cmp eax, ebx
        R.m.w8(((R.esp + 0x218) | 0) >>> 0, 0x1); // 57561b: mov byte ptr [esp + 0x218], 1
        if (R.zf) { pc = 0x57562f; continue; } // 575623: je 0x57562f
        pc = 0x575625; continue;
      case 0x575625:
        R.push((R.esi >>> 0)); // 575625: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 575626: mov ecx, eax
        R.call(0x49ee70, { n: 1, thisEcx: true, calleeClean: true }); // 575628: call 0x49ee70
        pc = 0x575631; continue; // 57562d: jmp 0x575631
      case 0x57562f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 57562f: xor eax, eax
        pc = 0x575631; continue;
      case 0x575631:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 575631: cmp eax, ebx
        R.m.w8(((R.esp + 0x218) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 575633: mov byte ptr [esp + 0x218], bl
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 57563a: mov dword ptr [esi + 8], eax
        if (!R.zf) { pc = 0x57569a; continue; } // 57563d: jne 0x57569a
        pc = 0x57563f; continue;
      case 0x57563f:
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 57563f: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 575646: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 57564a: push eax
        R.push((R.ecx >>> 0)); // 57564b: push ecx
        R.push((R.ebx >>> 0)); // 57564c: push ebx
        R.push((R.ebx >>> 0)); // 57564d: push ebx
        R.push(0x9c43e8); // 57564e: push 0x9c43e8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 575653: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 575658: add esp, 0x14
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 57565b: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 575662: lea eax, [esp + 0x10]
        R.push(0x68); // 575666: push 0x68
        R.push((R.edx >>> 0)); // 575668: push edx
        pc = 0x575669; continue;
      case 0x575669:
        R.push((R.eax >>> 0)); // 575669: push eax
        pc = 0x57566a; continue;
      case 0x57566a:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 57566a: call 0x90d130
        R.push((R.eax >>> 0)); // 57566f: push eax
        R.push(0x9870e8); // 575670: push 0x9870e8
        R.push(0xae24d0); // 575675: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 57567a: call 0x944c9f
        R.push((R.ebx >>> 0)); // 57567f: push ebx
        R.push(0xae24d0); // 575680: push 0xae24d0
        R.push(0x9870e0); // 575685: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 57568a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 57568f: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 575692: mov dword ptr [0xb67a34], ebx
        pc = 0x5756a1; continue; // 575698: jmp 0x5756a1
      case 0x57569a:
        R.ecx = ((R.esi >>> 0)) | 0; // 57569a: mov ecx, esi
        R.call(0x68a850, { n: 133, thisEcx: true, calleeClean: false }); // 57569c: call 0x68a850
        pc = 0x5756a1; continue;
      case 0x5756a1:
        R.ecx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 5756a1: mov ecx, dword ptr [esp + 0x210]
        R.eax = ((R.esi >>> 0)) | 0; // 5756a8: mov eax, esi
        R.esi = (R.pop()) | 0; // 5756aa: pop esi
        R.ebx = (R.pop()) | 0; // 5756ab: pop ebx
        /* fs */ // 5756ac: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 5756b3: add esp, 0x214
        return R.ret(2); // 5756b9: ret 8
      default: throw new Error(`f_5754a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
