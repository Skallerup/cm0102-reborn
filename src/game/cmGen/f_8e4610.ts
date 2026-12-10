// 0x8e4610 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 77bbe0=2tc, 785790=2tc, 7861e0=2c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8e4610(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8e4610;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8e4610:
        R.push(0xffffffff); // 8e4610: push -1
        R.push(0x96488b); // 8e4612: push 0x96488b
        R.eax = (0) | 0; // 8e4617: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 8e461d: push eax
        /* fs */ // 8e461e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe0, 32)) | 0; // 8e4625: sub esp, 0xe0
        R.push((R.ebx >>> 0)); // 8e462b: push ebx
        R.push((R.esi >>> 0)); // 8e462c: push esi
        R.push((R.edi >>> 0)); // 8e462d: push edi
        R.edi = (R.m.u32(((R.esp + 0x100) | 0) >>> 0)) | 0; // 8e462e: mov edi, dword ptr [esp + 0x100]
        R.push(0x0); // 8e4635: push 0
        R.push(0xfc0); // 8e4637: push 0xfc0
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 8e463c: mov eax, dword ptr [edi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8e463f: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8e4642: lea eax, [eax + ecx*2]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8e4645: lea ecx, [esp + 0x14]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8e4649: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8e464c: mov eax, dword ptr [0xae23bc]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 8e4651: lea esi, [eax + edx*2]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 8e4654: call 0x77bbe0
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8e4659: mov ecx, dword ptr [esi]
        R.m.w32(((R.esp + 0xf4) | 0) >>> 0, 0x0); // 8e465b: mov dword ptr [esp + 0xf4], 0
        R.push((R.ecx >>> 0)); // 8e4666: push ecx
        R.push(0x0); // 8e4667: push 0
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8e4669: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e466d: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8e4672: mov edx, dword ptr [esi + 4]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8e4675: lea ecx, [esp + 0xc]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 8e4679: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 8e467c: push eax
        R.push(0x1); // 8e467d: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e467f: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8e4684: mov ecx, dword ptr [esi + 8]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8e4687: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8e468a: lea ecx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 8e468e: push edx
        R.push(0x2); // 8e468f: push 2
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e4691: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8e4696: mov eax, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 8e4699: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 8e469c: push ecx
        R.push(0x3); // 8e469d: push 3
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8e469f: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e46a3: call 0x785790
        R.ebx = (R.m.u32(((R.esp + 0xfc) | 0) >>> 0)) | 0; // 8e46a8: mov ebx, dword ptr [esp + 0xfc]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8e46af: lea ecx, [esp + 0xc]
        R.edx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 8e46b3: mov edx, dword ptr [ebx + 8]
        R.push((R.edx >>> 0)); // 8e46b6: push edx
        R.push(0x4); // 8e46b7: push 4
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e46b9: call 0x785790
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8e46be: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8e46c4: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8e46c5: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e46ca: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8e46cc: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8e46f6; continue; } // 8e46d1: je 0x8e46f6
        pc = 0x8e46d3; continue;
      case 0x8e46d3:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e46d3: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8e46d6: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 8e46d9: cmp cl, 5
        if (R.zf) { pc = 0x8e46f6; continue; } // 8e46dc: je 0x8e46f6
        pc = 0x8e46de; continue;
      case 0x8e46de:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8e46de: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8e46e1: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8e46e7: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8e46ea: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e46ed: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e46ef: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8e46f1: lea eax, [ecx + edx*4]
        pc = 0x8e46f8; continue; // 8e46f4: jmp 0x8e46f8
      case 0x8e46f6:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8e46f6: xor eax, eax
        pc = 0x8e46f8; continue;
      case 0x8e46f8:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8e46f8: mov edx, dword ptr [eax]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8e46fa: lea ecx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 8e46fe: push edx
        R.push(0x5); // 8e46ff: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e4701: call 0x785790
        R.eax = (R.m.u32(((R.edi + 0x20) | 0) >>> 0)) | 0; // 8e4706: mov eax, dword ptr [edi + 0x20]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8e4709: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 8e470d: push eax
        R.push(0x6); // 8e470e: push 6
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e4710: call 0x785790
        R.ecx = (R.m.u32(((R.edi + 0x24) | 0) >>> 0)) | 0; // 8e4715: mov ecx, dword ptr [edi + 0x24]
        R.push((R.ecx >>> 0)); // 8e4718: push ecx
        R.push(0x7); // 8e4719: push 7
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8e471b: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e471f: call 0x785790
        R.edx = (R.m.u32(((R.ebx + 0x20) | 0) >>> 0)) | 0; // 8e4724: mov edx, dword ptr [ebx + 0x20]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8e4727: lea ecx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 8e472b: push edx
        R.push(0x8); // 8e472c: push 8
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e472e: call 0x785790
        R.eax = (R.m.u32(((R.ebx + 0x24) | 0) >>> 0)) | 0; // 8e4733: mov eax, dword ptr [ebx + 0x24]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8e4736: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 8e473a: push eax
        R.push(0x9); // 8e473b: push 9
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e473d: call 0x785790
        R.ecx = (((R.m.u8(((R.edi + 0x2c) | 0) >>> 0)) << 24 >> 24)) | 0; // 8e4742: movsx ecx, byte ptr [edi + 0x2c]
        R.push((R.ecx >>> 0)); // 8e4746: push ecx
        R.push(0xa); // 8e4747: push 0xa
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8e4749: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e474d: call 0x785790
        R.eax = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 8e4752: mov eax, dword ptr [edi + 8]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8e4755: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e475b: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8e475d: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8e4760: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e4763: add edx, eax
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 8e4765: lea eax, [esp + 0xc]
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 8e4769: lea edx, [ecx + edx*4]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8e476c: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 8e4772: push edx
        R.push((R.eax >>> 0)); // 8e4773: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 8e4774: call 0x7861e0
        R.ecx = (R.m.u32(((R.esp + 0xec) | 0) >>> 0)) | 0; // 8e4779: mov ecx, dword ptr [esp + 0xec]
        R.edi = (R.pop()) | 0; // 8e4780: pop edi
        R.esi = (R.pop()) | 0; // 8e4781: pop esi
        R.ebx = (R.pop()) | 0; // 8e4782: pop ebx
        /* fs */ // 8e4783: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xec, 32)) | 0; // 8e478a: add esp, 0xec
        return R.ret(2); // 8e4790: ret 8
      default: throw new Error(`f_8e4610: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
