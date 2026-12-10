// 0x8c63a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cc930=1tc, 4cf5a0=1tc, 600a50=5, 68d020=0t, 68d040=12t, 68d1b0=0t, 68d2f0=1tc, 7875e0=1c, 84aeb0=2tc, 84af00=8c, 8bf680=3tc, 8bfa30=3tc, 8c0080=2tc, 8c0810=2tc, 8c0f40=1tc, 8c1e40=3tc, 8c2f50=1tc, 8c34e0=2tc, 8c6220=3tc, 8c7690=2tc, 8c8090=2tc, 8d0d90=1c, 8d0f60=1tc, 8d3090=1tc, 8d76d0=1tc, 8d8310=2tc, 8e7b50=5tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8c63a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8c63a0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8c63a0:
        R.push(0xffffffff); // 8c63a0: push -1
        R.push(0x963d00); // 8c63a2: push 0x963d00
        R.eax = (0) | 0; // 8c63a7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 8c63ad: push eax
        /* fs */ // 8c63ae: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x24, 32)) | 0; // 8c63b5: sub esp, 0x24
        R.push((R.ebx >>> 0)); // 8c63b8: push ebx
        R.push((R.ebp >>> 0)); // 8c63b9: push ebp
        R.push((R.esi >>> 0)); // 8c63ba: push esi
        R.push((R.edi >>> 0)); // 8c63bb: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 8c63bc: mov edi, ecx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8c63be: lea ecx, [esp + 0x24]
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 8c63c2: call 0x68d020
        R.ebp = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 8c63c7: mov ebp, dword ptr [esp + 0x44]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, 0x0); // 8c63cb: mov dword ptr [esp + 0x3c], 0
        R.esi = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8c63d3: mov esi, dword ptr [ebp]
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c63d6: mov eax, dword ptr [esi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c63d9: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c63dc: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c63df: mov ecx, dword ptr [0xae1050]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c63e5: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c63e8: mov eax, dword ptr [0xae23bc]
        R.ebx = (((R.eax + R.edx * 2) | 0)) | 0; // 8c63ed: lea ebx, [eax + edx*2]
        R.push((R.ebx >>> 0)); // 8c63f0: push ebx
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c63f1: call 0x4cf5a0
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c63f6: mov ecx, dword ptr [0xae23b4]
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c63fc: mov dword ptr [0xae1080], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c6401: test eax, eax
        if (R.zf) { pc = 0x8c6426; continue; } // 8c6403: je 0x8c6426
        pc = 0x8c6405; continue;
      case 0x8c6405:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c6405: mov dl, byte ptr [eax + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8c6408: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 8c640b: cmp dl, 5
        if (R.zf) { pc = 0x8c6426; continue; } // 8c640e: je 0x8c6426
        pc = 0x8c6410; continue;
      case 0x8c6410:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c6410: mov eax, dword ptr [eax + 4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c6413: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c6416: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c6419: add edx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8c641b: add eax, ecx
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 8c641d: lea edx, [eax + edx*4]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.edx >>> 0)); // 8c6420: mov dword ptr [esp + 0x44], edx
        pc = 0x8c642e; continue; // 8c6424: jmp 0x8c642e
      case 0x8c6426:
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, 0x0); // 8c6426: mov dword ptr [esp + 0x44], 0
        pc = 0x8c642e; continue;
      case 0x8c642e:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8c642e: mov eax, dword ptr [esi + 8]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c6431: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c6433: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c6436: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c6439: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8c643b: lea eax, [ecx + edx*4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8c643e: mov dword ptr [esp + 0x10], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c6442: mov al, byte ptr [esi + 0x2c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8c6445: test al, al
        if (!R.zf) { pc = 0x8c6708; continue; } // 8c6447: jne 0x8c6708
        pc = 0x8c644d; continue;
      case 0x8c644d:
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 8c644d: mov eax, dword ptr [esp + 0x44]
        R.push(0x0); // 8c6451: push 0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c6453: test eax, eax
        if (R.zf) { pc = 0x8c6a42; continue; } // 8c6455: je 0x8c6a42
        pc = 0x8c645b; continue;
      case 0x8c645b:
        R.push(0x0); // 8c645b: push 0
        R.push(0x1); // 8c645d: push 1
        R.ecx = ((R.eax >>> 0)) | 0; // 8c645f: mov ecx, eax
        R.push(0x0); // 8c6461: push 0
        R.push((R.ecx >>> 0)); // 8c6463: push ecx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 8c6464: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c6469: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c646c: test eax, eax
        if (R.zf) { pc = 0x8c6538; continue; } // 8c646e: je 0x8c6538
        pc = 0x8c6474; continue;
      case 0x8c6474:
        R.push(0x0); // 8c6474: push 0
        R.push(0xe); // 8c6476: push 0xe
        R.push((R.esi >>> 0)); // 8c6478: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8c6479: mov ecx, edi
        R.m.w8(((R.esi + 0x2c) | 0) >>> 0, 0x4); // 8c647b: mov byte ptr [esi + 0x2c], 4
        R.call(0x8c6220, { n: 3, thisEcx: true, calleeClean: true }); // 8c647f: call 0x8c6220
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c6484: mov eax, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c6487: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c648d: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8c6490: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c6493: lea eax, [eax + eax*4]
        R.ebx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8c6496: lea ebx, [ecx + eax*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c6499: mov ecx, dword ptr [0xae1050]
        R.push((R.ebx >>> 0)); // 8c649f: push ebx
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c64a0: call 0x4cf5a0
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c64a5: mov ecx, dword ptr [0xae23b4]
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c64ab: mov dword ptr [0xae1080], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c64b0: test eax, eax
        if (R.zf) { pc = 0x8c64c6; continue; } // 8c64b2: je 0x8c64c6
        pc = 0x8c64b4; continue;
      case 0x8c64b4:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c64b4: mov eax, dword ptr [eax + 4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c64b7: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c64ba: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c64bd: add edx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8c64bf: add eax, ecx
        R.ebp = (((R.eax + R.edx * 4) | 0)) | 0; // 8c64c1: lea ebp, [eax + edx*4]
        pc = 0x8c64c8; continue; // 8c64c4: jmp 0x8c64c8
      case 0x8c64c6:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 8c64c6: xor ebp, ebp
        pc = 0x8c64c8; continue;
      case 0x8c64c8:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8c64c8: mov eax, dword ptr [esi + 8]
        R.push((R.ebx >>> 0)); // 8c64cb: push ebx
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c64cc: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c64ce: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c64d1: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c64d4: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8c64d6: lea eax, [ecx + edx*4]
        R.ecx = (R.m.u32(((R.edi + 0x856) | 0) >>> 0)) | 0; // 8c64d9: mov ecx, dword ptr [edi + 0x856]
        R.push((R.eax >>> 0)); // 8c64df: push eax
        R.call(0x84aeb0, { n: 2, thisEcx: true, calleeClean: true }); // 8c64e0: call 0x84aeb0
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c64e5: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c64e8: test eax, eax
        if (R.zf) { pc = 0x8c6ab6; continue; } // 8c64ea: je 0x8c6ab6
        pc = 0x8c64f0; continue;
      case 0x8c64f0:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8c64f0: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8c64f3: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c64f6: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c64f9: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c64fe: test eax, eax
        if (R.zf) { pc = 0x8c6ab6; continue; } // 8c6500: je 0x8c6ab6
        pc = 0x8c6506; continue;
      case 0x8c6506:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c6506: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c6508: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c650e: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8c6511: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c6514: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8c6517: lea edx, [ecx + eax*2]
        R.ecx = (R.m.u32(((R.edi + 0x856) | 0) >>> 0)) | 0; // 8c651a: mov ecx, dword ptr [edi + 0x856]
        R.push((R.edx >>> 0)); // 8c6520: push edx
        R.push((R.ebp >>> 0)); // 8c6521: push ebp
        R.call(0x84aeb0, { n: 2, thisEcx: true, calleeClean: true }); // 8c6522: call 0x84aeb0
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c6527: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c652a: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c652f: test eax, eax
        if (!R.zf) { pc = 0x8c6506; continue; } // 8c6531: jne 0x8c6506
        pc = 0x8c6533; continue;
      case 0x8c6533:
        pc = 0x8c6ab6; continue; // 8c6533: jmp 0x8c6ab6
      case 0x8c6538:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8c6538: mov eax, dword ptr [ebp]
        R.sub(R.m.u8(((R.eax + 0x1f) | 0) >>> 0), 0x1, 8); // 8c653b: cmp byte ptr [eax + 0x1f], 1
        if (!R.zf) { pc = 0x8c66f9; continue; } // 8c653f: jne 0x8c66f9
        pc = 0x8c6545; continue;
      case 0x8c6545:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8c6545: mov ecx, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 8c6549: mov edx, dword ptr [esp + 0x44]
        R.push(0x1); // 8c654d: push 1
        R.push(0xffffffff); // 8c654f: push -1
        R.push(0xffffffff); // 8c6551: push -1
        R.push((R.ecx >>> 0)); // 8c6553: push ecx
        R.ecx = (R.m.u32(((R.edi + 0x856) | 0) >>> 0)) | 0; // 8c6554: mov ecx, dword ptr [edi + 0x856]
        R.push(0x0); // 8c655a: push 0
        R.push(0x0); // 8c655c: push 0
        R.push((R.ebx >>> 0)); // 8c655e: push ebx
        R.push((R.edx >>> 0)); // 8c655f: push edx
        R.call(0x84af00, { n: 8, thisEcx: false, calleeClean: true }); // 8c6560: call 0x84af00
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8c6565: test al, al
        if (!R.zf) { pc = 0x8c66e8; continue; } // 8c6567: jne 0x8c66e8
        pc = 0x8c656d; continue;
      case 0x8c656d:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8c656d: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c6570: mov ecx, dword ptr [0xae1050]
        R.push((R.eax >>> 0)); // 8c6576: push eax
        R.call(0x4cc930, { n: 1, thisEcx: true, calleeClean: true }); // 8c6577: call 0x4cc930
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8c657c: mov ecx, dword ptr [ebp]
        R.esi = ((R.eax >>> 0)) | 0; // 8c657f: mov esi, eax
        R.m.w8(((R.ecx + 0x2c) | 0) >>> 0, 0x8); // 8c6581: mov byte ptr [ecx + 0x2c], 8
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8c6585: mov edx, dword ptr [ebp]
        R.push((R.edx >>> 0)); // 8c6588: push edx
        R.ecx = ((R.edi >>> 0)) | 0; // 8c6589: mov ecx, edi
        R.call(0x8d76d0, { n: 1, thisEcx: true, calleeClean: true }); // 8c658b: call 0x8d76d0
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8c6590: test esi, esi
        if (R.zf) { pc = 0x8c6ab6; continue; } // 8c6592: je 0x8c6ab6
        pc = 0x8c6598; continue;
      case 0x8c6598:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8c6598: mov eax, dword ptr [ebp]
        R.push(0x0); // 8c659b: push 0
        R.push((R.eax >>> 0)); // 8c659d: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 8c659e: mov ecx, edi
        R.call(0x8d8310, { n: 2, thisEcx: true, calleeClean: true }); // 8c65a0: call 0x8d8310
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8c65a5: mov ecx, dword ptr [ebp]
        R.m.w8(((R.ecx + 0x2c) | 0) >>> 0, 0xf); // 8c65a8: mov byte ptr [ecx + 0x2c], 0xf
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8c65ac: mov edx, dword ptr [ebp]
        R.m.w8(((R.edx + 0x2e) | 0) >>> 0, 0x3); // 8c65af: mov byte ptr [edx + 0x2e], 3
        R.esi = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8c65b3: mov esi, dword ptr [ebp]
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c65b6: mov eax, dword ptr [esi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c65b9: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c65bc: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c65bf: mov ecx, dword ptr [0xae1050]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c65c5: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c65c8: mov eax, dword ptr [0xae23bc]
        R.ebx = (((R.eax + R.edx * 2) | 0)) | 0; // 8c65cd: lea ebx, [eax + edx*2]
        R.push((R.ebx >>> 0)); // 8c65d0: push ebx
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c65d1: call 0x4cf5a0
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c65d6: mov ecx, dword ptr [0xae23b4]
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c65dc: mov dword ptr [0xae1080], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c65e1: test eax, eax
        if (R.zf) { pc = 0x8c65fb; continue; } // 8c65e3: je 0x8c65fb
        pc = 0x8c65e5; continue;
      case 0x8c65e5:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c65e5: mov eax, dword ptr [eax + 4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c65e8: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c65eb: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c65ee: add edx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8c65f0: add eax, ecx
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 8c65f2: lea edx, [eax + edx*4]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.edx >>> 0)); // 8c65f5: mov dword ptr [esp + 0x44], edx
        pc = 0x8c6603; continue; // 8c65f9: jmp 0x8c6603
      case 0x8c65fb:
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, 0x0); // 8c65fb: mov dword ptr [esp + 0x44], 0
        pc = 0x8c6603; continue;
      case 0x8c6603:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8c6603: mov eax, dword ptr [esi + 8]
        R.push((R.ebx >>> 0)); // 8c6606: push ebx
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c6607: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c6609: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c660c: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c660f: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8c6611: lea eax, [ecx + edx*4]
        R.ecx = (R.m.u32(((R.edi + 0x856) | 0) >>> 0)) | 0; // 8c6614: mov ecx, dword ptr [edi + 0x856]
        R.push((R.eax >>> 0)); // 8c661a: push eax
        R.call(0x84aeb0, { n: 2, thisEcx: true, calleeClean: true }); // 8c661b: call 0x84aeb0
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c6620: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c6623: test eax, eax
        if (R.zf) { pc = 0x8c666a; continue; } // 8c6625: je 0x8c666a
        pc = 0x8c6627; continue;
      case 0x8c6627:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8c6627: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8c662a: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c662d: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c6630: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c6635: test eax, eax
        if (R.zf) { pc = 0x8c666a; continue; } // 8c6637: je 0x8c666a
        pc = 0x8c6639; continue;
      case 0x8c6639:
        R.ebx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 8c6639: mov ebx, dword ptr [esp + 0x44]
        pc = 0x8c663d; continue;
      case 0x8c663d:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c663d: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c663f: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c6645: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8c6648: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c664b: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8c664e: lea edx, [ecx + eax*2]
        R.ecx = (R.m.u32(((R.edi + 0x856) | 0) >>> 0)) | 0; // 8c6651: mov ecx, dword ptr [edi + 0x856]
        R.push((R.edx >>> 0)); // 8c6657: push edx
        R.push((R.ebx >>> 0)); // 8c6658: push ebx
        R.call(0x84aeb0, { n: 2, thisEcx: true, calleeClean: true }); // 8c6659: call 0x84aeb0
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c665e: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c6661: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c6666: test eax, eax
        if (!R.zf) { pc = 0x8c663d; continue; } // 8c6668: jne 0x8c663d
        pc = 0x8c666a; continue;
      case 0x8c666a:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8c666a: mov eax, dword ptr [ebp]
        R.push(0x0); // 8c666d: push 0
        R.push(0xa); // 8c666f: push 0xa
        R.push((R.eax >>> 0)); // 8c6671: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 8c6672: mov ecx, edi
        R.call(0x8c6220, { n: 3, thisEcx: true, calleeClean: true }); // 8c6674: call 0x8c6220
        R.ebp = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8c6679: mov ebp, dword ptr [ebp]
        R.ecx = ((R.edi >>> 0)) | 0; // 8c667c: mov ecx, edi
        R.push((R.ebp >>> 0)); // 8c667e: push ebp
        R.call(0x8d0d90, { n: 1, thisEcx: false, calleeClean: true }); // 8c667f: call 0x8d0d90
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c6684: test eax, eax
        if (R.zf) { pc = 0x8c6ab6; continue; } // 8c6686: je 0x8c6ab6
        pc = 0x8c668c; continue;
      case 0x8c668c:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8c668c: mov eax, dword ptr [ebp]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c668f: test eax, eax
        if (R.zf) { pc = 0x8c66c8; continue; } // 8c6691: je 0x8c66c8
        pc = 0x8c6693; continue;
      case 0x8c6693:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8c6693: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8c6696: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8c6699: mov ecx, dword ptr [ebp]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c669c: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c66a1: test eax, eax
        if (R.zf) { pc = 0x8c66c8; continue; } // 8c66a3: je 0x8c66c8
        pc = 0x8c66a5; continue;
      case 0x8c66a5:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c66a5: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8c66a7: mov eax, dword ptr [edi]
        R.ecx = ((R.edi >>> 0)) | 0; // 8c66a9: mov ecx, edi
        R.eax = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 8c66ab: mov eax, dword ptr [eax + edx*4]
        R.push((R.eax >>> 0)); // 8c66ae: push eax
        R.call(0x8d0d90, { n: 1, thisEcx: false, calleeClean: true }); // 8c66af: call 0x8d0d90
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c66b4: test eax, eax
        if (R.zf) { pc = 0x8c6ab6; continue; } // 8c66b6: je 0x8c6ab6
        pc = 0x8c66bc; continue;
      case 0x8c66bc:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8c66bc: mov ecx, dword ptr [ebp]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c66bf: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c66c4: test eax, eax
        if (!R.zf) { pc = 0x8c66a5; continue; } // 8c66c6: jne 0x8c66a5
        pc = 0x8c66c8; continue;
      case 0x8c66c8:
        R.ecx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 8c66c8: mov ecx, dword ptr [ebp + 0xc]
        R.edx = (R.m.u32(((R.edi + 0x86e) | 0) >>> 0)) | 0; // 8c66cb: mov edx, dword ptr [edi + 0x86e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx * 8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c66d1: mov al, byte ptr [edx + ecx*8]
        R.ecx = (((R.edx + R.ecx * 8) | 0)) | 0; // 8c66d4: lea ecx, [edx + ecx*8]
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 8c66d7: test al, 1
        if (R.zf) { pc = 0x8c6ab6; continue; } // 8c66d9: je 0x8c6ab6
        pc = 0x8c66df; continue;
      case 0x8c66df:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 8c66df: and al, 0xfe
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8c66e1: mov byte ptr [ecx], al
        pc = 0x8c6ab6; continue; // 8c66e3: jmp 0x8c6ab6
      case 0x8c66e8:
        R.push(0x0); // 8c66e8: push 0
        R.push(0x0); // 8c66ea: push 0
        R.push((R.ebp >>> 0)); // 8c66ec: push ebp
        R.ecx = ((R.edi >>> 0)) | 0; // 8c66ed: mov ecx, edi
        R.call(0x8bfa30, { n: 3, thisEcx: true, calleeClean: true }); // 8c66ef: call 0x8bfa30
        pc = 0x8c6ab6; continue; // 8c66f4: jmp 0x8c6ab6
      case 0x8c66f9:
        R.push(0x0); // 8c66f9: push 0
        R.push((R.ebp >>> 0)); // 8c66fb: push ebp
        R.ecx = ((R.edi >>> 0)) | 0; // 8c66fc: mov ecx, edi
        R.call(0x8c8090, { n: 2, thisEcx: true, calleeClean: true }); // 8c66fe: call 0x8c8090
        pc = 0x8c6ab6; continue; // 8c6703: jmp 0x8c6ab6
      case 0x8c6708:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 8c6708: cmp al, 2
        R.ebx = ((R.ebx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 8c670a: mov bl, 3
        if (R.zf) { pc = 0x8c6722; continue; } // 8c670c: je 0x8c6722
        pc = 0x8c670e; continue;
      case 0x8c670e:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 8c670e: cmp al, bl
        if (R.zf) { pc = 0x8c6722; continue; } // 8c6710: je 0x8c6722
        pc = 0x8c6712; continue;
      case 0x8c6712:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 8c6712: cmp al, 0x14
        if (R.zf) { pc = 0x8c6722; continue; } // 8c6714: je 0x8c6722
        pc = 0x8c6716; continue;
      case 0x8c6716:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8c6716: cmp al, 0xf
        if (R.zf) { pc = 0x8c6726; continue; } // 8c6718: je 0x8c6726
        pc = 0x8c671a; continue;
      case 0x8c671a:
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 8c671a: cmp al, 0x10
        if (R.zf) { pc = 0x8c6722; continue; } // 8c671c: je 0x8c6722
        pc = 0x8c671e; continue;
      case 0x8c671e:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 8c671e: cmp al, 4
        if (!R.zf) { pc = 0x8c672b; continue; } // 8c6720: jne 0x8c672b
        pc = 0x8c6722; continue;
      case 0x8c6722:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8c6722: cmp al, 0xf
        if (!R.zf) { pc = 0x8c6733; continue; } // 8c6724: jne 0x8c6733
        pc = 0x8c6726; continue;
      case 0x8c6726:
        R.sub(R.m.u8(((R.esi + 0x2e) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 8c6726: cmp byte ptr [esi + 0x2e], bl
        if (!R.cf) { pc = 0x8c6733; continue; } // 8c6729: jae 0x8c6733
        pc = 0x8c672b; continue;
      case 0x8c672b:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8c672b: cmp al, 0xf
        if (R.zf) { pc = 0x8c6733; continue; } // 8c672d: je 0x8c6733
        pc = 0x8c672f; continue;
      case 0x8c672f:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 8c672f: cmp al, 4
        if (!R.zf) { pc = 0x8c6761; continue; } // 8c6731: jne 0x8c6761
        pc = 0x8c6733; continue;
      case 0x8c6733:
        R.sub(((R.eax >>> 0) & 0xff), 0x13, 8); // 8c6733: cmp al, 0x13
        if (R.zf) { pc = 0x8c6761; continue; } // 8c6735: je 0x8c6761
        pc = 0x8c6737; continue;
      case 0x8c6737:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8c6737: cmp al, 0xf
        if (!R.zf) { pc = 0x8c6754; continue; } // 8c6739: jne 0x8c6754
        pc = 0x8c673b; continue;
      case 0x8c673b:
        R.sub(R.m.u8(((R.esi + 0x2e) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 8c673b: cmp byte ptr [esi + 0x2e], bl
        if (!R.cf) { pc = 0x8c6754; continue; } // 8c673e: jae 0x8c6754
        pc = 0x8c6740; continue;
      case 0x8c6740:
        R.push(0x0); // 8c6740: push 0
        R.push(0xa); // 8c6742: push 0xa
        R.push((R.esi >>> 0)); // 8c6744: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8c6745: mov ecx, edi
        R.m.w8(((R.esi + 0x2e) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8c6747: mov byte ptr [esi + 0x2e], bl
        R.call(0x8c6220, { n: 3, thisEcx: true, calleeClean: true }); // 8c674a: call 0x8c6220
        pc = 0x8c6ab6; continue; // 8c674f: jmp 0x8c6ab6
      case 0x8c6754:
        R.push((R.esi >>> 0)); // 8c6754: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8c6755: mov ecx, edi
        R.call(0x8d0f60, { n: 1, thisEcx: true, calleeClean: true }); // 8c6757: call 0x8d0f60
        pc = 0x8c6ab6; continue; // 8c675c: jmp 0x8c6ab6
      case 0x8c6761:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 8c6761: cmp al, 1
        if (!R.zf) { pc = 0x8c6866; continue; } // 8c6763: jne 0x8c6866
        pc = 0x8c6769; continue;
      case 0x8c6769:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8c6769: mov eax, dword ptr [esp + 0x10]
        R.push(0x0); // 8c676d: push 0
        R.push(0x0); // 8c676f: push 0
        R.push(0x1); // 8c6771: push 1
        R.push(0x0); // 8c6773: push 0
        R.push((R.eax >>> 0)); // 8c6775: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 8c6776: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c677b: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c677e: test eax, eax
        if (R.zf) { pc = 0x8c6841; continue; } // 8c6780: je 0x8c6841
        pc = 0x8c6786; continue;
      case 0x8c6786:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c6786: mov eax, dword ptr [esi + 0xc]
        R.m.w8(((R.esi + 0x2c) | 0) >>> 0, 0x4); // 8c6789: mov byte ptr [esi + 0x2c], 4
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c678d: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c6790: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c6793: mov ecx, dword ptr [0xae1050]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c6799: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c679c: mov eax, dword ptr [0xae23bc]
        R.ebx = (((R.eax + R.edx * 2) | 0)) | 0; // 8c67a1: lea ebx, [eax + edx*2]
        R.push((R.ebx >>> 0)); // 8c67a4: push ebx
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c67a5: call 0x4cf5a0
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c67aa: mov ecx, dword ptr [0xae23b4]
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c67b0: mov dword ptr [0xae1080], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c67b5: test eax, eax
        if (R.zf) { pc = 0x8c67cb; continue; } // 8c67b7: je 0x8c67cb
        pc = 0x8c67b9; continue;
      case 0x8c67b9:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c67b9: mov eax, dword ptr [eax + 4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c67bc: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c67bf: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c67c2: add edx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8c67c4: add eax, ecx
        R.ebp = (((R.eax + R.edx * 4) | 0)) | 0; // 8c67c6: lea ebp, [eax + edx*4]
        pc = 0x8c67cd; continue; // 8c67c9: jmp 0x8c67cd
      case 0x8c67cb:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 8c67cb: xor ebp, ebp
        pc = 0x8c67cd; continue;
      case 0x8c67cd:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8c67cd: mov eax, dword ptr [esi + 8]
        R.push((R.ebx >>> 0)); // 8c67d0: push ebx
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c67d1: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c67d3: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c67d6: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c67d9: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8c67db: lea eax, [ecx + edx*4]
        R.ecx = (R.m.u32(((R.edi + 0x856) | 0) >>> 0)) | 0; // 8c67de: mov ecx, dword ptr [edi + 0x856]
        R.push((R.eax >>> 0)); // 8c67e4: push eax
        R.call(0x84aeb0, { n: 2, thisEcx: true, calleeClean: true }); // 8c67e5: call 0x84aeb0
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c67ea: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c67ed: test eax, eax
        if (R.zf) { pc = 0x8c6830; continue; } // 8c67ef: je 0x8c6830
        pc = 0x8c67f1; continue;
      case 0x8c67f1:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8c67f1: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8c67f4: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c67f7: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c67fa: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c67ff: test eax, eax
        if (R.zf) { pc = 0x8c6830; continue; } // 8c6801: je 0x8c6830
        pc = 0x8c6803; continue;
      case 0x8c6803:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c6803: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c6805: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c680b: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8c680e: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c6811: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8c6814: lea edx, [ecx + eax*2]
        R.ecx = (R.m.u32(((R.edi + 0x856) | 0) >>> 0)) | 0; // 8c6817: mov ecx, dword ptr [edi + 0x856]
        R.push((R.edx >>> 0)); // 8c681d: push edx
        R.push((R.ebp >>> 0)); // 8c681e: push ebp
        R.call(0x84aeb0, { n: 2, thisEcx: true, calleeClean: true }); // 8c681f: call 0x84aeb0
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c6824: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c6827: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c682c: test eax, eax
        if (!R.zf) { pc = 0x8c6803; continue; } // 8c682e: jne 0x8c6803
        pc = 0x8c6830; continue;
      case 0x8c6830:
        R.push(0x0); // 8c6830: push 0
        R.push(0xa); // 8c6832: push 0xa
        R.push((R.esi >>> 0)); // 8c6834: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8c6835: mov ecx, edi
        R.call(0x8c6220, { n: 3, thisEcx: true, calleeClean: true }); // 8c6837: call 0x8c6220
        pc = 0x8c6ab6; continue; // 8c683c: jmp 0x8c6ab6
      case 0x8c6841:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8c6841: mov eax, dword ptr [ebp]
        R.sub(R.m.u8(((R.eax + 0x1f) | 0) >>> 0), 0x1, 8); // 8c6844: cmp byte ptr [eax + 0x1f], 1
        if (!R.zf) { pc = 0x8c6857; continue; } // 8c6848: jne 0x8c6857
        pc = 0x8c684a; continue;
      case 0x8c684a:
        R.push((R.ebp >>> 0)); // 8c684a: push ebp
        R.ecx = ((R.edi >>> 0)) | 0; // 8c684b: mov ecx, edi
        R.call(0x8c0f40, { n: 1, thisEcx: true, calleeClean: true }); // 8c684d: call 0x8c0f40
        pc = 0x8c6ab6; continue; // 8c6852: jmp 0x8c6ab6
      case 0x8c6857:
        R.push(0x0); // 8c6857: push 0
        R.push((R.ebp >>> 0)); // 8c6859: push ebp
        R.ecx = ((R.edi >>> 0)) | 0; // 8c685a: mov ecx, edi
        R.call(0x8c0810, { n: 2, thisEcx: true, calleeClean: true }); // 8c685c: call 0x8c0810
        pc = 0x8c6ab6; continue; // 8c6861: jmp 0x8c6ab6
      case 0x8c6866:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 8c6866: cmp al, 5
        if (R.zf) { pc = 0x8c6a6c; continue; } // 8c6868: je 0x8c6a6c
        pc = 0x8c686e; continue;
      case 0x8c686e:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 8c686e: cmp al, 6
        if (R.zf) { pc = 0x8c6a6c; continue; } // 8c6870: je 0x8c6a6c
        pc = 0x8c6876; continue;
      case 0x8c6876:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c6876: mov ecx, dword ptr [esi + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8c6879: test ecx, ecx
        if (R.zf) { pc = 0x8c6948; continue; } // 8c687b: je 0x8c6948
        pc = 0x8c6881; continue;
      case 0x8c6881:
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 8c6881: cmp al, 7
        if (!R.zf) { pc = 0x8c6948; continue; } // 8c6883: jne 0x8c6948
        pc = 0x8c6889; continue;
      case 0x8c6889:
        R.ebp = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 8c6889: mov ebp, dword ptr [esp + 0x44]
        R.push(0x0); // 8c688d: push 0
        R.push(0x0); // 8c688f: push 0
        R.push(0x1); // 8c6891: push 1
        R.push(0x0); // 8c6893: push 0
        R.push((R.ebp >>> 0)); // 8c6895: push ebp
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 8c6896: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c689b: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c689e: test eax, eax
        if (R.zf) { pc = 0x8c68b7; continue; } // 8c68a0: je 0x8c68b7
        pc = 0x8c68a2; continue;
      case 0x8c68a2:
        R.push(0x0); // 8c68a2: push 0
        R.push(0xa); // 8c68a4: push 0xa
        R.push((R.esi >>> 0)); // 8c68a6: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8c68a7: mov ecx, edi
        R.m.w8(((R.esi + 0x2c) | 0) >>> 0, 0x8); // 8c68a9: mov byte ptr [esi + 0x2c], 8
        R.call(0x8c6220, { n: 3, thisEcx: true, calleeClean: true }); // 8c68ad: call 0x8c6220
        pc = 0x8c6ab6; continue; // 8c68b2: jmp 0x8c6ab6
      case 0x8c68b7:
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8c68b7: lea ecx, [esp + 0x14]
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 8c68bb: call 0x68d020
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c68c0: mov ecx, dword ptr [esi + 4]
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, 0x1); // 8c68c3: mov byte ptr [esp + 0x3c], 1
        R.push((R.ecx >>> 0)); // 8c68c8: push ecx
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8c68c9: lea ecx, [esp + 0x18]
        R.call(0x68d2f0, { n: 1, thisEcx: true, calleeClean: true }); // 8c68cd: call 0x68d2f0
        R.edx = (R.m.u32(((R.esp + 0x16) | 0) >>> 0)) | 0; // 8c68d2: mov edx, dword ptr [esp + 0x16]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8c68d6: lea ecx, [esp + 0x14]
        R.m.w32(((R.esp + 0x1e) | 0) >>> 0, (R.edx >>> 0)); // 8c68da: mov dword ptr [esp + 0x1e], edx
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c68de: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c68e3: test eax, eax
        if (R.zf) { pc = 0x8c6935; continue; } // 8c68e5: je 0x8c6935
        pc = 0x8c68e7; continue;
      case 0x8c68e7:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c68e7: mov eax, dword ptr [eax]
        R.push((R.esi >>> 0)); // 8c68e9: push esi
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c68ea: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c68ed: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c68f0: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c68f3: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8c68f8: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8c68fb: push ecx
        R.push((R.ebp >>> 0)); // 8c68fc: push ebp
        R.ecx = ((R.edi >>> 0)) | 0; // 8c68fd: mov ecx, edi
        R.call(0x8c1e40, { n: 3, thisEcx: true, calleeClean: true }); // 8c68ff: call 0x8c1e40
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c6904: mov al, byte ptr [esi + 0x2c]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 8c6907: cmp al, 2
        if (R.zf) { pc = 0x8c691f; continue; } // 8c6909: je 0x8c691f
        pc = 0x8c690b; continue;
      case 0x8c690b:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 8c690b: cmp al, bl
        if (R.zf) { pc = 0x8c691f; continue; } // 8c690d: je 0x8c691f
        pc = 0x8c690f; continue;
      case 0x8c690f:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 8c690f: cmp al, 0x14
        if (R.zf) { pc = 0x8c691f; continue; } // 8c6911: je 0x8c691f
        pc = 0x8c6913; continue;
      case 0x8c6913:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8c6913: cmp al, 0xf
        if (R.zf) { pc = 0x8c6923; continue; } // 8c6915: je 0x8c6923
        pc = 0x8c6917; continue;
      case 0x8c6917:
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 8c6917: cmp al, 0x10
        if (R.zf) { pc = 0x8c691f; continue; } // 8c6919: je 0x8c691f
        pc = 0x8c691b; continue;
      case 0x8c691b:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 8c691b: cmp al, 4
        if (!R.zf) { pc = 0x8c6928; continue; } // 8c691d: jne 0x8c6928
        pc = 0x8c691f; continue;
      case 0x8c691f:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8c691f: cmp al, 0xf
        if (!R.zf) { pc = 0x8c6935; continue; } // 8c6921: jne 0x8c6935
        pc = 0x8c6923; continue;
      case 0x8c6923:
        R.sub(R.m.u8(((R.esi + 0x2e) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 8c6923: cmp byte ptr [esi + 0x2e], bl
        if (!R.cf) { pc = 0x8c6935; continue; } // 8c6926: jae 0x8c6935
        pc = 0x8c6928; continue;
      case 0x8c6928:
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8c6928: lea ecx, [esp + 0x14]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c692c: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c6931: test eax, eax
        if (!R.zf) { pc = 0x8c68e7; continue; } // 8c6933: jne 0x8c68e7
        pc = 0x8c6935; continue;
      case 0x8c6935:
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8c6935: lea ecx, [esp + 0x14]
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, 0x0); // 8c6939: mov byte ptr [esp + 0x3c], 0
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 8c693e: call 0x68d040
        pc = 0x8c6ab6; continue; // 8c6943: jmp 0x8c6ab6
      case 0x8c6948:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 8c6948: cmp al, 0xa
        if (!R.zf) { pc = 0x8c695b; continue; } // 8c694a: jne 0x8c695b
        pc = 0x8c694c; continue;
      case 0x8c694c:
        R.push(0x0); // 8c694c: push 0
        R.push((R.esi >>> 0)); // 8c694e: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8c694f: mov ecx, edi
        R.call(0x8c7690, { n: 2, thisEcx: true, calleeClean: true }); // 8c6951: call 0x8c7690
        pc = 0x8c6ab6; continue; // 8c6956: jmp 0x8c6ab6
      case 0x8c695b:
        R.sub(((R.eax >>> 0) & 0xff), 0xe, 8); // 8c695b: cmp al, 0xe
        if (!R.zf) { pc = 0x8c696e; continue; } // 8c695d: jne 0x8c696e
        pc = 0x8c695f; continue;
      case 0x8c695f:
        R.push(0x0); // 8c695f: push 0
        R.push((R.esi >>> 0)); // 8c6961: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8c6962: mov ecx, edi
        R.call(0x8c34e0, { n: 2, thisEcx: true, calleeClean: true }); // 8c6964: call 0x8c34e0
        pc = 0x8c6ab6; continue; // 8c6969: jmp 0x8c6ab6
      case 0x8c696e:
        R.sub(((R.eax >>> 0) & 0xff), 0x11, 8); // 8c696e: cmp al, 0x11
        if (R.zf) { pc = 0x8c697a; continue; } // 8c6970: je 0x8c697a
        pc = 0x8c6972; continue;
      case 0x8c6972:
        R.sub(((R.eax >>> 0) & 0xff), 0x12, 8); // 8c6972: cmp al, 0x12
        if (!R.zf) { pc = 0x8c6ab6; continue; } // 8c6974: jne 0x8c6ab6
        pc = 0x8c697a; continue;
      case 0x8c697a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c697a: mov al, byte ptr [esi + 0x10]
        R.m.w8(((R.esi + 0x2c) | 0) >>> 0, 0x0); // 8c697d: mov byte ptr [esi + 0x2c], 0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8c6981: test al, al
        if (!R.zf) { pc = 0x8c6a62; continue; } // 8c6983: jne 0x8c6a62
        pc = 0x8c6989; continue;
      case 0x8c6989:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c6989: mov eax, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c698c: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c6992: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8c6995: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c6998: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8c699b: lea edx, [ecx + eax*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c699e: mov ecx, dword ptr [0xae1050]
        R.push((R.edx >>> 0)); // 8c69a4: push edx
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c69a5: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c69aa: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c69ac: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8c69cb; continue; } // 8c69b1: je 0x8c69cb
        pc = 0x8c69b3; continue;
      case 0x8c69b3:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c69b3: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c69b6: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c69bc: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8c69bf: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c69c2: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c69c4: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8c69c6: lea eax, [edx + ecx*4]
        pc = 0x8c69cd; continue; // 8c69c9: jmp 0x8c69cd
      case 0x8c69cb:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8c69cb: xor eax, eax
        pc = 0x8c69cd; continue;
      case 0x8c69cd:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8c69cd: mov ecx, dword ptr [0xb7431c]
        R.push((R.eax >>> 0)); // 8c69d3: push eax
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 8c69d4: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c69d9: test eax, eax
        if (!R.zf) { pc = 0x8c6a4c; continue; } // 8c69db: jne 0x8c6a4c
        pc = 0x8c69dd; continue;
      case 0x8c69dd:
        R.push((R.eax >>> 0)); // 8c69dd: push eax
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c69de: mov eax, dword ptr [esp + 0x14]
        R.push(0xffffffff); // 8c69e2: push -1
        R.push(0xffffffff); // 8c69e4: push -1
        R.push((R.eax >>> 0)); // 8c69e6: push eax
        R.push(0x1); // 8c69e7: push 1
        R.push(0x0); // 8c69e9: push 0
        R.push(0x0); // 8c69eb: push 0
        R.push(0x0); // 8c69ed: push 0
        R.push(0x0); // 8c69ef: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 8c69f1: mov ecx, esi
        R.call(0x8e7b50, { n: 5, thisEcx: true, calleeClean: true }); // 8c69f3: call 0x8e7b50
        R.esi = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c69f8: mov esi, dword ptr [esi + 0xc]
        R.edx = R.eax < 0 ? -1 : 0; // 8c69fb: cdq 
        R.ecx = (((R.esi + R.esi * 4) | 0)) | 0; // 8c69fc: lea ecx, [esi + esi*4]
        R.push((R.edx >>> 0)); // 8c69ff: push edx
        R.push((R.eax >>> 0)); // 8c6a00: push eax
        R.eax = (((R.esi + R.ecx * 2) | 0)) | 0; // 8c6a01: lea eax, [esi + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c6a04: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c6a07: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8c6a0c: lea ecx, [eax + edx*2]
        R.edx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 8c6a0f: mov edx, dword ptr [esp + 0x5c]
        R.push((R.ecx >>> 0)); // 8c6a13: push ecx
        R.ecx = (R.m.u32(((R.edi + 0x856) | 0) >>> 0)) | 0; // 8c6a14: mov ecx, dword ptr [edi + 0x856]
        R.push((R.edx >>> 0)); // 8c6a1a: push edx
        R.call(0x84af00, { n: 8, thisEcx: false, calleeClean: true }); // 8c6a1b: call 0x84af00
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8c6a20: test al, al
        if (R.zf) { pc = 0x8c6a40; continue; } // 8c6a22: je 0x8c6a40
        pc = 0x8c6a24; continue;
      case 0x8c6a24:
        if (R.cLE) { pc = 0x8c6ab6; continue; } // 8c6a24: jle 0x8c6ab6
        pc = 0x8c6a2a; continue;
      case 0x8c6a2a:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 8c6a2a: cmp al, 2
        if (!R.cLE) { pc = 0x8c6ab6; continue; } // 8c6a2c: jg 0x8c6ab6
        pc = 0x8c6a32; continue;
      case 0x8c6a32:
        R.push(0x0); // 8c6a32: push 0
        R.push(0x0); // 8c6a34: push 0
        R.push((R.ebp >>> 0)); // 8c6a36: push ebp
        R.ecx = ((R.edi >>> 0)) | 0; // 8c6a37: mov ecx, edi
        R.call(0x8bf680, { n: 3, thisEcx: true, calleeClean: true }); // 8c6a39: call 0x8bf680
        pc = 0x8c6ab6; continue; // 8c6a3e: jmp 0x8c6ab6
      case 0x8c6a40:
        R.push(0x0); // 8c6a40: push 0
        pc = 0x8c6a42; continue;
      case 0x8c6a42:
        R.push((R.ebp >>> 0)); // 8c6a42: push ebp
        R.ecx = ((R.edi >>> 0)) | 0; // 8c6a43: mov ecx, edi
        R.call(0x8c0080, { n: 2, thisEcx: true, calleeClean: true }); // 8c6a45: call 0x8c0080
        pc = 0x8c6ab6; continue; // 8c6a4a: jmp 0x8c6ab6
      case 0x8c6a4c:
        R.push((R.esi >>> 0)); // 8c6a4c: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8c6a4d: mov ecx, edi
        R.call(0x8d3090, { n: 1, thisEcx: true, calleeClean: true }); // 8c6a4f: call 0x8d3090
        R.push(0x0); // 8c6a54: push 0
        R.push(0x1c); // 8c6a56: push 0x1c
        R.push((R.esi >>> 0)); // 8c6a58: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8c6a59: mov ecx, edi
        R.call(0x8c6220, { n: 3, thisEcx: true, calleeClean: true }); // 8c6a5b: call 0x8c6220
        pc = 0x8c6ab6; continue; // 8c6a60: jmp 0x8c6ab6
      case 0x8c6a62:
        R.push((R.esi >>> 0)); // 8c6a62: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8c6a63: mov ecx, edi
        R.call(0x8c2f50, { n: 1, thisEcx: true, calleeClean: true }); // 8c6a65: call 0x8c2f50
        pc = 0x8c6ab6; continue; // 8c6a6a: jmp 0x8c6ab6
      case 0x8c6a6c:
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8c6a6c: mov ebx, dword ptr [esp + 0x10]
        R.push(0x0); // 8c6a70: push 0
        R.push(0x0); // 8c6a72: push 0
        R.push(0x1); // 8c6a74: push 1
        R.push(0x0); // 8c6a76: push 0
        R.push((R.ebx >>> 0)); // 8c6a78: push ebx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 8c6a79: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c6a7e: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c6a81: test eax, eax
        if (R.zf) { pc = 0x8c6a97; continue; } // 8c6a83: je 0x8c6a97
        pc = 0x8c6a85; continue;
      case 0x8c6a85:
        R.push(0x0); // 8c6a85: push 0
        R.push(0xa); // 8c6a87: push 0xa
        R.push((R.esi >>> 0)); // 8c6a89: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8c6a8a: mov ecx, edi
        R.m.w8(((R.esi + 0x2c) | 0) >>> 0, 0x9); // 8c6a8c: mov byte ptr [esi + 0x2c], 9
        R.call(0x8c6220, { n: 3, thisEcx: true, calleeClean: true }); // 8c6a90: call 0x8c6220
        pc = 0x8c6ab6; continue; // 8c6a95: jmp 0x8c6ab6
      case 0x8c6a97:
        R.push((R.esi >>> 0)); // 8c6a97: push esi
        R.esi = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c6a98: mov esi, dword ptr [esi + 0xc]
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c6a9b: mov edx, dword ptr [0xae23bc]
        R.eax = (((R.esi + R.esi * 4) | 0)) | 0; // 8c6aa1: lea eax, [esi + esi*4]
        R.eax = (((R.esi + R.eax * 2) | 0)) | 0; // 8c6aa4: lea eax, [esi + eax*2]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c6aa7: lea ecx, [eax + eax*4]
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 8c6aaa: lea eax, [edx + ecx*2]
        R.ecx = ((R.edi >>> 0)) | 0; // 8c6aad: mov ecx, edi
        R.push((R.eax >>> 0)); // 8c6aaf: push eax
        R.push((R.ebx >>> 0)); // 8c6ab0: push ebx
        R.call(0x8c1e40, { n: 3, thisEcx: true, calleeClean: true }); // 8c6ab1: call 0x8c1e40
        pc = 0x8c6ab6; continue;
      case 0x8c6ab6:
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8c6ab6: lea ecx, [esp + 0x24]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, 0xffffffff); // 8c6aba: mov dword ptr [esp + 0x3c], 0xffffffff
        R.call(0x68d040, { n: 12, thisEcx: true, calleeClean: false }); // 8c6ac2: call 0x68d040
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 8c6ac7: mov ecx, dword ptr [esp + 0x34]
        R.edi = (R.pop()) | 0; // 8c6acb: pop edi
        R.esi = (R.pop()) | 0; // 8c6acc: pop esi
        R.ebp = (R.pop()) | 0; // 8c6acd: pop ebp
        R.ebx = (R.pop()) | 0; // 8c6ace: pop ebx
        /* fs */ // 8c6acf: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x30, 32)) | 0; // 8c6ad6: add esp, 0x30
        return R.ret(1); // 8c6ad9: ret 4
      default: throw new Error(`f_8c63a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
