// 0x8c7690 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cc9e0=2tc, 4cf5a0=1tc, 68d040=0t, 68d1b0=0t, 68d1f0=1tc, 84aeb0=2tc, 8c2f50=1tc, 8c6220=3tc, 8c6db0=1c, 8c7560=3tc, 8c7950=5tc, 8de790=3tc, 8e3130=3c, 8e35a0=3c, 944c94=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8c7690(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8c7690;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8c7690:
        R.push((R.ecx >>> 0)); // 8c7690: push ecx
        R.push((R.ebx >>> 0)); // 8c7691: push ebx
        R.push((R.ebp >>> 0)); // 8c7692: push ebp
        R.push((R.esi >>> 0)); // 8c7693: push esi
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c7694: mov esi, dword ptr [esp + 0x14]
        R.push((R.edi >>> 0)); // 8c7698: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 8c7699: mov edi, ecx
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c769b: mov eax, dword ptr [esi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c769e: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c76a1: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c76a4: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c76a7: mov eax, dword ptr [0xae23bc]
        R.ebx = (((R.eax + R.edx * 2) | 0)) | 0; // 8c76ac: lea ebx, [eax + edx*2]
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8c76af: mov eax, dword ptr [esi + 8]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c76b2: mov edx, dword ptr [0xae23b4]
        R.push((R.ebx >>> 0)); // 8c76b8: push ebx
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c76b9: lea ecx, [eax + eax*8]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c76bc: add edx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8c76be: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c76c1: add ecx, eax
        R.ebp = (((R.edx + R.ecx * 4) | 0)) | 0; // 8c76c3: lea ebp, [edx + ecx*4]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c76c6: mov ecx, dword ptr [0xae1050]
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c76cc: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c76d1: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c76d3: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8c76f6; continue; } // 8c76d8: je 0x8c76f6
        pc = 0x8c76da; continue;
      case 0x8c76da:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c76da: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c76dd: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c76e3: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8c76e6: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c76e9: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c76eb: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8c76ed: lea eax, [edx + ecx*4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8c76f0: mov dword ptr [esp + 0x10], eax
        pc = 0x8c76fe; continue; // 8c76f4: jmp 0x8c76fe
      case 0x8c76f6:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 8c76f6: mov dword ptr [esp + 0x10], 0
        pc = 0x8c76fe; continue;
      case 0x8c76fe:
        R.push(0x0); // 8c76fe: push 0
        R.push((R.ebp >>> 0)); // 8c7700: push ebp
        R.push((R.ebx >>> 0)); // 8c7701: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 8c7702: mov ecx, edi
        R.call(0x8c7560, { n: 3, thisEcx: true, calleeClean: true }); // 8c7704: call 0x8c7560
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c7709: test eax, eax
        if (R.zf) { pc = 0x8c7829; continue; } // 8c770b: je 0x8c7829
        pc = 0x8c7711; continue;
      case 0x8c7711:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8c7711: mov ecx, dword ptr [ebp]
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8c7714: mov edx, dword ptr [ebx]
        R.push((R.ecx >>> 0)); // 8c7716: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c7717: mov ecx, dword ptr [0xae1050]
        R.push((R.edx >>> 0)); // 8c771d: push edx
        R.call(0x4cc9e0, { n: 2, thisEcx: true, calleeClean: true }); // 8c771e: call 0x4cc9e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c7723: test eax, eax
        if (R.zf) { pc = 0x8c7817; continue; } // 8c7725: je 0x8c7817
        pc = 0x8c772b; continue;
      case 0x8c772b:
        R.push(0x0); // 8c772b: push 0
        R.push(0x0); // 8c772d: push 0
        R.push((R.eax >>> 0)); // 8c772f: push eax
        R.eax = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 8c7730: mov eax, dword ptr [ebp + 0x53]
        R.push((R.eax >>> 0)); // 8c7733: push eax
        R.push((R.ebx >>> 0)); // 8c7734: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 8c7735: mov ecx, edi
        R.call(0x8c7950, { n: 5, thisEcx: true, calleeClean: true }); // 8c7737: call 0x8c7950
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c773c: test eax, eax
        if (!R.zf) { pc = 0x8c7817; continue; } // 8c773e: jne 0x8c7817
        pc = 0x8c7744; continue;
      case 0x8c7744:
        R.push(0x13); // 8c7744: push 0x13
        R.push((R.ebp >>> 0)); // 8c7746: push ebp
        R.push((R.esi >>> 0)); // 8c7747: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8c7748: mov ecx, edi
        R.call(0x8de790, { n: 3, thisEcx: true, calleeClean: true }); // 8c774a: call 0x8de790
        R.push((R.esi >>> 0)); // 8c774f: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8c7750: mov ecx, edi
        R.m.w8(((R.esi + 0x2c) | 0) >>> 0, 0x10); // 8c7752: mov byte ptr [esi + 0x2c], 0x10
        R.call(0x8c6db0, { n: 1, thisEcx: false, calleeClean: true }); // 8c7756: call 0x8c6db0
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c775b: mov eax, dword ptr [esi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c775e: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c7761: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c7764: mov ecx, dword ptr [0xae1050]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c776a: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c776d: mov eax, dword ptr [0xae23bc]
        R.ebx = (((R.eax + R.edx * 2) | 0)) | 0; // 8c7772: lea ebx, [eax + edx*2]
        R.push((R.ebx >>> 0)); // 8c7775: push ebx
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c7776: call 0x4cf5a0
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c777b: mov ecx, dword ptr [0xae23b4]
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c7781: mov dword ptr [0xae1080], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c7786: test eax, eax
        if (R.zf) { pc = 0x8c779c; continue; } // 8c7788: je 0x8c779c
        pc = 0x8c778a; continue;
      case 0x8c778a:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c778a: mov eax, dword ptr [eax + 4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c778d: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c7790: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c7793: add edx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8c7795: add eax, ecx
        R.ebp = (((R.eax + R.edx * 4) | 0)) | 0; // 8c7797: lea ebp, [eax + edx*4]
        pc = 0x8c779e; continue; // 8c779a: jmp 0x8c779e
      case 0x8c779c:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 8c779c: xor ebp, ebp
        pc = 0x8c779e; continue;
      case 0x8c779e:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8c779e: mov eax, dword ptr [esi + 8]
        R.push((R.ebx >>> 0)); // 8c77a1: push ebx
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c77a2: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c77a4: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c77a7: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c77aa: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8c77ac: lea eax, [ecx + edx*4]
        R.ecx = (R.m.u32(((R.edi + 0x856) | 0) >>> 0)) | 0; // 8c77af: mov ecx, dword ptr [edi + 0x856]
        R.push((R.eax >>> 0)); // 8c77b5: push eax
        R.call(0x84aeb0, { n: 2, thisEcx: true, calleeClean: true }); // 8c77b6: call 0x84aeb0
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c77bb: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c77be: test eax, eax
        if (R.zf) { pc = 0x8c7801; continue; } // 8c77c0: je 0x8c7801
        pc = 0x8c77c2; continue;
      case 0x8c77c2:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8c77c2: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8c77c5: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c77c8: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c77cb: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c77d0: test eax, eax
        if (R.zf) { pc = 0x8c7801; continue; } // 8c77d2: je 0x8c7801
        pc = 0x8c77d4; continue;
      case 0x8c77d4:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c77d4: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c77d6: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c77dc: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8c77df: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c77e2: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8c77e5: lea edx, [ecx + eax*2]
        R.ecx = (R.m.u32(((R.edi + 0x856) | 0) >>> 0)) | 0; // 8c77e8: mov ecx, dword ptr [edi + 0x856]
        R.push((R.edx >>> 0)); // 8c77ee: push edx
        R.push((R.ebp >>> 0)); // 8c77ef: push ebp
        R.call(0x84aeb0, { n: 2, thisEcx: true, calleeClean: true }); // 8c77f0: call 0x84aeb0
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c77f5: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c77f8: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c77fd: test eax, eax
        if (!R.zf) { pc = 0x8c77d4; continue; } // 8c77ff: jne 0x8c77d4
        pc = 0x8c7801; continue;
      case 0x8c7801:
        R.push(0x0); // 8c7801: push 0
        R.push(0xa); // 8c7803: push 0xa
        R.push((R.esi >>> 0)); // 8c7805: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8c7806: mov ecx, edi
        R.call(0x8c6220, { n: 3, thisEcx: true, calleeClean: true }); // 8c7808: call 0x8c6220
        R.edi = (R.pop()) | 0; // 8c780d: pop edi
        R.esi = (R.pop()) | 0; // 8c780e: pop esi
        R.ebp = (R.pop()) | 0; // 8c780f: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8c7810: xor eax, eax
        R.ebx = (R.pop()) | 0; // 8c7812: pop ebx
        R.ecx = (R.pop()) | 0; // 8c7813: pop ecx
        return R.ret(2); // 8c7814: ret 8
      case 0x8c7817:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8c7817: mov eax, dword ptr [esp + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c781b: test eax, eax
        if (!R.zf) { pc = 0x8c7829; continue; } // 8c781d: jne 0x8c7829
        pc = 0x8c781f; continue;
      case 0x8c781f:
        R.push((R.esi >>> 0)); // 8c781f: push esi
        R.push((R.ebp >>> 0)); // 8c7820: push ebp
        R.push((R.ebx >>> 0)); // 8c7821: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 8c7822: mov ecx, edi
        R.call(0x8e3130, { n: 3, thisEcx: false, calleeClean: true }); // 8c7824: call 0x8e3130
        pc = 0x8c7829; continue;
      case 0x8c7829:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c7829: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c782c: test eax, eax
        if (R.zf) { pc = 0x8c7926; continue; } // 8c782e: je 0x8c7926
        pc = 0x8c7834; continue;
      case 0x8c7834:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8c7834: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8c7837: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c783a: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c783d: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c7842: test eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 8c7844: mov dword ptr [esp + 0x18], eax
        if (R.zf) { pc = 0x8c7902; continue; } // 8c7848: je 0x8c7902
        pc = 0x8c784e; continue;
      case 0x8c784e:
        pc = 0x8c7854; continue; // 8c784e: jmp 0x8c7854
      case 0x8c7850:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8c7850: mov eax, dword ptr [esp + 0x18]
        pc = 0x8c7854; continue;
      case 0x8c7854:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c7854: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c7856: mov ecx, dword ptr [0xae23bc]
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8c785c: mov ebp, dword ptr [esp + 0x10]
        R.push(0x0); // 8c7860: push 0
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c7862: lea edx, [eax + eax*4]
        R.push((R.ebp >>> 0)); // 8c7865: push ebp
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8c7866: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c7869: lea eax, [eax + eax*4]
        R.ebx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8c786c: lea ebx, [ecx + eax*2]
        R.ecx = ((R.edi >>> 0)) | 0; // 8c786f: mov ecx, edi
        R.push((R.ebx >>> 0)); // 8c7871: push ebx
        R.call(0x8c7560, { n: 3, thisEcx: true, calleeClean: true }); // 8c7872: call 0x8c7560
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c7877: test eax, eax
        if (R.zf) { pc = 0x8c78ee; continue; } // 8c7879: je 0x8c78ee
        pc = 0x8c787b; continue;
      case 0x8c787b:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8c787b: mov edx, dword ptr [ebp]
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8c787e: mov eax, dword ptr [ebx]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c7880: mov ecx, dword ptr [0xae1050]
        R.push((R.edx >>> 0)); // 8c7886: push edx
        R.push((R.eax >>> 0)); // 8c7887: push eax
        R.call(0x4cc9e0, { n: 2, thisEcx: true, calleeClean: true }); // 8c7888: call 0x4cc9e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c788d: test eax, eax
        if (R.zf) { pc = 0x8c78dc; continue; } // 8c788f: je 0x8c78dc
        pc = 0x8c7891; continue;
      case 0x8c7891:
        R.ecx = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 8c7891: mov ecx, dword ptr [ebp + 0x53]
        R.push(0x0); // 8c7894: push 0
        R.push(0x0); // 8c7896: push 0
        R.push((R.eax >>> 0)); // 8c7898: push eax
        R.push((R.ecx >>> 0)); // 8c7899: push ecx
        R.push((R.ebx >>> 0)); // 8c789a: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 8c789b: mov ecx, edi
        R.call(0x8c7950, { n: 5, thisEcx: true, calleeClean: true }); // 8c789d: call 0x8c7950
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c78a2: test eax, eax
        if (!R.zf) { pc = 0x8c78dc; continue; } // 8c78a4: jne 0x8c78dc
        pc = 0x8c78a6; continue;
      case 0x8c78a6:
        R.ebp = (R.m.u32(((R.ebx + 0x52) | 0) >>> 0)) | 0; // 8c78a6: mov ebp, dword ptr [ebx + 0x52]
        R.ecx = (R.m.u32(((R.esi + 0x1b) | 0) >>> 0)) | 0; // 8c78a9: mov ecx, dword ptr [esi + 0x1b]
        R.ebp = (R.add((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 8c78ac: add ebp, ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 8c78ae: mov ecx, edi
        R.push((R.ebp >>> 0)); // 8c78b0: push ebp
        R.push((R.ebx >>> 0)); // 8c78b1: push ebx
        R.push((R.esi >>> 0)); // 8c78b2: push esi
        R.call(0x8e35a0, { n: 3, thisEcx: false, calleeClean: true }); // 8c78b3: call 0x8e35a0
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8c78b8: mov edx, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c78bc: mov ecx, dword ptr [esi + 4]
        R.push((R.edx >>> 0)); // 8c78bf: push edx
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 8c78c0: call 0x68d1f0
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8c78c5: mov eax, dword ptr [ebx]
        R.ecx = (R.m.u32(((R.edi + 0x86e) | 0) >>> 0)) | 0; // 8c78c7: mov ecx, dword ptr [edi + 0x86e]
        R.eax = (((R.ecx + R.eax * 8 + 0x2) | 0)) | 0; // 8c78cd: lea eax, [ecx + eax*8 + 2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c78d1: mov cl, byte ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 8c78d3: dec cl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8c78d5: mov byte ptr [eax], cl
        R.m.w32(((R.esi + 0x1b) | 0) >>> 0, (R.ebp >>> 0)); // 8c78d7: mov dword ptr [esi + 0x1b], ebp
        pc = 0x8c78ee; continue; // 8c78da: jmp 0x8c78ee
      case 0x8c78dc:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8c78dc: mov eax, dword ptr [esp + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c78e0: test eax, eax
        if (!R.zf) { pc = 0x8c78ee; continue; } // 8c78e2: jne 0x8c78ee
        pc = 0x8c78e4; continue;
      case 0x8c78e4:
        R.push((R.esi >>> 0)); // 8c78e4: push esi
        R.push((R.ebp >>> 0)); // 8c78e5: push ebp
        R.push((R.ebx >>> 0)); // 8c78e6: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 8c78e7: mov ecx, edi
        R.call(0x8e3130, { n: 3, thisEcx: false, calleeClean: true }); // 8c78e9: call 0x8e3130
        pc = 0x8c78ee; continue;
      case 0x8c78ee:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c78ee: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c78f1: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c78f6: test eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 8c78f8: mov dword ptr [esp + 0x18], eax
        if (!R.zf) { pc = 0x8c7850; continue; } // 8c78fc: jne 0x8c7850
        pc = 0x8c7902; continue;
      case 0x8c7902:
        R.ebx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c7902: mov ebx, dword ptr [esi + 4]
        R.sub(R.m.u16(((R.ebx) | 0) >>> 0), 0x0, 16); // 8c7905: cmp word ptr [ebx], 0
        if (!R.zf) { pc = 0x8c7926; continue; } // 8c7909: jne 0x8c7926
        pc = 0x8c790b; continue;
      case 0x8c790b:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 8c790b: test ebx, ebx
        if (R.zf) { pc = 0x8c791f; continue; } // 8c790d: je 0x8c791f
        pc = 0x8c790f; continue;
      case 0x8c790f:
        R.ecx = ((R.ebx >>> 0)) | 0; // 8c790f: mov ecx, ebx
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 8c7911: call 0x68d040
        R.push((R.ebx >>> 0)); // 8c7916: push ebx
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 8c7917: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8c791c: add esp, 4
        pc = 0x8c791f; continue;
      case 0x8c791f:
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, 0x0); // 8c791f: mov dword ptr [esi + 4], 0
        pc = 0x8c7926; continue;
      case 0x8c7926:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8c7926: mov eax, dword ptr [esp + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c792a: test eax, eax
        if (!R.zf) { pc = 0x8c7936; continue; } // 8c792c: jne 0x8c7936
        pc = 0x8c792e; continue;
      case 0x8c792e:
        R.push((R.esi >>> 0)); // 8c792e: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8c792f: mov ecx, edi
        R.call(0x8c2f50, { n: 1, thisEcx: true, calleeClean: true }); // 8c7931: call 0x8c2f50
        pc = 0x8c7936; continue;
      case 0x8c7936:
        R.edi = (R.pop()) | 0; // 8c7936: pop edi
        R.esi = (R.pop()) | 0; // 8c7937: pop esi
        R.ebp = (R.pop()) | 0; // 8c7938: pop ebp
        R.eax = (0x1) | 0; // 8c7939: mov eax, 1
        R.ebx = (R.pop()) | 0; // 8c793e: pop ebx
        R.ecx = (R.pop()) | 0; // 8c793f: pop ecx
        return R.ret(2); // 8c7940: ret 8
      default: throw new Error(`f_8c7690: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
