// 0x8e4290 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 77bbe0=2tc, 785790=2tc, 7861e0=2c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8e4290(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8e4290;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8e4290:
        R.push(0xffffffff); // 8e4290: push -1
        R.push(0x96486b); // 8e4292: push 0x96486b
        R.eax = (0) | 0; // 8e4297: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 8e429d: push eax
        /* fs */ // 8e429e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe0, 32)) | 0; // 8e42a5: sub esp, 0xe0
        R.push((R.esi >>> 0)); // 8e42ab: push esi
        R.push((R.edi >>> 0)); // 8e42ac: push edi
        R.push(0x0); // 8e42ad: push 0
        R.push(0xbcc); // 8e42af: push 0xbcc
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8e42b4: lea ecx, [esp + 0x10]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 8e42b8: call 0x77bbe0
        R.esi = (R.m.u32(((R.esp + 0xf8) | 0) >>> 0)) | 0; // 8e42bd: mov esi, dword ptr [esp + 0xf8]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 8e42c4: lea ecx, [esp + 8]
        R.m.w32(((R.esp + 0xf0) | 0) >>> 0, 0x0); // 8e42c8: mov dword ptr [esp + 0xf0], 0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8e42d3: mov eax, dword ptr [esi]
        R.push((R.eax >>> 0)); // 8e42d5: push eax
        R.push(0x0); // 8e42d6: push 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e42d8: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8e42dd: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8e42e0: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 8e42e3: lea ecx, [esp + 8]
        R.push((R.edx >>> 0)); // 8e42e7: push edx
        R.push(0x1); // 8e42e8: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e42ea: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8e42ef: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 8e42f2: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 8e42f5: push ecx
        R.push(0x2); // 8e42f6: push 2
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8e42f8: lea ecx, [esp + 0x10]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e42fc: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8e4301: mov edx, dword ptr [esi + 0xc]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 8e4304: lea ecx, [esp + 8]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 8e4308: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 8e430b: push eax
        R.push(0x3); // 8e430c: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e430e: call 0x785790
        R.edi = (R.m.u32(((R.esp + 0xfc) | 0) >>> 0)) | 0; // 8e4313: mov edi, dword ptr [esp + 0xfc]
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8e431a: mov ecx, dword ptr [edi + 4]
        R.push((R.ecx >>> 0)); // 8e431d: push ecx
        R.push(0x4); // 8e431e: push 4
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8e4320: lea ecx, [esp + 0x10]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e4324: call 0x785790
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8e4329: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8e432f: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8e4330: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e4335: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8e4337: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8e4398; continue; } // 8e433c: je 0x8e4398
        pc = 0x8e433e; continue;
      case 0x8e433e:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8e433e: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8e4341: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e4347: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8e4349: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8e434c: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e434f: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8e4351: lea eax, [ecx + edx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e4354: test eax, eax
        if (R.zf) { pc = 0x8e4398; continue; } // 8e4356: je 0x8e4398
        pc = 0x8e4358; continue;
      case 0x8e4358:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8e4358: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8e435e: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8e435f: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e4364: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8e4366: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8e4385; continue; } // 8e436b: je 0x8e4385
        pc = 0x8e436d; continue;
      case 0x8e436d:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8e436d: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8e4370: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8e4376: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8e4379: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e437c: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e437e: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8e4380: lea eax, [ecx + edx*4]
        pc = 0x8e4387; continue; // 8e4383: jmp 0x8e4387
      case 0x8e4385:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8e4385: xor eax, eax
        pc = 0x8e4387; continue;
      case 0x8e4387:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8e4387: mov ecx, dword ptr [0xb7431c]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 8e438d: lea edx, [esp + 8]
        R.push((R.eax >>> 0)); // 8e4391: push eax
        R.push((R.edx >>> 0)); // 8e4392: push edx
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 8e4393: call 0x7861e0
        pc = 0x8e4398; continue;
      case 0x8e4398:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8e4398: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8e439e: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8e439f: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e43a4: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8e43a6: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8e4443; continue; } // 8e43ab: je 0x8e4443
        pc = 0x8e43b1; continue;
      case 0x8e43b1:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8e43b1: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8e43b4: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e43ba: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8e43bc: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8e43bf: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e43c2: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8e43c4: lea eax, [edx + ecx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e43c7: test eax, eax
        if (R.zf) { pc = 0x8e4443; continue; } // 8e43c9: je 0x8e4443
        pc = 0x8e43cb; continue;
      case 0x8e43cb:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8e43cb: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8e43d1: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8e43d2: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e43d7: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8e43d9: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8e43f8; continue; } // 8e43de: je 0x8e43f8
        pc = 0x8e43e0; continue;
      case 0x8e43e0:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8e43e0: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8e43e3: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8e43e9: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8e43ec: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e43ef: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e43f1: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8e43f3: lea eax, [edx + ecx*4]
        pc = 0x8e43fa; continue; // 8e43f6: jmp 0x8e43fa
      case 0x8e43f8:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8e43f8: xor eax, eax
        pc = 0x8e43fa; continue;
      case 0x8e43fa:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8e43fa: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8e43fc: mov ecx, dword ptr [edi + 4]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 8e43ff: cmp eax, ecx
        if (R.zf) { pc = 0x8e4443; continue; } // 8e4401: je 0x8e4443
        pc = 0x8e4403; continue;
      case 0x8e4403:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8e4403: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8e4409: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8e440a: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e440f: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8e4411: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8e4430; continue; } // 8e4416: je 0x8e4430
        pc = 0x8e4418; continue;
      case 0x8e4418:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8e4418: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8e441b: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8e4421: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8e4424: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e4427: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e4429: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8e442b: lea eax, [edx + ecx*4]
        pc = 0x8e4432; continue; // 8e442e: jmp 0x8e4432
      case 0x8e4430:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8e4430: xor eax, eax
        pc = 0x8e4432; continue;
      case 0x8e4432:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8e4432: mov ecx, dword ptr [0xb7431c]
        R.push((R.eax >>> 0)); // 8e4438: push eax
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 8e4439: lea eax, [esp + 0xc]
        R.push((R.eax >>> 0)); // 8e443d: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 8e443e: call 0x7861e0
        pc = 0x8e4443; continue;
      case 0x8e4443:
        R.ecx = (R.m.u32(((R.esp + 0xe8) | 0) >>> 0)) | 0; // 8e4443: mov ecx, dword ptr [esp + 0xe8]
        R.edi = (R.pop()) | 0; // 8e444a: pop edi
        R.esi = (R.pop()) | 0; // 8e444b: pop esi
        /* fs */ // 8e444c: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xec, 32)) | 0; // 8e4453: add esp, 0xec
        return R.ret(2); // 8e4459: ret 8
      default: throw new Error(`f_8e4290: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
