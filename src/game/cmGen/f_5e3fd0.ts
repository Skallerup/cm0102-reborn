// 0x5e3fd0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e3680=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5e3fd0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5e3fd0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5e3fd0:
        R.eax = (R.m.u32(((0xaebe0c) | 0) >>> 0)) | 0; // 5e3fd0: mov eax, dword ptr [0xaebe0c]
        R.esp = (R.sub((R.esp >>> 0), 0x80, 32)) | 0; // 5e3fd5: sub esp, 0x80
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e3fdb: test eax, eax
        R.push((R.esi >>> 0)); // 5e3fdd: push esi
        if (!R.zf) { pc = 0x5e40c6; continue; } // 5e3fde: jne 0x5e40c6
        pc = 0x5e3fe4; continue;
      case 0x5e3fe4:
        R.eax = (R.m.u32(((0xaebde4) | 0) >>> 0)) | 0; // 5e3fe4: mov eax, dword ptr [0xaebde4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e3fe9: test eax, eax
        if (R.zf) { pc = 0x5e40c6; continue; } // 5e3feb: je 0x5e40c6
        pc = 0x5e3ff1; continue;
      case 0x5e3ff1:
        R.esi = (R.m.u32(((R.esp + 0x90) | 0) >>> 0)) | 0; // 5e3ff1: mov esi, dword ptr [esp + 0x90]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5e3ff8: test esi, esi
        if (R.zf) { pc = 0x5e40c6; continue; } // 5e3ffa: je 0x5e40c6
        pc = 0x5e4000; continue;
      case 0x5e4000:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5e4000: mov ecx, dword ptr [esi + 4]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 5e4003: lea eax, [esp + 8]
        R.push((R.eax >>> 0)); // 5e4007: push eax
        R.eax = (R.m.u32(((R.esp + 0x90) | 0) >>> 0)) | 0; // 5e4008: mov eax, dword ptr [esp + 0x90]
        R.edx = (((R.ecx + R.eax + -0x1) | 0)) | 0; // 5e400f: lea edx, [ecx + eax - 1]
        R.ecx = (R.m.u32(((R.esp + 0x8c) | 0) >>> 0)) | 0; // 5e4013: mov ecx, dword ptr [esp + 0x8c]
        R.push((R.edx >>> 0)); // 5e401a: push edx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5e401b: mov edx, dword ptr [esi]
        R.edx = (((R.edx + R.ecx + -0x1) | 0)) | 0; // 5e401d: lea edx, [edx + ecx - 1]
        R.push((R.edx >>> 0)); // 5e4021: push edx
        R.push((R.eax >>> 0)); // 5e4022: push eax
        R.push((R.ecx >>> 0)); // 5e4023: push ecx
        R.call(0x5e3680, { n: 5, thisEcx: true, calleeClean: false }); // 5e4024: call 0x5e3680
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5e4029: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e402c: test eax, eax
        if (R.zf) { pc = 0x5e40c6; continue; } // 5e402e: je 0x5e40c6
        pc = 0x5e4034; continue;
      case 0x5e4034:
        R.eax = (R.m.u32(((0xaebde4) | 0) >>> 0)) | 0; // 5e4034: mov eax, dword ptr [0xaebde4]
        R.push(0x0); // 5e4039: push 0
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 5e403b: lea edx, [esp + 0x1c]
        R.push(0x21); // 5e403f: push 0x21
        R.push((R.edx >>> 0)); // 5e4041: push edx
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 5e4042: lea edx, [esp + 0x14]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x6c); // 5e4046: mov dword ptr [esp + 0x24], 0x6c
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e404e: mov ecx, dword ptr [eax]
        R.push((R.edx >>> 0)); // 5e4050: push edx
        R.push((R.eax >>> 0)); // 5e4051: push eax
        R.callInd(R.m.u32(((R.ecx + 0x64) | 0) >>> 0)); // 5e4052: call dword ptr [ecx + 0x64]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e4055: test eax, eax
        if (!R.zf) { pc = 0x5e40c6; continue; } // 5e4057: jne 0x5e40c6
        pc = 0x5e4059; continue;
      case 0x5e4059:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 5e4059: mov eax, dword ptr [esp + 0xc]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e405d: mov ecx, dword ptr [esp + 0x14]
        R.push((R.ebx >>> 0)); // 5e4061: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5e4062: mov ebx, dword ptr [esp + 0x40]
        R.push((R.ebp >>> 0)); // 5e4066: push ebp
        R.ebp = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 5e4067: mov ebp, dword ptr [esi + 0xc]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5e406a: cmp eax, ecx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 5e406c: mov dword ptr [esp + 0xc], eax
        if (!R.cLE) { pc = 0x5e40b4; continue; } // 5e4070: jg 0x5e40b4
        pc = 0x5e4072; continue;
      case 0x5e4072:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5e4072: mov ecx, dword ptr [esi]
        R.push((R.edi >>> 0)); // 5e4074: push edi
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 5e4075: shl ecx, 1
        pc = 0x5e4077; continue;
      case 0x5e4077:
        R.eax = ((R.ecx >>> 0)) | 0; // 5e4077: mov eax, ecx
        R.esi = ((R.ebp >>> 0)) | 0; // 5e4079: mov esi, ebp
        R.edi = ((R.ebx >>> 0)) | 0; // 5e407b: mov edi, ebx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 5e407d: shr ecx, 2
        R.str('rep movsd'); // 5e4080: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 5e4082: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 5e4084: and ecx, 3
        R.str('rep movsb'); // 5e4087: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5e4089: mov eax, dword ptr [esp + 0x34]
        R.ecx = (R.m.u32(((R.esp + 0x9c) | 0) >>> 0)) | 0; // 5e408d: mov ecx, dword ptr [esp + 0x9c]
        R.edx = R.eax < 0 ? -1 : 0; // 5e4094: cdq 
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5e4095: mov ecx, dword ptr [ecx]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5e4097: sub eax, edx
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5e4099: mov edx, dword ptr [esp + 0x20]
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 5e409d: sar eax, 1
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 5e409f: shl ecx, 1
        R.ebx = (((R.ebx + R.eax * 2) | 0)) | 0; // 5e40a1: lea ebx, [ebx + eax*2]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e40a4: mov eax, dword ptr [esp + 0x10]
        R.ebp = (R.add((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 5e40a8: add ebp, ecx
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5e40aa: inc eax
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5e40ab: cmp eax, edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5e40ad: mov dword ptr [esp + 0x10], eax
        if (R.cLE) { pc = 0x5e4077; continue; } // 5e40b1: jle 0x5e4077
        pc = 0x5e40b3; continue;
      case 0x5e40b3:
        R.edi = (R.pop()) | 0; // 5e40b3: pop edi
        pc = 0x5e40b4; continue;
      case 0x5e40b4:
        R.eax = (R.m.u32(((0xaebde4) | 0) >>> 0)) | 0; // 5e40b4: mov eax, dword ptr [0xaebde4]
        R.push(0x0); // 5e40b9: push 0
        R.push((R.eax >>> 0)); // 5e40bb: push eax
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e40bc: mov edx, dword ptr [eax]
        R.callInd(R.m.u32(((R.edx + 0x80) | 0) >>> 0)); // 5e40be: call dword ptr [edx + 0x80]
        R.ebp = (R.pop()) | 0; // 5e40c4: pop ebp
        R.ebx = (R.pop()) | 0; // 5e40c5: pop ebx
        pc = 0x5e40c6; continue;
      case 0x5e40c6:
        R.esi = (R.pop()) | 0; // 5e40c6: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x80, 32)) | 0; // 5e40c7: add esp, 0x80
        return R.ret(0); // 5e40cd: ret 
      default: throw new Error(`f_5e3fd0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
