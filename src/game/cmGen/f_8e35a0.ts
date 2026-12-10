// 0x8e35a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 7875e0=1c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8e35a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8e35a0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8e35a0:
        R.eax = (0) | 0; // 8e35a0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 8e35a6: push -1
        R.push(0x9647eb); // 8e35a8: push 0x9647eb
        R.push((R.eax >>> 0)); // 8e35ad: push eax
        /* fs */ // 8e35ae: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe0, 32)) | 0; // 8e35b5: sub esp, 0xe0
        R.push((R.ebx >>> 0)); // 8e35bb: push ebx
        R.push((R.ebp >>> 0)); // 8e35bc: push ebp
        R.ebp = (R.m.u32(((R.esp + 0xf8) | 0) >>> 0)) | 0; // 8e35bd: mov ebp, dword ptr [esp + 0xf8]
        R.push((R.esi >>> 0)); // 8e35c4: push esi
        R.push((R.edi >>> 0)); // 8e35c5: push edi
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 8e35c6: mov eax, dword ptr [ebp + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8e35c9: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8e35cc: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8e35cf: mov ecx, dword ptr [0xae1050]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8e35d5: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8e35d8: mov eax, dword ptr [0xae23bc]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 8e35dd: lea esi, [eax + edx*2]
        R.push((R.esi >>> 0)); // 8e35e0: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8e35e1: call 0x4cf5a0
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8e35e6: mov ecx, dword ptr [0xae23b4]
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8e35ec: mov dword ptr [0xae1080], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e35f1: test eax, eax
        if (R.zf) { pc = 0x8e3612; continue; } // 8e35f3: je 0x8e3612
        pc = 0x8e35f5; continue;
      case 0x8e35f5:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e35f5: mov dl, byte ptr [eax + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8e35f8: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 8e35fb: cmp dl, 5
        if (R.zf) { pc = 0x8e3612; continue; } // 8e35fe: je 0x8e3612
        pc = 0x8e3600; continue;
      case 0x8e3600:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8e3600: mov eax, dword ptr [eax + 4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8e3603: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8e3606: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e3609: add edx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8e360b: add eax, ecx
        R.edi = (((R.eax + R.edx * 4) | 0)) | 0; // 8e360d: lea edi, [eax + edx*4]
        pc = 0x8e3614; continue; // 8e3610: jmp 0x8e3614
      case 0x8e3612:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 8e3612: xor edi, edi
        pc = 0x8e3614; continue;
      case 0x8e3614:
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 8e3614: mov eax, dword ptr [ebp + 8]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e3617: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8e3619: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8e361c: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e361f: add edx, eax
        R.ebx = (((R.ecx + R.edx * 4) | 0)) | 0; // 8e3621: lea ebx, [ecx + edx*4]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8e3624: mov ecx, dword ptr [0xb7431c]
        R.push((R.ebx >>> 0)); // 8e362a: push ebx
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 8e362b: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e3630: test eax, eax
        if (!R.zf) { pc = 0x8e3650; continue; } // 8e3632: jne 0x8e3650
        pc = 0x8e3634; continue;
      case 0x8e3634:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8e3634: test edi, edi
        if (R.zf) { pc = 0x8e375e; continue; } // 8e3636: je 0x8e375e
        pc = 0x8e363c; continue;
      case 0x8e363c:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8e363c: mov ecx, dword ptr [0xb7431c]
        R.push((R.edi >>> 0)); // 8e3642: push edi
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 8e3643: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e3648: test eax, eax
        if (R.zf) { pc = 0x8e375e; continue; } // 8e364a: je 0x8e375e
        pc = 0x8e3650; continue;
      case 0x8e3650:
        R.push(0x0); // 8e3650: push 0
        R.push(0xfbb); // 8e3652: push 0xfbb
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8e3657: lea ecx, [esp + 0x18]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 8e365b: call 0x77bbe0
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8e3660: mov eax, dword ptr [edi]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8e3662: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 8e3666: push eax
        R.push(0x0); // 8e3667: push 0
        R.m.w32(((R.esp + 0x100) | 0) >>> 0, 0x0); // 8e3669: mov dword ptr [esp + 0x100], 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e3674: call 0x785790
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8e3679: mov ecx, dword ptr [ebx]
        R.push((R.ecx >>> 0)); // 8e367b: push ecx
        R.push(0x1); // 8e367c: push 1
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8e367e: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e3682: call 0x785790
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8e3687: mov edx, dword ptr [esi]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8e3689: lea ecx, [esp + 0x10]
        R.push((R.edx >>> 0)); // 8e368d: push edx
        R.push(0x2); // 8e368e: push 2
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e3690: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8e3695: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 8e3698: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 8e369b: push ecx
        R.push(0x3); // 8e369c: push 3
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8e369e: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e36a2: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8e36a7: mov edx, dword ptr [esi + 8]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8e36aa: lea ecx, [esp + 0x10]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 8e36ae: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 8e36b1: push eax
        R.push(0x4); // 8e36b2: push 4
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e36b4: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8e36b9: mov ecx, dword ptr [esi + 0xc]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8e36bc: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8e36bf: lea ecx, [esp + 0x10]
        R.push((R.edx >>> 0)); // 8e36c3: push edx
        R.push(0x5); // 8e36c4: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e36c6: call 0x785790
        R.esi = (R.m.u32(((R.esp + 0x104) | 0) >>> 0)) | 0; // 8e36cb: mov esi, dword ptr [esp + 0x104]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8e36d2: lea ecx, [esp + 0x10]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8e36d6: mov eax, dword ptr [esi]
        R.push((R.eax >>> 0)); // 8e36d8: push eax
        R.push(0x6); // 8e36d9: push 6
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e36db: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8e36e0: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8e36e3: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8e36e6: lea ecx, [esp + 0x10]
        R.push((R.edx >>> 0)); // 8e36ea: push edx
        R.push(0x7); // 8e36eb: push 7
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e36ed: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8e36f2: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 8e36f5: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 8e36f8: push ecx
        R.push(0x8); // 8e36f9: push 8
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8e36fb: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e36ff: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8e3704: mov edx, dword ptr [esi + 0xc]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8e3707: lea ecx, [esp + 0x10]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 8e370b: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 8e370e: push eax
        R.push(0x9); // 8e370f: push 9
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e3711: call 0x785790
        R.ecx = (R.m.u32(((R.esp + 0x108) | 0) >>> 0)) | 0; // 8e3716: mov ecx, dword ptr [esp + 0x108]
        R.push((R.ecx >>> 0)); // 8e371d: push ecx
        R.push(0xa); // 8e371e: push 0xa
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8e3720: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e3724: call 0x785790
        R.edx = (R.m.u32(((R.ebp + 0x1b) | 0) >>> 0)) | 0; // 8e3729: mov edx, dword ptr [ebp + 0x1b]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8e372c: lea ecx, [esp + 0x10]
        R.push((R.edx >>> 0)); // 8e3730: push edx
        R.push(0xb); // 8e3731: push 0xb
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e3733: call 0x785790
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8e3738: mov ecx, dword ptr [0xb7431c]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 8e373e: lea eax, [esp + 0x10]
        R.push((R.ebx >>> 0)); // 8e3742: push ebx
        R.push((R.eax >>> 0)); // 8e3743: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 8e3744: call 0x7861e0
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8e3749: test edi, edi
        if (R.zf) { pc = 0x8e375e; continue; } // 8e374b: je 0x8e375e
        pc = 0x8e374d; continue;
      case 0x8e374d:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8e374d: lea ecx, [esp + 0x10]
        R.push((R.edi >>> 0)); // 8e3751: push edi
        R.push((R.ecx >>> 0)); // 8e3752: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8e3753: mov ecx, dword ptr [0xb7431c]
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 8e3759: call 0x7861e0
        pc = 0x8e375e; continue;
      case 0x8e375e:
        R.ecx = (R.m.u32(((R.esp + 0xf0) | 0) >>> 0)) | 0; // 8e375e: mov ecx, dword ptr [esp + 0xf0]
        R.edi = (R.pop()) | 0; // 8e3765: pop edi
        R.esi = (R.pop()) | 0; // 8e3766: pop esi
        R.ebp = (R.pop()) | 0; // 8e3767: pop ebp
        R.ebx = (R.pop()) | 0; // 8e3768: pop ebx
        /* fs */ // 8e3769: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xec, 32)) | 0; // 8e3770: add esp, 0xec
        return R.ret(3); // 8e3776: ret 0xc
      default: throw new Error(`f_8e35a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
