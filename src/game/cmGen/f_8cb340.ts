// 0x8cb340 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 448ad0=3tc, 4cf5a0=1tc, 599800=2tc, 599890=2tc, 5a0590=1tc, 8db8a0=4c, 946464=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8cb340(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8cb340;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8cb340:
        R.esp = (R.sub((R.esp >>> 0), 0x10, 32)) | 0; // 8cb340: sub esp, 0x10
        R.push((R.ebx >>> 0)); // 8cb343: push ebx
        R.push((R.ebp >>> 0)); // 8cb344: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8cb345: mov ebp, dword ptr [esp + 0x1c]
        R.push((R.esi >>> 0)); // 8cb349: push esi
        R.push((R.edi >>> 0)); // 8cb34a: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 8cb34b: mov edi, ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8cb34d: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 8cb353: push ebp
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8cb354: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cb359: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8cb35b: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8cb4d5; continue; } // 8cb360: je 0x8cb4d5
        pc = 0x8cb366; continue;
      case 0x8cb366:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8cb366: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8cb369: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8cb36f: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8cb371: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8cb374: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8cb377: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8cb379: lea eax, [edx + ecx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cb37c: test eax, eax
        if (R.zf) { pc = 0x8cb4d5; continue; } // 8cb37e: je 0x8cb4d5
        pc = 0x8cb384; continue;
      case 0x8cb384:
        R.ebx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 8cb384: mov ebx, dword ptr [esp + 0x2c]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8cb388: mov eax, dword ptr [ebp]
        R.sub(((R.ebx >>> 0) & 0xff), 0x5, 8); // 8cb38b: cmp bl, 5
        R.push(0x8b4e00); // 8cb38e: push 0x8b4e00
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 8cb393: mov dword ptr [esp + 0x14], eax
        R.push(0xd); // 8cb397: push 0xd
        if (!R.zf) { pc = 0x8cb3aa; continue; } // 8cb399: jne 0x8cb3aa
        pc = 0x8cb39b; continue;
      case 0x8cb39b:
        R.ecx = (R.m.u32(((R.edi + 0x8a0) | 0) >>> 0)) | 0; // 8cb39b: mov ecx, dword ptr [edi + 0x8a0]
        R.edx = (R.m.u32(((R.edi + 0x898) | 0) >>> 0)) | 0; // 8cb3a1: mov edx, dword ptr [edi + 0x898]
        R.push((R.ecx >>> 0)); // 8cb3a7: push ecx
        pc = 0x8cb3b7; continue; // 8cb3a8: jmp 0x8cb3b7
      case 0x8cb3aa:
        R.ecx = (R.m.u32(((R.edi + 0x894) | 0) >>> 0)) | 0; // 8cb3aa: mov ecx, dword ptr [edi + 0x894]
        R.edx = (R.m.u32(((R.edi + 0x88c) | 0) >>> 0)) | 0; // 8cb3b0: mov edx, dword ptr [edi + 0x88c]
        R.push((R.ecx >>> 0)); // 8cb3b6: push ecx
        pc = 0x8cb3b7; continue;
      case 0x8cb3b7:
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 8cb3b7: lea eax, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 8cb3bb: push edx
        R.push((R.eax >>> 0)); // 8cb3bc: push eax
        R.call(0x946464, { n: 5, thisEcx: false, calleeClean: false }); // 8cb3bd: call 0x946464
        R.esi = ((R.eax >>> 0)) | 0; // 8cb3c2: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8cb3c4: add esp, 0x14
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8cb3c7: test esi, esi
        if (R.zf) { pc = 0x8cb4d5; continue; } // 8cb3c9: je 0x8cb4d5
        pc = 0x8cb3cf; continue;
      case 0x8cb3cf:
        R.ecx = (((R.m.u8(((R.esi + 0x8) | 0) >>> 0)) << 24 >> 24)) | 0; // 8cb3cf: movsx ecx, byte ptr [esi + 8]
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 8cb3d3: mov eax, dword ptr [esp + 0x28]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 8cb3d7: cmp ecx, eax
        if (R.zf) { pc = 0x8cb3e4; continue; } // 8cb3d9: je 0x8cb3e4
        pc = 0x8cb3db; continue;
      case 0x8cb3db:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 8cb3db: cmp eax, -1
        if (!R.zf) { pc = 0x8cb4d5; continue; } // 8cb3de: jne 0x8cb4d5
        pc = 0x8cb3e4; continue;
      case 0x8cb3e4:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cb3e4: test eax, eax
        if (R.cLE) { pc = 0x8cb4d5; continue; } // 8cb3e6: jle 0x8cb4d5
        pc = 0x8cb3ec; continue;
      case 0x8cb3ec:
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 8cb3ec: mov edx, dword ptr [esp + 0x30]
        R.ecx = ((R.edi >>> 0)) | 0; // 8cb3f0: mov ecx, edi
        R.push((R.edx >>> 0)); // 8cb3f2: push edx
        R.push((R.ebx >>> 0)); // 8cb3f3: push ebx
        R.push((R.eax >>> 0)); // 8cb3f4: push eax
        R.push((R.esi >>> 0)); // 8cb3f5: push esi
        R.call(0x8db8a0, { n: 4, thisEcx: false, calleeClean: true }); // 8cb3f6: call 0x8db8a0
        R.eax = (R.m.u32(((R.esi + 0x9) | 0) >>> 0)) | 0; // 8cb3fb: mov eax, dword ptr [esi + 9]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8cb3fe: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8cb404: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8cb406: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8cb409: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8cb40c: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8cb40e: lea eax, [edx + ecx*4]
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 8cb411: mov ecx, dword ptr [0xae2a38]
        R.push((R.eax >>> 0)); // 8cb417: push eax
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 8cb418: call 0x5a0590
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8cb41d: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 8cb423: push ebp
        R.ebx = ((R.eax >>> 0)) | 0; // 8cb424: mov ebx, eax
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8cb426: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cb42b: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8cb42d: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8cb44c; continue; } // 8cb432: je 0x8cb44c
        pc = 0x8cb434; continue;
      case 0x8cb434:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8cb434: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8cb437: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8cb43d: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8cb440: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8cb443: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8cb445: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8cb447: lea eax, [edx + ecx*4]
        pc = 0x8cb44e; continue; // 8cb44a: jmp 0x8cb44e
      case 0x8cb44c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8cb44c: xor eax, eax
        pc = 0x8cb44e; continue;
      case 0x8cb44e:
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 8cb44e: mov ecx, dword ptr [0xae2a38]
        R.push((R.eax >>> 0)); // 8cb454: push eax
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 8cb455: call 0x5a0590
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8cb45a: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 8cb460: push ebp
        R.edi = ((R.eax >>> 0)) | 0; // 8cb461: mov edi, eax
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8cb463: call 0x4cf5a0
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8cb468: mov edx, dword ptr [0xae23b4]
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8cb46e: mov dword ptr [0xae1080], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cb473: test eax, eax
        if (R.zf) { pc = 0x8cb489; continue; } // 8cb475: je 0x8cb489
        pc = 0x8cb477; continue;
      case 0x8cb477:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8cb477: mov eax, dword ptr [eax + 4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8cb47a: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8cb47d: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8cb480: add ecx, eax
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8cb482: add eax, edx
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 8cb484: lea ecx, [eax + ecx*4]
        pc = 0x8cb48b; continue; // 8cb487: jmp 0x8cb48b
      case 0x8cb489:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 8cb489: xor ecx, ecx
        pc = 0x8cb48b; continue;
      case 0x8cb48b:
        R.eax = (R.m.u32(((R.esi + 0x9) | 0) >>> 0)) | 0; // 8cb48b: mov eax, dword ptr [esi + 9]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8cb48e: add edx, eax
        R.ebp = (((R.eax + R.eax * 8) | 0)) | 0; // 8cb490: lea ebp, [eax + eax*8]
        R.ebp = (R.shl((R.ebp >>> 0), 0x4, 32)) | 0; // 8cb493: shl ebp, 4
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 8cb496: add ebp, eax
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8cb498: mov eax, dword ptr [esi + 4]
        R.edx = (((R.edx + R.ebp * 4) | 0)) | 0; // 8cb49b: lea edx, [edx + ebp*4]
        R.push((R.edx >>> 0)); // 8cb49e: push edx
        R.push((R.ecx >>> 0)); // 8cb49f: push ecx
        R.ecx = (R.m.u32(((0xad9dac) | 0) >>> 0)) | 0; // 8cb4a0: mov ecx, dword ptr [0xad9dac]
        R.push((R.eax >>> 0)); // 8cb4a6: push eax
        R.call(0x448ad0, { n: 3, thisEcx: true, calleeClean: true }); // 8cb4a7: call 0x448ad0
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8cb4ac: mov eax, dword ptr [esi + 4]
        R.ecx = ((R.ebx >>> 0)) | 0; // 8cb4af: mov ecx, ebx
        R.edx = R.eax < 0 ? -1 : 0; // 8cb4b1: cdq 
        R.push((R.edx >>> 0)); // 8cb4b2: push edx
        R.push((R.eax >>> 0)); // 8cb4b3: push eax
        R.call(0x599800, { n: 2, thisEcx: true, calleeClean: true }); // 8cb4b4: call 0x599800
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8cb4b9: mov eax, dword ptr [esi + 4]
        R.ecx = ((R.edi >>> 0)) | 0; // 8cb4bc: mov ecx, edi
        R.edx = R.eax < 0 ? -1 : 0; // 8cb4be: cdq 
        R.push((R.edx >>> 0)); // 8cb4bf: push edx
        R.push((R.eax >>> 0)); // 8cb4c0: push eax
        R.call(0x599890, { n: 2, thisEcx: true, calleeClean: true }); // 8cb4c1: call 0x599890
        R.edi = (R.pop()) | 0; // 8cb4c6: pop edi
        R.esi = (R.pop()) | 0; // 8cb4c7: pop esi
        R.ebp = (R.pop()) | 0; // 8cb4c8: pop ebp
        R.eax = (0x1) | 0; // 8cb4c9: mov eax, 1
        R.ebx = (R.pop()) | 0; // 8cb4ce: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 8cb4cf: add esp, 0x10
        return R.ret(4); // 8cb4d2: ret 0x10
      case 0x8cb4d5:
        R.edi = (R.pop()) | 0; // 8cb4d5: pop edi
        R.esi = (R.pop()) | 0; // 8cb4d6: pop esi
        R.ebp = (R.pop()) | 0; // 8cb4d7: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8cb4d8: xor eax, eax
        R.ebx = (R.pop()) | 0; // 8cb4da: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 8cb4db: add esp, 0x10
        return R.ret(4); // 8cb4de: ret 0x10
      default: throw new Error(`f_8cb340: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
