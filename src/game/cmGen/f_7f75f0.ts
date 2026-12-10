// 0x7f75f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 7af720=1tc, 7f6cd0=2c, 804590=1tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7f75f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7f75f0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7f75f0:
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 7f75f0: mov edx, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 7f75f4: sub esp, 0x204
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 7f75fa: test edx, edx
        R.push((R.ebx >>> 0)); // 7f75fc: push ebx
        R.push((R.esi >>> 0)); // 7f75fd: push esi
        R.push((R.edi >>> 0)); // 7f75fe: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 7f75ff: mov edi, ecx
        if (!R.zf) { pc = 0x7f7635; continue; } // 7f7601: jne 0x7f7635
        pc = 0x7f7603; continue;
      case 0x7f7603:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 7f7603: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 7f7607: lea ecx, [esp + 0x110]
        R.push((R.eax >>> 0)); // 7f760e: push eax
        R.push((R.ecx >>> 0)); // 7f760f: push ecx
        R.push((R.edx >>> 0)); // 7f7610: push edx
        R.push((R.edx >>> 0)); // 7f7611: push edx
        R.push(0xa7b094); // 7f7612: push 0xa7b094
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7f7617: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7f761c: add esp, 0x14
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 7f761f: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 7f7623: lea eax, [esp + 0x110]
        R.push(0x273); // 7f762a: push 0x273
        R.push((R.edx >>> 0)); // 7f762f: push edx
        pc = 0x7f773e; continue; // 7f7630: jmp 0x7f773e
      case 0x7f7635:
        R.esi = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 7f7635: mov esi, dword ptr [esp + 0x218]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7f763c: test esi, esi
        if (!R.zf) { pc = 0x7f768a; continue; } // 7f763e: jne 0x7f768a
        pc = 0x7f7640; continue;
      case 0x7f7640:
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7f7640: movsx eax, word ptr [0xb77c7a]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7f7647: lea ecx, [eax + eax*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 7f764a: shl ecx, 8
        R.esi = (R.m.u32(((R.ecx + 0xb74c26) | 0) >>> 0)) | 0; // 7f764d: mov esi, dword ptr [ecx + 0xb74c26]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7f7653: test esi, esi
        if (!R.zf) { pc = 0x7f768a; continue; } // 7f7655: jne 0x7f768a
        pc = 0x7f7657; continue;
      case 0x7f7657:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 7f7657: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 7f765e: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 7f7662: push edx
        R.push((R.eax >>> 0)); // 7f7663: push eax
        R.push((R.esi >>> 0)); // 7f7664: push esi
        R.push((R.esi >>> 0)); // 7f7665: push esi
        R.push(0xa7b094); // 7f7666: push 0xa7b094
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7f766b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7f7670: add esp, 0x14
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 7f7673: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 7f767a: lea edx, [esp + 0x10]
        R.push(0x27d); // 7f767e: push 0x27d
        R.push((R.ecx >>> 0)); // 7f7683: push ecx
        R.push((R.edx >>> 0)); // 7f7684: push edx
        pc = 0x7f773f; continue; // 7f7685: jmp 0x7f773f
      case 0x7f768a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7f768a: mov al, byte ptr [esi]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((0xae2364) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7f768c: mov bl, byte ptr [0xae2364]
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7f7692: sub al, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x10, 8)) & 0xff) << 0)) | 0; // 7f7694: add al, 0x10
        if (R.sf) { pc = 0x7f770f; continue; } // 7f7696: js 0x7f770f
        pc = 0x7f7698; continue;
      case 0x7f7698:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 7f7698: cmp al, 0xf
        if (!R.cLE) { pc = 0x7f770f; continue; } // 7f769a: jg 0x7f770f
        pc = 0x7f769c; continue;
      case 0x7f769c:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7f769c: movsx eax, al
        R.ecx = (R.m.u32(((R.edi + R.eax * 4 + 0xc) | 0) >>> 0)) | 0; // 7f769f: mov ecx, dword ptr [edi + eax*4 + 0xc]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7f76a3: test ecx, ecx
        if (R.zf) { pc = 0x7f76b9; continue; } // 7f76a5: je 0x7f76b9
        pc = 0x7f76a7; continue;
      case 0x7f76a7:
        R.push((R.edx >>> 0)); // 7f76a7: push edx
        R.call(0x804590, { n: 1, thisEcx: true, calleeClean: true }); // 7f76a8: call 0x804590
        R.edi = (R.pop()) | 0; // 7f76ad: pop edi
        R.esi = (R.pop()) | 0; // 7f76ae: pop esi
        R.ebx = (R.pop()) | 0; // 7f76af: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 7f76b0: add esp, 0x204
        return R.ret(2); // 7f76b6: ret 8
      case 0x7f76b9:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7f76b9: xor bl, bl
        R.m.w8(((R.esp + 0xc) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7f76bb: mov byte ptr [esp + 0xc], bl
        pc = 0x7f76bf; continue;
      case 0x7f76bf:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 7f76bf: mov ecx, dword ptr [esp + 0xc]
        R.push((R.esi >>> 0)); // 7f76c3: push esi
        R.push((R.ecx >>> 0)); // 7f76c4: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 7f76c5: mov ecx, edi
        R.call(0x7f6cd0, { n: 2, thisEcx: false, calleeClean: true }); // 7f76c7: call 0x7f6cd0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7f76cc: test eax, eax
        if (R.zf) { pc = 0x7f76d6; continue; } // 7f76ce: je 0x7f76d6
        pc = 0x7f76d0; continue;
      case 0x7f76d0:
        R.sub(R.m.u8(((R.eax + 0xa) | 0) >>> 0), 0x1, 8); // 7f76d0: cmp byte ptr [eax + 0xa], 1
        if (R.zf) { pc = 0x7f76ef; continue; } // 7f76d4: je 0x7f76ef
        pc = 0x7f76d6; continue;
      case 0x7f76d6:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7f76d6: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), 0xa, 8); // 7f76d8: cmp bl, 0xa
        R.m.w8(((R.esp + 0xc) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7f76db: mov byte ptr [esp + 0xc], bl
        if (R.cL) { pc = 0x7f76bf; continue; } // 7f76df: jl 0x7f76bf
        pc = 0x7f76e1; continue;
      case 0x7f76e1:
        R.edi = (R.pop()) | 0; // 7f76e1: pop edi
        R.esi = (R.pop()) | 0; // 7f76e2: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7f76e3: xor eax, eax
        R.ebx = (R.pop()) | 0; // 7f76e5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 7f76e6: add esp, 0x204
        return R.ret(2); // 7f76ec: ret 8
      case 0x7f76ef:
        R.edx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 7f76ef: mov edx, dword ptr [esp + 0x214]
        R.ecx = ((R.eax >>> 0)) | 0; // 7f76f6: mov ecx, eax
        R.push((R.edx >>> 0)); // 7f76f8: push edx
        R.call(0x7af720, { n: 1, thisEcx: true, calleeClean: true }); // 7f76f9: call 0x7af720
        R.edi = (R.pop()) | 0; // 7f76fe: pop edi
        R.esi = (R.pop()) | 0; // 7f76ff: pop esi
        R.eax = (0x1) | 0; // 7f7700: mov eax, 1
        R.ebx = (R.pop()) | 0; // 7f7705: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 7f7706: add esp, 0x204
        return R.ret(2); // 7f770c: ret 8
      case 0x7f770f:
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 7f770f: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 7f7716: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 7f771a: push eax
        R.push((R.ecx >>> 0)); // 7f771b: push ecx
        R.push(0x0); // 7f771c: push 0
        R.push(0x0); // 7f771e: push 0
        R.push(0xa7b094); // 7f7720: push 0xa7b094
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7f7725: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7f772a: add esp, 0x14
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 7f772d: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 7f7734: lea eax, [esp + 0x10]
        R.push(0x287); // 7f7738: push 0x287
        R.push((R.edx >>> 0)); // 7f773d: push edx
        pc = 0x7f773e; continue;
      case 0x7f773e:
        R.push((R.eax >>> 0)); // 7f773e: push eax
        pc = 0x7f773f; continue;
      case 0x7f773f:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7f773f: call 0x90d130
        R.push((R.eax >>> 0)); // 7f7744: push eax
        R.push(0x9870e8); // 7f7745: push 0x9870e8
        R.push(0xae24d0); // 7f774a: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7f774f: call 0x944c9f
        R.push(0x0); // 7f7754: push 0
        R.push(0xae24d0); // 7f7756: push 0xae24d0
        R.push(0x9870e0); // 7f775b: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7f7760: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7f7765: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 7f7768: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7f7772: xor eax, eax
        R.edi = (R.pop()) | 0; // 7f7774: pop edi
        R.esi = (R.pop()) | 0; // 7f7775: pop esi
        R.ebx = (R.pop()) | 0; // 7f7776: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 7f7777: add esp, 0x204
        return R.ret(2); // 7f777d: ret 8
      default: throw new Error(`f_7f75f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
