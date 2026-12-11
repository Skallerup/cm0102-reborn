// 0x5b73a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5b73a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5b73a0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5b73a0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 5b73a0: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 5b73a4: sub esp, 0x200
        R.ecx = ((R.eax >>> 0)) | 0; // 5b73aa: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x1, 32)) | 0; // 5b73ac: and ecx, 1
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 5b73af: test cx, cx
        if (R.zf) { pc = 0x5b73c2; continue; } // 5b73b2: je 0x5b73c2
        pc = 0x5b73b4; continue;
      case 0x5b73b4:
        R.edx = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 5b73b4: mov edx, dword ptr [esp + 0x208]
        R.m.w16(((R.edx) | 0) >>> 0, 0x1); // 5b73bb: mov word ptr [edx], 1
        pc = 0x5b7430; continue; // 5b73c0: jmp 0x5b7430
      case 0x5b73c2:
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 5b73c2: test al, 2
        if (R.zf) { pc = 0x5b73d4; continue; } // 5b73c4: je 0x5b73d4
        pc = 0x5b73c6; continue;
      case 0x5b73c6:
        R.edx = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 5b73c6: mov edx, dword ptr [esp + 0x208]
        R.m.w16(((R.edx) | 0) >>> 0, 0x2); // 5b73cd: mov word ptr [edx], 2
        pc = 0x5b7430; continue; // 5b73d2: jmp 0x5b7430
      case 0x5b73d4:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 5b73d4: test al, 4
        if (R.zf) { pc = 0x5b73e6; continue; } // 5b73d6: je 0x5b73e6
        pc = 0x5b73d8; continue;
      case 0x5b73d8:
        R.edx = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 5b73d8: mov edx, dword ptr [esp + 0x208]
        R.m.w16(((R.edx) | 0) >>> 0, 0x4); // 5b73df: mov word ptr [edx], 4
        pc = 0x5b7430; continue; // 5b73e4: jmp 0x5b7430
      case 0x5b73e6:
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 5b73e6: test al, 8
        if (R.zf) { pc = 0x5b73f8; continue; } // 5b73e8: je 0x5b73f8
        pc = 0x5b73ea; continue;
      case 0x5b73ea:
        R.edx = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 5b73ea: mov edx, dword ptr [esp + 0x208]
        R.m.w16(((R.edx) | 0) >>> 0, 0x8); // 5b73f1: mov word ptr [edx], 8
        pc = 0x5b7430; continue; // 5b73f6: jmp 0x5b7430
      case 0x5b73f8:
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 5b73f8: test al, 0x10
        if (R.zf) { pc = 0x5b740a; continue; } // 5b73fa: je 0x5b740a
        pc = 0x5b73fc; continue;
      case 0x5b73fc:
        R.edx = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 5b73fc: mov edx, dword ptr [esp + 0x208]
        R.m.w16(((R.edx) | 0) >>> 0, 0x10); // 5b7403: mov word ptr [edx], 0x10
        pc = 0x5b7430; continue; // 5b7408: jmp 0x5b7430
      case 0x5b740a:
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 5b740a: test al, 0x20
        if (R.zf) { pc = 0x5b741c; continue; } // 5b740c: je 0x5b741c
        pc = 0x5b740e; continue;
      case 0x5b740e:
        R.edx = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 5b740e: mov edx, dword ptr [esp + 0x208]
        R.m.w16(((R.edx) | 0) >>> 0, 0x20); // 5b7415: mov word ptr [edx], 0x20
        pc = 0x5b7430; continue; // 5b741a: jmp 0x5b7430
      case 0x5b741c:
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 5b741c: test al, 0x40
        if (R.zf) { pc = 0x5b7514; continue; } // 5b741e: je 0x5b7514
        pc = 0x5b7424; continue;
      case 0x5b7424:
        R.edx = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 5b7424: mov edx, dword ptr [esp + 0x208]
        R.m.w16(((R.edx) | 0) >>> 0, 0x40); // 5b742b: mov word ptr [edx], 0x40
        pc = 0x5b7430; continue;
      case 0x5b7430:
        R.logic(((R.eax >>> 0) & 0xff) & 0x80, 8); // 5b7430: test al, 0x80
        if (R.zf) { pc = 0x5b744c; continue; } // 5b7432: je 0x5b744c
        pc = 0x5b7434; continue;
      case 0x5b7434:
        R.eax = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 5b7434: mov eax, dword ptr [esp + 0x20c]
        R.m.w16(((R.eax) | 0) >>> 0, 0x80); // 5b743b: mov word ptr [eax], 0x80
        R.eax = (0x1) | 0; // 5b7440: mov eax, 1
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5b7445: add esp, 0x200
        return R.ret(0); // 5b744b: ret 
      case 0x5b744c:
        R.edx = ((R.eax >>> 0)) | 0; // 5b744c: mov edx, eax
        R.edx = (R.logic((R.edx >>> 0) & 0x100, 32)) | 0; // 5b744e: and edx, 0x100
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 5b7454: test dx, dx
        if (R.zf) { pc = 0x5b7471; continue; } // 5b7457: je 0x5b7471
        pc = 0x5b7459; continue;
      case 0x5b7459:
        R.eax = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 5b7459: mov eax, dword ptr [esp + 0x20c]
        R.m.w16(((R.eax) | 0) >>> 0, 0x100); // 5b7460: mov word ptr [eax], 0x100
        R.eax = (0x1) | 0; // 5b7465: mov eax, 1
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5b746a: add esp, 0x200
        return R.ret(0); // 5b7470: ret 
      case 0x5b7471:
        R.edx = ((R.eax >>> 0)) | 0; // 5b7471: mov edx, eax
        R.edx = (R.logic((R.edx >>> 0) & 0x200, 32)) | 0; // 5b7473: and edx, 0x200
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 5b7479: test dx, dx
        if (!R.zf) { pc = 0x5b74fc; continue; } // 5b747c: jne 0x5b74fc
        pc = 0x5b747e; continue;
      case 0x5b747e:
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 5b747e: test cx, cx
        if (!R.zf) { pc = 0x5b74fc; continue; } // 5b7481: jne 0x5b74fc
        pc = 0x5b7483; continue;
      case 0x5b7483:
        R.ecx = ((R.eax >>> 0)) | 0; // 5b7483: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x400, 32)) | 0; // 5b7485: and ecx, 0x400
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 5b748b: test cx, cx
        if (R.zf) { pc = 0x5b74a8; continue; } // 5b748e: je 0x5b74a8
        pc = 0x5b7490; continue;
      case 0x5b7490:
        R.edx = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 5b7490: mov edx, dword ptr [esp + 0x20c]
        R.eax = (0x1) | 0; // 5b7497: mov eax, 1
        R.m.w16(((R.edx) | 0) >>> 0, 0x400); // 5b749c: mov word ptr [edx], 0x400
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5b74a1: add esp, 0x200
        return R.ret(0); // 5b74a7: ret 
      case 0x5b74a8:
        R.eax = (R.logic((R.eax >>> 0) & 0x800, 32)) | 0; // 5b74a8: and eax, 0x800
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 5b74ad: test ax, ax
        if (R.zf) { pc = 0x5b74ca; continue; } // 5b74b0: je 0x5b74ca
        pc = 0x5b74b2; continue;
      case 0x5b74b2:
        R.eax = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 5b74b2: mov eax, dword ptr [esp + 0x20c]
        R.m.w16(((R.eax) | 0) >>> 0, 0x800); // 5b74b9: mov word ptr [eax], 0x800
        R.eax = (0x1) | 0; // 5b74be: mov eax, 1
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5b74c3: add esp, 0x200
        return R.ret(0); // 5b74c9: ret 
      case 0x5b74ca:
        R.ecx = (((R.esp) | 0)) | 0; // 5b74ca: lea ecx, [esp]
        R.edx = (((R.esp + 0x100) | 0)) | 0; // 5b74ce: lea edx, [esp + 0x100]
        R.push((R.ecx >>> 0)); // 5b74d5: push ecx
        R.push((R.edx >>> 0)); // 5b74d6: push edx
        R.push(0x0); // 5b74d7: push 0
        R.push(0x0); // 5b74d9: push 0
        R.push(0x9cc3dc); // 5b74db: push 0x9cc3dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5b74e0: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5b74e5: add esp, 0x14
        R.eax = (((R.esp) | 0)) | 0; // 5b74e8: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 5b74ec: lea ecx, [esp + 0x100]
        R.push(0xc66); // 5b74f3: push 0xc66
        R.push((R.eax >>> 0)); // 5b74f8: push eax
        R.push((R.ecx >>> 0)); // 5b74f9: push ecx
        pc = 0x5b7544; continue; // 5b74fa: jmp 0x5b7544
      case 0x5b74fc:
        R.edx = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 5b74fc: mov edx, dword ptr [esp + 0x20c]
        R.eax = (0x1) | 0; // 5b7503: mov eax, 1
        R.m.w16(((R.edx) | 0) >>> 0, 0x200); // 5b7508: mov word ptr [edx], 0x200
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5b750d: add esp, 0x200
        return R.ret(0); // 5b7513: ret 
      case 0x5b7514:
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 5b7514: lea eax, [esp + 0x100]
        R.ecx = (((R.esp) | 0)) | 0; // 5b751b: lea ecx, [esp]
        R.push((R.eax >>> 0)); // 5b751f: push eax
        R.push((R.ecx >>> 0)); // 5b7520: push ecx
        R.push(0x0); // 5b7521: push 0
        R.push(0x0); // 5b7523: push 0
        R.push(0x9cc3dc); // 5b7525: push 0x9cc3dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5b752a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5b752f: add esp, 0x14
        R.edx = (((R.esp + 0x100) | 0)) | 0; // 5b7532: lea edx, [esp + 0x100]
        R.eax = (((R.esp) | 0)) | 0; // 5b7539: lea eax, [esp]
        R.push(0xc3d); // 5b753d: push 0xc3d
        R.push((R.edx >>> 0)); // 5b7542: push edx
        R.push((R.eax >>> 0)); // 5b7543: push eax
        pc = 0x5b7544; continue;
      case 0x5b7544:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5b7544: call 0x90d130
        R.push((R.eax >>> 0)); // 5b7549: push eax
        R.push(0x9870e8); // 5b754a: push 0x9870e8
        R.push(0xae24d0); // 5b754f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5b7554: call 0x944c9f
        R.push(0x0); // 5b7559: push 0
        R.push(0xae24d0); // 5b755b: push 0xae24d0
        R.push(0x9870e0); // 5b7560: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5b7565: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5b756a: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5b756d: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5b7577: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5b7579: add esp, 0x200
        return R.ret(0); // 5b757f: ret 
      default: throw new Error(`f_5b73a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
