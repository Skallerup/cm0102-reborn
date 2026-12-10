// 0x8c38b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 4cf720=2tc, 5998e0=1tc, 5a0590=1tc, 8c7560=3tc, 8c7950=5tc, 8de790=3tc, 8e4290=2c, 8e5680=0t, 8e5710=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8c38b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8c38b0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8c38b0:
        R.eax = (0) | 0; // 8c38b0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 8c38b6: push -1
        R.push(0x963c28); // 8c38b8: push 0x963c28
        R.push((R.eax >>> 0)); // 8c38bd: push eax
        /* fs */ // 8c38be: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x44, 32)) | 0; // 8c38c5: sub esp, 0x44
        R.push((R.ebx >>> 0)); // 8c38c8: push ebx
        R.push((R.ebp >>> 0)); // 8c38c9: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 8c38ca: mov ebp, dword ptr [esp + 0x5c]
        R.ebx = ((R.ecx >>> 0)) | 0; // 8c38ce: mov ebx, ecx
        R.push((R.esi >>> 0)); // 8c38d0: push esi
        R.push((R.edi >>> 0)); // 8c38d1: push edi
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8c38d2: mov eax, dword ptr [ebp]
        R.push(0x1); // 8c38d5: push 1
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c38d7: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c38da: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c38dd: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c38e0: mov eax, dword ptr [0xae23bc]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 8c38e5: lea esi, [eax + edx*2]
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 8c38e8: mov eax, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c38eb: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c38f1: lea ecx, [eax + eax*8]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c38f4: add edx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8c38f6: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c38f9: add ecx, eax
        R.edi = (((R.edx + R.ecx * 4) | 0)) | 0; // 8c38fb: lea edi, [edx + ecx*4]
        R.ecx = ((R.ebx >>> 0)) | 0; // 8c38fe: mov ecx, ebx
        R.push((R.edi >>> 0)); // 8c3900: push edi
        R.push((R.esi >>> 0)); // 8c3901: push esi
        R.call(0x8c7560, { n: 3, thisEcx: true, calleeClean: true }); // 8c3902: call 0x8c7560
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c3907: test eax, eax
        if (R.zf) { pc = 0x8c399e; continue; } // 8c3909: je 0x8c399e
        pc = 0x8c390f; continue;
      case 0x8c390f:
        R.eax = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 8c390f: mov eax, dword ptr [edi + 0x53]
        R.push(0x0); // 8c3912: push 0
        R.push(0x0); // 8c3914: push 0
        R.push((R.ebp >>> 0)); // 8c3916: push ebp
        R.push((R.eax >>> 0)); // 8c3917: push eax
        R.push((R.esi >>> 0)); // 8c3918: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 8c3919: mov ecx, ebx
        R.call(0x8c7950, { n: 5, thisEcx: true, calleeClean: true }); // 8c391b: call 0x8c7950
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c3920: test eax, eax
        if (!R.zf) { pc = 0x8c399e; continue; } // 8c3922: jne 0x8c399e
        pc = 0x8c3924; continue;
      case 0x8c3924:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c3924: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8c392a: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c392b: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c3930: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c3932: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8c3991; continue; } // 8c3937: je 0x8c3991
        pc = 0x8c3939; continue;
      case 0x8c3939:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c3939: mov cl, byte ptr [eax + 0x35]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8c393c: xor eax, eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8c393e: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 8c3941: cmp cl, 5
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 8c3944: sete al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c3947: test eax, eax
        if (R.zf) { pc = 0x8c3991; continue; } // 8c3949: je 0x8c3991
        pc = 0x8c394b; continue;
      case 0x8c394b:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8c394b: lea ecx, [esp + 0x10]
        R.call(0x8e5680, { n: 0, thisEcx: true, calleeClean: false }); // 8c394f: call 0x8e5680
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8c3954: mov edx, dword ptr [edi]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c3956: mov eax, dword ptr [esi]
        R.push(0x13); // 8c3958: push 0x13
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8c395a: lea ecx, [esp + 0x14]
        R.push((R.edi >>> 0)); // 8c395e: push edi
        R.push((R.ecx >>> 0)); // 8c395f: push ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 8c3960: mov ecx, ebx
        R.m.w32(((R.esp + 0x68) | 0) >>> 0, 0x0); // 8c3962: mov dword ptr [esp + 0x68], 0
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 8c396a: mov dword ptr [esp + 0x24], edx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 8c396e: mov dword ptr [esp + 0x28], eax
        R.m.w8(((R.esp + 0x3b) | 0) >>> 0, 0x0); // 8c3972: mov byte ptr [esp + 0x3b], 0
        R.call(0x8de790, { n: 3, thisEcx: true, calleeClean: true }); // 8c3977: call 0x8de790
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8c397c: lea ecx, [esp + 0x10]
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, 0xffffffff); // 8c3980: mov dword ptr [esp + 0x5c], 0xffffffff
        R.call(0x8e5710, { n: 0, thisEcx: true, calleeClean: false }); // 8c3988: call 0x8e5710
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8c398d: xor eax, eax
        pc = 0x8c39ce; continue; // 8c398f: jmp 0x8c39ce
      case 0x8c3991:
        R.push((R.ebp >>> 0)); // 8c3991: push ebp
        R.push((R.esi >>> 0)); // 8c3992: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 8c3993: mov ecx, ebx
        R.call(0x8e4290, { n: 2, thisEcx: false, calleeClean: true }); // 8c3995: call 0x8e4290
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8c399a: xor eax, eax
        pc = 0x8c39ce; continue; // 8c399c: jmp 0x8c39ce
      case 0x8c399e:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x61) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c399e: mov dl, byte ptr [ebp + 0x61]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c39a1: mov ecx, dword ptr [0xae1050]
        R.push((R.edx >>> 0)); // 8c39a7: push edx
        R.push((R.ebp >>> 0)); // 8c39a8: push ebp
        R.call(0x4cf720, { n: 2, thisEcx: true, calleeClean: true }); // 8c39a9: call 0x4cf720
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c39ae: test eax, eax
        if (R.zf) { pc = 0x8c39ce; continue; } // 8c39b0: je 0x8c39ce
        pc = 0x8c39b2; continue;
      case 0x8c39b2:
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 8c39b2: mov eax, dword ptr [ebp + 8]
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 8c39b5: mov ecx, dword ptr [0xae2a38]
        R.push((R.eax >>> 0)); // 8c39bb: push eax
        R.push((R.edi >>> 0)); // 8c39bc: push edi
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 8c39bd: call 0x5a0590
        R.ecx = ((R.eax >>> 0)) | 0; // 8c39c2: mov ecx, eax
        R.call(0x5998e0, { n: 1, thisEcx: true, calleeClean: true }); // 8c39c4: call 0x5998e0
        R.eax = (0x1) | 0; // 8c39c9: mov eax, 1
        pc = 0x8c39ce; continue;
      case 0x8c39ce:
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 8c39ce: mov ecx, dword ptr [esp + 0x54]
        R.edi = (R.pop()) | 0; // 8c39d2: pop edi
        R.esi = (R.pop()) | 0; // 8c39d3: pop esi
        R.ebp = (R.pop()) | 0; // 8c39d4: pop ebp
        R.ebx = (R.pop()) | 0; // 8c39d5: pop ebx
        /* fs */ // 8c39d6: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x50, 32)) | 0; // 8c39dd: add esp, 0x50
        return R.ret(1); // 8c39e0: ret 4
      default: throw new Error(`f_8c38b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
