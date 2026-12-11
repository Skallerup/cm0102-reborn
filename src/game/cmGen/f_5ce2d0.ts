// 0x5ce2d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 418f60=2tc, 419840=3tc, 41add0=2tc, 48f340=1tc, 4a4850=1tc, 4ca470=2c, 4cc9e0=2tc, 4cda70=7tc, 4cf5a0=1tc, 4cf5f0=2tc, 4cf6d0=1tc, 4d0c60=5c, 4d9840=1c, 4d9f80=1c, 538bc0=0, 539490=1, 53d980=3, 540a50=3, 544410=2, 544520=2, 544710=3, 545e90=0, 547770=2, 547790=2, 5477d0=2, 547810=2, 547840=2, 547af0=0, 547c90=2, 547ce0=2, 547d30=2, 547d60=2, 547d90=4, 547e70=3, 547f50=2, 547f90=2, 5480f0=3, 548da0=2, 54c5b0=2tc, 54cdb0=2tc, 55d270=4tc, 569e30=2tc, 56a030=1tc, 56a090=1tc, 56a3b0=5c, 588cd0=4, 589300=2, 5986b0=0t, 5a0590=1tc, 5a8f60=0, 5cc7d0=0, 5d5a20=4f, 5d5a30=0t, 5d5a40=0t, 5d5a50=0t, 5d5a60=1tc, 5d5ab0=0t, 5d5ac0=1tc, 5d61d0=4, 5e8290=9, 600a50=5, 62bd10=3tc, 62c2f0=1tc, 62c3d0=1tc, 62c400=1tc, 62c510=2tc, 62ed70=1tc, 68d020=0t, 68d040=0t, 6e6340=0, 6e86d0=0t, 72c1f0=5tc, 735840=1tc, 744240=4tc, 75a640=2tc, 76d940=1c, 7751e0=1tc, 7757d0=5tc, 7875e0=1c, 7a7eb0=1c, 7bca90=9, 7c1950=1c, 7c1a60=1cf, 7c1e30=4tcf, 7c3a40=2c, 7c6a30=4tc, 7c6ca0=4tc, 842c00=2tc, 849ce0=4tc, 866620=1tc, 866f60=0t, 8674e0=1tc, 867560=1tc, 8676d0=1tc, 8676f0=0t, 867700=2tc, 8b39f0=1tc, 8b4db0=1tc, 8c1870=1tc, 8c5cf0=3tc, 8c5e40=2tc, 8cca10=2tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=5, 945333=4, 945ff0=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5ce2d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5ce2d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5ce2d0:
        R.push((R.ebp >>> 0)); // 5ce2d0: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 5ce2d1: mov ebp, esp
        R.esp = (R.logic((R.esp >>> 0) & 0xfffffff8, 32)) | 0; // 5ce2d3: and esp, 0xfffffff8
        R.push(0xffffffff); // 5ce2d6: push -1
        R.push(0x95a487); // 5ce2d8: push 0x95a487
        R.eax = (0) | 0; // 5ce2dd: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5ce2e3: push eax
        /* fs */ // 5ce2e4: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x888, 32)) | 0; // 5ce2eb: sub esp, 0x888
        R.push((R.ebx >>> 0)); // 5ce2f1: push ebx
        R.push((R.ebp >>> 0)); // 5ce2f2: push ebp
        R.push((R.esi >>> 0)); // 5ce2f3: push esi
        R.push((R.edi >>> 0)); // 5ce2f4: push edi
        R.ecx = (((R.esp + 0xc0) | 0)) | 0; // 5ce2f5: lea ecx, [esp + 0xc0]
        R.m.w8(((R.esp + 0x67) | 0) >>> 0, 0x0); // 5ce2fc: mov byte ptr [esp + 0x67], 0
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5ce301: call 0x68d020
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 5ce306: mov eax, dword ptr [0xae2364]
        R.ebp = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 5ce30b: mov ebp, dword ptr [0xae23bc]
        R.m.w32(((R.esp + 0x70) | 0) >>> 0, 0); R.m.w32(((R.esp + 0x8a0) | 0) >>> 0, 0x0); // 5ce311: mov dword ptr [esp + 0x8a0], 0
        R.m.w32(((R.esp + 0x6c) | 0) >>> 0, (R.ebp >>> 0)); // 5ce31c: mov dword ptr [esp + 0x6c], ebp
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 5ce320: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 5ce323: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 5ce326: lea edx, [eax + eax*4]
        R.eax = (((R.ebp + R.edx * 2 + -0x6e) | 0)) | 0; // 5ce329: lea eax, [ebp + edx*2 - 0x6e]
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 5ce32d: cmp ebp, eax
        R.m.w32(((R.esp + 0x8c) | 0) >>> 0, (R.eax >>> 0)); // 5ce32f: mov dword ptr [esp + 0x8c], eax
        if (!R.cf) { pc = 0x5d58e0; continue; } // 5ce336: jae 0x5d58e0
        pc = 0x5ce33c; continue;
      case 0x5ce33c:
        R.eax = (R.m.u32(((R.ebp + 0x1a) | 0) >>> 0)) | 0; // 5ce33c: mov eax, dword ptr [ebp + 0x1a]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ce33f: test eax, eax
        if (R.zf) { pc = 0x5d5864; continue; } // 5ce341: je 0x5d5864
        pc = 0x5ce347; continue;
      case 0x5ce347:
        R.edi = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5ce347: mov edi, dword ptr [ebp]
        R.ecx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5ce34a: mov ecx, dword ptr [0xae2d0c]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edi >>> 0)); // 5ce350: mov dword ptr [esp + 0x30], edi
        R.eax = (((R.edi + R.edi * 4) | 0)) | 0; // 5ce354: lea eax, [edi + edi*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 5ce357: shl eax, 4
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 5ce35a: sub eax, edi
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 5ce35c: mov dword ptr [esp + 0x28], eax
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ce360: mov dl, byte ptr [eax + ecx + 0xb]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x30, 8)) & 0xff) << 0)) | 0; // 5ce364: and dl, 0x30
        R.sub(((R.edx >>> 0) & 0xff), 0x20, 8); // 5ce367: cmp dl, 0x20
        if (R.zf) { pc = 0x5d5864; continue; } // 5ce36a: je 0x5d5864
        pc = 0x5ce370; continue;
      case 0x5ce370:
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5ce370: mov eax, dword ptr [ebp + 0x61]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5ce373: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 5ce379: push ebp
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 5ce37a: mov dword ptr [esp + 0x44], eax
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 5ce37e: call 0x4cf5a0
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5ce383: xor ebx, ebx
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 5ce385: mov dword ptr [0xae1080], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5ce38a: cmp eax, ebx
        if (R.zf) { pc = 0x5ce3d7; continue; } // 5ce38c: je 0x5ce3d7
        pc = 0x5ce38e; continue;
      case 0x5ce38e:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5ce38e: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5ce391: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5ce397: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5ce399: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5ce39c: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5ce39f: add ecx, eax
        R.esi = (((R.edx + R.ecx * 4) | 0)) | 0; // 5ce3a1: lea esi, [edx + ecx*4]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 5ce3a4: cmp esi, ebx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 5ce3a6: mov dword ptr [esp + 0x1c], esi
        if (!R.zf) { pc = 0x5ce3be; continue; } // 5ce3aa: jne 0x5ce3be
        pc = 0x5ce3ac; continue;
      case 0x5ce3ac:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ce3ac: mov al, byte ptr [ebp + 0x3d]
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 5ce3af: cmp al, 5
        if (R.zf) { pc = 0x5ce3b7; continue; } // 5ce3b1: je 0x5ce3b7
        pc = 0x5ce3b3; continue;
      case 0x5ce3b3:
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 5ce3b3: cmp al, 0xc
        if (!R.zf) { pc = 0x5ce3be; continue; } // 5ce3b5: jne 0x5ce3be
        pc = 0x5ce3b7; continue;
      case 0x5ce3b7:
        R.esi = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 5ce3b7: mov esi, dword ptr [ebp + 0x39]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 5ce3ba: mov dword ptr [esp + 0x1c], esi
        pc = 0x5ce3be; continue;
      case 0x5ce3be:
        R.eax = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 5ce3be: mov eax, dword ptr [ebp + 0x39]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5ce3c1: cmp eax, ebx
        if (R.zf) { pc = 0x5ce3df; continue; } // 5ce3c3: je 0x5ce3df
        pc = 0x5ce3c5; continue;
      case 0x5ce3c5:
        R.ecx = (((R.esp + 0x7c) | 0)) | 0; // 5ce3c5: lea ecx, [esp + 0x7c]
        R.push(0x1); // 5ce3c9: push 1
        R.push((R.ecx >>> 0)); // 5ce3cb: push ecx
        R.push((R.eax >>> 0)); // 5ce3cc: push eax
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 5ce3cd: call 0x540a50
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5ce3d2: add esp, 0xc
        pc = 0x5ce3e3; continue; // 5ce3d5: jmp 0x5ce3e3
      case 0x5ce3d7:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5ce3d7: xor esi, esi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 5ce3d9: mov dword ptr [esp + 0x1c], esi
        pc = 0x5ce3ac; continue; // 5ce3dd: jmp 0x5ce3ac
      case 0x5ce3df:
        R.m.w32(((R.esp + 0x7c) | 0) >>> 0, (R.ebx >>> 0)); // 5ce3df: mov dword ptr [esp + 0x7c], ebx
        pc = 0x5ce3e3; continue;
      case 0x5ce3e3:
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 5ce3e3: cmp esi, ebx
        if (R.zf) { pc = 0x5ce3f4; continue; } // 5ce3e5: je 0x5ce3f4
        pc = 0x5ce3e7; continue;
      case 0x5ce3e7:
        R.sub(R.m.u32(((R.esi + 0x53) | 0) >>> 0), (R.ebx >>> 0), 32); // 5ce3e7: cmp dword ptr [esi + 0x53], ebx
        if (!R.zf) { pc = 0x5ce49e; continue; } // 5ce3ea: jne 0x5ce49e
        pc = 0x5ce3f0; continue;
      case 0x5ce3f0:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 5ce3f0: mov dword ptr [esp + 0x1c], ebx
        pc = 0x5ce3f4; continue;
      case 0x5ce3f4:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5ce3f4: xor esi, esi
        pc = 0x5ce3f6; continue;
      case 0x5ce3f6:
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5ce3f6: mov eax, dword ptr [esp + 0x40]
        R.m.w32(((R.esp + 0x68) | 0) >>> 0, (R.esi >>> 0)); // 5ce3fa: mov dword ptr [esp + 0x68], esi
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5ce3fe: cmp eax, ebx
        if (R.zf) { pc = 0x5d3367; continue; } // 5ce400: je 0x5d3367
        pc = 0x5ce406; continue;
      case 0x5ce406:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 5ce406: mov ecx, dword ptr [0xb63d28]
        R.push((R.edi >>> 0)); // 5ce40c: push edi
        R.call(0x62c2f0, { n: 1, thisEcx: true, calleeClean: true }); // 5ce40d: call 0x62c2f0
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5ce412: mov eax, dword ptr [ebp]
        R.ecx = (0x16d) | 0; // 5ce415: mov ecx, 0x16d
        R.edx = R.eax < 0 ? -1 : 0; // 5ce41a: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5ce41b: idiv ecx
        R.edi = (0x16d) | 0; // 5ce41d: mov edi, 0x16d
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.edx >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 5ce422: mov cx, dx
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5ce425: movsx eax, cx
        R.eax = (R.add((R.eax >>> 0), 0x78, 32)) | 0; // 5ce428: add eax, 0x78
        R.edx = R.eax < 0 ? -1 : 0; // 5ce42b: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.edi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5ce42c: idiv edi
        R.ebx = ((R.ebx & 0xffff0000) | (((((R.edx >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 5ce42e: mov bx, dx
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5ce431: movsx eax, bx
        R.eax = (R.add((R.eax >>> 0), 0x78, 32)) | 0; // 5ce434: add eax, 0x78
        R.edx = R.eax < 0 ? -1 : 0; // 5ce437: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.edi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5ce438: idiv edi
        R.eax = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 5ce43a: mov eax, dword ptr [0xae2c90]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 5ce43f: cmp ax, cx
        if (R.zf) { pc = 0x5ce4b2; continue; } // 5ce442: je 0x5ce4b2
        pc = 0x5ce444; continue;
      case 0x5ce444:
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 5ce444: cmp ax, bx
        if (R.zf) { pc = 0x5ce4b2; continue; } // 5ce447: je 0x5ce4b2
        pc = 0x5ce449; continue;
      case 0x5ce449:
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 5ce449: cmp ax, dx
        if (R.zf) { pc = 0x5ce4b2; continue; } // 5ce44c: je 0x5ce4b2
        pc = 0x5ce44e; continue;
      case 0x5ce44e:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5ce44e: test esi, esi
        if (R.zf) { pc = 0x5ce473; continue; } // 5ce450: je 0x5ce473
        pc = 0x5ce452; continue;
      case 0x5ce452:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5ce452: mov eax, dword ptr [esp + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ce456: test eax, eax
        if (R.zf) { pc = 0x5ce473; continue; } // 5ce458: je 0x5ce473
        pc = 0x5ce45a; continue;
      case 0x5ce45a:
        R.eax = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 5ce45a: mov eax, dword ptr [eax + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ce45d: test eax, eax
        if (R.zf) { pc = 0x5ce473; continue; } // 5ce45f: je 0x5ce473
        pc = 0x5ce461; continue;
      case 0x5ce461:
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 5ce461: mov ecx, dword ptr [0xadadfc]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5ce467: test ecx, ecx
        if (R.zf) { pc = 0x5ce473; continue; } // 5ce469: je 0x5ce473
        pc = 0x5ce46b; continue;
      case 0x5ce46b:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5ce46b: mov edx, dword ptr [eax]
        R.sub(R.m.u32(((R.ecx + R.edx * 4) | 0) >>> 0), 0x0, 32); // 5ce46d: cmp dword ptr [ecx + edx*4], 0
        if (!R.zf) { pc = 0x5ce4b2; continue; } // 5ce471: jne 0x5ce4b2
        pc = 0x5ce473; continue;
      case 0x5ce473:
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5ce473: mov eax, dword ptr [esp + 0x40]
        R.edi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5ce477: mov edi, dword ptr [esp + 0x30]
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), 0x128e, 16); // 5ce47b: cmp word ptr [eax + 0xb], 0x128e
        if (!R.cL) { pc = 0x5ce4b6; continue; } // 5ce481: jge 0x5ce4b6
        pc = 0x5ce483; continue;
      case 0x5ce483:
        R.eax = ((R.edi >>> 0)) | 0; // 5ce483: mov eax, edi
        R.ecx = (0x7) | 0; // 5ce485: mov ecx, 7
        R.edx = R.eax < 0 ? -1 : 0; // 5ce48a: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5ce48b: idiv ecx
        R.eax = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 5ce48d: movsx eax, word ptr [0xae2c90]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5ce494: add edx, eax
        if (!R.zf) { pc = 0x5d5864; continue; } // 5ce496: jne 0x5d5864
        pc = 0x5ce49c; continue;
      case 0x5ce49c:
        pc = 0x5ce4b6; continue; // 5ce49c: jmp 0x5ce4b6
      case 0x5ce49e:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5ce49e: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 5ce4a4: push esi
        R.push((R.ebp >>> 0)); // 5ce4a5: push ebp
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 5ce4a6: call 0x4cf5f0
        R.esi = ((R.eax >>> 0)) | 0; // 5ce4ab: mov esi, eax
        pc = 0x5ce3f6; continue; // 5ce4ad: jmp 0x5ce3f6
      case 0x5ce4b2:
        R.edi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5ce4b2: mov edi, dword ptr [esp + 0x30]
        pc = 0x5ce4b6; continue;
      case 0x5ce4b6:
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5ce4b6: mov ebx, dword ptr [esp + 0x1c]
        R.push((R.ebx >>> 0)); // 5ce4ba: push ebx
        R.push((R.ebp >>> 0)); // 5ce4bb: push ebp
        R.call(0x548da0, { n: 2, thisEcx: false, calleeClean: false }); // 5ce4bc: call 0x548da0
        R.ecx = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 5ce4c1: mov ecx, dword ptr [ebp + 0x39]
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5ce4c4: mov edx, dword ptr [esp + 0x30]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5ce4c8: add esp, 8
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 5ce4cb: cmp ecx, ebx
        R.ecx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5ce4cd: mov ecx, dword ptr [0xae2d0c]
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.eax >>> 0)); // 5ce4d3: mov dword ptr [esp + 0x5c], eax
        R.m.w8(((R.esp + 0x27) | 0) >>> 0, !R.zf ? 1 : 0); // 5ce4d7: setne byte ptr [esp + 0x27]
        R.sub(R.m.u8(((R.edx + R.ecx + 0xa) | 0) >>> 0), 0x32, 8); // 5ce4dc: cmp byte ptr [edx + ecx + 0xa], 0x32
        if (!R.cf) { pc = 0x5cf391; continue; } // 5ce4e1: jae 0x5cf391
        pc = 0x5ce4e7; continue;
      case 0x5ce4e7:
        R.push(0xc8); // 5ce4e7: push 0xc8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5ce4ec: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5ce4f1: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ce4f4: test eax, eax
        if (!R.zf) { pc = 0x5ce567; continue; } // 5ce4f6: jne 0x5ce567
        pc = 0x5ce4f8; continue;
      case 0x5ce4f8:
        R.push(0x1388); // 5ce4f8: push 0x1388
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5ce4fd: call 0x90cfc0
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 5ce502: mov ecx, dword ptr [0xb63d28]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5ce508: add esp, 4
        R.ebx = (0xfffffc18) | 0; // 5ce50b: mov ebx, 0xfffffc18
        R.push((R.edi >>> 0)); // 5ce510: push edi
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 5ce511: sub ebx, eax
        R.call(0x62c3d0, { n: 1, thisEcx: true, calleeClean: true }); // 5ce513: call 0x62c3d0
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5ce518: movsx eax, ax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5ce51b: cmp eax, ebx
        if (!R.cL) { pc = 0x5ce567; continue; } // 5ce51d: jge 0x5ce567
        pc = 0x5ce51f; continue;
      case 0x5ce51f:
        R.ecx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5ce51f: mov ecx, dword ptr [0xae2d0c]
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5ce525: mov edx, dword ptr [esp + 0x28]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5ce529: mov eax, dword ptr [ebp]
        R.ebx = (((R.edx + R.ecx + 0xa) | 0)) | 0; // 5ce52c: lea ebx, [edx + ecx + 0xa]
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 5ce530: mov ecx, dword ptr [0xb63d28]
        R.push((R.eax >>> 0)); // 5ce536: push eax
        R.call(0x62c3d0, { n: 1, thisEcx: true, calleeClean: true }); // 5ce537: call 0x62c3d0
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5ce53c: movsx ecx, ax
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 5ce53f: mov dword ptr [esp + 0x34], ecx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 5ce543: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.02; // 5ce547: fmul qword ptr [0x968a98]
        R.st[0] = 20.0 - R.st[0]; // 5ce54d: fsubr qword ptr [0x968ea8]
        R.ftol(); // 5ce553: call 0x945640
        R.push((R.eax >>> 0)); // 5ce558: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5ce559: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ce55e: mov cl, byte ptr [ebx]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5ce560: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5ce563: add cl, al
        R.m.w8(((R.ebx) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5ce565: mov byte ptr [ebx], cl
        pc = 0x5ce567; continue;
      case 0x5ce567:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5ce567: test esi, esi
        if (R.zf) { pc = 0x5ce5e7; continue; } // 5ce569: je 0x5ce5e7
        pc = 0x5ce56b; continue;
      case 0x5ce56b:
        R.logic(R.m.u32(((R.esi + 0x45) | 0) >>> 0) & 0x100000, 32); // 5ce56b: test dword ptr [esi + 0x45], 0x100000
        if (R.zf) { pc = 0x5ce5a5; continue; } // 5ce572: je 0x5ce5a5
        pc = 0x5ce574; continue;
      case 0x5ce574:
        R.edx = (((R.m.u8(((R.ebp + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 5ce574: movsx edx, byte ptr [ebp + 0x5a]
        R.edx = (R.add((R.edx >>> 0), 0x5, 32)) | 0; // 5ce578: add edx, 5
        R.push((R.edx >>> 0)); // 5ce57b: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5ce57c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5ce581: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ce584: test eax, eax
        if (!R.zf) { pc = 0x5ce5a5; continue; } // 5ce586: jne 0x5ce5a5
        pc = 0x5ce588; continue;
      case 0x5ce588:
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5ce588: mov eax, dword ptr [0xae2d0c]
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5ce58d: mov ecx, dword ptr [esp + 0x28]
        R.push(0x5); // 5ce591: push 5
        R.ebx = (((R.ecx + R.eax + 0xa) | 0)) | 0; // 5ce593: lea ebx, [ecx + eax + 0xa]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5ce597: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ce59c: mov cl, byte ptr [ebx]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5ce59e: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5ce5a1: add cl, al
        R.m.w8(((R.ebx) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5ce5a3: mov byte ptr [ebx], cl
        pc = 0x5ce5a5; continue;
      case 0x5ce5a5:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5ce5a5: mov ecx, dword ptr [esp + 0x1c]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5ce5a9: test ecx, ecx
        if (R.zf) { pc = 0x5ce5e7; continue; } // 5ce5ab: je 0x5ce5e7
        pc = 0x5ce5ad; continue;
      case 0x5ce5ad:
        R.sub(R.m.u8(((R.ebp + 0x18) | 0) >>> 0), 0x17, 8); // 5ce5ad: cmp byte ptr [ebp + 0x18], 0x17
        if (R.cLE) { pc = 0x5ce5e7; continue; } // 5ce5b1: jle 0x5ce5e7
        pc = 0x5ce5b3; continue;
      case 0x5ce5b3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ce5b3: mov al, byte ptr [esi + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf0, 8)) & 0xff) << 0)) | 0; // 5ce5b6: and al, 0xf0
        R.sub(((R.eax >>> 0) & 0xff), 0x60, 8); // 5ce5b8: cmp al, 0x60
        if (R.zf) { pc = 0x5ce5c0; continue; } // 5ce5ba: je 0x5ce5c0
        pc = 0x5ce5bc; continue;
      case 0x5ce5bc:
        R.sub(((R.eax >>> 0) & 0xff), 0x50, 8); // 5ce5bc: cmp al, 0x50
        if (!R.zf) { pc = 0x5ce5e7; continue; } // 5ce5be: jne 0x5ce5e7
        pc = 0x5ce5c0; continue;
      case 0x5ce5c0:
        R.push(0x0); // 5ce5c0: push 0
        R.push(0x0); // 5ce5c2: push 0
        R.push(0x1); // 5ce5c4: push 1
        R.push(0x0); // 5ce5c6: push 0
        R.push((R.ecx >>> 0)); // 5ce5c8: push ecx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 5ce5c9: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5ce5ce: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ce5d1: test eax, eax
        if (R.zf) { pc = 0x5ce5db; continue; } // 5ce5d3: je 0x5ce5db
        pc = 0x5ce5d5; continue;
      case 0x5ce5d5:
        R.m.w8(((R.esi + 0x4f) | 0) >>> 0, R.logic(R.m.u8(((R.esi + 0x4f) | 0) >>> 0) & 0xf, 8)); // 5ce5d5: and byte ptr [esi + 0x4f], 0xf
        pc = 0x5ce5e7; continue; // 5ce5d9: jmp 0x5ce5e7
      case 0x5ce5db:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ce5db: mov dl, byte ptr [esi + 0x4f]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 5ce5de: and dl, 0xf
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0x40, 8)) & 0xff) << 0)) | 0; // 5ce5e1: or dl, 0x40
        R.m.w8(((R.esi + 0x4f) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5ce5e4: mov byte ptr [esi + 0x4f], dl
        pc = 0x5ce5e7; continue;
      case 0x5ce5e7:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5ce5e7: mov eax, dword ptr [esp + 0x28]
        R.ecx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5ce5eb: mov ecx, dword ptr [0xae2d0c]
        R.sub(R.m.u8(((R.eax + R.ecx + 0xa) | 0) >>> 0), 0xf, 8); // 5ce5f1: cmp byte ptr [eax + ecx + 0xa], 0xf
        if (!R.cf) { pc = 0x5ce659; continue; } // 5ce5f6: jae 0x5ce659
        pc = 0x5ce5f8; continue;
      case 0x5ce5f8:
        R.push(0x14); // 5ce5f8: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5ce5fa: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5ce5ff: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ce602: test eax, eax
        if (!R.zf) { pc = 0x5ce659; continue; } // 5ce604: jne 0x5ce659
        pc = 0x5ce606; continue;
      case 0x5ce606:
        R.edx = (((R.m.u8(((R.ebp + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5ce606: movsx edx, byte ptr [ebp + 0x5b]
        R.push((R.edx >>> 0)); // 5ce60a: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5ce60b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5ce610: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ce613: test eax, eax
        if (!R.zf) { pc = 0x5ce659; continue; } // 5ce615: jne 0x5ce659
        pc = 0x5ce617; continue;
      case 0x5ce617:
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5ce617: mov eax, dword ptr [esp + 0x40]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 5ce61b: mov ecx, dword ptr [0xb74350]
        R.push((R.eax >>> 0)); // 5ce621: push eax
        R.call(0x7c1950, { n: 1, thisEcx: false, calleeClean: true }); // 5ce622: call 0x7c1950
        R.push(0x14); // 5ce627: push 0x14
        R.ebx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5ce629: movsx ebx, al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5ce62c: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0x23, 32)) | 0; // 5ce631: add eax, 0x23
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5ce634: add esp, 4
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5ce637: cmp ebx, eax
        if (R.cLE) { pc = 0x5ce659; continue; } // 5ce639: jle 0x5ce659
        pc = 0x5ce63b; continue;
      case 0x5ce63b:
        R.ecx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5ce63b: mov ecx, dword ptr [0xae2d0c]
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5ce641: mov edx, dword ptr [esp + 0x28]
        R.push(0x14); // 5ce645: push 0x14
        R.ebx = (((R.edx + R.ecx + 0xa) | 0)) | 0; // 5ce647: lea ebx, [edx + ecx + 0xa]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5ce64b: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ce650: mov cl, byte ptr [ebx]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5ce652: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5ce655: add cl, al
        R.m.w8(((R.ebx) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5ce657: mov byte ptr [ebx], cl
        pc = 0x5ce659; continue;
      case 0x5ce659:
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5ce659: mov eax, dword ptr [esp + 0x40]
        R.ecx = (((R.m.u16(((R.eax + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 5ce65d: movsx ecx, word ptr [eax + 5]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 5ce661: mov dword ptr [esp + 0x34], ecx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 5ce665: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.15; // 5ce669: fmul qword ptr [0x968f20]
        R.ftol(); // 5ce66f: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5ce674: mov ecx, dword ptr [esp + 0x28]
        R.ebx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5ce678: mov ebx, dword ptr [0xae2d0c]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5ce67e: movsx edx, al
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5ce681: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + R.ebx + 0xa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ce683: mov al, byte ptr [ecx + ebx + 0xa]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5ce687: cmp eax, edx
        if (!R.cL) { pc = 0x5cf391; continue; } // 5ce689: jge 0x5cf391
        pc = 0x5ce68f; continue;
      case 0x5ce68f:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5ce68f: test esi, esi
        if (R.zf) { pc = 0x5ce75e; continue; } // 5ce691: je 0x5ce75e
        pc = 0x5ce697; continue;
      case 0x5ce697:
        R.push(0x0); // 5ce697: push 0
        R.push((R.ebp >>> 0)); // 5ce699: push ebp
        R.call(0x544520, { n: 2, thisEcx: false, calleeClean: false }); // 5ce69a: call 0x544520
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5ce69f: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ce6a2: test eax, eax
        if (!R.zf) { pc = 0x5ce75e; continue; } // 5ce6a4: jne 0x5ce75e
        pc = 0x5ce6aa; continue;
      case 0x5ce6aa:
        R.logic(R.m.u32(((R.esi + 0x45) | 0) >>> 0) & 0x30321, 32); // 5ce6aa: test dword ptr [esi + 0x45], 0x30321
        if (R.zf) { pc = 0x5ce75e; continue; } // 5ce6b1: je 0x5ce75e
        pc = 0x5ce6b7; continue;
      case 0x5ce6b7:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5ce6b7: mov eax, dword ptr [esp + 0x28]
        R.ecx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5ce6bb: mov ecx, dword ptr [0xae2d0c]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ce6c1: mov bl, byte ptr [ebp + 0x5b]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5ce6c4: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx + 0xa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ce6c6: mov dl, byte ptr [eax + ecx + 0xa]
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5ce6ca: mov eax, dword ptr [esp + 0x40]
        R.ecx = (((R.m.u16(((R.eax + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 5ce6ce: movsx ecx, word ptr [eax + 5]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5ce6d2: movsx eax, bl
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5ce6d5: sub ecx, edx
        R.edx = (((R.eax + 0x50) | 0)) | 0; // 5ce6d7: lea edx, [eax + 0x50]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5ce6da: cmp ecx, edx
        if (!R.cL) { pc = 0x5ce705; continue; } // 5ce6dc: jge 0x5ce705
        pc = 0x5ce6de; continue;
      case 0x5ce6de:
        R.ecx = (((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 5ce6de: movsx ecx, byte ptr [ebp + 0x59]
        R.ecx = (((R.ecx + R.eax * 2 + 0xa) | 0)) | 0; // 5ce6e2: lea ecx, [ecx + eax*2 + 0xa]
        R.eax = ((R.edi >>> 0)) | 0; // 5ce6e6: mov eax, edi
        R.edx = R.eax < 0 ? -1 : 0; // 5ce6e8: cdq 
        R.edi = (0x14) | 0; // 5ce6e9: mov edi, 0x14
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.edi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5ce6ee: idiv edi
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5ce6f0: add ecx, edx
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 5ce6f2: mov dword ptr [esp + 0x34], ecx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 5ce6f6: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 2.5; // 5ce6fa: fmul qword ptr [0x968e18]
        pc = 0x5ce803; continue; // 5ce700: jmp 0x5ce803
      case 0x5ce705:
        R.edx = (((R.eax + 0x7d) | 0)) | 0; // 5ce705: lea edx, [eax + 0x7d]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5ce708: cmp ecx, edx
        if (R.cLE) { pc = 0x5ce72a; continue; } // 5ce70a: jle 0x5ce72a
        pc = 0x5ce70c; continue;
      case 0x5ce70c:
        R.eax = ((R.edi >>> 0)) | 0; // 5ce70c: mov eax, edi
        R.edi = (0xf) | 0; // 5ce70e: mov edi, 0xf
        R.edx = R.eax < 0 ? -1 : 0; // 5ce713: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.edi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5ce714: idiv edi
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5ce716: movsx cx, byte ptr [ebp + 0x59]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5ce71b: add ecx, edx
        R.edx = ((R.edx & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5ce71d: movsx dx, bl
        R.eax = (((R.ecx + R.edx + 0x5) | 0)) | 0; // 5ce721: lea eax, [ecx + edx + 5]
        pc = 0x5ce808; continue; // 5ce725: jmp 0x5ce808
      case 0x5ce72a:
        R.edx = (((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 5ce72a: movsx edx, byte ptr [ebp + 0x59]
        R.ecx = (((R.eax + R.eax) | 0)) | 0; // 5ce72e: lea ecx, [eax + eax]
        R.eax = ((R.edi >>> 0)) | 0; // 5ce731: mov eax, edi
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 5ce733: mov dword ptr [esp + 0x34], ecx
        R.ecx = (0x14) | 0; // 5ce737: mov ecx, 0x14
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 5ce73c: fild dword ptr [esp + 0x34]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 5ce740: mov dword ptr [esp + 0x34], edx
        R.edx = R.eax < 0 ? -1 : 0; // 5ce744: cdq 
        R.st[0] = R.st[0] + R.m.s32(((R.esp + 0x34) | 0) >>> 0); // 5ce745: fiadd dword ptr [esp + 0x34]
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5ce749: idiv ecx
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 5ce74b: mov dword ptr [esp + 0x34], edx
        R.st[0] = R.st[0] + R.m.s32(((R.esp + 0x34) | 0) >>> 0); // 5ce74f: fiadd dword ptr [esp + 0x34]
        R.st[0] = R.st[0] + 5.0; // 5ce753: fadd dword ptr [0x968990]
        pc = 0x5ce801; continue; // 5ce759: jmp 0x5ce801
      case 0x5ce75e:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5ce75e: mov eax, dword ptr [esp + 0x28]
        R.ecx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5ce762: mov ecx, dword ptr [0xae2d0c]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ce768: mov bl, byte ptr [ebp + 0x5b]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5ce76b: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx + 0xa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ce76d: mov dl, byte ptr [eax + ecx + 0xa]
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5ce771: mov eax, dword ptr [esp + 0x40]
        R.ecx = (((R.m.u16(((R.eax + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 5ce775: movsx ecx, word ptr [eax + 5]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5ce779: movsx eax, bl
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5ce77c: sub ecx, edx
        R.edx = (((R.eax + 0x50) | 0)) | 0; // 5ce77e: lea edx, [eax + 0x50]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5ce781: cmp ecx, edx
        if (!R.cL) { pc = 0x5ce7af; continue; } // 5ce783: jge 0x5ce7af
        pc = 0x5ce785; continue;
      case 0x5ce785:
        R.ebx = (((R.m.u8(((R.ebp + 0x58) | 0) >>> 0)) << 24 >> 24)) | 0; // 5ce785: movsx ebx, byte ptr [ebp + 0x58]
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 5ce789: add ebx, eax
        R.eax = ((R.edi >>> 0)) | 0; // 5ce78b: mov eax, edi
        R.edx = R.eax < 0 ? -1 : 0; // 5ce78d: cdq 
        R.edi = (0x14) | 0; // 5ce78e: mov edi, 0x14
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.edi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5ce793: idiv edi
        R.ecx = (((R.m.u8(((R.ebp + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 5ce795: movsx ecx, byte ptr [ebp + 0x5a]
        R.ebx = (R.add((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5ce799: add ebx, ecx
        R.edx = (((R.edx + R.ebx + 0xa) | 0)) | 0; // 5ce79b: lea edx, [edx + ebx + 0xa]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 5ce79f: mov dword ptr [esp + 0x34], edx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 5ce7a3: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 2.5; // 5ce7a7: fmul qword ptr [0x968e18]
        pc = 0x5ce803; continue; // 5ce7ad: jmp 0x5ce803
      case 0x5ce7af:
        R.edx = (((R.eax + 0x8c) | 0)) | 0; // 5ce7af: lea edx, [eax + 0x8c]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5ce7b5: cmp ecx, edx
        if (R.cLE) { pc = 0x5ce7df; continue; } // 5ce7b7: jle 0x5ce7df
        pc = 0x5ce7b9; continue;
      case 0x5ce7b9:
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.ebp + 0x5a) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5ce7b9: movsx cx, byte ptr [ebp + 0x5a]
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.ebp + 0x58) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5ce7be: movsx dx, byte ptr [ebp + 0x58]
        R.eax = ((R.edi >>> 0)) | 0; // 5ce7c3: mov eax, edi
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5ce7c5: add ecx, edx
        R.edx = R.eax < 0 ? -1 : 0; // 5ce7c7: cdq 
        R.edi = (0xf) | 0; // 5ce7c8: mov edi, 0xf
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.edi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5ce7cd: idiv edi
        R.eax = ((R.eax & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5ce7cf: movsx ax, bl
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5ce7d3: add ecx, edx
        R.ecx = (((R.ecx + R.eax + 0x5) | 0)) | 0; // 5ce7d5: lea ecx, [ecx + eax + 5]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 5ce7d9: mov dword ptr [esp + 0x20], ecx
        pc = 0x5ce80c; continue; // 5ce7dd: jmp 0x5ce80c
      case 0x5ce7df:
        R.ebx = (((R.m.u8(((R.ebp + 0x58) | 0) >>> 0)) << 24 >> 24)) | 0; // 5ce7df: movsx ebx, byte ptr [ebp + 0x58]
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 5ce7e3: add ebx, eax
        R.eax = ((R.edi >>> 0)) | 0; // 5ce7e5: mov eax, edi
        R.edx = R.eax < 0 ? -1 : 0; // 5ce7e7: cdq 
        R.edi = (0x14) | 0; // 5ce7e8: mov edi, 0x14
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.edi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5ce7ed: idiv edi
        R.ecx = (((R.m.u8(((R.ebp + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 5ce7ef: movsx ecx, byte ptr [ebp + 0x5a]
        R.ebx = (R.add((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5ce7f3: add ebx, ecx
        R.edx = (((R.edx + R.ebx + 0x5) | 0)) | 0; // 5ce7f5: lea edx, [edx + ebx + 5]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 5ce7f9: mov dword ptr [esp + 0x34], edx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 5ce7fd: fild dword ptr [esp + 0x34]
        pc = 0x5ce801; continue;
      case 0x5ce801:
        R.st[0] = R.st[0] + R.st[0]; // 5ce801: fadd st(0), st(0)
        pc = 0x5ce803; continue;
      case 0x5ce803:
        R.ftol(); // 5ce803: call 0x945640
        pc = 0x5ce808; continue;
      case 0x5ce808:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 5ce808: mov dword ptr [esp + 0x20], eax
        pc = 0x5ce80c; continue;
      case 0x5ce80c:
        R.eax = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 5ce80c: mov eax, dword ptr [esp + 0x5c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ce810: test eax, eax
        if (R.zf) { pc = 0x5ce890; continue; } // 5ce812: je 0x5ce890
        pc = 0x5ce814; continue;
      case 0x5ce814:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5ce814: test esi, esi
        if (R.zf) { pc = 0x5ce838; continue; } // 5ce816: je 0x5ce838
        pc = 0x5ce818; continue;
      case 0x5ce818:
        R.logic(R.m.u32(((R.esi + 0x45) | 0) >>> 0) & 0x20020, 32); // 5ce818: test dword ptr [esi + 0x45], 0x20020
        if (R.zf) { pc = 0x5ce838; continue; } // 5ce81f: je 0x5ce838
        pc = 0x5ce821; continue;
      case 0x5ce821:
        R.eax = (R.m.u32(((R.eax + 0x1a) | 0) >>> 0)) | 0; // 5ce821: mov eax, dword ptr [eax + 0x1a]
        R.ecx = (R.m.u32(((R.ebp + 0x1a) | 0) >>> 0)) | 0; // 5ce824: mov ecx, dword ptr [ebp + 0x1a]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5ce827: cmp eax, ecx
        if (!R.zf) { pc = 0x5ce838; continue; } // 5ce829: jne 0x5ce838
        pc = 0x5ce82b; continue;
      case 0x5ce82b:
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5ce82b: movsx dx, byte ptr [ebp + 0x59]
        R.ecx = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 5ce830: mov ecx, dword ptr [esp + 0x70]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5ce834: add ecx, edx
        pc = 0x5ce864; continue; // 5ce836: jmp 0x5ce864
      case 0x5ce838:
        R.eax = (((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 5ce838: movsx eax, byte ptr [ebp + 0x59]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 5ce83c: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 5ce840: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.25; // 5ce844: fmul qword ptr [0x9689e0]
        R.ftol(); // 5ce84a: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 5ce84f: mov ecx, dword ptr [esp + 0x70]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5ce853: add ecx, eax
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1, 16); // 5ce855: cmp cx, 1
        R.m.w32(((R.esp + 0x70) | 0) >>> 0, (R.ecx >>> 0)); // 5ce859: mov dword ptr [esp + 0x70], ecx
        if (!R.cL) { pc = 0x5ce868; continue; } // 5ce85d: jge 0x5ce868
        pc = 0x5ce85f; continue;
      case 0x5ce85f:
        R.ecx = (0x1) | 0; // 5ce85f: mov ecx, 1
        pc = 0x5ce864; continue;
      case 0x5ce864:
        R.m.w32(((R.esp + 0x70) | 0) >>> 0, (R.ecx >>> 0)); // 5ce864: mov dword ptr [esp + 0x70], ecx
        pc = 0x5ce868; continue;
      case 0x5ce868:
        R.sub(R.m.u8(((R.ebp + 0x18) | 0) >>> 0), 0x17, 8); // 5ce868: cmp byte ptr [ebp + 0x18], 0x17
        if (!R.cLE) { pc = 0x5ce87a; continue; } // 5ce86c: jg 0x5ce87a
        pc = 0x5ce86e; continue;
      case 0x5ce86e:
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5ce86e: mov edx, dword ptr [esp + 0x40]
        R.sub(R.m.u16(((R.edx + 0xb) | 0) >>> 0), 0x109a, 16); // 5ce872: cmp word ptr [edx + 0xb], 0x109a
        if (R.cLE) { pc = 0x5ce88c; continue; } // 5ce878: jle 0x5ce88c
        pc = 0x5ce87a; continue;
      case 0x5ce87a:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5ce87a: movsx eax, cx
        R.push((R.eax >>> 0)); // 5ce87d: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5ce87e: call 0x90cfc0
        R.ecx = ((R.eax >>> 0)) | 0; // 5ce883: mov ecx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5ce885: add esp, 4
        R.m.w32(((R.esp + 0x70) | 0) >>> 0, (R.ecx >>> 0)); // 5ce888: mov dword ptr [esp + 0x70], ecx
        pc = 0x5ce88c; continue;
      case 0x5ce88c:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x20) | 0) >>> 0), (R.ecx >>> 0), 32)); // 5ce88c: add dword ptr [esp + 0x20], ecx
        pc = 0x5ce890; continue;
      case 0x5ce890:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5ce890: test esi, esi
        if (R.zf) { pc = 0x5ce9b9; continue; } // 5ce892: je 0x5ce9b9
        pc = 0x5ce898; continue;
      case 0x5ce898:
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5ce898: mov ecx, dword ptr [esp + 0x40]
        R.sub(R.m.u16(((R.ecx + 0xd) | 0) >>> 0), 0xea6, 16); // 5ce89c: cmp word ptr [ecx + 0xd], 0xea6
        if (!R.cL) { pc = 0x5ce985; continue; } // 5ce8a2: jge 0x5ce985
        pc = 0x5ce8a8; continue;
      case 0x5ce8a8:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ce8a8: mov bl, byte ptr [ebp + 0x18]
        R.sub(((R.ebx >>> 0) & 0xff), 0x13, 8); // 5ce8ab: cmp bl, 0x13
        if (!R.cL) { pc = 0x5ce985; continue; } // 5ce8ae: jge 0x5ce985
        pc = 0x5ce8b4; continue;
      case 0x5ce8b4:
        R.edx = (((R.m.u8(((R.ebp + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 5ce8b4: movsx edx, byte ptr [ebp + 0x5a]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 5ce8b8: mov dword ptr [esp + 0x34], edx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 5ce8bc: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.25; // 5ce8c0: fmul qword ptr [0x9689e0]
        R.st[0] = R.st[0] + 3.0; // 5ce8c6: fadd qword ptr [0x968930]
        R.ftol(); // 5ce8cc: call 0x945640
        R.sub(((R.ebx >>> 0) & 0xff), 0x11, 8); // 5ce8d1: cmp bl, 0x11
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5ce8d4: mov cl, al
        if (!R.cL) { pc = 0x5ce8dd; continue; } // 5ce8d6: jge 0x5ce8dd
        pc = 0x5ce8d8; continue;
      case 0x5ce8d8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), 0xfd, 8)) & 0xff) << 0)) | 0; // 5ce8d8: add cl, 0xfd
        pc = 0x5ce8e1; continue; // 5ce8db: jmp 0x5ce8e1
      case 0x5ce8dd:
        if (!R.zf) { pc = 0x5ce8e1; continue; } // 5ce8dd: jne 0x5ce8e1
        pc = 0x5ce8df; continue;
      case 0x5ce8df:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 5ce8df: dec cl
        pc = 0x5ce8e1; continue;
      case 0x5ce8e1:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5ce8e1: mov edx, dword ptr [esp + 0x1c]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5ce8e5: test edx, edx
        if (R.zf) { pc = 0x5ce950; continue; } // 5ce8e7: je 0x5ce950
        pc = 0x5ce8e9; continue;
      case 0x5ce8e9:
        R.eax = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 5ce8e9: mov eax, dword ptr [edx + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ce8ec: test eax, eax
        if (R.zf) { pc = 0x5ce950; continue; } // 5ce8ee: je 0x5ce950
        pc = 0x5ce8f0; continue;
      case 0x5ce8f0:
        R.eax = (((R.m.u8(((R.eax + 0x85) | 0) >>> 0)) << 24 >> 24)) | 0; // 5ce8f0: movsx eax, byte ptr [eax + 0x85]
        R.edx = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 5ce8f7: movsx edx, word ptr [edx + 0x80]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 5ce8fe: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 5ce902: fild dword ptr [esp + 0x34]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 5ce906: mov dword ptr [esp + 0x34], edx
        R.st[0] = R.st[0] * 0.2; // 5ce90a: fmul qword ptr [0x968918]
        R.st[0] = R.st[0] + 0.6; // 5ce910: fadd qword ptr [0x968e48]
        R.st[0] = R.st[0] * R.m.s32(((R.esp + 0x34) | 0) >>> 0); // 5ce916: fimul dword ptr [esp + 0x34]
        R.fcom(R.st[0], 7750.0); // 5ce91a: fcom dword ptr [0x96b040]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5ce920: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 5ce922: test ah, 0x41
        if (!R.zf) { pc = 0x5ce92e; continue; } // 5ce925: jne 0x5ce92e
        pc = 0x5ce927; continue;
      case 0x5ce927:
        R.fpop(); // 5ce927: fstp st(0)
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), 0xfe, 8)) & 0xff) << 0)) | 0; // 5ce929: add cl, 0xfe
        pc = 0x5ce950; continue; // 5ce92c: jmp 0x5ce950
      case 0x5ce92e:
        R.fcom(R.st[0], 5750.0); // 5ce92e: fcom dword ptr [0x96b03c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5ce934: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 5ce936: test ah, 0x41
        if (!R.zf) { pc = 0x5ce941; continue; } // 5ce939: jne 0x5ce941
        pc = 0x5ce93b; continue;
      case 0x5ce93b:
        R.fpop(); // 5ce93b: fstp st(0)
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 5ce93d: dec cl
        pc = 0x5ce950; continue; // 5ce93f: jmp 0x5ce950
      case 0x5ce941:
        R.fcom(R.st[0], 3750.0); R.fpop(); // 5ce941: fcomp dword ptr [0x96b038]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5ce947: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5ce949: test ah, 1
        if (R.zf) { pc = 0x5ce950; continue; } // 5ce94c: je 0x5ce950
        pc = 0x5ce94e; continue;
      case 0x5ce94e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5ce94e: inc cl
        pc = 0x5ce950; continue;
      case 0x5ce950:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5ce950: test cl, cl
        if (!R.cL) { pc = 0x5ce956; continue; } // 5ce952: jge 0x5ce956
        pc = 0x5ce954; continue;
      case 0x5ce954:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5ce954: xor cl, cl
        pc = 0x5ce956; continue;
      case 0x5ce956:
        R.sub(R.m.u8(((R.esi + 0x3f) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 5ce956: cmp byte ptr [esi + 0x3f], cl
        if (R.cLE) { pc = 0x5ce985; continue; } // 5ce959: jle 0x5ce985
        pc = 0x5ce95b; continue;
      case 0x5ce95b:
        R.eax = ((R.eax & 0xffffff00) | (((0x7) & 0xff) << 0)) | 0; // 5ce95b: mov al, 7
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5ce95d: sub al, cl
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 5ce95f: cmp al, 2
        if (!R.cL) { pc = 0x5ce965; continue; } // 5ce961: jge 0x5ce965
        pc = 0x5ce963; continue;
      case 0x5ce963:
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 5ce963: mov al, 2
        pc = 0x5ce965; continue;
      case 0x5ce965:
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5ce965: mov ecx, dword ptr [esp + 0x28]
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5ce969: mov edx, dword ptr [0xae2d0c]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5ce96f: movsx eax, al
        R.push((R.eax >>> 0)); // 5ce972: push eax
        R.edi = (((R.ecx + R.edx + 0xa) | 0)) | 0; // 5ce973: lea edi, [ecx + edx + 0xa]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5ce977: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ce97c: mov cl, byte ptr [edi]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5ce97e: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5ce981: add cl, al
        R.m.w8(((R.edi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5ce983: mov byte ptr [edi], cl
        pc = 0x5ce985; continue;
      case 0x5ce985:
        R.logic(R.m.u32(((R.esi + 0x45) | 0) >>> 0) & 0x40000, 32); // 5ce985: test dword ptr [esi + 0x45], 0x40000
        if (R.zf) { pc = 0x5ce9b9; continue; } // 5ce98c: je 0x5ce9b9
        pc = 0x5ce98e; continue;
      case 0x5ce98e:
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.ebp + 0x5a) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5ce98e: movsx ax, byte ptr [ebp + 0x5a]
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5ce993: mov ecx, dword ptr [esp + 0x20]
        R.edx = (0x19) | 0; // 5ce997: mov edx, 0x19
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5ce99c: sub edx, eax
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 5ce99e: cmp cx, dx
        if (R.cLE) { pc = 0x5ce9b9; continue; } // 5ce9a1: jle 0x5ce9b9
        pc = 0x5ce9a3; continue;
      case 0x5ce9a3:
        R.eax = (((R.ecx + R.eax + -0x19) | 0)) | 0; // 5ce9a3: lea eax, [ecx + eax - 0x19]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 5ce9a7: cmp ax, 1
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 5ce9ab: mov dword ptr [esp + 0x20], eax
        if (!R.cL) { pc = 0x5ce9b9; continue; } // 5ce9af: jge 0x5ce9b9
        pc = 0x5ce9b1; continue;
      case 0x5ce9b1:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x1); // 5ce9b1: mov dword ptr [esp + 0x20], 1
        pc = 0x5ce9b9; continue;
      case 0x5ce9b9:
        R.edi = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5ce9b9: mov edi, dword ptr [esp + 0x40]
        R.sub(R.m.u8(((R.edi + 0xf) | 0) >>> 0), 0xe, 8); // 5ce9bd: cmp byte ptr [edi + 0xf], 0xe
        if (R.cLE) { pc = 0x5ce9d1; continue; } // 5ce9c1: jle 0x5ce9d1
        pc = 0x5ce9c3; continue;
      case 0x5ce9c3:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5ce9c3: mov eax, dword ptr [esp + 0x20]
        R.ecx = (((R.eax + R.eax + 0xa) | 0)) | 0; // 5ce9c7: lea ecx, [eax + eax + 0xa]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 5ce9cb: mov dword ptr [esp + 0x20], ecx
        pc = 0x5ce9f9; continue; // 5ce9cf: jmp 0x5ce9f9
      case 0x5ce9d1:
        R.sub(R.m.u8(((R.edi + 0x11) | 0) >>> 0), 0xe, 8); // 5ce9d1: cmp byte ptr [edi + 0x11], 0xe
        if (R.cLE) { pc = 0x5ce9f9; continue; } // 5ce9d5: jle 0x5ce9f9
        pc = 0x5ce9d7; continue;
      case 0x5ce9d7:
        R.edx = (((R.m.u16(((R.esp + 0x20) | 0) >>> 0)) << 16 >> 16)) | 0; // 5ce9d7: movsx edx, word ptr [esp + 0x20]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 5ce9dc: mov dword ptr [esp + 0x34], edx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 5ce9e0: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 1.25; // 5ce9e4: fmul qword ptr [0x968928]
        R.st[0] = R.st[0] + 5.0; // 5ce9ea: fadd qword ptr [0x9688a0]
        R.ftol(); // 5ce9f0: call 0x945640
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 5ce9f5: mov dword ptr [esp + 0x20], eax
        pc = 0x5ce9f9; continue;
      case 0x5ce9f9:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5ce9f9: test esi, esi
        if (R.zf) { pc = 0x5cf106; continue; } // 5ce9fb: je 0x5cf106
        pc = 0x5cea01; continue;
      case 0x5cea01:
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 5cea01: mov eax, dword ptr [esi + 0x45]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cea04: test eax, eax
        if (R.zf) { pc = 0x5cf106; continue; } // 5cea06: je 0x5cf106
        pc = 0x5cea0c; continue;
      case 0x5cea0c:
        R.eax = (((R.m.u8(((R.edi + 0x45) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cea0c: movsx eax, byte ptr [edi + 0x45]
        R.push((R.eax >>> 0)); // 5cea10: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cea11: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cea16: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cea19: test eax, eax
        if (!R.zf) { pc = 0x5cf106; continue; } // 5cea1b: jne 0x5cf106
        pc = 0x5cea21; continue;
      case 0x5cea21:
        R.push((R.eax >>> 0)); // 5cea21: push eax
        R.push((R.ebp >>> 0)); // 5cea22: push ebp
        R.call(0x544520, { n: 2, thisEcx: false, calleeClean: false }); // 5cea23: call 0x544520
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5cea28: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cea2b: test eax, eax
        if (!R.zf) { pc = 0x5cea75; continue; } // 5cea2d: jne 0x5cea75
        pc = 0x5cea2f; continue;
      case 0x5cea2f:
        R.logic(R.m.u8(((R.esi + 0x45) | 0) >>> 0) & 0x1, 8); // 5cea2f: test byte ptr [esi + 0x45], 1
        if (R.zf) { pc = 0x5cea75; continue; } // 5cea33: je 0x5cea75
        pc = 0x5cea35; continue;
      case 0x5cea35:
        R.ecx = (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cea35: movsx ecx, byte ptr [esi + 0x44]
        R.ecx = (R.add((R.ecx >>> 0), 0xc8, 32)) | 0; // 5cea39: add ecx, 0xc8
        R.push((R.ecx >>> 0)); // 5cea3f: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cea40: call 0x90cfc0
        R.push(0x14); // 5cea45: push 0x14
        R.edi = ((R.eax >>> 0)) | 0; // 5cea47: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cea49: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5cea4e: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 5cea51: cmp edi, eax
        if (!R.cL) { pc = 0x5cea75; continue; } // 5cea53: jge 0x5cea75
        pc = 0x5cea55; continue;
      case 0x5cea55:
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5cea55: mov edx, dword ptr [0xae2d0c]
        R.edi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5cea5b: mov edi, dword ptr [esp + 0x28]
        R.push(0x5); // 5cea5f: push 5
        R.ebx = (((R.edi + R.edx + 0xa) | 0)) | 0; // 5cea61: lea ebx, [edi + edx + 0xa]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cea65: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cea6a: mov cl, byte ptr [ebx]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cea6c: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5cea6f: add cl, al
        R.m.w8(((R.ebx) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5cea71: mov byte ptr [ebx], cl
        pc = 0x5cea79; continue; // 5cea73: jmp 0x5cea79
      case 0x5cea75:
        R.edi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5cea75: mov edi, dword ptr [esp + 0x28]
        pc = 0x5cea79; continue;
      case 0x5cea79:
        R.logic(R.m.u8(((R.esi + 0x45) | 0) >>> 0) & 0x2, 8); // 5cea79: test byte ptr [esi + 0x45], 2
        if (R.zf) { pc = 0x5ceab8; continue; } // 5cea7d: je 0x5ceab8
        pc = 0x5cea7f; continue;
      case 0x5cea7f:
        R.eax = (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cea7f: movsx eax, byte ptr [esi + 0x44]
        R.eax = (R.add((R.eax >>> 0), 0xc8, 32)) | 0; // 5cea83: add eax, 0xc8
        R.push((R.eax >>> 0)); // 5cea88: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cea89: call 0x90cfc0
        R.push(0x4b); // 5cea8e: push 0x4b
        R.ebx = ((R.eax >>> 0)) | 0; // 5cea90: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cea92: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5cea97: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5cea9a: cmp ebx, eax
        if (!R.cL) { pc = 0x5ceab8; continue; } // 5cea9c: jge 0x5ceab8
        pc = 0x5cea9e; continue;
      case 0x5cea9e:
        R.ecx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5cea9e: mov ecx, dword ptr [0xae2d0c]
        R.push(0x5); // 5ceaa4: push 5
        R.ebx = (((R.edi + R.ecx + 0xa) | 0)) | 0; // 5ceaa6: lea ebx, [edi + ecx + 0xa]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5ceaaa: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ceaaf: mov cl, byte ptr [ebx]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5ceab1: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5ceab4: add cl, al
        R.m.w8(((R.ebx) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5ceab6: mov byte ptr [ebx], cl
        pc = 0x5ceab8; continue;
      case 0x5ceab8:
        R.logic(R.m.u8(((R.esi + 0x45) | 0) >>> 0) & 0x8, 8); // 5ceab8: test byte ptr [esi + 0x45], 8
        if (R.zf) { pc = 0x5ceafa; continue; } // 5ceabc: je 0x5ceafa
        pc = 0x5ceabe; continue;
      case 0x5ceabe:
        R.edx = (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 5ceabe: movsx edx, byte ptr [esi + 0x44]
        R.edx = (R.add((R.edx >>> 0), 0xc8, 32)) | 0; // 5ceac2: add edx, 0xc8
        R.push((R.edx >>> 0)); // 5ceac8: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5ceac9: call 0x90cfc0
        R.push(0x12c); // 5ceace: push 0x12c
        R.ebx = ((R.eax >>> 0)) | 0; // 5cead3: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cead5: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5ceada: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5ceadd: cmp ebx, eax
        if (!R.cL) { pc = 0x5ceafa; continue; } // 5ceadf: jge 0x5ceafa
        pc = 0x5ceae1; continue;
      case 0x5ceae1:
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5ceae1: mov eax, dword ptr [0xae2d0c]
        R.push(0x5); // 5ceae6: push 5
        R.ebx = (((R.edi + R.eax + 0xa) | 0)) | 0; // 5ceae8: lea ebx, [edi + eax + 0xa]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5ceaec: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ceaf1: mov cl, byte ptr [ebx]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5ceaf3: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5ceaf6: add cl, al
        R.m.w8(((R.ebx) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5ceaf8: mov byte ptr [ebx], cl
        pc = 0x5ceafa; continue;
      case 0x5ceafa:
        R.logic(R.m.u8(((R.esi + 0x45) | 0) >>> 0) & 0x20, 8); // 5ceafa: test byte ptr [esi + 0x45], 0x20
        if (R.zf) { pc = 0x5ceb86; continue; } // 5ceafe: je 0x5ceb86
        pc = 0x5ceb04; continue;
      case 0x5ceb04:
        R.eax = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 5ceb04: mov eax, dword ptr [esp + 0x5c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ceb08: test eax, eax
        if (R.zf) { pc = 0x5ceb4a; continue; } // 5ceb0a: je 0x5ceb4a
        pc = 0x5ceb0c; continue;
      case 0x5ceb0c:
        R.ecx = (R.m.u32(((R.eax + 0x1a) | 0) >>> 0)) | 0; // 5ceb0c: mov ecx, dword ptr [eax + 0x1a]
        R.eax = (R.m.u32(((R.ebp + 0x1a) | 0) >>> 0)) | 0; // 5ceb0f: mov eax, dword ptr [ebp + 0x1a]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5ceb12: cmp ecx, eax
        if (!R.zf) { pc = 0x5ceb4a; continue; } // 5ceb14: jne 0x5ceb4a
        pc = 0x5ceb16; continue;
      case 0x5ceb16:
        R.eax = (((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 5ceb16: movsx eax, byte ptr [ebp + 0x59]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ceb1a: mov cl, byte ptr [esi + 0x44]
        R.eax = (R.add((R.eax >>> 0), 0x28, 32)) | 0; // 5ceb1d: add eax, 0x28
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 5ceb20: lea edx, [eax + eax*4]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5ceb23: movsx eax, cl
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5ceb26: add edx, eax
        R.push((R.edx >>> 0)); // 5ceb28: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5ceb29: call 0x90cfc0
        R.push(0x64); // 5ceb2e: push 0x64
        R.ebx = ((R.eax >>> 0)) | 0; // 5ceb30: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5ceb32: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5ceb37: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5ceb3a: cmp ebx, eax
        if (!R.cL) { pc = 0x5ceb86; continue; } // 5ceb3c: jge 0x5ceb86
        pc = 0x5ceb3e; continue;
      case 0x5ceb3e:
        R.ecx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5ceb3e: mov ecx, dword ptr [0xae2d0c]
        R.ebx = (((R.edi + R.ecx + 0xa) | 0)) | 0; // 5ceb44: lea ebx, [edi + ecx + 0xa]
        pc = 0x5ceb76; continue; // 5ceb48: jmp 0x5ceb76
      case 0x5ceb4a:
        R.edx = (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 5ceb4a: movsx edx, byte ptr [esi + 0x44]
        R.edx = (R.add((R.edx >>> 0), 0xc8, 32)) | 0; // 5ceb4e: add edx, 0xc8
        R.push((R.edx >>> 0)); // 5ceb54: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5ceb55: call 0x90cfc0
        R.push(0xc8); // 5ceb5a: push 0xc8
        R.ebx = ((R.eax >>> 0)) | 0; // 5ceb5f: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5ceb61: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5ceb66: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5ceb69: cmp ebx, eax
        if (!R.cL) { pc = 0x5ceb86; continue; } // 5ceb6b: jge 0x5ceb86
        pc = 0x5ceb6d; continue;
      case 0x5ceb6d:
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5ceb6d: mov eax, dword ptr [0xae2d0c]
        R.ebx = (((R.edi + R.eax + 0xa) | 0)) | 0; // 5ceb72: lea ebx, [edi + eax + 0xa]
        pc = 0x5ceb76; continue;
      case 0x5ceb76:
        R.push(0x5); // 5ceb76: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5ceb78: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ceb7d: mov cl, byte ptr [ebx]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5ceb7f: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5ceb82: add cl, al
        R.m.w8(((R.ebx) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5ceb84: mov byte ptr [ebx], cl
        pc = 0x5ceb86; continue;
      case 0x5ceb86:
        R.logic(R.m.u8(((R.esi + 0x45) | 0) >>> 0) & 0x40, 8); // 5ceb86: test byte ptr [esi + 0x45], 0x40
        if (R.zf) { pc = 0x5cebc6; continue; } // 5ceb8a: je 0x5cebc6
        pc = 0x5ceb8c; continue;
      case 0x5ceb8c:
        R.ecx = (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 5ceb8c: movsx ecx, byte ptr [esi + 0x44]
        R.ecx = (R.add((R.ecx >>> 0), 0xc8, 32)) | 0; // 5ceb90: add ecx, 0xc8
        R.push((R.ecx >>> 0)); // 5ceb96: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5ceb97: call 0x90cfc0
        R.push(0x64); // 5ceb9c: push 0x64
        R.ebx = ((R.eax >>> 0)) | 0; // 5ceb9e: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5ceba0: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5ceba5: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5ceba8: cmp ebx, eax
        if (!R.cL) { pc = 0x5cebc6; continue; } // 5cebaa: jge 0x5cebc6
        pc = 0x5cebac; continue;
      case 0x5cebac:
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5cebac: mov edx, dword ptr [0xae2d0c]
        R.push(0x5); // 5cebb2: push 5
        R.ebx = (((R.edi + R.edx + 0xa) | 0)) | 0; // 5cebb4: lea ebx, [edi + edx + 0xa]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cebb8: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cebbd: mov cl, byte ptr [ebx]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cebbf: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5cebc2: add cl, al
        R.m.w8(((R.ebx) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5cebc4: mov byte ptr [ebx], cl
        pc = 0x5cebc6; continue;
      case 0x5cebc6:
        R.logic(R.m.u8(((R.esi + 0x45) | 0) >>> 0) & 0x80, 8); // 5cebc6: test byte ptr [esi + 0x45], 0x80
        if (R.zf) { pc = 0x5cec05; continue; } // 5cebca: je 0x5cec05
        pc = 0x5cebcc; continue;
      case 0x5cebcc:
        R.eax = (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cebcc: movsx eax, byte ptr [esi + 0x44]
        R.eax = (R.add((R.eax >>> 0), 0xc8, 32)) | 0; // 5cebd0: add eax, 0xc8
        R.push((R.eax >>> 0)); // 5cebd5: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cebd6: call 0x90cfc0
        R.push(0x28); // 5cebdb: push 0x28
        R.ebx = ((R.eax >>> 0)) | 0; // 5cebdd: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cebdf: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5cebe4: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5cebe7: cmp ebx, eax
        if (!R.cL) { pc = 0x5cec05; continue; } // 5cebe9: jge 0x5cec05
        pc = 0x5cebeb; continue;
      case 0x5cebeb:
        R.ecx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5cebeb: mov ecx, dword ptr [0xae2d0c]
        R.push(0x5); // 5cebf1: push 5
        R.ebx = (((R.edi + R.ecx + 0xa) | 0)) | 0; // 5cebf3: lea ebx, [edi + ecx + 0xa]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cebf7: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cebfc: mov cl, byte ptr [ebx]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cebfe: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5cec01: add cl, al
        R.m.w8(((R.ebx) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5cec03: mov byte ptr [ebx], cl
        pc = 0x5cec05; continue;
      case 0x5cec05:
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 5cec05: mov eax, dword ptr [esi + 0x45]
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5cec08: test ah, 1
        if (R.zf) { pc = 0x5cec46; continue; } // 5cec0b: je 0x5cec46
        pc = 0x5cec0d; continue;
      case 0x5cec0d:
        R.edx = (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cec0d: movsx edx, byte ptr [esi + 0x44]
        R.edx = (R.add((R.edx >>> 0), 0xc8, 32)) | 0; // 5cec11: add edx, 0xc8
        R.push((R.edx >>> 0)); // 5cec17: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cec18: call 0x90cfc0
        R.push(0x32); // 5cec1d: push 0x32
        R.ebx = ((R.eax >>> 0)) | 0; // 5cec1f: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cec21: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5cec26: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5cec29: cmp ebx, eax
        if (!R.cL) { pc = 0x5cec46; continue; } // 5cec2b: jge 0x5cec46
        pc = 0x5cec2d; continue;
      case 0x5cec2d:
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5cec2d: mov eax, dword ptr [0xae2d0c]
        R.push(0x5); // 5cec32: push 5
        R.ebx = (((R.edi + R.eax + 0xa) | 0)) | 0; // 5cec34: lea ebx, [edi + eax + 0xa]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cec38: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cec3d: mov cl, byte ptr [ebx]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cec3f: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5cec42: add cl, al
        R.m.w8(((R.ebx) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5cec44: mov byte ptr [ebx], cl
        pc = 0x5cec46; continue;
      case 0x5cec46:
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 5cec46: mov eax, dword ptr [esi + 0x45]
        R.logic(((R.eax >>> 8) & 0xff) & 0x2, 8); // 5cec49: test ah, 2
        if (R.zf) { pc = 0x5cec88; continue; } // 5cec4c: je 0x5cec88
        pc = 0x5cec4e; continue;
      case 0x5cec4e:
        R.ecx = (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cec4e: movsx ecx, byte ptr [esi + 0x44]
        R.ecx = (R.add((R.ecx >>> 0), 0xc8, 32)) | 0; // 5cec52: add ecx, 0xc8
        R.push((R.ecx >>> 0)); // 5cec58: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cec59: call 0x90cfc0
        R.push(0x64); // 5cec5e: push 0x64
        R.ebx = ((R.eax >>> 0)) | 0; // 5cec60: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cec62: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5cec67: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5cec6a: cmp ebx, eax
        if (!R.cL) { pc = 0x5cec88; continue; } // 5cec6c: jge 0x5cec88
        pc = 0x5cec6e; continue;
      case 0x5cec6e:
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5cec6e: mov edx, dword ptr [0xae2d0c]
        R.push(0x5); // 5cec74: push 5
        R.ebx = (((R.edi + R.edx + 0xa) | 0)) | 0; // 5cec76: lea ebx, [edi + edx + 0xa]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cec7a: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cec7f: mov cl, byte ptr [ebx]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cec81: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5cec84: add cl, al
        R.m.w8(((R.ebx) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5cec86: mov byte ptr [ebx], cl
        pc = 0x5cec88; continue;
      case 0x5cec88:
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 5cec88: mov eax, dword ptr [esi + 0x45]
        R.logic(((R.eax >>> 8) & 0xff) & 0x4, 8); // 5cec8b: test ah, 4
        if (R.zf) { pc = 0x5cecc9; continue; } // 5cec8e: je 0x5cecc9
        pc = 0x5cec90; continue;
      case 0x5cec90:
        R.eax = (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cec90: movsx eax, byte ptr [esi + 0x44]
        R.eax = (R.add((R.eax >>> 0), 0xc8, 32)) | 0; // 5cec94: add eax, 0xc8
        R.push((R.eax >>> 0)); // 5cec99: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cec9a: call 0x90cfc0
        R.push(0x14); // 5cec9f: push 0x14
        R.ebx = ((R.eax >>> 0)) | 0; // 5ceca1: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5ceca3: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5ceca8: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5cecab: cmp ebx, eax
        if (!R.cL) { pc = 0x5cecc9; continue; } // 5cecad: jge 0x5cecc9
        pc = 0x5cecaf; continue;
      case 0x5cecaf:
        R.ecx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5cecaf: mov ecx, dword ptr [0xae2d0c]
        R.push(0x5); // 5cecb5: push 5
        R.ebx = (((R.edi + R.ecx + 0xa) | 0)) | 0; // 5cecb7: lea ebx, [edi + ecx + 0xa]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cecbb: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cecc0: mov cl, byte ptr [ebx]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cecc2: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5cecc5: add cl, al
        R.m.w8(((R.ebx) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5cecc7: mov byte ptr [ebx], cl
        pc = 0x5cecc9; continue;
      case 0x5cecc9:
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 5cecc9: mov eax, dword ptr [esi + 0x45]
        R.logic(((R.eax >>> 8) & 0xff) & 0x8, 8); // 5ceccc: test ah, 8
        if (R.zf) { pc = 0x5ced0a; continue; } // 5ceccf: je 0x5ced0a
        pc = 0x5cecd1; continue;
      case 0x5cecd1:
        R.edx = (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cecd1: movsx edx, byte ptr [esi + 0x44]
        R.edx = (R.add((R.edx >>> 0), 0xc8, 32)) | 0; // 5cecd5: add edx, 0xc8
        R.push((R.edx >>> 0)); // 5cecdb: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cecdc: call 0x90cfc0
        R.push(0x14); // 5cece1: push 0x14
        R.ebx = ((R.eax >>> 0)) | 0; // 5cece3: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cece5: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5cecea: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5ceced: cmp ebx, eax
        if (!R.cL) { pc = 0x5ced0a; continue; } // 5cecef: jge 0x5ced0a
        pc = 0x5cecf1; continue;
      case 0x5cecf1:
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5cecf1: mov eax, dword ptr [0xae2d0c]
        R.push(0x5); // 5cecf6: push 5
        R.ebx = (((R.edi + R.eax + 0xa) | 0)) | 0; // 5cecf8: lea ebx, [edi + eax + 0xa]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cecfc: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ced01: mov cl, byte ptr [ebx]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5ced03: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5ced06: add cl, al
        R.m.w8(((R.ebx) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5ced08: mov byte ptr [ebx], cl
        pc = 0x5ced0a; continue;
      case 0x5ced0a:
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 5ced0a: mov eax, dword ptr [esi + 0x45]
        R.logic(((R.eax >>> 8) & 0xff) & 0x10, 8); // 5ced0d: test ah, 0x10
        if (R.zf) { pc = 0x5ced4c; continue; } // 5ced10: je 0x5ced4c
        pc = 0x5ced12; continue;
      case 0x5ced12:
        R.ecx = (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 5ced12: movsx ecx, byte ptr [esi + 0x44]
        R.ecx = (R.add((R.ecx >>> 0), 0xc8, 32)) | 0; // 5ced16: add ecx, 0xc8
        R.push((R.ecx >>> 0)); // 5ced1c: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5ced1d: call 0x90cfc0
        R.push(0x14); // 5ced22: push 0x14
        R.ebx = ((R.eax >>> 0)) | 0; // 5ced24: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5ced26: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5ced2b: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5ced2e: cmp ebx, eax
        if (!R.cL) { pc = 0x5ced4c; continue; } // 5ced30: jge 0x5ced4c
        pc = 0x5ced32; continue;
      case 0x5ced32:
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5ced32: mov edx, dword ptr [0xae2d0c]
        R.push(0x5); // 5ced38: push 5
        R.ebx = (((R.edi + R.edx + 0xa) | 0)) | 0; // 5ced3a: lea ebx, [edi + edx + 0xa]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5ced3e: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ced43: mov cl, byte ptr [ebx]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5ced45: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5ced48: add cl, al
        R.m.w8(((R.ebx) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5ced4a: mov byte ptr [ebx], cl
        pc = 0x5ced4c; continue;
      case 0x5ced4c:
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 5ced4c: mov eax, dword ptr [esi + 0x45]
        R.logic(((R.eax >>> 8) & 0xff) & 0x20, 8); // 5ced4f: test ah, 0x20
        if (R.zf) { pc = 0x5ced90; continue; } // 5ced52: je 0x5ced90
        pc = 0x5ced54; continue;
      case 0x5ced54:
        R.eax = (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 5ced54: movsx eax, byte ptr [esi + 0x44]
        R.eax = (R.add((R.eax >>> 0), 0xc8, 32)) | 0; // 5ced58: add eax, 0xc8
        R.push((R.eax >>> 0)); // 5ced5d: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5ced5e: call 0x90cfc0
        R.push(0x190); // 5ced63: push 0x190
        R.ebx = ((R.eax >>> 0)) | 0; // 5ced68: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5ced6a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5ced6f: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5ced72: cmp ebx, eax
        if (!R.cL) { pc = 0x5ced90; continue; } // 5ced74: jge 0x5ced90
        pc = 0x5ced76; continue;
      case 0x5ced76:
        R.ecx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5ced76: mov ecx, dword ptr [0xae2d0c]
        R.push(0x5); // 5ced7c: push 5
        R.ebx = (((R.edi + R.ecx + 0xa) | 0)) | 0; // 5ced7e: lea ebx, [edi + ecx + 0xa]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5ced82: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ced87: mov cl, byte ptr [ebx]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5ced89: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5ced8c: add cl, al
        R.m.w8(((R.ebx) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5ced8e: mov byte ptr [ebx], cl
        pc = 0x5ced90; continue;
      case 0x5ced90:
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 5ced90: mov eax, dword ptr [esi + 0x45]
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 5ced93: test ah, 0x40
        if (R.zf) { pc = 0x5cedd1; continue; } // 5ced96: je 0x5cedd1
        pc = 0x5ced98; continue;
      case 0x5ced98:
        R.edx = (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 5ced98: movsx edx, byte ptr [esi + 0x44]
        R.edx = (R.add((R.edx >>> 0), 0xc8, 32)) | 0; // 5ced9c: add edx, 0xc8
        R.push((R.edx >>> 0)); // 5ceda2: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5ceda3: call 0x90cfc0
        R.push(0x64); // 5ceda8: push 0x64
        R.ebx = ((R.eax >>> 0)) | 0; // 5cedaa: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cedac: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5cedb1: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5cedb4: cmp ebx, eax
        if (!R.cL) { pc = 0x5cedd1; continue; } // 5cedb6: jge 0x5cedd1
        pc = 0x5cedb8; continue;
      case 0x5cedb8:
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5cedb8: mov eax, dword ptr [0xae2d0c]
        R.push(0x5); // 5cedbd: push 5
        R.ebx = (((R.edi + R.eax + 0xa) | 0)) | 0; // 5cedbf: lea ebx, [edi + eax + 0xa]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cedc3: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cedc8: mov cl, byte ptr [ebx]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cedca: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5cedcd: add cl, al
        R.m.w8(((R.ebx) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5cedcf: mov byte ptr [ebx], cl
        pc = 0x5cedd1; continue;
      case 0x5cedd1:
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 5cedd1: mov eax, dword ptr [esi + 0x45]
        R.logic(((R.eax >>> 8) & 0xff) & 0x80, 8); // 5cedd4: test ah, 0x80
        if (R.zf) { pc = 0x5cee13; continue; } // 5cedd7: je 0x5cee13
        pc = 0x5cedd9; continue;
      case 0x5cedd9:
        R.ecx = (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cedd9: movsx ecx, byte ptr [esi + 0x44]
        R.ecx = (R.add((R.ecx >>> 0), 0xc8, 32)) | 0; // 5ceddd: add ecx, 0xc8
        R.push((R.ecx >>> 0)); // 5cede3: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cede4: call 0x90cfc0
        R.push(0x32); // 5cede9: push 0x32
        R.ebx = ((R.eax >>> 0)) | 0; // 5cedeb: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5ceded: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5cedf2: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5cedf5: cmp ebx, eax
        if (!R.cL) { pc = 0x5cee13; continue; } // 5cedf7: jge 0x5cee13
        pc = 0x5cedf9; continue;
      case 0x5cedf9:
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5cedf9: mov edx, dword ptr [0xae2d0c]
        R.push(0x5); // 5cedff: push 5
        R.ebx = (((R.edi + R.edx + 0xa) | 0)) | 0; // 5cee01: lea ebx, [edi + edx + 0xa]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cee05: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cee0a: mov cl, byte ptr [ebx]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cee0c: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5cee0f: add cl, al
        R.m.w8(((R.ebx) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5cee11: mov byte ptr [ebx], cl
        pc = 0x5cee13; continue;
      case 0x5cee13:
        R.logic(R.m.u32(((R.esi + 0x45) | 0) >>> 0) & 0x10000, 32); // 5cee13: test dword ptr [esi + 0x45], 0x10000
        if (R.zf) { pc = 0x5cee55; continue; } // 5cee1a: je 0x5cee55
        pc = 0x5cee1c; continue;
      case 0x5cee1c:
        R.eax = (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cee1c: movsx eax, byte ptr [esi + 0x44]
        R.eax = (R.add((R.eax >>> 0), 0xc8, 32)) | 0; // 5cee20: add eax, 0xc8
        R.push((R.eax >>> 0)); // 5cee25: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cee26: call 0x90cfc0
        R.push(0xa); // 5cee2b: push 0xa
        R.ebx = ((R.eax >>> 0)) | 0; // 5cee2d: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cee2f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5cee34: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5cee37: cmp ebx, eax
        if (!R.cL) { pc = 0x5cee55; continue; } // 5cee39: jge 0x5cee55
        pc = 0x5cee3b; continue;
      case 0x5cee3b:
        R.ecx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5cee3b: mov ecx, dword ptr [0xae2d0c]
        R.push(0x5); // 5cee41: push 5
        R.ebx = (((R.edi + R.ecx + 0xa) | 0)) | 0; // 5cee43: lea ebx, [edi + ecx + 0xa]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cee47: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cee4c: mov cl, byte ptr [ebx]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cee4e: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5cee51: add cl, al
        R.m.w8(((R.ebx) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5cee53: mov byte ptr [ebx], cl
        pc = 0x5cee55; continue;
      case 0x5cee55:
        R.logic(R.m.u32(((R.esi + 0x45) | 0) >>> 0) & 0x20000, 32); // 5cee55: test dword ptr [esi + 0x45], 0x20000
        if (R.zf) { pc = 0x5ceedd; continue; } // 5cee5c: je 0x5ceedd
        pc = 0x5cee5e; continue;
      case 0x5cee5e:
        R.eax = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 5cee5e: mov eax, dword ptr [esp + 0x5c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cee62: test eax, eax
        if (R.zf) { pc = 0x5ceea4; continue; } // 5cee64: je 0x5ceea4
        pc = 0x5cee66; continue;
      case 0x5cee66:
        R.edx = (R.m.u32(((R.eax + 0x1a) | 0) >>> 0)) | 0; // 5cee66: mov edx, dword ptr [eax + 0x1a]
        R.eax = (R.m.u32(((R.ebp + 0x1a) | 0) >>> 0)) | 0; // 5cee69: mov eax, dword ptr [ebp + 0x1a]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5cee6c: cmp edx, eax
        if (!R.zf) { pc = 0x5ceea4; continue; } // 5cee6e: jne 0x5ceea4
        pc = 0x5cee70; continue;
      case 0x5cee70:
        R.eax = (((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cee70: movsx eax, byte ptr [ebp + 0x59]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cee74: mov cl, byte ptr [esi + 0x44]
        R.eax = (R.add((R.eax >>> 0), 0x28, 32)) | 0; // 5cee77: add eax, 0x28
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5cee7a: movsx ecx, cl
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 5cee7d: lea eax, [eax + eax*4]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5cee80: add eax, ecx
        R.push((R.eax >>> 0)); // 5cee82: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cee83: call 0x90cfc0
        R.push(0x64); // 5cee88: push 0x64
        R.ebx = ((R.eax >>> 0)) | 0; // 5cee8a: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cee8c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5cee91: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5cee94: cmp ebx, eax
        if (!R.cL) { pc = 0x5ceedd; continue; } // 5cee96: jge 0x5ceedd
        pc = 0x5cee98; continue;
      case 0x5cee98:
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5cee98: mov edx, dword ptr [0xae2d0c]
        R.ebx = (((R.edi + R.edx + 0xa) | 0)) | 0; // 5cee9e: lea ebx, [edi + edx + 0xa]
        pc = 0x5ceecd; continue; // 5ceea2: jmp 0x5ceecd
      case 0x5ceea4:
        R.eax = (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 5ceea4: movsx eax, byte ptr [esi + 0x44]
        R.eax = (R.add((R.eax >>> 0), 0xc8, 32)) | 0; // 5ceea8: add eax, 0xc8
        R.push((R.eax >>> 0)); // 5ceead: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5ceeae: call 0x90cfc0
        R.push(0x64); // 5ceeb3: push 0x64
        R.ebx = ((R.eax >>> 0)) | 0; // 5ceeb5: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5ceeb7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5ceebc: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5ceebf: cmp ebx, eax
        if (!R.cL) { pc = 0x5ceedd; continue; } // 5ceec1: jge 0x5ceedd
        pc = 0x5ceec3; continue;
      case 0x5ceec3:
        R.ecx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5ceec3: mov ecx, dword ptr [0xae2d0c]
        R.ebx = (((R.edi + R.ecx + 0xa) | 0)) | 0; // 5ceec9: lea ebx, [edi + ecx + 0xa]
        pc = 0x5ceecd; continue;
      case 0x5ceecd:
        R.push(0x5); // 5ceecd: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5ceecf: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ceed4: mov cl, byte ptr [ebx]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5ceed6: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5ceed9: add cl, al
        R.m.w8(((R.ebx) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5ceedb: mov byte ptr [ebx], cl
        pc = 0x5ceedd; continue;
      case 0x5ceedd:
        R.logic(R.m.u32(((R.esi + 0x45) | 0) >>> 0) & 0x40000, 32); // 5ceedd: test dword ptr [esi + 0x45], 0x40000
        if (R.zf) { pc = 0x5cef1f; continue; } // 5ceee4: je 0x5cef1f
        pc = 0x5ceee6; continue;
      case 0x5ceee6:
        R.edx = (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 5ceee6: movsx edx, byte ptr [esi + 0x44]
        R.edx = (R.add((R.edx >>> 0), 0xc8, 32)) | 0; // 5ceeea: add edx, 0xc8
        R.push((R.edx >>> 0)); // 5ceef0: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5ceef1: call 0x90cfc0
        R.push(0x4b); // 5ceef6: push 0x4b
        R.ebx = ((R.eax >>> 0)) | 0; // 5ceef8: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5ceefa: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5ceeff: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5cef02: cmp ebx, eax
        if (!R.cL) { pc = 0x5cef1f; continue; } // 5cef04: jge 0x5cef1f
        pc = 0x5cef06; continue;
      case 0x5cef06:
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5cef06: mov eax, dword ptr [0xae2d0c]
        R.push(0x5); // 5cef0b: push 5
        R.ebx = (((R.edi + R.eax + 0xa) | 0)) | 0; // 5cef0d: lea ebx, [edi + eax + 0xa]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cef11: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cef16: mov cl, byte ptr [ebx]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cef18: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5cef1b: add cl, al
        R.m.w8(((R.ebx) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5cef1d: mov byte ptr [ebx], cl
        pc = 0x5cef1f; continue;
      case 0x5cef1f:
        R.logic(R.m.u32(((R.esi + 0x45) | 0) >>> 0) & 0x80000, 32); // 5cef1f: test dword ptr [esi + 0x45], 0x80000
        if (R.zf) { pc = 0x5cef62; continue; } // 5cef26: je 0x5cef62
        pc = 0x5cef28; continue;
      case 0x5cef28:
        R.ecx = (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cef28: movsx ecx, byte ptr [esi + 0x44]
        R.ecx = (R.add((R.ecx >>> 0), 0xc8, 32)) | 0; // 5cef2c: add ecx, 0xc8
        R.push((R.ecx >>> 0)); // 5cef32: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cef33: call 0x90cfc0
        R.push(0x4b); // 5cef38: push 0x4b
        R.ebx = ((R.eax >>> 0)) | 0; // 5cef3a: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cef3c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5cef41: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5cef44: cmp ebx, eax
        if (!R.cL) { pc = 0x5cef62; continue; } // 5cef46: jge 0x5cef62
        pc = 0x5cef48; continue;
      case 0x5cef48:
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5cef48: mov edx, dword ptr [0xae2d0c]
        R.push(0x5); // 5cef4e: push 5
        R.ebx = (((R.edi + R.edx + 0xa) | 0)) | 0; // 5cef50: lea ebx, [edi + edx + 0xa]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cef54: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cef59: mov cl, byte ptr [ebx]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cef5b: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5cef5e: add cl, al
        R.m.w8(((R.ebx) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5cef60: mov byte ptr [ebx], cl
        pc = 0x5cef62; continue;
      case 0x5cef62:
        R.logic(R.m.u32(((R.esi + 0x45) | 0) >>> 0) & 0x200000, 32); // 5cef62: test dword ptr [esi + 0x45], 0x200000
        if (R.zf) { pc = 0x5cefa4; continue; } // 5cef69: je 0x5cefa4
        pc = 0x5cef6b; continue;
      case 0x5cef6b:
        R.eax = (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cef6b: movsx eax, byte ptr [esi + 0x44]
        R.eax = (R.add((R.eax >>> 0), 0xc8, 32)) | 0; // 5cef6f: add eax, 0xc8
        R.push((R.eax >>> 0)); // 5cef74: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cef75: call 0x90cfc0
        R.push(0x14); // 5cef7a: push 0x14
        R.ebx = ((R.eax >>> 0)) | 0; // 5cef7c: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cef7e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5cef83: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5cef86: cmp ebx, eax
        if (!R.cL) { pc = 0x5cefa4; continue; } // 5cef88: jge 0x5cefa4
        pc = 0x5cef8a; continue;
      case 0x5cef8a:
        R.ecx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5cef8a: mov ecx, dword ptr [0xae2d0c]
        R.push(0x5); // 5cef90: push 5
        R.ebx = (((R.edi + R.ecx + 0xa) | 0)) | 0; // 5cef92: lea ebx, [edi + ecx + 0xa]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cef96: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cef9b: mov cl, byte ptr [ebx]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cef9d: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5cefa0: add cl, al
        R.m.w8(((R.ebx) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5cefa2: mov byte ptr [ebx], cl
        pc = 0x5cefa4; continue;
      case 0x5cefa4:
        R.logic(R.m.u32(((R.esi + 0x45) | 0) >>> 0) & 0x400000, 32); // 5cefa4: test dword ptr [esi + 0x45], 0x400000
        if (R.zf) { pc = 0x5cefe6; continue; } // 5cefab: je 0x5cefe6
        pc = 0x5cefad; continue;
      case 0x5cefad:
        R.edx = (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cefad: movsx edx, byte ptr [esi + 0x44]
        R.edx = (R.add((R.edx >>> 0), 0xc8, 32)) | 0; // 5cefb1: add edx, 0xc8
        R.push((R.edx >>> 0)); // 5cefb7: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cefb8: call 0x90cfc0
        R.push(0x14); // 5cefbd: push 0x14
        R.ebx = ((R.eax >>> 0)) | 0; // 5cefbf: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cefc1: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5cefc6: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5cefc9: cmp ebx, eax
        if (!R.cL) { pc = 0x5cefe6; continue; } // 5cefcb: jge 0x5cefe6
        pc = 0x5cefcd; continue;
      case 0x5cefcd:
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5cefcd: mov eax, dword ptr [0xae2d0c]
        R.push(0x5); // 5cefd2: push 5
        R.ebx = (((R.edi + R.eax + 0xa) | 0)) | 0; // 5cefd4: lea ebx, [edi + eax + 0xa]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cefd8: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cefdd: mov cl, byte ptr [ebx]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cefdf: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5cefe2: add cl, al
        R.m.w8(((R.ebx) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5cefe4: mov byte ptr [ebx], cl
        pc = 0x5cefe6; continue;
      case 0x5cefe6:
        R.ecx = ((R.esi >>> 0)) | 0; // 5cefe6: mov ecx, esi
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 5cefe8: call 0x8676f0
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 5cefed: test al, 8
        if (R.zf) { pc = 0x5cf02b; continue; } // 5cefef: je 0x5cf02b
        pc = 0x5ceff1; continue;
      case 0x5ceff1:
        R.ecx = (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 5ceff1: movsx ecx, byte ptr [esi + 0x44]
        R.ecx = (R.add((R.ecx >>> 0), 0xc8, 32)) | 0; // 5ceff5: add ecx, 0xc8
        R.push((R.ecx >>> 0)); // 5ceffb: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5ceffc: call 0x90cfc0
        R.push(0x14); // 5cf001: push 0x14
        R.ebx = ((R.eax >>> 0)) | 0; // 5cf003: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cf005: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5cf00a: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5cf00d: cmp ebx, eax
        if (!R.cL) { pc = 0x5cf02b; continue; } // 5cf00f: jge 0x5cf02b
        pc = 0x5cf011; continue;
      case 0x5cf011:
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5cf011: mov edx, dword ptr [0xae2d0c]
        R.push(0x5); // 5cf017: push 5
        R.ebx = (((R.edi + R.edx + 0xa) | 0)) | 0; // 5cf019: lea ebx, [edi + edx + 0xa]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cf01d: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cf022: mov cl, byte ptr [ebx]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cf024: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5cf027: add cl, al
        R.m.w8(((R.ebx) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5cf029: mov byte ptr [ebx], cl
        pc = 0x5cf02b; continue;
      case 0x5cf02b:
        R.ecx = ((R.esi >>> 0)) | 0; // 5cf02b: mov ecx, esi
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 5cf02d: call 0x8676f0
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 5cf032: test al, 0x20
        if (R.zf) { pc = 0x5cf06f; continue; } // 5cf034: je 0x5cf06f
        pc = 0x5cf036; continue;
      case 0x5cf036:
        R.eax = (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cf036: movsx eax, byte ptr [esi + 0x44]
        R.eax = (R.add((R.eax >>> 0), 0xc8, 32)) | 0; // 5cf03a: add eax, 0xc8
        R.push((R.eax >>> 0)); // 5cf03f: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cf040: call 0x90cfc0
        R.push(0xa); // 5cf045: push 0xa
        R.ebx = ((R.eax >>> 0)) | 0; // 5cf047: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cf049: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5cf04e: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5cf051: cmp ebx, eax
        if (!R.cL) { pc = 0x5cf06f; continue; } // 5cf053: jge 0x5cf06f
        pc = 0x5cf055; continue;
      case 0x5cf055:
        R.ecx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5cf055: mov ecx, dword ptr [0xae2d0c]
        R.push(0x5); // 5cf05b: push 5
        R.ebx = (((R.edi + R.ecx + 0xa) | 0)) | 0; // 5cf05d: lea ebx, [edi + ecx + 0xa]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cf061: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cf066: mov cl, byte ptr [ebx]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cf068: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5cf06b: add cl, al
        R.m.w8(((R.ebx) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5cf06d: mov byte ptr [ebx], cl
        pc = 0x5cf06f; continue;
      case 0x5cf06f:
        R.logic(R.m.u32(((R.esi + 0x45) | 0) >>> 0) & 0x1000000, 32); // 5cf06f: test dword ptr [esi + 0x45], 0x1000000
        if (R.zf) { pc = 0x5cf0b1; continue; } // 5cf076: je 0x5cf0b1
        pc = 0x5cf078; continue;
      case 0x5cf078:
        R.edx = (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cf078: movsx edx, byte ptr [esi + 0x44]
        R.edx = (R.add((R.edx >>> 0), 0xc8, 32)) | 0; // 5cf07c: add edx, 0xc8
        R.push((R.edx >>> 0)); // 5cf082: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cf083: call 0x90cfc0
        R.push(0x14); // 5cf088: push 0x14
        R.ebx = ((R.eax >>> 0)) | 0; // 5cf08a: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cf08c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5cf091: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5cf094: cmp ebx, eax
        if (!R.cL) { pc = 0x5cf0b1; continue; } // 5cf096: jge 0x5cf0b1
        pc = 0x5cf098; continue;
      case 0x5cf098:
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5cf098: mov eax, dword ptr [0xae2d0c]
        R.push(0x5); // 5cf09d: push 5
        R.ebx = (((R.edi + R.eax + 0xa) | 0)) | 0; // 5cf09f: lea ebx, [edi + eax + 0xa]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cf0a3: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cf0a8: mov cl, byte ptr [ebx]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cf0aa: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5cf0ad: add cl, al
        R.m.w8(((R.ebx) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5cf0af: mov byte ptr [ebx], cl
        pc = 0x5cf0b1; continue;
      case 0x5cf0b1:
        R.logic(R.m.u32(((R.esi + 0x45) | 0) >>> 0) & 0x800000, 32); // 5cf0b1: test dword ptr [esi + 0x45], 0x800000
        if (R.zf) { pc = 0x5cf106; continue; } // 5cf0b8: je 0x5cf106
        pc = 0x5cf0ba; continue;
      case 0x5cf0ba:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 5cf0ba: mov ecx, dword ptr [0xde1f54]
        R.push(0x0); // 5cf0c0: push 0
        R.push((R.ebp >>> 0)); // 5cf0c2: push ebp
        R.call(0x8cca10, { n: 2, thisEcx: true, calleeClean: true }); // 5cf0c3: call 0x8cca10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cf0c8: test eax, eax
        if (!R.zf) { pc = 0x5cf106; continue; } // 5cf0ca: jne 0x5cf106
        pc = 0x5cf0cc; continue;
      case 0x5cf0cc:
        R.ecx = (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cf0cc: movsx ecx, byte ptr [esi + 0x44]
        R.ecx = (R.add((R.ecx >>> 0), 0xc8, 32)) | 0; // 5cf0d0: add ecx, 0xc8
        R.push((R.ecx >>> 0)); // 5cf0d6: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cf0d7: call 0x90cfc0
        R.push(0x64); // 5cf0dc: push 0x64
        R.ebx = ((R.eax >>> 0)) | 0; // 5cf0de: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cf0e0: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5cf0e5: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5cf0e8: cmp ebx, eax
        if (!R.cL) { pc = 0x5cf106; continue; } // 5cf0ea: jge 0x5cf106
        pc = 0x5cf0ec; continue;
      case 0x5cf0ec:
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5cf0ec: mov edx, dword ptr [0xae2d0c]
        R.push(0x5); // 5cf0f2: push 5
        R.edi = (((R.edi + R.edx + 0xa) | 0)) | 0; // 5cf0f4: lea edi, [edi + edx + 0xa]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cf0f8: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cf0fd: mov cl, byte ptr [edi]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cf0ff: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5cf102: add cl, al
        R.m.w8(((R.edi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5cf104: mov byte ptr [edi], cl
        pc = 0x5cf106; continue;
      case 0x5cf106:
        R.sub(R.m.u8(((R.ebp + 0x3d) | 0) >>> 0), 0xb, 8); // 5cf106: cmp byte ptr [ebp + 0x3d], 0xb
        if (!R.zf) { pc = 0x5cf391; continue; } // 5cf10a: jne 0x5cf391
        pc = 0x5cf110; continue;
      case 0x5cf110:
        R.eax = (((R.m.u16(((R.esp + 0x20) | 0) >>> 0)) << 16 >> 16)) | 0; // 5cf110: movsx eax, word ptr [esp + 0x20]
        R.push((R.eax >>> 0)); // 5cf115: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cf116: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cf11b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cf11e: test eax, eax
        if (!R.zf) { pc = 0x5cf391; continue; } // 5cf120: jne 0x5cf391
        pc = 0x5cf126; continue;
      case 0x5cf126:
        R.ecx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5cf126: mov ecx, dword ptr [0xae2d0c]
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5cf12c: mov edx, dword ptr [esp + 0x28]
        R.push(0x8); // 5cf130: push 8
        R.ebx = (((R.edx + R.ecx + 0xa) | 0)) | 0; // 5cf132: lea ebx, [edx + ecx + 0xa]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cf136: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cf13b: mov cl, byte ptr [ebx]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cf13d: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5cf140: add cl, al
        R.m.w8(((R.ebx) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5cf142: mov byte ptr [ebx], cl
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5cf144: mov eax, dword ptr [ebp + 0x61]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 5cf147: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 5cf14d: push 0x40d00000
        R.push(0x1); // 5cf152: push 1
        R.push(0x6); // 5cf154: push 6
        R.push((R.eax >>> 0)); // 5cf156: push eax
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 5cf157: call 0x7c1e30
        R.ecx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5cf15c: mov ecx, dword ptr [ebp + 0x61]
        R.push(0x40d00000); // 5cf15f: push 0x40d00000
        R.m.wf32(((R.esp + 0x34) | 0) >>> 0, R.st[0]); R.fpop(); // 5cf164: fstp dword ptr [esp + 0x34]
        R.push(0x11); // 5cf168: push 0x11
        R.push(0x6); // 5cf16a: push 6
        R.push((R.ecx >>> 0)); // 5cf16c: push ecx
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 5cf16d: mov ecx, dword ptr [0xb74350]
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 5cf173: call 0x7c1e30
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5cf178: mov edi, dword ptr [esp + 0x1c]
        R.m.wf32(((R.esp + 0x2c) | 0) >>> 0, R.st[0]); R.fpop(); // 5cf17c: fstp dword ptr [esp + 0x2c]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5cf180: test edi, edi
        if (R.zf) { pc = 0x5cf391; continue; } // 5cf182: je 0x5cf391
        pc = 0x5cf188; continue;
      case 0x5cf188:
        R.eax = (R.m.u32(((R.edi + 0xbf) | 0) >>> 0)) | 0; // 5cf188: mov eax, dword ptr [edi + 0xbf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cf18e: test eax, eax
        if (R.zf) { pc = 0x5cf206; continue; } // 5cf190: je 0x5cf206
        pc = 0x5cf192; continue;
      case 0x5cf192:
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 5cf192: mov ecx, dword ptr [eax + 0x69]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5cf195: test ecx, ecx
        if (R.zf) { pc = 0x5cf206; continue; } // 5cf197: je 0x5cf206
        pc = 0x5cf199; continue;
      case 0x5cf199:
        R.fpush(R.f32(((R.esp + 0x30) | 0))); // 5cf199: fld dword ptr [esp + 0x30]
        R.edx = ((R.eax >>> 0)) | 0; // 5cf19d: mov edx, eax
        R.eax = (R.m.u32(((R.edx + 0x69) | 0) >>> 0)) | 0; // 5cf19f: mov eax, dword ptr [edx + 0x69]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 5cf1a2: mov dword ptr [esp + 0x34], eax
        R.ebx = ((R.ebx & 0xffff0000) | (((((R.m.u8(((R.eax + 0x1d) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5cf1a6: movsx bx, byte ptr [eax + 0x1d]
        R.ftol(); // 5cf1ab: call 0x945640
        R.push((R.eax >>> 0)); // 5cf1b0: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cf1b1: call 0x90cfc0
        R.ecx = (((R.ebx + 0xa) | 0)) | 0; // 5cf1b6: lea ecx, [ebx + 0xa]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cf1b9: add esp, 4
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5cf1bc: movsx edx, cx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5cf1bf: cmp eax, edx
        if (R.cLE) { pc = 0x5cf206; continue; } // 5cf1c1: jle 0x5cf206
        pc = 0x5cf1c3; continue;
      case 0x5cf1c3:
        R.fpush(R.f32(((R.esp + 0x2c) | 0))); // 5cf1c3: fld dword ptr [esp + 0x2c]
        R.fcom(R.st[0], 6.65); R.fpop(); // 5cf1c7: fcomp qword ptr [0x96b030]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5cf1cd: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5cf1cf: test ah, 1
        if (R.zf) { pc = 0x5cf206; continue; } // 5cf1d2: je 0x5cf206
        pc = 0x5cf1d4; continue;
      case 0x5cf1d4:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5cf1d4: mov eax, dword ptr [esp + 0x34]
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.eax + 0x16) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5cf1d8: movsx cx, byte ptr [eax + 0x16]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 5cf1dd: shl ecx, 1
        R.ebx = (R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5cf1df: sub ebx, ecx
        R.ebx = (R.add((R.ebx >>> 0), 0x2d, 32)) | 0; // 5cf1e1: add ebx, 0x2d
        R.edx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5cf1e4: movsx edx, bx
        R.push((R.edx >>> 0)); // 5cf1e7: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cf1e8: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cf1ed: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cf1f0: test eax, eax
        if (!R.zf) { pc = 0x5cf206; continue; } // 5cf1f2: jne 0x5cf206
        pc = 0x5cf1f4; continue;
      case 0x5cf1f4:
        R.eax = (R.m.u32(((R.edi + 0xbf) | 0) >>> 0)) | 0; // 5cf1f4: mov eax, dword ptr [edi + 0xbf]
        R.push(0x1); // 5cf1fa: push 1
        R.push((R.ebp >>> 0)); // 5cf1fc: push ebp
        R.push((R.eax >>> 0)); // 5cf1fd: push eax
        R.call(0x547af0, { n: 3, thisEcx: false, calleeClean: false }); // 5cf1fe: call 0x547af0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5cf203: add esp, 0xc
        pc = 0x5cf206; continue;
      case 0x5cf206:
        R.push(0x0); // 5cf206: push 0
        R.push(0x0); // 5cf208: push 0
        R.push(0x1); // 5cf20a: push 1
        R.push(0x0); // 5cf20c: push 0
        R.push((R.edi >>> 0)); // 5cf20e: push edi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 5cf20f: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5cf214: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cf217: test eax, eax
        if (R.zf) { pc = 0x5cf391; continue; } // 5cf219: je 0x5cf391
        pc = 0x5cf21f; continue;
      case 0x5cf21f:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 5cf21f: mov ecx, dword ptr [0xb63d28]
        R.push((R.ebp >>> 0)); // 5cf225: push ebp
        R.call(0x62c400, { n: 1, thisEcx: true, calleeClean: true }); // 5cf226: call 0x62c400
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 5cf22b: cmp al, 2
        if (R.zf) { pc = 0x5cf391; continue; } // 5cf22d: je 0x5cf391
        pc = 0x5cf233; continue;
      case 0x5cf233:
        R.sub((R.edi >>> 0), R.m.u32(((R.ebp + 0x39) | 0) >>> 0), 32); // 5cf233: cmp edi, dword ptr [ebp + 0x39]
        if (!R.zf) { pc = 0x5cf391; continue; } // 5cf236: jne 0x5cf391
        pc = 0x5cf23c; continue;
      case 0x5cf23c:
        R.eax = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 5cf23c: movsx eax, word ptr [0xae2c90]
        R.edx = R.eax < 0 ? -1 : 0; // 5cf243: cdq 
        R.ecx = (0xe) | 0; // 5cf244: mov ecx, 0xe
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5cf249: idiv ecx
        R.edx = (R.add((R.edx >>> 0), R.m.u32(((R.ebp) | 0) >>> 0), 32)) | 0; // 5cf24b: add edx, dword ptr [ebp]
        if (!R.zf) { pc = 0x5cf391; continue; } // 5cf24e: jne 0x5cf391
        pc = 0x5cf254; continue;
      case 0x5cf254:
        R.ecx = (R.m.u32(((0xad9c6c) | 0) >>> 0)) | 0; // 5cf254: mov ecx, dword ptr [0xad9c6c]
        R.push(0x0); // 5cf25a: push 0
        R.push((R.ebp >>> 0)); // 5cf25c: push ebp
        R.call(0x418f60, { n: 2, thisEcx: true, calleeClean: true }); // 5cf25d: call 0x418f60
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5cf262: test al, al
        if (!R.zf) { pc = 0x5cf391; continue; } // 5cf264: jne 0x5cf391
        pc = 0x5cf26a; continue;
      case 0x5cf26a:
        R.push(0x0); // 5cf26a: push 0
        R.push((R.ebp >>> 0)); // 5cf26c: push ebp
        R.call(0x544520, { n: 2, thisEcx: false, calleeClean: false }); // 5cf26d: call 0x544520
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5cf272: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cf275: test eax, eax
        if (!R.zf) { pc = 0x5cf391; continue; } // 5cf277: jne 0x5cf391
        pc = 0x5cf27d; continue;
      case 0x5cf27d:
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5cf27d: mov edx, dword ptr [0xae2d0c]
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5cf283: mov eax, dword ptr [esp + 0x28]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5cf287: xor ebx, ebx
        R.push(0xb); // 5cf289: push 0xb
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx + 0xa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cf28b: mov bl, byte ptr [eax + edx + 0xa]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.ebx >>> 0)); // 5cf28f: mov dword ptr [esp + 0x38], ebx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cf293: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cf298: add esp, 4
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5cf29b: cmp ebx, eax
        if (R.cLE) { pc = 0x5cf391; continue; } // 5cf29d: jle 0x5cf391
        pc = 0x5cf2a3; continue;
      case 0x5cf2a3:
        R.fpush(R.f32(((R.esp + 0x30) | 0))); // 5cf2a3: fld dword ptr [esp + 0x30]
        R.fcom(R.st[0], 1.0); R.fpop(); // 5cf2a7: fcomp dword ptr [0x968e70]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5cf2ad: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 5cf2af: test ah, 0x41
        if (!R.zf) { pc = 0x5cf391; continue; } // 5cf2b2: jne 0x5cf391
        pc = 0x5cf2b8; continue;
      case 0x5cf2b8:
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 5cf2b8: mov ecx, dword ptr [0xb74350]
        R.fpush(R.f64(((R.ecx + 0x18) | 0))); // 5cf2be: fld qword ptr [ecx + 0x18]
        R.fcom(R.st[0], 0.0); R.fpop(); // 5cf2c1: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5cf2c7: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 5cf2c9: test ah, 0x40
        if (!R.zf) { pc = 0x5cf2d6; continue; } // 5cf2cc: jne 0x5cf2d6
        pc = 0x5cf2ce; continue;
      case 0x5cf2ce:
        R.fpush(R.f64(((R.ecx + 0x10) | 0))); // 5cf2ce: fld qword ptr [ecx + 0x10]
        R.st[0] = R.st[0] / R.f64(((R.ecx + 0x18) | 0)); // 5cf2d1: fdiv qword ptr [ecx + 0x18]
        pc = 0x5cf2dc; continue; // 5cf2d4: jmp 0x5cf2dc
      case 0x5cf2d6:
        R.fpush(6.8); // 5cf2d6: fld qword ptr [0x968998]
        pc = 0x5cf2dc; continue;
      case 0x5cf2dc:
        R.fpush(R.f32(((R.esp + 0x2c) | 0))); // 5cf2dc: fld dword ptr [esp + 0x2c]
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 5cf2e0: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.013333333333333334; // 5cf2e4: fmul qword ptr [0x968ef8]
        R.st[0] = R.st[0] + R.st[2]; // 5cf2ea: fadd st(2)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 5cf2ec: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5cf2ee: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 5cf2f0: test ah, 0x41
        R.fpop(); // 5cf2f3: fstp st(0)
        if (!R.zf) { pc = 0x5cf391; continue; } // 5cf2f5: jne 0x5cf391
        pc = 0x5cf2fb; continue;
      case 0x5cf2fb:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5cf2fb: test esi, esi
        if (R.zf) { pc = 0x5cf391; continue; } // 5cf2fd: je 0x5cf391
        pc = 0x5cf303; continue;
      case 0x5cf303:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cf303: mov al, byte ptr [esi + 0x3d]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5cf306: test al, al
        if (R.cLE) { pc = 0x5cf391; continue; } // 5cf308: jle 0x5cf391
        pc = 0x5cf30e; continue;
      case 0x5cf30e:
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5cf30e: mov eax, dword ptr [ebp + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cf311: test eax, eax
        if (R.zf) { pc = 0x5cf391; continue; } // 5cf313: je 0x5cf391
        pc = 0x5cf315; continue;
      case 0x5cf315:
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), 0xabe, 16); // 5cf315: cmp word ptr [eax + 0xb], 0xabe
        if (R.cLE) { pc = 0x5cf391; continue; } // 5cf31b: jle 0x5cf391
        pc = 0x5cf31d; continue;
      case 0x5cf31d:
        R.eax = (R.m.u32(((R.edi + 0xd3) | 0) >>> 0)) | 0; // 5cf31d: mov eax, dword ptr [edi + 0xd3]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cf323: test eax, eax
        if (R.zf) { pc = 0x5cf391; continue; } // 5cf325: je 0x5cf391
        pc = 0x5cf327; continue;
      case 0x5cf327:
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 5cf327: mov eax, dword ptr [eax + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cf32a: test eax, eax
        if (R.zf) { pc = 0x5cf391; continue; } // 5cf32c: je 0x5cf391
        pc = 0x5cf32e; continue;
      case 0x5cf32e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cf32e: mov cl, byte ptr [eax + 0x17]
        R.push((R.ecx >>> 0)); // 5cf331: push ecx
        R.push((R.eax >>> 0)); // 5cf332: push eax
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 5cf333: call 0x544410
        R.push(0x19); // 5cf338: push 0x19
        R.ebx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5cf33a: movsx ebx, al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cf33d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5cf342: add esp, 0xc
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5cf345: cmp ebx, eax
        if (R.cLE) { pc = 0x5cf391; continue; } // 5cf347: jle 0x5cf391
        pc = 0x5cf349; continue;
      case 0x5cf349:
        R.push(0x190); // 5cf349: push 0x190
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cf34e: call 0x90cfc0
        R.edx = (R.m.u32(((R.edi + 0xd3) | 0) >>> 0)) | 0; // 5cf353: mov edx, dword ptr [edi + 0xd3]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cf359: add esp, 4
        R.ecx = (R.m.u32(((R.edx + 0x69) | 0) >>> 0)) | 0; // 5cf35c: mov ecx, dword ptr [edx + 0x69]
        R.edx = (((R.m.u16(((R.ecx + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 5cf35f: movsx edx, word ptr [ecx + 4]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5cf363: cmp edx, eax
        if (R.cLE) { pc = 0x5cf391; continue; } // 5cf365: jle 0x5cf391
        pc = 0x5cf367; continue;
      case 0x5cf367:
        R.ecx = (R.m.u32(((0xde1f44) | 0) >>> 0)) | 0; // 5cf367: mov ecx, dword ptr [0xde1f44]
        R.push((R.ebp >>> 0)); // 5cf36d: push ebp
        R.call(0x8b39f0, { n: 1, thisEcx: true, calleeClean: true }); // 5cf36e: call 0x8b39f0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cf373: test eax, eax
        if (R.zf) { pc = 0x5cf391; continue; } // 5cf375: je 0x5cf391
        pc = 0x5cf377; continue;
      case 0x5cf377:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cf377: mov cl, byte ptr [eax + 0x15]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5cf37a: test cl, cl
        if (R.zf) { pc = 0x5cf391; continue; } // 5cf37c: je 0x5cf391
        pc = 0x5cf37e; continue;
      case 0x5cf37e:
        R.eax = (R.m.u32(((R.edi + 0xd3) | 0) >>> 0)) | 0; // 5cf37e: mov eax, dword ptr [edi + 0xd3]
        R.push(0x0); // 5cf384: push 0
        R.push((R.edi >>> 0)); // 5cf386: push edi
        R.push((R.eax >>> 0)); // 5cf387: push eax
        R.push((R.ebp >>> 0)); // 5cf388: push ebp
        R.call(0x588cd0, { n: 4, thisEcx: false, calleeClean: false }); // 5cf389: call 0x588cd0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5cf38e: add esp, 0x10
        pc = 0x5cf391; continue;
      case 0x5cf391:
        R.ecx = (R.m.u32(((0xae2a30) | 0) >>> 0)) | 0; // 5cf391: mov ecx, dword ptr [0xae2a30]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5cf397: test ecx, ecx
        if (R.zf) { pc = 0x5cf410; continue; } // 5cf399: je 0x5cf410
        pc = 0x5cf39b; continue;
      case 0x5cf39b:
        R.push(0x0); // 5cf39b: push 0
        R.push((R.ebp >>> 0)); // 5cf39d: push ebp
        R.call(0x569e30, { n: 2, thisEcx: true, calleeClean: true }); // 5cf39e: call 0x569e30
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5cf3a3: test al, al
        if (R.zf) { pc = 0x5cf410; continue; } // 5cf3a5: je 0x5cf410
        pc = 0x5cf3a7; continue;
      case 0x5cf3a7:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5cf3a7: mov edi, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((0xae2a30) | 0) >>> 0)) | 0; // 5cf3ab: mov ecx, dword ptr [0xae2a30]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5cf3b1: test edi, edi
        R.push((R.ebp >>> 0)); // 5cf3b3: push ebp
        if (!R.zf) { pc = 0x5cf3bd; continue; } // 5cf3b4: jne 0x5cf3bd
        pc = 0x5cf3b6; continue;
      case 0x5cf3b6:
        R.call(0x56a090, { n: 1, thisEcx: true, calleeClean: true }); // 5cf3b6: call 0x56a090
        pc = 0x5cf410; continue; // 5cf3bb: jmp 0x5cf410
      case 0x5cf3bd:
        R.call(0x56a030, { n: 1, thisEcx: true, calleeClean: true }); // 5cf3bd: call 0x56a030
        R.sub(R.m.u32(((R.edi) | 0) >>> 0), (R.eax >>> 0), 32); // 5cf3c2: cmp dword ptr [edi], eax
        if (R.zf) { pc = 0x5cf3d4; continue; } // 5cf3c4: je 0x5cf3d4
        pc = 0x5cf3c6; continue;
      case 0x5cf3c6:
        R.ecx = (R.m.u32(((0xae2a30) | 0) >>> 0)) | 0; // 5cf3c6: mov ecx, dword ptr [0xae2a30]
        R.push((R.ebp >>> 0)); // 5cf3cc: push ebp
        R.call(0x56a090, { n: 1, thisEcx: true, calleeClean: true }); // 5cf3cd: call 0x56a090
        pc = 0x5cf410; continue; // 5cf3d2: jmp 0x5cf410
      case 0x5cf3d4:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5cf3d4: test esi, esi
        if (R.zf) { pc = 0x5cf410; continue; } // 5cf3d6: je 0x5cf410
        pc = 0x5cf3d8; continue;
      case 0x5cf3d8:
        R.ecx = ((R.esi >>> 0)) | 0; // 5cf3d8: mov ecx, esi
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 5cf3da: call 0x8676f0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cf3df: test eax, eax
        if (!R.zf) { pc = 0x5cf410; continue; } // 5cf3e1: jne 0x5cf410
        pc = 0x5cf3e3; continue;
      case 0x5cf3e3:
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 5cf3e3: mov eax, dword ptr [esi + 0x45]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cf3e6: test eax, eax
        if (!R.zf) { pc = 0x5cf410; continue; } // 5cf3e8: jne 0x5cf410
        pc = 0x5cf3ea; continue;
      case 0x5cf3ea:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cf3ea: mov al, byte ptr [esi + 0x44]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5cf3ed: test al, al
        if (R.cLE) { pc = 0x5cf410; continue; } // 5cf3ef: jle 0x5cf410
        pc = 0x5cf3f1; continue;
      case 0x5cf3f1:
        R.ecx = (R.m.u32(((0xae2a30) | 0) >>> 0)) | 0; // 5cf3f1: mov ecx, dword ptr [0xae2a30]
        R.push((R.ebp >>> 0)); // 5cf3f7: push ebp
        R.call(0x56a090, { n: 1, thisEcx: true, calleeClean: true }); // 5cf3f8: call 0x56a090
        R.ecx = (R.m.u32(((0xae2a30) | 0) >>> 0)) | 0; // 5cf3fd: mov ecx, dword ptr [0xae2a30]
        R.push(0x0); // 5cf403: push 0
        R.push(0x0); // 5cf405: push 0
        R.push(0x3); // 5cf407: push 3
        R.push((R.edi >>> 0)); // 5cf409: push edi
        R.push((R.ebp >>> 0)); // 5cf40a: push ebp
        R.call(0x56a3b0, { n: 5, thisEcx: false, calleeClean: true }); // 5cf40b: call 0x56a3b0
        pc = 0x5cf410; continue;
      case 0x5cf410:
        R.ebx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5cf410: mov ebx, dword ptr [esp + 0x28]
        R.ecx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5cf414: mov ecx, dword ptr [0xae2d0c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + R.ecx + 0xa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cf41a: mov al, byte ptr [ebx + ecx + 0xa]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5cf41e: test al, al
        if (R.zf) { pc = 0x5cf485; continue; } // 5cf420: je 0x5cf485
        pc = 0x5cf422; continue;
      case 0x5cf422:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 5cf422: mov ecx, dword ptr [0xb63d28]
        R.push((R.ebp >>> 0)); // 5cf428: push ebp
        R.call(0x62c400, { n: 1, thisEcx: true, calleeClean: true }); // 5cf429: call 0x62c400
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 5cf42e: cmp al, 2
        if (R.zf) { pc = 0x5cf485; continue; } // 5cf430: je 0x5cf485
        pc = 0x5cf432; continue;
      case 0x5cf432:
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5cf432: mov edx, dword ptr [esp + 0x40]
        R.eax = (((R.m.u8(((R.edx + 0x45) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cf436: movsx eax, byte ptr [edx + 0x45]
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 5cf43a: add eax, 5
        R.push((R.eax >>> 0)); // 5cf43d: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cf43e: call 0x90cfc0
        R.push(0x28); // 5cf443: push 0x28
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5cf445: movsx edi, al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cf448: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5cf44d: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 5cf450: cmp edi, eax
        if (R.cLE) { pc = 0x5cf485; continue; } // 5cf452: jle 0x5cf485
        pc = 0x5cf454; continue;
      case 0x5cf454:
        R.eax = (0x66666667) | 0; // 5cf454: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.edi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5cf459: imul edi
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 5cf45b: sar edx, 1
        R.ecx = ((R.edx >>> 0)) | 0; // 5cf45d: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 5cf45f: shr ecx, 0x1f
        R.edx = (((R.edx + R.ecx + 0x2) | 0)) | 0; // 5cf462: lea edx, [edx + ecx + 2]
        R.push((R.edx >>> 0)); // 5cf466: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cf467: call 0x90cfc0
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5cf46c: mov edx, dword ptr [0xae2d0c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cf472: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + R.edx + 0xa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cf475: mov cl, byte ptr [ebx + edx + 0xa]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 5cf479: cmp al, cl
        if (R.cBE) { pc = 0x5cf47f; continue; } // 5cf47b: jbe 0x5cf47f
        pc = 0x5cf47d; continue;
      case 0x5cf47d:
        R.eax = ((R.eax & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5cf47d: mov al, cl
        pc = 0x5cf47f; continue;
      case 0x5cf47f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5cf47f: sub cl, al
        R.m.w8(((R.ebx + R.edx + 0xa) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5cf481: mov byte ptr [ebx + edx + 0xa], cl
        pc = 0x5cf485; continue;
      case 0x5cf485:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5cf485: test esi, esi
        if (R.zf) { pc = 0x5cf4c8; continue; } // 5cf487: je 0x5cf4c8
        pc = 0x5cf489; continue;
      case 0x5cf489:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5cf489: mov edi, dword ptr [esp + 0x1c]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5cf48d: test edi, edi
        if (R.zf) { pc = 0x5cf4c8; continue; } // 5cf48f: je 0x5cf4c8
        pc = 0x5cf491; continue;
      case 0x5cf491:
        R.logic(R.m.u8(((R.esi + 0x4e) | 0) >>> 0) & 0x8, 8); // 5cf491: test byte ptr [esi + 0x4e], 8
        if (R.zf) { pc = 0x5cf4c8; continue; } // 5cf495: je 0x5cf4c8
        pc = 0x5cf497; continue;
      case 0x5cf497:
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 5cf497: mov eax, dword ptr [esi + 0x45]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cf49a: test eax, eax
        if (!R.zf) { pc = 0x5cf4c8; continue; } // 5cf49c: jne 0x5cf4c8
        pc = 0x5cf49e; continue;
      case 0x5cf49e:
        R.ecx = ((R.esi >>> 0)) | 0; // 5cf49e: mov ecx, esi
        R.call(0x866f60, { n: 0, thisEcx: true, calleeClean: false }); // 5cf4a0: call 0x866f60
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cf4a5: test eax, eax
        if (!R.zf) { pc = 0x5cf4c8; continue; } // 5cf4a7: jne 0x5cf4c8
        pc = 0x5cf4a9; continue;
      case 0x5cf4a9:
        R.push((R.eax >>> 0)); // 5cf4a9: push eax
        R.push((R.eax >>> 0)); // 5cf4aa: push eax
        R.push(0x1); // 5cf4ab: push 1
        R.push((R.eax >>> 0)); // 5cf4ad: push eax
        R.push((R.edi >>> 0)); // 5cf4ae: push edi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 5cf4af: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5cf4b4: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cf4b7: test eax, eax
        if (!R.zf) { pc = 0x5cf4c8; continue; } // 5cf4b9: jne 0x5cf4c8
        pc = 0x5cf4bb; continue;
      case 0x5cf4bb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cf4bb: mov al, byte ptr [esi + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf0, 8)) & 0xff) << 0)) | 0; // 5cf4be: and al, 0xf0
        R.sub(((R.eax >>> 0) & 0xff), 0x70, 8); // 5cf4c0: cmp al, 0x70
        if (R.zf) { pc = 0x5cf4c8; continue; } // 5cf4c2: je 0x5cf4c8
        pc = 0x5cf4c4; continue;
      case 0x5cf4c4:
        R.m.w8(((R.esi + 0x4e) | 0) >>> 0, R.logic(R.m.u8(((R.esi + 0x4e) | 0) >>> 0) & 0xf7, 8)); // 5cf4c4: and byte ptr [esi + 0x4e], 0xf7
        pc = 0x5cf4c8; continue;
      case 0x5cf4c8:
        R.push(0xa); // 5cf4c8: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cf4ca: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cf4cf: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cf4d2: test eax, eax
        if (!R.zf) { pc = 0x5cf578; continue; } // 5cf4d4: jne 0x5cf578
        pc = 0x5cf4da; continue;
      case 0x5cf4da:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5cf4da: mov edi, dword ptr [esp + 0x1c]
        R.ebx = ((R.ebx & 0xffffff00) | (((0xa) & 0xff) << 0)) | 0; // 5cf4de: mov bl, 0xa
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5cf4e0: test edi, edi
        if (R.zf) { pc = 0x5cf52c; continue; } // 5cf4e2: je 0x5cf52c
        pc = 0x5cf4e4; continue;
      case 0x5cf4e4:
        R.eax = (R.m.u32(((R.edi + 0x57) | 0) >>> 0)) | 0; // 5cf4e4: mov eax, dword ptr [edi + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cf4e7: test eax, eax
        if (R.zf) { pc = 0x5cf52c; continue; } // 5cf4e9: je 0x5cf52c
        pc = 0x5cf4eb; continue;
      case 0x5cf4eb:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5cf4eb: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 5cf4ed: mov edx, dword ptr [0xadadfc]
        R.eax = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 5cf4f3: mov eax, dword ptr [edx + ecx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cf4f6: test eax, eax
        if (R.zf) { pc = 0x5cf52c; continue; } // 5cf4f8: je 0x5cf52c
        pc = 0x5cf4fa; continue;
      case 0x5cf4fa:
        R.ecx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 5cf4fa: mov ecx, dword ptr [eax + 8]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5cf4fd: test ecx, ecx
        if (R.zf) { pc = 0x5cf52c; continue; } // 5cf4ff: je 0x5cf52c
        pc = 0x5cf501; continue;
      case 0x5cf501:
        R.push((R.edi >>> 0)); // 5cf501: push edi
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 5cf502: call 0x4a4850
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cf507: test eax, eax
        if (R.zf) { pc = 0x5cf52c; continue; } // 5cf509: je 0x5cf52c
        pc = 0x5cf50b; continue;
      case 0x5cf50b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cf50b: mov al, byte ptr [eax + 4]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 5cf50e: cmp al, bl
        if (!R.cf) { pc = 0x5cf52c; continue; } // 5cf510: jae 0x5cf52c
        pc = 0x5cf512; continue;
      case 0x5cf512:
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 5cf512: and eax, 0xff
        R.ecx = (0xa) | 0; // 5cf517: mov ecx, 0xa
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5cf51c: sub ecx, eax
        R.push((R.ecx >>> 0)); // 5cf51e: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cf51f: call 0x90cfc0
        R.ebx = ((R.eax >>> 0)) | 0; // 5cf524: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cf526: add esp, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0xa, 8)) & 0xff) << 0)) | 0; // 5cf529: add bl, 0xa
        pc = 0x5cf52c; continue;
      case 0x5cf52c:
        R.push((R.edi >>> 0)); // 5cf52c: push edi
        R.push((R.ebp >>> 0)); // 5cf52d: push ebp
        R.call(0x547790, { n: 2, thisEcx: false, calleeClean: false }); // 5cf52e: call 0x547790
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5cf533: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cf536: test eax, eax
        if (R.zf) { pc = 0x5cf53f; continue; } // 5cf538: je 0x5cf53f
        pc = 0x5cf53a; continue;
      case 0x5cf53a:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 5cf53a: add bl, 3
        pc = 0x5cf550; continue; // 5cf53d: jmp 0x5cf550
      case 0x5cf53f:
        R.push((R.edi >>> 0)); // 5cf53f: push edi
        R.push((R.ebp >>> 0)); // 5cf540: push ebp
        R.call(0x5477d0, { n: 2, thisEcx: false, calleeClean: false }); // 5cf541: call 0x5477d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5cf546: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cf549: test eax, eax
        if (R.zf) { pc = 0x5cf550; continue; } // 5cf54b: je 0x5cf550
        pc = 0x5cf54d; continue;
      case 0x5cf54d:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0xfd, 8)) & 0xff) << 0)) | 0; // 5cf54d: add bl, 0xfd
        pc = 0x5cf550; continue;
      case 0x5cf550:
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5cf550: mov edx, dword ptr [esp + 0x40]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + 0x45) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cf554: mov cl, byte ptr [edx + 0x45]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 5cf557: cmp cl, bl
        if (R.zf) { pc = 0x5cf57c; continue; } // 5cf559: je 0x5cf57c
        pc = 0x5cf55b; continue;
      case 0x5cf55b:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5cf55b: movsx eax, cl
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5cf55e: movsx edx, bl
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5cf561: add eax, edx
        R.push(0x1); // 5cf563: push 1
        R.edx = R.eax < 0 ? -1 : 0; // 5cf565: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5cf566: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 5cf568: sar eax, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5cf56a: sub al, cl
        R.push((R.eax >>> 0)); // 5cf56c: push eax
        R.push((R.ebp >>> 0)); // 5cf56d: push ebp
        R.call(0x544710, { n: 3, thisEcx: false, calleeClean: false }); // 5cf56e: call 0x544710
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5cf573: add esp, 0xc
        pc = 0x5cf57c; continue; // 5cf576: jmp 0x5cf57c
      case 0x5cf578:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5cf578: mov edi, dword ptr [esp + 0x1c]
        pc = 0x5cf57c; continue;
      case 0x5cf57c:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5cf57c: test esi, esi
        if (R.zf) { pc = 0x5cfa58; continue; } // 5cf57e: je 0x5cfa58
        pc = 0x5cf584; continue;
      case 0x5cf584:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x57) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cf584: mov al, byte ptr [ebp + 0x57]
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 5cf587: cmp al, 0x14
        if (!R.zf) { pc = 0x5cf58f; continue; } // 5cf589: jne 0x5cf58f
        pc = 0x5cf58b; continue;
      case 0x5cf58b:
        R.ebx = ((R.ebx & 0xffffff00) | (((0xfe) & 0xff) << 0)) | 0; // 5cf58b: mov bl, 0xfe
        pc = 0x5cf5a7; continue; // 5cf58d: jmp 0x5cf5a7
      case 0x5cf58f:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 5cf58f: cmp al, 0xf
        if (R.cLE) { pc = 0x5cf597; continue; } // 5cf591: jle 0x5cf597
        pc = 0x5cf593; continue;
      case 0x5cf593:
        R.ebx = ((R.ebx & 0xffffff00) | (((0xfd) & 0xff) << 0)) | 0; // 5cf593: mov bl, 0xfd
        pc = 0x5cf5a7; continue; // 5cf595: jmp 0x5cf5a7
      case 0x5cf597:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5cf597: cmp al, 1
        if (!R.zf) { pc = 0x5cf59f; continue; } // 5cf599: jne 0x5cf59f
        pc = 0x5cf59b; continue;
      case 0x5cf59b:
        R.ebx = ((R.ebx & 0xffffff00) | (((0xf8) & 0xff) << 0)) | 0; // 5cf59b: mov bl, 0xf8
        pc = 0x5cf5a7; continue; // 5cf59d: jmp 0x5cf5a7
      case 0x5cf59f:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 5cf59f: cmp al, 6
        R.ebx = ((R.ebx & 0xffffff00) | (((!R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 5cf5a1: setge bl
        R.ebx = (R.add((R.ebx >>> 0), 0xfffffffb, 32)) | 0; // 5cf5a4: add ebx, -5
        pc = 0x5cf5a7; continue;
      case 0x5cf5a7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cf5a7: mov al, byte ptr [ebp + 0x5b]
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 5cf5aa: cmp al, 0x14
        if (!R.zf) { pc = 0x5cf5b3; continue; } // 5cf5ac: jne 0x5cf5b3
        pc = 0x5cf5ae; continue;
      case 0x5cf5ae:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0xfd, 8)) & 0xff) << 0)) | 0; // 5cf5ae: add bl, 0xfd
        pc = 0x5cf5c2; continue; // 5cf5b1: jmp 0x5cf5c2
      case 0x5cf5b3:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 5cf5b3: cmp al, 0xf
        if (R.cLE) { pc = 0x5cf5bc; continue; } // 5cf5b5: jle 0x5cf5bc
        pc = 0x5cf5b7; continue;
      case 0x5cf5b7:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0xfe, 8)) & 0xff) << 0)) | 0; // 5cf5b7: add bl, 0xfe
        pc = 0x5cf5c2; continue; // 5cf5ba: jmp 0x5cf5c2
      case 0x5cf5bc:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 5cf5bc: cmp al, 0xa
        if (R.cLE) { pc = 0x5cf5c2; continue; } // 5cf5be: jle 0x5cf5c2
        pc = 0x5cf5c0; continue;
      case 0x5cf5c0:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 5cf5c0: dec bl
        pc = 0x5cf5c2; continue;
      case 0x5cf5c2:
        R.ecx = ((R.esi >>> 0)) | 0; // 5cf5c2: mov ecx, esi
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 5cf5c4: call 0x8676f0
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 5cf5c9: test al, 0x10
        if (R.zf) { pc = 0x5cf5ed; continue; } // 5cf5cb: je 0x5cf5ed
        pc = 0x5cf5cd; continue;
      case 0x5cf5cd:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5cf5cd: test edi, edi
        if (R.zf) { pc = 0x5cf5e2; continue; } // 5cf5cf: je 0x5cf5e2
        pc = 0x5cf5d1; continue;
      case 0x5cf5d1:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5cf5d1: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((0xae2d14) | 0) >>> 0)) | 0; // 5cf5d3: mov ecx, dword ptr [0xae2d14]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5cf5d9: lea eax, [eax + eax*2]
        R.sub(R.m.u8(((R.ecx + R.eax * 2 + 0x4) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 5cf5dc: cmp byte ptr [ecx + eax*2 + 4], bl
        if (R.cLE) { pc = 0x5cf658; continue; } // 5cf5e0: jle 0x5cf658
        pc = 0x5cf5e2; continue;
      case 0x5cf5e2:
        R.push(0x10); // 5cf5e2: push 0x10
        R.ecx = ((R.esi >>> 0)) | 0; // 5cf5e4: mov ecx, esi
        R.call(0x8676d0, { n: 1, thisEcx: true, calleeClean: true }); // 5cf5e6: call 0x8676d0
        pc = 0x5cf658; continue; // 5cf5eb: jmp 0x5cf658
      case 0x5cf5ed:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5cf5ed: test edi, edi
        if (R.zf) { pc = 0x5cf658; continue; } // 5cf5ef: je 0x5cf658
        pc = 0x5cf5f1; continue;
      case 0x5cf5f1:
        R.edx = (R.m.u32(((R.ebp + 0x42) | 0) >>> 0)) | 0; // 5cf5f1: mov edx, dword ptr [ebp + 0x42]
        R.eax = (R.m.u32(((R.ebp + 0x3e) | 0) >>> 0)) | 0; // 5cf5f4: mov eax, dword ptr [ebp + 0x3e]
        R.edi = (((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cf5f7: movsx edi, byte ptr [ebp + 0x59]
        R.push((R.edx >>> 0)); // 5cf5fb: push edx
        R.push((R.eax >>> 0)); // 5cf5fc: push eax
        R.ecx = (0xae2c90) | 0; // 5cf5fd: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 5cf602: call 0x54cdb0
        R.ecx = (((R.edi + 0x5a) | 0)) | 0; // 5cf607: lea ecx, [edi + 0x5a]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5cf60a: cmp eax, ecx
        if (R.cLE) { pc = 0x5cf658; continue; } // 5cf60c: jle 0x5cf658
        pc = 0x5cf60e; continue;
      case 0x5cf60e:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5cf60e: mov edx, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((0xae2d14) | 0) >>> 0)) | 0; // 5cf612: mov ecx, dword ptr [0xae2d14]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5cf618: mov eax, dword ptr [edx]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5cf61a: lea eax, [eax + eax*2]
        R.sub(R.m.u8(((R.ecx + R.eax * 2 + 0x4) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 5cf61d: cmp byte ptr [ecx + eax*2 + 4], bl
        if (!R.cL) { pc = 0x5cf658; continue; } // 5cf621: jge 0x5cf658
        pc = 0x5cf623; continue;
      case 0x5cf623:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cf623: mov al, byte ptr [esi + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf0, 8)) & 0xff) << 0)) | 0; // 5cf626: and al, 0xf0
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 5cf628: cmp al, 0x10
        if (R.zf) { pc = 0x5cf634; continue; } // 5cf62a: je 0x5cf634
        pc = 0x5cf62c; continue;
      case 0x5cf62c:
        R.sub(((R.eax >>> 0) & 0xff), 0x20, 8); // 5cf62c: cmp al, 0x20
        if (R.zf) { pc = 0x5cf634; continue; } // 5cf62e: je 0x5cf634
        pc = 0x5cf630; continue;
      case 0x5cf630:
        R.sub(((R.eax >>> 0) & 0xff), 0x30, 8); // 5cf630: cmp al, 0x30
        if (!R.zf) { pc = 0x5cf658; continue; } // 5cf632: jne 0x5cf658
        pc = 0x5cf634; continue;
      case 0x5cf634:
        R.eax = (((R.m.u8(((R.ebp + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cf634: movsx eax, byte ptr [ebp + 0x5b]
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 5cf638: add edi, eax
        R.sub((R.edi >>> 0), 0x14, 32); // 5cf63a: cmp edi, 0x14
        if (!R.cL) { pc = 0x5cf658; continue; } // 5cf63d: jge 0x5cf658
        pc = 0x5cf63f; continue;
      case 0x5cf63f:
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 5cf63f: add eax, 5
        R.push((R.eax >>> 0)); // 5cf642: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cf643: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cf648: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cf64b: test eax, eax
        if (!R.zf) { pc = 0x5cf658; continue; } // 5cf64d: jne 0x5cf658
        pc = 0x5cf64f; continue;
      case 0x5cf64f:
        R.push(0x10); // 5cf64f: push 0x10
        R.ecx = ((R.esi >>> 0)) | 0; // 5cf651: mov ecx, esi
        R.call(0x867560, { n: 1, thisEcx: true, calleeClean: true }); // 5cf653: call 0x867560
        pc = 0x5cf658; continue;
      case 0x5cf658:
        R.ecx = ((R.esi >>> 0)) | 0; // 5cf658: mov ecx, esi
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 5cf65a: call 0x8676f0
        R.logic(((R.eax >>> 8) & 0xff) & 0x10, 8); // 5cf65f: test ah, 0x10
        if (R.zf) { pc = 0x5cf67e; continue; } // 5cf662: je 0x5cf67e
        pc = 0x5cf664; continue;
      case 0x5cf664:
        R.push(0xa); // 5cf664: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cf666: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cf66b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cf66e: test eax, eax
        if (!R.zf) { pc = 0x5cf67e; continue; } // 5cf670: jne 0x5cf67e
        pc = 0x5cf672; continue;
      case 0x5cf672:
        R.push(0x1000); // 5cf672: push 0x1000
        R.ecx = ((R.esi >>> 0)) | 0; // 5cf677: mov ecx, esi
        R.call(0x8676d0, { n: 1, thisEcx: true, calleeClean: true }); // 5cf679: call 0x8676d0
        pc = 0x5cf67e; continue;
      case 0x5cf67e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cf67e: mov al, byte ptr [ebp + 0x5a]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 5cf681: cmp al, 0xf
        if (R.cLE) { pc = 0x5cf689; continue; } // 5cf683: jle 0x5cf689
        pc = 0x5cf685; continue;
      case 0x5cf685:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5cf685: xor bl, bl
        pc = 0x5cf6a5; continue; // 5cf687: jmp 0x5cf6a5
      case 0x5cf689:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 5cf689: cmp al, 0xa
        if (R.cLE) { pc = 0x5cf691; continue; } // 5cf68b: jle 0x5cf691
        pc = 0x5cf68d; continue;
      case 0x5cf68d:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5cf68d: mov bl, 1
        pc = 0x5cf6a5; continue; // 5cf68f: jmp 0x5cf6a5
      case 0x5cf691:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 5cf691: cmp al, 5
        if (R.cLE) { pc = 0x5cf699; continue; } // 5cf693: jle 0x5cf699
        pc = 0x5cf695; continue;
      case 0x5cf695:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 5cf695: mov bl, 2
        pc = 0x5cf6a5; continue; // 5cf697: jmp 0x5cf6a5
      case 0x5cf699:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5cf699: cmp al, 1
        R.ebx = ((R.ebx & 0xffffff00) | (((R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 5cf69b: setle bl
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 5cf69e: dec ebx
        R.ebx = (R.logic((R.ebx >>> 0) & 0xfffffffe, 32)) | 0; // 5cf69f: and ebx, 0xfffffffe
        R.ebx = (R.add((R.ebx >>> 0), 0x5, 32)) | 0; // 5cf6a2: add ebx, 5
        pc = 0x5cf6a5; continue;
      case 0x5cf6a5:
        R.ecx = ((R.esi >>> 0)) | 0; // 5cf6a5: mov ecx, esi
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 5cf6a7: call 0x8676f0
        R.logic(((R.eax >>> 8) & 0xff) & 0x2, 8); // 5cf6ac: test ah, 2
        if (R.zf) { pc = 0x5cf6dc; continue; } // 5cf6af: je 0x5cf6dc
        pc = 0x5cf6b1; continue;
      case 0x5cf6b1:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cf6b1: mov dl, byte ptr [esi + 0x3f]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5cf6b4: movsx eax, bl
        R.push((R.eax >>> 0)); // 5cf6b7: push eax
        R.m.w8(((R.esp + 0x5c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5cf6b8: mov byte ptr [esp + 0x5c], dl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cf6bc: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.esp + 0x5c) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5cf6c1: movsx cx, byte ptr [esp + 0x5c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cf6c7: add esp, 4
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5cf6ca: inc eax
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 5cf6cb: cmp cx, ax
        if (R.cLE) { pc = 0x5cf6dc; continue; } // 5cf6ce: jle 0x5cf6dc
        pc = 0x5cf6d0; continue;
      case 0x5cf6d0:
        R.push(0x200); // 5cf6d0: push 0x200
        R.ecx = ((R.esi >>> 0)) | 0; // 5cf6d5: mov ecx, esi
        R.call(0x8676d0, { n: 1, thisEcx: true, calleeClean: true }); // 5cf6d7: call 0x8676d0
        pc = 0x5cf6dc; continue;
      case 0x5cf6dc:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5cf6dc: mov edi, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 5cf6e0: mov eax, dword ptr [esi + 0x45]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5cf6e3: test edi, edi
        if (!R.zf) { pc = 0x5cf703; continue; } // 5cf6e5: jne 0x5cf703
        pc = 0x5cf6e7; continue;
      case 0x5cf6e7:
        R.logic((R.eax >>> 0) & 0x40000000, 32); // 5cf6e7: test eax, 0x40000000
        if (R.zf) { pc = 0x5cf7ad; continue; } // 5cf6ec: je 0x5cf7ad
        pc = 0x5cf6f2; continue;
      case 0x5cf6f2:
        R.push(0x40000000); // 5cf6f2: push 0x40000000
        R.ecx = ((R.esi >>> 0)) | 0; // 5cf6f7: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5cf6f9: call 0x8674e0
        pc = 0x5cf7b1; continue; // 5cf6fe: jmp 0x5cf7b1
      case 0x5cf703:
        R.logic((R.eax >>> 0) & 0x40000000, 32); // 5cf703: test eax, 0x40000000
        if (R.zf) { pc = 0x5cf7ad; continue; } // 5cf708: je 0x5cf7ad
        pc = 0x5cf70e; continue;
      case 0x5cf70e:
        R.eax = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 5cf70e: movsx eax, word ptr [0xae2c90]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5cf715: mov ecx, dword ptr [ebp]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5cf718: add eax, ecx
        R.ecx = (0x7) | 0; // 5cf71a: mov ecx, 7
        R.edx = R.eax < 0 ? -1 : 0; // 5cf71f: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5cf720: idiv ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5cf722: test edx, edx
        if (!R.zf) { pc = 0x5cf7ad; continue; } // 5cf724: jne 0x5cf7ad
        pc = 0x5cf72a; continue;
      case 0x5cf72a:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5cf72a: mov eax, dword ptr [edi]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 5cf72c: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((0xae2d14) | 0) >>> 0)) | 0; // 5cf72f: mov eax, dword ptr [0xae2d14]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cf734: mov al, byte ptr [eax + edx*2 + 4]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 5cf738: cmp al, 2
        if (R.cLE) { pc = 0x5cf752; continue; } // 5cf73a: jle 0x5cf752
        pc = 0x5cf73c; continue;
      case 0x5cf73c:
        R.ecx = (((R.m.u8(((R.ebp + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cf73c: movsx ecx, byte ptr [ebp + 0x5a]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 5cf740: add ecx, 4
        R.push((R.ecx >>> 0)); // 5cf743: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cf744: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cf749: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cf74c: test eax, eax
        if (R.zf) { pc = 0x5cf7ad; continue; } // 5cf74e: je 0x5cf7ad
        pc = 0x5cf750; continue;
      case 0x5cf750:
        pc = 0x5cf7a1; continue; // 5cf750: jmp 0x5cf7a1
      case 0x5cf752:
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.ebp + 0x57) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5cf752: movsx dx, byte ptr [ebp + 0x57]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5cf757: test al, al
        if (R.cLE) { pc = 0x5cf77f; continue; } // 5cf759: jle 0x5cf77f
        pc = 0x5cf75b; continue;
      case 0x5cf75b:
        R.edx = (R.add((R.edx >>> 0), 0x5, 32)) | 0; // 5cf75b: add edx, 5
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5cf75e: movsx eax, dx
        R.push((R.eax >>> 0)); // 5cf761: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cf762: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.ebp + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cf767: movsx ecx, byte ptr [ebp + 0x5a]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 5cf76b: add ecx, 4
        R.ebx = ((R.eax >>> 0)) | 0; // 5cf76e: mov ebx, eax
        R.push((R.ecx >>> 0)); // 5cf770: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cf771: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5cf776: add esp, 8
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5cf779: cmp eax, ebx
        if (R.cLE) { pc = 0x5cf7ad; continue; } // 5cf77b: jle 0x5cf7ad
        pc = 0x5cf77d; continue;
      case 0x5cf77d:
        pc = 0x5cf7a1; continue; // 5cf77d: jmp 0x5cf7a1
      case 0x5cf77f:
        R.edx = (R.add((R.edx >>> 0), 0x19, 32)) | 0; // 5cf77f: add edx, 0x19
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5cf782: movsx eax, dx
        R.push((R.eax >>> 0)); // 5cf785: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cf786: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.ebp + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cf78b: movsx ecx, byte ptr [ebp + 0x5a]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 5cf78f: add ecx, 4
        R.ebx = ((R.eax >>> 0)) | 0; // 5cf792: mov ebx, eax
        R.push((R.ecx >>> 0)); // 5cf794: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cf795: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5cf79a: add esp, 8
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5cf79d: cmp eax, ebx
        if (R.cLE) { pc = 0x5cf7ad; continue; } // 5cf79f: jle 0x5cf7ad
        pc = 0x5cf7a1; continue;
      case 0x5cf7a1:
        R.push(0x40000000); // 5cf7a1: push 0x40000000
        R.ecx = ((R.esi >>> 0)) | 0; // 5cf7a6: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5cf7a8: call 0x8674e0
        pc = 0x5cf7ad; continue;
      case 0x5cf7ad:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5cf7ad: test edi, edi
        if (!R.zf) { pc = 0x5cf7c3; continue; } // 5cf7af: jne 0x5cf7c3
        pc = 0x5cf7b1; continue;
      case 0x5cf7b1:
        R.logic(R.m.u32(((R.esi + 0x45) | 0) >>> 0) & 0x20000000, 32); // 5cf7b1: test dword ptr [esi + 0x45], 0x20000000
        if (R.zf) { pc = 0x5cf862; continue; } // 5cf7b8: je 0x5cf862
        pc = 0x5cf7be; continue;
      case 0x5cf7be:
        pc = 0x5cf856; continue; // 5cf7be: jmp 0x5cf856
      case 0x5cf7c3:
        R.logic(R.m.u32(((R.esi + 0x45) | 0) >>> 0) & 0x20000000, 32); // 5cf7c3: test dword ptr [esi + 0x45], 0x20000000
        if (R.zf) { pc = 0x5cf862; continue; } // 5cf7ca: je 0x5cf862
        pc = 0x5cf7d0; continue;
      case 0x5cf7d0:
        R.eax = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 5cf7d0: movsx eax, word ptr [0xae2c90]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5cf7d7: mov ecx, dword ptr [ebp]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5cf7da: add eax, ecx
        R.ecx = (0x7) | 0; // 5cf7dc: mov ecx, 7
        R.edx = R.eax < 0 ? -1 : 0; // 5cf7e1: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5cf7e2: idiv ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5cf7e4: test edx, edx
        if (!R.zf) { pc = 0x5cf862; continue; } // 5cf7e6: jne 0x5cf862
        pc = 0x5cf7e8; continue;
      case 0x5cf7e8:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5cf7e8: mov eax, dword ptr [edi]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 5cf7ea: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((0xae2d14) | 0) >>> 0)) | 0; // 5cf7ed: mov eax, dword ptr [0xae2d14]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cf7f2: mov al, byte ptr [eax + edx*2 + 4]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 5cf7f6: cmp al, 2
        if (R.cLE) { pc = 0x5cf80d; continue; } // 5cf7f8: jle 0x5cf80d
        pc = 0x5cf7fa; continue;
      case 0x5cf7fa:
        R.ecx = (((R.m.u8(((R.ebp + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cf7fa: movsx ecx, byte ptr [ebp + 0x5a]
        R.push((R.ecx >>> 0)); // 5cf7fe: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cf7ff: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cf804: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cf807: test eax, eax
        if (R.zf) { pc = 0x5cf862; continue; } // 5cf809: je 0x5cf862
        pc = 0x5cf80b; continue;
      case 0x5cf80b:
        pc = 0x5cf856; continue; // 5cf80b: jmp 0x5cf856
      case 0x5cf80d:
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.ebp + 0x57) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5cf80d: movsx dx, byte ptr [ebp + 0x57]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5cf812: test al, al
        if (R.cLE) { pc = 0x5cf837; continue; } // 5cf814: jle 0x5cf837
        pc = 0x5cf816; continue;
      case 0x5cf816:
        R.edx = (R.add((R.edx >>> 0), 0x5, 32)) | 0; // 5cf816: add edx, 5
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5cf819: movsx eax, dx
        R.push((R.eax >>> 0)); // 5cf81c: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cf81d: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.ebp + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cf822: movsx ecx, byte ptr [ebp + 0x5a]
        R.push((R.ecx >>> 0)); // 5cf826: push ecx
        R.ebx = ((R.eax >>> 0)) | 0; // 5cf827: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cf829: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5cf82e: add esp, 8
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5cf831: cmp eax, ebx
        if (R.cLE) { pc = 0x5cf862; continue; } // 5cf833: jle 0x5cf862
        pc = 0x5cf835; continue;
      case 0x5cf835:
        pc = 0x5cf856; continue; // 5cf835: jmp 0x5cf856
      case 0x5cf837:
        R.edx = (R.add((R.edx >>> 0), 0x19, 32)) | 0; // 5cf837: add edx, 0x19
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5cf83a: movsx eax, dx
        R.push((R.eax >>> 0)); // 5cf83d: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cf83e: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.ebp + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cf843: movsx ecx, byte ptr [ebp + 0x5a]
        R.push((R.ecx >>> 0)); // 5cf847: push ecx
        R.ebx = ((R.eax >>> 0)) | 0; // 5cf848: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cf84a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5cf84f: add esp, 8
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5cf852: cmp eax, ebx
        if (R.cLE) { pc = 0x5cf862; continue; } // 5cf854: jle 0x5cf862
        pc = 0x5cf856; continue;
      case 0x5cf856:
        R.push(0x20000000); // 5cf856: push 0x20000000
        R.ecx = ((R.esi >>> 0)) | 0; // 5cf85b: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5cf85d: call 0x8674e0
        pc = 0x5cf862; continue;
      case 0x5cf862:
        R.logic(R.m.u32(((R.esi + 0x45) | 0) >>> 0) & 0x80000000, 32); // 5cf862: test dword ptr [esi + 0x45], 0x80000000
        if (R.zf) { pc = 0x5cf8c8; continue; } // 5cf869: je 0x5cf8c8
        pc = 0x5cf86b; continue;
      case 0x5cf86b:
        R.edx = (((R.m.u8(((R.ebp + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cf86b: movsx edx, byte ptr [ebp + 0x5a]
        R.push((R.edx >>> 0)); // 5cf86f: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cf870: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cf875: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cf878: test eax, eax
        if (R.zf) { pc = 0x5cf88a; continue; } // 5cf87a: je 0x5cf88a
        pc = 0x5cf87c; continue;
      case 0x5cf87c:
        R.push(0xf); // 5cf87c: push 0xf
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cf87e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cf883: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cf886: test eax, eax
        if (R.zf) { pc = 0x5cf8bc; continue; } // 5cf888: je 0x5cf8bc
        pc = 0x5cf88a; continue;
      case 0x5cf88a:
        R.sub(R.m.u8(((R.esi + 0x3f) | 0) >>> 0), 0x2, 8); // 5cf88a: cmp byte ptr [esi + 0x3f], 2
        if (R.cLE) { pc = 0x5cf8c8; continue; } // 5cf88e: jle 0x5cf8c8
        pc = 0x5cf890; continue;
      case 0x5cf890:
        R.eax = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 5cf890: movsx eax, word ptr [0xae2c90]
        R.edx = R.eax < 0 ? -1 : 0; // 5cf897: cdq 
        R.ecx = (0xa) | 0; // 5cf898: mov ecx, 0xa
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5cf89d: idiv ecx
        R.edx = (R.add((R.edx >>> 0), R.m.u32(((R.ebp) | 0) >>> 0), 32)) | 0; // 5cf89f: add edx, dword ptr [ebp]
        if (!R.zf) { pc = 0x5cf8c8; continue; } // 5cf8a2: jne 0x5cf8c8
        pc = 0x5cf8a4; continue;
      case 0x5cf8a4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cf8a4: mov al, byte ptr [esi + 0x3d]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5cf8a7: test al, al
        if (R.cLE) { pc = 0x5cf8c8; continue; } // 5cf8a9: jle 0x5cf8c8
        pc = 0x5cf8ab; continue;
      case 0x5cf8ab:
        R.edx = (((R.m.u8(((R.ebp + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cf8ab: movsx edx, byte ptr [ebp + 0x5a]
        R.push((R.edx >>> 0)); // 5cf8af: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cf8b0: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cf8b5: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cf8b8: test eax, eax
        if (R.zf) { pc = 0x5cf8c8; continue; } // 5cf8ba: je 0x5cf8c8
        pc = 0x5cf8bc; continue;
      case 0x5cf8bc:
        R.push(0x80000000); // 5cf8bc: push 0x80000000
        R.ecx = ((R.esi >>> 0)) | 0; // 5cf8c1: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5cf8c3: call 0x8674e0
        pc = 0x5cf8c8; continue;
      case 0x5cf8c8:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5cf8c8: test edi, edi
        if (R.zf) { pc = 0x5cf923; continue; } // 5cf8ca: je 0x5cf923
        pc = 0x5cf8cc; continue;
      case 0x5cf8cc:
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 5cf8cc: mov eax, dword ptr [esi + 0x45]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cf8cf: test eax, eax
        if (!R.zf) { pc = 0x5cf969; continue; } // 5cf8d1: jne 0x5cf969
        pc = 0x5cf8d7; continue;
      case 0x5cf8d7:
        R.push(0x0); // 5cf8d7: push 0
        R.push((R.ebp >>> 0)); // 5cf8d9: push ebp
        R.call(0x544520, { n: 2, thisEcx: false, calleeClean: false }); // 5cf8da: call 0x544520
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5cf8df: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cf8e2: test eax, eax
        if (!R.zf) { pc = 0x5cf923; continue; } // 5cf8e4: jne 0x5cf923
        pc = 0x5cf8e6; continue;
      case 0x5cf8e6:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5cf8e6: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((0xae2d14) | 0) >>> 0)) | 0; // 5cf8e8: mov ecx, dword ptr [0xae2d14]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5cf8ee: lea eax, [eax + eax*2]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax * 2 + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cf8f1: mov dl, byte ptr [ecx + eax*2 + 5]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 5cf8f5: test dl, dl
        if (!R.zf) { pc = 0x5cf923; continue; } // 5cf8f7: jne 0x5cf923
        pc = 0x5cf8f9; continue;
      case 0x5cf8f9:
        R.sub(R.m.u8(((R.ebp + 0x5b) | 0) >>> 0), 0xe, 8); // 5cf8f9: cmp byte ptr [ebp + 0x5b], 0xe
        if (R.cLE) { pc = 0x5cf923; continue; } // 5cf8fd: jle 0x5cf923
        pc = 0x5cf8ff; continue;
      case 0x5cf8ff:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cf8ff: mov al, byte ptr [esi + 0x44]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5cf902: movsx ecx, al
        R.ecx = (R.add((R.ecx >>> 0), 0x5, 32)) | 0; // 5cf905: add ecx, 5
        R.sub((R.ecx >>> 0), 0x64, 32); // 5cf908: cmp ecx, 0x64
        if (R.cLE) { pc = 0x5cf913; continue; } // 5cf90b: jle 0x5cf913
        pc = 0x5cf90d; continue;
      case 0x5cf90d:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x64); // 5cf90d: mov byte ptr [esi + 0x44], 0x64
        pc = 0x5cf923; continue; // 5cf911: jmp 0x5cf923
      case 0x5cf913:
        R.sub((R.ecx >>> 0), 0xffffff9c, 32); // 5cf913: cmp ecx, -0x64
        if (!R.cL) { pc = 0x5cf91e; continue; } // 5cf916: jge 0x5cf91e
        pc = 0x5cf918; continue;
      case 0x5cf918:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x9c); // 5cf918: mov byte ptr [esi + 0x44], 0x9c
        pc = 0x5cf923; continue; // 5cf91c: jmp 0x5cf923
      case 0x5cf91e:
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 5cf91e: add al, 5
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5cf920: mov byte ptr [esi + 0x44], al
        pc = 0x5cf923; continue;
      case 0x5cf923:
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 5cf923: mov eax, dword ptr [esi + 0x45]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cf926: test eax, eax
        if (!R.zf) { pc = 0x5cf969; continue; } // 5cf928: jne 0x5cf969
        pc = 0x5cf92a; continue;
      case 0x5cf92a:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5cf92a: test edi, edi
        if (R.zf) { pc = 0x5cf969; continue; } // 5cf92c: je 0x5cf969
        pc = 0x5cf92e; continue;
      case 0x5cf92e:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5cf92e: mov eax, dword ptr [edi]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 5cf930: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((0xae2d14) | 0) >>> 0)) | 0; // 5cf933: mov eax, dword ptr [0xae2d14]
        R.sub(R.m.u8(((R.eax + R.edx * 2 + 0x4) | 0) >>> 0), 0x2, 8); // 5cf938: cmp byte ptr [eax + edx*2 + 4], 2
        if (R.cLE) { pc = 0x5cf969; continue; } // 5cf93d: jle 0x5cf969
        pc = 0x5cf93f; continue;
      case 0x5cf93f:
        R.sub(R.m.u8(((R.ebp + 0x59) | 0) >>> 0), 0xa, 8); // 5cf93f: cmp byte ptr [ebp + 0x59], 0xa
        if (R.cLE) { pc = 0x5cf969; continue; } // 5cf943: jle 0x5cf969
        pc = 0x5cf945; continue;
      case 0x5cf945:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cf945: mov al, byte ptr [esi + 0x44]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5cf948: movsx ecx, al
        R.ecx = (R.add((R.ecx >>> 0), 0x5, 32)) | 0; // 5cf94b: add ecx, 5
        R.sub((R.ecx >>> 0), 0x64, 32); // 5cf94e: cmp ecx, 0x64
        if (R.cLE) { pc = 0x5cf959; continue; } // 5cf951: jle 0x5cf959
        pc = 0x5cf953; continue;
      case 0x5cf953:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x64); // 5cf953: mov byte ptr [esi + 0x44], 0x64
        pc = 0x5cf969; continue; // 5cf957: jmp 0x5cf969
      case 0x5cf959:
        R.sub((R.ecx >>> 0), 0xffffff9c, 32); // 5cf959: cmp ecx, -0x64
        if (!R.cL) { pc = 0x5cf964; continue; } // 5cf95c: jge 0x5cf964
        pc = 0x5cf95e; continue;
      case 0x5cf95e:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x9c); // 5cf95e: mov byte ptr [esi + 0x44], 0x9c
        pc = 0x5cf969; continue; // 5cf962: jmp 0x5cf969
      case 0x5cf964:
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 5cf964: add al, 5
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5cf966: mov byte ptr [esi + 0x44], al
        pc = 0x5cf969; continue;
      case 0x5cf969:
        R.ecx = ((R.esi >>> 0)) | 0; // 5cf969: mov ecx, esi
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 5cf96b: call 0x8676f0
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 5cf970: test al, 4
        if (R.zf) { pc = 0x5cf9cf; continue; } // 5cf972: je 0x5cf9cf
        pc = 0x5cf974; continue;
      case 0x5cf974:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5cf974: test edi, edi
        if (!R.zf) { pc = 0x5cf986; continue; } // 5cf976: jne 0x5cf986
        pc = 0x5cf978; continue;
      case 0x5cf978:
        R.push(0x4); // 5cf978: push 4
        R.ecx = ((R.esi >>> 0)) | 0; // 5cf97a: mov ecx, esi
        R.call(0x8676d0, { n: 1, thisEcx: true, calleeClean: true }); // 5cf97c: call 0x8676d0
        pc = 0x5cfa3a; continue; // 5cf981: jmp 0x5cfa3a
      case 0x5cf986:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5cf986: mov eax, dword ptr [edi]
        R.edx = (R.m.u32(((0xae2d14) | 0) >>> 0)) | 0; // 5cf988: mov edx, dword ptr [0xae2d14]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 5cf98e: lea ecx, [eax + eax*2]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx * 2 + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cf991: mov al, byte ptr [edx + ecx*2 + 5]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 5cf995: cmp al, 3
        if (!R.cL) { pc = 0x5cf9a7; continue; } // 5cf997: jge 0x5cf9a7
        pc = 0x5cf999; continue;
      case 0x5cf999:
        R.push(0x4); // 5cf999: push 4
        R.ecx = ((R.esi >>> 0)) | 0; // 5cf99b: mov ecx, esi
        R.call(0x8676d0, { n: 1, thisEcx: true, calleeClean: true }); // 5cf99d: call 0x8676d0
        pc = 0x5cfa3a; continue; // 5cf9a2: jmp 0x5cfa3a
      case 0x5cf9a7:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5cf9a7: movsx eax, al
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5cf9aa: inc eax
        R.push((R.eax >>> 0)); // 5cf9ab: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cf9ac: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.ebp + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cf9b1: movsx ecx, byte ptr [ebp + 0x5a]
        R.push((R.ecx >>> 0)); // 5cf9b5: push ecx
        R.ebx = ((R.eax >>> 0)) | 0; // 5cf9b6: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cf9b8: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5cf9bd: add esp, 8
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5cf9c0: cmp eax, ebx
        if (R.cLE) { pc = 0x5cfa3a; continue; } // 5cf9c2: jle 0x5cfa3a
        pc = 0x5cf9c4; continue;
      case 0x5cf9c4:
        R.push(0x4); // 5cf9c4: push 4
        R.ecx = ((R.esi >>> 0)) | 0; // 5cf9c6: mov ecx, esi
        R.call(0x8676d0, { n: 1, thisEcx: true, calleeClean: true }); // 5cf9c8: call 0x8676d0
        pc = 0x5cfa3a; continue; // 5cf9cd: jmp 0x5cfa3a
      case 0x5cf9cf:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5cf9cf: test edi, edi
        if (R.zf) { pc = 0x5cfa3a; continue; } // 5cf9d1: je 0x5cfa3a
        pc = 0x5cf9d3; continue;
      case 0x5cf9d3:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cf9d3: mov dl, byte ptr [ebp + 0x5a]
        R.sub(((R.edx >>> 0) & 0xff), 0x14, 8); // 5cf9d6: cmp dl, 0x14
        if (!R.zf) { pc = 0x5cf9df; continue; } // 5cf9d9: jne 0x5cf9df
        pc = 0x5cf9db; continue;
      case 0x5cf9db:
        R.eax = ((R.eax & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 5cf9db: mov al, 5
        pc = 0x5cf9f7; continue; // 5cf9dd: jmp 0x5cf9f7
      case 0x5cf9df:
        R.sub(((R.edx >>> 0) & 0xff), 0xf, 8); // 5cf9df: cmp dl, 0xf
        if (R.cLE) { pc = 0x5cf9e8; continue; } // 5cf9e2: jle 0x5cf9e8
        pc = 0x5cf9e4; continue;
      case 0x5cf9e4:
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 5cf9e4: mov al, 3
        pc = 0x5cf9f7; continue; // 5cf9e6: jmp 0x5cf9f7
      case 0x5cf9e8:
        R.sub(((R.edx >>> 0) & 0xff), 0xa, 8); // 5cf9e8: cmp dl, 0xa
        if (R.cLE) { pc = 0x5cf9f1; continue; } // 5cf9eb: jle 0x5cf9f1
        pc = 0x5cf9ed; continue;
      case 0x5cf9ed:
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 5cf9ed: mov al, 2
        pc = 0x5cf9f7; continue; // 5cf9ef: jmp 0x5cf9f7
      case 0x5cf9f1:
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 5cf9f1: cmp dl, 5
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 5cf9f4: setg al
        pc = 0x5cf9f7; continue;
      case 0x5cf9f7:
        R.sub(R.m.u8(((R.ebp + 0x57) | 0) >>> 0), 0xa, 8); // 5cf9f7: cmp byte ptr [ebp + 0x57], 0xa
        if (R.cLE) { pc = 0x5cfa3a; continue; } // 5cf9fb: jle 0x5cfa3a
        pc = 0x5cf9fd; continue;
      case 0x5cf9fd:
        R.sub(R.m.u8(((R.ebp + 0x5b) | 0) >>> 0), 0xa, 8); // 5cf9fd: cmp byte ptr [ebp + 0x5b], 0xa
        if (R.cLE) { pc = 0x5cfa3a; continue; } // 5cfa01: jle 0x5cfa3a
        pc = 0x5cfa03; continue;
      case 0x5cfa03:
        R.ebx = (R.m.u32(((0xae2d14) | 0) >>> 0)) | 0; // 5cfa03: mov ebx, dword ptr [0xae2d14]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5cfa09: movsx ecx, al
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5cfa0c: mov eax, dword ptr [edi]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5cfa0e: lea eax, [eax + eax*2]
        R.eax = (((R.m.u8(((R.ebx + R.eax * 2 + 0x5) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cfa11: movsx eax, byte ptr [ebx + eax*2 + 5]
        R.ebx = (((R.ecx + 0x7) | 0)) | 0; // 5cfa16: lea ebx, [ecx + 7]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5cfa19: cmp eax, ebx
        if (R.cLE) { pc = 0x5cfa3a; continue; } // 5cfa1b: jle 0x5cfa3a
        pc = 0x5cfa1d; continue;
      case 0x5cfa1d:
        R.edx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5cfa1d: movsx edx, dl
        R.eax = (((R.edx + R.ecx + 0x1) | 0)) | 0; // 5cfa20: lea eax, [edx + ecx + 1]
        R.push((R.eax >>> 0)); // 5cfa24: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cfa25: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cfa2a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cfa2d: test eax, eax
        if (!R.zf) { pc = 0x5cfa3a; continue; } // 5cfa2f: jne 0x5cfa3a
        pc = 0x5cfa31; continue;
      case 0x5cfa31:
        R.push(0x4); // 5cfa31: push 4
        R.ecx = ((R.esi >>> 0)) | 0; // 5cfa33: mov ecx, esi
        R.call(0x867560, { n: 1, thisEcx: true, calleeClean: true }); // 5cfa35: call 0x867560
        pc = 0x5cfa3a; continue;
      case 0x5cfa3a:
        R.logic(R.m.u32(((R.esi + 0x45) | 0) >>> 0) & 0x400000, 32); // 5cfa3a: test dword ptr [esi + 0x45], 0x400000
        if (R.zf) { pc = 0x5cfa5c; continue; } // 5cfa41: je 0x5cfa5c
        pc = 0x5cfa43; continue;
      case 0x5cfa43:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5cfa43: test edi, edi
        if (!R.zf) { pc = 0x5cfa64; continue; } // 5cfa45: jne 0x5cfa64
        pc = 0x5cfa47; continue;
      case 0x5cfa47:
        R.push(0x400000); // 5cfa47: push 0x400000
        R.ecx = ((R.esi >>> 0)) | 0; // 5cfa4c: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5cfa4e: call 0x8674e0
        pc = 0x5d2392; continue; // 5cfa53: jmp 0x5d2392
      case 0x5cfa58:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5cfa58: mov edi, dword ptr [esp + 0x1c]
        pc = 0x5cfa5c; continue;
      case 0x5cfa5c:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5cfa5c: test edi, edi
        if (R.zf) { pc = 0x5d2392; continue; } // 5cfa5e: je 0x5d2392
        pc = 0x5cfa64; continue;
      case 0x5cfa64:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 5cfa64: mov ecx, dword ptr [0xb63d28]
        R.push((R.ebp >>> 0)); // 5cfa6a: push ebp
        R.call(0x62ed70, { n: 1, thisEcx: true, calleeClean: true }); // 5cfa6b: call 0x62ed70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cfa70: test eax, eax
        if (R.zf) { pc = 0x5cfa8b; continue; } // 5cfa72: je 0x5cfa8b
        pc = 0x5cfa74; continue;
      case 0x5cfa74:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 5cfa74: mov ecx, dword ptr [0xb63d28]
        R.push((R.ebp >>> 0)); // 5cfa7a: push ebp
        R.call(0x62ed70, { n: 1, thisEcx: true, calleeClean: true }); // 5cfa7b: call 0x62ed70
        R.sub(R.m.u16(((R.eax + 0x2c) | 0) >>> 0), 0x1e, 16); // 5cfa80: cmp word ptr [eax + 0x2c], 0x1e
        if (!R.cLE) { pc = 0x5d2392; continue; } // 5cfa85: jg 0x5d2392
        pc = 0x5cfa8b; continue;
      case 0x5cfa8b:
        R.edi = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5cfa8b: mov edi, dword ptr [esp + 0x40]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5cfa8f: test esi, esi
        if (R.zf) { pc = 0x5d352d; continue; } // 5cfa91: je 0x5d352d
        pc = 0x5cfa97; continue;
      case 0x5cfa97:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5cfa97: mov eax, dword ptr [ebp]
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5cfa9a: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 5cfaa0: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5cfaa3: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5cfaa6: sub ecx, eax
        R.logic(R.m.u8(((R.ecx + R.edx + 0xb) | 0) >>> 0) & 0xf, 8); // 5cfaa8: test byte ptr [ecx + edx + 0xb], 0xf
        if (!R.zf) { pc = 0x5cfafb; continue; } // 5cfaad: jne 0x5cfafb
        pc = 0x5cfaaf; continue;
      case 0x5cfaaf:
        R.sub(R.m.u16(((R.edi + 0xb) | 0) >>> 0), 0x1676, 16); // 5cfaaf: cmp word ptr [edi + 0xb], 0x1676
        if (R.cLE) { pc = 0x5cfabe; continue; } // 5cfab5: jle 0x5cfabe
        pc = 0x5cfab7; continue;
      case 0x5cfab7:
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 5cfab7: mov eax, dword ptr [esi + 0x45]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cfaba: test eax, eax
        if (!R.zf) { pc = 0x5cfac4; continue; } // 5cfabc: jne 0x5cfac4
        pc = 0x5cfabe; continue;
      case 0x5cfabe:
        R.logic(R.m.u8(((R.esi + 0x4e) | 0) >>> 0) & 0x1, 8); // 5cfabe: test byte ptr [esi + 0x4e], 1
        if (R.zf) { pc = 0x5cfafb; continue; } // 5cfac2: je 0x5cfafb
        pc = 0x5cfac4; continue;
      case 0x5cfac4:
        R.push(0x14); // 5cfac4: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cfac6: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cfacb: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cface: test eax, eax
        if (!R.zf) { pc = 0x5cfafb; continue; } // 5cfad0: jne 0x5cfafb
        pc = 0x5cfad2; continue;
      case 0x5cfad2:
        R.logic(R.m.u8(((R.esi + 0x4e) | 0) >>> 0) & 0x1, 8); // 5cfad2: test byte ptr [esi + 0x4e], 1
        if (R.zf) { pc = 0x5cfae7; continue; } // 5cfad6: je 0x5cfae7
        pc = 0x5cfad8; continue;
      case 0x5cfad8:
        R.eax = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 5cfad8: mov eax, dword ptr [0xde1f54]
        R.push(0x1); // 5cfadd: push 1
        R.ecx = (R.m.u32(((R.eax + 0x856) | 0) >>> 0)) | 0; // 5cfadf: mov ecx, dword ptr [eax + 0x856]
        pc = 0x5cfaf5; continue; // 5cfae5: jmp 0x5cfaf5
      case 0x5cfae7:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 5cfae7: mov ecx, dword ptr [0xde1f54]
        R.push(0x0); // 5cfaed: push 0
        R.ecx = (R.m.u32(((R.ecx + 0x856) | 0) >>> 0)) | 0; // 5cfaef: mov ecx, dword ptr [ecx + 0x856]
        pc = 0x5cfaf5; continue;
      case 0x5cfaf5:
        R.push((R.ebp >>> 0)); // 5cfaf5: push ebp
        R.call(0x842c00, { n: 2, thisEcx: true, calleeClean: true }); // 5cfaf6: call 0x842c00
        pc = 0x5cfafb; continue;
      case 0x5cfafb:
        R.logic(R.m.u32(((R.esi + 0x45) | 0) >>> 0) & 0x80000, 32); // 5cfafb: test dword ptr [esi + 0x45], 0x80000
        if (R.zf) { pc = 0x5cfb2a; continue; } // 5cfb02: je 0x5cfb2a
        pc = 0x5cfb04; continue;
      case 0x5cfb04:
        R.edx = (((R.m.u8(((R.ebp + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cfb04: movsx edx, byte ptr [ebp + 0x5a]
        R.push((R.edx >>> 0)); // 5cfb08: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cfb09: call 0x90cfc0
        R.push(0x64); // 5cfb0e: push 0x64
        R.ebx = ((R.eax >>> 0)) | 0; // 5cfb10: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cfb12: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5cfb17: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5cfb1a: cmp ebx, eax
        if (R.cLE) { pc = 0x5cfb2a; continue; } // 5cfb1c: jle 0x5cfb2a
        pc = 0x5cfb1e; continue;
      case 0x5cfb1e:
        R.push(0x80000); // 5cfb1e: push 0x80000
        R.ecx = ((R.esi >>> 0)) | 0; // 5cfb23: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5cfb25: call 0x8674e0
        pc = 0x5cfb2a; continue;
      case 0x5cfb2a:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5cfb2a: mov eax, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 5cfb2e: mov ecx, dword ptr [0xae2a38]
        R.push((R.eax >>> 0)); // 5cfb34: push eax
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 5cfb35: call 0x5a0590
        R.ebx = ((R.eax >>> 0)) | 0; // 5cfb3a: mov ebx, eax
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 5cfb3c: mov eax, dword ptr [esi + 0x45]
        R.logic((R.eax >>> 0) & 0x1000000, 32); // 5cfb3f: test eax, 0x1000000
        if (R.zf) { pc = 0x5cfb93; continue; } // 5cfb44: je 0x5cfb93
        pc = 0x5cfb46; continue;
      case 0x5cfb46:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 5cfb46: test ebx, ebx
        if (R.zf) { pc = 0x5cfb82; continue; } // 5cfb48: je 0x5cfb82
        pc = 0x5cfb4a; continue;
      case 0x5cfb4a:
        R.ecx = (R.m.u32(((R.esi + 0x29) | 0) >>> 0)) | 0; // 5cfb4a: mov ecx, dword ptr [esi + 0x29]
        R.edx = (R.m.u32(((R.esi + 0x25) | 0) >>> 0)) | 0; // 5cfb4d: mov edx, dword ptr [esi + 0x25]
        R.push((R.ecx >>> 0)); // 5cfb50: push ecx
        R.push((R.edx >>> 0)); // 5cfb51: push edx
        R.ecx = (0xae2c90) | 0; // 5cfb52: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 5cfb57: call 0x54cdb0
        R.sub((R.eax >>> 0), 0x1e, 32); // 5cfb5c: cmp eax, 0x1e
        if (R.cL) { pc = 0x5cfb82; continue; } // 5cfb5f: jl 0x5cfb82
        pc = 0x5cfb61; continue;
      case 0x5cfb61:
        R.sub(R.m.u16(((R.edi + 0xd) | 0) >>> 0), 0x1388, 16); // 5cfb61: cmp word ptr [edi + 0xd], 0x1388
        if (R.cL) { pc = 0x5cfb82; continue; } // 5cfb67: jl 0x5cfb82
        pc = 0x5cfb69; continue;
      case 0x5cfb69:
        R.eax = (((R.m.u8(((R.ebp + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cfb69: movsx eax, byte ptr [ebp + 0x57]
        R.ecx = (((R.m.u16(((R.edi + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 5cfb6d: movsx ecx, word ptr [edi + 5]
        R.eax = (R.add((R.eax >>> 0), 0x64, 32)) | 0; // 5cfb71: add eax, 0x64
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5cfb74: cmp ecx, eax
        if (R.cL) { pc = 0x5cfb82; continue; } // 5cfb76: jl 0x5cfb82
        pc = 0x5cfb78; continue;
      case 0x5cfb78:
        R.sub(R.m.u8(((R.ebp + 0x18) | 0) >>> 0), 0x20, 8); // 5cfb78: cmp byte ptr [ebp + 0x18], 0x20
        if (R.cLE) { pc = 0x5cfc42; continue; } // 5cfb7c: jle 0x5cfc42
        pc = 0x5cfb82; continue;
      case 0x5cfb82:
        R.push(0x1000000); // 5cfb82: push 0x1000000
        R.ecx = ((R.esi >>> 0)) | 0; // 5cfb87: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5cfb89: call 0x8674e0
        pc = 0x5cfc42; continue; // 5cfb8e: jmp 0x5cfc42
      case 0x5cfb93:
        R.sub(R.m.u8(((R.ebp + 0x59) | 0) >>> 0), 0xf, 8); // 5cfb93: cmp byte ptr [ebp + 0x59], 0xf
        if (!R.cL) { pc = 0x5cfc42; continue; } // 5cfb97: jge 0x5cfc42
        pc = 0x5cfb9d; continue;
      case 0x5cfb9d:
        R.sub(R.m.u8(((R.ebp + 0x57) | 0) >>> 0), 0xf, 8); // 5cfb9d: cmp byte ptr [ebp + 0x57], 0xf
        if (R.cLE) { pc = 0x5cfc42; continue; } // 5cfba1: jle 0x5cfc42
        pc = 0x5cfba7; continue;
      case 0x5cfba7:
        R.sub(R.m.u8(((R.edi + 0x15) | 0) >>> 0), 0x14, 8); // 5cfba7: cmp byte ptr [edi + 0x15], 0x14
        if (R.zf) { pc = 0x5cfbb7; continue; } // 5cfbab: je 0x5cfbb7
        pc = 0x5cfbad; continue;
      case 0x5cfbad:
        R.sub(R.m.u8(((R.edi + 0x14) | 0) >>> 0), 0x14, 8); // 5cfbad: cmp byte ptr [edi + 0x14], 0x14
        if (!R.zf) { pc = 0x5cfc42; continue; } // 5cfbb1: jne 0x5cfc42
        pc = 0x5cfbb7; continue;
      case 0x5cfbb7:
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 5cfbb7: test al, 1
        if (!R.zf) { pc = 0x5cfc42; continue; } // 5cfbb9: jne 0x5cfc42
        pc = 0x5cfbbf; continue;
      case 0x5cfbbf:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5cfbbf: mov edx, dword ptr [esp + 0x1c]
        R.push((R.edx >>> 0)); // 5cfbc3: push edx
        R.push((R.ebp >>> 0)); // 5cfbc4: push ebp
        R.call(0x544520, { n: 2, thisEcx: false, calleeClean: false }); // 5cfbc5: call 0x544520
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5cfbca: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cfbcd: test eax, eax
        if (!R.zf) { pc = 0x5cfc42; continue; } // 5cfbcf: jne 0x5cfc42
        pc = 0x5cfbd1; continue;
      case 0x5cfbd1:
        R.eax = (((R.m.u8(((R.ebp + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cfbd1: movsx eax, byte ptr [ebp + 0x57]
        R.ecx = (((R.m.u16(((R.edi + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 5cfbd5: movsx ecx, word ptr [edi + 5]
        R.eax = (R.add((R.eax >>> 0), 0x69, 32)) | 0; // 5cfbd9: add eax, 0x69
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5cfbdc: cmp ecx, eax
        if (R.cLE) { pc = 0x5cfc42; continue; } // 5cfbde: jle 0x5cfc42
        pc = 0x5cfbe0; continue;
      case 0x5cfbe0:
        R.sub(R.m.u16(((R.edi + 0xd) | 0) >>> 0), 0x1482, 16); // 5cfbe0: cmp word ptr [edi + 0xd], 0x1482
        if (R.cLE) { pc = 0x5cfc42; continue; } // 5cfbe6: jle 0x5cfc42
        pc = 0x5cfbe8; continue;
      case 0x5cfbe8:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5cfbe8: mov eax, dword ptr [ebp]
        R.ecx = (0x7) | 0; // 5cfbeb: mov ecx, 7
        R.edx = R.eax < 0 ? -1 : 0; // 5cfbf0: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5cfbf1: idiv ecx
        R.eax = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 5cfbf3: movsx eax, word ptr [0xae2c90]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5cfbfa: add edx, eax
        if (!R.zf) { pc = 0x5cfc42; continue; } // 5cfbfc: jne 0x5cfc42
        pc = 0x5cfbfe; continue;
      case 0x5cfbfe:
        R.ecx = (((R.m.u8(((R.ebp + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cfbfe: movsx ecx, byte ptr [ebp + 0x5b]
        R.edx = (((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cfc02: movsx edx, byte ptr [ebp + 0x59]
        R.eax = (((R.ecx + R.edx + 0xa) | 0)) | 0; // 5cfc06: lea eax, [ecx + edx + 0xa]
        R.push((R.eax >>> 0)); // 5cfc0a: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cfc0b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cfc10: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cfc13: test eax, eax
        if (!R.zf) { pc = 0x5cfc42; continue; } // 5cfc15: jne 0x5cfc42
        pc = 0x5cfc17; continue;
      case 0x5cfc17:
        R.ecx = (R.m.u32(((R.ebx + 0x10) | 0) >>> 0)) | 0; // 5cfc17: mov ecx, dword ptr [ebx + 0x10]
        R.ebx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 5cfc1a: mov ebx, dword ptr [esi + 0xc]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 5cfc1d: mov dword ptr [esp + 0x34], ecx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 5cfc21: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.9; // 5cfc25: fmul qword ptr [0x9689d8]
        R.ftol(); // 5cfc2b: call 0x945640
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5cfc30: cmp eax, ebx
        if (R.cLE) { pc = 0x5cfc42; continue; } // 5cfc32: jle 0x5cfc42
        pc = 0x5cfc34; continue;
      case 0x5cfc34:
        R.push(0x0); // 5cfc34: push 0
        R.push(0x1000000); // 5cfc36: push 0x1000000
        R.ecx = ((R.esi >>> 0)) | 0; // 5cfc3b: mov ecx, esi
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 5cfc3d: call 0x867700
        pc = 0x5cfc42; continue;
      case 0x5cfc42:
        R.logic(R.m.u32(((R.esi + 0x45) | 0) >>> 0) & 0x100000, 32); // 5cfc42: test dword ptr [esi + 0x45], 0x100000
        if (R.zf) { pc = 0x5cfcbb; continue; } // 5cfc49: je 0x5cfcbb
        pc = 0x5cfc4b; continue;
      case 0x5cfc4b:
        R.sub(R.m.u8(((R.ebp + 0x18) | 0) >>> 0), 0x18, 8); // 5cfc4b: cmp byte ptr [ebp + 0x18], 0x18
        if (!R.cL) { pc = 0x5cfc82; continue; } // 5cfc4f: jge 0x5cfc82
        pc = 0x5cfc51; continue;
      case 0x5cfc51:
        R.edx = (((R.m.u8(((R.ebp + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cfc51: movsx edx, byte ptr [ebp + 0x5a]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cfc55: mov al, byte ptr [esi + 0x3e]
        R.ecx = (0x15) | 0; // 5cfc58: mov ecx, 0x15
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5cfc5d: sub ecx, edx
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5cfc5f: movsx edx, al
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 5cfc62: cmp edx, ecx
        if (R.cLE) { pc = 0x5cfcbb; continue; } // 5cfc64: jle 0x5cfcbb
        pc = 0x5cfc66; continue;
      case 0x5cfc66:
        R.eax = (((R.m.u8(((R.ebp + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cfc66: movsx eax, byte ptr [ebp + 0x57]
        R.push((R.eax >>> 0)); // 5cfc6a: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cfc6b: call 0x90cfc0
        R.push(0x14); // 5cfc70: push 0x14
        R.edi = ((R.eax >>> 0)) | 0; // 5cfc72: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cfc74: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5cfc79: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 5cfc7c: cmp edi, eax
        if (R.cLE) { pc = 0x5cfcbb; continue; } // 5cfc7e: jle 0x5cfcbb
        pc = 0x5cfc80; continue;
      case 0x5cfc80:
        pc = 0x5cfcaf; continue; // 5cfc80: jmp 0x5cfcaf
      case 0x5cfc82:
        R.push(0x4); // 5cfc82: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cfc84: call 0x90cfc0
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5cfc89: xor ecx, ecx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cfc8b: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cfc8e: mov cl, byte ptr [esi + 0x3f]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5cfc91: cmp ecx, eax
        if (R.cL) { pc = 0x5cfcbb; continue; } // 5cfc93: jl 0x5cfcbb
        pc = 0x5cfc95; continue;
      case 0x5cfc95:
        R.edx = (((R.m.u8(((R.ebp + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cfc95: movsx edx, byte ptr [ebp + 0x57]
        R.push((R.edx >>> 0)); // 5cfc99: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cfc9a: call 0x90cfc0
        R.push(0x64); // 5cfc9f: push 0x64
        R.edi = ((R.eax >>> 0)) | 0; // 5cfca1: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cfca3: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5cfca8: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 5cfcab: cmp edi, eax
        if (R.cLE) { pc = 0x5cfcbb; continue; } // 5cfcad: jle 0x5cfcbb
        pc = 0x5cfcaf; continue;
      case 0x5cfcaf:
        R.push(0x100000); // 5cfcaf: push 0x100000
        R.ecx = ((R.esi >>> 0)) | 0; // 5cfcb4: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5cfcb6: call 0x8674e0
        pc = 0x5cfcbb; continue;
      case 0x5cfcbb:
        R.logic(R.m.u32(((R.esi + 0x45) | 0) >>> 0) & 0x200000, 32); // 5cfcbb: test dword ptr [esi + 0x45], 0x200000
        if (R.zf) { pc = 0x5cfcea; continue; } // 5cfcc2: je 0x5cfcea
        pc = 0x5cfcc4; continue;
      case 0x5cfcc4:
        R.eax = (((R.m.u8(((R.ebp + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cfcc4: movsx eax, byte ptr [ebp + 0x57]
        R.push((R.eax >>> 0)); // 5cfcc8: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cfcc9: call 0x90cfc0
        R.push(0x32); // 5cfcce: push 0x32
        R.edi = ((R.eax >>> 0)) | 0; // 5cfcd0: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cfcd2: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5cfcd7: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 5cfcda: cmp edi, eax
        if (R.cLE) { pc = 0x5cfcea; continue; } // 5cfcdc: jle 0x5cfcea
        pc = 0x5cfcde; continue;
      case 0x5cfcde:
        R.push(0x200000); // 5cfcde: push 0x200000
        R.ecx = ((R.esi >>> 0)) | 0; // 5cfce3: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5cfce5: call 0x8674e0
        pc = 0x5cfcea; continue;
      case 0x5cfcea:
        R.logic(R.m.u32(((R.esi + 0x45) | 0) >>> 0) & 0x2000000, 32); // 5cfcea: test dword ptr [esi + 0x45], 0x2000000
        if (R.zf) { pc = 0x5cfd53; continue; } // 5cfcf1: je 0x5cfd53
        pc = 0x5cfcf3; continue;
      case 0x5cfcf3:
        R.ecx = (((R.m.u8(((R.ebp + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cfcf3: movsx ecx, byte ptr [ebp + 0x57]
        R.ecx = (R.add((R.ecx >>> 0), 0xf, 32)) | 0; // 5cfcf7: add ecx, 0xf
        R.push((R.ecx >>> 0)); // 5cfcfa: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cfcfb: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cfd00: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cfd03: test eax, eax
        if (R.zf) { pc = 0x5cfd33; continue; } // 5cfd05: je 0x5cfd33
        pc = 0x5cfd07; continue;
      case 0x5cfd07:
        R.sub(R.m.u8(((R.esi + 0x3e) | 0) >>> 0), 0x1, 8); // 5cfd07: cmp byte ptr [esi + 0x3e], 1
        if (!R.cLE) { pc = 0x5cfd33; continue; } // 5cfd0b: jg 0x5cfd33
        pc = 0x5cfd0d; continue;
      case 0x5cfd0d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cfd0d: mov al, byte ptr [esi + 0x44]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5cfd10: movsx ecx, al
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffffb, 32)) | 0; // 5cfd13: add ecx, -5
        R.sub((R.ecx >>> 0), 0x64, 32); // 5cfd16: cmp ecx, 0x64
        if (R.cLE) { pc = 0x5cfd21; continue; } // 5cfd19: jle 0x5cfd21
        pc = 0x5cfd1b; continue;
      case 0x5cfd1b:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x64); // 5cfd1b: mov byte ptr [esi + 0x44], 0x64
        pc = 0x5cfd53; continue; // 5cfd1f: jmp 0x5cfd53
      case 0x5cfd21:
        R.sub((R.ecx >>> 0), 0xffffff9c, 32); // 5cfd21: cmp ecx, -0x64
        if (!R.cL) { pc = 0x5cfd2c; continue; } // 5cfd24: jge 0x5cfd2c
        pc = 0x5cfd26; continue;
      case 0x5cfd26:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x9c); // 5cfd26: mov byte ptr [esi + 0x44], 0x9c
        pc = 0x5cfd53; continue; // 5cfd2a: jmp 0x5cfd53
      case 0x5cfd2c:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 5cfd2c: sub al, 5
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5cfd2e: mov byte ptr [esi + 0x44], al
        pc = 0x5cfd53; continue; // 5cfd31: jmp 0x5cfd53
      case 0x5cfd33:
        R.push(0x2000000); // 5cfd33: push 0x2000000
        R.ecx = ((R.esi >>> 0)) | 0; // 5cfd38: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5cfd3a: call 0x8674e0
        R.ecx = ((R.esi >>> 0)) | 0; // 5cfd3f: mov ecx, esi
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 5cfd41: call 0x8676f0
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 5cfd46: test al, 0x40
        if (R.zf) { pc = 0x5cfd53; continue; } // 5cfd48: je 0x5cfd53
        pc = 0x5cfd4a; continue;
      case 0x5cfd4a:
        R.push(0x40); // 5cfd4a: push 0x40
        R.ecx = ((R.esi >>> 0)) | 0; // 5cfd4c: mov ecx, esi
        R.call(0x8676d0, { n: 1, thisEcx: true, calleeClean: true }); // 5cfd4e: call 0x8676d0
        pc = 0x5cfd53; continue;
      case 0x5cfd53:
        R.ecx = ((R.esi >>> 0)) | 0; // 5cfd53: mov ecx, esi
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 5cfd55: call 0x8676f0
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 5cfd5a: test al, 0x40
        if (R.zf) { pc = 0x5cfd82; continue; } // 5cfd5c: je 0x5cfd82
        pc = 0x5cfd5e; continue;
      case 0x5cfd5e:
        R.edx = (((R.m.u8(((R.ebp + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cfd5e: movsx edx, byte ptr [ebp + 0x57]
        R.edx = (R.add((R.edx >>> 0), 0x5, 32)) | 0; // 5cfd62: add edx, 5
        R.push((R.edx >>> 0)); // 5cfd65: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cfd66: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cfd6b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cfd6e: test eax, eax
        if (R.zf) { pc = 0x5cfd79; continue; } // 5cfd70: je 0x5cfd79
        pc = 0x5cfd72; continue;
      case 0x5cfd72:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cfd72: mov al, byte ptr [esi + 0x3e]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5cfd75: test al, al
        if (R.cLE) { pc = 0x5cfd82; continue; } // 5cfd77: jle 0x5cfd82
        pc = 0x5cfd79; continue;
      case 0x5cfd79:
        R.push(0x40); // 5cfd79: push 0x40
        R.ecx = ((R.esi >>> 0)) | 0; // 5cfd7b: mov ecx, esi
        R.call(0x8676d0, { n: 1, thisEcx: true, calleeClean: true }); // 5cfd7d: call 0x8676d0
        pc = 0x5cfd82; continue;
      case 0x5cfd82:
        R.ecx = ((R.esi >>> 0)) | 0; // 5cfd82: mov ecx, esi
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 5cfd84: call 0x8676f0
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5cfd89: test ah, 1
        if (R.zf) { pc = 0x5cfdae; continue; } // 5cfd8c: je 0x5cfdae
        pc = 0x5cfd8e; continue;
      case 0x5cfd8e:
        R.eax = (((R.m.u8(((R.ebp + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cfd8e: movsx eax, byte ptr [ebp + 0x57]
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 5cfd92: add eax, 5
        R.push((R.eax >>> 0)); // 5cfd95: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cfd96: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cfd9b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cfd9e: test eax, eax
        if (!R.zf) { pc = 0x5cfdae; continue; } // 5cfda0: jne 0x5cfdae
        pc = 0x5cfda2; continue;
      case 0x5cfda2:
        R.push(0x100); // 5cfda2: push 0x100
        R.ecx = ((R.esi >>> 0)) | 0; // 5cfda7: mov ecx, esi
        R.call(0x8676d0, { n: 1, thisEcx: true, calleeClean: true }); // 5cfda9: call 0x8676d0
        pc = 0x5cfdae; continue;
      case 0x5cfdae:
        R.ecx = ((R.esi >>> 0)) | 0; // 5cfdae: mov ecx, esi
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 5cfdb0: call 0x8676f0
        R.logic(((R.eax >>> 0) & 0xff) & 0x80, 8); // 5cfdb5: test al, 0x80
        if (R.zf) { pc = 0x5cfe05; continue; } // 5cfdb7: je 0x5cfe05
        pc = 0x5cfdb9; continue;
      case 0x5cfdb9:
        R.ecx = (((R.m.u8(((R.ebp + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cfdb9: movsx ecx, byte ptr [ebp + 0x57]
        R.ecx = (R.add((R.ecx >>> 0), 0x5, 32)) | 0; // 5cfdbd: add ecx, 5
        R.push((R.ecx >>> 0)); // 5cfdc0: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cfdc1: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cfdc6: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cfdc9: test eax, eax
        if (!R.zf) { pc = 0x5cfddb; continue; } // 5cfdcb: jne 0x5cfddb
        pc = 0x5cfdcd; continue;
      case 0x5cfdcd:
        R.push(0x80); // 5cfdcd: push 0x80
        R.ecx = ((R.esi >>> 0)) | 0; // 5cfdd2: mov ecx, esi
        R.call(0x8676d0, { n: 1, thisEcx: true, calleeClean: true }); // 5cfdd4: call 0x8676d0
        pc = 0x5cfe05; continue; // 5cfdd9: jmp 0x5cfe05
      case 0x5cfddb:
        R.sub(R.m.u8(((R.ebp + 0x5d) | 0) >>> 0), 0x6, 8); // 5cfddb: cmp byte ptr [ebp + 0x5d], 6
        if (!R.cL) { pc = 0x5cfe05; continue; } // 5cfddf: jge 0x5cfe05
        pc = 0x5cfde1; continue;
      case 0x5cfde1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cfde1: mov al, byte ptr [esi + 0x44]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5cfde4: movsx ecx, al
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffffb, 32)) | 0; // 5cfde7: add ecx, -5
        R.sub((R.ecx >>> 0), 0x64, 32); // 5cfdea: cmp ecx, 0x64
        if (R.cLE) { pc = 0x5cfdf5; continue; } // 5cfded: jle 0x5cfdf5
        pc = 0x5cfdef; continue;
      case 0x5cfdef:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x64); // 5cfdef: mov byte ptr [esi + 0x44], 0x64
        pc = 0x5cfe05; continue; // 5cfdf3: jmp 0x5cfe05
      case 0x5cfdf5:
        R.sub((R.ecx >>> 0), 0xffffff9c, 32); // 5cfdf5: cmp ecx, -0x64
        if (!R.cL) { pc = 0x5cfe00; continue; } // 5cfdf8: jge 0x5cfe00
        pc = 0x5cfdfa; continue;
      case 0x5cfdfa:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x9c); // 5cfdfa: mov byte ptr [esi + 0x44], 0x9c
        pc = 0x5cfe05; continue; // 5cfdfe: jmp 0x5cfe05
      case 0x5cfe00:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 5cfe00: sub al, 5
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5cfe02: mov byte ptr [esi + 0x44], al
        pc = 0x5cfe05; continue;
      case 0x5cfe05:
        R.logic(R.m.u32(((R.esi + 0x45) | 0) >>> 0) & 0x4000000, 32); // 5cfe05: test dword ptr [esi + 0x45], 0x4000000
        if (R.zf) { pc = 0x5cfe43; continue; } // 5cfe0c: je 0x5cfe43
        pc = 0x5cfe0e; continue;
      case 0x5cfe0e:
        R.eax = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 5cfe0e: movsx eax, word ptr [0xae2c90]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5cfe15: mov ecx, dword ptr [ebp]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5cfe18: add eax, ecx
        R.ecx = (0xa) | 0; // 5cfe1a: mov ecx, 0xa
        R.edx = R.eax < 0 ? -1 : 0; // 5cfe1f: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5cfe20: idiv ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5cfe22: test edx, edx
        if (R.zf) { pc = 0x5cfe37; continue; } // 5cfe24: je 0x5cfe37
        pc = 0x5cfe26; continue;
      case 0x5cfe26:
        R.edx = (((R.m.u8(((R.ebp + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cfe26: movsx edx, byte ptr [ebp + 0x57]
        R.push((R.edx >>> 0)); // 5cfe2a: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cfe2b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cfe30: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cfe33: test eax, eax
        if (!R.zf) { pc = 0x5cfe43; continue; } // 5cfe35: jne 0x5cfe43
        pc = 0x5cfe37; continue;
      case 0x5cfe37:
        R.push(0x4000000); // 5cfe37: push 0x4000000
        R.ecx = ((R.esi >>> 0)) | 0; // 5cfe3c: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5cfe3e: call 0x8674e0
        pc = 0x5cfe43; continue;
      case 0x5cfe43:
        R.sub(R.m.u8(((R.ebp + 0x3d) | 0) >>> 0), 0xb, 8); // 5cfe43: cmp byte ptr [ebp + 0x3d], 0xb
        if (!R.zf) { pc = 0x5cff5a; continue; } // 5cfe47: jne 0x5cff5a
        pc = 0x5cfe4d; continue;
      case 0x5cfe4d:
        R.logic(R.m.u8(((R.esi + 0x45) | 0) >>> 0) & 0x10, 8); // 5cfe4d: test byte ptr [esi + 0x45], 0x10
        if (R.zf) { pc = 0x5cff5a; continue; } // 5cfe51: je 0x5cff5a
        pc = 0x5cfe57; continue;
      case 0x5cfe57:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5cfe57: mov eax, dword ptr [esp + 0x1c]
        R.push((R.eax >>> 0)); // 5cfe5b: push eax
        R.push((R.ebp >>> 0)); // 5cfe5c: push ebp
        R.call(0x544520, { n: 2, thisEcx: false, calleeClean: false }); // 5cfe5d: call 0x544520
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5cfe62: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cfe65: test eax, eax
        if (!R.zf) { pc = 0x5cff5a; continue; } // 5cfe67: jne 0x5cff5a
        pc = 0x5cfe6d; continue;
      case 0x5cfe6d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cfe6d: mov al, byte ptr [esp + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5cfe71: test al, al
        if (!R.zf) { pc = 0x5cff5a; continue; } // 5cfe73: jne 0x5cff5a
        pc = 0x5cfe79; continue;
      case 0x5cfe79:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cfe79: mov al, byte ptr [esi + 0x3f]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5cfe7c: test al, al
        if (!R.zf) { pc = 0x5cff5a; continue; } // 5cfe7e: jne 0x5cff5a
        pc = 0x5cfe84; continue;
      case 0x5cfe84:
        R.sub(R.m.u8(((R.esi + 0x3e) | 0) >>> 0), 0x1, 8); // 5cfe84: cmp byte ptr [esi + 0x3e], 1
        if (R.cLE) { pc = 0x5cff5a; continue; } // 5cfe88: jle 0x5cff5a
        pc = 0x5cfe8e; continue;
      case 0x5cfe8e:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cfe8e: mov bl, byte ptr [esi + 0x3d]
        R.push(0x64); // 5cfe91: push 0x64
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cfe93: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cfe98: movsx ecx, byte ptr [ebp + 0x59]
        R.edx = (0xa) | 0; // 5cfe9c: mov edx, 0xa
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cfea1: add esp, 4
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5cfea4: sub edx, ecx
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 5cfea6: shl edx, 1
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5cfea8: sub edx, eax
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5cfeaa: movsx eax, bl
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5cfead: cmp eax, edx
        if (!R.cL) { pc = 0x5cff5a; continue; } // 5cfeaf: jge 0x5cff5a
        pc = 0x5cfeb5; continue;
      case 0x5cfeb5:
        R.push(0xa); // 5cfeb5: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cfeb7: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.ebp + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cfebc: movsx ecx, byte ptr [ebp + 0x57]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cfec0: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5cfec3: cmp ecx, eax
        if (R.cLE) { pc = 0x5cff5a; continue; } // 5cfec5: jle 0x5cff5a
        pc = 0x5cfecb; continue;
      case 0x5cfecb:
        R.push(0x5); // 5cfecb: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cfecd: call 0x90cfc0
        R.edx = (((R.m.u8(((R.ebp + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cfed2: movsx edx, byte ptr [ebp + 0x5b]
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 5cfed6: add eax, 5
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cfed9: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5cfedc: cmp edx, eax
        if (!R.cL) { pc = 0x5cff5a; continue; } // 5cfede: jge 0x5cff5a
        pc = 0x5cfee0; continue;
      case 0x5cfee0:
        R.push(0x5); // 5cfee0: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cfee2: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.ebp + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cfee7: movsx ecx, byte ptr [ebp + 0x5d]
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 5cfeeb: add eax, 5
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cfeee: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5cfef1: cmp ecx, eax
        if (!R.cL) { pc = 0x5cff5a; continue; } // 5cfef3: jge 0x5cff5a
        pc = 0x5cfef5; continue;
      case 0x5cfef5:
        R.push(0xbb8); // 5cfef5: push 0xbb8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cfefa: call 0x90cfc0
        R.edx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5cfeff: mov edx, dword ptr [ebp + 0x61]
        R.eax = (R.add((R.eax >>> 0), 0x5dc, 32)) | 0; // 5cff02: add eax, 0x5dc
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cff07: add esp, 4
        R.ecx = (((R.m.u16(((R.edx + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 5cff0a: movsx ecx, word ptr [edx + 0xb]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5cff0e: cmp ecx, eax
        if (R.cLE) { pc = 0x5cff5a; continue; } // 5cff10: jle 0x5cff5a
        pc = 0x5cff12; continue;
      case 0x5cff12:
        R.sub(R.m.u8(((R.ebp + 0x18) | 0) >>> 0), 0x13, 8); // 5cff12: cmp byte ptr [ebp + 0x18], 0x13
        if (R.cLE) { pc = 0x5cff5a; continue; } // 5cff16: jle 0x5cff5a
        pc = 0x5cff18; continue;
      case 0x5cff18:
        R.edx = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 5cff18: movsx edx, word ptr [0xae2c90]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5cff1f: mov eax, dword ptr [ebp]
        R.ecx = (0xe) | 0; // 5cff22: mov ecx, 0xe
        R.eax = (((R.edx + R.eax + 0x8) | 0)) | 0; // 5cff27: lea eax, [edx + eax + 8]
        R.edx = R.eax < 0 ? -1 : 0; // 5cff2b: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5cff2c: idiv ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5cff2e: test edx, edx
        if (!R.zf) { pc = 0x5cff5a; continue; } // 5cff30: jne 0x5cff5a
        pc = 0x5cff32; continue;
      case 0x5cff32:
        R.edx = (((R.m.u8(((R.ebp + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cff32: movsx edx, byte ptr [ebp + 0x5b]
        R.push((R.edx >>> 0)); // 5cff36: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cff37: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cff3c: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cff3f: test eax, eax
        if (!R.zf) { pc = 0x5cff5a; continue; } // 5cff41: jne 0x5cff5a
        pc = 0x5cff43; continue;
      case 0x5cff43:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5cff43: mov edi, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 5cff47: mov ecx, dword ptr [0xb6b7c8]
        R.push((R.eax >>> 0)); // 5cff4d: push eax
        R.push((R.eax >>> 0)); // 5cff4e: push eax
        R.push(0x23); // 5cff4f: push 0x23
        R.push((R.edi >>> 0)); // 5cff51: push edi
        R.push((R.ebp >>> 0)); // 5cff52: push ebp
        R.call(0x72c1f0, { n: 5, thisEcx: true, calleeClean: true }); // 5cff53: call 0x72c1f0
        pc = 0x5cff5e; continue; // 5cff58: jmp 0x5cff5e
      case 0x5cff5a:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5cff5a: mov edi, dword ptr [esp + 0x1c]
        pc = 0x5cff5e; continue;
      case 0x5cff5e:
        R.ecx = ((R.esi >>> 0)) | 0; // 5cff5e: mov ecx, esi
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 5cff60: call 0x8676f0
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 5cff65: test al, 0x20
        if (R.zf) { pc = 0x5cff8c; continue; } // 5cff67: je 0x5cff8c
        pc = 0x5cff69; continue;
      case 0x5cff69:
        R.eax = (((R.m.u8(((R.ebp + 0x5c) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cff69: movsx eax, byte ptr [ebp + 0x5c]
        R.push((R.eax >>> 0)); // 5cff6d: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cff6e: call 0x90cfc0
        R.push(0x32); // 5cff73: push 0x32
        R.ebx = ((R.eax >>> 0)) | 0; // 5cff75: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cff77: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5cff7c: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5cff7f: cmp ebx, eax
        if (R.cL) { pc = 0x5cff8c; continue; } // 5cff81: jl 0x5cff8c
        pc = 0x5cff83; continue;
      case 0x5cff83:
        R.push(0x20); // 5cff83: push 0x20
        R.ecx = ((R.esi >>> 0)) | 0; // 5cff85: mov ecx, esi
        R.call(0x8676d0, { n: 1, thisEcx: true, calleeClean: true }); // 5cff87: call 0x8676d0
        pc = 0x5cff8c; continue;
      case 0x5cff8c:
        R.logic(R.m.u32(((R.esi + 0x45) | 0) >>> 0) & 0x8000000, 32); // 5cff8c: test dword ptr [esi + 0x45], 0x8000000
        if (R.zf) { pc = 0x5cffdf; continue; } // 5cff93: je 0x5cffdf
        pc = 0x5cff95; continue;
      case 0x5cff95:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cff95: mov al, byte ptr [esi + 0x44]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5cff98: movsx ecx, al
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffffb, 32)) | 0; // 5cff9b: add ecx, -5
        R.sub((R.ecx >>> 0), 0x64, 32); // 5cff9e: cmp ecx, 0x64
        if (R.cLE) { pc = 0x5cffa9; continue; } // 5cffa1: jle 0x5cffa9
        pc = 0x5cffa3; continue;
      case 0x5cffa3:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x64); // 5cffa3: mov byte ptr [esi + 0x44], 0x64
        pc = 0x5cffb9; continue; // 5cffa7: jmp 0x5cffb9
      case 0x5cffa9:
        R.sub((R.ecx >>> 0), 0xffffff9c, 32); // 5cffa9: cmp ecx, -0x64
        if (!R.cL) { pc = 0x5cffb4; continue; } // 5cffac: jge 0x5cffb4
        pc = 0x5cffae; continue;
      case 0x5cffae:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x9c); // 5cffae: mov byte ptr [esi + 0x44], 0x9c
        pc = 0x5cffb9; continue; // 5cffb2: jmp 0x5cffb9
      case 0x5cffb4:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 5cffb4: sub al, 5
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5cffb6: mov byte ptr [esi + 0x44], al
        pc = 0x5cffb9; continue;
      case 0x5cffb9:
        R.ecx = (((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 5cffb9: movsx ecx, byte ptr [ebp + 0x59]
        R.push((R.ecx >>> 0)); // 5cffbd: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cffbe: call 0x90cfc0
        R.push(0x4b); // 5cffc3: push 0x4b
        R.ebx = ((R.eax >>> 0)) | 0; // 5cffc5: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5cffc7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5cffcc: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5cffcf: cmp ebx, eax
        if (R.cL) { pc = 0x5cffdf; continue; } // 5cffd1: jl 0x5cffdf
        pc = 0x5cffd3; continue;
      case 0x5cffd3:
        R.push(0x8000000); // 5cffd3: push 0x8000000
        R.ecx = ((R.esi >>> 0)) | 0; // 5cffd8: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5cffda: call 0x8674e0
        pc = 0x5cffdf; continue;
      case 0x5cffdf:
        R.logic(R.m.u32(((R.esi + 0x45) | 0) >>> 0) & 0x40000, 32); // 5cffdf: test dword ptr [esi + 0x45], 0x40000
        if (R.zf) { pc = 0x5d0041; continue; } // 5cffe6: je 0x5d0041
        pc = 0x5cffe8; continue;
      case 0x5cffe8:
        R.sub(R.m.u8(((R.ebp + 0x5a) | 0) >>> 0), 0x6, 8); // 5cffe8: cmp byte ptr [ebp + 0x5a], 6
        if (!R.cL) { pc = 0x5d0012; continue; } // 5cffec: jge 0x5d0012
        pc = 0x5cffee; continue;
      case 0x5cffee:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cffee: mov al, byte ptr [esi + 0x44]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5cfff1: movsx ecx, al
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffffb, 32)) | 0; // 5cfff4: add ecx, -5
        R.sub((R.ecx >>> 0), 0x64, 32); // 5cfff7: cmp ecx, 0x64
        if (R.cLE) { pc = 0x5d0002; continue; } // 5cfffa: jle 0x5d0002
        pc = 0x5cfffc; continue;
      case 0x5cfffc:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x64); // 5cfffc: mov byte ptr [esi + 0x44], 0x64
        pc = 0x5d0012; continue; // 5d0000: jmp 0x5d0012
      case 0x5d0002:
        R.sub((R.ecx >>> 0), 0xffffff9c, 32); // 5d0002: cmp ecx, -0x64
        if (!R.cL) { pc = 0x5d000d; continue; } // 5d0005: jge 0x5d000d
        pc = 0x5d0007; continue;
      case 0x5d0007:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x9c); // 5d0007: mov byte ptr [esi + 0x44], 0x9c
        pc = 0x5d0012; continue; // 5d000b: jmp 0x5d0012
      case 0x5d000d:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 5d000d: sub al, 5
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d000f: mov byte ptr [esi + 0x44], al
        pc = 0x5d0012; continue;
      case 0x5d0012:
        R.edx = (((R.m.u8(((R.ebp + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d0012: movsx edx, byte ptr [ebp + 0x5a]
        R.push((R.edx >>> 0)); // 5d0016: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d0017: call 0x90cfc0
        R.push(0x32); // 5d001c: push 0x32
        R.edi = ((R.eax >>> 0)) | 0; // 5d001e: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d0020: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d0025: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 5d0028: cmp edi, eax
        if (R.cL) { pc = 0x5d0e23; continue; } // 5d002a: jl 0x5d0e23
        pc = 0x5d0030; continue;
      case 0x5d0030:
        R.push(0x40000); // 5d0030: push 0x40000
        R.ecx = ((R.esi >>> 0)) | 0; // 5d0035: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5d0037: call 0x8674e0
        pc = 0x5d0e23; continue; // 5d003c: jmp 0x5d0e23
      case 0x5d0041:
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5d0041: mov eax, dword ptr [ebp + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d0044: test eax, eax
        if (R.zf) { pc = 0x5d0e23; continue; } // 5d0046: je 0x5d0e23
        pc = 0x5d004c; continue;
      case 0x5d004c:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5d004c: test edi, edi
        if (R.zf) { pc = 0x5d02b5; continue; } // 5d004e: je 0x5d02b5
        pc = 0x5d0054; continue;
      case 0x5d0054:
        R.eax = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 5d0054: mov eax, dword ptr [edi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d005a: test eax, eax
        if (R.zf) { pc = 0x5d02b5; continue; } // 5d005c: je 0x5d02b5
        pc = 0x5d0062; continue;
      case 0x5d0062:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d0062: mov al, byte ptr [esp + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d0066: test al, al
        if (!R.zf) { pc = 0x5d02b5; continue; } // 5d0068: jne 0x5d02b5
        pc = 0x5d006e; continue;
      case 0x5d006e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d006e: mov al, byte ptr [ebp + 0x22]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d0071: test al, al
        if (!R.zf) { pc = 0x5d02b5; continue; } // 5d0073: jne 0x5d02b5
        pc = 0x5d0079; continue;
      case 0x5d0079:
        R.sub(R.m.u8(((R.ebp + 0x18) | 0) >>> 0), 0x16, 8); // 5d0079: cmp byte ptr [ebp + 0x18], 0x16
        if (!R.cL) { pc = 0x5d02b5; continue; } // 5d007d: jge 0x5d02b5
        pc = 0x5d0083; continue;
      case 0x5d0083:
        R.push(0xae2c90); // 5d0083: push 0xae2c90
        R.push((R.edi >>> 0)); // 5d0088: push edi
        R.call(0x547770, { n: 2, thisEcx: false, calleeClean: false }); // 5d0089: call 0x547770
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d008e: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d0091: test eax, eax
        if (R.zf) { pc = 0x5d02b5; continue; } // 5d0093: je 0x5d02b5
        pc = 0x5d0099; continue;
      case 0x5d0099:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 5d0099: mov ecx, dword ptr [0xb63d28]
        R.push((R.ebp >>> 0)); // 5d009f: push ebp
        R.call(0x62c400, { n: 1, thisEcx: true, calleeClean: true }); // 5d00a0: call 0x62c400
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d00a5: test al, al
        if (!R.zf) { pc = 0x5d02b5; continue; } // 5d00a7: jne 0x5d02b5
        pc = 0x5d00ad; continue;
      case 0x5d00ad:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d00ad: mov bl, byte ptr [esi + 0x3d]
        R.push(0x28); // 5d00b0: push 0x28
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d00b2: call 0x90cfc0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d00b7: movsx ecx, bl
        R.eax = (R.sub((R.eax >>> 0), 0x14, 32)) | 0; // 5d00ba: sub eax, 0x14
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d00bd: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5d00c0: cmp ecx, eax
        if (R.cLE) { pc = 0x5d02b5; continue; } // 5d00c2: jle 0x5d02b5
        pc = 0x5d00c8; continue;
      case 0x5d00c8:
        R.push(0x7d0); // 5d00c8: push 0x7d0
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d00cd: call 0x90cfc0
        R.edx = (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d00d2: movsx edx, word ptr [edi + 0x80]
        R.eax = (R.add((R.eax >>> 0), 0x1770, 32)) | 0; // 5d00d9: add eax, 0x1770
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d00de: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5d00e1: cmp edx, eax
        if (!R.cLE) { pc = 0x5d0126; continue; } // 5d00e3: jg 0x5d0126
        pc = 0x5d00e5; continue;
      case 0x5d00e5:
        R.ecx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5d00e5: mov ecx, dword ptr [ebp + 0x61]
        R.eax = (((R.m.u16(((R.ecx + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d00e8: movsx eax, word ptr [ecx + 0xb]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x7) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d00ec: mov cx, word ptr [ecx + 7]
        { const p = BigInt(((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) * BigInt(25); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = ((R.ecx & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 5d00f0: imul cx, cx, 0x19
        R.edx = R.eax < 0 ? -1 : 0; // 5d00f4: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5d00f5: sub eax, edx
        R.edx = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 5d00f7: mov edx, dword ptr [edi + 0xcf]
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 5d00fd: sar eax, 1
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5d00ff: add eax, ecx
        R.push((R.eax >>> 0)); // 5d0101: push eax
        R.push(0x1); // 5d0102: push 1
        R.push((R.edi >>> 0)); // 5d0104: push edi
        R.push((R.ebp >>> 0)); // 5d0105: push ebp
        R.push((R.edx >>> 0)); // 5d0106: push edx
        R.call(0x6e86d0, { n: 0, thisEcx: true, calleeClean: false }); // 5d0107: call 0x6e86d0
        R.push(0x14); // 5d010c: push 0x14
        R.ebx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d010e: movsx ebx, ax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d0111: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0x82, 32)) | 0; // 5d0116: add eax, 0x82
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 5d011b: add esp, 0x18
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5d011e: cmp ebx, eax
        if (R.cLE) { pc = 0x5d02b5; continue; } // 5d0120: jle 0x5d02b5
        pc = 0x5d0126; continue;
      case 0x5d0126:
        R.eax = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d0126: movsx eax, word ptr [0xae2c90]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5d012d: mov ecx, dword ptr [ebp]
        R.eax = (((R.eax + R.ecx + 0x5) | 0)) | 0; // 5d0130: lea eax, [eax + ecx + 5]
        R.ecx = (0xe) | 0; // 5d0134: mov ecx, 0xe
        R.edx = R.eax < 0 ? -1 : 0; // 5d0139: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5d013a: idiv ecx
        R.sub((R.edx >>> 0), 0x9, 32); // 5d013c: cmp edx, 9
        if (!R.zf) { pc = 0x5d02b5; continue; } // 5d013f: jne 0x5d02b5
        pc = 0x5d0145; continue;
      case 0x5d0145:
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 5d0145: mov ecx, dword ptr [0xb74350]
        R.fpush(R.f64(((R.ecx + 0x18) | 0))); // 5d014b: fld qword ptr [ecx + 0x18]
        R.fcom(R.st[0], 0.0); R.fpop(); // 5d014e: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d0154: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 5d0156: test ah, 0x40
        if (!R.zf) { pc = 0x5d0163; continue; } // 5d0159: jne 0x5d0163
        pc = 0x5d015b; continue;
      case 0x5d015b:
        R.fpush(R.f64(((R.ecx + 0x10) | 0))); // 5d015b: fld qword ptr [ecx + 0x10]
        R.st[0] = R.st[0] / R.f64(((R.ecx + 0x18) | 0)); // 5d015e: fdiv qword ptr [ecx + 0x18]
        pc = 0x5d0169; continue; // 5d0161: jmp 0x5d0169
      case 0x5d0163:
        R.fpush(6.8); // 5d0163: fld qword ptr [0x968998]
        pc = 0x5d0169; continue;
      case 0x5d0169:
        R.m.wf32(((R.esp + 0x30) | 0) >>> 0, R.st[0]); R.fpop(); // 5d0169: fstp dword ptr [esp + 0x30]
        R.push((R.edi >>> 0)); // 5d016d: push edi
        R.push((R.ebp >>> 0)); // 5d016e: push ebp
        R.call(0x7c3a40, { n: 2, thisEcx: false, calleeClean: true }); // 5d016f: call 0x7c3a40
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d0174: movsx edx, ax
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5d0177: mov eax, dword ptr [ebp + 0x61]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 5d017a: mov ecx, dword ptr [0xb74350]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 5d0180: mov dword ptr [esp + 0x34], edx
        R.push(0x40d00000); // 5d0184: push 0x40d00000
        R.fpush(R.m.s32(((R.esp + 0x38) | 0) >>> 0)); // 5d0189: fild dword ptr [esp + 0x38]
        R.push(0x1); // 5d018d: push 1
        R.push(0x6); // 5d018f: push 6
        R.push((R.eax >>> 0)); // 5d0191: push eax
        R.m.wf32(((R.esp + 0x54) | 0) >>> 0, R.st[0]); R.fpop(); // 5d0192: fstp dword ptr [esp + 0x54]
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 5d0196: call 0x7c1e30
        R.ecx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5d019b: mov ecx, dword ptr [ebp + 0x61]
        R.push(0x40d00000); // 5d019e: push 0x40d00000
        R.m.wf32(((R.esp + 0x64) | 0) >>> 0, R.st[0]); R.fpop(); // 5d01a3: fstp dword ptr [esp + 0x64]
        R.push(0x11); // 5d01a7: push 0x11
        R.push(0x6); // 5d01a9: push 6
        R.push((R.ecx >>> 0)); // 5d01ab: push ecx
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 5d01ac: mov ecx, dword ptr [0xb74350]
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 5d01b2: call 0x7c1e30
        R.edx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5d01b7: mov edx, dword ptr [ebp + 0x61]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 5d01ba: mov ecx, dword ptr [0xb74350]
        R.m.wf32(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 5d01c0: fstp dword ptr [esp + 0x20]
        R.push((R.edx >>> 0)); // 5d01c4: push edx
        R.call(0x7c1950, { n: 1, thisEcx: false, calleeClean: true }); // 5d01c5: call 0x7c1950
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d01ca: movsx eax, al
        R.ecx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5d01cd: mov ecx, dword ptr [ebp + 0x61]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 5d01d0: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 5d01d4: fild dword ptr [esp + 0x34]
        R.push((R.ecx >>> 0)); // 5d01d8: push ecx
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 5d01d9: mov ecx, dword ptr [0xb74350]
        R.st[0] = R.st[0] * 0.2; // 5d01df: fmul qword ptr [0x968918]
        R.m.wf32(((R.esp + 0x30) | 0) >>> 0, R.st[0]); R.fpop(); // 5d01e5: fstp dword ptr [esp + 0x30]
        R.call(0x7c1a60, { n: 1, thisEcx: false, calleeClean: true, float: true }); // 5d01e9: call 0x7c1a60
        R.fpush(R.f32(((R.esp + 0x44) | 0))); // 5d01ee: fld dword ptr [esp + 0x44]
        R.fcom(R.st[0], 100.0); R.fpop(); // 5d01f2: fcomp dword ptr [0x968960]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d01f8: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d01fa: test ah, 1
        if (R.zf) { pc = 0x5d0e21; continue; } // 5d01fd: je 0x5d0e21
        pc = 0x5d0203; continue;
      case 0x5d0203:
        R.fcom(R.st[0], 7.0); R.fpop(); // 5d0203: fcomp qword ptr [0x968988]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d0209: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d020b: test ah, 1
        if (!R.zf) { pc = 0x5d0e23; continue; } // 5d020e: jne 0x5d0e23
        pc = 0x5d0214; continue;
      case 0x5d0214:
        R.push(0x5); // 5d0214: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d0216: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0x3, 32)) | 0; // 5d021b: add eax, 3
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d021e: add esp, 4
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 5d0221: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 5d0225: fild dword ptr [esp + 0x34]
        R.fcom(R.st[0], R.f32(((R.esp + 0x60) | 0))); R.fpop(); // 5d0229: fcomp dword ptr [esp + 0x60]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d022d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d022f: test ah, 1
        if (R.zf) { pc = 0x5d0e23; continue; } // 5d0232: je 0x5d0e23
        pc = 0x5d0238; continue;
      case 0x5d0238:
        R.fpush(R.f32(((R.esp + 0x2c) | 0))); // 5d0238: fld dword ptr [esp + 0x2c]
        R.fpush(R.f32(((R.esp + 0x30) | 0))); // 5d023c: fld dword ptr [esp + 0x30]
        R.st[0] = R.st[0] + 0.7; // 5d0240: fadd qword ptr [0x968e40]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 5d0246: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d0248: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d024a: test ah, 1
        if (R.zf) { pc = 0x5d0e23; continue; } // 5d024d: je 0x5d0e23
        pc = 0x5d0253; continue;
      case 0x5d0253:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 5d0253: fld dword ptr [esp + 0x20]
        R.push(0x6); // 5d0257: push 6
        R.m.wf64(((R.esp + 0x50) | 0) >>> 0, R.st[0]); R.fpop(); // 5d0259: fstp qword ptr [esp + 0x50]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d025d: call 0x90cfc0
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 5d0262: mov dword ptr [esp + 0x38], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d0266: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 5d0269: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.1; // 5d026d: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x30) | 0)); // 5d0273: fadd dword ptr [esp + 0x30]
        R.fcom(R.st[0], R.f64(((R.esp + 0x4c) | 0))); R.fpop(); // 5d0277: fcomp qword ptr [esp + 0x4c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d027b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d027d: test ah, 1
        if (R.zf) { pc = 0x5d0e23; continue; } // 5d0280: je 0x5d0e23
        pc = 0x5d0286; continue;
      case 0x5d0286:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5d0286: mov eax, dword ptr [edi]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 5d0288: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((0xae2d14) | 0) >>> 0)) | 0; // 5d028b: mov eax, dword ptr [0xae2d14]
        R.sub(R.m.u8(((R.eax + R.edx * 2 + 0x4) | 0) >>> 0), 0xfe, 8); // 5d0290: cmp byte ptr [eax + edx*2 + 4], 0xfe
        if (R.cLE) { pc = 0x5d0e23; continue; } // 5d0295: jle 0x5d0e23
        pc = 0x5d029b; continue;
      case 0x5d029b:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5d029b: mov ecx, dword ptr [esp + 0x1c]
        R.push(0x0); // 5d029f: push 0
        R.push(0x2b); // 5d02a1: push 0x2b
        R.push((R.ecx >>> 0)); // 5d02a3: push ecx
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 5d02a4: mov ecx, dword ptr [0xb6b7c8]
        R.push((R.ebp >>> 0)); // 5d02aa: push ebp
        R.call(0x744240, { n: 4, thisEcx: true, calleeClean: true }); // 5d02ab: call 0x744240
        pc = 0x5d0e23; continue; // 5d02b0: jmp 0x5d0e23
      case 0x5d02b5:
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5d02b5: mov eax, dword ptr [ebp + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d02b8: test eax, eax
        if (R.zf) { pc = 0x5d0e23; continue; } // 5d02ba: je 0x5d0e23
        pc = 0x5d02c0; continue;
      case 0x5d02c0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d02c0: mov al, byte ptr [esp + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d02c4: test al, al
        if (!R.zf) { pc = 0x5d0601; continue; } // 5d02c6: jne 0x5d0601
        pc = 0x5d02cc; continue;
      case 0x5d02cc:
        R.edx = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d02cc: movsx edx, word ptr [0xae2c90]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5d02d3: mov eax, dword ptr [ebp]
        R.ecx = (0x1e) | 0; // 5d02d6: mov ecx, 0x1e
        R.eax = (((R.edx + R.eax + 0x5) | 0)) | 0; // 5d02db: lea eax, [edx + eax + 5]
        R.edx = R.eax < 0 ? -1 : 0; // 5d02df: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5d02e0: idiv ecx
        R.sub((R.edx >>> 0), 0xd, 32); // 5d02e2: cmp edx, 0xd
        if (!R.zf) { pc = 0x5d0601; continue; } // 5d02e5: jne 0x5d0601
        pc = 0x5d02eb; continue;
      case 0x5d02eb:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d02eb: mov bl, byte ptr [esi + 0x3d]
        R.push(0x28); // 5d02ee: push 0x28
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d02f0: call 0x90cfc0
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d02f5: movsx edx, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d02f8: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5d02fb: cmp edx, eax
        if (R.cLE) { pc = 0x5d0601; continue; } // 5d02fd: jle 0x5d0601
        pc = 0x5d0303; continue;
      case 0x5d0303:
        R.eax = (R.m.u32(((R.ebp + 0x24) | 0) >>> 0)) | 0; // 5d0303: mov eax, dword ptr [ebp + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d0306: test eax, eax
        if (R.zf) { pc = 0x5d0601; continue; } // 5d0308: je 0x5d0601
        pc = 0x5d030e; continue;
      case 0x5d030e:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 5d030e: mov ecx, dword ptr [0xb63d28]
        R.push((R.ebp >>> 0)); // 5d0314: push ebp
        R.call(0x62c400, { n: 1, thisEcx: true, calleeClean: true }); // 5d0315: call 0x62c400
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 5d031a: cmp al, 2
        if (R.zf) { pc = 0x5d0601; continue; } // 5d031c: je 0x5d0601
        pc = 0x5d0322; continue;
      case 0x5d0322:
        R.push(0xa); // 5d0322: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d0324: call 0x90cfc0
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5d0329: xor ecx, ecx
        R.eax = (R.add((R.eax >>> 0), 0xa, 32)) | 0; // 5d032b: add eax, 0xa
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d032e: mov cl, byte ptr [ebp + 0x22]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d0331: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5d0334: cmp ecx, eax
        if (R.cL) { pc = 0x5d0359; continue; } // 5d0336: jl 0x5d0359
        pc = 0x5d0338; continue;
      case 0x5d0338:
        R.push(0x7d0); // 5d0338: push 0x7d0
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d033d: call 0x90cfc0
        R.edx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5d0342: mov edx, dword ptr [ebp + 0x61]
        R.eax = (R.add((R.eax >>> 0), 0x1388, 32)) | 0; // 5d0345: add eax, 0x1388
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d034a: add esp, 4
        R.ecx = (((R.m.u16(((R.edx + 0xd) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d034d: movsx ecx, word ptr [edx + 0xd]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5d0351: cmp ecx, eax
        if (!R.cL) { pc = 0x5d0601; continue; } // 5d0353: jge 0x5d0601
        pc = 0x5d0359; continue;
      case 0x5d0359:
        R.edx = (R.m.u32(((R.ebp + 0x24) | 0) >>> 0)) | 0; // 5d0359: mov edx, dword ptr [ebp + 0x24]
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 5d035c: mov ecx, dword ptr [0xb74318]
        R.eax = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 5d0362: mov eax, dword ptr [edx + 0x53]
        R.push((R.eax >>> 0)); // 5d0365: push eax
        R.call(0x7751e0, { n: 1, thisEcx: true, calleeClean: true }); // 5d0366: call 0x7751e0
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 5d036b: mov ecx, dword ptr [0xb74318]
        R.ebx = ((R.eax >>> 0)) | 0; // 5d0371: mov ebx, eax
        R.push((R.ebx >>> 0)); // 5d0373: push ebx
        R.call(0x76d940, { n: 1, thisEcx: false, calleeClean: true }); // 5d0374: call 0x76d940
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d0379: test eax, eax
        if (R.zf) { pc = 0x5d0601; continue; } // 5d037b: je 0x5d0601
        pc = 0x5d0381; continue;
      case 0x5d0381:
        R.push(0xdac); // 5d0381: push 0xdac
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d0386: call 0x90cfc0
        R.ecx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5d038b: mov ecx, dword ptr [ebp + 0x61]
        R.eax = (R.add((R.eax >>> 0), 0x1388, 32)) | 0; // 5d038e: add eax, 0x1388
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d0393: add esp, 4
        R.sub(R.m.u16(((R.ecx + 0xb) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 5d0396: cmp word ptr [ecx + 0xb], ax
        if (R.cLE) { pc = 0x5d0601; continue; } // 5d039a: jle 0x5d0601
        pc = 0x5d03a0; continue;
      case 0x5d03a0:
        R.edx = (((R.esp + 0xe8) | 0)) | 0; // 5d03a0: lea edx, [esp + 0xe8]
        R.push(0xa); // 5d03a7: push 0xa
        R.push((R.edx >>> 0)); // 5d03a9: push edx
        R.ecx = (0xae2c90) | 0; // 5d03aa: mov ecx, 0xae2c90
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 5d03af: call 0x54c5b0
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5d03b4: mov edi, dword ptr [eax]
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5d03b6: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5d03b9: mov edx, dword ptr [ebx]
        R.m.w32(((R.esp + 0xb4) | 0) >>> 0, (R.eax >>> 0)); // 5d03bb: mov dword ptr [esp + 0xb4], eax
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 5d03c2: mov eax, dword ptr [0xadadfc]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 5d03c7: lea ecx, [esp + 0x100]
        R.push((R.ecx >>> 0)); // 5d03ce: push ecx
        R.m.w8(((R.esp + 0x8a4) | 0) >>> 0, 0x1); // 5d03cf: mov byte ptr [esp + 0x8a4], 1
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 5d03d7: mov ecx, dword ptr [eax + edx*4]
        R.m.w32(((R.esp + 0xb4) | 0) >>> 0, (R.edi >>> 0)); // 5d03da: mov dword ptr [esp + 0xb4], edi
        R.call(0x48f340, { n: 1, thisEcx: true, calleeClean: true }); // 5d03e1: call 0x48f340
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d03e6: mov cx, word ptr [eax + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0xb2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d03ea: mov dx, word ptr [esp + 0xb2]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 5d03f2: cmp dx, cx
        if (!R.cf) { pc = 0x5d03fe; continue; } // 5d03f5: jae 0x5d03fe
        pc = 0x5d03f7; continue;
      case 0x5d03f7:
        R.eax = (0x1) | 0; // 5d03f7: mov eax, 1
        pc = 0x5d040e; continue; // 5d03fc: jmp 0x5d040e
      case 0x5d03fe:
        if (R.cBE) { pc = 0x5d0404; continue; } // 5d03fe: jbe 0x5d0404
        pc = 0x5d0400; continue;
      case 0x5d0400:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5d0400: xor eax, eax
        pc = 0x5d040e; continue; // 5d0402: jmp 0x5d040e
      case 0x5d0404:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5d0404: xor ecx, ecx
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 5d0406: cmp di, word ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 5d0409: setl cl
        R.eax = ((R.ecx >>> 0)) | 0; // 5d040c: mov eax, ecx
        pc = 0x5d040e; continue;
      case 0x5d040e:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d040e: test eax, eax
        R.m.w8(((R.esp + 0x8a0) | 0) >>> 0, 0x0); // 5d0410: mov byte ptr [esp + 0x8a0], 0
        if (R.zf) { pc = 0x5d0601; continue; } // 5d0418: je 0x5d0601
        pc = 0x5d041e; continue;
      case 0x5d041e:
        R.edx = (((R.esp + 0xf8) | 0)) | 0; // 5d041e: lea edx, [esp + 0xf8]
        R.push(0x64); // 5d0425: push 0x64
        R.push((R.edx >>> 0)); // 5d0427: push edx
        R.ecx = (0xae2c90) | 0; // 5d0428: mov ecx, 0xae2c90
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 5d042d: call 0x54c5b0
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5d0432: mov edi, dword ptr [eax]
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5d0434: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5d0437: mov edx, dword ptr [ebx]
        R.m.w32(((R.esp + 0xac) | 0) >>> 0, (R.eax >>> 0)); // 5d0439: mov dword ptr [esp + 0xac], eax
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 5d0440: mov eax, dword ptr [0xadadfc]
        R.ecx = (((R.esp + 0xd0) | 0)) | 0; // 5d0445: lea ecx, [esp + 0xd0]
        R.push((R.ecx >>> 0)); // 5d044c: push ecx
        R.m.w8(((R.esp + 0x8a4) | 0) >>> 0, 0x2); // 5d044d: mov byte ptr [esp + 0x8a4], 2
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 5d0455: mov ecx, dword ptr [eax + edx*4]
        R.m.w32(((R.esp + 0xac) | 0) >>> 0, (R.edi >>> 0)); // 5d0458: mov dword ptr [esp + 0xac], edi
        R.call(0x48f340, { n: 1, thisEcx: true, calleeClean: true }); // 5d045f: call 0x48f340
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d0464: mov cx, word ptr [eax + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0xaa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d0468: mov dx, word ptr [esp + 0xaa]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 5d0470: cmp dx, cx
        if (R.cBE) { pc = 0x5d047c; continue; } // 5d0473: jbe 0x5d047c
        pc = 0x5d0475; continue;
      case 0x5d0475:
        R.eax = (0x1) | 0; // 5d0475: mov eax, 1
        pc = 0x5d048c; continue; // 5d047a: jmp 0x5d048c
      case 0x5d047c:
        if (!R.cf) { pc = 0x5d0482; continue; } // 5d047c: jae 0x5d0482
        pc = 0x5d047e; continue;
      case 0x5d047e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5d047e: xor eax, eax
        pc = 0x5d048c; continue; // 5d0480: jmp 0x5d048c
      case 0x5d0482:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5d0482: xor ecx, ecx
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 5d0484: cmp di, word ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 5d0487: setg cl
        R.eax = ((R.ecx >>> 0)) | 0; // 5d048a: mov eax, ecx
        pc = 0x5d048c; continue;
      case 0x5d048c:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d048c: test eax, eax
        R.m.w8(((R.esp + 0x8a0) | 0) >>> 0, 0x0); // 5d048e: mov byte ptr [esp + 0x8a0], 0
        if (R.zf) { pc = 0x5d0601; continue; } // 5d0496: je 0x5d0601
        pc = 0x5d049c; continue;
      case 0x5d049c:
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 5d049c: mov ecx, dword ptr [0xb74350]
        R.fpush(R.f64(((R.ecx + 0x18) | 0))); // 5d04a2: fld qword ptr [ecx + 0x18]
        R.fcom(R.st[0], 0.0); R.fpop(); // 5d04a5: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d04ab: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 5d04ad: test ah, 0x40
        if (!R.zf) { pc = 0x5d04ba; continue; } // 5d04b0: jne 0x5d04ba
        pc = 0x5d04b2; continue;
      case 0x5d04b2:
        R.fpush(R.f64(((R.ecx + 0x10) | 0))); // 5d04b2: fld qword ptr [ecx + 0x10]
        R.st[0] = R.st[0] / R.f64(((R.ecx + 0x18) | 0)); // 5d04b5: fdiv qword ptr [ecx + 0x18]
        pc = 0x5d04c0; continue; // 5d04b8: jmp 0x5d04c0
      case 0x5d04ba:
        R.fpush(6.8); // 5d04ba: fld qword ptr [0x968998]
        pc = 0x5d04c0; continue;
      case 0x5d04c0:
        R.edx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5d04c0: mov edx, dword ptr [ebp + 0x61]
        R.push(0x40d00000); // 5d04c3: push 0x40d00000
        R.m.wf32(((R.esp + 0x34) | 0) >>> 0, R.st[0]); R.fpop(); // 5d04c8: fstp dword ptr [esp + 0x34]
        R.push(0x1); // 5d04cc: push 1
        R.push(0x6); // 5d04ce: push 6
        R.push((R.edx >>> 0)); // 5d04d0: push edx
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 5d04d1: call 0x7c1e30
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5d04d6: mov eax, dword ptr [ebp + 0x61]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 5d04d9: mov ecx, dword ptr [0xb74350]
        R.m.wf32(((R.esp + 0x60) | 0) >>> 0, R.st[0]); R.fpop(); // 5d04df: fstp dword ptr [esp + 0x60]
        R.push(0x40d00000); // 5d04e3: push 0x40d00000
        R.push(0x1); // 5d04e8: push 1
        R.push(0x5); // 5d04ea: push 5
        R.push((R.eax >>> 0)); // 5d04ec: push eax
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 5d04ed: call 0x7c1e30
        R.ecx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5d04f2: mov ecx, dword ptr [ebp + 0x61]
        R.push(0x40d00000); // 5d04f5: push 0x40d00000
        R.m.wf32(((R.esp + 0x48) | 0) >>> 0, R.st[0]); R.fpop(); // 5d04fa: fstp dword ptr [esp + 0x48]
        R.push(0x11); // 5d04fe: push 0x11
        R.push(0x6); // 5d0500: push 6
        R.push((R.ecx >>> 0)); // 5d0502: push ecx
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 5d0503: mov ecx, dword ptr [0xb74350]
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 5d0509: call 0x7c1e30
        R.edx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5d050e: mov edx, dword ptr [ebp + 0x61]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 5d0511: mov ecx, dword ptr [0xb74350]
        R.m.wf32(((R.esp + 0x2c) | 0) >>> 0, R.st[0]); R.fpop(); // 5d0517: fstp dword ptr [esp + 0x2c]
        R.push(0x40d00000); // 5d051b: push 0x40d00000
        R.push(0x11); // 5d0520: push 0x11
        R.push(0x5); // 5d0522: push 5
        R.push((R.edx >>> 0)); // 5d0524: push edx
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 5d0525: call 0x7c1e30
        R.m.wf32(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 5d052a: fstp dword ptr [esp + 0x20]
        R.push(0x4); // 5d052e: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d0530: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 5d0535: add eax, 2
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d0538: add esp, 4
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 5d053b: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 5d053f: fild dword ptr [esp + 0x34]
        R.fcom(R.st[0], R.f32(((R.esp + 0x44) | 0))); R.fpop(); // 5d0543: fcomp dword ptr [esp + 0x44]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d0547: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d0549: test ah, 1
        if (R.zf) { pc = 0x5d0e23; continue; } // 5d054c: je 0x5d0e23
        pc = 0x5d0552; continue;
      case 0x5d0552:
        R.push(0xa); // 5d0552: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d0554: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 5d0559: add eax, 5
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d055c: add esp, 4
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 5d055f: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 5d0563: fild dword ptr [esp + 0x34]
        R.fcom(R.st[0], R.f32(((R.esp + 0x60) | 0))); R.fpop(); // 5d0567: fcomp dword ptr [esp + 0x60]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d056b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d056d: test ah, 1
        if (R.zf) { pc = 0x5d0e23; continue; } // 5d0570: je 0x5d0e23
        pc = 0x5d0576; continue;
      case 0x5d0576:
        R.fpush(R.f32(((R.esp + 0x2c) | 0))); // 5d0576: fld dword ptr [esp + 0x2c]
        R.push(0x6); // 5d057a: push 6
        R.m.wf64(((R.esp + 0x50) | 0) >>> 0, R.st[0]); R.fpop(); // 5d057c: fstp qword ptr [esp + 0x50]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d0580: call 0x90cfc0
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 5d0585: mov dword ptr [esp + 0x38], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d0589: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 5d058c: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.1; // 5d0590: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x30) | 0)); // 5d0596: fadd dword ptr [esp + 0x30]
        R.st[0] = R.st[0] + 0.5; // 5d059a: fadd qword ptr [0x968968]
        R.fcom(R.st[0], R.f64(((R.esp + 0x4c) | 0))); R.fpop(); // 5d05a0: fcomp qword ptr [esp + 0x4c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d05a4: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d05a6: test ah, 1
        if (R.zf) { pc = 0x5d0e23; continue; } // 5d05a9: je 0x5d0e23
        pc = 0x5d05af; continue;
      case 0x5d05af:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 5d05af: fld dword ptr [esp + 0x20]
        R.push(0x6); // 5d05b3: push 6
        R.m.wf64(((R.esp + 0x50) | 0) >>> 0, R.st[0]); R.fpop(); // 5d05b5: fstp qword ptr [esp + 0x50]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d05b9: call 0x90cfc0
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 5d05be: mov dword ptr [esp + 0x38], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d05c2: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 5d05c5: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.1; // 5d05c9: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x30) | 0)); // 5d05cf: fadd dword ptr [esp + 0x30]
        R.st[0] = R.st[0] + 0.5; // 5d05d3: fadd qword ptr [0x968968]
        R.fcom(R.st[0], R.f64(((R.esp + 0x4c) | 0))); R.fpop(); // 5d05d9: fcomp qword ptr [esp + 0x4c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d05dd: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d05df: test ah, 1
        if (R.zf) { pc = 0x5d0e23; continue; } // 5d05e2: je 0x5d0e23
        pc = 0x5d05e8; continue;
      case 0x5d05e8:
        R.eax = (R.m.u32(((R.ebp + 0x24) | 0) >>> 0)) | 0; // 5d05e8: mov eax, dword ptr [ebp + 0x24]
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 5d05eb: mov ecx, dword ptr [0xb6b7c8]
        R.push(0x0); // 5d05f1: push 0
        R.push(0x33); // 5d05f3: push 0x33
        R.push((R.eax >>> 0)); // 5d05f5: push eax
        R.push((R.ebp >>> 0)); // 5d05f6: push ebp
        R.call(0x744240, { n: 4, thisEcx: true, calleeClean: true }); // 5d05f7: call 0x744240
        pc = 0x5d0e23; continue; // 5d05fc: jmp 0x5d0e23
      case 0x5d0601:
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5d0601: mov eax, dword ptr [ebp + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d0604: test eax, eax
        if (R.zf) { pc = 0x5d0e23; continue; } // 5d0606: je 0x5d0e23
        pc = 0x5d060c; continue;
      case 0x5d060c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d060c: mov al, byte ptr [esp + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d0610: test al, al
        if (!R.zf) { pc = 0x5d0e23; continue; } // 5d0612: jne 0x5d0e23
        pc = 0x5d0618; continue;
      case 0x5d0618:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5d0618: mov edi, dword ptr [esp + 0x1c]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5d061c: test edi, edi
        if (R.zf) { pc = 0x5d0e27; continue; } // 5d061e: je 0x5d0e27
        pc = 0x5d0624; continue;
      case 0x5d0624:
        R.eax = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 5d0624: mov eax, dword ptr [edi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d062a: test eax, eax
        if (R.zf) { pc = 0x5d0e27; continue; } // 5d062c: je 0x5d0e27
        pc = 0x5d0632; continue;
      case 0x5d0632:
        R.sub(R.m.u8(((R.esi + 0x3d) | 0) >>> 0), 0x2d, 8); // 5d0632: cmp byte ptr [esi + 0x3d], 0x2d
        if (R.cLE) { pc = 0x5d0e27; continue; } // 5d0636: jle 0x5d0e27
        pc = 0x5d063c; continue;
      case 0x5d063c:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 5d063c: mov ecx, dword ptr [0xb63d28]
        R.push((R.ebp >>> 0)); // 5d0642: push ebp
        R.call(0x62c400, { n: 1, thisEcx: true, calleeClean: true }); // 5d0643: call 0x62c400
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 5d0648: cmp al, 2
        if (R.zf) { pc = 0x5d0e27; continue; } // 5d064a: je 0x5d0e27
        pc = 0x5d0650; continue;
      case 0x5d0650:
        R.sub(R.m.u8(((R.esi + 0x3f) | 0) >>> 0), 0x1, 8); // 5d0650: cmp byte ptr [esi + 0x3f], 1
        if (R.cLE) { pc = 0x5d0e27; continue; } // 5d0654: jle 0x5d0e27
        pc = 0x5d065a; continue;
      case 0x5d065a:
        R.eax = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d065a: movsx eax, word ptr [0xae2c90]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5d0661: mov ecx, dword ptr [ebp]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5d0664: add eax, ecx
        R.ecx = (0x5) | 0; // 5d0666: mov ecx, 5
        R.edx = R.eax < 0 ? -1 : 0; // 5d066b: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5d066c: idiv ecx
        R.sub((R.edx >>> 0), 0x3, 32); // 5d066e: cmp edx, 3
        if (!R.zf) { pc = 0x5d0e27; continue; } // 5d0671: jne 0x5d0e27
        pc = 0x5d0677; continue;
      case 0x5d0677:
        R.push(0xae2c90); // 5d0677: push 0xae2c90
        R.push((R.edi >>> 0)); // 5d067c: push edi
        R.call(0x547770, { n: 2, thisEcx: false, calleeClean: false }); // 5d067d: call 0x547770
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d0682: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d0685: test eax, eax
        if (R.zf) { pc = 0x5d0e27; continue; } // 5d0687: je 0x5d0e27
        pc = 0x5d068d; continue;
      case 0x5d068d:
        R.eax = (((R.m.u8(((R.ebp + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d068d: movsx eax, byte ptr [ebp + 0x5b]
        R.edx = R.eax < 0 ? -1 : 0; // 5d0691: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5d0692: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 5d0694: sar eax, 1
        R.push((R.eax >>> 0)); // 5d0696: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d0697: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d069c: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d069f: test eax, eax
        if (R.zf) { pc = 0x5d06b7; continue; } // 5d06a1: je 0x5d06b7
        pc = 0x5d06a3; continue;
      case 0x5d06a3:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 5d06a3: mov ecx, dword ptr [0xb6b7c8]
        R.push((R.ebp >>> 0)); // 5d06a9: push ebp
        R.call(0x735840, { n: 1, thisEcx: true, calleeClean: true }); // 5d06aa: call 0x735840
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d06af: test al, al
        if (R.zf) { pc = 0x5d0e27; continue; } // 5d06b1: je 0x5d0e27
        pc = 0x5d06b7; continue;
      case 0x5d06b7:
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 5d06b7: mov ecx, dword ptr [0xb74350]
        R.fpush(R.f64(((R.ecx + 0x18) | 0))); // 5d06bd: fld qword ptr [ecx + 0x18]
        R.fcom(R.st[0], 0.0); R.fpop(); // 5d06c0: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d06c6: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 5d06c8: test ah, 0x40
        if (!R.zf) { pc = 0x5d06d5; continue; } // 5d06cb: jne 0x5d06d5
        pc = 0x5d06cd; continue;
      case 0x5d06cd:
        R.fpush(R.f64(((R.ecx + 0x10) | 0))); // 5d06cd: fld qword ptr [ecx + 0x10]
        R.st[0] = R.st[0] / R.f64(((R.ecx + 0x18) | 0)); // 5d06d0: fdiv qword ptr [ecx + 0x18]
        pc = 0x5d06db; continue; // 5d06d3: jmp 0x5d06db
      case 0x5d06d5:
        R.fpush(6.8); // 5d06d5: fld qword ptr [0x968998]
        pc = 0x5d06db; continue;
      case 0x5d06db:
        R.edx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5d06db: mov edx, dword ptr [ebp + 0x61]
        R.push(0x40d00000); // 5d06de: push 0x40d00000
        R.m.wf32(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 5d06e3: fstp dword ptr [esp + 0x24]
        R.push(0x1); // 5d06e7: push 1
        R.push(0x6); // 5d06e9: push 6
        R.push((R.edx >>> 0)); // 5d06eb: push edx
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 5d06ec: call 0x7c1e30
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5d06f1: mov eax, dword ptr [ebp + 0x61]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 5d06f4: mov ecx, dword ptr [0xb74350]
        R.m.wf32(((R.esp + 0x2c) | 0) >>> 0, R.st[0]); R.fpop(); // 5d06fa: fstp dword ptr [esp + 0x2c]
        R.push(0x40d00000); // 5d06fe: push 0x40d00000
        R.push(0x11); // 5d0703: push 0x11
        R.push(0x6); // 5d0705: push 6
        R.push((R.eax >>> 0)); // 5d0707: push eax
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 5d0708: call 0x7c1e30
        R.ecx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5d070d: mov ecx, dword ptr [ebp + 0x61]
        R.m.wf32(((R.esp + 0x28) | 0) >>> 0, R.st[0]); R.fpop(); // 5d0710: fstp dword ptr [esp + 0x28]
        R.push((R.ecx >>> 0)); // 5d0714: push ecx
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 5d0715: mov ecx, dword ptr [0xb74350]
        R.call(0x7c1950, { n: 1, thisEcx: false, calleeClean: true }); // 5d071b: call 0x7c1950
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d0720: movsx edx, al
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 5d0723: mov dword ptr [esp + 0x34], edx
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 5d0727: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.2; // 5d072b: fmul qword ptr [0x968918]
        R.m.wf32(((R.esp + 0x58) | 0) >>> 0, R.st[0]); R.fpop(); // 5d0731: fstp dword ptr [esp + 0x58]
        R.fpush(R.f32(((R.esp + 0x2c) | 0))); // 5d0735: fld dword ptr [esp + 0x2c]
        R.fcom(R.st[0], 1.0); R.fpop(); // 5d0739: fcomp qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d073f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 5d0741: test ah, 0x41
        if (!R.zf) { pc = 0x5d0753; continue; } // 5d0744: jne 0x5d0753
        pc = 0x5d0746; continue;
      case 0x5d0746:
        R.fpush(R.f32(((R.esp + 0x2c) | 0))); // 5d0746: fld dword ptr [esp + 0x2c]
        R.m.wf64(((R.esp + 0x84) | 0) >>> 0, R.st[0]); R.fpop(); // 5d074a: fstp qword ptr [esp + 0x84]
        pc = 0x5d0769; continue; // 5d0751: jmp 0x5d0769
      case 0x5d0753:
        R.m.w32(((R.esp + 0x84) | 0) >>> 0, 0x0); // 5d0753: mov dword ptr [esp + 0x84], 0
        R.m.w32(((R.esp + 0x88) | 0) >>> 0, 0x3ff00000); // 5d075e: mov dword ptr [esp + 0x88], 0x3ff00000
        pc = 0x5d0769; continue;
      case 0x5d0769:
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5d0769: mov eax, dword ptr [ebp + 0x61]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 5d076c: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 5d0772: push 0x40d00000
        R.push(0x2); // 5d0777: push 2
        R.push(0x6); // 5d0779: push 6
        R.push((R.eax >>> 0)); // 5d077b: push eax
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 5d077c: call 0x7c1e30
        R.fpush(R.f64(((R.esp + 0x84) | 0))); // 5d0781: fld qword ptr [esp + 0x84]
        R.ecx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5d0788: mov ecx, dword ptr [ebp + 0x61]
        R.push(0x40d00000); // 5d078b: push 0x40d00000
        R.m.wf32(((R.esp + 0x38) | 0) >>> 0, R.st[0]); // 5d0790: fst dword ptr [esp + 0x38]
        R.st[1] = R.st[1] / R.st[0]; R.fpop(); // 5d0794: fdivp st(1)
        R.push(0x2); // 5d0796: push 2
        R.push(0x6); // 5d0798: push 6
        R.push((R.ecx >>> 0)); // 5d079a: push ecx
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 5d079b: mov ecx, dword ptr [0xb74350]
        R.m.wf32(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 5d07a1: fstp dword ptr [esp + 0x24]
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 5d07a5: call 0x7c1e30
        R.edx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5d07aa: mov edx, dword ptr [ebp + 0x61]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 5d07ad: mov ecx, dword ptr [0xb74350]
        R.m.wf32(((R.esp + 0x60) | 0) >>> 0, R.st[0]); R.fpop(); // 5d07b3: fstp dword ptr [esp + 0x60]
        R.push(0x40d00000); // 5d07b7: push 0x40d00000
        R.push(0x5); // 5d07bc: push 5
        R.push(0x6); // 5d07be: push 6
        R.push((R.edx >>> 0)); // 5d07c0: push edx
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 5d07c1: call 0x7c1e30
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5d07c6: mov eax, dword ptr [ebp + 0x61]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 5d07c9: mov ecx, dword ptr [0xb74350]
        R.m.wf32(((R.esp + 0x30) | 0) >>> 0, R.st[0]); R.fpop(); // 5d07cf: fstp dword ptr [esp + 0x30]
        R.push((R.eax >>> 0)); // 5d07d3: push eax
        R.call(0x7c1a60, { n: 1, thisEcx: false, calleeClean: true, float: true }); // 5d07d4: call 0x7c1a60
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5d07d9: mov eax, dword ptr [edi]
        R.edx = (R.m.u32(((0xae2d14) | 0) >>> 0)) | 0; // 5d07db: mov edx, dword ptr [0xae2d14]
        R.m.wf32(((R.esp + 0x44) | 0) >>> 0, R.st[0]); R.fpop(); // 5d07e1: fstp dword ptr [esp + 0x44]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 5d07e5: lea ecx, [eax + eax*2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx * 2 + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d07e8: mov cl, byte ptr [edx + ecx*2 + 4]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d07ec: movsx eax, cl
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 5d07ef: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 5d07f3: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.025; // 5d07f7: fmul qword ptr [0x967878]
        R.fcom(R.st[0], 0.2); // 5d07fd: fcom qword ptr [0x968918]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d0803: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 5d0805: test ah, 0x41
        if (!R.zf) { pc = 0x5d0814; continue; } // 5d0808: jne 0x5d0814
        pc = 0x5d080a; continue;
      case 0x5d080a:
        R.fpop(); // 5d080a: fstp st(0)
        R.fpush(0.20000000298023224); // 5d080c: fld dword ptr [0x96b028]
        pc = 0x5d0829; continue; // 5d0812: jmp 0x5d0829
      case 0x5d0814:
        R.fcom(R.st[0], -0.2); // 5d0814: fcom qword ptr [0x968f30]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d081a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d081c: test ah, 1
        if (R.zf) { pc = 0x5d0829; continue; } // 5d081f: je 0x5d0829
        pc = 0x5d0821; continue;
      case 0x5d0821:
        R.fpop(); // 5d0821: fstp st(0)
        R.fpush(-0.20000000298023224); // 5d0823: fld dword ptr [0x96b024]
        pc = 0x5d0829; continue;
      case 0x5d0829:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d0829: mov al, byte ptr [ebp + 0x3d]
        R.fpush(R.st[0]); // 5d082c: fld st(0)
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x28) | 0)); // 5d082e: fadd dword ptr [esp + 0x28]
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 5d0832: cmp al, 0xb
        R.m.wf32(((R.esp + 0x28) | 0) >>> 0, R.st[0]); R.fpop(); // 5d0834: fstp dword ptr [esp + 0x28]
        if (!R.zf) { pc = 0x5d0b42; continue; } // 5d0838: jne 0x5d0b42
        pc = 0x5d083e; continue;
      case 0x5d083e:
        R.fpush(R.f32(((R.esp + 0x2c) | 0))); // 5d083e: fld dword ptr [esp + 0x2c]
        R.fcom(R.st[0], 1.0); R.fpop(); // 5d0842: fcomp dword ptr [0x968e70]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d0848: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 5d084a: test ah, 0x41
        if (!R.zf) { pc = 0x5d0b42; continue; } // 5d084d: jne 0x5d0b42
        pc = 0x5d0853; continue;
      case 0x5d0853:
        R.fpush(R.st[0]); // 5d0853: fld st(0)
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x58) | 0)); // 5d0855: fadd dword ptr [esp + 0x58]
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 5d0859: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] - 0.35; // 5d085d: fsub qword ptr [0x969510]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 5d0863: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d0865: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 5d0867: test ah, 0x41
        if (!R.zf) { pc = 0x5d0b42; continue; } // 5d086a: jne 0x5d0b42
        pc = 0x5d0870; continue;
      case 0x5d0870:
        R.fpush(R.f32(((R.esp + 0x60) | 0))); // 5d0870: fld dword ptr [esp + 0x60]
        R.fcom(R.st[0], 10.0); R.fpop(); // 5d0874: fcomp dword ptr [0x968a78]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d087a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d087c: test ah, 1
        if (R.zf) { pc = 0x5d0b42; continue; } // 5d087f: je 0x5d0b42
        pc = 0x5d0885; continue;
      case 0x5d0885:
        R.fpush(R.f32(((R.esp + 0x30) | 0))); // 5d0885: fld dword ptr [esp + 0x30]
        R.fcom(R.st[0], 10.0); R.fpop(); // 5d0889: fcomp dword ptr [0x968a78]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d088f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d0891: test ah, 1
        if (R.zf) { pc = 0x5d0b42; continue; } // 5d0894: je 0x5d0b42
        pc = 0x5d089a; continue;
      case 0x5d089a:
        R.fpush(R.f32(((R.esp + 0x30) | 0))); // 5d089a: fld dword ptr [esp + 0x30]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x60) | 0)); // 5d089e: fadd dword ptr [esp + 0x60]
        R.fcom(R.st[0], 15.0); R.fpop(); // 5d08a2: fcomp dword ptr [0x96b020]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d08a8: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d08aa: test ah, 1
        if (R.zf) { pc = 0x5d0b42; continue; } // 5d08ad: je 0x5d0b42
        pc = 0x5d08b3; continue;
      case 0x5d08b3:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5d08b3: test cl, cl
        if (!R.cL) { pc = 0x5d0b42; continue; } // 5d08b5: jge 0x5d0b42
        pc = 0x5d08bb; continue;
      case 0x5d08bb:
        R.fpop(); // 5d08bb: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x28) | 0))); // 5d08bd: fld dword ptr [esp + 0x28]
        R.push(0x5); // 5d08c1: push 5
        R.m.wf64(((R.esp + 0x50) | 0) >>> 0, R.st[0]); R.fpop(); // 5d08c3: fstp qword ptr [esp + 0x50]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d08c7: call 0x90cfc0
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 5d08cc: mov dword ptr [esp + 0x38], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d08d0: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 5d08d3: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.1; // 5d08d7: fmul qword ptr [0x967880]
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 5d08dd: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] - 0.3; // 5d08e1: fsub qword ptr [0x968e80]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 5d08e7: faddp st(1)
        R.fcom(R.st[0], R.f64(((R.esp + 0x4c) | 0))); R.fpop(); // 5d08e9: fcomp qword ptr [esp + 0x4c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d08ed: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 5d08ef: test ah, 0x41
        if (!R.zf) { pc = 0x5d0918; continue; } // 5d08f2: jne 0x5d0918
        pc = 0x5d08f4; continue;
      case 0x5d08f4:
        R.push(0xa); // 5d08f4: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d08f6: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 5d08fb: add eax, 5
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d08fe: add esp, 4
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 5d0901: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 5d0905: fild dword ptr [esp + 0x34]
        R.fcom(R.st[0], R.f32(((R.esp + 0x2c) | 0))); R.fpop(); // 5d0909: fcomp dword ptr [esp + 0x2c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d090d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d090f: test ah, 1
        if (!R.zf) { pc = 0x5d0a0d; continue; } // 5d0912: jne 0x5d0a0d
        pc = 0x5d0918; continue;
      case 0x5d0918:
        R.fpush(R.f32(((R.esp + 0x28) | 0))); // 5d0918: fld dword ptr [esp + 0x28]
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 5d091c: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] + 0.1; // 5d0920: fadd qword ptr [0x967880]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 5d0926: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d0928: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 5d092a: test ah, 0x41
        if (!R.zf) { pc = 0x5d096a; continue; } // 5d092d: jne 0x5d096a
        pc = 0x5d092f; continue;
      case 0x5d092f:
        R.fpush(R.f32(((R.esp + 0x58) | 0))); // 5d092f: fld dword ptr [esp + 0x58]
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 5d0933: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] - 0.7; // 5d0937: fsub qword ptr [0x968e40]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 5d093d: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d093f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 5d0941: test ah, 0x41
        if (!R.zf) { pc = 0x5d096a; continue; } // 5d0944: jne 0x5d096a
        pc = 0x5d0946; continue;
      case 0x5d0946:
        R.push(0xa); // 5d0946: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d0948: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 5d094d: add eax, 5
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d0950: add esp, 4
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 5d0953: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 5d0957: fild dword ptr [esp + 0x34]
        R.fcom(R.st[0], R.f32(((R.esp + 0x2c) | 0))); R.fpop(); // 5d095b: fcomp dword ptr [esp + 0x2c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d095f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d0961: test ah, 1
        if (!R.zf) { pc = 0x5d0a0d; continue; } // 5d0964: jne 0x5d0a0d
        pc = 0x5d096a; continue;
      case 0x5d096a:
        R.fpush(R.f32(((R.esp + 0x58) | 0))); // 5d096a: fld dword ptr [esp + 0x58]
        R.fcom(R.st[0], R.f32(((R.esp + 0x28) | 0))); R.fpop(); // 5d096e: fcomp dword ptr [esp + 0x28]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d0972: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d0974: test ah, 1
        if (R.zf) { pc = 0x5d097f; continue; } // 5d0977: je 0x5d097f
        pc = 0x5d0979; continue;
      case 0x5d0979:
        R.fpush(R.f32(((R.esp + 0x58) | 0))); // 5d0979: fld dword ptr [esp + 0x58]
        pc = 0x5d0983; continue; // 5d097d: jmp 0x5d0983
      case 0x5d097f:
        R.fpush(R.f32(((R.esp + 0x28) | 0))); // 5d097f: fld dword ptr [esp + 0x28]
        pc = 0x5d0983; continue;
      case 0x5d0983:
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5d0983: mov edx, dword ptr [esp + 0x40]
        R.ecx = (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d0987: movsx ecx, word ptr [edi + 0x80]
        R.eax = (((R.m.u16(((R.edx + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d098e: movsx eax, word ptr [edx + 0xb]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5d0992: sub eax, ecx
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 5d0994: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 5d0998: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.00014285714285714287; // 5d099c: fmul qword ptr [0x96b018]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x20) | 0)); // 5d09a2: fadd dword ptr [esp + 0x20]
        R.st[0] = R.st[0] + 0.1; // 5d09a6: fadd qword ptr [0x967880]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 5d09ac: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d09ae: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 5d09b0: test ah, 0x41
        if (!R.zf) { pc = 0x5d0e27; continue; } // 5d09b3: jne 0x5d0e27
        pc = 0x5d09b9; continue;
      case 0x5d09b9:
        R.fpush(R.f32(((R.esp + 0x28) | 0))); // 5d09b9: fld dword ptr [esp + 0x28]
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 5d09bd: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] + 0.35; // 5d09c1: fadd qword ptr [0x969510]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 5d09c7: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d09c9: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 5d09cb: test ah, 0x41
        if (!R.zf) { pc = 0x5d0e27; continue; } // 5d09ce: jne 0x5d0e27
        pc = 0x5d09d4; continue;
      case 0x5d09d4:
        R.push(0xf); // 5d09d4: push 0xf
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d09d6: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 5d09db: add eax, 5
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d09de: add esp, 4
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 5d09e1: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 5d09e5: fild dword ptr [esp + 0x34]
        R.fcom(R.st[0], R.f32(((R.esp + 0x2c) | 0))); R.fpop(); // 5d09e9: fcomp dword ptr [esp + 0x2c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d09ed: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d09ef: test ah, 1
        if (R.zf) { pc = 0x5d0e27; continue; } // 5d09f2: je 0x5d0e27
        pc = 0x5d09f8; continue;
      case 0x5d09f8:
        R.fpush(R.f32(((R.esp + 0x44) | 0))); // 5d09f8: fld dword ptr [esp + 0x44]
        R.fcom(R.st[0], 6.0); R.fpop(); // 5d09fc: fcomp qword ptr [0x969000]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d0a02: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 5d0a04: test ah, 0x41
        if (R.zf) { pc = 0x5d0e27; continue; } // 5d0a07: je 0x5d0e27
        pc = 0x5d0a0d; continue;
      case 0x5d0a0d:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 5d0a0d: mov ecx, dword ptr [0xde1f54]
        R.push(0x0); // 5d0a13: push 0
        R.push((R.ebp >>> 0)); // 5d0a15: push ebp
        R.call(0x8cca10, { n: 2, thisEcx: true, calleeClean: true }); // 5d0a16: call 0x8cca10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d0a1b: test eax, eax
        if (R.zf) { pc = 0x5d0a6e; continue; } // 5d0a1d: je 0x5d0a6e
        pc = 0x5d0a1f; continue;
      case 0x5d0a1f:
        R.fpush(R.f32(((R.esp + 0x58) | 0))); // 5d0a1f: fld dword ptr [esp + 0x58]
        R.push(0x5); // 5d0a23: push 5
        R.m.wf64(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 5d0a25: fstp qword ptr [esp + 0x18]
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 5d0a29: fld dword ptr [esp + 0x24]
        R.m.wf64(((R.esp + 0x50) | 0) >>> 0, R.st[0]); R.fpop(); // 5d0a2d: fstp qword ptr [esp + 0x50]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d0a31: call 0x90cfc0
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 5d0a36: mov dword ptr [esp + 0x38], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d0a3a: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 5d0a3d: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.1; // 5d0a41: fmul qword ptr [0x967880]
        R.st[0] = R.f64(((R.esp + 0x4c) | 0)) - R.st[0]; // 5d0a47: fsubr qword ptr [esp + 0x4c]
        R.fcom(R.st[0], R.f64(((R.esp + 0x14) | 0))); R.fpop(); // 5d0a4b: fcomp qword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d0a4f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 5d0a51: test ah, 0x41
        if (!R.zf) { pc = 0x5d0a6e; continue; } // 5d0a54: jne 0x5d0a6e
        pc = 0x5d0a56; continue;
      case 0x5d0a56:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 5d0a56: mov ecx, dword ptr [0xb6b7c8]
        R.push(0x0); // 5d0a5c: push 0
        R.push(0x0); // 5d0a5e: push 0
        R.push(0xc); // 5d0a60: push 0xc
        R.push((R.edi >>> 0)); // 5d0a62: push edi
        R.push((R.ebp >>> 0)); // 5d0a63: push ebp
        R.call(0x72c1f0, { n: 5, thisEcx: true, calleeClean: true }); // 5d0a64: call 0x72c1f0
        pc = 0x5d0e27; continue; // 5d0a69: jmp 0x5d0e27
      case 0x5d0a6e:
        R.ecx = (R.m.u32(((R.ebp + 0x42) | 0) >>> 0)) | 0; // 5d0a6e: mov ecx, dword ptr [ebp + 0x42]
        R.edx = (R.m.u32(((R.ebp + 0x3e) | 0) >>> 0)) | 0; // 5d0a71: mov edx, dword ptr [ebp + 0x3e]
        R.push((R.ecx >>> 0)); // 5d0a74: push ecx
        R.push((R.edx >>> 0)); // 5d0a75: push edx
        R.ecx = (0xae2c90) | 0; // 5d0a76: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 5d0a7b: call 0x54cdb0
        R.ecx = (((R.m.u8(((R.ebp + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d0a80: movsx ecx, byte ptr [ebp + 0x5a]
        R.edx = (0xb4) | 0; // 5d0a84: mov edx, 0xb4
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5d0a89: sub edx, ecx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5d0a8b: cmp eax, edx
        if (!R.cL) { pc = 0x5d0ab5; continue; } // 5d0a8d: jge 0x5d0ab5
        pc = 0x5d0a8f; continue;
      case 0x5d0a8f:
        R.push(0xa); // 5d0a8f: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d0a91: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d0a96: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d0a99: test eax, eax
        if (R.zf) { pc = 0x5d0ab5; continue; } // 5d0a9b: je 0x5d0ab5
        pc = 0x5d0a9d; continue;
      case 0x5d0a9d:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 5d0a9d: mov ecx, dword ptr [0xb6b7c8]
        R.push(0x0); // 5d0aa3: push 0
        R.push(0x0); // 5d0aa5: push 0
        R.push(0x2); // 5d0aa7: push 2
        R.push((R.edi >>> 0)); // 5d0aa9: push edi
        R.push((R.ebp >>> 0)); // 5d0aaa: push ebp
        R.call(0x72c1f0, { n: 5, thisEcx: true, calleeClean: true }); // 5d0aab: call 0x72c1f0
        pc = 0x5d0e27; continue; // 5d0ab0: jmp 0x5d0e27
      case 0x5d0ab5:
        R.fpush(R.f32(((R.esp + 0x58) | 0))); // 5d0ab5: fld dword ptr [esp + 0x58]
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 5d0ab9: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] + 0.3; // 5d0abd: fadd qword ptr [0x968e80]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 5d0ac3: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d0ac5: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 5d0ac7: test ah, 0x41
        if (!R.zf) { pc = 0x5d0b2a; continue; } // 5d0aca: jne 0x5d0b2a
        pc = 0x5d0acc; continue;
      case 0x5d0acc:
        R.fpush(R.f32(((R.esp + 0x58) | 0))); // 5d0acc: fld dword ptr [esp + 0x58]
        R.st[0] = R.st[0] + 0.3; // 5d0ad0: fadd qword ptr [0x968e80]
        R.fpush(R.f32(((R.esp + 0x28) | 0))); // 5d0ad6: fld dword ptr [esp + 0x28]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 5d0ada: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d0adc: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 5d0ade: test ah, 0x41
        if (!R.zf) { pc = 0x5d0b2a; continue; } // 5d0ae1: jne 0x5d0b2a
        pc = 0x5d0ae3; continue;
      case 0x5d0ae3:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5d0ae3: mov eax, dword ptr [ebp]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5d0ae6: xor edx, edx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 5d0ae8: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5d0aeb: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d0aee: sub ecx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5d0af0: mov eax, dword ptr [0xae2d0c]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax + 0xa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d0af5: mov dl, byte ptr [ecx + eax + 0xa]
        R.edx = (R.add((R.edx >>> 0), 0x14, 32)) | 0; // 5d0af9: add edx, 0x14
        R.push((R.edx >>> 0)); // 5d0afc: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d0afd: call 0x90cfc0
        R.push(0x32); // 5d0b02: push 0x32
        R.ebx = ((R.eax >>> 0)) | 0; // 5d0b04: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d0b06: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d0b0b: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5d0b0e: cmp ebx, eax
        if (R.cLE) { pc = 0x5d0b2a; continue; } // 5d0b10: jle 0x5d0b2a
        pc = 0x5d0b12; continue;
      case 0x5d0b12:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 5d0b12: mov ecx, dword ptr [0xb6b7c8]
        R.push(0x0); // 5d0b18: push 0
        R.push(0x0); // 5d0b1a: push 0
        R.push(0xd); // 5d0b1c: push 0xd
        R.push((R.edi >>> 0)); // 5d0b1e: push edi
        R.push((R.ebp >>> 0)); // 5d0b1f: push ebp
        R.call(0x72c1f0, { n: 5, thisEcx: true, calleeClean: true }); // 5d0b20: call 0x72c1f0
        pc = 0x5d0e27; continue; // 5d0b25: jmp 0x5d0e27
      case 0x5d0b2a:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 5d0b2a: mov ecx, dword ptr [0xb6b7c8]
        R.push(0x0); // 5d0b30: push 0
        R.push(0x0); // 5d0b32: push 0
        R.push(0x0); // 5d0b34: push 0
        R.push((R.edi >>> 0)); // 5d0b36: push edi
        R.push((R.ebp >>> 0)); // 5d0b37: push ebp
        R.call(0x72c1f0, { n: 5, thisEcx: true, calleeClean: true }); // 5d0b38: call 0x72c1f0
        pc = 0x5d0e27; continue; // 5d0b3d: jmp 0x5d0e27
      case 0x5d0b42:
        R.fpush(R.f32(((R.esp + 0x58) | 0))); // 5d0b42: fld dword ptr [esp + 0x58]
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 5d0b46: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] + 0.35; // 5d0b4a: fadd qword ptr [0x969510]
        { const t = R.st[0]; R.st[0] = R.st[2]; R.st[2] = t; } // 5d0b50: fxch st(2)
        R.st[2] = R.st[2] - R.st[0]; R.fpop(); // 5d0b52: fsubp st(2)
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 5d0b54: fxch st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 5d0b56: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d0b58: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d0b5a: test ah, 1
        if (R.zf) { pc = 0x5d0e27; continue; } // 5d0b5d: je 0x5d0e27
        pc = 0x5d0b63; continue;
      case 0x5d0b63:
        R.fpush(R.f32(((R.esp + 0x44) | 0))); // 5d0b63: fld dword ptr [esp + 0x44]
        R.fcom(R.st[0], 7.0); R.fpop(); // 5d0b67: fcomp qword ptr [0x968988]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d0b6d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d0b6f: test ah, 1
        if (!R.zf) { pc = 0x5d0e27; continue; } // 5d0b72: jne 0x5d0e27
        pc = 0x5d0b78; continue;
      case 0x5d0b78:
        R.fpush(R.f32(((R.esp + 0x2c) | 0))); // 5d0b78: fld dword ptr [esp + 0x2c]
        R.fcom(R.st[0], 10.0); R.fpop(); // 5d0b7c: fcomp dword ptr [0x968a78]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d0b82: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 5d0b84: test ah, 0x41
        if (!R.zf) { pc = 0x5d0c0f; continue; } // 5d0b87: jne 0x5d0c0f
        pc = 0x5d0b8d; continue;
      case 0x5d0b8d:
        R.push(0xa); // 5d0b8d: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d0b8f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d0b94: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d0b97: test eax, eax
        if (!R.zf) { pc = 0x5d0c0f; continue; } // 5d0b99: jne 0x5d0c0f
        pc = 0x5d0b9b; continue;
      case 0x5d0b9b:
        R.fpush(R.f32(((R.esp + 0x28) | 0))); // 5d0b9b: fld dword ptr [esp + 0x28]
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 5d0b9f: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] + 0.4; // 5d0ba3: fadd qword ptr [0x968e00]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 5d0ba9: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d0bab: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d0bad: test ah, 1
        if (!R.zf) { pc = 0x5d0bc9; continue; } // 5d0bb0: jne 0x5d0bc9
        pc = 0x5d0bb2; continue;
      case 0x5d0bb2:
        R.fpush(R.f32(((R.esp + 0x58) | 0))); // 5d0bb2: fld dword ptr [esp + 0x58]
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 5d0bb6: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] + 1.1; // 5d0bba: fadd qword ptr [0x9689c0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 5d0bc0: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d0bc2: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d0bc4: test ah, 1
        if (R.zf) { pc = 0x5d0c0f; continue; } // 5d0bc7: je 0x5d0c0f
        pc = 0x5d0bc9; continue;
      case 0x5d0bc9:
        R.ecx = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 5d0bc9: mov ecx, dword ptr [edi + 0xcf]
        R.push((R.ebp >>> 0)); // 5d0bcf: push ebp
        R.push((R.ecx >>> 0)); // 5d0bd0: push ecx
        R.call(0x547810, { n: 2, thisEcx: false, calleeClean: false }); // 5d0bd1: call 0x547810
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d0bd6: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d0bd9: test eax, eax
        if (R.zf) { pc = 0x5d0e27; continue; } // 5d0bdb: je 0x5d0e27
        pc = 0x5d0be1; continue;
      case 0x5d0be1:
        R.edx = (((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d0be1: movsx edx, byte ptr [ebp + 0x59]
        R.eax = (0x19) | 0; // 5d0be5: mov eax, 0x19
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5d0bea: sub eax, edx
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 5d0bec: shl eax, 2
        R.push((R.eax >>> 0)); // 5d0bef: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d0bf0: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d0bf5: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d0bf8: test eax, eax
        if (!R.zf) { pc = 0x5d0e27; continue; } // 5d0bfa: jne 0x5d0e27
        pc = 0x5d0c00; continue;
      case 0x5d0c00:
        R.push((R.edi >>> 0)); // 5d0c00: push edi
        R.push((R.ebp >>> 0)); // 5d0c01: push ebp
        R.call(0x589300, { n: 2, thisEcx: false, calleeClean: false }); // 5d0c02: call 0x589300
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d0c07: add esp, 8
        pc = 0x5d0e27; continue; // 5d0c0a: jmp 0x5d0e27
      case 0x5d0c0f:
        R.push(0x5); // 5d0c0f: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d0c11: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0x3, 32)) | 0; // 5d0c16: add eax, 3
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d0c19: add esp, 4
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 5d0c1c: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 5d0c20: fild dword ptr [esp + 0x34]
        R.fcom(R.st[0], R.f32(((R.esp + 0x2c) | 0))); R.fpop(); // 5d0c24: fcomp dword ptr [esp + 0x2c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d0c28: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d0c2a: test ah, 1
        if (R.zf) { pc = 0x5d0c4a; continue; } // 5d0c2d: je 0x5d0c4a
        pc = 0x5d0c2f; continue;
      case 0x5d0c2f:
        R.fpush(R.f32(((R.esp + 0x28) | 0))); // 5d0c2f: fld dword ptr [esp + 0x28]
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 5d0c33: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] + 1.6; // 5d0c37: fadd qword ptr [0x969018]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 5d0c3d: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d0c3f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d0c41: test ah, 1
        if (!R.zf) { pc = 0x5d0e0e; continue; } // 5d0c44: jne 0x5d0e0e
        pc = 0x5d0c4a; continue;
      case 0x5d0c4a:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 5d0c4a: fld dword ptr [esp + 0x14]
        R.push(0x4); // 5d0c4e: push 4
        R.m.wf64(((R.esp + 0x50) | 0) >>> 0, R.st[0]); R.fpop(); // 5d0c50: fstp qword ptr [esp + 0x50]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d0c54: call 0x90cfc0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 5d0c59: mov dword ptr [esp + 0x18], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d0c5d: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d0c60: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.1; // 5d0c64: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] + 0.55; // 5d0c6a: fadd qword ptr [0x96a5d8]
        R.fcom(R.st[0], R.f64(((R.esp + 0x4c) | 0))); R.fpop(); // 5d0c70: fcomp qword ptr [esp + 0x4c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d0c74: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d0c76: test ah, 1
        if (R.zf) { pc = 0x5d0cb6; continue; } // 5d0c79: je 0x5d0cb6
        pc = 0x5d0c7b; continue;
      case 0x5d0c7b:
        R.fpush(R.f32(((R.esp + 0x58) | 0))); // 5d0c7b: fld dword ptr [esp + 0x58]
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 5d0c7f: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] + 0.1; // 5d0c83: fadd qword ptr [0x967880]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 5d0c89: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d0c8b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d0c8d: test ah, 1
        if (R.zf) { pc = 0x5d0cb6; continue; } // 5d0c90: je 0x5d0cb6
        pc = 0x5d0c92; continue;
      case 0x5d0c92:
        R.push(0x14); // 5d0c92: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d0c94: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 5d0c99: add eax, 4
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d0c9c: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5d0c9f: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d0ca3: fild dword ptr [esp + 0x14]
        R.fcom(R.st[0], R.f32(((R.esp + 0x2c) | 0))); R.fpop(); // 5d0ca7: fcomp dword ptr [esp + 0x2c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d0cab: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d0cad: test ah, 1
        if (!R.zf) { pc = 0x5d0e0e; continue; } // 5d0cb0: jne 0x5d0e0e
        pc = 0x5d0cb6; continue;
      case 0x5d0cb6:
        R.push(0x14); // 5d0cb6: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d0cb8: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0xa, 32)) | 0; // 5d0cbd: add eax, 0xa
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d0cc0: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5d0cc3: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d0cc7: fild dword ptr [esp + 0x14]
        R.fcom(R.st[0], R.f32(((R.esp + 0x2c) | 0))); R.fpop(); // 5d0ccb: fcomp dword ptr [esp + 0x2c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d0ccf: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d0cd1: test ah, 1
        if (R.zf) { pc = 0x5d0d0f; continue; } // 5d0cd4: je 0x5d0d0f
        pc = 0x5d0cd6; continue;
      case 0x5d0cd6:
        R.fpush(R.f32(((R.esp + 0x28) | 0))); // 5d0cd6: fld dword ptr [esp + 0x28]
        R.push(0xa); // 5d0cda: push 0xa
        R.m.wf64(((R.esp + 0x50) | 0) >>> 0, R.st[0]); R.fpop(); // 5d0cdc: fstp qword ptr [esp + 0x50]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d0ce0: call 0x90cfc0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 5d0ce5: mov dword ptr [esp + 0x18], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d0ce9: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d0cec: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.1; // 5d0cf0: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x20) | 0)); // 5d0cf6: fadd dword ptr [esp + 0x20]
        R.st[0] = R.st[0] + 0.8; // 5d0cfa: fadd qword ptr [0x9689b0]
        R.fcom(R.st[0], R.f64(((R.esp + 0x4c) | 0))); R.fpop(); // 5d0d00: fcomp qword ptr [esp + 0x4c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d0d04: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d0d06: test ah, 1
        if (!R.zf) { pc = 0x5d0e0e; continue; } // 5d0d09: jne 0x5d0e0e
        pc = 0x5d0d0f; continue;
      case 0x5d0d0f:
        R.push(0x14); // 5d0d0f: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d0d11: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0xa, 32)) | 0; // 5d0d16: add eax, 0xa
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d0d19: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5d0d1c: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d0d20: fild dword ptr [esp + 0x14]
        R.fcom(R.st[0], R.f32(((R.esp + 0x2c) | 0))); R.fpop(); // 5d0d24: fcomp dword ptr [esp + 0x2c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d0d28: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d0d2a: test ah, 1
        if (R.zf) { pc = 0x5d0d93; continue; } // 5d0d2d: je 0x5d0d93
        pc = 0x5d0d2f; continue;
      case 0x5d0d2f:
        R.fpush(R.f32(((R.esp + 0x58) | 0))); // 5d0d2f: fld dword ptr [esp + 0x58]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x28) | 0)); // 5d0d33: fadd dword ptr [esp + 0x28]
        R.push(0xa); // 5d0d37: push 0xa
        R.st[0] = R.st[0] * 0.5; // 5d0d39: fmul qword ptr [0x968968]
        R.m.wf64(((R.esp + 0x50) | 0) >>> 0, R.st[0]); R.fpop(); // 5d0d3f: fstp qword ptr [esp + 0x50]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d0d43: call 0x90cfc0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 5d0d48: mov dword ptr [esp + 0x18], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d0d4c: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d0d4f: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.1; // 5d0d53: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x20) | 0)); // 5d0d59: fadd dword ptr [esp + 0x20]
        R.st[0] = R.st[0] + 0.8; // 5d0d5d: fadd qword ptr [0x9689b0]
        R.fcom(R.st[0], R.f64(((R.esp + 0x4c) | 0))); R.fpop(); // 5d0d63: fcomp qword ptr [esp + 0x4c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d0d67: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d0d69: test ah, 1
        if (R.zf) { pc = 0x5d0d93; continue; } // 5d0d6c: je 0x5d0d93
        pc = 0x5d0d6e; continue;
      case 0x5d0d6e:
        R.ecx = (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d0d6e: movsx ecx, word ptr [edi + 0x80]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 5d0d75: shl ecx, 1
        R.push((R.ecx >>> 0)); // 5d0d77: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d0d78: call 0x90cfc0
        R.edx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5d0d7d: mov edx, dword ptr [ebp + 0x61]
        R.ebx = ((R.eax >>> 0)) | 0; // 5d0d80: mov ebx, eax
        R.eax = (((R.m.u16(((R.edx + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d0d82: movsx eax, word ptr [edx + 0xb]
        R.push((R.eax >>> 0)); // 5d0d86: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d0d87: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d0d8c: add esp, 8
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5d0d8f: cmp eax, ebx
        if (!R.cLE) { pc = 0x5d0e0e; continue; } // 5d0d91: jg 0x5d0e0e
        pc = 0x5d0d93; continue;
      case 0x5d0d93:
        R.push(0x14); // 5d0d93: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d0d95: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0xa, 32)) | 0; // 5d0d9a: add eax, 0xa
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d0d9d: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5d0da0: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d0da4: fild dword ptr [esp + 0x14]
        R.fcom(R.st[0], R.f32(((R.esp + 0x2c) | 0))); R.fpop(); // 5d0da8: fcomp dword ptr [esp + 0x2c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d0dac: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d0dae: test ah, 1
        if (R.zf) { pc = 0x5d0e27; continue; } // 5d0db1: je 0x5d0e27
        pc = 0x5d0db3; continue;
      case 0x5d0db3:
        R.fpush(R.f32(((R.esp + 0x28) | 0))); // 5d0db3: fld dword ptr [esp + 0x28]
        R.push(0x10); // 5d0db7: push 0x10
        R.m.wf64(((R.esp + 0x50) | 0) >>> 0, R.st[0]); R.fpop(); // 5d0db9: fstp qword ptr [esp + 0x50]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d0dbd: call 0x90cfc0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 5d0dc2: mov dword ptr [esp + 0x18], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d0dc6: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d0dc9: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.1; // 5d0dcd: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x20) | 0)); // 5d0dd3: fadd dword ptr [esp + 0x20]
        R.st[0] = R.st[0] + 0.3; // 5d0dd7: fadd qword ptr [0x968e80]
        R.fcom(R.st[0], R.f64(((R.esp + 0x4c) | 0))); R.fpop(); // 5d0ddd: fcomp qword ptr [esp + 0x4c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d0de1: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d0de3: test ah, 1
        if (R.zf) { pc = 0x5d0e27; continue; } // 5d0de6: je 0x5d0e27
        pc = 0x5d0de8; continue;
      case 0x5d0de8:
        R.push(0x2); // 5d0de8: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d0dea: call 0x90cfc0
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5d0def: mov ecx, dword ptr [ebp]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d0df2: add esp, 4
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 5d0df5: lea edx, [ecx + ecx*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 5d0df8: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5d0dfb: sub edx, ecx
        R.ecx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5d0dfd: mov ecx, dword ptr [0xae2d0c]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d0e03: mov dl, byte ptr [edx + ecx + 0xb]
        R.edx = (R.logic((R.edx >>> 0) & 0xf, 32)) | 0; // 5d0e07: and edx, 0xf
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5d0e0a: cmp edx, eax
        if (R.cLE) { pc = 0x5d0e27; continue; } // 5d0e0c: jle 0x5d0e27
        pc = 0x5d0e0e; continue;
      case 0x5d0e0e:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 5d0e0e: mov ecx, dword ptr [0xb6b7c8]
        R.push(0x0); // 5d0e14: push 0
        R.push(0x2b); // 5d0e16: push 0x2b
        R.push((R.edi >>> 0)); // 5d0e18: push edi
        R.push((R.ebp >>> 0)); // 5d0e19: push ebp
        R.call(0x744240, { n: 4, thisEcx: true, calleeClean: true }); // 5d0e1a: call 0x744240
        pc = 0x5d0e27; continue; // 5d0e1f: jmp 0x5d0e27
      case 0x5d0e21:
        R.fpop(); // 5d0e21: fstp st(0)
        pc = 0x5d0e23; continue;
      case 0x5d0e23:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5d0e23: mov edi, dword ptr [esp + 0x1c]
        pc = 0x5d0e27; continue;
      case 0x5d0e27:
        R.ecx = ((R.esi >>> 0)) | 0; // 5d0e27: mov ecx, esi
        R.call(0x866f60, { n: 0, thisEcx: true, calleeClean: false }); // 5d0e29: call 0x866f60
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d0e2e: test eax, eax
        if (!R.zf) { pc = 0x5d0e47; continue; } // 5d0e30: jne 0x5d0e47
        pc = 0x5d0e32; continue;
      case 0x5d0e32:
        R.sub(R.m.u8(((R.esi + 0x44) | 0) >>> 0), 0xe7, 8); // 5d0e32: cmp byte ptr [esi + 0x44], 0xe7
        if (R.cL) { pc = 0x5d0e47; continue; } // 5d0e36: jl 0x5d0e47
        pc = 0x5d0e38; continue;
      case 0x5d0e38:
        R.ecx = ((R.esi >>> 0)) | 0; // 5d0e38: mov ecx, esi
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 5d0e3a: call 0x8676f0
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 5d0e3f: test al, 8
        if (R.zf) { pc = 0x5d10e1; continue; } // 5d0e41: je 0x5d10e1
        pc = 0x5d0e47; continue;
      case 0x5d0e47:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5d0e47: test edi, edi
        if (R.zf) { pc = 0x5d0e64; continue; } // 5d0e49: je 0x5d0e64
        pc = 0x5d0e4b; continue;
      case 0x5d0e4b:
        R.push(0x0); // 5d0e4b: push 0
        R.push(0x0); // 5d0e4d: push 0
        R.push(0x1); // 5d0e4f: push 1
        R.push(0x0); // 5d0e51: push 0
        R.push((R.edi >>> 0)); // 5d0e53: push edi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 5d0e54: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5d0e59: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d0e5c: test eax, eax
        if (R.zf) { pc = 0x5d0e64; continue; } // 5d0e5e: je 0x5d0e64
        pc = 0x5d0e60; continue;
      case 0x5d0e60:
        R.push(0x1); // 5d0e60: push 1
        pc = 0x5d0e66; continue; // 5d0e62: jmp 0x5d0e66
      case 0x5d0e64:
        R.push(0x0); // 5d0e64: push 0
        pc = 0x5d0e66; continue;
      case 0x5d0e66:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5d0e66: mov ecx, dword ptr [0xae1050]
        R.push(0xffffffff); // 5d0e6c: push -1
        R.push(0x0); // 5d0e6e: push 0
        R.push((R.edi >>> 0)); // 5d0e70: push edi
        R.push((R.ebp >>> 0)); // 5d0e71: push ebp
        R.call(0x4d0c60, { n: 5, thisEcx: false, calleeClean: true }); // 5d0e72: call 0x4d0c60
        R.edi = ((R.eax >>> 0)) | 0; // 5d0e77: mov edi, eax
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 5d0e79: mov eax, dword ptr [esi + 0x45]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d0e7c: xor bl, bl
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 5d0e7e: mov dword ptr [esp + 0x20], edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d0e82: test eax, eax
        if (R.zf) { pc = 0x5d0e88; continue; } // 5d0e84: je 0x5d0e88
        pc = 0x5d0e86; continue;
      case 0x5d0e86:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 5d0e86: mov bl, 5
        pc = 0x5d0e88; continue;
      case 0x5d0e88:
        R.logic((R.eax >>> 0) & 0x101, 32); // 5d0e88: test eax, 0x101
        if (R.zf) { pc = 0x5d0e92; continue; } // 5d0e8d: je 0x5d0e92
        pc = 0x5d0e8f; continue;
      case 0x5d0e8f:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 5d0e8f: add bl, 5
        pc = 0x5d0e92; continue;
      case 0x5d0e92:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x57) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d0e92: mov al, byte ptr [ebp + 0x57]
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 5d0e95: cmp al, 0x14
        if (!R.zf) { pc = 0x5d0e9e; continue; } // 5d0e97: jne 0x5d0e9e
        pc = 0x5d0e99; continue;
      case 0x5d0e99:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 5d0e99: add bl, 2
        pc = 0x5d0ea4; continue; // 5d0e9c: jmp 0x5d0ea4
      case 0x5d0e9e:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 5d0e9e: cmp al, 0xf
        if (R.cLE) { pc = 0x5d0ea4; continue; } // 5d0ea0: jle 0x5d0ea4
        pc = 0x5d0ea2; continue;
      case 0x5d0ea2:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5d0ea2: inc bl
        pc = 0x5d0ea4; continue;
      case 0x5d0ea4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d0ea4: mov al, byte ptr [ebp + 0x59]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5d0ea7: cmp al, 1
        if (!R.zf) { pc = 0x5d0eb0; continue; } // 5d0ea9: jne 0x5d0eb0
        pc = 0x5d0eab; continue;
      case 0x5d0eab:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 5d0eab: add bl, 3
        pc = 0x5d0ec7; continue; // 5d0eae: jmp 0x5d0ec7
      case 0x5d0eb0:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 5d0eb0: cmp al, 5
        if (!R.cL) { pc = 0x5d0eb8; continue; } // 5d0eb2: jge 0x5d0eb8
        pc = 0x5d0eb4; continue;
      case 0x5d0eb4:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5d0eb4: inc bl
        pc = 0x5d0ec7; continue; // 5d0eb6: jmp 0x5d0ec7
      case 0x5d0eb8:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 5d0eb8: cmp al, 0x14
        if (!R.zf) { pc = 0x5d0ec1; continue; } // 5d0eba: jne 0x5d0ec1
        pc = 0x5d0ebc; continue;
      case 0x5d0ebc:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0xfd, 8)) & 0xff) << 0)) | 0; // 5d0ebc: add bl, 0xfd
        pc = 0x5d0ec7; continue; // 5d0ebf: jmp 0x5d0ec7
      case 0x5d0ec1:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 5d0ec1: cmp al, 0xf
        if (R.cLE) { pc = 0x5d0ec7; continue; } // 5d0ec3: jle 0x5d0ec7
        pc = 0x5d0ec5; continue;
      case 0x5d0ec5:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 5d0ec5: dec bl
        pc = 0x5d0ec7; continue;
      case 0x5d0ec7:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5d0ec7: mov eax, dword ptr [esp + 0x1c]
        R.push((R.eax >>> 0)); // 5d0ecb: push eax
        R.push((R.ebp >>> 0)); // 5d0ecc: push ebp
        R.call(0x547d60, { n: 2, thisEcx: false, calleeClean: false }); // 5d0ecd: call 0x547d60
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d0ed2: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d0ed5: test eax, eax
        if (R.zf) { pc = 0x5d0ede; continue; } // 5d0ed7: je 0x5d0ede
        pc = 0x5d0ed9; continue;
      case 0x5d0ed9:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0xfe, 8)) & 0xff) << 0)) | 0; // 5d0ed9: add bl, 0xfe
        pc = 0x5d0ef3; continue; // 5d0edc: jmp 0x5d0ef3
      case 0x5d0ede:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5d0ede: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 5d0ee2: push ecx
        R.push((R.ebp >>> 0)); // 5d0ee3: push ebp
        R.call(0x547d30, { n: 2, thisEcx: false, calleeClean: false }); // 5d0ee4: call 0x547d30
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d0ee9: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d0eec: test eax, eax
        if (R.zf) { pc = 0x5d0ef3; continue; } // 5d0eee: je 0x5d0ef3
        pc = 0x5d0ef0; continue;
      case 0x5d0ef0:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 5d0ef0: add bl, 2
        pc = 0x5d0ef3; continue;
      case 0x5d0ef3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d0ef3: mov al, byte ptr [ebp + 0x18]
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 5d0ef6: cmp al, 0x14
        if (!R.cL) { pc = 0x5d0eff; continue; } // 5d0ef8: jge 0x5d0eff
        pc = 0x5d0efa; continue;
      case 0x5d0efa:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0xfc, 8)) & 0xff) << 0)) | 0; // 5d0efa: add bl, 0xfc
        pc = 0x5d0f06; continue; // 5d0efd: jmp 0x5d0f06
      case 0x5d0eff:
        R.sub(((R.eax >>> 0) & 0xff), 0x17, 8); // 5d0eff: cmp al, 0x17
        if (!R.cL) { pc = 0x5d0f06; continue; } // 5d0f01: jge 0x5d0f06
        pc = 0x5d0f03; continue;
      case 0x5d0f03:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0xfe, 8)) & 0xff) << 0)) | 0; // 5d0f03: add bl, 0xfe
        pc = 0x5d0f06; continue;
      case 0x5d0f06:
        R.sub(((R.ebx >>> 0) & 0xff), 0xa, 8); // 5d0f06: cmp bl, 0xa
        if (R.cLE) { pc = 0x5d0f13; continue; } // 5d0f09: jle 0x5d0f13
        pc = 0x5d0f0b; continue;
      case 0x5d0f0b:
        R.fpush(0.8999999761581421); // 5d0f0b: fld dword ptr [0x96a32c]
        pc = 0x5d0f72; continue; // 5d0f11: jmp 0x5d0f72
      case 0x5d0f13:
        R.sub(((R.ebx >>> 0) & 0xff), 0x8, 8); // 5d0f13: cmp bl, 8
        if (R.cLE) { pc = 0x5d0f20; continue; } // 5d0f16: jle 0x5d0f20
        pc = 0x5d0f18; continue;
      case 0x5d0f18:
        R.fpush(0.949999988079071); // 5d0f18: fld dword ptr [0x96b014]
        pc = 0x5d0f72; continue; // 5d0f1e: jmp 0x5d0f72
      case 0x5d0f20:
        R.sub(((R.ebx >>> 0) & 0xff), 0x5, 8); // 5d0f20: cmp bl, 5
        if (R.cLE) { pc = 0x5d0f2d; continue; } // 5d0f23: jle 0x5d0f2d
        pc = 0x5d0f25; continue;
      case 0x5d0f25:
        R.fpush(1.0); // 5d0f25: fld dword ptr [0x968e70]
        pc = 0x5d0f72; continue; // 5d0f2b: jmp 0x5d0f72
      case 0x5d0f2d:
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 5d0f2d: cmp bl, 3
        if (R.cLE) { pc = 0x5d0f3a; continue; } // 5d0f30: jle 0x5d0f3a
        pc = 0x5d0f32; continue;
      case 0x5d0f32:
        R.fpush(1.100000023841858); // 5d0f32: fld dword ptr [0x96a33c]
        pc = 0x5d0f72; continue; // 5d0f38: jmp 0x5d0f72
      case 0x5d0f3a:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 5d0f3a: cmp bl, 1
        if (R.cLE) { pc = 0x5d0f47; continue; } // 5d0f3d: jle 0x5d0f47
        pc = 0x5d0f3f; continue;
      case 0x5d0f3f:
        R.fpush(1.25); // 5d0f3f: fld dword ptr [0x96b010]
        pc = 0x5d0f72; continue; // 5d0f45: jmp 0x5d0f72
      case 0x5d0f47:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 5d0f47: test bl, bl
        if (!R.zf) { pc = 0x5d0f53; continue; } // 5d0f49: jne 0x5d0f53
        pc = 0x5d0f4b; continue;
      case 0x5d0f4b:
        R.fpush(1.75); // 5d0f4b: fld dword ptr [0x96b00c]
        pc = 0x5d0f72; continue; // 5d0f51: jmp 0x5d0f72
      case 0x5d0f53:
        R.sub(((R.ebx >>> 0) & 0xff), 0xfe, 8); // 5d0f53: cmp bl, 0xfe
        if (!R.cL) { pc = 0x5d0f60; continue; } // 5d0f56: jge 0x5d0f60
        pc = 0x5d0f58; continue;
      case 0x5d0f58:
        R.fpush(2.5); // 5d0f58: fld dword ptr [0x96b008]
        pc = 0x5d0f72; continue; // 5d0f5e: jmp 0x5d0f72
      case 0x5d0f60:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 5d0f60: test bl, bl
        if (!R.cL) { pc = 0x5d0f6c; continue; } // 5d0f62: jge 0x5d0f6c
        pc = 0x5d0f64; continue;
      case 0x5d0f64:
        R.fpush(2.0); // 5d0f64: fld dword ptr [0x9689a8]
        pc = 0x5d0f72; continue; // 5d0f6a: jmp 0x5d0f72
      case 0x5d0f6c:
        R.fpush(1.5); // 5d0f6c: fld dword ptr [0x96b004]
        pc = 0x5d0f72; continue;
      case 0x5d0f72:
        R.sub((R.edi >>> 0), 0x7a120, 32); // 5d0f72: cmp edi, 0x7a120
        if (!R.cL) { pc = 0x5d0f86; continue; } // 5d0f78: jge 0x5d0f86
        pc = 0x5d0f7a; continue;
      case 0x5d0f7a:
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 5d0f7a: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 4.0; // 5d0f7e: fmul qword ptr [0x968938]
        pc = 0x5d0fb4; continue; // 5d0f84: jmp 0x5d0fb4
      case 0x5d0f86:
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 5d0f86: fild dword ptr [esp + 0x20]
        R.sub((R.edi >>> 0), 0x2625a0, 32); // 5d0f8a: cmp edi, 0x2625a0
        if (!R.cL) { pc = 0x5d0fa2; continue; } // 5d0f90: jge 0x5d0fa2
        pc = 0x5d0f92; continue;
      case 0x5d0f92:
        R.st[0] = R.st[0] - 500000.0; // 5d0f92: fsub dword ptr [0x96b000]
        R.st[0] = R.st[0] + R.st[0]; // 5d0f98: fadd st(0), st(0)
        R.st[0] = R.st[0] + 2000000.0; // 5d0f9a: fadd qword ptr [0x96aff8]
        pc = 0x5d0fb4; continue; // 5d0fa0: jmp 0x5d0fb4
      case 0x5d0fa2:
        R.st[0] = R.st[0] - 2500000.0; // 5d0fa2: fsub dword ptr [0x96aff0]
        R.st[0] = R.st[0] * 1.25; // 5d0fa8: fmul qword ptr [0x968928]
        R.st[0] = R.st[0] + 6000000.0; // 5d0fae: fadd qword ptr [0x968e90]
        pc = 0x5d0fb4; continue;
      case 0x5d0fb4:
        R.ftol(); // 5d0fb4: call 0x945640
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 5d0fb9: mov dword ptr [esp + 0x20], eax
        R.st[0] = R.st[0] * R.m.s32(((R.esp + 0x20) | 0) >>> 0); // 5d0fbd: fimul dword ptr [esp + 0x20]
        R.ftol(); // 5d0fc1: call 0x945640
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5d0fc6: mov edi, dword ptr [esp + 0x1c]
        R.ebx = ((R.eax >>> 0)) | 0; // 5d0fca: mov ebx, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5d0fcc: test edi, edi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 5d0fce: mov dword ptr [esp + 0x20], ebx
        if (R.zf) { pc = 0x5d1082; continue; } // 5d0fd2: je 0x5d1082
        pc = 0x5d0fd8; continue;
      case 0x5d0fd8:
        R.sub(R.m.u16(((R.edi + 0x80) | 0) >>> 0), 0x1676, 16); // 5d0fd8: cmp word ptr [edi + 0x80], 0x1676
        if (R.cLE) { pc = 0x5d1082; continue; } // 5d0fe1: jle 0x5d1082
        pc = 0x5d0fe7; continue;
      case 0x5d0fe7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d0fe7: mov al, byte ptr [esi + 0x3d]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d0fea: test al, al
        if (R.cLE) { pc = 0x5d1082; continue; } // 5d0fec: jle 0x5d1082
        pc = 0x5d0ff2; continue;
      case 0x5d0ff2:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d0ff2: mov dl, byte ptr [esi + 0x4f]
        R.edx = ((R.edx & 0xffffff00) | (((R.shr(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 5d0ff5: shr dl, 4
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d0ff8: movsx eax, dl
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5d0ffb: dec eax
        if (R.zf) { pc = 0x5d105e; continue; } // 5d0ffc: je 0x5d105e
        pc = 0x5d0ffe; continue;
      case 0x5d0ffe:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5d0ffe: dec eax
        if (R.zf) { pc = 0x5d103d; continue; } // 5d0fff: je 0x5d103d
        pc = 0x5d1001; continue;
      case 0x5d1001:
        R.push(0x0); // 5d1001: push 0
        R.push(0x0); // 5d1003: push 0
        R.push(0x1); // 5d1005: push 1
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5d1007: dec eax
        R.push(0x0); // 5d1008: push 0
        R.push((R.edi >>> 0)); // 5d100a: push edi
        if (R.zf) { pc = 0x5d1025; continue; } // 5d100b: je 0x5d1025
        pc = 0x5d100d; continue;
      case 0x5d100d:
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 5d100d: call 0x600a50
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 5d1012: fild dword ptr [esp + 0x34]
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5d1016: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d1019: test eax, eax
        if (R.zf) { pc = 0x5d1035; continue; } // 5d101b: je 0x5d1035
        pc = 0x5d101d; continue;
      case 0x5d101d:
        R.st[0] = R.st[0] * 1.05; // 5d101d: fmul qword ptr [0x9689b8]
        pc = 0x5d107b; continue; // 5d1023: jmp 0x5d107b
      case 0x5d1025:
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 5d1025: call 0x600a50
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 5d102a: fild dword ptr [esp + 0x34]
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5d102e: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d1031: test eax, eax
        if (R.zf) { pc = 0x5d1056; continue; } // 5d1033: je 0x5d1056
        pc = 0x5d1035; continue;
      case 0x5d1035:
        R.st[0] = R.st[0] * 1.1; // 5d1035: fmul qword ptr [0x9689c0]
        pc = 0x5d107b; continue; // 5d103b: jmp 0x5d107b
      case 0x5d103d:
        R.push(0x0); // 5d103d: push 0
        R.push(0x0); // 5d103f: push 0
        R.push(0x1); // 5d1041: push 1
        R.push(0x0); // 5d1043: push 0
        R.push((R.edi >>> 0)); // 5d1045: push edi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 5d1046: call 0x600a50
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 5d104b: fild dword ptr [esp + 0x34]
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5d104f: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d1052: test eax, eax
        if (R.zf) { pc = 0x5d1075; continue; } // 5d1054: je 0x5d1075
        pc = 0x5d1056; continue;
      case 0x5d1056:
        R.st[0] = R.st[0] * 1.15; // 5d1056: fmul qword ptr [0x968980]
        pc = 0x5d107b; continue; // 5d105c: jmp 0x5d107b
      case 0x5d105e:
        R.push(0x0); // 5d105e: push 0
        R.push(0x0); // 5d1060: push 0
        R.push(0x1); // 5d1062: push 1
        R.push(0x0); // 5d1064: push 0
        R.push((R.edi >>> 0)); // 5d1066: push edi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 5d1067: call 0x600a50
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 5d106c: fild dword ptr [esp + 0x34]
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5d1070: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d1073: test eax, eax
        pc = 0x5d1075; continue;
      case 0x5d1075:
        R.st[0] = R.st[0] * 1.2; // 5d1075: fmul qword ptr [0x968978]
        pc = 0x5d107b; continue;
      case 0x5d107b:
        R.ftol(); // 5d107b: call 0x945640
        R.ebx = ((R.eax >>> 0)) | 0; // 5d1080: mov ebx, eax
        pc = 0x5d1082; continue;
      case 0x5d1082:
        R.ecx = ((R.esi >>> 0)) | 0; // 5d1082: mov ecx, esi
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 5d1084: call 0x8676f0
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 5d1089: test al, 8
        R.eax = (R.m.u32(((R.ebp + 0x52) | 0) >>> 0)) | 0; // 5d108b: mov eax, dword ptr [ebp + 0x52]
        if (R.zf) { pc = 0x5d10b7; continue; } // 5d108e: je 0x5d10b7
        pc = 0x5d1090; continue;
      case 0x5d1090:
        R.sub((R.eax >>> 0), 0x3d090, 32); // 5d1090: cmp eax, 0x3d090
        if (R.cL) { pc = 0x5d109b; continue; } // 5d1095: jl 0x5d109b
        pc = 0x5d1097; continue;
      case 0x5d1097:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5d1097: cmp eax, ebx
        if (!R.cL) { pc = 0x5d10e5; continue; } // 5d1099: jge 0x5d10e5
        pc = 0x5d109b; continue;
      case 0x5d109b:
        R.eax = (((R.m.u8(((R.ebp + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d109b: movsx eax, byte ptr [ebp + 0x5b]
        R.push((R.eax >>> 0)); // 5d109f: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d10a0: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d10a5: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d10a8: test eax, eax
        if (R.zf) { pc = 0x5d10e5; continue; } // 5d10aa: je 0x5d10e5
        pc = 0x5d10ac; continue;
      case 0x5d10ac:
        R.push(0x8); // 5d10ac: push 8
        R.ecx = ((R.esi >>> 0)) | 0; // 5d10ae: mov ecx, esi
        R.call(0x8676d0, { n: 1, thisEcx: true, calleeClean: true }); // 5d10b0: call 0x8676d0
        pc = 0x5d10e5; continue; // 5d10b5: jmp 0x5d10e5
      case 0x5d10b7:
        R.sub((R.eax >>> 0), 0x3d090, 32); // 5d10b7: cmp eax, 0x3d090
        if (R.cLE) { pc = 0x5d10e5; continue; } // 5d10bc: jle 0x5d10e5
        pc = 0x5d10be; continue;
      case 0x5d10be:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5d10be: cmp eax, ebx
        if (R.cLE) { pc = 0x5d10e5; continue; } // 5d10c0: jle 0x5d10e5
        pc = 0x5d10c2; continue;
      case 0x5d10c2:
        R.ecx = (((R.m.u8(((R.ebp + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d10c2: movsx ecx, byte ptr [ebp + 0x5d]
        R.ecx = (R.add((R.ecx >>> 0), 0x5, 32)) | 0; // 5d10c6: add ecx, 5
        R.push((R.ecx >>> 0)); // 5d10c9: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d10ca: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d10cf: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d10d2: test eax, eax
        if (!R.zf) { pc = 0x5d10e5; continue; } // 5d10d4: jne 0x5d10e5
        pc = 0x5d10d6; continue;
      case 0x5d10d6:
        R.push(0x8); // 5d10d6: push 8
        R.ecx = ((R.esi >>> 0)) | 0; // 5d10d8: mov ecx, esi
        R.call(0x867560, { n: 1, thisEcx: true, calleeClean: true }); // 5d10da: call 0x867560
        pc = 0x5d10e5; continue; // 5d10df: jmp 0x5d10e5
      case 0x5d10e1:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5d10e1: mov edi, dword ptr [esp + 0x1c]
        pc = 0x5d10e5; continue;
      case 0x5d10e5:
        R.logic(R.m.u32(((R.esi + 0x45) | 0) >>> 0) & 0x400000, 32); // 5d10e5: test dword ptr [esi + 0x45], 0x400000
        if (R.zf) { pc = 0x5d1119; continue; } // 5d10ec: je 0x5d1119
        pc = 0x5d10ee; continue;
      case 0x5d10ee:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5d10ee: test edi, edi
        if (R.zf) { pc = 0x5d110d; continue; } // 5d10f0: je 0x5d110d
        pc = 0x5d10f2; continue;
      case 0x5d10f2:
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 5d10f2: mov ecx, dword ptr [0xae2a38]
        R.push((R.edi >>> 0)); // 5d10f8: push edi
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 5d10f9: call 0x5a0590
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d10fe: test eax, eax
        if (R.zf) { pc = 0x5d1119; continue; } // 5d1100: je 0x5d1119
        pc = 0x5d1102; continue;
      case 0x5d1102:
        R.ecx = ((R.eax >>> 0)) | 0; // 5d1102: mov ecx, eax
        R.call(0x5986b0, { n: 0, thisEcx: true, calleeClean: false }); // 5d1104: call 0x5986b0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d1109: test al, al
        if (R.cL) { pc = 0x5d1119; continue; } // 5d110b: jl 0x5d1119
        pc = 0x5d110d; continue;
      case 0x5d110d:
        R.push(0x400000); // 5d110d: push 0x400000
        R.ecx = ((R.esi >>> 0)) | 0; // 5d1112: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5d1114: call 0x8674e0
        pc = 0x5d1119; continue;
      case 0x5d1119:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x49) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d1119: mov al, byte ptr [esi + 0x49]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d111c: test al, al
        if (!R.zf) { pc = 0x5d28f8; continue; } // 5d111e: jne 0x5d28f8
        pc = 0x5d1124; continue;
      case 0x5d1124:
        R.ecx = (R.m.u32(((0xb7434c) | 0) >>> 0)) | 0; // 5d1124: mov ecx, dword ptr [0xb7434c]
        R.push((R.ebp >>> 0)); // 5d112a: push ebp
        R.call(0x7a7eb0, { n: 1, thisEcx: false, calleeClean: true }); // 5d112b: call 0x7a7eb0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d1130: test al, al
        if (!R.zf) { pc = 0x5d28f8; continue; } // 5d1132: jne 0x5d28f8
        pc = 0x5d1138; continue;
      case 0x5d1138:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d1138: mov al, byte ptr [ebp + 0x3d]
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 5d113b: cmp al, 0xc
        if (R.zf) { pc = 0x5d28f8; continue; } // 5d113d: je 0x5d28f8
        pc = 0x5d1143; continue;
      case 0x5d1143:
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 5d1143: cmp al, 8
        if (R.zf) { pc = 0x5d28f8; continue; } // 5d1145: je 0x5d28f8
        pc = 0x5d114b; continue;
      case 0x5d114b:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 5d114b: cmp al, 6
        if (R.zf) { pc = 0x5d28f8; continue; } // 5d114d: je 0x5d28f8
        pc = 0x5d1153; continue;
      case 0x5d1153:
        R.sub(((R.eax >>> 0) & 0xff), 0x9, 8); // 5d1153: cmp al, 9
        if (R.zf) { pc = 0x5d28f8; continue; } // 5d1155: je 0x5d28f8
        pc = 0x5d115b; continue;
      case 0x5d115b:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 5d115b: mov ecx, dword ptr [0xb63d28]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5d1161: test ecx, ecx
        if (R.zf) { pc = 0x5d11a0; continue; } // 5d1163: je 0x5d11a0
        pc = 0x5d1165; continue;
      case 0x5d1165:
        R.push((R.ebp >>> 0)); // 5d1165: push ebp
        R.call(0x62c400, { n: 1, thisEcx: true, calleeClean: true }); // 5d1166: call 0x62c400
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 5d116b: cmp al, 2
        if (!R.zf) { pc = 0x5d11a0; continue; } // 5d116d: jne 0x5d11a0
        pc = 0x5d116f; continue;
      case 0x5d116f:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 5d116f: mov ecx, dword ptr [0xb63d28]
        R.push((R.ebp >>> 0)); // 5d1175: push ebp
        R.call(0x62ed70, { n: 1, thisEcx: true, calleeClean: true }); // 5d1176: call 0x62ed70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d117b: test eax, eax
        if (R.zf) { pc = 0x5d11a0; continue; } // 5d117d: je 0x5d11a0
        pc = 0x5d117f; continue;
      case 0x5d117f:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 5d117f: mov ecx, dword ptr [0xb63d28]
        R.push((R.ebp >>> 0)); // 5d1185: push ebp
        R.call(0x62ed70, { n: 1, thisEcx: true, calleeClean: true }); // 5d1186: call 0x62ed70
        R.sub(R.m.u16(((R.eax + 0x2c) | 0) >>> 0), 0xe, 16); // 5d118b: cmp word ptr [eax + 0x2c], 0xe
        if (R.cLE) { pc = 0x5d11a0; continue; } // 5d1190: jle 0x5d11a0
        pc = 0x5d1192; continue;
      case 0x5d1192:
        R.push(0x10); // 5d1192: push 0x10
        R.ecx = ((R.esi >>> 0)) | 0; // 5d1194: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5d1196: call 0x8674e0
        pc = 0x5d2392; continue; // 5d119b: jmp 0x5d2392
      case 0x5d11a0:
        R.logic(R.m.u8(((R.esi + 0x4f) | 0) >>> 0) & 0xf0, 8); // 5d11a0: test byte ptr [esi + 0x4f], 0xf0
        if (!R.zf) { pc = 0x5d1327; continue; } // 5d11a4: jne 0x5d1327
        pc = 0x5d11aa; continue;
      case 0x5d11aa:
        R.eax = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 5d11aa: mov eax, dword ptr [edi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d11b0: test eax, eax
        if (R.zf) { pc = 0x5d1327; continue; } // 5d11b2: je 0x5d1327
        pc = 0x5d11b8; continue;
      case 0x5d11b8:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 5d11b8: mov ecx, dword ptr [0xde1f54]
        R.push((R.ebp >>> 0)); // 5d11be: push ebp
        R.call(0x8c1870, { n: 1, thisEcx: true, calleeClean: true }); // 5d11bf: call 0x8c1870
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d11c4: test eax, eax
        if (!R.zf) { pc = 0x5d1327; continue; } // 5d11c6: jne 0x5d1327
        pc = 0x5d11cc; continue;
      case 0x5d11cc:
        R.push((R.edi >>> 0)); // 5d11cc: push edi
        R.push((R.ebp >>> 0)); // 5d11cd: push ebp
        R.call(0x544520, { n: 2, thisEcx: false, calleeClean: false }); // 5d11ce: call 0x544520
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d11d3: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d11d6: test eax, eax
        if (!R.zf) { pc = 0x5d1327; continue; } // 5d11d8: jne 0x5d1327
        pc = 0x5d11de; continue;
      case 0x5d11de:
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5d11de: mov edx, dword ptr [esp + 0x40]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d11e2: mov ax, word ptr [edx + 0xb]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 5d11e6: cmp ax, 1
        if (!R.cL) { pc = 0x5d11f6; continue; } // 5d11ea: jge 0x5d11f6
        pc = 0x5d11ec; continue;
      case 0x5d11ec:
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, 0x1); // 5d11ec: mov dword ptr [esp + 0x44], 1
        pc = 0x5d11fd; continue; // 5d11f4: jmp 0x5d11fd
      case 0x5d11f6:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d11f6: movsx eax, ax
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 5d11f9: mov dword ptr [esp + 0x44], eax
        pc = 0x5d11fd; continue;
      case 0x5d11fd:
        R.ecx = (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d11fd: movsx ecx, word ptr [edi + 0x80]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 5d1204: mov dword ptr [esp + 0x14], ecx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d1208: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x44) | 0) >>> 0); // 5d120c: fidiv dword ptr [esp + 0x44]
        R.fpush(6.0); // 5d1210: fld qword ptr [0x969000]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false, float: true }); // 5d1216: call 0x945ff0
        R.fcom(R.st[0], 6.0); // 5d121b: fcom qword ptr [0x969000]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d1221: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d1223: test ah, 1
        if (!R.zf) { pc = 0x5d1230; continue; } // 5d1226: jne 0x5d1230
        pc = 0x5d1228; continue;
      case 0x5d1228:
        R.fpop(); // 5d1228: fstp st(0)
        R.fpush(6.0); // 5d122a: fld qword ptr [0x969000]
        pc = 0x5d1230; continue;
      case 0x5d1230:
        R.st[0] = R.st[0] * 50.0; // 5d1230: fmul qword ptr [0x968ff8]
        R.st[0] = R.st[0] + 10.0; // 5d1236: fadd qword ptr [0x9688b0]
        R.fcom(R.st[0], 120.0); // 5d123c: fcom qword ptr [0x96afe8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d1242: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d1244: test ah, 1
        if (!R.zf) { pc = 0x5d1251; continue; } // 5d1247: jne 0x5d1251
        pc = 0x5d1249; continue;
      case 0x5d1249:
        R.fpop(); // 5d1249: fstp st(0)
        R.fpush(120.0); // 5d124b: fld qword ptr [0x96afe8]
        pc = 0x5d1251; continue;
      case 0x5d1251:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5d1251: mov eax, dword ptr [ebp]
        R.ecx = (0x21) | 0; // 5d1254: mov ecx, 0x21
        R.edx = R.eax < 0 ? -1 : 0; // 5d1259: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5d125a: idiv ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 5d125c: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d1260: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] + R.st[1]; // 5d1264: fadd st(1)
        R.ftol(); // 5d1266: call 0x945640
        R.ecx = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 5d126b: mov ecx, dword ptr [edi + 0xcf]
        R.edx = (((R.esp + 0xd8) | 0)) | 0; // 5d1271: lea edx, [esp + 0xd8]
        R.push((R.eax >>> 0)); // 5d1278: push eax
        R.push((R.edx >>> 0)); // 5d1279: push edx
        R.ecx = (R.add((R.ecx >>> 0), 0x3e, 32)) | 0; // 5d127a: add ecx, 0x3e
        R.fpop(); // 5d127d: fstp st(0)
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 5d127f: call 0x54c5b0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5d1284: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5d1286: mov edx, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0xb8) | 0) >>> 0, (R.ecx >>> 0)); // 5d1289: mov dword ptr [esp + 0xb8], ecx
        R.m.w32(((R.esp + 0xbc) | 0) >>> 0, (R.edx >>> 0)); // 5d1290: mov dword ptr [esp + 0xbc], edx
        R.eax = ((R.edx >>> 0)) | 0; // 5d1297: mov eax, edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d1299: mov dx, word ptr [0xae2c92]
        R.m.w32(((R.esp + 0x90) | 0) >>> 0, (R.ecx >>> 0)); // 5d12a0: mov dword ptr [esp + 0x90], ecx
        R.m.w32(((R.esp + 0x94) | 0) >>> 0, (R.eax >>> 0)); // 5d12a7: mov dword ptr [esp + 0x94], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d12ae: mov ax, word ptr [esp + 0x92]
        R.m.w8(((R.esp + 0x8a0) | 0) >>> 0, 0x3); // 5d12b6: mov byte ptr [esp + 0x8a0], 3
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 5d12be: cmp ax, dx
        if (!R.cBE) { pc = 0x5d131a; continue; } // 5d12c1: ja 0x5d131a
        pc = 0x5d12c3; continue;
      case 0x5d12c3:
        if (R.cf) { pc = 0x5d12d5; continue; } // 5d12c3: jb 0x5d12d5
        pc = 0x5d12c5; continue;
      case 0x5d12c5:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5d12c5: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((0xae2c90) | 0) >>> 0), 16); // 5d12c7: cmp cx, word ptr [0xae2c90]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 5d12ce: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d12d1: test eax, eax
        if (!R.zf) { pc = 0x5d131a; continue; } // 5d12d3: jne 0x5d131a
        pc = 0x5d12d5; continue;
      case 0x5d12d5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d12d5: mov al, byte ptr [esi + 0x44]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d12d8: movsx ecx, al
        R.ecx = (R.add((R.ecx >>> 0), 0xffffffec, 32)) | 0; // 5d12db: add ecx, -0x14
        R.sub((R.ecx >>> 0), 0x64, 32); // 5d12de: cmp ecx, 0x64
        if (R.cLE) { pc = 0x5d12e9; continue; } // 5d12e1: jle 0x5d12e9
        pc = 0x5d12e3; continue;
      case 0x5d12e3:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x64); // 5d12e3: mov byte ptr [esi + 0x44], 0x64
        pc = 0x5d12f9; continue; // 5d12e7: jmp 0x5d12f9
      case 0x5d12e9:
        R.sub((R.ecx >>> 0), 0xffffff9c, 32); // 5d12e9: cmp ecx, -0x64
        if (!R.cL) { pc = 0x5d12f4; continue; } // 5d12ec: jge 0x5d12f4
        pc = 0x5d12ee; continue;
      case 0x5d12ee:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x9c); // 5d12ee: mov byte ptr [esi + 0x44], 0x9c
        pc = 0x5d12f9; continue; // 5d12f2: jmp 0x5d12f9
      case 0x5d12f4:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x14, 8)) & 0xff) << 0)) | 0; // 5d12f4: sub al, 0x14
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d12f6: mov byte ptr [esi + 0x44], al
        pc = 0x5d12f9; continue;
      case 0x5d12f9:
        R.push(0x0); // 5d12f9: push 0
        R.push(0x0); // 5d12fb: push 0
        R.push(0x1); // 5d12fd: push 1
        R.push(0x0); // 5d12ff: push 0
        R.push((R.edi >>> 0)); // 5d1301: push edi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 5d1302: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5d1307: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d130a: test eax, eax
        if (R.zf) { pc = 0x5d131a; continue; } // 5d130c: je 0x5d131a
        pc = 0x5d130e; continue;
      case 0x5d130e:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5d130e: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 5d1314: push esi
        R.call(0x4d9840, { n: 1, thisEcx: false, calleeClean: true }); // 5d1315: call 0x4d9840
        pc = 0x5d131a; continue;
      case 0x5d131a:
        R.m.w8(((R.esp + 0x8a0) | 0) >>> 0, 0x0); // 5d131a: mov byte ptr [esp + 0x8a0], 0
        pc = 0x5d2392; continue; // 5d1322: jmp 0x5d2392
      case 0x5d1327:
        R.push(0x0); // 5d1327: push 0
        R.push((R.ebp >>> 0)); // 5d1329: push ebp
        R.call(0x544520, { n: 2, thisEcx: false, calleeClean: false }); // 5d132a: call 0x544520
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d132f: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d1332: test eax, eax
        if (!R.zf) { pc = 0x5d1448; continue; } // 5d1334: jne 0x5d1448
        pc = 0x5d133a; continue;
      case 0x5d133a:
        R.sub(R.m.u8(((R.ebp + 0x3d) | 0) >>> 0), 0xb, 8); // 5d133a: cmp byte ptr [ebp + 0x3d], 0xb
        if (!R.zf) { pc = 0x5d1448; continue; } // 5d133e: jne 0x5d1448
        pc = 0x5d1344; continue;
      case 0x5d1344:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d1344: mov cl, byte ptr [esi + 0x4f]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xf0, 8)) & 0xff) << 0)) | 0; // 5d1347: and cl, 0xf0
        R.sub(((R.ecx >>> 0) & 0xff), 0x70, 8); // 5d134a: cmp cl, 0x70
        if (!R.zf) { pc = 0x5d1448; continue; } // 5d134d: jne 0x5d1448
        pc = 0x5d1353; continue;
      case 0x5d1353:
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 5d1353: mov eax, dword ptr [esi + 0x45]
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 5d1356: test al, 0x10
        if (!R.zf) { pc = 0x5d1448; continue; } // 5d1358: jne 0x5d1448
        pc = 0x5d135e; continue;
      case 0x5d135e:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 5d135e: test al, 4
        if (!R.zf) { pc = 0x5d1448; continue; } // 5d1360: jne 0x5d1448
        pc = 0x5d1366; continue;
      case 0x5d1366:
        R.push(0x14); // 5d1366: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d1368: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d136d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d1370: test eax, eax
        if (!R.zf) { pc = 0x5d1448; continue; } // 5d1372: jne 0x5d1448
        pc = 0x5d1378; continue;
      case 0x5d1378:
        R.ecx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5d1378: mov ecx, dword ptr [ebp + 0x61]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5d137b: test ecx, ecx
        if (R.zf) { pc = 0x5d1448; continue; } // 5d137d: je 0x5d1448
        pc = 0x5d1383; continue;
      case 0x5d1383:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d1383: mov al, byte ptr [ebp + 0x18]
        R.sub(((R.eax >>> 0) & 0xff), 0x15, 8); // 5d1386: cmp al, 0x15
        if (R.cLE) { pc = 0x5d1448; continue; } // 5d1388: jle 0x5d1448
        pc = 0x5d138e; continue;
      case 0x5d138e:
        R.sub(R.m.u8(((R.ecx + 0xf) | 0) >>> 0), 0x14, 8); // 5d138e: cmp byte ptr [ecx + 0xf], 0x14
        if (!R.zf) { pc = 0x5d13af; continue; } // 5d1392: jne 0x5d13af
        pc = 0x5d1394; continue;
      case 0x5d1394:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5d1394: mov edx, dword ptr [ebp]
        R.edx = (R.logic((R.edx >>> 0) & 0x80000003, 32)) | 0; // 5d1397: and edx, 0x80000003
        if (!R.sf) { pc = 0x5d13a4; continue; } // 5d139d: jns 0x5d13a4
        pc = 0x5d139f; continue;
      case 0x5d139f:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5d139f: dec edx
        R.edx = (R.logic((R.edx >>> 0) | 0xfffffffc, 32)) | 0; // 5d13a0: or edx, 0xfffffffc
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5d13a3: inc edx
        pc = 0x5d13a4; continue;
      case 0x5d13a4:
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0x18, 8)) & 0xff) << 0)) | 0; // 5d13a4: add dl, 0x18
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 5d13a7: cmp al, dl
        if (R.cLE) { pc = 0x5d1448; continue; } // 5d13a9: jle 0x5d1448
        pc = 0x5d13af; continue;
      case 0x5d13af:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d13af: mov al, byte ptr [esi + 0x44]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d13b2: movsx ecx, al
        R.ecx = (R.add((R.ecx >>> 0), 0xffffffce, 32)) | 0; // 5d13b5: add ecx, -0x32
        R.sub((R.ecx >>> 0), 0x64, 32); // 5d13b8: cmp ecx, 0x64
        if (R.cLE) { pc = 0x5d13c3; continue; } // 5d13bb: jle 0x5d13c3
        pc = 0x5d13bd; continue;
      case 0x5d13bd:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x64); // 5d13bd: mov byte ptr [esi + 0x44], 0x64
        pc = 0x5d13d3; continue; // 5d13c1: jmp 0x5d13d3
      case 0x5d13c3:
        R.sub((R.ecx >>> 0), 0xffffff9c, 32); // 5d13c3: cmp ecx, -0x64
        if (!R.cL) { pc = 0x5d13ce; continue; } // 5d13c6: jge 0x5d13ce
        pc = 0x5d13c8; continue;
      case 0x5d13c8:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x9c); // 5d13c8: mov byte ptr [esi + 0x44], 0x9c
        pc = 0x5d13d3; continue; // 5d13cc: jmp 0x5d13d3
      case 0x5d13ce:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x32, 8)) & 0xff) << 0)) | 0; // 5d13ce: sub al, 0x32
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d13d0: mov byte ptr [esi + 0x44], al
        pc = 0x5d13d3; continue;
      case 0x5d13d3:
        R.push(0x0); // 5d13d3: push 0
        R.push(0x10); // 5d13d5: push 0x10
        R.ecx = ((R.esi >>> 0)) | 0; // 5d13d7: mov ecx, esi
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 5d13d9: call 0x867700
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5d13de: mov eax, dword ptr [ebp + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d13e1: test eax, eax
        if (R.zf) { pc = 0x5d2392; continue; } // 5d13e3: je 0x5d2392
        pc = 0x5d13e9; continue;
      case 0x5d13e9:
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), 0x1482, 16); // 5d13e9: cmp word ptr [eax + 0xb], 0x1482
        if (R.cLE) { pc = 0x5d2392; continue; } // 5d13ef: jle 0x5d2392
        pc = 0x5d13f5; continue;
      case 0x5d13f5:
        R.sub(R.m.u8(((R.ebp + 0x57) | 0) >>> 0), 0x5, 8); // 5d13f5: cmp byte ptr [ebp + 0x57], 5
        if (R.cLE) { pc = 0x5d2392; continue; } // 5d13f9: jle 0x5d2392
        pc = 0x5d13ff; continue;
      case 0x5d13ff:
        R.sub(R.m.u8(((R.ebp + 0x5d) | 0) >>> 0), 0xf, 8); // 5d13ff: cmp byte ptr [ebp + 0x5d], 0xf
        if (!R.cL) { pc = 0x5d2392; continue; } // 5d1403: jge 0x5d2392
        pc = 0x5d1409; continue;
      case 0x5d1409:
        R.sub(R.m.u8(((R.ebp + 0x5c) | 0) >>> 0), 0xf, 8); // 5d1409: cmp byte ptr [ebp + 0x5c], 0xf
        if (!R.cL) { pc = 0x5d2392; continue; } // 5d140d: jge 0x5d2392
        pc = 0x5d1413; continue;
      case 0x5d1413:
        R.sub(R.m.u8(((R.ebp + 0x5b) | 0) >>> 0), 0xa, 8); // 5d1413: cmp byte ptr [ebp + 0x5b], 0xa
        if (!R.cL) { pc = 0x5d2392; continue; } // 5d1417: jge 0x5d2392
        pc = 0x5d141d; continue;
      case 0x5d141d:
        R.push(0x4); // 5d141d: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d141f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d1424: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d1427: test eax, eax
        if (R.zf) { pc = 0x5d2392; continue; } // 5d1429: je 0x5d2392
        pc = 0x5d142f; continue;
      case 0x5d142f:
        R.push(0xa); // 5d142f: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d1431: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d1436: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d1439: test eax, eax
        R.push(0x1); // 5d143b: push 1
        if (R.zf) { pc = 0x5d1af7; continue; } // 5d143d: je 0x5d1af7
        pc = 0x5d1443; continue;
      case 0x5d1443:
        pc = 0x5d1ae2; continue; // 5d1443: jmp 0x5d1ae2
      case 0x5d1448:
        R.logic(R.m.u8(((R.esi + 0x45) | 0) >>> 0) & 0x1, 8); // 5d1448: test byte ptr [esi + 0x45], 1
        if (!R.zf) { pc = 0x5d15b5; continue; } // 5d144c: jne 0x5d15b5
        pc = 0x5d1452; continue;
      case 0x5d1452:
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5d1452: mov edx, dword ptr [esp + 0x40]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d1456: mov cl, byte ptr [esi + 0x44]
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d1459: movsx ecx, cl
        R.eax = (((R.m.u8(((R.edx + 0x45) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d145c: movsx eax, byte ptr [edx + 0x45]
        R.eax = (R.sub((R.eax >>> 0), 0xa, 32)) | 0; // 5d1460: sub eax, 0xa
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 5d1463: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 5d1466: lea edx, [ecx + eax*2]
        R.sub((R.edx >>> 0), 0x19, 32); // 5d1469: cmp edx, 0x19
        if (R.cL) { pc = 0x5d1483; continue; } // 5d146c: jl 0x5d1483
        pc = 0x5d146e; continue;
      case 0x5d146e:
        R.eax = (R.m.u32(((R.ebp + 0x24) | 0) >>> 0)) | 0; // 5d146e: mov eax, dword ptr [ebp + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d1471: test eax, eax
        if (R.zf) { pc = 0x5d15ab; continue; } // 5d1473: je 0x5d15ab
        pc = 0x5d1479; continue;
      case 0x5d1479:
        R.sub(R.m.u8(((R.ebp + 0x28) | 0) >>> 0), 0xb, 8); // 5d1479: cmp byte ptr [ebp + 0x28], 0xb
        if (!R.zf) { pc = 0x5d15ab; continue; } // 5d147d: jne 0x5d15ab
        pc = 0x5d1483; continue;
      case 0x5d1483:
        R.push(0x32); // 5d1483: push 0x32
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d1485: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d148a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d148d: test eax, eax
        if (!R.zf) { pc = 0x5d15ab; continue; } // 5d148f: jne 0x5d15ab
        pc = 0x5d1495; continue;
      case 0x5d1495:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x27) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d1495: mov cx, word ptr [esi + 0x27]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d1499: mov ax, word ptr [0xae2c92]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x25) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d149f: mov dx, word ptr [esi + 0x25]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 5d14a3: and ecx, 0xffff
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5d14a9: sub eax, ecx
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d14ab: movsx edx, dx
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5d14ae: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 5d14b1: lea eax, [eax + ecx*8]
        R.ecx = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d14b4: movsx ecx, word ptr [0xae2c90]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 5d14bb: lea eax, [eax + eax*4]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5d14be: sub eax, edx
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5d14c0: add eax, ecx
        if (R.sf) { pc = 0x5d2392; continue; } // 5d14c2: js 0x5d2392
        pc = 0x5d14c8; continue;
      case 0x5d14c8:
        R.sub((R.eax >>> 0), 0x28a, 32); // 5d14c8: cmp eax, 0x28a
        if (R.cLE) { pc = 0x5d14d6; continue; } // 5d14cd: jle 0x5d14d6
        pc = 0x5d14cf; continue;
      case 0x5d14cf:
        R.eax = (0x28a) | 0; // 5d14cf: mov eax, 0x28a
        pc = 0x5d14db; continue; // 5d14d4: jmp 0x5d14db
      case 0x5d14d6:
        R.sub((R.eax >>> 0), 0x78, 32); // 5d14d6: cmp eax, 0x78
        if (R.cL) { pc = 0x5d1509; continue; } // 5d14d9: jl 0x5d1509
        pc = 0x5d14db; continue;
      case 0x5d14db:
        R.ecx = (R.m.u32(((R.ebp + 0x24) | 0) >>> 0)) | 0; // 5d14db: mov ecx, dword ptr [ebp + 0x24]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5d14de: test ecx, ecx
        if (R.zf) { pc = 0x5d1509; continue; } // 5d14e0: je 0x5d1509
        pc = 0x5d14e2; continue;
      case 0x5d14e2:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d14e2: mov cl, byte ptr [ebp + 0x22]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5d14e5: test cl, cl
        if (R.zf) { pc = 0x5d1509; continue; } // 5d14e7: je 0x5d1509
        pc = 0x5d14e9; continue;
      case 0x5d14e9:
        R.sub(R.m.u8(((R.ebp + 0x28) | 0) >>> 0), 0xb, 8); // 5d14e9: cmp byte ptr [ebp + 0x28], 0xb
        if (!R.zf) { pc = 0x5d1509; continue; } // 5d14ed: jne 0x5d1509
        pc = 0x5d14ef; continue;
      case 0x5d14ef:
        R.sub(R.m.u16(((R.edi + 0x80) | 0) >>> 0), 0x157c, 16); // 5d14ef: cmp word ptr [edi + 0x80], 0x157c
        if (!R.cL) { pc = 0x5d1509; continue; } // 5d14f8: jge 0x5d1509
        pc = 0x5d14fa; continue;
      case 0x5d14fa:
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 5d14fa: and ecx, 0xff
        R.ecx = (R.add((R.ecx >>> 0), 0x14, 32)) | 0; // 5d1500: add ecx, 0x14
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 5d1503: lea edx, [ecx + ecx*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 5d1506: lea eax, [eax + edx*2]
        pc = 0x5d1509; continue;
      case 0x5d1509:
        R.sub((R.eax >>> 0), 0xfa, 32); // 5d1509: cmp eax, 0xfa
        if (R.cL) { pc = 0x5d2392; continue; } // 5d150e: jl 0x5d2392
        pc = 0x5d1514; continue;
      case 0x5d1514:
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5d1514: mov edx, dword ptr [esp + 0x40]
        R.ecx = (((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d1518: movsx ecx, byte ptr [ebp + 0x59]
        R.ebx = (((R.m.u8(((R.edx + 0x45) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d151c: movsx ebx, byte ptr [edx + 0x45]
        R.edx = (((R.m.u16(((R.edx + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d1520: movsx edx, word ptr [edx + 0xb]
        R.ecx = (((R.ebx + R.ecx * 2 + 0x16) | 0)) | 0; // 5d1524: lea ecx, [ebx + ecx*2 + 0x16]
        R.ebx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 5d1528: lea ebx, [ecx + ecx*2]
        R.ecx = (((R.ecx + R.ebx * 8) | 0)) | 0; // 5d152b: lea ecx, [ecx + ebx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5d152e: sub eax, ecx
        R.ebx = (((R.edx + R.eax * 2) | 0)) | 0; // 5d1530: lea ebx, [edx + eax*2]
        R.sub((R.ebx >>> 0), 0x2328, 32); // 5d1533: cmp ebx, 0x2328
        if (R.cLE) { pc = 0x5d1540; continue; } // 5d1539: jle 0x5d1540
        pc = 0x5d153b; continue;
      case 0x5d153b:
        R.ebx = (0x2328) | 0; // 5d153b: mov ebx, 0x2328
        pc = 0x5d1540; continue;
      case 0x5d1540:
        R.eax = (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d1540: movsx eax, word ptr [edi + 0x80]
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5d1547: cmp ebx, eax
        if (R.cLE) { pc = 0x5d2392; continue; } // 5d1549: jle 0x5d2392
        pc = 0x5d154f; continue;
      case 0x5d154f:
        R.push((R.ebp >>> 0)); // 5d154f: push ebp
        R.push((R.edi >>> 0)); // 5d1550: push edi
        R.call(0x545e90, { n: 2, thisEcx: false, calleeClean: false }); // 5d1551: call 0x545e90
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d1556: movsx ecx, ax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d1559: add esp, 8
        R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32); // 5d155c: cmp ebx, ecx
        if (R.cLE) { pc = 0x5d2392; continue; } // 5d155e: jle 0x5d2392
        pc = 0x5d1564; continue;
      case 0x5d1564:
        R.sub(R.m.u8(((R.ebp + 0x18) | 0) >>> 0), 0x1f, 8); // 5d1564: cmp byte ptr [ebp + 0x18], 0x1f
        if (!R.cL) { pc = 0x5d2392; continue; } // 5d1568: jge 0x5d2392
        pc = 0x5d156e; continue;
      case 0x5d156e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d156e: mov al, byte ptr [esi + 0x44]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d1571: movsx ecx, al
        R.ecx = (R.add((R.ecx >>> 0), 0xffffffce, 32)) | 0; // 5d1574: add ecx, -0x32
        R.sub((R.ecx >>> 0), 0x64, 32); // 5d1577: cmp ecx, 0x64
        if (R.cLE) { pc = 0x5d1582; continue; } // 5d157a: jle 0x5d1582
        pc = 0x5d157c; continue;
      case 0x5d157c:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x64); // 5d157c: mov byte ptr [esi + 0x44], 0x64
        pc = 0x5d1592; continue; // 5d1580: jmp 0x5d1592
      case 0x5d1582:
        R.sub((R.ecx >>> 0), 0xffffff9c, 32); // 5d1582: cmp ecx, -0x64
        if (!R.cL) { pc = 0x5d158d; continue; } // 5d1585: jge 0x5d158d
        pc = 0x5d1587; continue;
      case 0x5d1587:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x9c); // 5d1587: mov byte ptr [esi + 0x44], 0x9c
        pc = 0x5d1592; continue; // 5d158b: jmp 0x5d1592
      case 0x5d158d:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x32, 8)) & 0xff) << 0)) | 0; // 5d158d: sub al, 0x32
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d158f: mov byte ptr [esi + 0x44], al
        pc = 0x5d1592; continue;
      case 0x5d1592:
        R.push(0x0); // 5d1592: push 0
        R.push(0x1); // 5d1594: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 5d1596: mov ecx, esi
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 5d1598: call 0x867700
        R.push(0x2); // 5d159d: push 2
        R.ecx = ((R.esi >>> 0)) | 0; // 5d159f: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5d15a1: call 0x8674e0
        pc = 0x5d2392; continue; // 5d15a6: jmp 0x5d2392
      case 0x5d15ab:
        R.logic(R.m.u8(((R.esi + 0x45) | 0) >>> 0) & 0x1, 8); // 5d15ab: test byte ptr [esi + 0x45], 1
        if (R.zf) { pc = 0x5d16e8; continue; } // 5d15af: je 0x5d16e8
        pc = 0x5d15b5; continue;
      case 0x5d15b5:
        R.push(0x32); // 5d15b5: push 0x32
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d15b7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d15bc: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d15bf: test eax, eax
        if (R.zf) { pc = 0x5d15cd; continue; } // 5d15c1: je 0x5d15cd
        pc = 0x5d15c3; continue;
      case 0x5d15c3:
        R.sub(R.m.u8(((R.ebp + 0x18) | 0) >>> 0), 0x1f, 8); // 5d15c3: cmp byte ptr [ebp + 0x18], 0x1f
        if (R.cLE) { pc = 0x5d16e8; continue; } // 5d15c7: jle 0x5d16e8
        pc = 0x5d15cd; continue;
      case 0x5d15cd:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x27) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d15cd: mov cx, word ptr [esi + 0x27]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5d15d1: xor eax, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d15d3: mov ax, word ptr [0xae2c92]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x25) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d15d9: mov dx, word ptr [esi + 0x25]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 5d15dd: and ecx, 0xffff
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5d15e3: sub eax, ecx
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d15e5: movsx edx, dx
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5d15e8: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 5d15eb: lea eax, [eax + ecx*8]
        R.ecx = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d15ee: movsx ecx, word ptr [0xae2c90]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 5d15f5: lea eax, [eax + eax*4]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5d15f8: sub eax, edx
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5d15fa: add eax, ecx
        if (!R.sf) { pc = 0x5d1602; continue; } // 5d15fc: jns 0x5d1602
        pc = 0x5d15fe; continue;
      case 0x5d15fe:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5d15fe: xor eax, eax
        pc = 0x5d160e; continue; // 5d1600: jmp 0x5d160e
      case 0x5d1602:
        R.sub((R.eax >>> 0), 0x28a, 32); // 5d1602: cmp eax, 0x28a
        if (R.cLE) { pc = 0x5d160e; continue; } // 5d1607: jle 0x5d160e
        pc = 0x5d1609; continue;
      case 0x5d1609:
        R.eax = (0x28a) | 0; // 5d1609: mov eax, 0x28a
        pc = 0x5d160e; continue;
      case 0x5d160e:
        R.ecx = (R.m.u32(((R.ebp + 0x24) | 0) >>> 0)) | 0; // 5d160e: mov ecx, dword ptr [ebp + 0x24]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5d1611: test ecx, ecx
        if (R.zf) { pc = 0x5d163c; continue; } // 5d1613: je 0x5d163c
        pc = 0x5d1615; continue;
      case 0x5d1615:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d1615: mov cl, byte ptr [ebp + 0x22]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5d1618: test cl, cl
        if (R.zf) { pc = 0x5d163c; continue; } // 5d161a: je 0x5d163c
        pc = 0x5d161c; continue;
      case 0x5d161c:
        R.sub(R.m.u8(((R.ebp + 0x28) | 0) >>> 0), 0xb, 8); // 5d161c: cmp byte ptr [ebp + 0x28], 0xb
        if (!R.zf) { pc = 0x5d163c; continue; } // 5d1620: jne 0x5d163c
        pc = 0x5d1622; continue;
      case 0x5d1622:
        R.sub(R.m.u16(((R.edi + 0x80) | 0) >>> 0), 0x157c, 16); // 5d1622: cmp word ptr [edi + 0x80], 0x157c
        if (!R.cL) { pc = 0x5d163c; continue; } // 5d162b: jge 0x5d163c
        pc = 0x5d162d; continue;
      case 0x5d162d:
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 5d162d: and ecx, 0xff
        R.ecx = (R.add((R.ecx >>> 0), 0x14, 32)) | 0; // 5d1633: add ecx, 0x14
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 5d1636: lea edx, [ecx + ecx*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 5d1639: lea eax, [eax + edx*2]
        pc = 0x5d163c; continue;
      case 0x5d163c:
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5d163c: mov edx, dword ptr [esp + 0x40]
        R.ecx = (((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d1640: movsx ecx, byte ptr [ebp + 0x59]
        R.ebx = (((R.m.u8(((R.edx + 0x45) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d1644: movsx ebx, byte ptr [edx + 0x45]
        R.edx = (((R.m.u16(((R.edx + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d1648: movsx edx, word ptr [edx + 0xb]
        R.ecx = (((R.ebx + R.ecx * 2 + 0x16) | 0)) | 0; // 5d164c: lea ecx, [ebx + ecx*2 + 0x16]
        R.ebx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 5d1650: lea ebx, [ecx + ecx*2]
        R.ecx = (((R.ecx + R.ebx * 8) | 0)) | 0; // 5d1653: lea ecx, [ecx + ebx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5d1656: sub eax, ecx
        R.ebx = (((R.edx + R.eax * 2) | 0)) | 0; // 5d1658: lea ebx, [edx + eax*2]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d165b: mov al, byte ptr [ebp + 0x18]
        R.sub(((R.eax >>> 0) & 0xff), 0x1f, 8); // 5d165e: cmp al, 0x1f
        if (R.cLE) { pc = 0x5d1678; continue; } // 5d1660: jle 0x5d1678
        pc = 0x5d1662; continue;
      case 0x5d1662:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d1662: movsx ecx, al
        R.eax = (0x1f) | 0; // 5d1665: mov eax, 0x1f
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5d166a: sub eax, ecx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 5d166c: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 5d166f: lea eax, [eax + edx*8]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5d1672: lea eax, [eax + eax*2]
        R.ebx = (((R.ebx + R.eax * 2) | 0)) | 0; // 5d1675: lea ebx, [ebx + eax*2]
        pc = 0x5d1678; continue;
      case 0x5d1678:
        R.push((R.ebp >>> 0)); // 5d1678: push ebp
        R.push((R.edi >>> 0)); // 5d1679: push edi
        R.call(0x545e90, { n: 0, thisEcx: false, calleeClean: false }); // 5d167a: call 0x545e90
        R.push(0x190); // 5d167f: push 0x190
        R.edi = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d1684: movsx edi, ax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d1687: call 0x90cfc0
        R.ecx = (((R.eax + R.ebx + 0xc8) | 0)) | 0; // 5d168c: lea ecx, [eax + ebx + 0xc8]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5d1693: add esp, 0xc
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 5d1696: cmp ecx, edi
        if (!R.cL) { pc = 0x5d2392; continue; } // 5d1698: jge 0x5d2392
        pc = 0x5d169e; continue;
      case 0x5d169e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d169e: mov al, byte ptr [esi + 0x44]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d16a1: movsx ecx, al
        R.ecx = (R.add((R.ecx >>> 0), 0x32, 32)) | 0; // 5d16a4: add ecx, 0x32
        R.sub((R.ecx >>> 0), 0x64, 32); // 5d16a7: cmp ecx, 0x64
        if (R.cLE) { pc = 0x5d16be; continue; } // 5d16aa: jle 0x5d16be
        pc = 0x5d16ac; continue;
      case 0x5d16ac:
        R.push(0x1); // 5d16ac: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 5d16ae: mov ecx, esi
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x64); // 5d16b0: mov byte ptr [esi + 0x44], 0x64
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5d16b4: call 0x8674e0
        pc = 0x5d2392; continue; // 5d16b9: jmp 0x5d2392
      case 0x5d16be:
        R.sub((R.ecx >>> 0), 0xffffff9c, 32); // 5d16be: cmp ecx, -0x64
        if (!R.cL) { pc = 0x5d16d5; continue; } // 5d16c1: jge 0x5d16d5
        pc = 0x5d16c3; continue;
      case 0x5d16c3:
        R.push(0x1); // 5d16c3: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 5d16c5: mov ecx, esi
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x9c); // 5d16c7: mov byte ptr [esi + 0x44], 0x9c
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5d16cb: call 0x8674e0
        pc = 0x5d2392; continue; // 5d16d0: jmp 0x5d2392
      case 0x5d16d5:
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x32, 8)) & 0xff) << 0)) | 0; // 5d16d5: add al, 0x32
        R.push(0x1); // 5d16d7: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 5d16d9: mov ecx, esi
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d16db: mov byte ptr [esi + 0x44], al
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5d16de: call 0x8674e0
        pc = 0x5d2392; continue; // 5d16e3: jmp 0x5d2392
      case 0x5d16e8:
        R.logic(R.m.u8(((R.esi + 0x45) | 0) >>> 0) & 0x2, 8); // 5d16e8: test byte ptr [esi + 0x45], 2
        if (R.zf) { pc = 0x5d1713; continue; } // 5d16ec: je 0x5d1713
        pc = 0x5d16ee; continue;
      case 0x5d16ee:
        R.edx = (R.m.u32(((R.esi + 0x29) | 0) >>> 0)) | 0; // 5d16ee: mov edx, dword ptr [esi + 0x29]
        R.eax = (R.m.u32(((R.esi + 0x25) | 0) >>> 0)) | 0; // 5d16f1: mov eax, dword ptr [esi + 0x25]
        R.push((R.edx >>> 0)); // 5d16f4: push edx
        R.push((R.eax >>> 0)); // 5d16f5: push eax
        R.ecx = (0xae2c90) | 0; // 5d16f6: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 5d16fb: call 0x54cdb0
        R.sub((R.eax >>> 0), 0x3c, 32); // 5d1700: cmp eax, 0x3c
        if (!R.cL) { pc = 0x5d1713; continue; } // 5d1703: jge 0x5d1713
        pc = 0x5d1705; continue;
      case 0x5d1705:
        R.push(0x2); // 5d1705: push 2
        R.ecx = ((R.esi >>> 0)) | 0; // 5d1707: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5d1709: call 0x8674e0
        pc = 0x5d2392; continue; // 5d170e: jmp 0x5d2392
      case 0x5d1713:
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5d1713: movsx cx, byte ptr [ebp + 0x59]
        R.eax = (((R.esp + 0xe0) | 0)) | 0; // 5d1718: lea eax, [esp + 0xe0]
        R.edx = (((R.ecx + R.ecx + 0x5) | 0)) | 0; // 5d171f: lea edx, [ecx + ecx + 5]
        R.ecx = (0xdd6ec8) | 0; // 5d1723: mov ecx, 0xdd6ec8
        R.push((R.edx >>> 0)); // 5d1728: push edx
        R.push((R.eax >>> 0)); // 5d1729: push eax
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 5d172a: call 0x54c5b0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5d172f: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5d1731: mov edx, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x98) | 0) >>> 0, (R.ecx >>> 0)); // 5d1734: mov dword ptr [esp + 0x98], ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x9a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d173b: mov ax, word ptr [esp + 0x9a]
        R.m.w32(((R.esp + 0x9c) | 0) >>> 0, (R.edx >>> 0)); // 5d1743: mov dword ptr [esp + 0x9c], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d174a: mov dx, word ptr [0xae2c92]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 5d1751: cmp ax, dx
        R.m.w8(((R.esp + 0x8a0) | 0) >>> 0, 0x4); // 5d1754: mov byte ptr [esp + 0x8a0], 4
        if (R.cf) { pc = 0x5d1778; continue; } // 5d175c: jb 0x5d1778
        pc = 0x5d175e; continue;
      case 0x5d175e:
        if (!R.cBE) { pc = 0x5d187d; continue; } // 5d175e: ja 0x5d187d
        pc = 0x5d1764; continue;
      case 0x5d1764:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5d1764: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((0xae2c90) | 0) >>> 0), 16); // 5d1766: cmp cx, word ptr [0xae2c90]
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 5d176d: setl al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d1770: test eax, eax
        if (R.zf) { pc = 0x5d187d; continue; } // 5d1772: je 0x5d187d
        pc = 0x5d1778; continue;
      case 0x5d1778:
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5d1778: movsx ax, byte ptr [ebp + 0x59]
        R.edx = (((R.esp + 0xf0) | 0)) | 0; // 5d177d: lea edx, [esp + 0xf0]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 5d1784: lea eax, [eax + eax*4]
        R.ecx = (((R.eax * 4 + 0xfa) | 0)) | 0; // 5d1787: lea ecx, [eax*4 + 0xfa]
        R.push((R.ecx >>> 0)); // 5d178e: push ecx
        R.push((R.edx >>> 0)); // 5d178f: push edx
        R.ecx = (((R.esi + 0x25) | 0)) | 0; // 5d1790: lea ecx, [esi + 0x25]
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 5d1793: call 0x54c5b0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5d1798: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5d179a: mov eax, dword ptr [eax + 4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d179d: mov dx, word ptr [0xae2c92]
        R.m.w32(((R.esp + 0xa0) | 0) >>> 0, (R.ecx >>> 0)); // 5d17a4: mov dword ptr [esp + 0xa0], ecx
        R.m.w32(((R.esp + 0xa4) | 0) >>> 0, (R.eax >>> 0)); // 5d17ab: mov dword ptr [esp + 0xa4], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0xa2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d17b2: mov ax, word ptr [esp + 0xa2]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 5d17ba: cmp ax, dx
        if (R.cf) { pc = 0x5d17d9; continue; } // 5d17bd: jb 0x5d17d9
        pc = 0x5d17bf; continue;
      case 0x5d17bf:
        if (!R.cBE) { pc = 0x5d187d; continue; } // 5d17bf: ja 0x5d187d
        pc = 0x5d17c5; continue;
      case 0x5d17c5:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5d17c5: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((0xae2c90) | 0) >>> 0), 16); // 5d17c7: cmp cx, word ptr [0xae2c90]
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 5d17ce: setl al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d17d1: test eax, eax
        if (R.zf) { pc = 0x5d187d; continue; } // 5d17d3: je 0x5d187d
        pc = 0x5d17d9; continue;
      case 0x5d17d9:
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 5d17d9: mov eax, dword ptr [esi + 0x45]
        R.eax = ((R.eax & 0xffffff00) | (((~((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5d17dc: not al
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8)) & 0xff) << 0)) | 0; // 5d17de: and al, 1
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d17e0: mov byte ptr [esp + 0x58], al
        if (R.zf) { pc = 0x5d187d; continue; } // 5d17e4: je 0x5d187d
        pc = 0x5d17ea; continue;
      case 0x5d17ea:
        R.push(0x0); // 5d17ea: push 0
        R.push((R.ebp >>> 0)); // 5d17ec: push ebp
        R.call(0x544520, { n: 2, thisEcx: false, calleeClean: false }); // 5d17ed: call 0x544520
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d17f2: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d17f5: test eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 5d17f7: sete al
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d17fa: test al, al
        if (R.zf) { pc = 0x5d187d; continue; } // 5d17fc: je 0x5d187d
        pc = 0x5d17fe; continue;
      case 0x5d17fe:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d17fe: mov cl, byte ptr [esi + 0x4f]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xf0, 8)) & 0xff) << 0)) | 0; // 5d1801: and cl, 0xf0
        R.sub(((R.ecx >>> 0) & 0xff), 0x70, 8); // 5d1804: cmp cl, 0x70
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 5d1807: setne al
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d180a: test al, al
        if (R.zf) { pc = 0x5d187d; continue; } // 5d180c: je 0x5d187d
        pc = 0x5d180e; continue;
      case 0x5d180e:
        R.push(0x32); // 5d180e: push 0x32
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d1810: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d1815: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d1818: test eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 5d181a: sete al
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d181d: test al, al
        if (R.zf) { pc = 0x5d187d; continue; } // 5d181f: je 0x5d187d
        pc = 0x5d1821; continue;
      case 0x5d1821:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 5d1821: mov ecx, dword ptr [0xb63d28]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5d1827: test ecx, ecx
        if (R.zf) { pc = 0x5d184d; continue; } // 5d1829: je 0x5d184d
        pc = 0x5d182b; continue;
      case 0x5d182b:
        R.push((R.ebp >>> 0)); // 5d182b: push ebp
        R.call(0x62ed70, { n: 1, thisEcx: true, calleeClean: true }); // 5d182c: call 0x62ed70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d1831: test eax, eax
        if (R.zf) { pc = 0x5d184d; continue; } // 5d1833: je 0x5d184d
        pc = 0x5d1835; continue;
      case 0x5d1835:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 5d1835: mov ecx, dword ptr [0xb63d28]
        R.push((R.ebp >>> 0)); // 5d183b: push ebp
        R.call(0x62ed70, { n: 1, thisEcx: true, calleeClean: true }); // 5d183c: call 0x62ed70
        R.sub(R.m.u16(((R.eax + 0x2c) | 0) >>> 0), 0x3c, 16); // 5d1841: cmp word ptr [eax + 0x2c], 0x3c
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 5d1846: setg al
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d1849: test al, al
        if (!R.zf) { pc = 0x5d187d; continue; } // 5d184b: jne 0x5d187d
        pc = 0x5d184d; continue;
      case 0x5d184d:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 5d184d: mov ecx, dword ptr [0xde1f54]
        R.push(0x0); // 5d1853: push 0
        R.push((R.ebp >>> 0)); // 5d1855: push ebp
        R.call(0x8cca10, { n: 2, thisEcx: true, calleeClean: true }); // 5d1856: call 0x8cca10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d185b: test eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 5d185d: sete al
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d1860: test al, al
        if (R.zf) { pc = 0x5d187d; continue; } // 5d1862: je 0x5d187d
        pc = 0x5d1864; continue;
      case 0x5d1864:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 5d1864: mov ecx, dword ptr [0xde1f54]
        R.push((R.ebp >>> 0)); // 5d186a: push ebp
        R.call(0x8c1870, { n: 1, thisEcx: true, calleeClean: true }); // 5d186b: call 0x8c1870
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d1870: test eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 5d1872: sete al
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d1875: test al, al
        if (R.zf) { pc = 0x5d187d; continue; } // 5d1877: je 0x5d187d
        pc = 0x5d1879; continue;
      case 0x5d1879:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5d1879: mov al, 1
        pc = 0x5d187f; continue; // 5d187b: jmp 0x5d187f
      case 0x5d187d:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d187d: xor al, al
        pc = 0x5d187f; continue;
      case 0x5d187f:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d187f: test al, al
        R.m.w8(((R.esp + 0x8a0) | 0) >>> 0, 0x0); // 5d1881: mov byte ptr [esp + 0x8a0], 0
        if (R.zf) { pc = 0x5d1eef; continue; } // 5d1889: je 0x5d1eef
        pc = 0x5d188f; continue;
      case 0x5d188f:
        R.edx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 5d188f: mov edx, dword ptr [0xde1f54]
        R.push(0x0); // 5d1895: push 0
        R.push(0x0); // 5d1897: push 0
        R.push((R.ebp >>> 0)); // 5d1899: push ebp
        R.ecx = (R.m.u32(((R.edx + 0x856) | 0) >>> 0)) | 0; // 5d189a: mov ecx, dword ptr [edx + 0x856]
        R.push((R.edi >>> 0)); // 5d18a0: push edi
        R.call(0x849ce0, { n: 4, thisEcx: true, calleeClean: true }); // 5d18a1: call 0x849ce0
        R.push((R.ebp >>> 0)); // 5d18a6: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 5d18a7: mov ecx, esi
        R.ebx = ((R.eax >>> 0)) | 0; // 5d18a9: mov ebx, eax
        R.call(0x866620, { n: 1, thisEcx: true, calleeClean: true }); // 5d18ab: call 0x866620
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d18b0: movsx eax, al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5d18b3: dec eax
        if (R.zf) { pc = 0x5d1b5a; continue; } // 5d18b4: je 0x5d1b5a
        pc = 0x5d18ba; continue;
      case 0x5d18ba:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5d18ba: dec eax
        if (R.zf) { pc = 0x5d1b06; continue; } // 5d18bb: je 0x5d1b06
        pc = 0x5d18c1; continue;
      case 0x5d18c1:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5d18c1: dec eax
        if (!R.zf) { pc = 0x5d2392; continue; } // 5d18c2: jne 0x5d2392
        pc = 0x5d18c8; continue;
      case 0x5d18c8:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 5d18c8: test ebx, ebx
        if (R.zf) { pc = 0x5d238e; continue; } // 5d18ca: je 0x5d238e
        pc = 0x5d18d0; continue;
      case 0x5d18d0:
        R.ecx = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 5d18d0: mov ecx, dword ptr [esi + 0x45]
        R.logic(((R.ecx >>> 0) & 0xff) & 0x2, 8); // 5d18d3: test cl, 2
        if (!R.zf) { pc = 0x5d1a47; continue; } // 5d18d6: jne 0x5d1a47
        pc = 0x5d18dc; continue;
      case 0x5d18dc:
        R.eax = (R.m.u32(((R.esi + 0x29) | 0) >>> 0)) | 0; // 5d18dc: mov eax, dword ptr [esi + 0x29]
        R.ecx = (R.m.u32(((R.esi + 0x25) | 0) >>> 0)) | 0; // 5d18df: mov ecx, dword ptr [esi + 0x25]
        R.push((R.eax >>> 0)); // 5d18e2: push eax
        R.push((R.ecx >>> 0)); // 5d18e3: push ecx
        R.ecx = (0xae2c90) | 0; // 5d18e4: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 5d18e9: call 0x54cdb0
        R.ecx = (((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d18ee: movsx ecx, byte ptr [ebp + 0x59]
        R.ecx = (R.add((R.ecx >>> 0), 0x19, 32)) | 0; // 5d18f2: add ecx, 0x19
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 5d18f5: lea edx, [ecx + ecx*4]
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 5d18f8: shl edx, 1
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5d18fa: cmp eax, edx
        if (R.cL) { pc = 0x5d238e; continue; } // 5d18fc: jl 0x5d238e
        pc = 0x5d1902; continue;
      case 0x5d1902:
        R.sub(R.m.u8(((R.esi + 0x44) | 0) >>> 0), 0xe7, 8); // 5d1902: cmp byte ptr [esi + 0x44], 0xe7
        if (!R.cL) { pc = 0x5d238e; continue; } // 5d1906: jge 0x5d238e
        pc = 0x5d190c; continue;
      case 0x5d190c:
        R.eax = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 5d190c: mov eax, dword ptr [0xae2c94]
        R.ecx = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 5d1911: mov ecx, dword ptr [0xae2c90]
        R.push((R.eax >>> 0)); // 5d1917: push eax
        R.push((R.ecx >>> 0)); // 5d1918: push ecx
        R.ecx = (((R.esi + 0x2d) | 0)) | 0; // 5d1919: lea ecx, [esi + 0x2d]
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 5d191c: call 0x54cdb0
        R.sub((R.eax >>> 0), 0x235, 32); // 5d1921: cmp eax, 0x235
        if (!R.cL) { pc = 0x5d238e; continue; } // 5d1926: jge 0x5d238e
        pc = 0x5d192c; continue;
      case 0x5d192c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x57) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d192c: mov cl, byte ptr [ebp + 0x57]
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 5d192f: cmp cl, 0xa
        if (R.cLE) { pc = 0x5d238e; continue; } // 5d1932: jle 0x5d238e
        pc = 0x5d1938; continue;
      case 0x5d1938:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d1938: mov al, byte ptr [ebp + 0x59]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 5d193b: cmp al, 0xa
        if (!R.cL) { pc = 0x5d238e; continue; } // 5d193d: jge 0x5d238e
        pc = 0x5d1943; continue;
      case 0x5d1943:
        R.sub(R.m.u8(((R.esi + 0x3d) | 0) >>> 0), 0x4b, 8); // 5d1943: cmp byte ptr [esi + 0x3d], 0x4b
        if (R.cLE) { pc = 0x5d238e; continue; } // 5d1947: jle 0x5d238e
        pc = 0x5d194d; continue;
      case 0x5d194d:
        R.edx = ((R.edx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5d194d: movsx dx, al
        R.eax = ((R.eax & 0xffff0000) | (((((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5d1951: movsx ax, cl
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 5d1955: shl edx, 1
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5d1957: sub eax, edx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 5d1959: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 5d195c: lea edx, [eax + ecx*8]
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.ebp + 0x5a) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5d195f: movsx ax, byte ptr [ebp + 0x5a]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 5d1964: lea eax, [eax + eax*4]
        R.ecx = (((R.edx + R.eax * 2) | 0)) | 0; // 5d1967: lea ecx, [edx + eax*2]
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5d196a: mov edx, dword ptr [esp + 0x40]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.add(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.edx + 0xd) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 5d196e: add cx, word ptr [edx + 0xd]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1964, 16); // 5d1972: cmp cx, 0x1964
        if (R.cLE) { pc = 0x5d238e; continue; } // 5d1977: jle 0x5d238e
        pc = 0x5d197d; continue;
      case 0x5d197d:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5d197d: mov eax, dword ptr [esi + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5d1980: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d1986: add edx, eax
        R.push(0x0); // 5d1988: push 0
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5d198a: lea ecx, [eax + eax*8]
        R.push(0x0); // 5d198d: push 0
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5d198f: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d1992: add ecx, eax
        R.push(0x1); // 5d1994: push 1
        R.push(0x0); // 5d1996: push 0
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 5d1998: lea eax, [edx + ecx*4]
        R.push((R.eax >>> 0)); // 5d199b: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 5d199c: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5d19a1: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d19a4: test eax, eax
        if (!R.zf) { pc = 0x5d19e4; continue; } // 5d19a6: jne 0x5d19e4
        pc = 0x5d19a8; continue;
      case 0x5d19a8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d19a8: mov al, byte ptr [ebx + 0x24]
        R.eax = ((R.eax & 0xffffff00) | (((R.shr(((R.eax >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 5d19ab: shr al, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 5d19ad: and al, 0xf
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5d19af: cmp al, 1
        if (R.zf) { pc = 0x5d19ff; continue; } // 5d19b1: je 0x5d19ff
        pc = 0x5d19b3; continue;
      case 0x5d19b3:
        if (R.cBE) { pc = 0x5d238e; continue; } // 5d19b3: jbe 0x5d238e
        pc = 0x5d19b9; continue;
      case 0x5d19b9:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 5d19b9: cmp al, 3
        if (!R.cBE) { pc = 0x5d238e; continue; } // 5d19bb: ja 0x5d238e
        pc = 0x5d19c1; continue;
      case 0x5d19c1:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5d19c1: mov ecx, dword ptr [0xae1050]
        R.push(0x0); // 5d19c7: push 0
        R.push(0x3ff00000); // 5d19c9: push 0x3ff00000
        R.push(0x0); // 5d19ce: push 0
        R.push(0xffffffff); // 5d19d0: push -1
        R.push(0x0); // 5d19d2: push 0
        R.push(0x0); // 5d19d4: push 0
        R.push((R.ebp >>> 0)); // 5d19d6: push ebp
        R.call(0x4cda70, { n: 7, thisEcx: true, calleeClean: true }); // 5d19d7: call 0x4cda70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d19dc: test eax, eax
        if (!R.zf) { pc = 0x5d238e; continue; } // 5d19de: jne 0x5d238e
        pc = 0x5d19e4; continue;
      case 0x5d19e4:
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 5d19e4: mov eax, dword ptr [esi + 0x45]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d19e7: test eax, eax
        if (!R.zf) { pc = 0x5d1bc1; continue; } // 5d19e9: jne 0x5d1bc1
        pc = 0x5d19ef; continue;
      case 0x5d19ef:
        R.push(0x0); // 5d19ef: push 0
        R.push(0x2); // 5d19f1: push 2
        R.ecx = ((R.esi >>> 0)) | 0; // 5d19f3: mov ecx, esi
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 5d19f5: call 0x867700
        pc = 0x5d2392; continue; // 5d19fa: jmp 0x5d2392
      case 0x5d19ff:
        R.ecx = (R.m.u32(((R.ebx + 0xf) | 0) >>> 0)) | 0; // 5d19ff: mov ecx, dword ptr [ebx + 0xf]
        R.ebx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5d1a02: mov ebx, dword ptr [ebp]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 5d1a05: cmp ecx, ebx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5d1a07: mov ecx, dword ptr [0xae1050]
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 5d1a0d: sete dl
        R.push((R.edx >>> 0)); // 5d1a10: push edx
        R.push(0x3ff00000); // 5d1a11: push 0x3ff00000
        R.push(0x0); // 5d1a16: push 0
        R.push(0xffffffff); // 5d1a18: push -1
        R.push(0x0); // 5d1a1a: push 0
        R.push(0x0); // 5d1a1c: push 0
        R.push((R.ebp >>> 0)); // 5d1a1e: push ebp
        R.call(0x4cda70, { n: 7, thisEcx: true, calleeClean: true }); // 5d1a1f: call 0x4cda70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d1a24: test eax, eax
        if (!R.zf) { pc = 0x5d238e; continue; } // 5d1a26: jne 0x5d238e
        pc = 0x5d1a2c; continue;
      case 0x5d1a2c:
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 5d1a2c: mov eax, dword ptr [esi + 0x45]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d1a2f: test eax, eax
        if (!R.zf) { pc = 0x5d1bc1; continue; } // 5d1a31: jne 0x5d1bc1
        pc = 0x5d1a37; continue;
      case 0x5d1a37:
        R.push(0x0); // 5d1a37: push 0
        R.push(0x2); // 5d1a39: push 2
        R.ecx = ((R.esi >>> 0)) | 0; // 5d1a3b: mov ecx, esi
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 5d1a3d: call 0x867700
        pc = 0x5d2392; continue; // 5d1a42: jmp 0x5d2392
      case 0x5d1a47:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5d1a47: mov eax, dword ptr [ebp]
        R.edx = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 5d1a4a: mov edx, dword ptr [0xae2c90]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d1a50: add edx, eax
        R.logic(((R.edx >>> 0) & 0xff) & 0x7, 8); // 5d1a52: test dl, 7
        if (!R.zf) { pc = 0x5d2392; continue; } // 5d1a55: jne 0x5d2392
        pc = 0x5d1a5b; continue;
      case 0x5d1a5b:
        R.sub((R.ecx >>> 0), 0x2, 32); // 5d1a5b: cmp ecx, 2
        if (!R.zf) { pc = 0x5d2392; continue; } // 5d1a5e: jne 0x5d2392
        pc = 0x5d1a64; continue;
      case 0x5d1a64:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5d1a64: mov ecx, dword ptr [esi + 4]
        R.push((R.ecx >>> 0)); // 5d1a67: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5d1a68: mov ecx, dword ptr [0xae1050]
        R.push((R.eax >>> 0)); // 5d1a6e: push eax
        R.call(0x4cc9e0, { n: 2, thisEcx: true, calleeClean: true }); // 5d1a6f: call 0x4cc9e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d1a74: test eax, eax
        if (!R.zf) { pc = 0x5d2392; continue; } // 5d1a76: jne 0x5d2392
        pc = 0x5d1a7c; continue;
      case 0x5d1a7c:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5d1a7c: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 5d1a82: push esi
        R.call(0x4d9f80, { n: 1, thisEcx: false, calleeClean: true }); // 5d1a83: call 0x4d9f80
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5d1a88: mov edx, dword ptr [esp + 0x40]
        R.sub(R.m.u16(((R.edx + 0xb) | 0) >>> 0), 0x1482, 16); // 5d1a8c: cmp word ptr [edx + 0xb], 0x1482
        if (R.cLE) { pc = 0x5d2392; continue; } // 5d1a92: jle 0x5d2392
        pc = 0x5d1a98; continue;
      case 0x5d1a98:
        R.sub(R.m.u8(((R.ebp + 0x57) | 0) >>> 0), 0x5, 8); // 5d1a98: cmp byte ptr [ebp + 0x57], 5
        if (R.cLE) { pc = 0x5d2392; continue; } // 5d1a9c: jle 0x5d2392
        pc = 0x5d1aa2; continue;
      case 0x5d1aa2:
        R.sub(R.m.u8(((R.ebp + 0x5d) | 0) >>> 0), 0xa, 8); // 5d1aa2: cmp byte ptr [ebp + 0x5d], 0xa
        if (!R.cL) { pc = 0x5d2392; continue; } // 5d1aa6: jge 0x5d2392
        pc = 0x5d1aac; continue;
      case 0x5d1aac:
        R.sub(R.m.u8(((R.ebp + 0x5c) | 0) >>> 0), 0xf, 8); // 5d1aac: cmp byte ptr [ebp + 0x5c], 0xf
        if (!R.cL) { pc = 0x5d2392; continue; } // 5d1ab0: jge 0x5d2392
        pc = 0x5d1ab6; continue;
      case 0x5d1ab6:
        R.sub(R.m.u8(((R.ebp + 0x5b) | 0) >>> 0), 0xa, 8); // 5d1ab6: cmp byte ptr [ebp + 0x5b], 0xa
        if (!R.cL) { pc = 0x5d2392; continue; } // 5d1aba: jge 0x5d2392
        pc = 0x5d1ac0; continue;
      case 0x5d1ac0:
        R.push(0xe); // 5d1ac0: push 0xe
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d1ac2: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d1ac7: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d1aca: test eax, eax
        if (!R.zf) { pc = 0x5d2392; continue; } // 5d1acc: jne 0x5d2392
        pc = 0x5d1ad2; continue;
      case 0x5d1ad2:
        R.push(0xa); // 5d1ad2: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d1ad4: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d1ad9: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d1adc: test eax, eax
        R.push(0x1); // 5d1ade: push 1
        if (R.zf) { pc = 0x5d1af7; continue; } // 5d1ae0: je 0x5d1af7
        pc = 0x5d1ae2; continue;
      case 0x5d1ae2:
        R.eax = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 5d1ae2: mov eax, dword ptr [edi + 0xcf]
        R.push((R.eax >>> 0)); // 5d1ae8: push eax
        R.push((R.ebp >>> 0)); // 5d1ae9: push ebp
        R.call(0x547af0, { n: 3, thisEcx: false, calleeClean: false }); // 5d1aea: call 0x547af0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5d1aef: add esp, 0xc
        pc = 0x5d2392; continue; // 5d1af2: jmp 0x5d2392
      case 0x5d1af7:
        R.push((R.edi >>> 0)); // 5d1af7: push edi
        R.push((R.ebp >>> 0)); // 5d1af8: push ebp
        R.call(0x547e70, { n: 3, thisEcx: false, calleeClean: false }); // 5d1af9: call 0x547e70
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5d1afe: add esp, 0xc
        pc = 0x5d2392; continue; // 5d1b01: jmp 0x5d2392
      case 0x5d1b06:
        R.logic(R.m.u8(((R.esi + 0x45) | 0) >>> 0) & 0x2, 8); // 5d1b06: test byte ptr [esi + 0x45], 2
        if (R.zf) { pc = 0x5d2392; continue; } // 5d1b0a: je 0x5d2392
        pc = 0x5d1b10; continue;
      case 0x5d1b10:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d1b10: mov al, byte ptr [esi + 0x44]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d1b13: movsx ecx, al
        R.ecx = (R.add((R.ecx >>> 0), 0xa, 32)) | 0; // 5d1b16: add ecx, 0xa
        R.sub((R.ecx >>> 0), 0x64, 32); // 5d1b19: cmp ecx, 0x64
        if (R.cLE) { pc = 0x5d1b30; continue; } // 5d1b1c: jle 0x5d1b30
        pc = 0x5d1b1e; continue;
      case 0x5d1b1e:
        R.push(0x2); // 5d1b1e: push 2
        R.ecx = ((R.esi >>> 0)) | 0; // 5d1b20: mov ecx, esi
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x64); // 5d1b22: mov byte ptr [esi + 0x44], 0x64
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5d1b26: call 0x8674e0
        pc = 0x5d2392; continue; // 5d1b2b: jmp 0x5d2392
      case 0x5d1b30:
        R.sub((R.ecx >>> 0), 0xffffff9c, 32); // 5d1b30: cmp ecx, -0x64
        if (!R.cL) { pc = 0x5d1b47; continue; } // 5d1b33: jge 0x5d1b47
        pc = 0x5d1b35; continue;
      case 0x5d1b35:
        R.push(0x2); // 5d1b35: push 2
        R.ecx = ((R.esi >>> 0)) | 0; // 5d1b37: mov ecx, esi
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x9c); // 5d1b39: mov byte ptr [esi + 0x44], 0x9c
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5d1b3d: call 0x8674e0
        pc = 0x5d2392; continue; // 5d1b42: jmp 0x5d2392
      case 0x5d1b47:
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xa, 8)) & 0xff) << 0)) | 0; // 5d1b47: add al, 0xa
        R.push(0x2); // 5d1b49: push 2
        R.ecx = ((R.esi >>> 0)) | 0; // 5d1b4b: mov ecx, esi
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d1b4d: mov byte ptr [esi + 0x44], al
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5d1b50: call 0x8674e0
        pc = 0x5d2392; continue; // 5d1b55: jmp 0x5d2392
      case 0x5d1b5a:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 5d1b5a: test ebx, ebx
        if (R.zf) { pc = 0x5d238e; continue; } // 5d1b5c: je 0x5d238e
        pc = 0x5d1b62; continue;
      case 0x5d1b62:
        R.logic(R.m.u8(((R.esi + 0x45) | 0) >>> 0) & 0x2, 8); // 5d1b62: test byte ptr [esi + 0x45], 2
        if (!R.zf) { pc = 0x5d1d46; continue; } // 5d1b66: jne 0x5d1d46
        pc = 0x5d1b6c; continue;
      case 0x5d1b6c:
        R.ecx = (R.m.u32(((R.esi + 0x29) | 0) >>> 0)) | 0; // 5d1b6c: mov ecx, dword ptr [esi + 0x29]
        R.edx = (R.m.u32(((R.esi + 0x25) | 0) >>> 0)) | 0; // 5d1b6f: mov edx, dword ptr [esi + 0x25]
        R.push((R.ecx >>> 0)); // 5d1b72: push ecx
        R.push((R.edx >>> 0)); // 5d1b73: push edx
        R.ecx = (0xae2c90) | 0; // 5d1b74: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 5d1b79: call 0x54cdb0
        R.ecx = (((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d1b7e: movsx ecx, byte ptr [ebp + 0x59]
        R.ecx = (R.add((R.ecx >>> 0), 0x19, 32)) | 0; // 5d1b82: add ecx, 0x19
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 5d1b85: lea ecx, [ecx + ecx*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 5d1b88: shl ecx, 1
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5d1b8a: cmp eax, ecx
        if (R.cL) { pc = 0x5d2392; continue; } // 5d1b8c: jl 0x5d2392
        pc = 0x5d1b92; continue;
      case 0x5d1b92:
        R.edx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 5d1b92: mov edx, dword ptr [0xae2c94]
        R.eax = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 5d1b98: mov eax, dword ptr [0xae2c90]
        R.edi = (((R.esi + 0x2d) | 0)) | 0; // 5d1b9d: lea edi, [esi + 0x2d]
        R.push((R.edx >>> 0)); // 5d1ba0: push edx
        R.push((R.eax >>> 0)); // 5d1ba1: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 5d1ba2: mov ecx, edi
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 5d1ba4: call 0x54cdb0
        R.sub((R.eax >>> 0), 0xb4, 32); // 5d1ba9: cmp eax, 0xb4
        if (R.cLE) { pc = 0x5d1bdc; continue; } // 5d1bae: jle 0x5d1bdc
        pc = 0x5d1bb0; continue;
      case 0x5d1bb0:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5d1bb0: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 5d1bb6: push esi
        R.push((R.ebp >>> 0)); // 5d1bb7: push ebp
        R.call(0x4ca470, { n: 2, thisEcx: false, calleeClean: true }); // 5d1bb8: call 0x4ca470
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 5d1bbd: cmp al, 7
        if (!R.zf) { pc = 0x5d1bdc; continue; } // 5d1bbf: jne 0x5d1bdc
        pc = 0x5d1bc1; continue;
      case 0x5d1bc1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d1bc1: mov al, byte ptr [esi + 0x44]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d1bc4: movsx ecx, al
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffffb, 32)) | 0; // 5d1bc7: add ecx, -5
        R.sub((R.ecx >>> 0), 0x64, 32); // 5d1bca: cmp ecx, 0x64
        if (R.cLE) { pc = 0x5d1d2e; continue; } // 5d1bcd: jle 0x5d1d2e
        pc = 0x5d1bd3; continue;
      case 0x5d1bd3:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x64); // 5d1bd3: mov byte ptr [esi + 0x44], 0x64
        pc = 0x5d2392; continue; // 5d1bd7: jmp 0x5d2392
      case 0x5d1bdc:
        R.ecx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5d1bdc: mov ecx, dword ptr [ebp + 0x61]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d1bdf: mov al, byte ptr [ecx + 0xf]
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 5d1be2: cmp al, 0x14
        if (!R.zf) { pc = 0x5d1bf0; continue; } // 5d1be4: jne 0x5d1bf0
        pc = 0x5d1be6; continue;
      case 0x5d1be6:
        R.sub(R.m.u8(((R.ebp + 0x18) | 0) >>> 0), 0x22, 8); // 5d1be6: cmp byte ptr [ebp + 0x18], 0x22
        if (!R.cLE) { pc = 0x5d1bf6; continue; } // 5d1bea: jg 0x5d1bf6
        pc = 0x5d1bec; continue;
      case 0x5d1bec:
        R.sub(((R.eax >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 5d1bec: cmp al, al
        if (R.zf) { pc = 0x5d1c2d; continue; } // 5d1bee: je 0x5d1c2d
        pc = 0x5d1bf0; continue;
      case 0x5d1bf0:
        R.sub(R.m.u8(((R.ebp + 0x18) | 0) >>> 0), 0x1f, 8); // 5d1bf0: cmp byte ptr [ebp + 0x18], 0x1f
        if (R.cLE) { pc = 0x5d1c2d; continue; } // 5d1bf4: jle 0x5d1c2d
        pc = 0x5d1bf6; continue;
      case 0x5d1bf6:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d1bf6: mov dl, byte ptr [ebp + 0x5b]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d1bf9: mov cl, byte ptr [ebp + 0x59]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d1bfc: mov al, byte ptr [esi + 0x44]
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d1bff: add dl, cl
        R.edx = ((R.edx & 0xffffff00) | (((R.neg(((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d1c01: neg dl
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 5d1c03: cmp al, dl
        if (R.cLE) { pc = 0x5d1c2d; continue; } // 5d1c05: jle 0x5d1c2d
        pc = 0x5d1c07; continue;
      case 0x5d1c07:
        R.eax = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 5d1c07: mov eax, dword ptr [0xae2c94]
        R.ecx = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 5d1c0c: mov ecx, dword ptr [0xae2c90]
        R.push((R.eax >>> 0)); // 5d1c12: push eax
        R.push((R.ecx >>> 0)); // 5d1c13: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 5d1c14: mov ecx, edi
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 5d1c16: call 0x54cdb0
        R.ecx = (((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d1c1b: movsx ecx, byte ptr [ebp + 0x59]
        R.ecx = (R.add((R.ecx >>> 0), 0x1e, 32)) | 0; // 5d1c1f: add ecx, 0x1e
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 5d1c22: lea edx, [ecx + ecx*4]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5d1c25: cmp eax, edx
        if (!R.cLE) { pc = 0x5d2392; continue; } // 5d1c27: jg 0x5d2392
        pc = 0x5d1c2d; continue;
      case 0x5d1c2d:
        R.sub(R.m.u8(((R.ebp + 0x18) | 0) >>> 0), 0x15, 8); // 5d1c2d: cmp byte ptr [ebp + 0x18], 0x15
        if (!R.cL) { pc = 0x5d1c6e; continue; } // 5d1c31: jge 0x5d1c6e
        pc = 0x5d1c33; continue;
      case 0x5d1c33:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d1c33: mov cl, byte ptr [ebp + 0x59]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d1c36: mov al, byte ptr [esi + 0x3d]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shl(((R.ecx >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 5d1c39: shl cl, 1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), 0xf, 8)) & 0xff) << 0)) | 0; // 5d1c3b: add cl, 0xf
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 5d1c3e: cmp al, cl
        if (!R.cL) { pc = 0x5d1c6e; continue; } // 5d1c40: jge 0x5d1c6e
        pc = 0x5d1c42; continue;
      case 0x5d1c42:
        R.edx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 5d1c42: mov edx, dword ptr [0xae2c94]
        R.eax = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 5d1c48: mov eax, dword ptr [0xae2c90]
        R.push((R.edx >>> 0)); // 5d1c4d: push edx
        R.push((R.eax >>> 0)); // 5d1c4e: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 5d1c4f: mov ecx, edi
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 5d1c51: call 0x54cdb0
        R.edx = (((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d1c56: movsx edx, byte ptr [ebp + 0x59]
        R.ecx = (0x19) | 0; // 5d1c5a: mov ecx, 0x19
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5d1c5f: sub ecx, edx
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 5d1c61: lea ecx, [ecx + ecx*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 5d1c64: shl ecx, 1
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5d1c66: cmp eax, ecx
        if (!R.cLE) { pc = 0x5d2392; continue; } // 5d1c68: jg 0x5d2392
        pc = 0x5d1c6e; continue;
      case 0x5d1c6e:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5d1c6e: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5d1c71: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d1c77: add ecx, eax
        R.push(0x0); // 5d1c79: push 0
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 5d1c7b: lea edx, [eax + eax*8]
        R.push(0x0); // 5d1c7e: push 0
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 5d1c80: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d1c83: add edx, eax
        R.push(0x1); // 5d1c85: push 1
        R.push(0x0); // 5d1c87: push 0
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 5d1c89: lea edx, [ecx + edx*4]
        R.push((R.edx >>> 0)); // 5d1c8c: push edx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 5d1c8d: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5d1c92: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d1c95: test eax, eax
        if (!R.zf) { pc = 0x5d1d0c; continue; } // 5d1c97: jne 0x5d1d0c
        pc = 0x5d1c99; continue;
      case 0x5d1c99:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d1c99: mov al, byte ptr [ebx + 0x24]
        R.eax = ((R.eax & 0xffffff00) | (((R.shr(((R.eax >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 5d1c9c: shr al, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 5d1c9e: and al, 0xf
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5d1ca0: cmp al, 1
        if (R.zf) { pc = 0x5d1cda; continue; } // 5d1ca2: je 0x5d1cda
        pc = 0x5d1ca4; continue;
      case 0x5d1ca4:
        if (R.cBE) { pc = 0x5d2392; continue; } // 5d1ca4: jbe 0x5d2392
        pc = 0x5d1caa; continue;
      case 0x5d1caa:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 5d1caa: cmp al, 6
        if (!R.cBE) { pc = 0x5d2392; continue; } // 5d1cac: ja 0x5d2392
        pc = 0x5d1cb2; continue;
      case 0x5d1cb2:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5d1cb2: mov ecx, dword ptr [0xae1050]
        R.push(0x0); // 5d1cb8: push 0
        R.push(0x3ff00000); // 5d1cba: push 0x3ff00000
        R.push(0x0); // 5d1cbf: push 0
        R.push(0xffffffff); // 5d1cc1: push -1
        R.push(0x0); // 5d1cc3: push 0
        R.push(0x0); // 5d1cc5: push 0
        R.push((R.ebp >>> 0)); // 5d1cc7: push ebp
        R.call(0x4cda70, { n: 7, thisEcx: true, calleeClean: true }); // 5d1cc8: call 0x4cda70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d1ccd: test eax, eax
        if (!R.zf) { pc = 0x5d2392; continue; } // 5d1ccf: jne 0x5d2392
        pc = 0x5d1cd5; continue;
      case 0x5d1cd5:
        pc = 0x5d19e4; continue; // 5d1cd5: jmp 0x5d19e4
      case 0x5d1cda:
        R.eax = (R.m.u32(((R.ebx + 0xf) | 0) >>> 0)) | 0; // 5d1cda: mov eax, dword ptr [ebx + 0xf]
        R.ebx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5d1cdd: mov ebx, dword ptr [ebp]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5d1ce0: cmp eax, ebx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 5d1ce2: sete cl
        R.push((R.ecx >>> 0)); // 5d1ce5: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5d1ce6: mov ecx, dword ptr [0xae1050]
        R.push(0x3ff00000); // 5d1cec: push 0x3ff00000
        R.push(0x0); // 5d1cf1: push 0
        R.push(0xffffffff); // 5d1cf3: push -1
        R.push(0x0); // 5d1cf5: push 0
        R.push(0x0); // 5d1cf7: push 0
        R.push((R.ebp >>> 0)); // 5d1cf9: push ebp
        R.call(0x4cda70, { n: 7, thisEcx: true, calleeClean: true }); // 5d1cfa: call 0x4cda70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d1cff: test eax, eax
        if (!R.zf) { pc = 0x5d2392; continue; } // 5d1d01: jne 0x5d2392
        pc = 0x5d1d07; continue;
      case 0x5d1d07:
        pc = 0x5d19e4; continue; // 5d1d07: jmp 0x5d19e4
      case 0x5d1d0c:
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 5d1d0c: mov eax, dword ptr [esi + 0x45]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d1d0f: test eax, eax
        if (R.zf) { pc = 0x5d19ef; continue; } // 5d1d11: je 0x5d19ef
        pc = 0x5d1d17; continue;
      case 0x5d1d17:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d1d17: mov al, byte ptr [esi + 0x44]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d1d1a: movsx ecx, al
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffffb, 32)) | 0; // 5d1d1d: add ecx, -5
        R.sub((R.ecx >>> 0), 0x64, 32); // 5d1d20: cmp ecx, 0x64
        if (R.cLE) { pc = 0x5d1d2e; continue; } // 5d1d23: jle 0x5d1d2e
        pc = 0x5d1d25; continue;
      case 0x5d1d25:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x64); // 5d1d25: mov byte ptr [esi + 0x44], 0x64
        pc = 0x5d2392; continue; // 5d1d29: jmp 0x5d2392
      case 0x5d1d2e:
        R.sub((R.ecx >>> 0), 0xffffff9c, 32); // 5d1d2e: cmp ecx, -0x64
        if (!R.cL) { pc = 0x5d1d3c; continue; } // 5d1d31: jge 0x5d1d3c
        pc = 0x5d1d33; continue;
      case 0x5d1d33:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x9c); // 5d1d33: mov byte ptr [esi + 0x44], 0x9c
        pc = 0x5d2392; continue; // 5d1d37: jmp 0x5d2392
      case 0x5d1d3c:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 5d1d3c: sub al, 5
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d1d3e: mov byte ptr [esi + 0x44], al
        pc = 0x5d2392; continue; // 5d1d41: jmp 0x5d2392
      case 0x5d1d46:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5d1d46: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5d1d49: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d1d4f: add ecx, eax
        R.push(0x0); // 5d1d51: push 0
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 5d1d53: lea edx, [eax + eax*8]
        R.push(0x0); // 5d1d56: push 0
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 5d1d58: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d1d5b: add edx, eax
        R.push(0x1); // 5d1d5d: push 1
        R.push(0x0); // 5d1d5f: push 0
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 5d1d61: lea edx, [ecx + edx*4]
        R.push((R.edx >>> 0)); // 5d1d64: push edx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 5d1d65: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5d1d6a: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d1d6d: test eax, eax
        if (!R.zf) { pc = 0x5d1e34; continue; } // 5d1d6f: jne 0x5d1e34
        pc = 0x5d1d75; continue;
      case 0x5d1d75:
        R.eax = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d1d75: movsx eax, word ptr [0xae2c90]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5d1d7c: mov ecx, dword ptr [ebp]
        R.edi = (0x2d) | 0; // 5d1d7f: mov edi, 0x2d
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5d1d84: add eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 5d1d86: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.edi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5d1d87: idiv edi
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5d1d89: test edx, edx
        if (!R.zf) { pc = 0x5d1e30; continue; } // 5d1d8b: jne 0x5d1e30
        pc = 0x5d1d91; continue;
      case 0x5d1d91:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d1d91: mov al, byte ptr [ebx + 0x24]
        R.eax = (R.shr((R.eax >>> 0), 0x1, 32)) | 0; // 5d1d94: shr eax, 1
        R.eax = (R.logic((R.eax >>> 0) & 0xf, 32)) | 0; // 5d1d96: and eax, 0xf
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5d1d99: dec eax
        R.sub((R.eax >>> 0), 0x5, 32); // 5d1d9a: cmp eax, 5
        if (!R.cBE) { pc = 0x5d1e30; continue; } // 5d1d9d: ja 0x5d1e30
        pc = 0x5d1da3; continue;
      case 0x5d1da3:
        pc = [0x5d1daa, 0x5d1daa, 0x5d1daa, 0x5d1ded, 0x5d1ded, 0x5d1ded][R.eax >>> 0]; continue; // 5d1da3: jmp dword ptr [eax*4 + 0x5d5a04]
      case 0x5d1daa:
        R.sub(R.m.u32(((R.ebx + 0xf) | 0) >>> 0), (R.ecx >>> 0), 32); // 5d1daa: cmp dword ptr [ebx + 0xf], ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 5d1dad: sete cl
        R.push((R.ecx >>> 0)); // 5d1db0: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5d1db1: mov ecx, dword ptr [0xae1050]
        R.push(0x3ff00000); // 5d1db7: push 0x3ff00000
        R.push(0x0); // 5d1dbc: push 0
        R.push(0xffffffff); // 5d1dbe: push -1
        R.push(0x0); // 5d1dc0: push 0
        R.push(0x0); // 5d1dc2: push 0
        R.push((R.ebp >>> 0)); // 5d1dc4: push ebp
        R.call(0x4cda70, { n: 7, thisEcx: true, calleeClean: true }); // 5d1dc5: call 0x4cda70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d1dca: test eax, eax
        if (R.zf) { pc = 0x5d1e30; continue; } // 5d1dcc: je 0x5d1e30
        pc = 0x5d1dce; continue;
      case 0x5d1dce:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d1dce: mov al, byte ptr [esi + 0x44]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d1dd1: movsx ecx, al
        R.ecx = (R.add((R.ecx >>> 0), 0xf, 32)) | 0; // 5d1dd4: add ecx, 0xf
        R.sub((R.ecx >>> 0), 0x64, 32); // 5d1dd7: cmp ecx, 0x64
        if (R.cLE) { pc = 0x5d1de2; continue; } // 5d1dda: jle 0x5d1de2
        pc = 0x5d1ddc; continue;
      case 0x5d1ddc:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x64); // 5d1ddc: mov byte ptr [esi + 0x44], 0x64
        pc = 0x5d1e30; continue; // 5d1de0: jmp 0x5d1e30
      case 0x5d1de2:
        R.sub((R.ecx >>> 0), 0xffffff9c, 32); // 5d1de2: cmp ecx, -0x64
        if (!R.cL) { pc = 0x5d1e2b; continue; } // 5d1de5: jge 0x5d1e2b
        pc = 0x5d1de7; continue;
      case 0x5d1de7:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x9c); // 5d1de7: mov byte ptr [esi + 0x44], 0x9c
        pc = 0x5d1e30; continue; // 5d1deb: jmp 0x5d1e30
      case 0x5d1ded:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5d1ded: mov ecx, dword ptr [0xae1050]
        R.push(0x0); // 5d1df3: push 0
        R.push(0x3ff00000); // 5d1df5: push 0x3ff00000
        R.push(0x0); // 5d1dfa: push 0
        R.push(0xffffffff); // 5d1dfc: push -1
        R.push(0x0); // 5d1dfe: push 0
        R.push(0x0); // 5d1e00: push 0
        R.push((R.ebp >>> 0)); // 5d1e02: push ebp
        R.call(0x4cda70, { n: 7, thisEcx: true, calleeClean: true }); // 5d1e03: call 0x4cda70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d1e08: test eax, eax
        if (R.zf) { pc = 0x5d1e30; continue; } // 5d1e0a: je 0x5d1e30
        pc = 0x5d1e0c; continue;
      case 0x5d1e0c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d1e0c: mov al, byte ptr [esi + 0x44]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d1e0f: movsx ecx, al
        R.ecx = (R.add((R.ecx >>> 0), 0xf, 32)) | 0; // 5d1e12: add ecx, 0xf
        R.sub((R.ecx >>> 0), 0x64, 32); // 5d1e15: cmp ecx, 0x64
        if (R.cLE) { pc = 0x5d1e20; continue; } // 5d1e18: jle 0x5d1e20
        pc = 0x5d1e1a; continue;
      case 0x5d1e1a:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x64); // 5d1e1a: mov byte ptr [esi + 0x44], 0x64
        pc = 0x5d1e30; continue; // 5d1e1e: jmp 0x5d1e30
      case 0x5d1e20:
        R.sub((R.ecx >>> 0), 0xffffff9c, 32); // 5d1e20: cmp ecx, -0x64
        if (!R.cL) { pc = 0x5d1e2b; continue; } // 5d1e23: jge 0x5d1e2b
        pc = 0x5d1e25; continue;
      case 0x5d1e25:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x9c); // 5d1e25: mov byte ptr [esi + 0x44], 0x9c
        pc = 0x5d1e30; continue; // 5d1e29: jmp 0x5d1e30
      case 0x5d1e2b:
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xf, 8)) & 0xff) << 0)) | 0; // 5d1e2b: add al, 0xf
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d1e2d: mov byte ptr [esi + 0x44], al
        pc = 0x5d1e30; continue;
      case 0x5d1e30:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5d1e30: mov edi, dword ptr [esp + 0x1c]
        pc = 0x5d1e34; continue;
      case 0x5d1e34:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5d1e34: mov eax, dword ptr [ebp]
        R.logic(((R.eax >>> 0) & 0xff) & 0x7, 8); // 5d1e37: test al, 7
        if (!R.zf) { pc = 0x5d1ec0; continue; } // 5d1e39: jne 0x5d1ec0
        pc = 0x5d1e3f; continue;
      case 0x5d1e3f:
        R.sub(R.m.u32(((R.esi + 0x45) | 0) >>> 0), 0x2, 32); // 5d1e3f: cmp dword ptr [esi + 0x45], 2
        if (!R.zf) { pc = 0x5d1ec0; continue; } // 5d1e43: jne 0x5d1ec0
        pc = 0x5d1e45; continue;
      case 0x5d1e45:
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5d1e45: mov edx, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5d1e48: mov ecx, dword ptr [0xae1050]
        R.push((R.edx >>> 0)); // 5d1e4e: push edx
        R.push((R.eax >>> 0)); // 5d1e4f: push eax
        R.call(0x4cc9e0, { n: 2, thisEcx: true, calleeClean: true }); // 5d1e50: call 0x4cc9e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d1e55: test eax, eax
        if (!R.zf) { pc = 0x5d1ec0; continue; } // 5d1e57: jne 0x5d1ec0
        pc = 0x5d1e59; continue;
      case 0x5d1e59:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5d1e59: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 5d1e5f: push esi
        R.call(0x4d9f80, { n: 1, thisEcx: false, calleeClean: true }); // 5d1e60: call 0x4d9f80
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5d1e65: mov eax, dword ptr [esp + 0x40]
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), 0x1482, 16); // 5d1e69: cmp word ptr [eax + 0xb], 0x1482
        if (R.cLE) { pc = 0x5d1ec0; continue; } // 5d1e6f: jle 0x5d1ec0
        pc = 0x5d1e71; continue;
      case 0x5d1e71:
        R.sub(R.m.u8(((R.ebp + 0x57) | 0) >>> 0), 0x5, 8); // 5d1e71: cmp byte ptr [ebp + 0x57], 5
        if (R.cLE) { pc = 0x5d1ec0; continue; } // 5d1e75: jle 0x5d1ec0
        pc = 0x5d1e77; continue;
      case 0x5d1e77:
        R.sub(R.m.u8(((R.ebp + 0x5d) | 0) >>> 0), 0xf, 8); // 5d1e77: cmp byte ptr [ebp + 0x5d], 0xf
        if (!R.cL) { pc = 0x5d1ec0; continue; } // 5d1e7b: jge 0x5d1ec0
        pc = 0x5d1e7d; continue;
      case 0x5d1e7d:
        R.sub(R.m.u8(((R.ebp + 0x5c) | 0) >>> 0), 0xf, 8); // 5d1e7d: cmp byte ptr [ebp + 0x5c], 0xf
        if (!R.cL) { pc = 0x5d1ec0; continue; } // 5d1e81: jge 0x5d1ec0
        pc = 0x5d1e83; continue;
      case 0x5d1e83:
        R.sub(R.m.u8(((R.ebp + 0x5b) | 0) >>> 0), 0xa, 8); // 5d1e83: cmp byte ptr [ebp + 0x5b], 0xa
        if (!R.cL) { pc = 0x5d1ec0; continue; } // 5d1e87: jge 0x5d1ec0
        pc = 0x5d1e89; continue;
      case 0x5d1e89:
        R.push(0xe); // 5d1e89: push 0xe
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d1e8b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d1e90: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d1e93: test eax, eax
        if (!R.zf) { pc = 0x5d1ec0; continue; } // 5d1e95: jne 0x5d1ec0
        pc = 0x5d1e97; continue;
      case 0x5d1e97:
        R.push(0xa); // 5d1e97: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d1e99: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d1e9e: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d1ea1: test eax, eax
        R.push(0x1); // 5d1ea3: push 1
        if (R.zf) { pc = 0x5d1eb6; continue; } // 5d1ea5: je 0x5d1eb6
        pc = 0x5d1ea7; continue;
      case 0x5d1ea7:
        R.ecx = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 5d1ea7: mov ecx, dword ptr [edi + 0xcf]
        R.push((R.ecx >>> 0)); // 5d1ead: push ecx
        R.push((R.ebp >>> 0)); // 5d1eae: push ebp
        R.call(0x547af0, { n: 0, thisEcx: false, calleeClean: false }); // 5d1eaf: call 0x547af0
        pc = 0x5d1ebd; continue; // 5d1eb4: jmp 0x5d1ebd
      case 0x5d1eb6:
        R.push((R.edi >>> 0)); // 5d1eb6: push edi
        R.push((R.ebp >>> 0)); // 5d1eb7: push ebp
        R.call(0x547e70, { n: 3, thisEcx: false, calleeClean: false }); // 5d1eb8: call 0x547e70
        pc = 0x5d1ebd; continue;
      case 0x5d1ebd:
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5d1ebd: add esp, 0xc
        pc = 0x5d1ec0; continue;
      case 0x5d1ec0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d1ec0: mov al, byte ptr [esi + 0x44]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d1ec3: movsx ecx, al
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffff6, 32)) | 0; // 5d1ec6: add ecx, -0xa
        R.sub((R.ecx >>> 0), 0x64, 32); // 5d1ec9: cmp ecx, 0x64
        if (R.cLE) { pc = 0x5d1ed7; continue; } // 5d1ecc: jle 0x5d1ed7
        pc = 0x5d1ece; continue;
      case 0x5d1ece:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x64); // 5d1ece: mov byte ptr [esi + 0x44], 0x64
        pc = 0x5d2392; continue; // 5d1ed2: jmp 0x5d2392
      case 0x5d1ed7:
        R.sub((R.ecx >>> 0), 0xffffff9c, 32); // 5d1ed7: cmp ecx, -0x64
        if (!R.cL) { pc = 0x5d1ee5; continue; } // 5d1eda: jge 0x5d1ee5
        pc = 0x5d1edc; continue;
      case 0x5d1edc:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x9c); // 5d1edc: mov byte ptr [esi + 0x44], 0x9c
        pc = 0x5d2392; continue; // 5d1ee0: jmp 0x5d2392
      case 0x5d1ee5:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0xa, 8)) & 0xff) << 0)) | 0; // 5d1ee5: sub al, 0xa
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d1ee7: mov byte ptr [esi + 0x44], al
        pc = 0x5d2392; continue; // 5d1eea: jmp 0x5d2392
      case 0x5d1eef:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d1eef: mov dl, byte ptr [esi + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 5d1ef2: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 5d1ef5: cmp dl, 1
        if (!R.zf) { pc = 0x5d1fd4; continue; } // 5d1ef8: jne 0x5d1fd4
        pc = 0x5d1efe; continue;
      case 0x5d1efe:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5d1efe: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 5d1f04: push ebp
        R.call(0x4cf6d0, { n: 1, thisEcx: true, calleeClean: true }); // 5d1f05: call 0x4cf6d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d1f0a: test eax, eax
        if (!R.zf) { pc = 0x5d1fd4; continue; } // 5d1f0c: jne 0x5d1fd4
        pc = 0x5d1f12; continue;
      case 0x5d1f12:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 5d1f12: mov ecx, dword ptr [0xde1f54]
        R.push((R.eax >>> 0)); // 5d1f18: push eax
        R.push((R.eax >>> 0)); // 5d1f19: push eax
        R.push((R.ebp >>> 0)); // 5d1f1a: push ebp
        R.call(0x8c5cf0, { n: 3, thisEcx: true, calleeClean: true }); // 5d1f1b: call 0x8c5cf0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d1f20: test eax, eax
        if (!R.zf) { pc = 0x5d1fd4; continue; } // 5d1f22: jne 0x5d1fd4
        pc = 0x5d1f28; continue;
      case 0x5d1f28:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 5d1f28: mov ecx, dword ptr [0xde1f54]
        R.push((R.eax >>> 0)); // 5d1f2e: push eax
        R.push((R.ebp >>> 0)); // 5d1f2f: push ebp
        R.call(0x8c5e40, { n: 2, thisEcx: true, calleeClean: true }); // 5d1f30: call 0x8c5e40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d1f35: test eax, eax
        if (!R.zf) { pc = 0x5d1fd4; continue; } // 5d1f37: jne 0x5d1fd4
        pc = 0x5d1f3d; continue;
      case 0x5d1f3d:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 5d1f3d: mov ecx, dword ptr [0xde1f54]
        R.push((R.ebp >>> 0)); // 5d1f43: push ebp
        R.call(0x8c1870, { n: 1, thisEcx: true, calleeClean: true }); // 5d1f44: call 0x8c1870
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d1f49: test eax, eax
        if (!R.zf) { pc = 0x5d1fd4; continue; } // 5d1f4b: jne 0x5d1fd4
        pc = 0x5d1f51; continue;
      case 0x5d1f51:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x2f) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d1f51: mov cx, word ptr [esi + 0x2f]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d1f55: mov ax, word ptr [0xae2c92]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x2d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d1f5b: mov dx, word ptr [esi + 0x2d]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 5d1f5f: and ecx, 0xffff
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5d1f65: sub eax, ecx
        R.push(0x64); // 5d1f67: push 0x64
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d1f69: movsx edx, dx
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5d1f6c: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 5d1f6f: lea eax, [eax + ecx*8]
        R.ebx = (((R.eax + R.eax * 4) | 0)) | 0; // 5d1f72: lea ebx, [eax + eax*4]
        R.eax = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d1f75: movsx eax, word ptr [0xae2c90]
        R.ebx = (R.sub((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 5d1f7c: sub ebx, edx
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d1f7e: add ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d1f80: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d1f85: add esp, 4
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5d1f88: cmp ebx, eax
        if (R.cLE) { pc = 0x5d238e; continue; } // 5d1f8a: jle 0x5d238e
        pc = 0x5d1f90; continue;
      case 0x5d1f90:
        R.logic(R.m.u8(((R.esi + 0x45) | 0) >>> 0) & 0x2, 8); // 5d1f90: test byte ptr [esi + 0x45], 2
        if (!R.zf) { pc = 0x5d1fa1; continue; } // 5d1f94: jne 0x5d1fa1
        pc = 0x5d1f96; continue;
      case 0x5d1f96:
        R.push(0x0); // 5d1f96: push 0
        R.push(0x2); // 5d1f98: push 2
        R.ecx = ((R.esi >>> 0)) | 0; // 5d1f9a: mov ecx, esi
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 5d1f9c: call 0x867700
        pc = 0x5d1fa1; continue;
      case 0x5d1fa1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d1fa1: mov al, byte ptr [esi + 0x44]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.neg(((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d1fa4: neg bl
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d1fa6: movsx ecx, bl
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d1fa9: movsx edx, al
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5d1fac: add ecx, edx
        R.sub((R.ecx >>> 0), 0x64, 32); // 5d1fae: cmp ecx, 0x64
        if (R.cLE) { pc = 0x5d1fbc; continue; } // 5d1fb1: jle 0x5d1fbc
        pc = 0x5d1fb3; continue;
      case 0x5d1fb3:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x64); // 5d1fb3: mov byte ptr [esi + 0x44], 0x64
        pc = 0x5d2392; continue; // 5d1fb7: jmp 0x5d2392
      case 0x5d1fbc:
        R.sub((R.ecx >>> 0), 0xffffff9c, 32); // 5d1fbc: cmp ecx, -0x64
        if (!R.cL) { pc = 0x5d1fca; continue; } // 5d1fbf: jge 0x5d1fca
        pc = 0x5d1fc1; continue;
      case 0x5d1fc1:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x9c); // 5d1fc1: mov byte ptr [esi + 0x44], 0x9c
        pc = 0x5d2392; continue; // 5d1fc5: jmp 0x5d2392
      case 0x5d1fca:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d1fca: add bl, al
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5d1fcc: mov byte ptr [esi + 0x44], bl
        pc = 0x5d2392; continue; // 5d1fcf: jmp 0x5d2392
      case 0x5d1fd4:
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 5d1fd4: mov eax, dword ptr [esi + 0x45]
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d1fd7: test ah, 1
        if (!R.zf) { pc = 0x5d24e7; continue; } // 5d1fda: jne 0x5d24e7
        pc = 0x5d1fe0; continue;
      case 0x5d1fe0:
        R.sub(R.m.u8(((R.ebp + 0x59) | 0) >>> 0), 0x11, 8); // 5d1fe0: cmp byte ptr [ebp + 0x59], 0x11
        if (!R.cL) { pc = 0x5d24e7; continue; } // 5d1fe4: jge 0x5d24e7
        pc = 0x5d1fea; continue;
      case 0x5d1fea:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d1fea: mov al, byte ptr [ebp + 0x18]
        R.sub(((R.eax >>> 0) & 0xff), 0x19, 8); // 5d1fed: cmp al, 0x19
        if (R.cLE) { pc = 0x5d24e7; continue; } // 5d1fef: jle 0x5d24e7
        pc = 0x5d1ff5; continue;
      case 0x5d1ff5:
        R.sub(((R.eax >>> 0) & 0xff), 0x20, 8); // 5d1ff5: cmp al, 0x20
        if (R.cL) { pc = 0x5d2007; continue; } // 5d1ff7: jl 0x5d2007
        pc = 0x5d1ff9; continue;
      case 0x5d1ff9:
        R.eax = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 5d1ff9: mov eax, dword ptr [edi + 0x53]
        R.ecx = (R.m.u32(((R.ebp + 0x1a) | 0) >>> 0)) | 0; // 5d1ffc: mov ecx, dword ptr [ebp + 0x1a]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5d1fff: cmp eax, ecx
        if (R.zf) { pc = 0x5d24e7; continue; } // 5d2001: je 0x5d24e7
        pc = 0x5d2007; continue;
      case 0x5d2007:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 5d2007: mov ecx, dword ptr [0xde1f54]
        R.push((R.ebp >>> 0)); // 5d200d: push ebp
        R.call(0x8c1870, { n: 1, thisEcx: true, calleeClean: true }); // 5d200e: call 0x8c1870
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d2013: test eax, eax
        if (!R.zf) { pc = 0x5d24e7; continue; } // 5d2015: jne 0x5d24e7
        pc = 0x5d201b; continue;
      case 0x5d201b:
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5d201b: mov eax, dword ptr [ebp + 0x61]
        R.sub(R.m.u16(((R.eax + 0xd) | 0) >>> 0), 0x109a, 16); // 5d201e: cmp word ptr [eax + 0xd], 0x109a
        if (R.cLE) { pc = 0x5d24e7; continue; } // 5d2024: jle 0x5d24e7
        pc = 0x5d202a; continue;
      case 0x5d202a:
        R.ecx = (((R.m.u16(((R.eax + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d202a: movsx ecx, word ptr [eax + 0xb]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 5d202e: mov dword ptr [esp + 0x14], ecx
        R.push(0x7d0); // 5d2032: push 0x7d0
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 5d2037: fild dword ptr [esp + 0x18]
        R.m.wf64(((R.esp + 0x50) | 0) >>> 0, R.st[0]); R.fpop(); // 5d203b: fstp qword ptr [esp + 0x50]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d203f: call 0x90cfc0
        R.edx = (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d2044: movsx edx, word ptr [edi + 0x80]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 5d204b: mov dword ptr [esp + 0x18], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d204f: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d2052: fild dword ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 5d2056: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d205a: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.5; // 5d205e: fmul qword ptr [0x968968]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 5d2064: faddp st(1)
        R.fcom(R.st[0], R.f64(((R.esp + 0x4c) | 0))); R.fpop(); // 5d2066: fcomp qword ptr [esp + 0x4c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d206a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d206c: test ah, 1
        if (R.zf) { pc = 0x5d24e7; continue; } // 5d206f: je 0x5d24e7
        pc = 0x5d2075; continue;
      case 0x5d2075:
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5d2075: mov eax, dword ptr [ebp + 0x61]
        R.push(0x3e8); // 5d2078: push 0x3e8
        R.ecx = (((R.m.u16(((R.eax + 0xd) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d207d: movsx ecx, word ptr [eax + 0xd]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 5d2081: mov dword ptr [esp + 0x18], ecx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 5d2085: fild dword ptr [esp + 0x18]
        R.m.wf64(((R.esp + 0x50) | 0) >>> 0, R.st[0]); R.fpop(); // 5d2089: fstp qword ptr [esp + 0x50]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d208d: call 0x90cfc0
        R.edx = (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d2092: movsx edx, word ptr [edi + 0x80]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 5d2099: mov dword ptr [esp + 0x18], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d209d: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d20a0: fild dword ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 5d20a4: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d20a8: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.25; // 5d20ac: fmul qword ptr [0x9689e0]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 5d20b2: faddp st(1)
        R.fcom(R.st[0], R.f64(((R.esp + 0x4c) | 0))); R.fpop(); // 5d20b4: fcomp qword ptr [esp + 0x4c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d20b8: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d20ba: test ah, 1
        if (R.zf) { pc = 0x5d24e7; continue; } // 5d20bd: je 0x5d24e7
        pc = 0x5d20c3; continue;
      case 0x5d20c3:
        R.push(0x32); // 5d20c3: push 0x32
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d20c5: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d20ca: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d20cd: test eax, eax
        if (!R.zf) { pc = 0x5d24e7; continue; } // 5d20cf: jne 0x5d24e7
        pc = 0x5d20d5; continue;
      case 0x5d20d5:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d20d5: mov dx, word ptr [ebp + 0x40]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d20d9: mov ax, word ptr [0xae2c92]
        R.edx = (R.logic((R.edx >>> 0) & 0xffff, 32)) | 0; // 5d20df: and edx, 0xffff
        R.ecx = ((R.eax >>> 0)) | 0; // 5d20e5: mov ecx, eax
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.ebp + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d20e7: mov si, word ptr [ebp + 0x3e]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5d20eb: sub ecx, edx
        R.ebx = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d20ed: movsx ebx, word ptr [0xae2c90]
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 5d20f4: lea edx, [ecx + ecx*8]
        R.push(0x96); // 5d20f7: push 0x96
        R.ecx = (((R.ecx + R.edx * 8) | 0)) | 0; // 5d20fc: lea ecx, [ecx + edx*8]
        R.edx = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 5d20ff: mov edx, dword ptr [esp + 0x6c]
        R.edi = (((R.ecx + R.ecx * 4) | 0)) | 0; // 5d2103: lea edi, [ecx + ecx*4]
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d2106: movsx ecx, si
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 5d2109: sub edi, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edx + 0x27) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d210b: mov cx, word ptr [edx + 0x27]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx + 0x25) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d210f: mov dx, word ptr [edx + 0x25]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 5d2113: and ecx, 0xffff
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5d2119: sub eax, ecx
        R.edi = (R.add((R.edi >>> 0), (R.ebx >>> 0), 32)) | 0; // 5d211b: add edi, ebx
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d211d: movsx edx, dx
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5d2120: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 5d2123: lea eax, [eax + ecx*8]
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 5d2126: lea esi, [eax + eax*4]
        R.esi = (R.sub((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 5d2129: sub esi, edx
        R.esi = (R.add((R.esi >>> 0), (R.ebx >>> 0), 32)) | 0; // 5d212b: add esi, ebx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d212d: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0xfa, 32)) | 0; // 5d2132: add eax, 0xfa
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d2137: add esp, 4
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 5d213a: cmp esi, eax
        if (!R.cL) { pc = 0x5d2140; continue; } // 5d213c: jge 0x5d2140
        pc = 0x5d213e; continue;
      case 0x5d213e:
        R.edi = ((R.esi >>> 0)) | 0; // 5d213e: mov edi, esi
        pc = 0x5d2140; continue;
      case 0x5d2140:
        R.ecx = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 5d2140: mov ecx, dword ptr [esp + 0x68]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5d2144: xor edx, edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d2146: mov dx, word ptr [0xae2c92]
        R.push(0x1); // 5d214d: push 1
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x2f) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d214f: mov ax, word ptr [ecx + 0x2f]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x2d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d2153: mov cx, word ptr [ecx + 0x2d]
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 5d2157: and eax, 0xffff
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5d215c: sub eax, edx
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d215e: movsx ecx, cx
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 5d2161: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 5d2164: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5d2167: mov edx, dword ptr [esp + 0x20]
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 5d216b: lea esi, [eax + eax*4]
        R.eax = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d216e: movsx eax, word ptr [0xae2c90]
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 5d2175: sub esi, eax
        R.eax = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 5d2177: mov eax, dword ptr [edx + 0x53]
        R.push((R.eax >>> 0)); // 5d217a: push eax
        R.push((R.ebp >>> 0)); // 5d217b: push ebp
        R.esi = (R.add((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 5d217c: add esi, ecx
        R.call(0x53d980, { n: 3, thisEcx: false, calleeClean: false }); // 5d217e: call 0x53d980
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5d2183: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d2186: test eax, eax
        if (R.zf) { pc = 0x5d219b; continue; } // 5d2188: je 0x5d219b
        pc = 0x5d218a; continue;
      case 0x5d218a:
        R.sub((R.esi >>> 0), 0x12c, 32); // 5d218a: cmp esi, 0x12c
        if (!R.cL) { pc = 0x5d219b; continue; } // 5d2190: jge 0x5d219b
        pc = 0x5d2192; continue;
      case 0x5d2192:
        R.edi = (((R.edi + R.esi + 0x190) | 0)) | 0; // 5d2192: lea edi, [edi + esi + 0x190]
        pc = 0x5d21b0; continue; // 5d2199: jmp 0x5d21b0
      case 0x5d219b:
        R.sub((R.esi >>> 0), 0x258, 32); // 5d219b: cmp esi, 0x258
        if (R.cLE) { pc = 0x5d21b0; continue; } // 5d21a1: jle 0x5d21b0
        pc = 0x5d21a3; continue;
      case 0x5d21a3:
        R.eax = (0x258) | 0; // 5d21a3: mov eax, 0x258
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 5d21a8: sub eax, esi
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 5d21aa: lea ecx, [eax + eax*4]
        R.edi = (((R.edi + R.ecx * 2) | 0)) | 0; // 5d21ad: lea edi, [edi + ecx*2]
        pc = 0x5d21b0; continue;
      case 0x5d21b0:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5d21b0: mov edx, dword ptr [ebp]
        R.eax = (R.m.u32(((0xdd7120) | 0) >>> 0)) | 0; // 5d21b3: mov eax, dword ptr [0xdd7120]
        R.ecx = (0x1f) | 0; // 5d21b8: mov ecx, 0x1f
        R.ebx = (((R.edx + R.eax) | 0)) | 0; // 5d21bd: lea ebx, [edx + eax]
        R.eax = ((R.ebx >>> 0)) | 0; // 5d21c0: mov eax, ebx
        R.edx = R.eax < 0 ? -1 : 0; // 5d21c2: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5d21c3: idiv ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 5d21c5: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d21c9: fild dword ptr [esp + 0x14]
        R.m.wf64(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); // 5d21cd: fst qword ptr [esp + 0x4c]
        R.fpush(2.0); // 5d21d1: fld qword ptr [0x968950]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false }); // 5d21d7: call 0x945ff0
        R.eax = ((R.ebx >>> 0)) | 0; // 5d21dc: mov eax, ebx
        R.ecx = (0x1a) | 0; // 5d21de: mov ecx, 0x1a
        R.edx = R.eax < 0 ? -1 : 0; // 5d21e3: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5d21e4: idiv ecx
        R.m.wf64(((R.esp + 0x34) | 0) >>> 0, R.st[0]); R.fpop(); // 5d21e6: fstp qword ptr [esp + 0x34]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 5d21ea: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d21ee: fild dword ptr [esp + 0x14]
        R.m.wf64(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); // 5d21f2: fst qword ptr [esp + 0x4c]
        R.fpush(2.0); // 5d21f6: fld qword ptr [0x968950]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false }); // 5d21fc: call 0x945ff0
        R.eax = (((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d2201: movsx eax, byte ptr [ebp + 0x59]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 5d2205: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 5d2208: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5d220b: mov edx, dword ptr [esp + 0x40]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5d220f: lea eax, [eax + eax*2]
        R.ecx = (((R.eax + R.eax + 0x898) | 0)) | 0; // 5d2212: lea ecx, [eax + eax + 0x898]
        R.eax = (((R.m.u16(((R.edx + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d2219: movsx eax, word ptr [edx + 0xb]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 5d221d: mov dword ptr [esp + 0x14], ecx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d2221: fild dword ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5d2225: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d2229: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.13333333333333333; // 5d222d: fmul qword ptr [0x96afe0]
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 5d2233: fsubp st(1)
        R.st[0] = R.st[0] + R.f64(((R.esp + 0x34) | 0)); // 5d2235: fadd qword ptr [esp + 0x34]
        R.st[0] = R.st[0] - R.st[1]; // 5d2239: fsub st(1)
        R.ftol(); // 5d223b: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5d2240: mov ecx, dword ptr [esp + 0x1c]
        R.ebx = ((R.eax >>> 0)) | 0; // 5d2244: mov ebx, eax
        R.push((R.ecx >>> 0)); // 5d2246: push ecx
        R.push((R.ebp >>> 0)); // 5d2247: push ebp
        R.fpop(); // 5d2248: fstp st(0)
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.ebx >>> 0)); // 5d224a: mov dword ptr [esp + 0x38], ebx
        R.call(0x547d60, { n: 2, thisEcx: false, calleeClean: false }); // 5d224e: call 0x547d60
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d2253: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d2256: test eax, eax
        if (R.zf) { pc = 0x5d22be; continue; } // 5d2258: je 0x5d22be
        pc = 0x5d225a; continue;
      case 0x5d225a:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5d225a: mov eax, dword ptr [ebp]
        R.ecx = (0x6) | 0; // 5d225d: mov ecx, 6
        R.edx = R.eax < 0 ? -1 : 0; // 5d2262: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5d2263: idiv ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 5d2265: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d2269: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.5555555555555556; // 5d226d: fmul qword ptr [0x96afd8]
        R.st[0] = R.st[0] + 1.25; // 5d2273: fadd qword ptr [0x968928]
        R.st[0] = R.st[0] * R.m.s32(((R.esp + 0x30) | 0) >>> 0); // 5d2279: fimul dword ptr [esp + 0x30]
        R.ftol(); // 5d227d: call 0x945640
        R.ebx = ((R.eax >>> 0)) | 0; // 5d2282: mov ebx, eax
        R.sub((R.esi >>> 0), 0x12c, 32); // 5d2284: cmp esi, 0x12c
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ebx >>> 0)); // 5d228a: mov dword ptr [esp + 0x30], ebx
        if (R.cLE) { pc = 0x5d22be; continue; } // 5d228e: jle 0x5d22be
        pc = 0x5d2290; continue;
      case 0x5d2290:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5d2290: mov eax, dword ptr [ebp]
        R.ecx = (0x7) | 0; // 5d2293: mov ecx, 7
        R.edx = R.eax < 0 ? -1 : 0; // 5d2298: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5d2299: idiv ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 5d229b: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d229f: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.5555555555555556; // 5d22a3: fmul qword ptr [0x96afd8]
        R.st[0] = R.st[0] + 1.25; // 5d22a9: fadd qword ptr [0x968928]
        R.st[0] = R.st[0] * R.m.s32(((R.esp + 0x30) | 0) >>> 0); // 5d22af: fimul dword ptr [esp + 0x30]
        R.ftol(); // 5d22b3: call 0x945640
        R.ebx = ((R.eax >>> 0)) | 0; // 5d22b8: mov ebx, eax
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ebx >>> 0)); // 5d22ba: mov dword ptr [esp + 0x30], ebx
        pc = 0x5d22be; continue;
      case 0x5d22be:
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5d22be: mov esi, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5d22c2: mov eax, dword ptr [esi]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 5d22c4: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((0xae2d14) | 0) >>> 0)) | 0; // 5d22c7: mov eax, dword ptr [0xae2d14]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 5d22cc: lea ecx, [eax + edx*2]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d22cf: mov al, byte ptr [eax + edx*2 + 4]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d22d3: test al, al
        if (R.cL) { pc = 0x5d22eb; continue; } // 5d22d5: jl 0x5d22eb
        pc = 0x5d22d7; continue;
      case 0x5d22d7:
        R.edx = (((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d22d7: movsx edx, byte ptr [ebp + 0x59]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d22db: movsx eax, al
        R.edx = (R.add((R.edx >>> 0), 0x1e, 32)) | 0; // 5d22de: add edx, 0x1e
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5d22e1: inc eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 5d22e2: imul edx, eax
        R.ebx = (R.add((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 5d22e5: add ebx, edx
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ebx >>> 0)); // 5d22e7: mov dword ptr [esp + 0x30], ebx
        pc = 0x5d22eb; continue;
      case 0x5d22eb:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), 0xffffffff, 32); // 5d22eb: cmp dword ptr [ecx], -1
        if (!R.zf) { pc = 0x5d22f9; continue; } // 5d22ee: jne 0x5d22f9
        pc = 0x5d22f0; continue;
      case 0x5d22f0:
        R.sub(R.m.u32(((R.esi + 0x1db) | 0) >>> 0), 0xffffffff, 32); // 5d22f0: cmp dword ptr [esi + 0x1db], -1
        if (R.zf) { pc = 0x5d230d; continue; } // 5d22f7: je 0x5d230d
        pc = 0x5d22f9; continue;
      case 0x5d22f9:
        R.eax = (((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d22f9: movsx eax, byte ptr [ebp + 0x59]
        R.eax = (R.add((R.eax >>> 0), 0xa, 32)) | 0; // 5d22fd: add eax, 0xa
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 5d2300: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 5d2303: lea edx, [eax + ecx*8]
        R.ebx = (((R.ebx + R.edx * 2) | 0)) | 0; // 5d2306: lea ebx, [ebx + edx*2]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ebx >>> 0)); // 5d2309: mov dword ptr [esp + 0x30], ebx
        pc = 0x5d230d; continue;
      case 0x5d230d:
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 5d230d: mov eax, dword ptr [esi + 0x53]
        R.push(0x1); // 5d2310: push 1
        R.push((R.eax >>> 0)); // 5d2312: push eax
        R.push((R.ebp >>> 0)); // 5d2313: push ebp
        R.call(0x53d980, { n: 3, thisEcx: false, calleeClean: false }); // 5d2314: call 0x53d980
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5d2319: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d231c: test eax, eax
        if (R.zf) { pc = 0x5d234e; continue; } // 5d231e: je 0x5d234e
        pc = 0x5d2320; continue;
      case 0x5d2320:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5d2320: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5d2323: mov ecx, dword ptr [esi]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5d2325: add eax, ecx
        R.ecx = (0xb) | 0; // 5d2327: mov ecx, 0xb
        R.edx = R.eax < 0 ? -1 : 0; // 5d232c: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5d232d: idiv ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 5d232f: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d2333: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.05; // 5d2337: fmul qword ptr [0x967888]
        R.st[0] = 0.75 - R.st[0]; // 5d233d: fsubr qword ptr [0x969040]
        R.st[0] = R.st[0] * R.m.s32(((R.esp + 0x30) | 0) >>> 0); // 5d2343: fimul dword ptr [esp + 0x30]
        R.ftol(); // 5d2347: call 0x945640
        R.ebx = ((R.eax >>> 0)) | 0; // 5d234c: mov ebx, eax
        pc = 0x5d234e; continue;
      case 0x5d234e:
        R.sub((R.edi >>> 0), 0x2bc, 32); // 5d234e: cmp edi, 0x2bc
        if (R.cLE) { pc = 0x5d238e; continue; } // 5d2354: jle 0x5d238e
        pc = 0x5d2356; continue;
      case 0x5d2356:
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 5d2356: cmp edi, ebx
        if (R.cL) { pc = 0x5d238e; continue; } // 5d2358: jl 0x5d238e
        pc = 0x5d235a; continue;
      case 0x5d235a:
        R.ecx = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 5d235a: mov ecx, dword ptr [esp + 0x68]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d235e: mov al, byte ptr [ecx + 0x44]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d2361: movsx edx, al
        R.edx = (R.add((R.edx >>> 0), 0xffffffec, 32)) | 0; // 5d2364: add edx, -0x14
        R.sub((R.edx >>> 0), 0x64, 32); // 5d2367: cmp edx, 0x64
        if (R.cLE) { pc = 0x5d2372; continue; } // 5d236a: jle 0x5d2372
        pc = 0x5d236c; continue;
      case 0x5d236c:
        R.m.w8(((R.ecx + 0x44) | 0) >>> 0, 0x64); // 5d236c: mov byte ptr [ecx + 0x44], 0x64
        pc = 0x5d2382; continue; // 5d2370: jmp 0x5d2382
      case 0x5d2372:
        R.sub((R.edx >>> 0), 0xffffff9c, 32); // 5d2372: cmp edx, -0x64
        if (!R.cL) { pc = 0x5d237d; continue; } // 5d2375: jge 0x5d237d
        pc = 0x5d2377; continue;
      case 0x5d2377:
        R.m.w8(((R.ecx + 0x44) | 0) >>> 0, 0x9c); // 5d2377: mov byte ptr [ecx + 0x44], 0x9c
        pc = 0x5d2382; continue; // 5d237b: jmp 0x5d2382
      case 0x5d237d:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x14, 8)) & 0xff) << 0)) | 0; // 5d237d: sub al, 0x14
        R.m.w8(((R.ecx + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d237f: mov byte ptr [ecx + 0x44], al
        pc = 0x5d2382; continue;
      case 0x5d2382:
        R.push(0x0); // 5d2382: push 0
        R.push(0x100); // 5d2384: push 0x100
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 5d2389: call 0x867700
        pc = 0x5d238e; continue;
      case 0x5d238e:
        R.esi = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 5d238e: mov esi, dword ptr [esp + 0x68]
        pc = 0x5d2392; continue;
      case 0x5d2392:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5d2392: test esi, esi
        if (R.zf) { pc = 0x5d352d; continue; } // 5d2394: je 0x5d352d
        pc = 0x5d239a; continue;
      case 0x5d239a:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5d239a: mov eax, dword ptr [esp + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d239e: test eax, eax
        if (R.zf) { pc = 0x5d3539; continue; } // 5d23a0: je 0x5d3539
        pc = 0x5d23a6; continue;
      case 0x5d23a6:
        R.logic(R.m.u8(((R.esi + 0x45) | 0) >>> 0) & 0x10, 8); // 5d23a6: test byte ptr [esi + 0x45], 0x10
        if (R.zf) { pc = 0x5d23e6; continue; } // 5d23aa: je 0x5d23e6
        pc = 0x5d23ac; continue;
      case 0x5d23ac:
        R.eax = (R.m.u32(((R.esp + 0x7c) | 0) >>> 0)) | 0; // 5d23ac: mov eax, dword ptr [esp + 0x7c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d23b0: test eax, eax
        if (!R.zf) { pc = 0x5d23e6; continue; } // 5d23b2: jne 0x5d23e6
        pc = 0x5d23b4; continue;
      case 0x5d23b4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x57) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d23b4: mov al, byte ptr [ebp + 0x57]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 5d23b7: cmp al, 0xf
        if (R.cLE) { pc = 0x5d23c7; continue; } // 5d23b9: jle 0x5d23c7
        pc = 0x5d23bb; continue;
      case 0x5d23bb:
        R.sub(R.m.u8(((R.ebp + 0x5d) | 0) >>> 0), 0x6, 8); // 5d23bb: cmp byte ptr [ebp + 0x5d], 6
        if (!R.cL) { pc = 0x5d23c7; continue; } // 5d23bf: jge 0x5d23c7
        pc = 0x5d23c1; continue;
      case 0x5d23c1:
        R.sub(R.m.u8(((R.esi + 0x3f) | 0) >>> 0), 0x3, 8); // 5d23c1: cmp byte ptr [esi + 0x3f], 3
        if (!R.cLE) { pc = 0x5d23dd; continue; } // 5d23c5: jg 0x5d23dd
        pc = 0x5d23c7; continue;
      case 0x5d23c7:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 5d23c7: cmp al, 0xa
        if (R.cLE) { pc = 0x5d23d7; continue; } // 5d23c9: jle 0x5d23d7
        pc = 0x5d23cb; continue;
      case 0x5d23cb:
        R.sub(R.m.u8(((R.ebp + 0x5d) | 0) >>> 0), 0xa, 8); // 5d23cb: cmp byte ptr [ebp + 0x5d], 0xa
        if (!R.cL) { pc = 0x5d23d7; continue; } // 5d23cf: jge 0x5d23d7
        pc = 0x5d23d1; continue;
      case 0x5d23d1:
        R.sub(R.m.u8(((R.esi + 0x3f) | 0) >>> 0), 0x2, 8); // 5d23d1: cmp byte ptr [esi + 0x3f], 2
        if (!R.cLE) { pc = 0x5d23dd; continue; } // 5d23d5: jg 0x5d23dd
        pc = 0x5d23d7; continue;
      case 0x5d23d7:
        R.sub(R.m.u8(((R.esi + 0x3f) | 0) >>> 0), 0x1, 8); // 5d23d7: cmp byte ptr [esi + 0x3f], 1
        if (R.cLE) { pc = 0x5d23e6; continue; } // 5d23db: jle 0x5d23e6
        pc = 0x5d23dd; continue;
      case 0x5d23dd:
        R.push(0x10); // 5d23dd: push 0x10
        R.ecx = ((R.esi >>> 0)) | 0; // 5d23df: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5d23e1: call 0x8674e0
        pc = 0x5d23e6; continue;
      case 0x5d23e6:
        R.logic(R.m.u8(((R.esi + 0x45) | 0) >>> 0) & 0x4, 8); // 5d23e6: test byte ptr [esi + 0x45], 4
        if (R.zf) { pc = 0x5d2426; continue; } // 5d23ea: je 0x5d2426
        pc = 0x5d23ec; continue;
      case 0x5d23ec:
        R.eax = (R.m.u32(((R.esp + 0x7c) | 0) >>> 0)) | 0; // 5d23ec: mov eax, dword ptr [esp + 0x7c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d23f0: test eax, eax
        if (!R.zf) { pc = 0x5d2426; continue; } // 5d23f2: jne 0x5d2426
        pc = 0x5d23f4; continue;
      case 0x5d23f4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x57) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d23f4: mov al, byte ptr [ebp + 0x57]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 5d23f7: cmp al, 0xf
        if (R.cLE) { pc = 0x5d2407; continue; } // 5d23f9: jle 0x5d2407
        pc = 0x5d23fb; continue;
      case 0x5d23fb:
        R.sub(R.m.u8(((R.ebp + 0x5d) | 0) >>> 0), 0x6, 8); // 5d23fb: cmp byte ptr [ebp + 0x5d], 6
        if (!R.cL) { pc = 0x5d2407; continue; } // 5d23ff: jge 0x5d2407
        pc = 0x5d2401; continue;
      case 0x5d2401:
        R.sub(R.m.u8(((R.esi + 0x3f) | 0) >>> 0), 0x3, 8); // 5d2401: cmp byte ptr [esi + 0x3f], 3
        if (!R.cLE) { pc = 0x5d241d; continue; } // 5d2405: jg 0x5d241d
        pc = 0x5d2407; continue;
      case 0x5d2407:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 5d2407: cmp al, 0xa
        if (R.cLE) { pc = 0x5d2417; continue; } // 5d2409: jle 0x5d2417
        pc = 0x5d240b; continue;
      case 0x5d240b:
        R.sub(R.m.u8(((R.ebp + 0x5d) | 0) >>> 0), 0xa, 8); // 5d240b: cmp byte ptr [ebp + 0x5d], 0xa
        if (!R.cL) { pc = 0x5d2417; continue; } // 5d240f: jge 0x5d2417
        pc = 0x5d2411; continue;
      case 0x5d2411:
        R.sub(R.m.u8(((R.esi + 0x3f) | 0) >>> 0), 0x2, 8); // 5d2411: cmp byte ptr [esi + 0x3f], 2
        if (!R.cLE) { pc = 0x5d241d; continue; } // 5d2415: jg 0x5d241d
        pc = 0x5d2417; continue;
      case 0x5d2417:
        R.sub(R.m.u8(((R.esi + 0x3f) | 0) >>> 0), 0x1, 8); // 5d2417: cmp byte ptr [esi + 0x3f], 1
        if (R.cLE) { pc = 0x5d2426; continue; } // 5d241b: jle 0x5d2426
        pc = 0x5d241d; continue;
      case 0x5d241d:
        R.push(0x4); // 5d241d: push 4
        R.ecx = ((R.esi >>> 0)) | 0; // 5d241f: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5d2421: call 0x8674e0
        pc = 0x5d2426; continue;
      case 0x5d2426:
        R.logic(R.m.u8(((R.esi + 0x45) | 0) >>> 0) & 0x10, 8); // 5d2426: test byte ptr [esi + 0x45], 0x10
        if (R.zf) { pc = 0x5d24b3; continue; } // 5d242a: je 0x5d24b3
        pc = 0x5d2430; continue;
      case 0x5d2430:
        R.push(0x0); // 5d2430: push 0
        R.push((R.ebp >>> 0)); // 5d2432: push ebp
        R.call(0x544520, { n: 2, thisEcx: false, calleeClean: false }); // 5d2433: call 0x544520
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d2438: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d243b: test eax, eax
        if (!R.zf) { pc = 0x5d24b3; continue; } // 5d243d: jne 0x5d24b3
        pc = 0x5d243f; continue;
      case 0x5d243f:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 5d243f: mov ecx, dword ptr [0xde1f54]
        R.push((R.eax >>> 0)); // 5d2445: push eax
        R.push((R.ebp >>> 0)); // 5d2446: push ebp
        R.call(0x8cca10, { n: 2, thisEcx: true, calleeClean: true }); // 5d2447: call 0x8cca10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d244c: test eax, eax
        if (!R.zf) { pc = 0x5d24b3; continue; } // 5d244e: jne 0x5d24b3
        pc = 0x5d2450; continue;
      case 0x5d2450:
        R.sub(R.m.u8(((R.esi + 0x44) | 0) >>> 0), 0xe7, 8); // 5d2450: cmp byte ptr [esi + 0x44], 0xe7
        if (!R.cL) { pc = 0x5d24b3; continue; } // 5d2454: jge 0x5d24b3
        pc = 0x5d2456; continue;
      case 0x5d2456:
        R.sub(R.m.u8(((R.esi + 0x3f) | 0) >>> 0), 0x2, 8); // 5d2456: cmp byte ptr [esi + 0x3f], 2
        if (!R.cL) { pc = 0x5d24b3; continue; } // 5d245a: jge 0x5d24b3
        pc = 0x5d245c; continue;
      case 0x5d245c:
        R.sub(R.m.u8(((R.ebp + 0x5a) | 0) >>> 0), 0x6, 8); // 5d245c: cmp byte ptr [ebp + 0x5a], 6
        if (!R.cL) { pc = 0x5d24b3; continue; } // 5d2460: jge 0x5d24b3
        pc = 0x5d2462; continue;
      case 0x5d2462:
        R.eax = (((R.m.u8(((R.ebp + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d2462: movsx eax, byte ptr [ebp + 0x5b]
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 5d2466: add eax, 5
        R.push((R.eax >>> 0)); // 5d2469: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d246a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d246f: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d2472: test eax, eax
        if (!R.zf) { pc = 0x5d24b3; continue; } // 5d2474: jne 0x5d24b3
        pc = 0x5d2476; continue;
      case 0x5d2476:
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5d2476: mov eax, dword ptr [ebp + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d2479: test eax, eax
        if (R.zf) { pc = 0x5d24b3; continue; } // 5d247b: je 0x5d24b3
        pc = 0x5d247d; continue;
      case 0x5d247d:
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), 0x109a, 16); // 5d247d: cmp word ptr [eax + 0xb], 0x109a
        if (R.cLE) { pc = 0x5d24b3; continue; } // 5d2483: jle 0x5d24b3
        pc = 0x5d2485; continue;
      case 0x5d2485:
        R.eax = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d2485: movsx eax, word ptr [0xae2c90]
        R.edx = R.eax < 0 ? -1 : 0; // 5d248c: cdq 
        R.ecx = (0x7) | 0; // 5d248d: mov ecx, 7
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5d2492: idiv ecx
        R.edx = (R.add((R.edx >>> 0), R.m.u32(((R.ebp) | 0) >>> 0), 32)) | 0; // 5d2494: add edx, dword ptr [ebp]
        if (!R.zf) { pc = 0x5d24b3; continue; } // 5d2497: jne 0x5d24b3
        pc = 0x5d2499; continue;
      case 0x5d2499:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 5d2499: mov ecx, dword ptr [0xb6b7c8]
        R.push(0x0); // 5d249f: push 0
        R.push((R.ebp >>> 0)); // 5d24a1: push ebp
        R.call(0x75a640, { n: 2, thisEcx: true, calleeClean: true }); // 5d24a2: call 0x75a640
        R.push(0x200); // 5d24a7: push 0x200
        R.ecx = ((R.esi >>> 0)) | 0; // 5d24ac: mov ecx, esi
        R.call(0x867560, { n: 1, thisEcx: true, calleeClean: true }); // 5d24ae: call 0x867560
        pc = 0x5d24b3; continue;
      case 0x5d24b3:
        R.logic(R.m.u32(((R.esi + 0x45) | 0) >>> 0) & 0x20000, 32); // 5d24b3: test dword ptr [esi + 0x45], 0x20000
        if (R.zf) { pc = 0x5d29de; continue; } // 5d24ba: je 0x5d29de
        pc = 0x5d24c0; continue;
      case 0x5d24c0:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5d24c0: mov edi, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.ebp + 0x1a) | 0) >>> 0)) | 0; // 5d24c4: mov eax, dword ptr [ebp + 0x1a]
        R.edx = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 5d24c7: mov edx, dword ptr [edi + 0x53]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x75) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d24ca: mov cl, byte ptr [eax + 0x75]
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.edx + 0x75) | 0) >>> 0), 8); // 5d24cd: cmp cl, byte ptr [edx + 0x75]
        if (!R.zf) { pc = 0x5d290f; continue; } // 5d24d0: jne 0x5d290f
        pc = 0x5d24d6; continue;
      case 0x5d24d6:
        R.push(0x20000); // 5d24d6: push 0x20000
        R.ecx = ((R.esi >>> 0)) | 0; // 5d24db: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5d24dd: call 0x8674e0
        pc = 0x5d29de; continue; // 5d24e2: jmp 0x5d29de
      case 0x5d24e7:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5d24e7: test edi, edi
        if (R.zf) { pc = 0x5d2392; continue; } // 5d24e9: je 0x5d2392
        pc = 0x5d24ef; continue;
      case 0x5d24ef:
        R.push(0x32); // 5d24ef: push 0x32
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d24f1: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d24f6: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d24f9: test eax, eax
        if (!R.zf) { pc = 0x5d2392; continue; } // 5d24fb: jne 0x5d2392
        pc = 0x5d2501; continue;
      case 0x5d2501:
        R.eax = (((R.m.u8(((R.ebp + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d2501: movsx eax, byte ptr [ebp + 0x5b]
        R.edx = ((R.eax >>> 0)) | 0; // 5d2505: mov edx, eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 5d2507: imul edx, eax
        R.push((R.edx >>> 0)); // 5d250a: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d250b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d2510: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d2513: test eax, eax
        if (!R.zf) { pc = 0x5d2392; continue; } // 5d2515: jne 0x5d2392
        pc = 0x5d251b; continue;
      case 0x5d251b:
        R.push((R.edi >>> 0)); // 5d251b: push edi
        R.push((R.ebp >>> 0)); // 5d251c: push ebp
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d251d: xor bl, bl
        R.call(0x547d60, { n: 2, thisEcx: false, calleeClean: false }); // 5d251f: call 0x547d60
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d2524: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d2527: test eax, eax
        if (R.zf) { pc = 0x5d2569; continue; } // 5d2529: je 0x5d2569
        pc = 0x5d252b; continue;
      case 0x5d252b:
        R.push(0x64); // 5d252b: push 0x64
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d252d: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d2532: mov cl, byte ptr [esi + 0x44]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d2535: add esp, 4
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d2538: movsx edx, al
        R.edi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d253b: movsx edi, cl
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 5d253e: add edx, edi
        R.sub((R.edx >>> 0), 0x64, 32); // 5d2540: cmp edx, 0x64
        if (R.cLE) { pc = 0x5d254f; continue; } // 5d2543: jle 0x5d254f
        pc = 0x5d2545; continue;
      case 0x5d2545:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5d2545: mov edi, dword ptr [esp + 0x1c]
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x64); // 5d2549: mov byte ptr [esi + 0x44], 0x64
        pc = 0x5d25ba; continue; // 5d254d: jmp 0x5d25ba
      case 0x5d254f:
        R.sub((R.edx >>> 0), 0xffffff9c, 32); // 5d254f: cmp edx, -0x64
        if (!R.cL) { pc = 0x5d255e; continue; } // 5d2552: jge 0x5d255e
        pc = 0x5d2554; continue;
      case 0x5d2554:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5d2554: mov edi, dword ptr [esp + 0x1c]
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x9c); // 5d2558: mov byte ptr [esi + 0x44], 0x9c
        pc = 0x5d25ba; continue; // 5d255c: jmp 0x5d25ba
      case 0x5d255e:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5d255e: mov edi, dword ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d2562: add al, cl
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d2564: mov byte ptr [esi + 0x44], al
        pc = 0x5d25ba; continue; // 5d2567: jmp 0x5d25ba
      case 0x5d2569:
        R.push((R.edi >>> 0)); // 5d2569: push edi
        R.push((R.ebp >>> 0)); // 5d256a: push ebp
        R.call(0x547d30, { n: 2, thisEcx: false, calleeClean: false }); // 5d256b: call 0x547d30
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d2570: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d2573: test eax, eax
        if (R.zf) { pc = 0x5d25ba; continue; } // 5d2575: je 0x5d25ba
        pc = 0x5d2577; continue;
      case 0x5d2577:
        R.push(0xffffff9c); // 5d2577: push -0x64
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d2579: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d257e: mov cl, byte ptr [esi + 0x44]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d2581: add esp, 4
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d2584: movsx edx, al
        R.ebx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d2587: movsx ebx, cl
        R.edx = (R.add((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 5d258a: add edx, ebx
        R.sub((R.edx >>> 0), 0x64, 32); // 5d258c: cmp edx, 0x64
        if (R.cLE) { pc = 0x5d2597; continue; } // 5d258f: jle 0x5d2597
        pc = 0x5d2591; continue;
      case 0x5d2591:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x64); // 5d2591: mov byte ptr [esi + 0x44], 0x64
        pc = 0x5d25a7; continue; // 5d2595: jmp 0x5d25a7
      case 0x5d2597:
        R.sub((R.edx >>> 0), 0xffffff9c, 32); // 5d2597: cmp edx, -0x64
        if (!R.cL) { pc = 0x5d25a2; continue; } // 5d259a: jge 0x5d25a2
        pc = 0x5d259c; continue;
      case 0x5d259c:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x9c); // 5d259c: mov byte ptr [esi + 0x44], 0x9c
        pc = 0x5d25a7; continue; // 5d25a0: jmp 0x5d25a7
      case 0x5d25a2:
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d25a2: add al, cl
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d25a4: mov byte ptr [esi + 0x44], al
        pc = 0x5d25a7; continue;
      case 0x5d25a7:
        R.sub(R.m.u8(((R.esi + 0x44) | 0) >>> 0), 0xce, 8); // 5d25a7: cmp byte ptr [esi + 0x44], 0xce
        if (!R.cL) { pc = 0x5d25b8; continue; } // 5d25ab: jge 0x5d25b8
        pc = 0x5d25ad; continue;
      case 0x5d25ad:
        R.push(0x0); // 5d25ad: push 0
        R.push(0x40); // 5d25af: push 0x40
        R.ecx = ((R.esi >>> 0)) | 0; // 5d25b1: mov ecx, esi
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 5d25b3: call 0x867700
        pc = 0x5d25b8; continue;
      case 0x5d25b8:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5d25b8: mov bl, 1
        pc = 0x5d25ba; continue;
      case 0x5d25ba:
        R.eax = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 5d25ba: mov eax, dword ptr [edi + 0xcf]
        R.push((R.ebp >>> 0)); // 5d25c0: push ebp
        R.push((R.eax >>> 0)); // 5d25c1: push eax
        R.call(0x547810, { n: 2, thisEcx: false, calleeClean: false }); // 5d25c2: call 0x547810
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d25c7: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d25ca: test eax, eax
        if (R.zf) { pc = 0x5d260c; continue; } // 5d25cc: je 0x5d260c
        pc = 0x5d25ce; continue;
      case 0x5d25ce:
        R.push(0x4b); // 5d25ce: push 0x4b
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d25d0: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d25d5: mov cl, byte ptr [esi + 0x44]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d25d8: add esp, 4
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d25db: movsx edx, al
        R.edi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d25de: movsx edi, cl
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 5d25e1: add edx, edi
        R.sub((R.edx >>> 0), 0x64, 32); // 5d25e3: cmp edx, 0x64
        if (R.cLE) { pc = 0x5d25f2; continue; } // 5d25e6: jle 0x5d25f2
        pc = 0x5d25e8; continue;
      case 0x5d25e8:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5d25e8: mov edi, dword ptr [esp + 0x1c]
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x64); // 5d25ec: mov byte ptr [esi + 0x44], 0x64
        pc = 0x5d2663; continue; // 5d25f0: jmp 0x5d2663
      case 0x5d25f2:
        R.sub((R.edx >>> 0), 0xffffff9c, 32); // 5d25f2: cmp edx, -0x64
        if (!R.cL) { pc = 0x5d2601; continue; } // 5d25f5: jge 0x5d2601
        pc = 0x5d25f7; continue;
      case 0x5d25f7:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5d25f7: mov edi, dword ptr [esp + 0x1c]
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x9c); // 5d25fb: mov byte ptr [esi + 0x44], 0x9c
        pc = 0x5d2663; continue; // 5d25ff: jmp 0x5d2663
      case 0x5d2601:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5d2601: mov edi, dword ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d2605: add al, cl
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d2607: mov byte ptr [esi + 0x44], al
        pc = 0x5d2663; continue; // 5d260a: jmp 0x5d2663
      case 0x5d260c:
        R.eax = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 5d260c: mov eax, dword ptr [edi + 0xcf]
        R.push((R.ebp >>> 0)); // 5d2612: push ebp
        R.push((R.eax >>> 0)); // 5d2613: push eax
        R.call(0x547840, { n: 2, thisEcx: false, calleeClean: false }); // 5d2614: call 0x547840
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d2619: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d261c: test eax, eax
        if (R.zf) { pc = 0x5d2663; continue; } // 5d261e: je 0x5d2663
        pc = 0x5d2620; continue;
      case 0x5d2620:
        R.push(0xffffffb5); // 5d2620: push -0x4b
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d2622: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d2627: mov cl, byte ptr [esi + 0x44]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d262a: add esp, 4
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d262d: movsx edx, al
        R.ebx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d2630: movsx ebx, cl
        R.edx = (R.add((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 5d2633: add edx, ebx
        R.sub((R.edx >>> 0), 0x64, 32); // 5d2635: cmp edx, 0x64
        if (R.cLE) { pc = 0x5d2640; continue; } // 5d2638: jle 0x5d2640
        pc = 0x5d263a; continue;
      case 0x5d263a:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x64); // 5d263a: mov byte ptr [esi + 0x44], 0x64
        pc = 0x5d2650; continue; // 5d263e: jmp 0x5d2650
      case 0x5d2640:
        R.sub((R.edx >>> 0), 0xffffff9c, 32); // 5d2640: cmp edx, -0x64
        if (!R.cL) { pc = 0x5d264b; continue; } // 5d2643: jge 0x5d264b
        pc = 0x5d2645; continue;
      case 0x5d2645:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x9c); // 5d2645: mov byte ptr [esi + 0x44], 0x9c
        pc = 0x5d2650; continue; // 5d2649: jmp 0x5d2650
      case 0x5d264b:
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d264b: add al, cl
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d264d: mov byte ptr [esi + 0x44], al
        pc = 0x5d2650; continue;
      case 0x5d2650:
        R.sub(R.m.u8(((R.esi + 0x44) | 0) >>> 0), 0xce, 8); // 5d2650: cmp byte ptr [esi + 0x44], 0xce
        if (!R.cL) { pc = 0x5d2661; continue; } // 5d2654: jge 0x5d2661
        pc = 0x5d2656; continue;
      case 0x5d2656:
        R.push(0x0); // 5d2656: push 0
        R.push(0x8); // 5d2658: push 8
        R.ecx = ((R.esi >>> 0)) | 0; // 5d265a: mov ecx, esi
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 5d265c: call 0x867700
        pc = 0x5d2661; continue;
      case 0x5d2661:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5d2661: mov bl, 1
        pc = 0x5d2663; continue;
      case 0x5d2663:
        R.push((R.edi >>> 0)); // 5d2663: push edi
        R.push((R.ebp >>> 0)); // 5d2664: push ebp
        R.call(0x547c90, { n: 2, thisEcx: false, calleeClean: false }); // 5d2665: call 0x547c90
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d266a: add esp, 8
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d266d: test al, al
        if (R.zf) { pc = 0x5d2893; continue; } // 5d266f: je 0x5d2893
        pc = 0x5d2675; continue;
      case 0x5d2675:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d2675: movsx ecx, al
        R.eax = ((R.ecx >>> 0)) | 0; // 5d2678: mov eax, ecx
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 5d267a: neg eax
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 5d267c: shl eax, 2
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5d267f: sub eax, ecx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 5d2681: lea eax, [eax + eax*4]
        R.push((R.eax >>> 0)); // 5d2684: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d2685: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d268a: mov cl, byte ptr [esi + 0x44]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d268d: add esp, 4
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d2690: movsx edx, al
        R.ebx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d2693: movsx ebx, cl
        R.edx = (R.add((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 5d2696: add edx, ebx
        R.sub((R.edx >>> 0), 0x64, 32); // 5d2698: cmp edx, 0x64
        if (R.cLE) { pc = 0x5d26a3; continue; } // 5d269b: jle 0x5d26a3
        pc = 0x5d269d; continue;
      case 0x5d269d:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x64); // 5d269d: mov byte ptr [esi + 0x44], 0x64
        pc = 0x5d26b3; continue; // 5d26a1: jmp 0x5d26b3
      case 0x5d26a3:
        R.sub((R.edx >>> 0), 0xffffff9c, 32); // 5d26a3: cmp edx, -0x64
        if (!R.cL) { pc = 0x5d26ae; continue; } // 5d26a6: jge 0x5d26ae
        pc = 0x5d26a8; continue;
      case 0x5d26a8:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x9c); // 5d26a8: mov byte ptr [esi + 0x44], 0x9c
        pc = 0x5d26b3; continue; // 5d26ac: jmp 0x5d26b3
      case 0x5d26ae:
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d26ae: add al, cl
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d26b0: mov byte ptr [esi + 0x44], al
        pc = 0x5d26b3; continue;
      case 0x5d26b3:
        R.eax = (R.m.u32(((R.ebp + 0x65) | 0) >>> 0)) | 0; // 5d26b3: mov eax, dword ptr [ebp + 0x65]
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5d26b6: mov bl, 1
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d26b8: test eax, eax
        if (R.zf) { pc = 0x5d2882; continue; } // 5d26ba: je 0x5d2882
        pc = 0x5d26c0; continue;
      case 0x5d26c0:
        R.eax = (R.m.u32(((R.eax + 0x28) | 0) >>> 0)) | 0; // 5d26c0: mov eax, dword ptr [eax + 0x28]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d26c3: test eax, eax
        if (R.zf) { pc = 0x5d2754; continue; } // 5d26c5: je 0x5d2754
        pc = 0x5d26cb; continue;
      case 0x5d26cb:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5d26cb: mov ecx, dword ptr [0xae1050]
        R.push((R.eax >>> 0)); // 5d26d1: push eax
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 5d26d2: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d26d7: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 5d26d9: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x5d26f8; continue; } // 5d26de: je 0x5d26f8
        pc = 0x5d26e0; continue;
      case 0x5d26e0:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5d26e0: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5d26e3: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5d26e9: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5d26ec: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d26ef: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d26f1: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 5d26f3: lea eax, [edx + ecx*4]
        pc = 0x5d26fa; continue; // 5d26f6: jmp 0x5d26fa
      case 0x5d26f8:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5d26f8: xor eax, eax
        pc = 0x5d26fa; continue;
      case 0x5d26fa:
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5d26fa: cmp eax, edi
        if (!R.zf) { pc = 0x5d2754; continue; } // 5d26fc: jne 0x5d2754
        pc = 0x5d26fe; continue;
      case 0x5d26fe:
        R.eax = (R.m.u32(((R.ebp + 0x65) | 0) >>> 0)) | 0; // 5d26fe: mov eax, dword ptr [ebp + 0x65]
        R.push((R.edi >>> 0)); // 5d2701: push edi
        R.ecx = (R.m.u32(((R.eax + 0x28) | 0) >>> 0)) | 0; // 5d2702: mov ecx, dword ptr [eax + 0x28]
        R.push((R.ecx >>> 0)); // 5d2705: push ecx
        R.call(0x544520, { n: 2, thisEcx: false, calleeClean: false }); // 5d2706: call 0x544520
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d270b: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d270e: test eax, eax
        if (R.zf) { pc = 0x5d2754; continue; } // 5d2710: je 0x5d2754
        pc = 0x5d2712; continue;
      case 0x5d2712:
        R.edx = (((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d2712: movsx edx, byte ptr [ebp + 0x59]
        R.edx = (R.add((R.edx >>> 0), 0xa, 32)) | 0; // 5d2716: add edx, 0xa
        R.push((R.edx >>> 0)); // 5d2719: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d271a: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d271f: mov cl, byte ptr [esi + 0x44]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d2722: add esp, 4
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d2725: movsx edx, al
        R.edi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d2728: movsx edi, cl
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 5d272b: add edx, edi
        R.sub((R.edx >>> 0), 0x64, 32); // 5d272d: cmp edx, 0x64
        if (R.cLE) { pc = 0x5d2738; continue; } // 5d2730: jle 0x5d2738
        pc = 0x5d2732; continue;
      case 0x5d2732:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x64); // 5d2732: mov byte ptr [esi + 0x44], 0x64
        pc = 0x5d2748; continue; // 5d2736: jmp 0x5d2748
      case 0x5d2738:
        R.sub((R.edx >>> 0), 0xffffff9c, 32); // 5d2738: cmp edx, -0x64
        if (!R.cL) { pc = 0x5d2743; continue; } // 5d273b: jge 0x5d2743
        pc = 0x5d273d; continue;
      case 0x5d273d:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x9c); // 5d273d: mov byte ptr [esi + 0x44], 0x9c
        pc = 0x5d2748; continue; // 5d2741: jmp 0x5d2748
      case 0x5d2743:
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d2743: add al, cl
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d2745: mov byte ptr [esi + 0x44], al
        pc = 0x5d2748; continue;
      case 0x5d2748:
        R.sub(R.m.u8(((R.esi + 0x44) | 0) >>> 0), 0x32, 8); // 5d2748: cmp byte ptr [esi + 0x44], 0x32
        if (R.cLE) { pc = 0x5d2750; continue; } // 5d274c: jle 0x5d2750
        pc = 0x5d274e; continue;
      case 0x5d274e:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d274e: xor bl, bl
        pc = 0x5d2750; continue;
      case 0x5d2750:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5d2750: mov edi, dword ptr [esp + 0x1c]
        pc = 0x5d2754; continue;
      case 0x5d2754:
        R.eax = (R.m.u32(((R.ebp + 0x65) | 0) >>> 0)) | 0; // 5d2754: mov eax, dword ptr [ebp + 0x65]
        R.eax = (R.m.u32(((R.eax + 0x2c) | 0) >>> 0)) | 0; // 5d2757: mov eax, dword ptr [eax + 0x2c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d275a: test eax, eax
        if (R.zf) { pc = 0x5d27eb; continue; } // 5d275c: je 0x5d27eb
        pc = 0x5d2762; continue;
      case 0x5d2762:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5d2762: mov ecx, dword ptr [0xae1050]
        R.push((R.eax >>> 0)); // 5d2768: push eax
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 5d2769: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d276e: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 5d2770: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x5d278f; continue; } // 5d2775: je 0x5d278f
        pc = 0x5d2777; continue;
      case 0x5d2777:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5d2777: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5d277a: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5d2780: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5d2783: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d2786: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d2788: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 5d278a: lea eax, [edx + ecx*4]
        pc = 0x5d2791; continue; // 5d278d: jmp 0x5d2791
      case 0x5d278f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5d278f: xor eax, eax
        pc = 0x5d2791; continue;
      case 0x5d2791:
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5d2791: cmp eax, edi
        if (!R.zf) { pc = 0x5d27eb; continue; } // 5d2793: jne 0x5d27eb
        pc = 0x5d2795; continue;
      case 0x5d2795:
        R.eax = (R.m.u32(((R.ebp + 0x65) | 0) >>> 0)) | 0; // 5d2795: mov eax, dword ptr [ebp + 0x65]
        R.push((R.edi >>> 0)); // 5d2798: push edi
        R.ecx = (R.m.u32(((R.eax + 0x2c) | 0) >>> 0)) | 0; // 5d2799: mov ecx, dword ptr [eax + 0x2c]
        R.push((R.ecx >>> 0)); // 5d279c: push ecx
        R.call(0x544520, { n: 2, thisEcx: false, calleeClean: false }); // 5d279d: call 0x544520
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d27a2: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d27a5: test eax, eax
        if (R.zf) { pc = 0x5d27eb; continue; } // 5d27a7: je 0x5d27eb
        pc = 0x5d27a9; continue;
      case 0x5d27a9:
        R.edx = (((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d27a9: movsx edx, byte ptr [ebp + 0x59]
        R.edx = (R.add((R.edx >>> 0), 0xa, 32)) | 0; // 5d27ad: add edx, 0xa
        R.push((R.edx >>> 0)); // 5d27b0: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d27b1: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d27b6: mov cl, byte ptr [esi + 0x44]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d27b9: add esp, 4
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d27bc: movsx edx, al
        R.edi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d27bf: movsx edi, cl
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 5d27c2: add edx, edi
        R.sub((R.edx >>> 0), 0x64, 32); // 5d27c4: cmp edx, 0x64
        if (R.cLE) { pc = 0x5d27cf; continue; } // 5d27c7: jle 0x5d27cf
        pc = 0x5d27c9; continue;
      case 0x5d27c9:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x64); // 5d27c9: mov byte ptr [esi + 0x44], 0x64
        pc = 0x5d27df; continue; // 5d27cd: jmp 0x5d27df
      case 0x5d27cf:
        R.sub((R.edx >>> 0), 0xffffff9c, 32); // 5d27cf: cmp edx, -0x64
        if (!R.cL) { pc = 0x5d27da; continue; } // 5d27d2: jge 0x5d27da
        pc = 0x5d27d4; continue;
      case 0x5d27d4:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x9c); // 5d27d4: mov byte ptr [esi + 0x44], 0x9c
        pc = 0x5d27df; continue; // 5d27d8: jmp 0x5d27df
      case 0x5d27da:
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d27da: add al, cl
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d27dc: mov byte ptr [esi + 0x44], al
        pc = 0x5d27df; continue;
      case 0x5d27df:
        R.sub(R.m.u8(((R.esi + 0x44) | 0) >>> 0), 0x32, 8); // 5d27df: cmp byte ptr [esi + 0x44], 0x32
        if (R.cLE) { pc = 0x5d27e7; continue; } // 5d27e3: jle 0x5d27e7
        pc = 0x5d27e5; continue;
      case 0x5d27e5:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d27e5: xor bl, bl
        pc = 0x5d27e7; continue;
      case 0x5d27e7:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5d27e7: mov edi, dword ptr [esp + 0x1c]
        pc = 0x5d27eb; continue;
      case 0x5d27eb:
        R.eax = (R.m.u32(((R.ebp + 0x65) | 0) >>> 0)) | 0; // 5d27eb: mov eax, dword ptr [ebp + 0x65]
        R.eax = (R.m.u32(((R.eax + 0x30) | 0) >>> 0)) | 0; // 5d27ee: mov eax, dword ptr [eax + 0x30]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d27f1: test eax, eax
        if (R.zf) { pc = 0x5d2882; continue; } // 5d27f3: je 0x5d2882
        pc = 0x5d27f9; continue;
      case 0x5d27f9:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5d27f9: mov ecx, dword ptr [0xae1050]
        R.push((R.eax >>> 0)); // 5d27ff: push eax
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 5d2800: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d2805: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 5d2807: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x5d2826; continue; } // 5d280c: je 0x5d2826
        pc = 0x5d280e; continue;
      case 0x5d280e:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5d280e: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5d2811: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5d2817: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5d281a: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d281d: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d281f: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 5d2821: lea eax, [edx + ecx*4]
        pc = 0x5d2828; continue; // 5d2824: jmp 0x5d2828
      case 0x5d2826:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5d2826: xor eax, eax
        pc = 0x5d2828; continue;
      case 0x5d2828:
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5d2828: cmp eax, edi
        if (!R.zf) { pc = 0x5d2882; continue; } // 5d282a: jne 0x5d2882
        pc = 0x5d282c; continue;
      case 0x5d282c:
        R.eax = (R.m.u32(((R.ebp + 0x65) | 0) >>> 0)) | 0; // 5d282c: mov eax, dword ptr [ebp + 0x65]
        R.push((R.edi >>> 0)); // 5d282f: push edi
        R.ecx = (R.m.u32(((R.eax + 0x30) | 0) >>> 0)) | 0; // 5d2830: mov ecx, dword ptr [eax + 0x30]
        R.push((R.ecx >>> 0)); // 5d2833: push ecx
        R.call(0x544520, { n: 2, thisEcx: false, calleeClean: false }); // 5d2834: call 0x544520
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d2839: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d283c: test eax, eax
        if (R.zf) { pc = 0x5d2882; continue; } // 5d283e: je 0x5d2882
        pc = 0x5d2840; continue;
      case 0x5d2840:
        R.edx = (((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d2840: movsx edx, byte ptr [ebp + 0x59]
        R.edx = (R.add((R.edx >>> 0), 0xa, 32)) | 0; // 5d2844: add edx, 0xa
        R.push((R.edx >>> 0)); // 5d2847: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d2848: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d284d: mov cl, byte ptr [esi + 0x44]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d2850: add esp, 4
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d2853: movsx edx, al
        R.edi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d2856: movsx edi, cl
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 5d2859: add edx, edi
        R.sub((R.edx >>> 0), 0x64, 32); // 5d285b: cmp edx, 0x64
        if (R.cLE) { pc = 0x5d2866; continue; } // 5d285e: jle 0x5d2866
        pc = 0x5d2860; continue;
      case 0x5d2860:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x64); // 5d2860: mov byte ptr [esi + 0x44], 0x64
        pc = 0x5d2876; continue; // 5d2864: jmp 0x5d2876
      case 0x5d2866:
        R.sub((R.edx >>> 0), 0xffffff9c, 32); // 5d2866: cmp edx, -0x64
        if (!R.cL) { pc = 0x5d2871; continue; } // 5d2869: jge 0x5d2871
        pc = 0x5d286b; continue;
      case 0x5d286b:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x9c); // 5d286b: mov byte ptr [esi + 0x44], 0x9c
        pc = 0x5d2876; continue; // 5d286f: jmp 0x5d2876
      case 0x5d2871:
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d2871: add al, cl
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d2873: mov byte ptr [esi + 0x44], al
        pc = 0x5d2876; continue;
      case 0x5d2876:
        R.sub(R.m.u8(((R.esi + 0x44) | 0) >>> 0), 0x32, 8); // 5d2876: cmp byte ptr [esi + 0x44], 0x32
        if (R.cLE) { pc = 0x5d287e; continue; } // 5d287a: jle 0x5d287e
        pc = 0x5d287c; continue;
      case 0x5d287c:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d287c: xor bl, bl
        pc = 0x5d287e; continue;
      case 0x5d287e:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5d287e: mov edi, dword ptr [esp + 0x1c]
        pc = 0x5d2882; continue;
      case 0x5d2882:
        R.sub(R.m.u8(((R.esi + 0x44) | 0) >>> 0), 0xce, 8); // 5d2882: cmp byte ptr [esi + 0x44], 0xce
        if (!R.cL) { pc = 0x5d2893; continue; } // 5d2886: jge 0x5d2893
        pc = 0x5d2888; continue;
      case 0x5d2888:
        R.push(0x0); // 5d2888: push 0
        R.push(0x40); // 5d288a: push 0x40
        R.ecx = ((R.esi >>> 0)) | 0; // 5d288c: mov ecx, esi
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 5d288e: call 0x867700
        pc = 0x5d2893; continue;
      case 0x5d2893:
        R.push((R.edi >>> 0)); // 5d2893: push edi
        R.push((R.ebp >>> 0)); // 5d2894: push ebp
        R.call(0x547ce0, { n: 2, thisEcx: false, calleeClean: false }); // 5d2895: call 0x547ce0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d289a: add esp, 8
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d289d: test al, al
        if (R.zf) { pc = 0x5d28d9; continue; } // 5d289f: je 0x5d28d9
        pc = 0x5d28a1; continue;
      case 0x5d28a1:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d28a1: movsx eax, al
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 5d28a4: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 5d28a7: lea edx, [eax + ecx*8]
        R.push((R.edx >>> 0)); // 5d28aa: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d28ab: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d28b0: mov cl, byte ptr [esi + 0x44]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d28b3: add esp, 4
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d28b6: movsx edx, al
        R.edi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d28b9: movsx edi, cl
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 5d28bc: add edx, edi
        R.sub((R.edx >>> 0), 0x64, 32); // 5d28be: cmp edx, 0x64
        if (R.cLE) { pc = 0x5d28c9; continue; } // 5d28c1: jle 0x5d28c9
        pc = 0x5d28c3; continue;
      case 0x5d28c3:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x64); // 5d28c3: mov byte ptr [esi + 0x44], 0x64
        pc = 0x5d28d9; continue; // 5d28c7: jmp 0x5d28d9
      case 0x5d28c9:
        R.sub((R.edx >>> 0), 0xffffff9c, 32); // 5d28c9: cmp edx, -0x64
        if (!R.cL) { pc = 0x5d28d4; continue; } // 5d28cc: jge 0x5d28d4
        pc = 0x5d28ce; continue;
      case 0x5d28ce:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x9c); // 5d28ce: mov byte ptr [esi + 0x44], 0x9c
        pc = 0x5d28d9; continue; // 5d28d2: jmp 0x5d28d9
      case 0x5d28d4:
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d28d4: add al, cl
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d28d6: mov byte ptr [esi + 0x44], al
        pc = 0x5d28d9; continue;
      case 0x5d28d9:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 5d28d9: test bl, bl
        if (!R.zf) { pc = 0x5d2392; continue; } // 5d28db: jne 0x5d2392
        pc = 0x5d28e1; continue;
      case 0x5d28e1:
        R.push(0x40); // 5d28e1: push 0x40
        R.ecx = ((R.esi >>> 0)) | 0; // 5d28e3: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5d28e5: call 0x8674e0
        R.push(0x8); // 5d28ea: push 8
        R.ecx = ((R.esi >>> 0)) | 0; // 5d28ec: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5d28ee: call 0x8674e0
        pc = 0x5d2392; continue; // 5d28f3: jmp 0x5d2392
      case 0x5d28f8:
        R.push(0x10); // 5d28f8: push 0x10
        R.ecx = ((R.esi >>> 0)) | 0; // 5d28fa: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5d28fc: call 0x8674e0
        R.push(0x2); // 5d2901: push 2
        R.ecx = ((R.esi >>> 0)) | 0; // 5d2903: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5d2905: call 0x8674e0
        pc = 0x5d2392; continue; // 5d290a: jmp 0x5d2392
      case 0x5d290f:
        R.sub(R.m.u8(((R.ebp + 0x3d) | 0) >>> 0), 0xb, 8); // 5d290f: cmp byte ptr [ebp + 0x3d], 0xb
        if (!R.zf) { pc = 0x5d29de; continue; } // 5d2913: jne 0x5d29de
        pc = 0x5d2919; continue;
      case 0x5d2919:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 5d2919: mov ecx, dword ptr [0xde1f54]
        R.push(0x0); // 5d291f: push 0
        R.push((R.ebp >>> 0)); // 5d2921: push ebp
        R.call(0x8cca10, { n: 2, thisEcx: true, calleeClean: true }); // 5d2922: call 0x8cca10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d2927: test eax, eax
        if (!R.zf) { pc = 0x5d29de; continue; } // 5d2929: jne 0x5d29de
        pc = 0x5d292f; continue;
      case 0x5d292f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d292f: mov al, byte ptr [esp + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d2933: test al, al
        if (!R.zf) { pc = 0x5d29de; continue; } // 5d2935: jne 0x5d29de
        pc = 0x5d293b; continue;
      case 0x5d293b:
        R.edx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5d293b: mov edx, dword ptr [ebp + 0x61]
        R.sub(R.m.u16(((R.edx + 0xb) | 0) >>> 0), 0x109a, 16); // 5d293e: cmp word ptr [edx + 0xb], 0x109a
        if (R.cLE) { pc = 0x5d29de; continue; } // 5d2944: jle 0x5d29de
        pc = 0x5d294a; continue;
      case 0x5d294a:
        R.eax = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d294a: movsx eax, word ptr [0xae2c90]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5d2951: mov ecx, dword ptr [ebp]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5d2954: add eax, ecx
        R.ecx = (0xc) | 0; // 5d2956: mov ecx, 0xc
        R.edx = R.eax < 0 ? -1 : 0; // 5d295b: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5d295c: idiv ecx
        R.sub((R.edx >>> 0), 0x4, 32); // 5d295e: cmp edx, 4
        if (!R.zf) { pc = 0x5d29de; continue; } // 5d2961: jne 0x5d29de
        pc = 0x5d2963; continue;
      case 0x5d2963:
        R.push(0x5); // 5d2963: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d2965: call 0x90cfc0
        R.edx = (((R.m.u8(((R.ebp + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d296a: movsx edx, byte ptr [ebp + 0x5b]
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 5d296e: add eax, 5
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d2971: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5d2974: cmp edx, eax
        if (!R.cL) { pc = 0x5d29de; continue; } // 5d2976: jge 0x5d29de
        pc = 0x5d2978; continue;
      case 0x5d2978:
        R.push(0x5); // 5d2978: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d297a: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d297f: movsx ecx, byte ptr [ebp + 0x59]
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 5d2983: add eax, 5
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d2986: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5d2989: cmp ecx, eax
        if (!R.cL) { pc = 0x5d29de; continue; } // 5d298b: jge 0x5d29de
        pc = 0x5d298d; continue;
      case 0x5d298d:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 5d298d: mov ecx, dword ptr [0xb6b7c8]
        R.push((R.ebp >>> 0)); // 5d2993: push ebp
        R.call(0x735840, { n: 1, thisEcx: true, calleeClean: true }); // 5d2994: call 0x735840
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d2999: test al, al
        if (R.zf) { pc = 0x5d29b7; continue; } // 5d299b: je 0x5d29b7
        pc = 0x5d299d; continue;
      case 0x5d299d:
        R.edx = (((R.m.u8(((R.ebp + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d299d: movsx edx, byte ptr [ebp + 0x5b]
        R.push((R.edx >>> 0)); // 5d29a1: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d29a2: call 0x90cfc0
        R.push(0x6); // 5d29a7: push 6
        R.ebx = ((R.eax >>> 0)) | 0; // 5d29a9: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d29ab: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d29b0: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5d29b3: cmp ebx, eax
        if (R.cL) { pc = 0x5d29cb; continue; } // 5d29b5: jl 0x5d29cb
        pc = 0x5d29b7; continue;
      case 0x5d29b7:
        R.eax = (((R.m.u8(((R.ebp + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d29b7: movsx eax, byte ptr [ebp + 0x5b]
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 5d29bb: add eax, 5
        R.push((R.eax >>> 0)); // 5d29be: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d29bf: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d29c4: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d29c7: test eax, eax
        if (!R.zf) { pc = 0x5d29de; continue; } // 5d29c9: jne 0x5d29de
        pc = 0x5d29cb; continue;
      case 0x5d29cb:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 5d29cb: mov ecx, dword ptr [0xb6b7c8]
        R.push(0x0); // 5d29d1: push 0
        R.push(0x0); // 5d29d3: push 0
        R.push(0x1); // 5d29d5: push 1
        R.push((R.edi >>> 0)); // 5d29d7: push edi
        R.push((R.ebp >>> 0)); // 5d29d8: push ebp
        R.call(0x72c1f0, { n: 5, thisEcx: true, calleeClean: true }); // 5d29d9: call 0x72c1f0
        pc = 0x5d29de; continue;
      case 0x5d29de:
        R.ecx = ((R.esi >>> 0)) | 0; // 5d29de: mov ecx, esi
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 5d29e0: call 0x8676f0
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 5d29e5: test al, 1
        if (R.zf) { pc = 0x5d2ad5; continue; } // 5d29e7: je 0x5d2ad5
        pc = 0x5d29ed; continue;
      case 0x5d29ed:
        R.ecx = (((R.esp + 0x65) | 0)) | 0; // 5d29ed: lea ecx, [esp + 0x65]
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 5d29f1: lea edx, [esp + 0x108]
        R.push((R.ecx >>> 0)); // 5d29f8: push ecx
        R.push((R.edx >>> 0)); // 5d29f9: push edx
        R.push((R.ebp >>> 0)); // 5d29fa: push ebp
        R.call(0x5480f0, { n: 3, thisEcx: false, calleeClean: false }); // 5d29fb: call 0x5480f0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x71) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d2a00: mov cl, byte ptr [esp + 0x71]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5d2a04: add esp, 0xc
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5d2a07: test cl, cl
        if (R.zf) { pc = 0x5d2acc; continue; } // 5d2a09: je 0x5d2acc
        pc = 0x5d2a0f; continue;
      case 0x5d2a0f:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d2a0f: mov bl, byte ptr [ebp + 0x5d]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d2a12: mov al, byte ptr [ebp + 0x5b]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d2a15: sub bl, al
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d2a17: xor dl, dl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x19, 8)) & 0xff) << 0)) | 0; // 5d2a19: add bl, 0x19
        R.m.w8(((R.esp + 0x3f) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5d2a1c: mov byte ptr [esp + 0x3f], dl
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5d2a20: test cl, cl
        if (R.cLE) { pc = 0x5d2acc; continue; } // 5d2a22: jle 0x5d2acc
        pc = 0x5d2a28; continue;
      case 0x5d2a28:
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d2a28: movsx eax, dl
        R.eax = (R.m.u32(((R.esp + R.eax * 4 + 0x108) | 0) >>> 0)) | 0; // 5d2a2b: mov eax, dword ptr [esp + eax*4 + 0x108]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d2a32: test eax, eax
        if (R.zf) { pc = 0x5d2abe; continue; } // 5d2a34: je 0x5d2abe
        pc = 0x5d2a3a; continue;
      case 0x5d2a3a:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5d2a3a: mov ecx, dword ptr [0xae1050]
        R.push((R.eax >>> 0)); // 5d2a40: push eax
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 5d2a41: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d2a46: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 5d2a48: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x5d2a72; continue; } // 5d2a4d: je 0x5d2a72
        pc = 0x5d2a4f; continue;
      case 0x5d2a4f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d2a4f: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 5d2a52: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 5d2a55: cmp cl, 5
        if (R.zf) { pc = 0x5d2a72; continue; } // 5d2a58: je 0x5d2a72
        pc = 0x5d2a5a; continue;
      case 0x5d2a5a:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5d2a5a: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5d2a5d: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 5d2a63: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 5d2a66: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d2a69: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d2a6b: add ecx, eax
        R.edi = (((R.ecx + R.edx * 4) | 0)) | 0; // 5d2a6d: lea edi, [ecx + edx*4]
        pc = 0x5d2a74; continue; // 5d2a70: jmp 0x5d2a74
      case 0x5d2a72:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5d2a72: xor edi, edi
        pc = 0x5d2a74; continue;
      case 0x5d2a74:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5d2a74: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 5d2a7a: push ebp
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 5d2a7b: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d2a80: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 5d2a82: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x5d2aac; continue; } // 5d2a87: je 0x5d2aac
        pc = 0x5d2a89; continue;
      case 0x5d2a89:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d2a89: mov dl, byte ptr [eax + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 5d2a8c: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 5d2a8f: cmp dl, 5
        if (R.zf) { pc = 0x5d2aac; continue; } // 5d2a92: je 0x5d2aac
        pc = 0x5d2a94; continue;
      case 0x5d2a94:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5d2a94: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5d2a97: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5d2a9d: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5d2aa0: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d2aa3: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d2aa5: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 5d2aa7: lea eax, [edx + ecx*4]
        pc = 0x5d2aae; continue; // 5d2aaa: jmp 0x5d2aae
      case 0x5d2aac:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5d2aac: xor eax, eax
        pc = 0x5d2aae; continue;
      case 0x5d2aae:
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 5d2aae: cmp edi, eax
        if (R.zf) { pc = 0x5d2b57; continue; } // 5d2ab0: je 0x5d2b57
        pc = 0x5d2ab6; continue;
      case 0x5d2ab6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x65) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d2ab6: mov cl, byte ptr [esp + 0x65]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d2aba: mov dl, byte ptr [esp + 0x3f]
        pc = 0x5d2abe; continue;
      case 0x5d2abe:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5d2abe: inc dl
        R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 5d2ac0: cmp dl, cl
        R.m.w8(((R.esp + 0x3f) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5d2ac2: mov byte ptr [esp + 0x3f], dl
        if (R.cL) { pc = 0x5d2a28; continue; } // 5d2ac6: jl 0x5d2a28
        pc = 0x5d2acc; continue;
      case 0x5d2acc:
        R.push(0x1); // 5d2acc: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 5d2ace: mov ecx, esi
        R.call(0x8676d0, { n: 1, thisEcx: true, calleeClean: true }); // 5d2ad0: call 0x8676d0
        pc = 0x5d2ad5; continue;
      case 0x5d2ad5:
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 5d2ad5: mov eax, dword ptr [esi + 0x45]
        R.logic(((R.eax >>> 8) & 0xff) & 0x8, 8); // 5d2ad8: test ah, 8
        if (R.zf) { pc = 0x5d2bf8; continue; } // 5d2adb: je 0x5d2bf8
        pc = 0x5d2ae1; continue;
      case 0x5d2ae1:
        R.ecx = (((R.esp + 0x66) | 0)) | 0; // 5d2ae1: lea ecx, [esp + 0x66]
        R.edx = (((R.esp + 0x1d0) | 0)) | 0; // 5d2ae5: lea edx, [esp + 0x1d0]
        R.push((R.ecx >>> 0)); // 5d2aec: push ecx
        R.push((R.edx >>> 0)); // 5d2aed: push edx
        R.push((R.ebp >>> 0)); // 5d2aee: push ebp
        R.call(0x5480f0, { n: 3, thisEcx: false, calleeClean: false }); // 5d2aef: call 0x5480f0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x72) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d2af4: mov cl, byte ptr [esp + 0x72]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5d2af8: add esp, 0xc
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5d2afb: test cl, cl
        if (R.zf) { pc = 0x5d2bec; continue; } // 5d2afd: je 0x5d2bec
        pc = 0x5d2b03; continue;
      case 0x5d2b03:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d2b03: xor bl, bl
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5d2b05: test cl, cl
        if (R.cLE) { pc = 0x5d2bec; continue; } // 5d2b07: jle 0x5d2bec
        pc = 0x5d2b0d; continue;
      case 0x5d2b0d:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d2b0d: movsx eax, bl
        R.eax = (R.m.u32(((R.esp + R.eax * 4 + 0x1d0) | 0) >>> 0)) | 0; // 5d2b10: mov eax, dword ptr [esp + eax*4 + 0x1d0]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d2b17: test eax, eax
        if (R.zf) { pc = 0x5d2be2; continue; } // 5d2b19: je 0x5d2be2
        pc = 0x5d2b1f; continue;
      case 0x5d2b1f:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5d2b1f: mov ecx, dword ptr [0xae1050]
        R.push((R.eax >>> 0)); // 5d2b25: push eax
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 5d2b26: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d2b2b: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 5d2b2d: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x5d2b9a; continue; } // 5d2b32: je 0x5d2b9a
        pc = 0x5d2b34; continue;
      case 0x5d2b34:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d2b34: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 5d2b37: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 5d2b3a: cmp cl, 5
        if (R.zf) { pc = 0x5d2b9a; continue; } // 5d2b3d: je 0x5d2b9a
        pc = 0x5d2b3f; continue;
      case 0x5d2b3f:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5d2b3f: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5d2b42: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 5d2b48: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 5d2b4b: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d2b4e: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d2b50: add ecx, eax
        R.edi = (((R.ecx + R.edx * 4) | 0)) | 0; // 5d2b52: lea edi, [ecx + edx*4]
        pc = 0x5d2b9c; continue; // 5d2b55: jmp 0x5d2b9c
      case 0x5d2b57:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d2b57: movsx eax, bl
        R.push((R.eax >>> 0)); // 5d2b5a: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d2b5b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d2b60: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d2b63: test eax, eax
        if (R.zf) { pc = 0x5d2acc; continue; } // 5d2b65: je 0x5d2acc
        pc = 0x5d2b6b; continue;
      case 0x5d2b6b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d2b6b: mov al, byte ptr [esi + 0x44]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d2b6e: movsx ecx, al
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffffb, 32)) | 0; // 5d2b71: add ecx, -5
        R.sub((R.ecx >>> 0), 0x64, 32); // 5d2b74: cmp ecx, 0x64
        if (R.cLE) { pc = 0x5d2b82; continue; } // 5d2b77: jle 0x5d2b82
        pc = 0x5d2b79; continue;
      case 0x5d2b79:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x64); // 5d2b79: mov byte ptr [esi + 0x44], 0x64
        pc = 0x5d2ad5; continue; // 5d2b7d: jmp 0x5d2ad5
      case 0x5d2b82:
        R.sub((R.ecx >>> 0), 0xffffff9c, 32); // 5d2b82: cmp ecx, -0x64
        if (!R.cL) { pc = 0x5d2b90; continue; } // 5d2b85: jge 0x5d2b90
        pc = 0x5d2b87; continue;
      case 0x5d2b87:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x9c); // 5d2b87: mov byte ptr [esi + 0x44], 0x9c
        pc = 0x5d2ad5; continue; // 5d2b8b: jmp 0x5d2ad5
      case 0x5d2b90:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 5d2b90: sub al, 5
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d2b92: mov byte ptr [esi + 0x44], al
        pc = 0x5d2ad5; continue; // 5d2b95: jmp 0x5d2ad5
      case 0x5d2b9a:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5d2b9a: xor edi, edi
        pc = 0x5d2b9c; continue;
      case 0x5d2b9c:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5d2b9c: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 5d2ba2: push ebp
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 5d2ba3: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d2ba8: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 5d2baa: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x5d2bd4; continue; } // 5d2baf: je 0x5d2bd4
        pc = 0x5d2bb1; continue;
      case 0x5d2bb1:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d2bb1: mov dl, byte ptr [eax + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 5d2bb4: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 5d2bb7: cmp dl, 5
        if (R.zf) { pc = 0x5d2bd4; continue; } // 5d2bba: je 0x5d2bd4
        pc = 0x5d2bbc; continue;
      case 0x5d2bbc:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5d2bbc: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5d2bbf: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5d2bc5: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5d2bc8: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d2bcb: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d2bcd: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 5d2bcf: lea eax, [edx + ecx*4]
        pc = 0x5d2bd6; continue; // 5d2bd2: jmp 0x5d2bd6
      case 0x5d2bd4:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5d2bd4: xor eax, eax
        pc = 0x5d2bd6; continue;
      case 0x5d2bd6:
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 5d2bd6: cmp edi, eax
        if (R.zf) { pc = 0x5d2d6c; continue; } // 5d2bd8: je 0x5d2d6c
        pc = 0x5d2bde; continue;
      case 0x5d2bde:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x66) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d2bde: mov cl, byte ptr [esp + 0x66]
        pc = 0x5d2be2; continue;
      case 0x5d2be2:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5d2be2: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 5d2be4: cmp bl, cl
        if (R.cL) { pc = 0x5d2b0d; continue; } // 5d2be6: jl 0x5d2b0d
        pc = 0x5d2bec; continue;
      case 0x5d2bec:
        R.push(0x800); // 5d2bec: push 0x800
        R.ecx = ((R.esi >>> 0)) | 0; // 5d2bf1: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5d2bf3: call 0x8674e0
        pc = 0x5d2bf8; continue;
      case 0x5d2bf8:
        R.sub(R.m.u8(((R.ebp + 0x3d) | 0) >>> 0), 0xb, 8); // 5d2bf8: cmp byte ptr [ebp + 0x3d], 0xb
        if (!R.zf) { pc = 0x5d2d9b; continue; } // 5d2bfc: jne 0x5d2d9b
        pc = 0x5d2c02; continue;
      case 0x5d2c02:
        R.sub(R.m.u8(((R.ebp + 0x18) | 0) >>> 0), 0x17, 8); // 5d2c02: cmp byte ptr [ebp + 0x18], 0x17
        if (R.cLE) { pc = 0x5d2d9b; continue; } // 5d2c06: jle 0x5d2d9b
        pc = 0x5d2c0c; continue;
      case 0x5d2c0c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d2c0c: mov al, byte ptr [esp + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d2c10: test al, al
        if (!R.zf) { pc = 0x5d2d9b; continue; } // 5d2c12: jne 0x5d2d9b
        pc = 0x5d2c18; continue;
      case 0x5d2c18:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5d2c18: mov edi, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.edi + 0x57) | 0) >>> 0)) | 0; // 5d2c1c: mov eax, dword ptr [edi + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d2c1f: test eax, eax
        if (R.zf) { pc = 0x5d2d9f; continue; } // 5d2c21: je 0x5d2d9f
        pc = 0x5d2c27; continue;
      case 0x5d2c27:
        R.sub(R.m.u8(((R.esi + 0x3e) | 0) >>> 0), 0x2, 8); // 5d2c27: cmp byte ptr [esi + 0x3e], 2
        if (R.cLE) { pc = 0x5d2d9f; continue; } // 5d2c2b: jle 0x5d2d9f
        pc = 0x5d2c31; continue;
      case 0x5d2c31:
        R.eax = (((R.m.u8(((R.ebp + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d2c31: movsx eax, byte ptr [ebp + 0x57]
        R.edx = (((R.m.u8(((R.ebp + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d2c35: movsx edx, byte ptr [ebp + 0x5d]
        R.ecx = (0x41) | 0; // 5d2c39: mov ecx, 0x41
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d2c3e: sub ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 5d2c40: lea eax, [edx + ecx*2]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 5d2c43: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 5d2c46: lea edx, [eax + ecx*8]
        R.push((R.edx >>> 0)); // 5d2c49: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d2c4a: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 5d2c4f: mov ecx, dword ptr [esp + 0x44]
        R.eax = (R.add((R.eax >>> 0), 0xfa0, 32)) | 0; // 5d2c53: add eax, 0xfa0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d2c58: add esp, 4
        R.edx = (((R.m.u16(((R.ecx + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d2c5b: movsx edx, word ptr [ecx + 0xb]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5d2c5f: cmp edx, eax
        if (R.cLE) { pc = 0x5d2d9f; continue; } // 5d2c61: jle 0x5d2d9f
        pc = 0x5d2c67; continue;
      case 0x5d2c67:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 5d2c67: mov ecx, dword ptr [0xb63d28]
        R.push((R.ebp >>> 0)); // 5d2c6d: push ebp
        R.call(0x62c400, { n: 1, thisEcx: true, calleeClean: true }); // 5d2c6e: call 0x62c400
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 5d2c73: cmp al, 2
        if (R.zf) { pc = 0x5d2d9f; continue; } // 5d2c75: je 0x5d2d9f
        pc = 0x5d2c7b; continue;
      case 0x5d2c7b:
        R.eax = (R.m.u32(((R.edi + 0x57) | 0) >>> 0)) | 0; // 5d2c7b: mov eax, dword ptr [edi + 0x57]
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 5d2c7e: mov ecx, dword ptr [0xae28f0]
        R.push(0x0); // 5d2c84: push 0
        R.push(0x1); // 5d2c86: push 1
        R.push((R.eax >>> 0)); // 5d2c88: push eax
        R.push((R.ebp >>> 0)); // 5d2c89: push ebp
        R.call(0x55d270, { n: 4, thisEcx: true, calleeClean: true }); // 5d2c8a: call 0x55d270
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d2c8f: test eax, eax
        if (!R.zf) { pc = 0x5d2d9f; continue; } // 5d2c91: jne 0x5d2d9f
        pc = 0x5d2c97; continue;
      case 0x5d2c97:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 5d2c97: mov ecx, dword ptr [0xde1f54]
        R.push((R.eax >>> 0)); // 5d2c9d: push eax
        R.push((R.ebp >>> 0)); // 5d2c9e: push ebp
        R.call(0x8cca10, { n: 2, thisEcx: true, calleeClean: true }); // 5d2c9f: call 0x8cca10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d2ca4: test eax, eax
        if (R.zf) { pc = 0x5d2d9f; continue; } // 5d2ca6: je 0x5d2d9f
        pc = 0x5d2cac; continue;
      case 0x5d2cac:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5d2cac: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 5d2cb2: push esi
        R.push((R.ebp >>> 0)); // 5d2cb3: push ebp
        R.call(0x4ca470, { n: 2, thisEcx: false, calleeClean: true }); // 5d2cb4: call 0x4ca470
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5d2cb9: cmp al, 1
        if (R.zf) { pc = 0x5d2ce3; continue; } // 5d2cbb: je 0x5d2ce3
        pc = 0x5d2cbd; continue;
      case 0x5d2cbd:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5d2cbd: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 5d2cc3: push esi
        R.push((R.ebp >>> 0)); // 5d2cc4: push ebp
        R.call(0x4ca470, { n: 2, thisEcx: false, calleeClean: true }); // 5d2cc5: call 0x4ca470
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 5d2cca: cmp al, 2
        if (R.zf) { pc = 0x5d2ce3; continue; } // 5d2ccc: je 0x5d2ce3
        pc = 0x5d2cce; continue;
      case 0x5d2cce:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5d2cce: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 5d2cd4: push esi
        R.push((R.ebp >>> 0)); // 5d2cd5: push ebp
        R.call(0x4ca470, { n: 2, thisEcx: false, calleeClean: true }); // 5d2cd6: call 0x4ca470
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 5d2cdb: cmp al, 3
        if (!R.zf) { pc = 0x5d2d9f; continue; } // 5d2cdd: jne 0x5d2d9f
        pc = 0x5d2ce3; continue;
      case 0x5d2ce3:
        R.push((R.edi >>> 0)); // 5d2ce3: push edi
        R.push((R.ebp >>> 0)); // 5d2ce4: push ebp
        R.call(0x544520, { n: 2, thisEcx: false, calleeClean: false }); // 5d2ce5: call 0x544520
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d2cea: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d2ced: test eax, eax
        if (!R.zf) { pc = 0x5d2d9f; continue; } // 5d2cef: jne 0x5d2d9f
        pc = 0x5d2cf5; continue;
      case 0x5d2cf5:
        R.sub(R.m.u8(((R.ebp + 0x57) | 0) >>> 0), 0xa, 8); // 5d2cf5: cmp byte ptr [ebp + 0x57], 0xa
        if (R.cLE) { pc = 0x5d2d9f; continue; } // 5d2cf9: jle 0x5d2d9f
        pc = 0x5d2cff; continue;
      case 0x5d2cff:
        R.eax = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d2cff: movsx eax, word ptr [0xae2c90]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5d2d06: mov ecx, dword ptr [ebp]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5d2d09: add eax, ecx
        R.ecx = (0xe) | 0; // 5d2d0b: mov ecx, 0xe
        R.edx = R.eax < 0 ? -1 : 0; // 5d2d10: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5d2d11: idiv ecx
        R.sub((R.edx >>> 0), 0x5, 32); // 5d2d13: cmp edx, 5
        if (!R.zf) { pc = 0x5d2d9f; continue; } // 5d2d16: jne 0x5d2d9f
        pc = 0x5d2d1c; continue;
      case 0x5d2d1c:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 5d2d1c: mov ecx, dword ptr [0xb6b7c8]
        R.push((R.ebp >>> 0)); // 5d2d22: push ebp
        R.call(0x735840, { n: 1, thisEcx: true, calleeClean: true }); // 5d2d23: call 0x735840
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d2d28: test al, al
        if (R.zf) { pc = 0x5d2d46; continue; } // 5d2d2a: je 0x5d2d46
        pc = 0x5d2d2c; continue;
      case 0x5d2d2c:
        R.edx = (((R.m.u8(((R.ebp + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d2d2c: movsx edx, byte ptr [ebp + 0x5b]
        R.push((R.edx >>> 0)); // 5d2d30: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d2d31: call 0x90cfc0
        R.push(0x6); // 5d2d36: push 6
        R.ebx = ((R.eax >>> 0)) | 0; // 5d2d38: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d2d3a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d2d3f: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5d2d42: cmp ebx, eax
        if (R.cL) { pc = 0x5d2d57; continue; } // 5d2d44: jl 0x5d2d57
        pc = 0x5d2d46; continue;
      case 0x5d2d46:
        R.eax = (((R.m.u8(((R.ebp + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d2d46: movsx eax, byte ptr [ebp + 0x5b]
        R.push((R.eax >>> 0)); // 5d2d4a: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d2d4b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d2d50: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d2d53: test eax, eax
        if (!R.zf) { pc = 0x5d2d9f; continue; } // 5d2d55: jne 0x5d2d9f
        pc = 0x5d2d57; continue;
      case 0x5d2d57:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 5d2d57: mov ecx, dword ptr [0xb6b7c8]
        R.push(0x0); // 5d2d5d: push 0
        R.push(0x0); // 5d2d5f: push 0
        R.push(0x3); // 5d2d61: push 3
        R.push((R.edi >>> 0)); // 5d2d63: push edi
        R.push((R.ebp >>> 0)); // 5d2d64: push ebp
        R.call(0x72c1f0, { n: 5, thisEcx: true, calleeClean: true }); // 5d2d65: call 0x72c1f0
        pc = 0x5d2d9f; continue; // 5d2d6a: jmp 0x5d2d9f
      case 0x5d2d6c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d2d6c: mov al, byte ptr [esi + 0x44]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d2d6f: movsx ecx, al
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffffb, 32)) | 0; // 5d2d72: add ecx, -5
        R.sub((R.ecx >>> 0), 0x64, 32); // 5d2d75: cmp ecx, 0x64
        if (R.cLE) { pc = 0x5d2d83; continue; } // 5d2d78: jle 0x5d2d83
        pc = 0x5d2d7a; continue;
      case 0x5d2d7a:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x64); // 5d2d7a: mov byte ptr [esi + 0x44], 0x64
        pc = 0x5d2bf8; continue; // 5d2d7e: jmp 0x5d2bf8
      case 0x5d2d83:
        R.sub((R.ecx >>> 0), 0xffffff9c, 32); // 5d2d83: cmp ecx, -0x64
        if (!R.cL) { pc = 0x5d2d91; continue; } // 5d2d86: jge 0x5d2d91
        pc = 0x5d2d88; continue;
      case 0x5d2d88:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x9c); // 5d2d88: mov byte ptr [esi + 0x44], 0x9c
        pc = 0x5d2bf8; continue; // 5d2d8c: jmp 0x5d2bf8
      case 0x5d2d91:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 5d2d91: sub al, 5
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d2d93: mov byte ptr [esi + 0x44], al
        pc = 0x5d2bf8; continue; // 5d2d96: jmp 0x5d2bf8
      case 0x5d2d9b:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5d2d9b: mov edi, dword ptr [esp + 0x1c]
        pc = 0x5d2d9f; continue;
      case 0x5d2d9f:
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 5d2d9f: mov eax, dword ptr [esi + 0x45]
        R.logic(((R.eax >>> 8) & 0xff) & 0x2, 8); // 5d2da2: test ah, 2
        if (R.zf) { pc = 0x5d2dd1; continue; } // 5d2da5: je 0x5d2dd1
        pc = 0x5d2da7; continue;
      case 0x5d2da7:
        R.ecx = (((R.m.u8(((R.ebp + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d2da7: movsx ecx, byte ptr [ebp + 0x5b]
        R.eax = (((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d2dab: movsx eax, byte ptr [ebp + 0x59]
        R.edx = (0x32) | 0; // 5d2daf: mov edx, 0x32
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5d2db4: sub edx, ecx
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d2db6: sub edx, eax
        R.push((R.edx >>> 0)); // 5d2db8: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d2db9: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d2dbe: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d2dc1: test eax, eax
        if (!R.zf) { pc = 0x5d2dd1; continue; } // 5d2dc3: jne 0x5d2dd1
        pc = 0x5d2dc5; continue;
      case 0x5d2dc5:
        R.push(0x200); // 5d2dc5: push 0x200
        R.ecx = ((R.esi >>> 0)) | 0; // 5d2dca: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5d2dcc: call 0x8674e0
        pc = 0x5d2dd1; continue;
      case 0x5d2dd1:
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 5d2dd1: mov eax, dword ptr [esi + 0x45]
        R.logic(((R.eax >>> 8) & 0xff) & 0x4, 8); // 5d2dd4: test ah, 4
        if (R.zf) { pc = 0x5d2e03; continue; } // 5d2dd7: je 0x5d2e03
        pc = 0x5d2dd9; continue;
      case 0x5d2dd9:
        R.ecx = (((R.m.u8(((R.ebp + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d2dd9: movsx ecx, byte ptr [ebp + 0x5b]
        R.eax = (((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d2ddd: movsx eax, byte ptr [ebp + 0x59]
        R.edx = (0x28) | 0; // 5d2de1: mov edx, 0x28
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5d2de6: sub edx, ecx
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d2de8: sub edx, eax
        R.push((R.edx >>> 0)); // 5d2dea: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d2deb: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d2df0: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d2df3: test eax, eax
        if (!R.zf) { pc = 0x5d2e03; continue; } // 5d2df5: jne 0x5d2e03
        pc = 0x5d2df7; continue;
      case 0x5d2df7:
        R.push(0x400); // 5d2df7: push 0x400
        R.ecx = ((R.esi >>> 0)) | 0; // 5d2dfc: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5d2dfe: call 0x8674e0
        pc = 0x5d2e03; continue;
      case 0x5d2e03:
        R.logic(R.m.u8(((R.esi + 0x45) | 0) >>> 0) & 0x80, 8); // 5d2e03: test byte ptr [esi + 0x45], 0x80
        if (R.zf) { pc = 0x5d2e33; continue; } // 5d2e07: je 0x5d2e33
        pc = 0x5d2e09; continue;
      case 0x5d2e09:
        R.ecx = (((R.m.u8(((R.ebp + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d2e09: movsx ecx, byte ptr [ebp + 0x5b]
        R.eax = (((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d2e0d: movsx eax, byte ptr [ebp + 0x59]
        R.edx = (0x69) | 0; // 5d2e11: mov edx, 0x69
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5d2e16: sub edx, ecx
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d2e18: sub edx, eax
        R.push((R.edx >>> 0)); // 5d2e1a: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d2e1b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d2e20: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d2e23: test eax, eax
        if (!R.zf) { pc = 0x5d2e33; continue; } // 5d2e25: jne 0x5d2e33
        pc = 0x5d2e27; continue;
      case 0x5d2e27:
        R.push(0x80); // 5d2e27: push 0x80
        R.ecx = ((R.esi >>> 0)) | 0; // 5d2e2c: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5d2e2e: call 0x8674e0
        pc = 0x5d2e33; continue;
      case 0x5d2e33:
        R.logic(R.m.u32(((R.esi + 0x45) | 0) >>> 0) & 0x10000, 32); // 5d2e33: test dword ptr [esi + 0x45], 0x10000
        if (R.zf) { pc = 0x5d2e99; continue; } // 5d2e3a: je 0x5d2e99
        pc = 0x5d2e3c; continue;
      case 0x5d2e3c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d2e3c: mov al, byte ptr [esi + 0x44]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d2e3f: movsx ecx, al
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffffb, 32)) | 0; // 5d2e42: add ecx, -5
        R.sub((R.ecx >>> 0), 0x64, 32); // 5d2e45: cmp ecx, 0x64
        if (R.cLE) { pc = 0x5d2e50; continue; } // 5d2e48: jle 0x5d2e50
        pc = 0x5d2e4a; continue;
      case 0x5d2e4a:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x64); // 5d2e4a: mov byte ptr [esi + 0x44], 0x64
        pc = 0x5d2e60; continue; // 5d2e4e: jmp 0x5d2e60
      case 0x5d2e50:
        R.sub((R.ecx >>> 0), 0xffffff9c, 32); // 5d2e50: cmp ecx, -0x64
        if (!R.cL) { pc = 0x5d2e5b; continue; } // 5d2e53: jge 0x5d2e5b
        pc = 0x5d2e55; continue;
      case 0x5d2e55:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x9c); // 5d2e55: mov byte ptr [esi + 0x44], 0x9c
        pc = 0x5d2e60; continue; // 5d2e59: jmp 0x5d2e60
      case 0x5d2e5b:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 5d2e5b: sub al, 5
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d2e5d: mov byte ptr [esi + 0x44], al
        pc = 0x5d2e60; continue;
      case 0x5d2e60:
        R.push(0x0); // 5d2e60: push 0
        R.push((R.ebp >>> 0)); // 5d2e62: push ebp
        R.call(0x544520, { n: 2, thisEcx: false, calleeClean: false }); // 5d2e63: call 0x544520
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d2e68: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d2e6b: test eax, eax
        if (!R.zf) { pc = 0x5d2e8d; continue; } // 5d2e6d: jne 0x5d2e8d
        pc = 0x5d2e6f; continue;
      case 0x5d2e6f:
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 5d2e6f: mov eax, dword ptr [esi + 0x45]
        R.eax = (R.logic((R.eax >>> 0) & 0x1, 32)) | 0; // 5d2e72: and eax, 1
        R.sub((R.eax >>> 0), 0x10000, 32); // 5d2e75: cmp eax, 0x10000
        if (!R.zf) { pc = 0x5d2e99; continue; } // 5d2e7a: jne 0x5d2e99
        pc = 0x5d2e7c; continue;
      case 0x5d2e7c:
        R.ecx = (((R.m.u8(((R.ebp + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d2e7c: movsx ecx, byte ptr [ebp + 0x5d]
        R.push((R.ecx >>> 0)); // 5d2e80: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d2e81: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d2e86: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d2e89: test eax, eax
        if (!R.zf) { pc = 0x5d2e99; continue; } // 5d2e8b: jne 0x5d2e99
        pc = 0x5d2e8d; continue;
      case 0x5d2e8d:
        R.push(0x10000); // 5d2e8d: push 0x10000
        R.ecx = ((R.esi >>> 0)) | 0; // 5d2e92: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5d2e94: call 0x8674e0
        pc = 0x5d2e99; continue;
      case 0x5d2e99:
        R.logic(R.m.u32(((R.esi + 0x45) | 0) >>> 0) & 0x800000, 32); // 5d2e99: test dword ptr [esi + 0x45], 0x800000
        if (R.zf) { pc = 0x5d2f5d; continue; } // 5d2ea0: je 0x5d2f5d
        pc = 0x5d2ea6; continue;
      case 0x5d2ea6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d2ea6: mov al, byte ptr [esi + 0x44]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d2ea9: movsx ecx, al
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffffb, 32)) | 0; // 5d2eac: add ecx, -5
        R.sub((R.ecx >>> 0), 0x64, 32); // 5d2eaf: cmp ecx, 0x64
        if (R.cLE) { pc = 0x5d2eba; continue; } // 5d2eb2: jle 0x5d2eba
        pc = 0x5d2eb4; continue;
      case 0x5d2eb4:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x64); // 5d2eb4: mov byte ptr [esi + 0x44], 0x64
        pc = 0x5d2eca; continue; // 5d2eb8: jmp 0x5d2eca
      case 0x5d2eba:
        R.sub((R.ecx >>> 0), 0xffffff9c, 32); // 5d2eba: cmp ecx, -0x64
        if (!R.cL) { pc = 0x5d2ec5; continue; } // 5d2ebd: jge 0x5d2ec5
        pc = 0x5d2ebf; continue;
      case 0x5d2ebf:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x9c); // 5d2ebf: mov byte ptr [esi + 0x44], 0x9c
        pc = 0x5d2eca; continue; // 5d2ec3: jmp 0x5d2eca
      case 0x5d2ec5:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 5d2ec5: sub al, 5
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d2ec7: mov byte ptr [esi + 0x44], al
        pc = 0x5d2eca; continue;
      case 0x5d2eca:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 5d2eca: mov ecx, dword ptr [0xde1f54]
        R.push(0x0); // 5d2ed0: push 0
        R.push((R.ebp >>> 0)); // 5d2ed2: push ebp
        R.call(0x8cca10, { n: 2, thisEcx: true, calleeClean: true }); // 5d2ed3: call 0x8cca10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d2ed8: test eax, eax
        if (R.zf) { pc = 0x5d2eea; continue; } // 5d2eda: je 0x5d2eea
        pc = 0x5d2edc; continue;
      case 0x5d2edc:
        R.push(0x800000); // 5d2edc: push 0x800000
        R.ecx = ((R.esi >>> 0)) | 0; // 5d2ee1: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5d2ee3: call 0x8674e0
        pc = 0x5d2f5d; continue; // 5d2ee8: jmp 0x5d2f5d
      case 0x5d2eea:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5d2eea: mov eax, dword ptr [ebp]
        R.ecx = (0xe) | 0; // 5d2eed: mov ecx, 0xe
        R.edx = R.eax < 0 ? -1 : 0; // 5d2ef2: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5d2ef3: idiv ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5d2ef5: test edx, edx
        if (!R.zf) { pc = 0x5d2f1b; continue; } // 5d2ef7: jne 0x5d2f1b
        pc = 0x5d2ef9; continue;
      case 0x5d2ef9:
        R.edx = (((R.m.u8(((R.ebp + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d2ef9: movsx edx, byte ptr [ebp + 0x5d]
        R.edx = (R.add((R.edx >>> 0), 0x5, 32)) | 0; // 5d2efd: add edx, 5
        R.push((R.edx >>> 0)); // 5d2f00: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d2f01: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d2f06: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d2f09: test eax, eax
        if (!R.zf) { pc = 0x5d2f1b; continue; } // 5d2f0b: jne 0x5d2f1b
        pc = 0x5d2f0d; continue;
      case 0x5d2f0d:
        R.push(0x800000); // 5d2f0d: push 0x800000
        R.ecx = ((R.esi >>> 0)) | 0; // 5d2f12: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5d2f14: call 0x8674e0
        pc = 0x5d2f5d; continue; // 5d2f19: jmp 0x5d2f5d
      case 0x5d2f1b:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 5d2f1b: mov ecx, dword ptr [0xde1f54]
        R.push(0x0); // 5d2f21: push 0
        R.push((R.ebp >>> 0)); // 5d2f23: push ebp
        R.call(0x8cca10, { n: 2, thisEcx: true, calleeClean: true }); // 5d2f24: call 0x8cca10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d2f29: test eax, eax
        if (!R.zf) { pc = 0x5d2f5d; continue; } // 5d2f2b: jne 0x5d2f5d
        pc = 0x5d2f2d; continue;
      case 0x5d2f2d:
        R.push(0x800000); // 5d2f2d: push 0x800000
        R.ecx = ((R.esi >>> 0)) | 0; // 5d2f32: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5d2f34: call 0x8674e0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d2f39: mov al, byte ptr [esi + 0x44]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d2f3c: movsx ecx, al
        R.ecx = (R.add((R.ecx >>> 0), 0xf, 32)) | 0; // 5d2f3f: add ecx, 0xf
        R.sub((R.ecx >>> 0), 0x64, 32); // 5d2f42: cmp ecx, 0x64
        if (R.cLE) { pc = 0x5d2f4d; continue; } // 5d2f45: jle 0x5d2f4d
        pc = 0x5d2f47; continue;
      case 0x5d2f47:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x64); // 5d2f47: mov byte ptr [esi + 0x44], 0x64
        pc = 0x5d2f5d; continue; // 5d2f4b: jmp 0x5d2f5d
      case 0x5d2f4d:
        R.sub((R.ecx >>> 0), 0xffffff9c, 32); // 5d2f4d: cmp ecx, -0x64
        if (!R.cL) { pc = 0x5d2f58; continue; } // 5d2f50: jge 0x5d2f58
        pc = 0x5d2f52; continue;
      case 0x5d2f52:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x9c); // 5d2f52: mov byte ptr [esi + 0x44], 0x9c
        pc = 0x5d2f5d; continue; // 5d2f56: jmp 0x5d2f5d
      case 0x5d2f58:
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xf, 8)) & 0xff) << 0)) | 0; // 5d2f58: add al, 0xf
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d2f5a: mov byte ptr [esi + 0x44], al
        pc = 0x5d2f5d; continue;
      case 0x5d2f5d:
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 5d2f5d: mov eax, dword ptr [esi + 0x45]
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 5d2f60: test ah, 0x40
        if (R.zf) { pc = 0x5d2f8f; continue; } // 5d2f63: je 0x5d2f8f
        pc = 0x5d2f65; continue;
      case 0x5d2f65:
        R.eax = (((R.m.u8(((R.ebp + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d2f65: movsx eax, byte ptr [ebp + 0x5b]
        R.edx = (((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d2f69: movsx edx, byte ptr [ebp + 0x59]
        R.ecx = (0x64) | 0; // 5d2f6d: mov ecx, 0x64
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d2f72: sub ecx, eax
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5d2f74: sub ecx, edx
        R.push((R.ecx >>> 0)); // 5d2f76: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d2f77: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d2f7c: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d2f7f: test eax, eax
        if (!R.zf) { pc = 0x5d2f8f; continue; } // 5d2f81: jne 0x5d2f8f
        pc = 0x5d2f83; continue;
      case 0x5d2f83:
        R.push(0x4000); // 5d2f83: push 0x4000
        R.ecx = ((R.esi >>> 0)) | 0; // 5d2f88: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5d2f8a: call 0x8674e0
        pc = 0x5d2f8f; continue;
      case 0x5d2f8f:
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 5d2f8f: mov eax, dword ptr [esi + 0x45]
        R.logic(((R.eax >>> 8) & 0xff) & 0x80, 8); // 5d2f92: test ah, 0x80
        if (R.zf) { pc = 0x5d2fb3; continue; } // 5d2f95: je 0x5d2fb3
        pc = 0x5d2f97; continue;
      case 0x5d2f97:
        R.ecx = (R.m.u32(((0xde1f44) | 0) >>> 0)) | 0; // 5d2f97: mov ecx, dword ptr [0xde1f44]
        R.push((R.ebp >>> 0)); // 5d2f9d: push ebp
        R.call(0x8b4db0, { n: 1, thisEcx: true, calleeClean: true }); // 5d2f9e: call 0x8b4db0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d2fa3: test eax, eax
        if (!R.zf) { pc = 0x5d2fb3; continue; } // 5d2fa5: jne 0x5d2fb3
        pc = 0x5d2fa7; continue;
      case 0x5d2fa7:
        R.push(0x8000); // 5d2fa7: push 0x8000
        R.ecx = ((R.esi >>> 0)) | 0; // 5d2fac: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5d2fae: call 0x8674e0
        pc = 0x5d2fb3; continue;
      case 0x5d2fb3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d2fb3: mov al, byte ptr [esi + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 5d2fb6: and al, 0xf
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 5d2fb8: cmp al, 0xa
        if (!R.cL) { pc = 0x5d304e; continue; } // 5d2fba: jge 0x5d304e
        pc = 0x5d2fc0; continue;
      case 0x5d2fc0:
        R.ecx = (((R.m.u8(((R.ebp + 0x56) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d2fc0: movsx ecx, byte ptr [ebp + 0x56]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 5d2fc4: mov dword ptr [esp + 0x14], ecx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d2fc8: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 3.5; // 5d2fcc: fmul qword ptr [0x968e38]
        R.st[0] = 100.0 - R.st[0]; // 5d2fd2: fsubr qword ptr [0x9688a8]
        R.ftol(); // 5d2fd8: call 0x945640
        R.push((R.eax >>> 0)); // 5d2fdd: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d2fde: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d2fe3: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d2fe6: test eax, eax
        if (!R.zf) { pc = 0x5d304e; continue; } // 5d2fe8: jne 0x5d304e
        pc = 0x5d2fea; continue;
      case 0x5d2fea:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d2fea: mov al, byte ptr [esi + 0x4f]
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5d2fed: mov dl, al
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 5d2fef: and dl, 0xf
        R.sub(((R.edx >>> 0) & 0xff), 0xa, 8); // 5d2ff2: cmp dl, 0xa
        if (!R.cf) { pc = 0x5d3005; continue; } // 5d2ff5: jae 0x5d3005
        pc = 0x5d2ff7; continue;
      case 0x5d2ff7:
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5d2ff7: mov cl, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5d2ff9: inc cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d2ffb: xor cl, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 5d2ffd: and cl, 0xf
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d3000: xor cl, al
        R.m.w8(((R.esi + 0x4f) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5d3002: mov byte ptr [esi + 0x4f], cl
        pc = 0x5d3005; continue;
      case 0x5d3005:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d3005: mov al, byte ptr [esi + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 5d3008: and al, 0xf
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5d300a: cmp al, 1
        if (!R.zf) { pc = 0x5d302a; continue; } // 5d300c: jne 0x5d302a
        pc = 0x5d300e; continue;
      case 0x5d300e:
        R.edx = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 5d300e: mov edx, dword ptr [edi + 0x53]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 5d3011: mov ecx, dword ptr [0xb74350]
        R.push(0x1); // 5d3017: push 1
        R.push(0x1); // 5d3019: push 1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x77) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d301b: mov al, byte ptr [edx + 0x77]
        R.push((R.eax >>> 0)); // 5d301e: push eax
        R.push((R.ebp >>> 0)); // 5d301f: push ebp
        R.call(0x7c6a30, { n: 4, thisEcx: true, calleeClean: true }); // 5d3020: call 0x7c6a30
        pc = 0x5d352d; continue; // 5d3025: jmp 0x5d352d
      case 0x5d302a:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 5d302a: cmp al, 0xa
        if (!R.cLE) { pc = 0x5d352d; continue; } // 5d302c: jg 0x5d352d
        pc = 0x5d3032; continue;
      case 0x5d3032:
        R.ecx = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 5d3032: mov ecx, dword ptr [edi + 0x53]
        R.push(0x1); // 5d3035: push 1
        R.push(0x1); // 5d3037: push 1
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x77) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d3039: mov dl, byte ptr [ecx + 0x77]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 5d303c: mov ecx, dword ptr [0xb74350]
        R.push((R.edx >>> 0)); // 5d3042: push edx
        R.push((R.ebp >>> 0)); // 5d3043: push ebp
        R.call(0x7c6ca0, { n: 4, thisEcx: true, calleeClean: true }); // 5d3044: call 0x7c6ca0
        pc = 0x5d352d; continue; // 5d3049: jmp 0x5d352d
      case 0x5d304e:
        R.eax = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 5d304e: mov eax, dword ptr [edi + 0x53]
        R.ecx = (R.m.u32(((R.ebp + 0x1a) | 0) >>> 0)) | 0; // 5d3051: mov ecx, dword ptr [ebp + 0x1a]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5d3054: cmp eax, ecx
        if (R.zf) { pc = 0x5d352d; continue; } // 5d3056: je 0x5d352d
        pc = 0x5d305c; continue;
      case 0x5d305c:
        R.sub((R.eax >>> 0), R.m.u32(((R.ebp + 0x1e) | 0) >>> 0), 32); // 5d305c: cmp eax, dword ptr [ebp + 0x1e]
        if (R.zf) { pc = 0x5d352d; continue; } // 5d305f: je 0x5d352d
        pc = 0x5d3065; continue;
      case 0x5d3065:
        R.sub(R.m.u8(((R.ebp + 0x56) | 0) >>> 0), 0xa, 8); // 5d3065: cmp byte ptr [ebp + 0x56], 0xa
        if (!R.cL) { pc = 0x5d352d; continue; } // 5d3069: jge 0x5d352d
        pc = 0x5d306f; continue;
      case 0x5d306f:
        R.push(0x1e); // 5d306f: push 0x1e
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d3071: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d3076: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d3079: test eax, eax
        if (!R.zf) { pc = 0x5d352d; continue; } // 5d307b: jne 0x5d352d
        pc = 0x5d3081; continue;
      case 0x5d3081:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x27) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d3081: mov cx, word ptr [esi + 0x27]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d3085: mov ax, word ptr [0xae2c92]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x25) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d308b: mov dx, word ptr [esi + 0x25]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 5d308f: and ecx, 0xffff
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5d3095: sub eax, ecx
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d3097: movsx edx, dx
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5d309a: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 5d309d: lea eax, [eax + ecx*8]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 5d30a0: lea ecx, [eax + eax*4]
        R.eax = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d30a3: movsx eax, word ptr [0xae2c90]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5d30aa: sub ecx, edx
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5d30ac: mov edx, dword ptr [esp + 0x40]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d30b0: add ecx, eax
        R.sub(R.m.u16(((R.edx + 0xd) | 0) >>> 0), 0x1b58, 16); // 5d30b2: cmp word ptr [edx + 0xd], 0x1b58
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ecx >>> 0)); // 5d30b8: mov dword ptr [esp + 0x30], ecx
        if (R.cLE) { pc = 0x5d30d2; continue; } // 5d30bc: jle 0x5d30d2
        pc = 0x5d30be; continue;
      case 0x5d30be:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5d30be: mov eax, dword ptr [esp + 0x1c]
        R.edi = (R.m.u32(((R.ebp + 0x1a) | 0) >>> 0)) | 0; // 5d30c2: mov edi, dword ptr [ebp + 0x1a]
        R.edx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 5d30c5: mov edx, dword ptr [eax + 0x53]
        R.eax = (R.m.u32(((R.edx + 0x71) | 0) >>> 0)) | 0; // 5d30c8: mov eax, dword ptr [edx + 0x71]
        R.edx = (R.m.u32(((R.edi + 0x71) | 0) >>> 0)) | 0; // 5d30cb: mov edx, dword ptr [edi + 0x71]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5d30ce: cmp eax, edx
        if (R.zf) { pc = 0x5d30e7; continue; } // 5d30d0: je 0x5d30e7
        pc = 0x5d30d2; continue;
      case 0x5d30d2:
        R.edi = (R.m.u32(((R.ebp + 0x1a) | 0) >>> 0)) | 0; // 5d30d2: mov edi, dword ptr [ebp + 0x1a]
        R.eax = (R.m.u32(((R.edi + 0x71) | 0) >>> 0)) | 0; // 5d30d5: mov eax, dword ptr [edi + 0x71]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d30d8: test eax, eax
        if (R.zf) { pc = 0x5d30f4; continue; } // 5d30da: je 0x5d30f4
        pc = 0x5d30dc; continue;
      case 0x5d30dc:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5d30dc: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 5d30de: mov eax, dword ptr [0x9cfa10]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5d30e3: cmp edx, eax
        if (R.zf) { pc = 0x5d30f4; continue; } // 5d30e5: je 0x5d30f4
        pc = 0x5d30e7; continue;
      case 0x5d30e7:
        R.eax = ((R.ecx >>> 0)) | 0; // 5d30e7: mov eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 5d30e9: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5d30ea: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 5d30ec: sar eax, 1
        R.ecx = ((R.eax >>> 0)) | 0; // 5d30ee: mov ecx, eax
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ecx >>> 0)); // 5d30f0: mov dword ptr [esp + 0x30], ecx
        pc = 0x5d30f4; continue;
      case 0x5d30f4:
        R.eax = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 5d30f4: mov eax, dword ptr [esp + 0x5c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d30f8: test eax, eax
        if (R.zf) { pc = 0x5d3116; continue; } // 5d30fa: je 0x5d3116
        pc = 0x5d30fc; continue;
      case 0x5d30fc:
        R.sub(R.m.u32(((R.eax + 0x1a) | 0) >>> 0), (R.edi >>> 0), 32); // 5d30fc: cmp dword ptr [eax + 0x1a], edi
        if (!R.zf) { pc = 0x5d3116; continue; } // 5d30ff: jne 0x5d3116
        pc = 0x5d3101; continue;
      case 0x5d3101:
        R.fpush(R.m.s32(((R.esp + 0x30) | 0) >>> 0)); // 5d3101: fild dword ptr [esp + 0x30]
        R.st[0] = R.st[0] * 0.8; // 5d3105: fmul qword ptr [0x9689b0]
        R.ftol(); // 5d310b: call 0x945640
        R.ecx = ((R.eax >>> 0)) | 0; // 5d3110: mov ecx, eax
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ecx >>> 0)); // 5d3112: mov dword ptr [esp + 0x30], ecx
        pc = 0x5d3116; continue;
      case 0x5d3116:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5d3116: mov eax, dword ptr [esp + 0x1c]
        R.edx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 5d311a: mov edx, dword ptr [eax + 0x53]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x75) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d311d: mov al, byte ptr [edi + 0x75]
        R.sub(((R.eax >>> 0) & 0xff), R.m.u8(((R.edx + 0x75) | 0) >>> 0), 8); // 5d3120: cmp al, byte ptr [edx + 0x75]
        if (R.zf) { pc = 0x5d31ce; continue; } // 5d3123: je 0x5d31ce
        pc = 0x5d3129; continue;
      case 0x5d3129:
        R.edx = (((R.m.u8(((R.ebp + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d3129: movsx edx, byte ptr [ebp + 0x5b]
        R.eax = (((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d312d: movsx eax, byte ptr [ebp + 0x59]
        R.edi = (((R.m.u8(((R.ebp + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d3131: movsx edi, byte ptr [ebp + 0x18]
        R.eax = (((R.edx + R.eax + 0x10) | 0)) | 0; // 5d3135: lea eax, [edx + eax + 0x10]
        R.ebx = (0xc8) | 0; // 5d3139: mov ebx, 0xc8
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 5d313e: lea edx, [eax + eax*2]
        R.edx = (((R.eax + R.edx * 8) | 0)) | 0; // 5d3141: lea edx, [eax + edx*8]
        R.eax = (((R.m.u8(((R.ebp + 0x56) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d3144: movsx eax, byte ptr [ebp + 0x56]
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 5d3148: sub eax, edi
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 5d314a: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 5d314d: shl eax, 2
        R.edi = (((R.eax + R.edx * 2) | 0)) | 0; // 5d3150: lea edi, [eax + edx*2]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5d3153: mov eax, dword ptr [ebp]
        R.edx = R.eax < 0 ? -1 : 0; // 5d3156: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ebx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5d3157: idiv ebx
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 5d3159: add edi, edx
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 5d315b: cmp ecx, edi
        if (R.cLE) { pc = 0x5d31ce; continue; } // 5d315d: jle 0x5d31ce
        pc = 0x5d315f; continue;
      case 0x5d315f:
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 5d315f: mov eax, dword ptr [esi + 0x45]
        R.logic((R.eax >>> 0) & 0x20000, 32); // 5d3162: test eax, 0x20000
        if (!R.zf) { pc = 0x5d352d; continue; } // 5d3167: jne 0x5d352d
        pc = 0x5d316d; continue;
      case 0x5d316d:
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 5d316d: test al, 0x20
        if (!R.zf) { pc = 0x5d352d; continue; } // 5d316f: jne 0x5d352d
        pc = 0x5d3175; continue;
      case 0x5d3175:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d3175: mov al, byte ptr [esi + 0x44]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d3178: movsx ecx, al
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffffb, 32)) | 0; // 5d317b: add ecx, -5
        R.sub((R.ecx >>> 0), 0x64, 32); // 5d317e: cmp ecx, 0x64
        if (R.cLE) { pc = 0x5d319a; continue; } // 5d3181: jle 0x5d319a
        pc = 0x5d3183; continue;
      case 0x5d3183:
        R.push(0x0); // 5d3183: push 0
        R.push(0x20000); // 5d3185: push 0x20000
        R.ecx = ((R.esi >>> 0)) | 0; // 5d318a: mov ecx, esi
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x64); // 5d318c: mov byte ptr [esi + 0x44], 0x64
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 5d3190: call 0x867700
        pc = 0x5d352d; continue; // 5d3195: jmp 0x5d352d
      case 0x5d319a:
        R.sub((R.ecx >>> 0), 0xffffff9c, 32); // 5d319a: cmp ecx, -0x64
        if (!R.cL) { pc = 0x5d31b6; continue; } // 5d319d: jge 0x5d31b6
        pc = 0x5d319f; continue;
      case 0x5d319f:
        R.push(0x0); // 5d319f: push 0
        R.push(0x20000); // 5d31a1: push 0x20000
        R.ecx = ((R.esi >>> 0)) | 0; // 5d31a6: mov ecx, esi
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x9c); // 5d31a8: mov byte ptr [esi + 0x44], 0x9c
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 5d31ac: call 0x867700
        pc = 0x5d352d; continue; // 5d31b1: jmp 0x5d352d
      case 0x5d31b6:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 5d31b6: sub al, 5
        R.push(0x0); // 5d31b8: push 0
        R.push(0x20000); // 5d31ba: push 0x20000
        R.ecx = ((R.esi >>> 0)) | 0; // 5d31bf: mov ecx, esi
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d31c1: mov byte ptr [esi + 0x44], al
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 5d31c4: call 0x867700
        pc = 0x5d352d; continue; // 5d31c9: jmp 0x5d352d
      case 0x5d31ce:
        R.sub((R.ecx >>> 0), 0x32, 32); // 5d31ce: cmp ecx, 0x32
        if (R.cLE) { pc = 0x5d332a; continue; } // 5d31d1: jle 0x5d332a
        pc = 0x5d31d7; continue;
      case 0x5d31d7:
        R.sub((R.ecx >>> 0), 0x1f4, 32); // 5d31d7: cmp ecx, 0x1f4
        if (!R.cL) { pc = 0x5d332a; continue; } // 5d31dd: jge 0x5d332a
        pc = 0x5d31e3; continue;
      case 0x5d31e3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d31e3: mov al, byte ptr [esi + 0x4f]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d31e6: mov cl, byte ptr [esi + 0x44]
        R.eax = (R.logic((R.eax >>> 0) & 0xf, 32)) | 0; // 5d31e9: and eax, 0xf
        R.edx = ((R.eax >>> 0)) | 0; // 5d31ec: mov edx, eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 5d31ee: imul edx, eax
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt(15); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 5d31f1: imul edx, edx, 0xf
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d31f4: movsx eax, cl
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 5d31f7: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d31fb: fild dword ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5d31ff: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d3203: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.5; // 5d3207: fmul qword ptr [0x968940]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 5d320d: faddp st(1)
        R.st[0] = R.st[0] - R.m.s32(((R.esp + 0x30) | 0) >>> 0); // 5d320f: fisub dword ptr [esp + 0x30]
        R.fcom(R.st[0], -150.0); R.fpop(); // 5d3213: fcomp qword ptr [0x96afd0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d3219: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d321b: test ah, 1
        if (R.zf) { pc = 0x5d332a; continue; } // 5d321e: je 0x5d332a
        pc = 0x5d3224; continue;
      case 0x5d3224:
        R.logic(R.m.u8(((R.esi + 0x45) | 0) >>> 0) & 0x20, 8); // 5d3224: test byte ptr [esi + 0x45], 0x20
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d3228: movsx eax, cl
        if (!R.zf) { pc = 0x5d3278; continue; } // 5d322b: jne 0x5d3278
        pc = 0x5d322d; continue;
      case 0x5d322d:
        R.eax = (R.add((R.eax >>> 0), 0xffffffce, 32)) | 0; // 5d322d: add eax, -0x32
        R.sub((R.eax >>> 0), 0x64, 32); // 5d3230: cmp eax, 0x64
        if (R.cLE) { pc = 0x5d3249; continue; } // 5d3233: jle 0x5d3249
        pc = 0x5d3235; continue;
      case 0x5d3235:
        R.push(0x0); // 5d3235: push 0
        R.push(0x20); // 5d3237: push 0x20
        R.ecx = ((R.esi >>> 0)) | 0; // 5d3239: mov ecx, esi
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x64); // 5d323b: mov byte ptr [esi + 0x44], 0x64
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 5d323f: call 0x867700
        pc = 0x5d352d; continue; // 5d3244: jmp 0x5d352d
      case 0x5d3249:
        R.sub((R.eax >>> 0), 0xffffff9c, 32); // 5d3249: cmp eax, -0x64
        if (!R.cL) { pc = 0x5d3262; continue; } // 5d324c: jge 0x5d3262
        pc = 0x5d324e; continue;
      case 0x5d324e:
        R.push(0x0); // 5d324e: push 0
        R.push(0x20); // 5d3250: push 0x20
        R.ecx = ((R.esi >>> 0)) | 0; // 5d3252: mov ecx, esi
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x9c); // 5d3254: mov byte ptr [esi + 0x44], 0x9c
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 5d3258: call 0x867700
        pc = 0x5d352d; continue; // 5d325d: jmp 0x5d352d
      case 0x5d3262:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), 0x32, 8)) & 0xff) << 0)) | 0; // 5d3262: sub cl, 0x32
        R.push(0x0); // 5d3265: push 0
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5d3267: mov byte ptr [esi + 0x44], cl
        R.push(0x20); // 5d326a: push 0x20
        R.ecx = ((R.esi >>> 0)) | 0; // 5d326c: mov ecx, esi
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 5d326e: call 0x867700
        pc = 0x5d352d; continue; // 5d3273: jmp 0x5d352d
      case 0x5d3278:
        R.eax = (R.add((R.eax >>> 0), 0xfffffff6, 32)) | 0; // 5d3278: add eax, -0xa
        R.sub((R.eax >>> 0), 0x64, 32); // 5d327b: cmp eax, 0x64
        if (R.cLE) { pc = 0x5d3286; continue; } // 5d327e: jle 0x5d3286
        pc = 0x5d3280; continue;
      case 0x5d3280:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x64); // 5d3280: mov byte ptr [esi + 0x44], 0x64
        pc = 0x5d3297; continue; // 5d3284: jmp 0x5d3297
      case 0x5d3286:
        R.sub((R.eax >>> 0), 0xffffff9c, 32); // 5d3286: cmp eax, -0x64
        if (!R.cL) { pc = 0x5d3291; continue; } // 5d3289: jge 0x5d3291
        pc = 0x5d328b; continue;
      case 0x5d328b:
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x9c); // 5d328b: mov byte ptr [esi + 0x44], 0x9c
        pc = 0x5d3297; continue; // 5d328f: jmp 0x5d3297
      case 0x5d3291:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8)) & 0xff) << 0)) | 0; // 5d3291: sub cl, 0xa
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5d3294: mov byte ptr [esi + 0x44], cl
        pc = 0x5d3297; continue;
      case 0x5d3297:
        R.ecx = (R.m.u32(((0xad9c6c) | 0) >>> 0)) | 0; // 5d3297: mov ecx, dword ptr [0xad9c6c]
        R.push(0x0); // 5d329d: push 0
        R.push((R.ebp >>> 0)); // 5d329f: push ebp
        R.call(0x418f60, { n: 2, thisEcx: true, calleeClean: true }); // 5d32a0: call 0x418f60
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d32a5: test al, al
        if (!R.zf) { pc = 0x5d352d; continue; } // 5d32a7: jne 0x5d352d
        pc = 0x5d32ad; continue;
      case 0x5d32ad:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 5d32ad: mov ecx, dword ptr [0xde1f54]
        R.push(0x0); // 5d32b3: push 0
        R.push((R.ebp >>> 0)); // 5d32b5: push ebp
        R.call(0x8cca10, { n: 2, thisEcx: true, calleeClean: true }); // 5d32b6: call 0x8cca10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d32bb: test eax, eax
        if (!R.zf) { pc = 0x5d352d; continue; } // 5d32bd: jne 0x5d352d
        pc = 0x5d32c3; continue;
      case 0x5d32c3:
        R.sub(R.m.u8(((R.ebp + 0x59) | 0) >>> 0), 0x5, 8); // 5d32c3: cmp byte ptr [ebp + 0x59], 5
        if (!R.cL) { pc = 0x5d352d; continue; } // 5d32c7: jge 0x5d352d
        pc = 0x5d32cd; continue;
      case 0x5d32cd:
        R.push(0xc); // 5d32cd: push 0xc
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d32cf: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d32d4: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d32d7: test eax, eax
        if (!R.zf) { pc = 0x5d352d; continue; } // 5d32d9: jne 0x5d352d
        pc = 0x5d32df; continue;
      case 0x5d32df:
        R.ecx = (((R.m.u8(((R.ebp + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d32df: movsx ecx, byte ptr [ebp + 0x5a]
        R.push((R.ecx >>> 0)); // 5d32e3: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d32e4: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d32e9: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d32ec: test eax, eax
        if (!R.zf) { pc = 0x5d352d; continue; } // 5d32ee: jne 0x5d352d
        pc = 0x5d32f4; continue;
      case 0x5d32f4:
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5d32f4: mov eax, dword ptr [ebp + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d32f7: test eax, eax
        if (R.zf) { pc = 0x5d352d; continue; } // 5d32f9: je 0x5d352d
        pc = 0x5d32ff; continue;
      case 0x5d32ff:
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), 0xcb2, 16); // 5d32ff: cmp word ptr [eax + 0xb], 0xcb2
        if (R.cLE) { pc = 0x5d352d; continue; } // 5d3305: jle 0x5d352d
        pc = 0x5d330b; continue;
      case 0x5d330b:
        R.sub(R.m.u8(((R.esi + 0x44) | 0) >>> 0), 0xce, 8); // 5d330b: cmp byte ptr [esi + 0x44], 0xce
        if (!R.cL) { pc = 0x5d352d; continue; } // 5d330f: jge 0x5d352d
        pc = 0x5d3315; continue;
      case 0x5d3315:
        R.ecx = (R.m.u32(((0xad9c6c) | 0) >>> 0)) | 0; // 5d3315: mov ecx, dword ptr [0xad9c6c]
        R.push(0x0); // 5d331b: push 0
        R.push(0x0); // 5d331d: push 0
        R.push((R.ebp >>> 0)); // 5d331f: push ebp
        R.call(0x419840, { n: 3, thisEcx: true, calleeClean: true }); // 5d3320: call 0x419840
        pc = 0x5d352d; continue; // 5d3325: jmp 0x5d352d
      case 0x5d332a:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d332a: mov dl, byte ptr [esi + 0x4f]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 5d332d: and dl, 0xf
        R.sub(((R.edx >>> 0) & 0xff), 0x4, 8); // 5d3330: cmp dl, 4
        if (R.cL) { pc = 0x5d352d; continue; } // 5d3333: jl 0x5d352d
        pc = 0x5d3339; continue;
      case 0x5d3339:
        R.logic(R.m.u8(((R.esi + 0x45) | 0) >>> 0) & 0x20, 8); // 5d3339: test byte ptr [esi + 0x45], 0x20
        if (R.zf) { pc = 0x5d352d; continue; } // 5d333d: je 0x5d352d
        pc = 0x5d3343; continue;
      case 0x5d3343:
        R.ecx = (R.m.u32(((0xad9c6c) | 0) >>> 0)) | 0; // 5d3343: mov ecx, dword ptr [0xad9c6c]
        R.push(0x0); // 5d3349: push 0
        R.push((R.ebp >>> 0)); // 5d334b: push ebp
        R.call(0x418f60, { n: 2, thisEcx: true, calleeClean: true }); // 5d334c: call 0x418f60
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d3351: test al, al
        if (!R.zf) { pc = 0x5d352d; continue; } // 5d3353: jne 0x5d352d
        pc = 0x5d3359; continue;
      case 0x5d3359:
        R.push(0x20); // 5d3359: push 0x20
        R.ecx = ((R.esi >>> 0)) | 0; // 5d335b: mov ecx, esi
        R.call(0x8674e0, { n: 1, thisEcx: true, calleeClean: true }); // 5d335d: call 0x8674e0
        pc = 0x5d352d; continue; // 5d3362: jmp 0x5d352d
      case 0x5d3367:
        R.sub(R.m.u32(((R.ebp + 0x69) | 0) >>> 0), (R.ebx >>> 0), 32); // 5d3367: cmp dword ptr [ebp + 0x69], ebx
        if (R.zf) { pc = 0x5d352d; continue; } // 5d336a: je 0x5d352d
        pc = 0x5d3370; continue;
      case 0x5d3370:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5d3370: test esi, esi
        if (R.zf) { pc = 0x5d340f; continue; } // 5d3372: je 0x5d340f
        pc = 0x5d3378; continue;
      case 0x5d3378:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d3378: mov al, byte ptr [esi + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 5d337b: and al, 0xf
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 5d337d: cmp al, 0xa
        if (!R.cL) { pc = 0x5d340f; continue; } // 5d337f: jge 0x5d340f
        pc = 0x5d3385; continue;
      case 0x5d3385:
        R.ecx = (((R.m.u8(((R.ebp + 0x56) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d3385: movsx ecx, byte ptr [ebp + 0x56]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 5d3389: mov dword ptr [esp + 0x14], ecx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d338d: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 3.5; // 5d3391: fmul qword ptr [0x968e38]
        R.st[0] = 100.0 - R.st[0]; // 5d3397: fsubr qword ptr [0x9688a8]
        R.ftol(); // 5d339d: call 0x945640
        R.push((R.eax >>> 0)); // 5d33a2: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d33a3: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d33a8: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d33ab: test eax, eax
        if (!R.zf) { pc = 0x5d340f; continue; } // 5d33ad: jne 0x5d340f
        pc = 0x5d33af; continue;
      case 0x5d33af:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d33af: mov al, byte ptr [esi + 0x4f]
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5d33b2: mov dl, al
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 5d33b4: and dl, 0xf
        R.sub(((R.edx >>> 0) & 0xff), 0xa, 8); // 5d33b7: cmp dl, 0xa
        if (!R.cf) { pc = 0x5d33ca; continue; } // 5d33ba: jae 0x5d33ca
        pc = 0x5d33bc; continue;
      case 0x5d33bc:
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5d33bc: mov cl, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5d33be: inc cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d33c0: xor cl, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 5d33c2: and cl, 0xf
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d33c5: xor cl, al
        R.m.w8(((R.esi + 0x4f) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5d33c7: mov byte ptr [esi + 0x4f], cl
        pc = 0x5d33ca; continue;
      case 0x5d33ca:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d33ca: mov al, byte ptr [esi + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 5d33cd: and al, 0xf
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5d33cf: cmp al, 1
        if (!R.zf) { pc = 0x5d33f0; continue; } // 5d33d1: jne 0x5d33f0
        pc = 0x5d33d3; continue;
      case 0x5d33d3:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5d33d3: mov edx, dword ptr [esp + 0x1c]
        R.push(0x1); // 5d33d7: push 1
        R.push(0x1); // 5d33d9: push 1
        R.eax = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 5d33db: mov eax, dword ptr [edx + 0x53]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x77) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d33de: mov cl, byte ptr [eax + 0x77]
        R.push((R.ecx >>> 0)); // 5d33e1: push ecx
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 5d33e2: mov ecx, dword ptr [0xb74350]
        R.push((R.ebp >>> 0)); // 5d33e8: push ebp
        R.call(0x7c6a30, { n: 4, thisEcx: true, calleeClean: true }); // 5d33e9: call 0x7c6a30
        pc = 0x5d340f; continue; // 5d33ee: jmp 0x5d340f
      case 0x5d33f0:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 5d33f0: cmp al, 0xa
        if (!R.cLE) { pc = 0x5d340f; continue; } // 5d33f2: jg 0x5d340f
        pc = 0x5d33f4; continue;
      case 0x5d33f4:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5d33f4: mov edx, dword ptr [esp + 0x1c]
        R.push(0x1); // 5d33f8: push 1
        R.push(0x1); // 5d33fa: push 1
        R.eax = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 5d33fc: mov eax, dword ptr [edx + 0x53]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x77) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d33ff: mov cl, byte ptr [eax + 0x77]
        R.push((R.ecx >>> 0)); // 5d3402: push ecx
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 5d3403: mov ecx, dword ptr [0xb74350]
        R.push((R.ebp >>> 0)); // 5d3409: push ebp
        R.call(0x7c6ca0, { n: 4, thisEcx: true, calleeClean: true }); // 5d340a: call 0x7c6ca0
        pc = 0x5d340f; continue;
      case 0x5d340f:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5d340f: mov eax, dword ptr [esp + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d3413: test eax, eax
        if (R.zf) { pc = 0x5d3539; continue; } // 5d3415: je 0x5d3539
        pc = 0x5d341b; continue;
      case 0x5d341b:
        R.sub(R.m.u8(((R.ebp + 0x3d) | 0) >>> 0), 0x5, 8); // 5d341b: cmp byte ptr [ebp + 0x3d], 5
        if (R.zf) { pc = 0x5d352d; continue; } // 5d341f: je 0x5d352d
        pc = 0x5d3425; continue;
      case 0x5d3425:
        R.ebx = (R.m.u32(((R.ebp + 0x69) | 0) >>> 0)) | 0; // 5d3425: mov ebx, dword ptr [ebp + 0x69]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5d3428: mov ecx, dword ptr [esp + 0x1c]
        R.eax = (((R.m.u16(((R.ebx + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d342c: movsx eax, word ptr [ebx + 4]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 5d3430: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 5d3433: lea eax, [eax + edx*8]
        R.edx = (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d3436: movsx edx, word ptr [ecx + 0x80]
        R.ecx = (((R.m.u16(((R.ebx + 0xa) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d343d: movsx ecx, word ptr [ebx + 0xa]
        R.eax = (((R.edx + R.eax * 2) | 0)) | 0; // 5d3441: lea eax, [edx + eax*2]
        R.edx = R.eax < 0 ? -1 : 0; // 5d3444: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5d3445: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 5d3447: sar eax, 1
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d3449: movsx eax, ax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5d344c: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d3450: fild dword ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 5d3454: mov dword ptr [esp + 0x14], ecx
        R.st[0] = R.st[0] * 0.05; // 5d3458: fmul qword ptr [0x967888]
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d345e: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.95; // 5d3462: fmul qword ptr [0x9689d0]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 5d3468: faddp st(1)
        R.ftol(); // 5d346a: call 0x945640
        R.m.w16(((R.ebx + 0xa) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5d346f: mov word ptr [ebx + 0xa], ax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d3473: mov al, byte ptr [ebp + 0x18]
        R.sub(((R.eax >>> 0) & 0xff), 0x28, 8); // 5d3476: cmp al, 0x28
        if (!R.cL) { pc = 0x5d34e1; continue; } // 5d3478: jge 0x5d34e1
        pc = 0x5d347a; continue;
      case 0x5d347a:
        R.push(0x4); // 5d347a: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d347c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d3481: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d3484: test eax, eax
        if (R.zf) { pc = 0x5d34ae; continue; } // 5d3486: je 0x5d34ae
        pc = 0x5d3488; continue;
      case 0x5d3488:
        R.push(0x3); // 5d3488: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d348a: call 0x90cfc0
        R.edx = (R.m.u32(((R.ebp + 0x69) | 0) >>> 0)) | 0; // 5d348f: mov edx, dword ptr [ebp + 0x69]
        R.push(0x6); // 5d3492: push 6
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.edx + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d3494: mov di, word ptr [edx + 4]
        R.edi = ((R.edi & 0xffff0000) | (((R.sub(((R.edi >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 5d3498: sub di, ax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d349b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d34a0: add esp, 8
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 5d34a3: add edi, eax
        R.eax = (R.m.u32(((R.ebp + 0x69) | 0) >>> 0)) | 0; // 5d34a5: mov eax, dword ptr [ebp + 0x69]
        R.m.w16(((R.eax + 0x4) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 5d34a8: mov word ptr [eax + 4], di
        pc = 0x5d34d2; continue; // 5d34ac: jmp 0x5d34d2
      case 0x5d34ae:
        R.push(0x6); // 5d34ae: push 6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d34b0: call 0x90cfc0
        R.ecx = (R.m.u32(((R.ebp + 0x69) | 0) >>> 0)) | 0; // 5d34b5: mov ecx, dword ptr [ebp + 0x69]
        R.push(0x6); // 5d34b8: push 6
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.ecx + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d34ba: mov di, word ptr [ecx + 4]
        R.edi = ((R.edi & 0xffff0000) | (((R.sub(((R.edi >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 5d34be: sub di, ax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d34c1: call 0x90cfc0
        R.edx = (R.m.u32(((R.ebp + 0x69) | 0) >>> 0)) | 0; // 5d34c6: mov edx, dword ptr [ebp + 0x69]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d34c9: add esp, 8
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 5d34cc: add edi, eax
        R.m.w16(((R.edx + 0x4) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 5d34ce: mov word ptr [edx + 4], di
        pc = 0x5d34d2; continue;
      case 0x5d34d2:
        R.eax = (R.m.u32(((R.ebp + 0x69) | 0) >>> 0)) | 0; // 5d34d2: mov eax, dword ptr [ebp + 0x69]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d34d5: mov cx, word ptr [eax + 6]
        R.sub(R.m.u16(((R.eax + 0x4) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 5d34d9: cmp word ptr [eax + 4], cx
        if (R.cLE) { pc = 0x5d3524; continue; } // 5d34dd: jle 0x5d3524
        pc = 0x5d34df; continue;
      case 0x5d34df:
        pc = 0x5d3520; continue; // 5d34df: jmp 0x5d3520
      case 0x5d34e1:
        R.push(0x14); // 5d34e1: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d34e3: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d34e8: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d34eb: test eax, eax
        if (!R.zf) { pc = 0x5d352d; continue; } // 5d34ed: jne 0x5d352d
        pc = 0x5d34ef; continue;
      case 0x5d34ef:
        R.push(0x6); // 5d34ef: push 6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d34f1: call 0x90cfc0
        R.ecx = (R.m.u32(((R.ebp + 0x69) | 0) >>> 0)) | 0; // 5d34f6: mov ecx, dword ptr [ebp + 0x69]
        R.push(0x6); // 5d34f9: push 6
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.ecx + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d34fb: mov di, word ptr [ecx + 4]
        R.edi = ((R.edi & 0xffff0000) | (((R.sub(((R.edi >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 5d34ff: sub di, ax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d3502: call 0x90cfc0
        R.edx = (R.m.u32(((R.ebp + 0x69) | 0) >>> 0)) | 0; // 5d3507: mov edx, dword ptr [ebp + 0x69]
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 5d350a: add edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d350c: add esp, 8
        R.m.w16(((R.edx + 0x4) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 5d350f: mov word ptr [edx + 4], di
        R.eax = (R.m.u32(((R.ebp + 0x69) | 0) >>> 0)) | 0; // 5d3513: mov eax, dword ptr [ebp + 0x69]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d3516: mov cx, word ptr [eax + 6]
        R.sub(R.m.u16(((R.eax + 0x4) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 5d351a: cmp word ptr [eax + 4], cx
        if (R.cLE) { pc = 0x5d3524; continue; } // 5d351e: jle 0x5d3524
        pc = 0x5d3520; continue;
      case 0x5d3520:
        R.m.w16(((R.eax + 0x4) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5d3520: mov word ptr [eax + 4], cx
        pc = 0x5d3524; continue;
      case 0x5d3524:
        R.push((R.ebp >>> 0)); // 5d3524: push ebp
        R.call(0x539490, { n: 1, thisEcx: false, calleeClean: false }); // 5d3525: call 0x539490
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d352a: add esp, 4
        pc = 0x5d352d; continue;
      case 0x5d352d:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5d352d: mov eax, dword ptr [esp + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d3531: test eax, eax
        if (!R.zf) { pc = 0x5d377a; continue; } // 5d3533: jne 0x5d377a
        pc = 0x5d3539; continue;
      case 0x5d3539:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d3539: mov cx, word ptr [ebp + 0x40]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5d353d: xor eax, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d353f: mov ax, word ptr [0xae2c92]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d3545: mov dx, word ptr [ebp + 0x3e]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 5d3549: and ecx, 0xffff
        R.edi = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5d354f: mov edi, dword ptr [esp + 0x40]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5d3553: sub eax, ecx
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d3555: movsx edx, dx
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5d3558: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 5d355b: lea eax, [eax + ecx*8]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5d355e: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d3560: mov cl, byte ptr [ebp + 0x22]
        R.ebx = (((R.eax + R.eax * 4) | 0)) | 0; // 5d3563: lea ebx, [eax + eax*4]
        R.eax = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d3566: movsx eax, word ptr [0xae2c90]
        R.ebx = (R.sub((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 5d356d: sub ebx, edx
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d356f: add ebx, eax
        R.eax = (((R.ecx + R.ecx + 0x3c) | 0)) | 0; // 5d3571: lea eax, [ecx + ecx + 0x3c]
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5d3575: cmp ebx, eax
        if (R.cLE) { pc = 0x5d377e; continue; } // 5d3577: jle 0x5d377e
        pc = 0x5d357d; continue;
      case 0x5d357d:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5d357d: test edi, edi
        if (R.zf) { pc = 0x5d366f; continue; } // 5d357f: je 0x5d366f
        pc = 0x5d3585; continue;
      case 0x5d3585:
        R.sub((R.ebx >>> 0), 0x20d, 32); // 5d3585: cmp ebx, 0x20d
        if (!R.cL) { pc = 0x5d366f; continue; } // 5d358b: jge 0x5d366f
        pc = 0x5d3591; continue;
      case 0x5d3591:
        R.edx = ((R.ebx >>> 0)) | 0; // 5d3591: mov edx, ebx
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d3593: sub edx, eax
        R.push((R.edx >>> 0)); // 5d3595: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d3596: call 0x90cfc0
        R.push(0x1e); // 5d359b: push 0x1e
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 5d359d: mov dword ptr [esp + 0x34], eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d35a1: call 0x90cfc0
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5d35a6: xor ecx, ecx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d35a8: add esp, 8
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d35ab: mov cl, byte ptr [ebp + 0x22]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5d35ae: cmp ecx, eax
        if (R.cLE) { pc = 0x5d35c0; continue; } // 5d35b0: jle 0x5d35c0
        pc = 0x5d35b2; continue;
      case 0x5d35b2:
        R.eax = (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d35b2: movsx eax, word ptr [esp + 0x2c]
        R.edx = R.eax < 0 ? -1 : 0; // 5d35b7: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5d35b8: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 5d35ba: sar eax, 1
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 5d35bc: mov dword ptr [esp + 0x2c], eax
        pc = 0x5d35c0; continue;
      case 0x5d35c0:
        R.sub(R.m.u16(((R.esp + 0x2c) | 0) >>> 0), 0x0, 16); // 5d35c0: cmp word ptr [esp + 0x2c], 0
        if (R.cLE) { pc = 0x5d366f; continue; } // 5d35c6: jle 0x5d366f
        pc = 0x5d35cc; continue;
      case 0x5d35cc:
        R.edx = (((R.m.u16(((R.edi + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d35cc: movsx edx, word ptr [edi + 5]
        R.eax = (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d35d0: movsx eax, word ptr [esp + 0x2c]
        R.ecx = (((R.m.u16(((R.edi + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d35d5: movsx ecx, word ptr [edi + 0xb]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 5d35d9: mov dword ptr [esp + 0x14], edx
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d35dd: sub ecx, eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d35df: fild dword ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 5d35e3: mov dword ptr [esp + 0x14], ecx
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 5d35e7: mov dword ptr [esp + 0x44], eax
        R.st[0] = R.st[0] * 12.5; // 5d35eb: fmul qword ptr [0x96afc8]
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d35f1: fild dword ptr [esp + 0x14]
        R.m.wf64(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); R.fpop(); // 5d35f5: fstp qword ptr [esp + 0x4c]
        R.fcom(R.st[0], R.f64(((R.esp + 0x4c) | 0))); // 5d35f9: fcom qword ptr [esp + 0x4c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d35fd: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 5d35ff: test ah, 0x41
        if (R.zf) { pc = 0x5d360a; continue; } // 5d3602: je 0x5d360a
        pc = 0x5d3604; continue;
      case 0x5d3604:
        R.fpop(); // 5d3604: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x4c) | 0))); // 5d3606: fld qword ptr [esp + 0x4c]
        pc = 0x5d360a; continue;
      case 0x5d360a:
        R.ftol(); // 5d360a: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 5d360f: mov ecx, dword ptr [esp + 0x44]
        R.m.w16(((R.edi + 0xb) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5d3613: mov word ptr [edi + 0xb], ax
        R.edx = (((R.m.u16(((R.edi + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d3617: movsx edx, word ptr [edi + 5]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 5d361b: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d361f: fild dword ptr [esp + 0x14]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d3623: movsx eax, ax
        R.st[0] = R.st[0] * 12.5; // 5d3626: fmul qword ptr [0x96afc8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5d362c: sub eax, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5d362e: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d3632: fild dword ptr [esp + 0x14]
        R.m.wf64(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); R.fpop(); // 5d3636: fstp qword ptr [esp + 0x4c]
        R.fcom(R.st[0], R.f64(((R.esp + 0x4c) | 0))); // 5d363a: fcom qword ptr [esp + 0x4c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d363e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 5d3640: test ah, 0x41
        if (R.zf) { pc = 0x5d364b; continue; } // 5d3643: je 0x5d364b
        pc = 0x5d3645; continue;
      case 0x5d3645:
        R.fpop(); // 5d3645: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x4c) | 0))); // 5d3647: fld qword ptr [esp + 0x4c]
        pc = 0x5d364b; continue;
      case 0x5d364b:
        R.ftol(); // 5d364b: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 5d3650: mov ecx, dword ptr [esp + 0x44]
        R.m.w16(((R.edi + 0x9) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5d3654: mov word ptr [edi + 9], ax
        R.eax = (((R.m.u16(((R.edi + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d3658: movsx eax, word ptr [edi + 0xb]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5d365c: sub eax, ecx
        R.ecx = (((R.m.u16(((R.edi + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d365e: movsx ecx, word ptr [edi + 5]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 5d3662: lea ecx, [ecx + ecx*4]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5d3665: cmp ecx, eax
        if (R.cLE) { pc = 0x5d366b; continue; } // 5d3667: jle 0x5d366b
        pc = 0x5d3669; continue;
      case 0x5d3669:
        R.eax = ((R.ecx >>> 0)) | 0; // 5d3669: mov eax, ecx
        pc = 0x5d366b; continue;
      case 0x5d366b:
        R.m.w16(((R.edi + 0xd) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5d366b: mov word ptr [edi + 0xd], ax
        pc = 0x5d366f; continue;
      case 0x5d366f:
        R.eax = (R.m.u32(((R.ebp + 0x69) | 0) >>> 0)) | 0; // 5d366f: mov eax, dword ptr [ebp + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d3672: test eax, eax
        if (R.zf) { pc = 0x5d377e; continue; } // 5d3674: je 0x5d377e
        pc = 0x5d367a; continue;
      case 0x5d367a:
        R.eax = (R.m.u32(((R.ebp + 0x24) | 0) >>> 0)) | 0; // 5d367a: mov eax, dword ptr [ebp + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d367d: test eax, eax
        if (!R.zf) { pc = 0x5d377e; continue; } // 5d367f: jne 0x5d377e
        pc = 0x5d3685; continue;
      case 0x5d3685:
        R.sub((R.ebx >>> 0), 0x168, 32); // 5d3685: cmp ebx, 0x168
        if (R.cLE) { pc = 0x5d377e; continue; } // 5d368b: jle 0x5d377e
        pc = 0x5d3691; continue;
      case 0x5d3691:
        R.sub((R.ebx >>> 0), 0x20d, 32); // 5d3691: cmp ebx, 0x20d
        if (!R.cL) { pc = 0x5d377e; continue; } // 5d3697: jge 0x5d377e
        pc = 0x5d369d; continue;
      case 0x5d369d:
        R.ebx = (R.add((R.ebx >>> 0), 0xfffffe98, 32)) | 0; // 5d369d: add ebx, 0xfffffe98
        R.push((R.ebx >>> 0)); // 5d36a3: push ebx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d36a4: call 0x90cfc0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 5d36a9: mov dword ptr [esp + 0x18], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d36ad: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d36b0: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.25; // 5d36b4: fmul qword ptr [0x9689e0]
        R.ftol(); // 5d36ba: call 0x945640
        R.ecx = (R.m.u32(((R.ebp + 0x1a) | 0) >>> 0)) | 0; // 5d36bf: mov ecx, dword ptr [ebp + 0x1a]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 5d36c2: mov dword ptr [esp + 0x2c], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d36c6: mov al, byte ptr [ecx + 0x11c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d36cc: test al, al
        if (!R.zf) { pc = 0x5d36e6; continue; } // 5d36ce: jne 0x5d36e6
        pc = 0x5d36d0; continue;
      case 0x5d36d0:
        R.edx = (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d36d0: movsx edx, word ptr [esp + 0x2c]
        R.push((R.edx >>> 0)); // 5d36d5: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d36d6: call 0x90cfc0
        R.ebx = ((R.eax >>> 0)) | 0; // 5d36db: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d36dd: add esp, 4
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ebx >>> 0)); // 5d36e0: mov dword ptr [esp + 0x2c], ebx
        pc = 0x5d36ea; continue; // 5d36e4: jmp 0x5d36ea
      case 0x5d36e6:
        R.ebx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5d36e6: mov ebx, dword ptr [esp + 0x2c]
        pc = 0x5d36ea; continue;
      case 0x5d36ea:
        R.push(0x1e); // 5d36ea: push 0x1e
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d36ec: call 0x90cfc0
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5d36f1: xor ecx, ecx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d36f3: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d36f6: mov cl, byte ptr [ebp + 0x22]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5d36f9: cmp ecx, eax
        if (R.cLE) { pc = 0x5d370b; continue; } // 5d36fb: jle 0x5d370b
        pc = 0x5d36fd; continue;
      case 0x5d36fd:
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d36fd: movsx eax, bx
        R.edx = R.eax < 0 ? -1 : 0; // 5d3700: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5d3701: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 5d3703: sar eax, 1
        R.ebx = ((R.eax >>> 0)) | 0; // 5d3705: mov ebx, eax
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ebx >>> 0)); // 5d3707: mov dword ptr [esp + 0x2c], ebx
        pc = 0x5d370b; continue;
      case 0x5d370b:
        R.logic(((R.ebx >>> 0) & 0xffff) & ((R.ebx >>> 0) & 0xffff), 16); // 5d370b: test bx, bx
        if (R.cLE) { pc = 0x5d377e; continue; } // 5d370e: jle 0x5d377e
        pc = 0x5d3710; continue;
      case 0x5d3710:
        R.ebx = (R.m.u32(((R.ebp + 0x69) | 0) >>> 0)) | 0; // 5d3710: mov ebx, dword ptr [ebp + 0x69]
        R.eax = (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d3713: movsx eax, word ptr [esp + 0x2c]
        R.edi = (((R.m.u16(((R.ebx + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d3718: movsx edi, word ptr [ebx + 4]
        R.edx = R.eax < 0 ? -1 : 0; // 5d371c: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5d371d: sub eax, edx
        R.ecx = (((R.edi * 8) | 0)) | 0; // 5d371f: lea ecx, [edi*8]
        R.edx = (((R.m.u16(((R.ebx + 0xa) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d3726: movsx edx, word ptr [ebx + 0xa]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 5d372a: sub ecx, edi
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 5d372c: sar eax, 1
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d372e: sub edx, eax
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 5d3730: lea ecx, [ecx + ecx*4]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5d3733: cmp ecx, edx
        if (!R.cLE) { pc = 0x5d3739; continue; } // 5d3735: jg 0x5d3739
        pc = 0x5d3737; continue;
      case 0x5d3737:
        R.ecx = ((R.edx >>> 0)) | 0; // 5d3737: mov ecx, edx
        pc = 0x5d3739; continue;
      case 0x5d3739:
        R.m.w16(((R.ebx + 0xa) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5d3739: mov word ptr [ebx + 0xa], cx
        R.edx = (R.m.u32(((R.ebp + 0x69) | 0) >>> 0)) | 0; // 5d373d: mov edx, dword ptr [ebp + 0x69]
        R.edi = (((R.m.u16(((R.edx + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d3740: movsx edi, word ptr [edx + 4]
        R.ebx = (((R.m.u16(((R.edx + 0xa) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d3744: movsx ebx, word ptr [edx + 0xa]
        R.ecx = (((R.edi * 8) | 0)) | 0; // 5d3748: lea ecx, [edi*8]
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d374f: sub ebx, eax
        R.ecx = (R.sub((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 5d3751: sub ecx, edi
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 5d3753: lea ecx, [ecx + ecx*4]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 5d3756: cmp ecx, ebx
        if (!R.cLE) { pc = 0x5d375c; continue; } // 5d3758: jg 0x5d375c
        pc = 0x5d375a; continue;
      case 0x5d375a:
        R.ecx = ((R.ebx >>> 0)) | 0; // 5d375a: mov ecx, ebx
        pc = 0x5d375c; continue;
      case 0x5d375c:
        R.m.w16(((R.edx + 0x8) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5d375c: mov word ptr [edx + 8], cx
        R.edx = (R.m.u32(((R.ebp + 0x69) | 0) >>> 0)) | 0; // 5d3760: mov edx, dword ptr [ebp + 0x69]
        R.ecx = (((R.m.u16(((R.edx + 0xa) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d3763: movsx ecx, word ptr [edx + 0xa]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d3767: sub ecx, eax
        R.eax = (((R.m.u16(((R.edx + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d3769: movsx eax, word ptr [edx + 4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 5d376d: lea eax, [eax + eax*4]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5d3770: cmp eax, ecx
        if (!R.cLE) { pc = 0x5d3776; continue; } // 5d3772: jg 0x5d3776
        pc = 0x5d3774; continue;
      case 0x5d3774:
        R.eax = ((R.ecx >>> 0)) | 0; // 5d3774: mov eax, ecx
        pc = 0x5d3776; continue;
      case 0x5d3776:
        R.m.w16(((R.edx + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5d3776: mov word ptr [edx + 0xc], ax
        pc = 0x5d377a; continue;
      case 0x5d377a:
        R.edi = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5d377a: mov edi, dword ptr [esp + 0x40]
        pc = 0x5d377e; continue;
      case 0x5d377e:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5d377e: test edi, edi
        if (R.zf) { pc = 0x5d5864; continue; } // 5d3780: je 0x5d5864
        pc = 0x5d3786; continue;
      case 0x5d3786:
        R.ecx = (R.m.u32(((0xde1f44) | 0) >>> 0)) | 0; // 5d3786: mov ecx, dword ptr [0xde1f44]
        R.push((R.ebp >>> 0)); // 5d378c: push ebp
        R.call(0x8b39f0, { n: 1, thisEcx: true, calleeClean: true }); // 5d378d: call 0x8b39f0
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5d3792: mov edi, dword ptr [esp + 0x1c]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5d3796: test edi, edi
        if (R.zf) { pc = 0x5d38f9; continue; } // 5d3798: je 0x5d38f9
        pc = 0x5d379e; continue;
      case 0x5d379e:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d379e: test eax, eax
        if (R.zf) { pc = 0x5d38f9; continue; } // 5d37a0: je 0x5d38f9
        pc = 0x5d37a6; continue;
      case 0x5d37a6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d37a6: mov cl, byte ptr [eax + 0x15]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5d37a9: test cl, cl
        if (R.zf) { pc = 0x5d38f9; continue; } // 5d37ab: je 0x5d38f9
        pc = 0x5d37b1; continue;
      case 0x5d37b1:
        R.eax = (R.m.u32(((R.ebp + 0x69) | 0) >>> 0)) | 0; // 5d37b1: mov eax, dword ptr [ebp + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d37b4: test eax, eax
        if (!R.zf) { pc = 0x5d38f9; continue; } // 5d37b6: jne 0x5d38f9
        pc = 0x5d37bc; continue;
      case 0x5d37bc:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 5d37bc: mov ecx, dword ptr [0xb63d28]
        R.push((R.ebp >>> 0)); // 5d37c2: push ebp
        R.call(0x62c400, { n: 1, thisEcx: true, calleeClean: true }); // 5d37c3: call 0x62c400
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 5d37c8: cmp al, 2
        if (R.zf) { pc = 0x5d38f9; continue; } // 5d37ca: je 0x5d38f9
        pc = 0x5d37d0; continue;
      case 0x5d37d0:
        R.edx = (((R.m.u8(((R.ebp + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d37d0: movsx edx, byte ptr [ebp + 0x5b]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 5d37d4: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d37d8: fild dword ptr [esp + 0x14]
        R.m.wf64(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); // 5d37dc: fst qword ptr [esp + 0x4c]
        R.fpush(3.0); // 5d37e0: fld qword ptr [0x968930]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false, float: true }); // 5d37e6: call 0x945ff0
        R.st[0] = R.st[0] + 30.0; // 5d37eb: fadd qword ptr [0x968dd8]
        R.ftol(); // 5d37f1: call 0x945640
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5d37f6: test esi, esi
        R.ebx = ((R.eax >>> 0)) | 0; // 5d37f8: mov ebx, eax
        if (R.zf) { pc = 0x5d380b; continue; } // 5d37fa: je 0x5d380b
        pc = 0x5d37fc; continue;
      case 0x5d37fc:
        R.eax = (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d37fc: movsx eax, byte ptr [esi + 0x44]
        R.push((R.eax >>> 0)); // 5d3800: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d3801: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d3806: add esp, 4
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d3809: add ebx, eax
        pc = 0x5d380b; continue;
      case 0x5d380b:
        R.sub((R.ebx >>> 0), 0x14, 32); // 5d380b: cmp ebx, 0x14
        if (!R.cL) { pc = 0x5d3815; continue; } // 5d380e: jge 0x5d3815
        pc = 0x5d3810; continue;
      case 0x5d3810:
        R.ebx = (0x14) | 0; // 5d3810: mov ebx, 0x14
        pc = 0x5d3815; continue;
      case 0x5d3815:
        R.push((R.ebx >>> 0)); // 5d3815: push ebx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d3816: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d381b: add esp, 4
        R.sub((R.eax >>> 0), 0x1, 32); // 5d381e: cmp eax, 1
        if (!R.cL) { pc = 0x5d38f9; continue; } // 5d3821: jge 0x5d38f9
        pc = 0x5d3827; continue;
      case 0x5d3827:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 5d3827: mov ecx, dword ptr [0xb63d28]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5d382d: test ecx, ecx
        if (R.zf) { pc = 0x5d38f9; continue; } // 5d382f: je 0x5d38f9
        pc = 0x5d3835; continue;
      case 0x5d3835:
        R.push((R.ebp >>> 0)); // 5d3835: push ebp
        R.call(0x62ed70, { n: 1, thisEcx: true, calleeClean: true }); // 5d3836: call 0x62ed70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d383b: test eax, eax
        if (!R.zf) { pc = 0x5d38f9; continue; } // 5d383d: jne 0x5d38f9
        pc = 0x5d3843; continue;
      case 0x5d3843:
        R.ecx = (R.m.u32(((0xad9c6c) | 0) >>> 0)) | 0; // 5d3843: mov ecx, dword ptr [0xad9c6c]
        R.push((R.eax >>> 0)); // 5d3849: push eax
        R.push((R.ebp >>> 0)); // 5d384a: push ebp
        R.call(0x418f60, { n: 2, thisEcx: true, calleeClean: true }); // 5d384b: call 0x418f60
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d3850: test al, al
        if (!R.zf) { pc = 0x5d38f9; continue; } // 5d3852: jne 0x5d38f9
        pc = 0x5d3858; continue;
      case 0x5d3858:
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5d3858: mov ecx, dword ptr [esp + 0x40]
        R.edx = (((R.m.u8(((R.ecx + 0x34) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d385c: movsx edx, byte ptr [ecx + 0x34]
        R.push((R.edx >>> 0)); // 5d3860: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d3861: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d3866: add esp, 4
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5d3869: cmp al, 1
        R.esi = (0x1) | 0; // 5d386b: mov esi, 1
        if (R.cL) { pc = 0x5d3875; continue; } // 5d3870: jl 0x5d3875
        pc = 0x5d3872; continue;
      case 0x5d3872:
        R.esi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d3872: movsx esi, al
        pc = 0x5d3875; continue;
      case 0x5d3875:
        R.push(0x28); // 5d3875: push 0x28
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d3877: call 0x90cfc0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 5d387c: lea ecx, [eax + eax*2]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d387f: add esp, 4
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 5d3882: lea eax, [eax + ecx*8]
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 5d3885: mov ecx, dword ptr [0xb63d28]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 5d388b: shl eax, 2
        R.edx = R.eax < 0 ? -1 : 0; // 5d388e: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.esi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5d388f: idiv esi
        R.push(0x0); // 5d3891: push 0
        R.push((R.ebp >>> 0)); // 5d3893: push ebp
        R.ebx = ((R.eax >>> 0)) | 0; // 5d3894: mov ebx, eax
        R.call(0x62c510, { n: 2, thisEcx: true, calleeClean: true }); // 5d3896: call 0x62c510
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 5d389b: mov ecx, dword ptr [0xb63d28]
        R.esi = ((R.esi & 0xffff0000) | (((((R.eax >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 5d38a1: mov si, ax
        R.esi = (R.sub((R.esi >>> 0), (R.ebx >>> 0), 32)) | 0; // 5d38a4: sub esi, ebx
        R.push(0x0); // 5d38a6: push 0
        R.push((R.esi >>> 0)); // 5d38a8: push esi
        R.push((R.ebp >>> 0)); // 5d38a9: push ebp
        R.call(0x62bd10, { n: 3, thisEcx: true, calleeClean: true }); // 5d38aa: call 0x62bd10
        R.push(0x2ee); // 5d38af: push 0x2ee
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d38b4: call 0x90cfc0
        R.edx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d38b9: movsx edx, bx
        R.eax = (R.add((R.eax >>> 0), 0x3e8, 32)) | 0; // 5d38bc: add eax, 0x3e8
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d38c1: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5d38c4: cmp edx, eax
        if (R.cL) { pc = 0x5d38f9; continue; } // 5d38c6: jl 0x5d38f9
        pc = 0x5d38c8; continue;
      case 0x5d38c8:
        R.sub(((R.esi >>> 0) & 0xffff), 0x1f40, 16); // 5d38c8: cmp si, 0x1f40
        if (!R.cLE) { pc = 0x5d38f9; continue; } // 5d38cd: jg 0x5d38f9
        pc = 0x5d38cf; continue;
      case 0x5d38cf:
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 5d38cf: mov ecx, dword ptr [0xb74318]
        R.push(0x0); // 5d38d5: push 0
        R.push(0x0); // 5d38d7: push 0
        R.push((R.edi >>> 0)); // 5d38d9: push edi
        R.push(0xae2c90); // 5d38da: push 0xae2c90
        R.push((R.ebp >>> 0)); // 5d38df: push ebp
        R.call(0x7757d0, { n: 5, thisEcx: true, calleeClean: true }); // 5d38e0: call 0x7757d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d38e5: test eax, eax
        if (!R.zf) { pc = 0x5d38f9; continue; } // 5d38e7: jne 0x5d38f9
        pc = 0x5d38e9; continue;
      case 0x5d38e9:
        R.eax = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 5d38e9: mov eax, dword ptr [ebp + 0x39]
        R.ecx = (R.m.u32(((0xad9c6c) | 0) >>> 0)) | 0; // 5d38ec: mov ecx, dword ptr [0xad9c6c]
        R.push((R.eax >>> 0)); // 5d38f2: push eax
        R.push((R.ebp >>> 0)); // 5d38f3: push ebp
        R.call(0x41add0, { n: 2, thisEcx: true, calleeClean: true }); // 5d38f4: call 0x41add0
        pc = 0x5d38f9; continue;
      case 0x5d38f9:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5d38f9: mov eax, dword ptr [ebp]
        R.ecx = (0x16d) | 0; // 5d38fc: mov ecx, 0x16d
        R.edx = R.eax < 0 ? -1 : 0; // 5d3901: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5d3902: idiv ecx
        R.esi = (0x16d) | 0; // 5d3904: mov esi, 0x16d
        R.edi = (0x16d) | 0; // 5d3909: mov edi, 0x16d
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.edx >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 5d390e: mov cx, dx
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d3911: movsx eax, cx
        R.eax = (R.add((R.eax >>> 0), 0x78, 32)) | 0; // 5d3914: add eax, 0x78
        R.edx = R.eax < 0 ? -1 : 0; // 5d3917: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.esi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5d3918: idiv esi
        R.esi = ((R.esi & 0xffff0000) | (((((R.edx >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 5d391a: mov si, dx
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d391d: movsx eax, si
        R.eax = (R.add((R.eax >>> 0), 0x78, 32)) | 0; // 5d3920: add eax, 0x78
        R.edx = R.eax < 0 ? -1 : 0; // 5d3923: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.edi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5d3924: idiv edi
        R.eax = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 5d3926: mov eax, dword ptr [0xae2c90]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 5d392b: cmp ax, cx
        if (R.zf) { pc = 0x5d393e; continue; } // 5d392e: je 0x5d393e
        pc = 0x5d3930; continue;
      case 0x5d3930:
        R.sub(((R.eax >>> 0) & 0xffff), ((R.esi >>> 0) & 0xffff), 16); // 5d3930: cmp ax, si
        if (R.zf) { pc = 0x5d393e; continue; } // 5d3933: je 0x5d393e
        pc = 0x5d3935; continue;
      case 0x5d3935:
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 5d3935: cmp ax, dx
        if (!R.zf) { pc = 0x5d578d; continue; } // 5d3938: jne 0x5d578d
        pc = 0x5d393e; continue;
      case 0x5d393e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0x9cd236) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d393e: mov al, byte ptr [0x9cd236]
        R.edi = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 5d3943: mov edi, dword ptr [ebp + 0x39]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d3946: test al, al
        R.m.w8(((R.esp + 0x48) | 0) >>> 0, 0x0); // 5d3948: mov byte ptr [esp + 0x48], 0
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, 0x0); // 5d394d: mov byte ptr [esp + 0x58], 0
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edi >>> 0)); // 5d3952: mov dword ptr [esp + 0x30], edi
        if (R.zf) { pc = 0x5d3a13; continue; } // 5d3956: je 0x5d3a13
        pc = 0x5d395c; continue;
      case 0x5d395c:
        R.edx = (R.m.u32(((0xae236c) | 0) >>> 0)) | 0; // 5d395c: mov edx, dword ptr [0xae236c]
        R.eax = (((R.edx + R.edx) | 0)) | 0; // 5d3962: lea eax, [edx + edx]
        R.push((R.eax >>> 0)); // 5d3965: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 5d3966: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d396b: add esp, 4
        R.m.w32(((0xae2d20) | 0) >>> 0, (R.eax >>> 0)); // 5d396e: mov dword ptr [0xae2d20], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d3973: test eax, eax
        if (R.zf) { pc = 0x5d590d; continue; } // 5d3975: je 0x5d590d
        pc = 0x5d397b; continue;
      case 0x5d397b:
        R.esi = (R.m.u32(((0xae236c) | 0) >>> 0)) | 0; // 5d397b: mov esi, dword ptr [0xae236c]
        R.edx = (R.m.u32(((0xae23c4) | 0) >>> 0)) | 0; // 5d3981: mov edx, dword ptr [0xae23c4]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5d3987: xor ecx, ecx
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5d3989: test esi, esi
        if (R.cLE) { pc = 0x5d39aa; continue; } // 5d398b: jle 0x5d39aa
        pc = 0x5d398d; continue;
      case 0x5d398d:
        R.edx = (R.add((R.edx >>> 0), 0x5, 32)) | 0; // 5d398d: add edx, 5
        pc = 0x5d3990; continue;
      case 0x5d3990:
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d3990: mov si, word ptr [edx]
        R.edx = (R.add((R.edx >>> 0), 0x46, 32)) | 0; // 5d3993: add edx, 0x46
        R.m.w16(((R.eax + R.ecx * 2) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 5d3996: mov word ptr [eax + ecx*2], si
        R.esi = (R.m.u32(((0xae236c) | 0) >>> 0)) | 0; // 5d399a: mov esi, dword ptr [0xae236c]
        R.eax = (R.m.u32(((0xae2d20) | 0) >>> 0)) | 0; // 5d39a0: mov eax, dword ptr [0xae2d20]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5d39a5: inc ecx
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 5d39a6: cmp ecx, esi
        if (R.cL) { pc = 0x5d3990; continue; } // 5d39a8: jl 0x5d3990
        pc = 0x5d39aa; continue;
      case 0x5d39aa:
        R.push(0x5d6200); // 5d39aa: push 0x5d6200
        R.push(0x2); // 5d39af: push 2
        R.push((R.esi >>> 0)); // 5d39b1: push esi
        R.push((R.eax >>> 0)); // 5d39b2: push eax
        R.call(0x945333, { n: 0, thisEcx: false, calleeClean: false }); // 5d39b3: call 0x945333
        R.ecx = (R.m.u32(((0xae236c) | 0) >>> 0)) | 0; // 5d39b8: mov ecx, dword ptr [0xae236c]
        R.edx = (((R.ecx * 4) | 0)) | 0; // 5d39be: lea edx, [ecx*4]
        R.push((R.edx >>> 0)); // 5d39c5: push edx
        R.call(0x944e46, { n: 5, thisEcx: false, calleeClean: false }); // 5d39c6: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5d39cb: add esp, 0x14
        R.m.w32(((0xae2d24) | 0) >>> 0, (R.eax >>> 0)); // 5d39ce: mov dword ptr [0xae2d24], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d39d3: test eax, eax
        if (R.zf) { pc = 0x5d5987; continue; } // 5d39d5: je 0x5d5987
        pc = 0x5d39db; continue;
      case 0x5d39db:
        R.esi = (R.m.u32(((0xae236c) | 0) >>> 0)) | 0; // 5d39db: mov esi, dword ptr [0xae236c]
        R.edx = (R.m.u32(((0xae23c4) | 0) >>> 0)) | 0; // 5d39e1: mov edx, dword ptr [0xae23c4]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5d39e7: xor ecx, ecx
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5d39e9: test esi, esi
        if (R.cLE) { pc = 0x5d3a04; continue; } // 5d39eb: jle 0x5d3a04
        pc = 0x5d39ed; continue;
      case 0x5d39ed:
        pc = 0x5d39f4; continue; // 5d39ed: jmp 0x5d39f4
      case 0x5d39ef:
        R.eax = (R.m.u32(((0xae2d24) | 0) >>> 0)) | 0; // 5d39ef: mov eax, dword ptr [0xae2d24]
        pc = 0x5d39f4; continue;
      case 0x5d39f4:
        R.m.w32(((R.eax + R.ecx * 4) | 0) >>> 0, (R.edx >>> 0)); // 5d39f4: mov dword ptr [eax + ecx*4], edx
        R.eax = (R.m.u32(((0xae236c) | 0) >>> 0)) | 0; // 5d39f7: mov eax, dword ptr [0xae236c]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5d39fc: inc ecx
        R.edx = (R.add((R.edx >>> 0), 0x46, 32)) | 0; // 5d39fd: add edx, 0x46
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5d3a00: cmp ecx, eax
        if (R.cL) { pc = 0x5d39ef; continue; } // 5d3a02: jl 0x5d39ef
        pc = 0x5d3a04; continue;
      case 0x5d3a04:
        R.ebp = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 5d3a04: mov ebp, dword ptr [esp + 0x6c]
        R.edi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5d3a08: mov edi, dword ptr [esp + 0x30]
        R.m.w8(((0x9cd236) | 0) >>> 0, 0x0); // 5d3a0c: mov byte ptr [0x9cd236], 0
        pc = 0x5d3a13; continue;
      case 0x5d3a13:
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 5d3a13: mov ecx, dword ptr [0xb74350]
        R.push(0x0); // 5d3a19: push 0
        R.call(0x5d5a60, { n: 1, thisEcx: true, calleeClean: true }); // 5d3a1b: call 0x5d5a60
        R.esi = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5d3a20: mov esi, dword ptr [ebp + 0x61]
        R.m.wf64(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); R.fpop(); // 5d3a23: fstp qword ptr [esp + 0x4c]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5d3a27: test esi, esi
        if (!R.zf) { pc = 0x5d3a92; continue; } // 5d3a29: jne 0x5d3a92
        pc = 0x5d3a2b; continue;
      case 0x5d3a2b:
        R.eax = (((R.esp + 0x698) | 0)) | 0; // 5d3a2b: lea eax, [esp + 0x698]
        R.ecx = (((R.esp + 0x498) | 0)) | 0; // 5d3a32: lea ecx, [esp + 0x498]
        R.push((R.eax >>> 0)); // 5d3a39: push eax
        R.push((R.ecx >>> 0)); // 5d3a3a: push ecx
        R.push((R.esi >>> 0)); // 5d3a3b: push esi
        R.push((R.esi >>> 0)); // 5d3a3c: push esi
        R.push(0x9cd2a4); // 5d3a3d: push 0x9cd2a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5d3a42: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5d3a47: add esp, 0x14
        R.edx = (((R.esp + 0x698) | 0)) | 0; // 5d3a4a: lea edx, [esp + 0x698]
        R.eax = (((R.esp + 0x498) | 0)) | 0; // 5d3a51: lea eax, [esp + 0x498]
        R.push(0x1901); // 5d3a58: push 0x1901
        R.push((R.edx >>> 0)); // 5d3a5d: push edx
        R.push((R.eax >>> 0)); // 5d3a5e: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5d3a5f: call 0x90d130
        R.push((R.eax >>> 0)); // 5d3a64: push eax
        R.push(0x9870e8); // 5d3a65: push 0x9870e8
        R.push(0xae24d0); // 5d3a6a: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5d3a6f: call 0x944c9f
        R.push((R.esi >>> 0)); // 5d3a74: push esi
        R.push(0xae24d0); // 5d3a75: push 0xae24d0
        R.push(0x9870e0); // 5d3a7a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5d3a7f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5d3a84: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 5d3a87: mov dword ptr [0xb67a34], esi
        pc = 0x5d578d; continue; // 5d3a8d: jmp 0x5d578d
      case 0x5d3a92:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d3a92: mov al, byte ptr [esi + 0x15]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d3a95: mov bl, byte ptr [ebp + 0x18]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 5d3a98: cmp al, 0xf
        R.m.w8(((R.esp + 0x3f) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5d3a9a: mov byte ptr [esp + 0x3f], bl
        R.m.w8(((R.esp + 0x27) | 0) >>> 0, 0x1f); // 5d3a9e: mov byte ptr [esp + 0x27], 0x1f
        if (R.cL) { pc = 0x5d3aac; continue; } // 5d3aa3: jl 0x5d3aac
        pc = 0x5d3aa5; continue;
      case 0x5d3aa5:
        R.m.w8(((R.esp + 0x27) | 0) >>> 0, 0x1c); // 5d3aa5: mov byte ptr [esp + 0x27], 0x1c
        pc = 0x5d3ad1; continue; // 5d3aaa: jmp 0x5d3ad1
      case 0x5d3aac:
        R.sub(R.m.u8(((R.esi + 0x14) | 0) >>> 0), 0xf, 8); // 5d3aac: cmp byte ptr [esi + 0x14], 0xf
        if (R.cL) { pc = 0x5d3ab9; continue; } // 5d3ab0: jl 0x5d3ab9
        pc = 0x5d3ab2; continue;
      case 0x5d3ab2:
        R.m.w8(((R.esp + 0x27) | 0) >>> 0, 0x1c); // 5d3ab2: mov byte ptr [esp + 0x27], 0x1c
        pc = 0x5d3ad1; continue; // 5d3ab7: jmp 0x5d3ad1
      case 0x5d3ab9:
        R.sub(R.m.u8(((R.esi + 0x13) | 0) >>> 0), 0xf, 8); // 5d3ab9: cmp byte ptr [esi + 0x13], 0xf
        if (R.cL) { pc = 0x5d3ac6; continue; } // 5d3abd: jl 0x5d3ac6
        pc = 0x5d3abf; continue;
      case 0x5d3abf:
        R.m.w8(((R.esp + 0x27) | 0) >>> 0, 0x1d); // 5d3abf: mov byte ptr [esp + 0x27], 0x1d
        pc = 0x5d3ad1; continue; // 5d3ac4: jmp 0x5d3ad1
      case 0x5d3ac6:
        R.sub(R.m.u8(((R.esi + 0x12) | 0) >>> 0), 0xf, 8); // 5d3ac6: cmp byte ptr [esi + 0x12], 0xf
        if (R.cL) { pc = 0x5d3ad1; continue; } // 5d3aca: jl 0x5d3ad1
        pc = 0x5d3acc; continue;
      case 0x5d3acc:
        R.m.w8(((R.esp + 0x27) | 0) >>> 0, 0x1e); // 5d3acc: mov byte ptr [esp + 0x27], 0x1e
        pc = 0x5d3ad1; continue;
      case 0x5d3ad1:
        R.sub(R.m.u8(((R.esi + 0xf) | 0) >>> 0), 0x14, 8); // 5d3ad1: cmp byte ptr [esi + 0xf], 0x14
        if (!R.zf) { pc = 0x5d3ade; continue; } // 5d3ad5: jne 0x5d3ade
        pc = 0x5d3ad7; continue;
      case 0x5d3ad7:
        R.m.w8(((R.esp + 0x27) | 0) >>> 0, 0x21); // 5d3ad7: mov byte ptr [esp + 0x27], 0x21
        pc = 0x5d3af0; continue; // 5d3adc: jmp 0x5d3af0
      case 0x5d3ade:
        R.sub(R.m.u8(((R.esi + 0x10) | 0) >>> 0), 0xf, 8); // 5d3ade: cmp byte ptr [esi + 0x10], 0xf
        if (!R.cL) { pc = 0x5d3aeb; continue; } // 5d3ae2: jge 0x5d3aeb
        pc = 0x5d3ae4; continue;
      case 0x5d3ae4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d3ae4: mov al, byte ptr [esi + 0x11]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d3ae7: test al, al
        if (R.zf) { pc = 0x5d3af0; continue; } // 5d3ae9: je 0x5d3af0
        pc = 0x5d3aeb; continue;
      case 0x5d3aeb:
        R.m.w8(((R.esp + 0x27) | 0) >>> 0, 0x1f); // 5d3aeb: mov byte ptr [esp + 0x27], 0x1f
        pc = 0x5d3af0; continue;
      case 0x5d3af0:
        R.push(0xa); // 5d3af0: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d3af2: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d3af7: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d3afa: test eax, eax
        if (!R.zf) { pc = 0x5d3d09; continue; } // 5d3afc: jne 0x5d3d09
        pc = 0x5d3b02; continue;
      case 0x5d3b02:
        R.sub(((R.ebx >>> 0) & 0xff), 0x19, 8); // 5d3b02: cmp bl, 0x19
        if (!R.cL) { pc = 0x5d3b25; continue; } // 5d3b05: jge 0x5d3b25
        pc = 0x5d3b07; continue;
      case 0x5d3b07:
        R.sub(R.m.u8(((R.ebp + 0x57) | 0) >>> 0), 0x14, 8); // 5d3b07: cmp byte ptr [ebp + 0x57], 0x14
        if (!R.cL) { pc = 0x5d3b22; continue; } // 5d3b0b: jge 0x5d3b22
        pc = 0x5d3b0d; continue;
      case 0x5d3b0d:
        R.push(0x3); // 5d3b0d: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d3b0f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d3b14: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d3b17: test eax, eax
        if (!R.zf) { pc = 0x5d3b22; continue; } // 5d3b19: jne 0x5d3b22
        pc = 0x5d3b1b; continue;
      case 0x5d3b1b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x57) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d3b1b: mov al, byte ptr [ebp + 0x57]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5d3b1e: inc al
        pc = 0x5d3b40; continue; // 5d3b20: jmp 0x5d3b40
      case 0x5d3b22:
        R.sub(((R.ebx >>> 0) & 0xff), 0x19, 8); // 5d3b22: cmp bl, 0x19
        pc = 0x5d3b25; continue;
      case 0x5d3b25:
        if (R.cLE) { pc = 0x5d3b43; continue; } // 5d3b25: jle 0x5d3b43
        pc = 0x5d3b27; continue;
      case 0x5d3b27:
        R.sub(R.m.u8(((R.ebp + 0x57) | 0) >>> 0), 0x1, 8); // 5d3b27: cmp byte ptr [ebp + 0x57], 1
        if (R.cLE) { pc = 0x5d3b43; continue; } // 5d3b2b: jle 0x5d3b43
        pc = 0x5d3b2d; continue;
      case 0x5d3b2d:
        R.push(0x3); // 5d3b2d: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d3b2f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d3b34: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d3b37: test eax, eax
        if (!R.zf) { pc = 0x5d3b43; continue; } // 5d3b39: jne 0x5d3b43
        pc = 0x5d3b3b; continue;
      case 0x5d3b3b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x57) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d3b3b: mov al, byte ptr [ebp + 0x57]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 5d3b3e: dec al
        pc = 0x5d3b40; continue;
      case 0x5d3b40:
        R.m.w8(((R.ebp + 0x57) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d3b40: mov byte ptr [ebp + 0x57], al
        pc = 0x5d3b43; continue;
      case 0x5d3b43:
        R.push(0x4); // 5d3b43: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d3b45: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d3b4a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d3b4d: test eax, eax
        if (!R.zf) { pc = 0x5d3b96; continue; } // 5d3b4f: jne 0x5d3b96
        pc = 0x5d3b51; continue;
      case 0x5d3b51:
        R.push(0x2); // 5d3b51: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d3b53: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d3b58: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d3b5b: test eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d3b5d: mov al, byte ptr [ebp + 0x59]
        if (!R.zf) { pc = 0x5d3b81; continue; } // 5d3b60: jne 0x5d3b81
        pc = 0x5d3b62; continue;
      case 0x5d3b62:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 5d3b62: cmp al, 0x14
        if (!R.cL) { pc = 0x5d3b6d; continue; } // 5d3b64: jge 0x5d3b6d
        pc = 0x5d3b66; continue;
      case 0x5d3b66:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5d3b66: inc al
        R.m.w8(((R.ebp + 0x59) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d3b68: mov byte ptr [ebp + 0x59], al
        pc = 0x5d3b96; continue; // 5d3b6b: jmp 0x5d3b96
      case 0x5d3b6d:
        R.push(0x2); // 5d3b6d: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d3b6f: call 0x90cfc0
        R.push((R.eax >>> 0)); // 5d3b74: push eax
        R.push((R.edi >>> 0)); // 5d3b75: push edi
        R.push((R.ebp >>> 0)); // 5d3b76: push ebp
        R.call(0x547d90, { n: 4, thisEcx: false, calleeClean: false }); // 5d3b77: call 0x547d90
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5d3b7c: add esp, 0x10
        pc = 0x5d3b96; continue; // 5d3b7f: jmp 0x5d3b96
      case 0x5d3b81:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5d3b81: cmp al, 1
        if (R.cLE) { pc = 0x5d3b8c; continue; } // 5d3b83: jle 0x5d3b8c
        pc = 0x5d3b85; continue;
      case 0x5d3b85:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 5d3b85: dec al
        R.m.w8(((R.ebp + 0x59) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d3b87: mov byte ptr [ebp + 0x59], al
        pc = 0x5d3b96; continue; // 5d3b8a: jmp 0x5d3b96
      case 0x5d3b8c:
        R.push((R.edi >>> 0)); // 5d3b8c: push edi
        R.push((R.ebp >>> 0)); // 5d3b8d: push ebp
        R.call(0x547f50, { n: 2, thisEcx: false, calleeClean: false }); // 5d3b8e: call 0x547f50
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d3b93: add esp, 8
        pc = 0x5d3b96; continue;
      case 0x5d3b96:
        R.push(0x4); // 5d3b96: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d3b98: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d3b9d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d3ba0: test eax, eax
        if (!R.zf) { pc = 0x5d3bc6; continue; } // 5d3ba2: jne 0x5d3bc6
        pc = 0x5d3ba4; continue;
      case 0x5d3ba4:
        R.push(0x2); // 5d3ba4: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d3ba6: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d3bab: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d3bae: test eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x58) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d3bb0: mov al, byte ptr [ebp + 0x58]
        if (!R.zf) { pc = 0x5d3bbd; continue; } // 5d3bb3: jne 0x5d3bbd
        pc = 0x5d3bb5; continue;
      case 0x5d3bb5:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 5d3bb5: cmp al, 0x14
        if (!R.cL) { pc = 0x5d3bc6; continue; } // 5d3bb7: jge 0x5d3bc6
        pc = 0x5d3bb9; continue;
      case 0x5d3bb9:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5d3bb9: inc al
        pc = 0x5d3bc3; continue; // 5d3bbb: jmp 0x5d3bc3
      case 0x5d3bbd:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5d3bbd: cmp al, 1
        if (R.cLE) { pc = 0x5d3bc6; continue; } // 5d3bbf: jle 0x5d3bc6
        pc = 0x5d3bc1; continue;
      case 0x5d3bc1:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 5d3bc1: dec al
        pc = 0x5d3bc3; continue;
      case 0x5d3bc3:
        R.m.w8(((R.ebp + 0x58) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d3bc3: mov byte ptr [ebp + 0x58], al
        pc = 0x5d3bc6; continue;
      case 0x5d3bc6:
        R.push(0x4); // 5d3bc6: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d3bc8: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d3bcd: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d3bd0: test eax, eax
        if (!R.zf) { pc = 0x5d3c40; continue; } // 5d3bd2: jne 0x5d3c40
        pc = 0x5d3bd4; continue;
      case 0x5d3bd4:
        R.push(0x2); // 5d3bd4: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d3bd6: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d3bdb: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d3bde: test eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d3be0: mov al, byte ptr [ebp + 0x5a]
        if (!R.zf) { pc = 0x5d3c15; continue; } // 5d3be3: jne 0x5d3c15
        pc = 0x5d3be5; continue;
      case 0x5d3be5:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 5d3be5: cmp al, 0x14
        if (!R.cL) { pc = 0x5d3c40; continue; } // 5d3be7: jge 0x5d3c40
        pc = 0x5d3be9; continue;
      case 0x5d3be9:
        R.ecx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5d3be9: mov ecx, dword ptr [ebp + 0x61]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5d3bec: test ecx, ecx
        if (R.zf) { pc = 0x5d3c0b; continue; } // 5d3bee: je 0x5d3c0b
        pc = 0x5d3bf0; continue;
      case 0x5d3bf0:
        R.sub(((R.ebx >>> 0) & 0xff), 0x16, 8); // 5d3bf0: cmp bl, 0x16
        if (R.cLE) { pc = 0x5d3c0b; continue; } // 5d3bf3: jle 0x5d3c0b
        pc = 0x5d3bf5; continue;
      case 0x5d3bf5:
        R.sub(R.m.u8(((R.ebp + 0x5b) | 0) >>> 0), 0xa, 8); // 5d3bf5: cmp byte ptr [ebp + 0x5b], 0xa
        if (R.cLE) { pc = 0x5d3c0b; continue; } // 5d3bf9: jle 0x5d3c0b
        pc = 0x5d3bfb; continue;
      case 0x5d3bfb:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 5d3bfb: cmp al, 0xa
        if (!R.cL) { pc = 0x5d3c0b; continue; } // 5d3bfd: jge 0x5d3c0b
        pc = 0x5d3bff; continue;
      case 0x5d3bff:
        R.sub(R.m.u16(((R.ecx + 0xb) | 0) >>> 0), 0x1a5e, 16); // 5d3bff: cmp word ptr [ecx + 0xb], 0x1a5e
        if (R.cLE) { pc = 0x5d3c0b; continue; } // 5d3c05: jle 0x5d3c0b
        pc = 0x5d3c07; continue;
      case 0x5d3c07:
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 5d3c07: add al, 2
        pc = 0x5d3c3d; continue; // 5d3c09: jmp 0x5d3c3d
      case 0x5d3c0b:
        R.sub(R.m.u8(((R.ebp + 0x5b) | 0) >>> 0), 0x5, 8); // 5d3c0b: cmp byte ptr [ebp + 0x5b], 5
        if (R.cLE) { pc = 0x5d3c40; continue; } // 5d3c0f: jle 0x5d3c40
        pc = 0x5d3c11; continue;
      case 0x5d3c11:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5d3c11: inc al
        pc = 0x5d3c3d; continue; // 5d3c13: jmp 0x5d3c3d
      case 0x5d3c15:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5d3c15: cmp al, 1
        if (R.cLE) { pc = 0x5d3c40; continue; } // 5d3c17: jle 0x5d3c40
        pc = 0x5d3c19; continue;
      case 0x5d3c19:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 5d3c19: cmp al, 2
        if (R.cLE) { pc = 0x5d3c35; continue; } // 5d3c1b: jle 0x5d3c35
        pc = 0x5d3c1d; continue;
      case 0x5d3c1d:
        R.sub(((R.ebx >>> 0) & 0xff), 0x15, 8); // 5d3c1d: cmp bl, 0x15
        if (!R.cL) { pc = 0x5d3c35; continue; } // 5d3c20: jge 0x5d3c35
        pc = 0x5d3c22; continue;
      case 0x5d3c22:
        R.ecx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5d3c22: mov ecx, dword ptr [ebp + 0x61]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5d3c25: test ecx, ecx
        if (R.zf) { pc = 0x5d3c35; continue; } // 5d3c27: je 0x5d3c35
        pc = 0x5d3c29; continue;
      case 0x5d3c29:
        R.sub(R.m.u16(((R.ecx + 0xb) | 0) >>> 0), 0x1482, 16); // 5d3c29: cmp word ptr [ecx + 0xb], 0x1482
        if (R.cLE) { pc = 0x5d3c35; continue; } // 5d3c2f: jle 0x5d3c35
        pc = 0x5d3c31; continue;
      case 0x5d3c31:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 5d3c31: sub al, 2
        pc = 0x5d3c3d; continue; // 5d3c33: jmp 0x5d3c3d
      case 0x5d3c35:
        R.sub(R.m.u8(((R.ebp + 0x5b) | 0) >>> 0), 0xf, 8); // 5d3c35: cmp byte ptr [ebp + 0x5b], 0xf
        if (!R.cL) { pc = 0x5d3c40; continue; } // 5d3c39: jge 0x5d3c40
        pc = 0x5d3c3b; continue;
      case 0x5d3c3b:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 5d3c3b: dec al
        pc = 0x5d3c3d; continue;
      case 0x5d3c3d:
        R.m.w8(((R.ebp + 0x5a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d3c3d: mov byte ptr [ebp + 0x5a], al
        pc = 0x5d3c40; continue;
      case 0x5d3c40:
        R.push(0x4); // 5d3c40: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d3c42: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d3c47: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d3c4a: test eax, eax
        if (!R.zf) { pc = 0x5d3ca9; continue; } // 5d3c4c: jne 0x5d3ca9
        pc = 0x5d3c4e; continue;
      case 0x5d3c4e:
        R.push(0x2); // 5d3c4e: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d3c50: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d3c55: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d3c58: test eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d3c5a: mov al, byte ptr [ebp + 0x5b]
        if (!R.zf) { pc = 0x5d3c74; continue; } // 5d3c5d: jne 0x5d3c74
        pc = 0x5d3c5f; continue;
      case 0x5d3c5f:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 5d3c5f: cmp al, 0x14
        if (!R.cL) { pc = 0x5d3ca9; continue; } // 5d3c61: jge 0x5d3ca9
        pc = 0x5d3c63; continue;
      case 0x5d3c63:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 5d3c63: cmp al, 0xa
        if (!R.cL) { pc = 0x5d3c70; continue; } // 5d3c65: jge 0x5d3c70
        pc = 0x5d3c67; continue;
      case 0x5d3c67:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1c, 8); // 5d3c67: cmp bl, 0x1c
        if (R.cLE) { pc = 0x5d3c70; continue; } // 5d3c6a: jle 0x5d3c70
        pc = 0x5d3c6c; continue;
      case 0x5d3c6c:
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 5d3c6c: add al, 2
        pc = 0x5d3ca6; continue; // 5d3c6e: jmp 0x5d3ca6
      case 0x5d3c70:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5d3c70: inc al
        pc = 0x5d3ca6; continue; // 5d3c72: jmp 0x5d3ca6
      case 0x5d3c74:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5d3c74: cmp al, 1
        if (R.cLE) { pc = 0x5d3ca9; continue; } // 5d3c76: jle 0x5d3ca9
        pc = 0x5d3c78; continue;
      case 0x5d3c78:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5d3c78: test edi, edi
        if (R.zf) { pc = 0x5d3ca4; continue; } // 5d3c7a: je 0x5d3ca4
        pc = 0x5d3c7c; continue;
      case 0x5d3c7c:
        R.ecx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5d3c7c: mov ecx, dword ptr [ebp + 0x61]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5d3c7f: test ecx, ecx
        if (R.zf) { pc = 0x5d3ca4; continue; } // 5d3c81: je 0x5d3ca4
        pc = 0x5d3c83; continue;
      case 0x5d3c83:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 5d3c83: cmp al, 2
        if (R.cLE) { pc = 0x5d3ca4; continue; } // 5d3c85: jle 0x5d3ca4
        pc = 0x5d3c87; continue;
      case 0x5d3c87:
        R.sub(((R.ebx >>> 0) & 0xff), 0x17, 8); // 5d3c87: cmp bl, 0x17
        if (!R.cL) { pc = 0x5d3ca4; continue; } // 5d3c8a: jge 0x5d3ca4
        pc = 0x5d3c8c; continue;
      case 0x5d3c8c:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d3c8c: mov cx, word ptr [ecx + 0xb]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x109a, 16); // 5d3c90: cmp cx, 0x109a
        if (R.cLE) { pc = 0x5d3ca4; continue; } // 5d3c95: jle 0x5d3ca4
        pc = 0x5d3c97; continue;
      case 0x5d3c97:
        R.sub(R.m.u16(((R.edi + 0x80) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 5d3c97: cmp word ptr [edi + 0x80], cx
        if (!R.cL) { pc = 0x5d3ca4; continue; } // 5d3c9e: jge 0x5d3ca4
        pc = 0x5d3ca0; continue;
      case 0x5d3ca0:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 5d3ca0: sub al, 2
        pc = 0x5d3ca6; continue; // 5d3ca2: jmp 0x5d3ca6
      case 0x5d3ca4:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 5d3ca4: dec al
        pc = 0x5d3ca6; continue;
      case 0x5d3ca6:
        R.m.w8(((R.ebp + 0x5b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d3ca6: mov byte ptr [ebp + 0x5b], al
        pc = 0x5d3ca9; continue;
      case 0x5d3ca9:
        R.push(0x4); // 5d3ca9: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d3cab: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d3cb0: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d3cb3: test eax, eax
        if (!R.zf) { pc = 0x5d3cd9; continue; } // 5d3cb5: jne 0x5d3cd9
        pc = 0x5d3cb7; continue;
      case 0x5d3cb7:
        R.push(0x2); // 5d3cb7: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d3cb9: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d3cbe: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d3cc1: test eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d3cc3: mov al, byte ptr [ebp + 0x5d]
        if (!R.zf) { pc = 0x5d3cd0; continue; } // 5d3cc6: jne 0x5d3cd0
        pc = 0x5d3cc8; continue;
      case 0x5d3cc8:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 5d3cc8: cmp al, 0x14
        if (!R.cL) { pc = 0x5d3cd9; continue; } // 5d3cca: jge 0x5d3cd9
        pc = 0x5d3ccc; continue;
      case 0x5d3ccc:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5d3ccc: inc al
        pc = 0x5d3cd6; continue; // 5d3cce: jmp 0x5d3cd6
      case 0x5d3cd0:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5d3cd0: cmp al, 1
        if (R.cLE) { pc = 0x5d3cd9; continue; } // 5d3cd2: jle 0x5d3cd9
        pc = 0x5d3cd4; continue;
      case 0x5d3cd4:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 5d3cd4: dec al
        pc = 0x5d3cd6; continue;
      case 0x5d3cd6:
        R.m.w8(((R.ebp + 0x5d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d3cd6: mov byte ptr [ebp + 0x5d], al
        pc = 0x5d3cd9; continue;
      case 0x5d3cd9:
        R.push(0x4); // 5d3cd9: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d3cdb: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d3ce0: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d3ce3: test eax, eax
        if (!R.zf) { pc = 0x5d3d09; continue; } // 5d3ce5: jne 0x5d3d09
        pc = 0x5d3ce7; continue;
      case 0x5d3ce7:
        R.push(0x2); // 5d3ce7: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d3ce9: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d3cee: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d3cf1: test eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d3cf3: mov al, byte ptr [ebp + 0x5c]
        if (!R.zf) { pc = 0x5d3d00; continue; } // 5d3cf6: jne 0x5d3d00
        pc = 0x5d3cf8; continue;
      case 0x5d3cf8:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 5d3cf8: cmp al, 0x14
        if (!R.cL) { pc = 0x5d3d09; continue; } // 5d3cfa: jge 0x5d3d09
        pc = 0x5d3cfc; continue;
      case 0x5d3cfc:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5d3cfc: inc al
        pc = 0x5d3d06; continue; // 5d3cfe: jmp 0x5d3d06
      case 0x5d3d00:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5d3d00: cmp al, 1
        if (R.cLE) { pc = 0x5d3d09; continue; } // 5d3d02: jle 0x5d3d09
        pc = 0x5d3d04; continue;
      case 0x5d3d04:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 5d3d04: dec al
        pc = 0x5d3d06; continue;
      case 0x5d3d06:
        R.m.w8(((R.ebp + 0x5c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d3d06: mov byte ptr [ebp + 0x5c], al
        pc = 0x5d3d09; continue;
      case 0x5d3d09:
        R.ecx = (((R.m.u8(((R.esp + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d3d09: movsx ecx, byte ptr [esp + 0x27]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d3d0e: movsx eax, bl
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d3d11: sub ecx, eax
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 5d3d13: mov dword ptr [esp + 0x34], eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 5d3d17: mov dword ptr [esp + 0x14], ecx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d3d1b: fild dword ptr [esp + 0x14]
        R.fcom(R.st[0], 0.0); // 5d3d1f: fcom dword ptr [0x968970]
        R.m.wf32(((R.esp + 0x20) | 0) >>> 0, R.st[0]); // 5d3d25: fst dword ptr [esp + 0x20]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d3d29: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 5d3d2b: test ah, 0x41
        if (!R.zf) { pc = 0x5d3d3a; continue; } // 5d3d2e: jne 0x5d3d3a
        pc = 0x5d3d30; continue;
      case 0x5d3d30:
        R.st[0] = R.st[0] * 0.25; // 5d3d30: fmul qword ptr [0x9689e0]
        R.m.wf32(((R.esp + 0x20) | 0) >>> 0, R.st[0]); // 5d3d36: fst dword ptr [esp + 0x20]
        pc = 0x5d3d3a; continue;
      case 0x5d3d3a:
        R.fcom(R.st[0], 0.0); R.fpop(); // 5d3d3a: fcomp dword ptr [0x968970]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d3d40: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d3d42: test ah, 1
        if (R.zf) { pc = 0x5d3eba; continue; } // 5d3d45: je 0x5d3eba
        pc = 0x5d3d4b; continue;
      case 0x5d3d4b:
        R.edx = (((R.m.u8(((R.esi + 0x34) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d3d4b: movsx edx, byte ptr [esi + 0x34]
        R.push((R.edx >>> 0)); // 5d3d4f: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d3d50: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d3d55: add esp, 4
        R.sub((R.eax >>> 0), 0xe, 32); // 5d3d58: cmp eax, 0xe
        if (R.cLE) { pc = 0x5d3d87; continue; } // 5d3d5b: jle 0x5d3d87
        pc = 0x5d3d5d; continue;
      case 0x5d3d5d:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 5d3d5d: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 10.0; // 5d3d61: fmul dword ptr [0x968a78]
        R.ftol(); // 5d3d67: call 0x945640
        R.push((R.eax >>> 0)); // 5d3d6c: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d3d6d: call 0x90cfc0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 5d3d72: mov dword ptr [esp + 0x18], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d3d76: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d3d79: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.10000000149011612; // 5d3d7d: fmul dword ptr [0x96afc4]
        R.m.wf32(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 5d3d83: fstp dword ptr [esp + 0x20]
        pc = 0x5d3d87; continue;
      case 0x5d3d87:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2d, 8); // 5d3d87: cmp bl, 0x2d
        if (R.cLE) { pc = 0x5d3d9e; continue; } // 5d3d8a: jle 0x5d3d9e
        pc = 0x5d3d8c; continue;
      case 0x5d3d8c:
        R.eax = (0x1) | 0; // 5d3d8c: mov eax, 1
        R.m.w16(((R.esi + 0xb) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5d3d91: mov word ptr [esi + 0xb], ax
        R.m.w16(((R.esi + 0x9) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5d3d95: mov word ptr [esi + 9], ax
        pc = 0x5d3eb6; continue; // 5d3d99: jmp 0x5d3eb6
      case 0x5d3d9e:
        R.sub(((R.ebx >>> 0) & 0xff), 0x29, 8); // 5d3d9e: cmp bl, 0x29
        if (R.cLE) { pc = 0x5d3df0; continue; } // 5d3da1: jle 0x5d3df0
        pc = 0x5d3da3; continue;
      case 0x5d3da3:
        R.eax = (((R.m.u16(((R.esi + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d3da3: movsx eax, word ptr [esi + 0xb]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5d3da7: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d3dab: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.875; // 5d3daf: fmul qword ptr [0x96a678]
        R.ftol(); // 5d3db5: call 0x945640
        R.m.w16(((R.esi + 0xb) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5d3dba: mov word ptr [esi + 0xb], ax
        R.ecx = (((R.m.u16(((R.esi + 0x9) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d3dbe: movsx ecx, word ptr [esi + 9]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 5d3dc2: mov dword ptr [esp + 0x14], ecx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d3dc6: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.875; // 5d3dca: fmul qword ptr [0x96a678]
        R.ftol(); // 5d3dd0: call 0x945640
        R.m.w16(((R.esi + 0x9) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5d3dd5: mov word ptr [esi + 9], ax
        R.edx = (((R.m.u16(((R.esi + 0xd) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d3dd9: movsx edx, word ptr [esi + 0xd]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 5d3ddd: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d3de1: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.75; // 5d3de5: fmul qword ptr [0x969040]
        pc = 0x5d3eb1; continue; // 5d3deb: jmp 0x5d3eb1
      case 0x5d3df0:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 5d3df0: fld dword ptr [esp + 0x20]
        R.fcom(R.st[0], -3.0); R.fpop(); // 5d3df4: fcomp dword ptr [0x96afc0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d3dfa: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d3dfc: test ah, 1
        if (R.zf) { pc = 0x5d3e4b; continue; } // 5d3dff: je 0x5d3e4b
        pc = 0x5d3e01; continue;
      case 0x5d3e01:
        R.eax = (((R.m.u16(((R.esi + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d3e01: movsx eax, word ptr [esi + 0xb]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5d3e05: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d3e09: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.925; // 5d3e0d: fmul qword ptr [0x96af30]
        R.ftol(); // 5d3e13: call 0x945640
        R.m.w16(((R.esi + 0xb) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5d3e18: mov word ptr [esi + 0xb], ax
        R.ecx = (((R.m.u16(((R.esi + 0x9) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d3e1c: movsx ecx, word ptr [esi + 9]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 5d3e20: mov dword ptr [esp + 0x14], ecx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d3e24: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.925; // 5d3e28: fmul qword ptr [0x96af30]
        R.ftol(); // 5d3e2e: call 0x945640
        R.m.w16(((R.esi + 0x9) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5d3e33: mov word ptr [esi + 9], ax
        R.edx = (((R.m.u16(((R.esi + 0xd) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d3e37: movsx edx, word ptr [esi + 0xd]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 5d3e3b: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d3e3f: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.825; // 5d3e43: fmul qword ptr [0x96afb8]
        pc = 0x5d3eb1; continue; // 5d3e49: jmp 0x5d3eb1
      case 0x5d3e4b:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 5d3e4b: fld dword ptr [esp + 0x20]
        R.st[0] = -R.st[0]; // 5d3e4f: fchs 
        R.m.wf32(((R.esp + 0x44) | 0) >>> 0, R.st[0]); R.fpop(); // 5d3e51: fstp dword ptr [esp + 0x44]
        R.fpush(0.975); // 5d3e55: fld qword ptr [0x96a6d8]
        R.fpush(R.f32(((R.esp + 0x44) | 0))); // 5d3e5b: fld dword ptr [esp + 0x44]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false }); // 5d3e5f: call 0x945ff0
        R.eax = (((R.m.u16(((R.esi + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d3e64: movsx eax, word ptr [esi + 0xb]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5d3e68: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d3e6c: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * R.st[1]; // 5d3e70: fmul st(1)
        R.ftol(); // 5d3e72: call 0x945640
        R.m.w16(((R.esi + 0xb) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5d3e77: mov word ptr [esi + 0xb], ax
        R.ecx = (((R.m.u16(((R.esi + 0x9) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d3e7b: movsx ecx, word ptr [esi + 9]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 5d3e7f: mov dword ptr [esp + 0x14], ecx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d3e83: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * R.st[1]; // 5d3e87: fmul st(1)
        R.ftol(); // 5d3e89: call 0x945640
        R.fpop(); // 5d3e8e: fstp st(0)
        R.fpush(0.95); // 5d3e90: fld qword ptr [0x9689d0]
        R.fpush(R.f32(((R.esp + 0x44) | 0))); // 5d3e96: fld dword ptr [esp + 0x44]
        R.m.w16(((R.esi + 0x9) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5d3e9a: mov word ptr [esi + 9], ax
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false }); // 5d3e9e: call 0x945ff0
        R.edx = (((R.m.u16(((R.esi + 0xd) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d3ea3: movsx edx, word ptr [esi + 0xd]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 5d3ea7: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d3eab: fild dword ptr [esp + 0x14]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 5d3eaf: fmulp st(1)
        pc = 0x5d3eb1; continue;
      case 0x5d3eb1:
        R.ftol(); // 5d3eb1: call 0x945640
        pc = 0x5d3eb6; continue;
      case 0x5d3eb6:
        R.m.w16(((R.esi + 0xd) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5d3eb6: mov word ptr [esi + 0xd], ax
        pc = 0x5d3eba; continue;
      case 0x5d3eba:
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 5d3eba: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 5d3ec0: push 0x40d00000
        R.push(0x1); // 5d3ec5: push 1
        R.push(0x6); // 5d3ec7: push 6
        R.push((R.esi >>> 0)); // 5d3ec9: push esi
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 5d3eca: call 0x7c1e30
        R.m.wf32(((R.esp + 0x2c) | 0) >>> 0, R.st[0]); R.fpop(); // 5d3ecf: fstp dword ptr [esp + 0x2c]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 5d3ed3: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 5d3ed9: push 0x40d00000
        R.push(0x11); // 5d3ede: push 0x11
        R.push(0x6); // 5d3ee0: push 6
        R.push((R.esi >>> 0)); // 5d3ee2: push esi
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 5d3ee3: call 0x7c1e30
        R.m.wf32(((R.esp + 0x28) | 0) >>> 0, R.st[0]); R.fpop(); // 5d3ee8: fstp dword ptr [esp + 0x28]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 5d3eec: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 5d3ef2: push 0x40d00000
        R.push(0x11); // 5d3ef7: push 0x11
        R.push(0x1); // 5d3ef9: push 1
        R.push((R.esi >>> 0)); // 5d3efb: push esi
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 5d3efc: call 0x7c1e30
        R.m.wf32(((R.esp + 0x44) | 0) >>> 0, R.st[0]); R.fpop(); // 5d3f01: fstp dword ptr [esp + 0x44]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 5d3f05: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 5d3f0b: push 0x40d00000
        R.push(0x1); // 5d3f10: push 1
        R.push(0x1); // 5d3f12: push 1
        R.push((R.esi >>> 0)); // 5d3f14: push esi
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 5d3f15: call 0x7c1e30
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 5d3f1a: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 25.0; // 5d3f1e: fmul qword ptr [0x968890]
        R.st[0] = R.st[0] + 50.0; // 5d3f24: fadd qword ptr [0x968ff8]
        R.st[0] = R.st[0] * 0.01; // 5d3f2a: fmul qword ptr [0x967898]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 5d3f30: fxch st(1)
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 5d3f32: fmulp st(1)
        R.fpush(100.0); // 5d3f34: fld qword ptr [0x9688a8]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 5d3f3a: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d3f3c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d3f3e: test ah, 1
        if (!R.zf) { pc = 0x5d3f5c; continue; } // 5d3f41: jne 0x5d3f5c
        pc = 0x5d3f43; continue;
      case 0x5d3f43:
        R.fpush(0.0); // 5d3f43: fld qword ptr [0x9689a0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 5d3f49: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d3f4b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 5d3f4d: test ah, 0x41
        if (!R.zf) { pc = 0x5d3f5c; continue; } // 5d3f50: jne 0x5d3f5c
        pc = 0x5d3f52; continue;
      case 0x5d3f52:
        R.fpop(); // 5d3f52: fstp st(0)
        R.fpush(0.0); // 5d3f54: fld qword ptr [0x9689a0]
        pc = 0x5d3f73; continue; // 5d3f5a: jmp 0x5d3f73
      case 0x5d3f5c:
        R.fpush(100.0); // 5d3f5c: fld qword ptr [0x9688a8]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 5d3f62: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d3f64: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d3f66: test ah, 1
        if (R.zf) { pc = 0x5d3f73; continue; } // 5d3f69: je 0x5d3f73
        pc = 0x5d3f6b; continue;
      case 0x5d3f6b:
        R.fpop(); // 5d3f6b: fstp st(0)
        R.fpush(100.0); // 5d3f6d: fld qword ptr [0x9688a8]
        pc = 0x5d3f73; continue;
      case 0x5d3f73:
        R.m.wf32(((R.esp + 0x5c) | 0) >>> 0, R.st[0]); // 5d3f73: fst dword ptr [esp + 0x5c]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x2c) | 0)); // 5d3f77: fadd dword ptr [esp + 0x2c]
        R.fcom(R.st[0], 0.0); // 5d3f7b: fcom dword ptr [0x968970]
        R.m.wf32(((R.esp + 0x60) | 0) >>> 0, R.st[0]); // 5d3f81: fst dword ptr [esp + 0x60]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d3f85: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 5d3f87: test ah, 0x40
        if (R.zf) { pc = 0x5d3f9a; continue; } // 5d3f8a: je 0x5d3f9a
        pc = 0x5d3f8c; continue;
      case 0x5d3f8c:
        R.fpop(); // 5d3f8c: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x4c) | 0))); // 5d3f8e: fld qword ptr [esp + 0x4c]
        R.st[0] = R.st[0] - 0.25; // 5d3f92: fsub qword ptr [0x9689e0]
        pc = 0x5d3fd7; continue; // 5d3f98: jmp 0x5d3fd7
      case 0x5d3f9a:
        R.fcom(R.st[0], 20.0); // 5d3f9a: fcom dword ptr [0x96afb0]
        R.fpush(R.f32(((R.esp + 0x5c) | 0))); // 5d3fa0: fld dword ptr [esp + 0x5c]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x44) | 0)); // 5d3fa4: fmul dword ptr [esp + 0x44]
        R.fpush(R.f32(((R.esp + 0x28) | 0))); // 5d3fa8: fld dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x2c) | 0)); // 5d3fac: fmul dword ptr [esp + 0x2c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d3fb0: fnstsw ax
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 5d3fb2: faddp st(1)
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d3fb4: test ah, 1
        if (R.zf) { pc = 0x5d3fd5; continue; } // 5d3fb7: je 0x5d3fd5
        pc = 0x5d3fb9; continue;
      case 0x5d3fb9:
        R.st[0] = R.st[0] / R.st[1]; // 5d3fb9: fdiv st(1)
        R.st[0] = R.st[0] * R.st[1]; // 5d3fbb: fmul st(1)
        R.fpush(20.0); // 5d3fbd: fld dword ptr [0x96afb0]
        R.st[0] = R.st[0] - R.st[2]; // 5d3fc3: fsub st(2)
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x4c) | 0)); // 5d3fc5: fmul qword ptr [esp + 0x4c]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 5d3fc9: faddp st(1)
        R.st[0] = R.st[0] * 0.05; // 5d3fcb: fmul qword ptr [0x967888]
        R.st[1] = R.st[0]; R.fpop(); // 5d3fd1: fstp st(1)
        pc = 0x5d3fd7; continue; // 5d3fd3: jmp 0x5d3fd7
      case 0x5d3fd5:
        R.st[1] = R.st[0] / R.st[1]; R.fpop(); // 5d3fd5: fdivrp st(1)
        pc = 0x5d3fd7; continue;
      case 0x5d3fd7:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 5d3fd7: fld dword ptr [esp + 0x20]
        R.fcom(R.st[0], 0.0); R.fpop(); // 5d3fdb: fcomp dword ptr [0x968970]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d3fe1: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 5d3fe3: test ah, 0x41
        if (!R.zf) { pc = 0x5d4070; continue; } // 5d3fe6: jne 0x5d4070
        pc = 0x5d3fec; continue;
      case 0x5d3fec:
        R.fpush(R.f32(((R.esp + 0x2c) | 0))); // 5d3fec: fld dword ptr [esp + 0x2c]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x20) | 0)); // 5d3ff0: fmul dword ptr [esp + 0x20]
        R.push(0xa); // 5d3ff4: push 0xa
        R.st[0] = R.st[0] * 0.01; // 5d3ff6: fmul qword ptr [0x967898]
        R.st[0] = R.st[0] + R.st[1]; // 5d3ffc: fadd st(1)
        R.m.wf32(((R.esp + 0x2c) | 0) >>> 0, R.st[0]); R.fpop(); // 5d3ffe: fstp dword ptr [esp + 0x2c]
        R.fpop(); // 5d4002: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x60) | 0))); // 5d4004: fld dword ptr [esp + 0x60]
        R.st[0] = R.st[0] * 0.5; // 5d4008: fmul dword ptr [0x968f18]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x30) | 0)); // 5d400e: fadd dword ptr [esp + 0x30]
        R.m.wf32(((R.esp + 0x48) | 0) >>> 0, R.st[0]); R.fpop(); // 5d4012: fstp dword ptr [esp + 0x48]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d4016: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 5d401b: add eax, 5
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d401e: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5d4021: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d4025: fild dword ptr [esp + 0x14]
        R.fcom(R.st[0], R.f32(((R.esp + 0x44) | 0))); R.fpop(); // 5d4029: fcomp dword ptr [esp + 0x44]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d402d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d402f: test ah, 1
        if (R.zf) { pc = 0x5d4039; continue; } // 5d4032: je 0x5d4039
        pc = 0x5d4034; continue;
      case 0x5d4034:
        R.m.w8(((R.esp + 0x48) | 0) >>> 0, 0x1); // 5d4034: mov byte ptr [esp + 0x48], 1
        pc = 0x5d4039; continue;
      case 0x5d4039:
        R.fpush(R.f32(((R.esp + 0x2c) | 0))); // 5d4039: fld dword ptr [esp + 0x2c]
        R.fcom(R.st[0], 0.0); R.fpop(); // 5d403d: fcomp dword ptr [0x968970]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d4043: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 5d4045: test ah, 0x40
        if (!R.zf) { pc = 0x5d406c; continue; } // 5d4048: jne 0x5d406c
        pc = 0x5d404a; continue;
      case 0x5d404a:
        R.sub(R.m.u8(((R.esi + 0x3c) | 0) >>> 0), 0xa, 8); // 5d404a: cmp byte ptr [esi + 0x3c], 0xa
        if (!R.cL) { pc = 0x5d406c; continue; } // 5d404e: jge 0x5d406c
        pc = 0x5d4050; continue;
      case 0x5d4050:
        R.sub(R.m.u8(((R.ebp + 0x5b) | 0) >>> 0), 0x5, 8); // 5d4050: cmp byte ptr [ebp + 0x5b], 5
        if (R.cLE) { pc = 0x5d406c; continue; } // 5d4054: jle 0x5d406c
        pc = 0x5d4056; continue;
      case 0x5d4056:
        R.push(0x1a); // 5d4056: push 0x1a
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d4058: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.ebp + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d405d: movsx ecx, byte ptr [ebp + 0x5b]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d4061: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5d4064: cmp ecx, eax
        if (R.cLE) { pc = 0x5d406c; continue; } // 5d4066: jle 0x5d406c
        pc = 0x5d4068; continue;
      case 0x5d4068:
        R.m.w8(((R.esp + 0x48) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x48) | 0) >>> 0), 1, 8)); // 5d4068: inc byte ptr [esp + 0x48]
        pc = 0x5d406c; continue;
      case 0x5d406c:
        R.fpush(R.f32(((R.esp + 0x28) | 0))); // 5d406c: fld dword ptr [esp + 0x28]
        pc = 0x5d4070; continue;
      case 0x5d4070:
        R.sub(((R.ebx >>> 0) & 0xff), 0x16, 8); // 5d4070: cmp bl, 0x16
        if (!R.cL) { pc = 0x5d40eb; continue; } // 5d4073: jge 0x5d40eb
        pc = 0x5d4075; continue;
      case 0x5d4075:
        R.fpush(R.f32(((R.esp + 0x60) | 0))); // 5d4075: fld dword ptr [esp + 0x60]
        R.fcom(R.st[0], 5.0); R.fpop(); // 5d4079: fcomp dword ptr [0x968990]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d407f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 5d4081: test ah, 0x41
        if (!R.zf) { pc = 0x5d40b5; continue; } // 5d4084: jne 0x5d40b5
        pc = 0x5d4086; continue;
      case 0x5d4086:
        R.edx = (((R.m.u16(((R.esi + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d4086: movsx edx, word ptr [esi + 0xb]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 5d408a: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d408e: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.025; // 5d4092: fmul qword ptr [0x968fa0]
        R.ftol(); // 5d4098: call 0x945640
        R.m.w16(((R.esi + 0xb) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5d409d: mov word ptr [esi + 0xb], ax
        R.eax = (((R.m.u16(((R.esi + 0x9) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d40a1: movsx eax, word ptr [esi + 9]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5d40a5: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d40a9: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.025; // 5d40ad: fmul qword ptr [0x968fa0]
        pc = 0x5d40e2; continue; // 5d40b3: jmp 0x5d40e2
      case 0x5d40b5:
        R.ecx = (((R.m.u16(((R.esi + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d40b5: movsx ecx, word ptr [esi + 0xb]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 5d40b9: mov dword ptr [esp + 0x14], ecx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d40bd: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.01; // 5d40c1: fmul qword ptr [0x96afa8]
        R.ftol(); // 5d40c7: call 0x945640
        R.m.w16(((R.esi + 0xb) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5d40cc: mov word ptr [esi + 0xb], ax
        R.edx = (((R.m.u16(((R.esi + 0x9) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d40d0: movsx edx, word ptr [esi + 9]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 5d40d4: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d40d8: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.01; // 5d40dc: fmul qword ptr [0x96afa8]
        pc = 0x5d40e2; continue;
      case 0x5d40e2:
        R.ftol(); // 5d40e2: call 0x945640
        R.m.w16(((R.esi + 0x9) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5d40e7: mov word ptr [esi + 9], ax
        pc = 0x5d40eb; continue;
      case 0x5d40eb:
        R.st[0] = R.st[0] - R.f64(((R.esp + 0x4c) | 0)); // 5d40eb: fsub qword ptr [esp + 0x4c]
        R.push(0xa); // 5d40ef: push 0xa
        R.st[0] = R.st[0] * 4.5; // 5d40f1: fmul qword ptr [0x96afa0]
        R.m.wf32(((R.esp + 0x64) | 0) >>> 0, R.st[0]); R.fpop(); // 5d40f7: fstp dword ptr [esp + 0x64]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d40fb: call 0x90cfc0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 5d4100: mov dword ptr [esp + 0x18], eax
        R.push(0xa); // 5d4104: push 0xa
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 5d4106: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.05; // 5d410a: fmul qword ptr [0x967888]
        R.m.wf32(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); R.fpop(); // 5d4110: fstp dword ptr [esp + 0x4c]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d4114: call 0x90cfc0
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 5d4119: mov dword ptr [esp + 0x1c], eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d411d: add esp, 8
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d4120: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.05; // 5d4124: fmul qword ptr [0x967888]
        R.st[0] = R.f32(((R.esp + 0x44) | 0)) - R.st[0]; // 5d412a: fsubr dword ptr [esp + 0x44]
        R.m.wf32(((R.esp + 0x44) | 0) >>> 0, R.st[0]); R.fpop(); // 5d412e: fstp dword ptr [esp + 0x44]
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 5d4132: fld dword ptr [esp + 0x20]
        R.fcom(R.st[0], 0.0); R.fpop(); // 5d4136: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d413c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 5d413e: test ah, 0x41
        if (!R.zf) { pc = 0x5d416c; continue; } // 5d4141: jne 0x5d416c
        pc = 0x5d4143; continue;
      case 0x5d4143:
        R.eax = (((R.m.u16(((R.esi + 0x7) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d4143: movsx eax, word ptr [esi + 7]
        R.push(0x40000000); // 5d4147: push 0x40000000
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 5d414c: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 5d4150: fild dword ptr [esp + 0x18]
        R.push(0x0); // 5d4154: push 0
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 5d4156: sub esp, 8
        R.m.wf64(((R.esp) | 0) >>> 0, R.st[0]); R.fpop(); // 5d4159: fstp qword ptr [esp]
        R.call(0x5d5a20, { n: 4, thisEcx: false, calleeClean: false, float: true }); // 5d415c: call 0x5d5a20
        R.st[0] = R.st[0] * 7.5e-05; // 5d4161: fmul qword ptr [0x96af98]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5d4167: add esp, 0x10
        pc = 0x5d4172; continue; // 5d416a: jmp 0x5d4172
      case 0x5d416c:
        R.fpush(0.0); // 5d416c: fld dword ptr [0x968970]
        pc = 0x5d4172; continue;
      case 0x5d4172:
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x44) | 0)); // 5d4172: fadd dword ptr [esp + 0x44]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x60) | 0)); // 5d4176: fadd dword ptr [esp + 0x60]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x20) | 0)); // 5d417a: fadd dword ptr [esp + 0x20]
        R.st[0] = R.st[0] + 7.0; // 5d417e: fadd qword ptr [0x968988]
        R.ftol(); // 5d4184: call 0x945640
        R.fpush(R.f32(((R.esp + 0x44) | 0))); // 5d4189: fld dword ptr [esp + 0x44]
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x20) | 0)); // 5d418d: fadd dword ptr [esp + 0x20]
        R.edi = ((R.eax >>> 0)) | 0; // 5d4191: mov edi, eax
        R.st[0] = R.st[0] + 6.5; // 5d4193: fadd qword ptr [0x96af90]
        R.ftol(); // 5d4199: call 0x945640
        R.sub(((R.edi >>> 0) & 0xffff), 0xc, 16); // 5d419e: cmp di, 0xc
        if (R.cLE) { pc = 0x5d41ab; continue; } // 5d41a2: jle 0x5d41ab
        pc = 0x5d41a4; continue;
      case 0x5d41a4:
        R.edi = (0xc) | 0; // 5d41a4: mov edi, 0xc
        pc = 0x5d41b2; continue; // 5d41a9: jmp 0x5d41b2
      case 0x5d41ab:
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 5d41ab: test di, di
        if (!R.cL) { pc = 0x5d41b2; continue; } // 5d41ae: jge 0x5d41b2
        pc = 0x5d41b0; continue;
      case 0x5d41b0:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5d41b0: xor edi, edi
        pc = 0x5d41b2; continue;
      case 0x5d41b2:
        R.sub(((R.eax >>> 0) & 0xffff), 0xc, 16); // 5d41b2: cmp ax, 0xc
        if (R.cLE) { pc = 0x5d41bf; continue; } // 5d41b6: jle 0x5d41bf
        pc = 0x5d41b8; continue;
      case 0x5d41b8:
        R.eax = (0xc) | 0; // 5d41b8: mov eax, 0xc
        pc = 0x5d41c6; continue; // 5d41bd: jmp 0x5d41c6
      case 0x5d41bf:
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 5d41bf: test ax, ax
        if (!R.cL) { pc = 0x5d41c6; continue; } // 5d41c2: jge 0x5d41c6
        pc = 0x5d41c4; continue;
      case 0x5d41c4:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5d41c4: xor eax, eax
        pc = 0x5d41c6; continue;
      case 0x5d41c6:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d41c6: movsx eax, ax
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d41c9: movsx ecx, di
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax * 2 + 0x9cd21c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d41cc: mov ax, word ptr [eax*2 + 0x9cd21c]
        R.edi = (0xfffffff8) | 0; // 5d41d4: mov edi, 0xfffffff8
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx * 2 + 0x9cd21c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d41d9: mov dx, word ptr [ecx*2 + 0x9cd21c]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 5d41e1: cmp ax, di
        R.m.w16(((R.esp + 0x28) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5d41e4: mov word ptr [esp + 0x28], dx
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.edi >>> 0)); // 5d41e9: mov dword ptr [esp + 0x5c], edi
        if (R.cL) { pc = 0x5d41f3; continue; } // 5d41ed: jl 0x5d41f3
        pc = 0x5d41ef; continue;
      case 0x5d41ef:
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.eax >>> 0)); // 5d41ef: mov dword ptr [esp + 0x5c], eax
        pc = 0x5d41f3; continue;
      case 0x5d41f3:
        R.push(0x3e8); // 5d41f3: push 0x3e8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d41f8: call 0x90cfc0
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5d41fd: mov ecx, dword ptr [ebp]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d4200: add esp, 4
        R.ebx = (0xfffffe0c) | 0; // 5d4203: mov ebx, 0xfffffe0c
        R.push((R.ecx >>> 0)); // 5d4208: push ecx
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 5d4209: mov ecx, dword ptr [0xb63d28]
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d420f: sub ebx, eax
        R.call(0x62c3d0, { n: 1, thisEcx: true, calleeClean: true }); // 5d4211: call 0x62c3d0
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d4216: movsx edx, ax
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 5d4219: cmp edx, ebx
        if (!R.cL) { pc = 0x5d4238; continue; } // 5d421b: jge 0x5d4238
        pc = 0x5d421d; continue;
      case 0x5d421d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x3f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d421d: mov al, byte ptr [esp + 0x3f]
        R.sub(((R.eax >>> 0) & 0xff), 0x1c, 8); // 5d4221: cmp al, 0x1c
        if (!R.cLE) { pc = 0x5d430c; continue; } // 5d4223: jg 0x5d430c
        pc = 0x5d4229; continue;
      case 0x5d4229:
        R.sub(((R.eax >>> 0) & 0xff), 0x18, 8); // 5d4229: cmp al, 0x18
        if (R.cLE) { pc = 0x5d4320; continue; } // 5d422b: jle 0x5d4320
        pc = 0x5d4231; continue;
      case 0x5d4231:
        R.push(0x2); // 5d4231: push 2
        pc = 0x5d430e; continue; // 5d4233: jmp 0x5d430e
      case 0x5d4238:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5d4238: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 5d423b: mov ecx, dword ptr [0xb63d28]
        R.push((R.eax >>> 0)); // 5d4241: push eax
        R.call(0x62c3d0, { n: 1, thisEcx: true, calleeClean: true }); // 5d4242: call 0x62c3d0
        R.push(0x2ee); // 5d4247: push 0x2ee
        R.ebx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d424c: movsx ebx, ax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d424f: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0x2ee, 32)) | 0; // 5d4254: add eax, 0x2ee
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d4259: add esp, 4
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5d425c: cmp ebx, eax
        if (R.cLE) { pc = 0x5d4320; continue; } // 5d425e: jle 0x5d4320
        pc = 0x5d4264; continue;
      case 0x5d4264:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 5d4264: fld dword ptr [esp + 0x20]
        R.fcom(R.st[0], 0.0); R.fpop(); // 5d4268: fcomp dword ptr [0x968970]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d426e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 5d4270: test ah, 0x41
        if (!R.zf) { pc = 0x5d430c; continue; } // 5d4273: jne 0x5d430c
        pc = 0x5d4279; continue;
      case 0x5d4279:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5d4279: mov ecx, dword ptr [ebp]
        R.push((R.ecx >>> 0)); // 5d427c: push ecx
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 5d427d: mov ecx, dword ptr [0xb63d28]
        R.call(0x62c3d0, { n: 1, thisEcx: true, calleeClean: true }); // 5d4283: call 0x62c3d0
        R.push(0xc8); // 5d4288: push 0xc8
        R.ebx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d428d: movsx ebx, ax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d4290: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0x3e8, 32)) | 0; // 5d4295: add eax, 0x3e8
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d429a: add esp, 4
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5d429d: cmp ebx, eax
        if (R.cLE) { pc = 0x5d430c; continue; } // 5d429f: jle 0x5d430c
        pc = 0x5d42a1; continue;
      case 0x5d42a1:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 5d42a1: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 25.0; // 5d42a5: fmul dword ptr [0x96af88]
        R.ftol(); // 5d42ab: call 0x945640
        R.push((R.eax >>> 0)); // 5d42b0: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d42b1: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5d42b6: mov ecx, dword ptr [esp + 0x2c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d42ba: add esp, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d42bd: sub ecx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x3f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d42bf: mov al, byte ptr [esp + 0x3f]
        R.sub(((R.eax >>> 0) & 0xff), 0x13, 8); // 5d42c3: cmp al, 0x13
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 5d42c5: mov dword ptr [esp + 0x28], ecx
        if (!R.cL) { pc = 0x5d42d6; continue; } // 5d42c9: jge 0x5d42d6
        pc = 0x5d42cb; continue;
      case 0x5d42cb:
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 5d42cb: cmp cx, di
        if (!R.cL) { pc = 0x5d430c; continue; } // 5d42ce: jge 0x5d430c
        pc = 0x5d42d0; continue;
      case 0x5d42d0:
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edi >>> 0)); // 5d42d0: mov dword ptr [esp + 0x28], edi
        pc = 0x5d430c; continue; // 5d42d4: jmp 0x5d430c
      case 0x5d42d6:
        R.sub(((R.eax >>> 0) & 0xff), 0x17, 8); // 5d42d6: cmp al, 0x17
        if (!R.cL) { pc = 0x5d42ea; continue; } // 5d42d8: jge 0x5d42ea
        pc = 0x5d42da; continue;
      case 0x5d42da:
        R.sub(((R.ecx >>> 0) & 0xffff), 0xfffb, 16); // 5d42da: cmp cx, -5
        if (!R.cL) { pc = 0x5d430c; continue; } // 5d42de: jge 0x5d430c
        pc = 0x5d42e0; continue;
      case 0x5d42e0:
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0xfffffffb); // 5d42e0: mov dword ptr [esp + 0x28], 0xfffffffb
        pc = 0x5d430c; continue; // 5d42e8: jmp 0x5d430c
      case 0x5d42ea:
        R.sub(((R.eax >>> 0) & 0xff), 0x1e, 8); // 5d42ea: cmp al, 0x1e
        if (!R.cL) { pc = 0x5d42fe; continue; } // 5d42ec: jge 0x5d42fe
        pc = 0x5d42ee; continue;
      case 0x5d42ee:
        R.sub(((R.ecx >>> 0) & 0xffff), 0xfffd, 16); // 5d42ee: cmp cx, -3
        if (!R.cL) { pc = 0x5d430c; continue; } // 5d42f2: jge 0x5d430c
        pc = 0x5d42f4; continue;
      case 0x5d42f4:
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0xfffffffd); // 5d42f4: mov dword ptr [esp + 0x28], 0xfffffffd
        pc = 0x5d430c; continue; // 5d42fc: jmp 0x5d430c
      case 0x5d42fe:
        R.sub(((R.ecx >>> 0) & 0xffff), 0xffec, 16); // 5d42fe: cmp cx, -0x14
        if (!R.cL) { pc = 0x5d430c; continue; } // 5d4302: jge 0x5d430c
        pc = 0x5d4304; continue;
      case 0x5d4304:
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0xffffffec); // 5d4304: mov dword ptr [esp + 0x28], 0xffffffec
        pc = 0x5d430c; continue;
      case 0x5d430c:
        R.push(0x3); // 5d430c: push 3
        pc = 0x5d430e; continue;
      case 0x5d430e:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d430e: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x4c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d4313: mov cl, byte ptr [esp + 0x4c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d4317: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d431a: sub cl, al
        R.m.w8(((R.esp + 0x48) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5d431c: mov byte ptr [esp + 0x48], cl
        pc = 0x5d4320; continue;
      case 0x5d4320:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 5d4320: mov ecx, dword ptr [0xb63d28]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5d4326: test ecx, ecx
        if (R.zf) { pc = 0x5d4384; continue; } // 5d4328: je 0x5d4384
        pc = 0x5d432a; continue;
      case 0x5d432a:
        R.push((R.ebp >>> 0)); // 5d432a: push ebp
        R.call(0x62ed70, { n: 1, thisEcx: true, calleeClean: true }); // 5d432b: call 0x62ed70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d4330: test eax, eax
        if (R.zf) { pc = 0x5d4384; continue; } // 5d4332: je 0x5d4384
        pc = 0x5d4334; continue;
      case 0x5d4334:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 5d4334: mov ecx, dword ptr [0xb63d28]
        R.push((R.ebp >>> 0)); // 5d433a: push ebp
        R.call(0x62ed70, { n: 1, thisEcx: true, calleeClean: true }); // 5d433b: call 0x62ed70
        R.edx = (((R.m.u16(((R.eax + 0x2c) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d4340: movsx edx, word ptr [eax + 0x2c]
        R.push((R.edx >>> 0)); // 5d4344: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d4345: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d434a: add esp, 4
        R.sub((R.eax >>> 0), 0x1e, 32); // 5d434d: cmp eax, 0x1e
        if (R.cLE) { pc = 0x5d4384; continue; } // 5d4350: jle 0x5d4384
        pc = 0x5d4352; continue;
      case 0x5d4352:
        R.push(0xfffffffb); // 5d4352: push -5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d4354: call 0x90cfc0
        R.push(0xa); // 5d4359: push 0xa
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 5d435b: mov dword ptr [esp + 0x30], eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d435f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d4364: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d4367: test eax, eax
        if (!R.zf) { pc = 0x5d437f; continue; } // 5d4369: jne 0x5d437f
        pc = 0x5d436b; continue;
      case 0x5d436b:
        R.push(0x2); // 5d436b: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d436d: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x4c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d4372: mov cl, byte ptr [esp + 0x4c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d4376: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d4379: sub cl, al
        R.m.w8(((R.esp + 0x48) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5d437b: mov byte ptr [esp + 0x48], cl
        pc = 0x5d437f; continue;
      case 0x5d437f:
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, 0x1); // 5d437f: mov byte ptr [esp + 0x58], 1
        pc = 0x5d4384; continue;
      case 0x5d4384:
        R.sub(R.m.u16(((R.esp + 0x28) | 0) >>> 0), 0x0, 16); // 5d4384: cmp word ptr [esp + 0x28], 0
        R.ebx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5d438a: mov ebx, dword ptr [esp + 0x30]
        if (R.cLE) { pc = 0x5d46b1; continue; } // 5d438e: jle 0x5d46b1
        pc = 0x5d4394; continue;
      case 0x5d4394:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 5d4394: test ebx, ebx
        if (!R.zf) { pc = 0x5d43b5; continue; } // 5d4396: jne 0x5d43b5
        pc = 0x5d4398; continue;
      case 0x5d4398:
        R.eax = (((R.m.u16(((R.esp + 0x28) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d4398: movsx eax, word ptr [esp + 0x28]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5d439d: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d43a1: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.2; // 5d43a5: fmul qword ptr [0x968918]
        R.ftol(); // 5d43ab: call 0x945640
        pc = 0x5d46ad; continue; // 5d43b0: jmp 0x5d46ad
      case 0x5d43b5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x7f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d43b5: mov al, byte ptr [ebx + 0x7f]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d43b8: test al, al
        if (R.zf) { pc = 0x5d43cf; continue; } // 5d43ba: je 0x5d43cf
        pc = 0x5d43bc; continue;
      case 0x5d43bc:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d43bc: movsx ecx, al
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 5d43bf: mov dword ptr [esp + 0x14], ecx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d43c3: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.03759398496240601; // 5d43c7: fmul qword ptr [0x96af80]
        pc = 0x5d43e4; continue; // 5d43cd: jmp 0x5d43e4
      case 0x5d43cf:
        R.edx = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d43cf: movsx edx, word ptr [ebx + 0x80]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 5d43d6: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d43da: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 7.518796992481203e-05; // 5d43de: fmul qword ptr [0x96af78]
        pc = 0x5d43e4; continue;
      case 0x5d43e4:
        R.st[0] = R.st[0] + 0.75; // 5d43e4: fadd qword ptr [0x969040]
        R.push(0x0); // 5d43ea: push 0
        R.push(0x0); // 5d43ec: push 0
        R.push(0x1); // 5d43ee: push 1
        R.push(0x1); // 5d43f0: push 1
        R.st[0] = R.st[0] * 0.5; // 5d43f2: fmul dword ptr [0x968f18]
        R.push((R.ebx >>> 0)); // 5d43f8: push ebx
        R.m.wf32(((R.esp + 0x40) | 0) >>> 0, R.st[0]); R.fpop(); // 5d43f9: fstp dword ptr [esp + 0x40]
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 5d43fd: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5d4402: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d4405: test eax, eax
        if (!R.zf) { pc = 0x5d4438; continue; } // 5d4407: jne 0x5d4438
        pc = 0x5d4409; continue;
      case 0x5d4409:
        R.eax = (R.m.u32(((R.ebx + 0xcf) | 0) >>> 0)) | 0; // 5d4409: mov eax, dword ptr [ebx + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d440f: test eax, eax
        if (R.zf) { pc = 0x5d4438; continue; } // 5d4411: je 0x5d4438
        pc = 0x5d4413; continue;
      case 0x5d4413:
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 5d4413: mov eax, dword ptr [eax + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d4416: test eax, eax
        if (R.zf) { pc = 0x5d4438; continue; } // 5d4418: je 0x5d4438
        pc = 0x5d441a; continue;
      case 0x5d441a:
        R.eax = (((R.m.u8(((R.eax + 0x22) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d441a: movsx eax, byte ptr [eax + 0x22]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5d441e: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d4422: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.03759398496240601; // 5d4426: fmul qword ptr [0x96af80]
        R.st[0] = R.st[0] + 0.75; // 5d442c: fadd qword ptr [0x969040]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x2c) | 0)); // 5d4432: fmul dword ptr [esp + 0x2c]
        pc = 0x5d4442; continue; // 5d4436: jmp 0x5d4442
      case 0x5d4438:
        R.fpush(R.f32(((R.esp + 0x2c) | 0))); // 5d4438: fld dword ptr [esp + 0x2c]
        R.st[0] = R.st[0] * 1.309999942779541; // 5d443c: fmul dword ptr [0x96af70]
        pc = 0x5d4442; continue;
      case 0x5d4442:
        R.m.wf32(((R.esp + 0x2c) | 0) >>> 0, R.st[0]); R.fpop(); // 5d4442: fstp dword ptr [esp + 0x2c]
        R.edi = (R.m.u32(((R.esp + 0x80) | 0) >>> 0)) | 0; // 5d4446: mov edi, dword ptr [esp + 0x80]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 5d444d: or cl, 0xff
        R.m.w8(((R.esp + 0x27) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5d4450: mov byte ptr [esp + 0x27], cl
        pc = 0x5d4454; continue;
      case 0x5d4454:
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 5d4454: cmp cl, 0xff
        if (!R.zf) { pc = 0x5d4461; continue; } // 5d4457: jne 0x5d4461
        pc = 0x5d4459; continue;
      case 0x5d4459:
        R.edi = (R.m.u32(((R.ebx + 0xd3) | 0) >>> 0)) | 0; // 5d4459: mov edi, dword ptr [ebx + 0xd3]
        pc = 0x5d4471; continue; // 5d445f: jmp 0x5d4471
      case 0x5d4461:
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d4461: movsx edx, cl
        R.eax = (R.m.u32(((R.ebx + R.edx * 4 + 0x19f) | 0) >>> 0)) | 0; // 5d4464: mov eax, dword ptr [ebx + edx*4 + 0x19f]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d446b: test eax, eax
        if (R.zf) { pc = 0x5d4471; continue; } // 5d446d: je 0x5d4471
        pc = 0x5d446f; continue;
      case 0x5d446f:
        R.edi = ((R.eax >>> 0)) | 0; // 5d446f: mov edi, eax
        pc = 0x5d4471; continue;
      case 0x5d4471:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5d4471: test edi, edi
        if (R.zf) { pc = 0x5d45ad; continue; } // 5d4473: je 0x5d45ad
        pc = 0x5d4479; continue;
      case 0x5d4479:
        R.eax = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 5d4479: mov eax, dword ptr [edi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d447c: test eax, eax
        if (R.zf) { pc = 0x5d45ad; continue; } // 5d447e: je 0x5d45ad
        pc = 0x5d4484; continue;
      case 0x5d4484:
        R.ecx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5d4484: mov ecx, dword ptr [ebp + 0x61]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5d4487: test ecx, ecx
        if (R.zf) { pc = 0x5d453e; continue; } // 5d4489: je 0x5d453e
        pc = 0x5d448f; continue;
      case 0x5d448f:
        R.sub(R.m.u8(((R.ecx + 0xf) | 0) >>> 0), 0x14, 8); // 5d448f: cmp byte ptr [ecx + 0xf], 0x14
        if (!R.zf) { pc = 0x5d449b; continue; } // 5d4493: jne 0x5d449b
        pc = 0x5d4495; continue;
      case 0x5d4495:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d4495: mov cl, byte ptr [eax + 0x11]
        R.push((R.ecx >>> 0)); // 5d4498: push ecx
        pc = 0x5d449f; continue; // 5d4499: jmp 0x5d449f
      case 0x5d449b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d449b: mov dl, byte ptr [eax + 0x10]
        R.push((R.edx >>> 0)); // 5d449e: push edx
        pc = 0x5d449f; continue;
      case 0x5d449f:
        R.push((R.eax >>> 0)); // 5d449f: push eax
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 5d44a0: call 0x544410
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5d44a5: mov bl, al
        R.eax = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 5d44a7: mov eax, dword ptr [edi + 0x69]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d44aa: add esp, 8
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d44ad: mov cl, byte ptr [eax + 0x1b]
        R.push((R.ecx >>> 0)); // 5d44b0: push ecx
        R.push((R.eax >>> 0)); // 5d44b1: push eax
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 5d44b2: call 0x544410
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d44b7: add esp, 8
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 5d44ba: cmp al, 0xf
        if (R.cLE) { pc = 0x5d44ca; continue; } // 5d44bc: jle 0x5d44ca
        pc = 0x5d44be; continue;
      case 0x5d44be:
        R.push(0x3); // 5d44be: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d44c0: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d44c5: add esp, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d44c8: add bl, al
        pc = 0x5d44ca; continue;
      case 0x5d44ca:
        R.sub(R.m.u8(((R.ebp + 0x5b) | 0) >>> 0), 0x6, 8); // 5d44ca: cmp byte ptr [ebp + 0x5b], 6
        if (!R.cL) { pc = 0x5d44f3; continue; } // 5d44ce: jge 0x5d44f3
        pc = 0x5d44d0; continue;
      case 0x5d44d0:
        R.edx = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 5d44d0: mov edx, dword ptr [edi + 0x69]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d44d3: mov al, byte ptr [edx + 0x14]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 5d44d6: cmp al, 6
        if (!R.cL) { pc = 0x5d44ed; continue; } // 5d44d8: jge 0x5d44ed
        pc = 0x5d44da; continue;
      case 0x5d44da:
        R.push(0x5); // 5d44da: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d44dc: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 5d44e1: or cl, 0xff
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d44e4: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d44e7: sub cl, al
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d44e9: add bl, cl
        pc = 0x5d44f3; continue; // 5d44eb: jmp 0x5d44f3
      case 0x5d44ed:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 5d44ed: cmp al, 0xf
        if (!R.cL) { pc = 0x5d44f3; continue; } // 5d44ef: jge 0x5d44f3
        pc = 0x5d44f1; continue;
      case 0x5d44f1:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 5d44f1: dec bl
        pc = 0x5d44f3; continue;
      case 0x5d44f3:
        R.sub(R.m.u8(((R.ebp + 0x5a) | 0) >>> 0), 0x6, 8); // 5d44f3: cmp byte ptr [ebp + 0x5a], 6
        if (!R.cL) { pc = 0x5d4540; continue; } // 5d44f7: jge 0x5d4540
        pc = 0x5d44f9; continue;
      case 0x5d44f9:
        R.eax = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 5d44f9: mov eax, dword ptr [edi + 0x69]
        R.sub(R.m.u8(((R.eax + 0x14) | 0) >>> 0), 0xa, 8); // 5d44fc: cmp byte ptr [eax + 0x14], 0xa
        if (R.cLE) { pc = 0x5d4540; continue; } // 5d4500: jle 0x5d4540
        pc = 0x5d4502; continue;
      case 0x5d4502:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d4502: mov dl, byte ptr [eax + 0x19]
        R.push((R.edx >>> 0)); // 5d4505: push edx
        R.push((R.eax >>> 0)); // 5d4506: push eax
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 5d4507: call 0x544410
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d450c: add esp, 8
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 5d450f: cmp al, 6
        if (!R.cL) { pc = 0x5d4526; continue; } // 5d4511: jge 0x5d4526
        pc = 0x5d4513; continue;
      case 0x5d4513:
        R.push(0x5); // 5d4513: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d4515: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 5d451a: or cl, 0xff
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d451d: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d4520: sub cl, al
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d4522: add bl, cl
        pc = 0x5d4540; continue; // 5d4524: jmp 0x5d4540
      case 0x5d4526:
        R.eax = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 5d4526: mov eax, dword ptr [edi + 0x69]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d4529: mov dl, byte ptr [eax + 0x19]
        R.push((R.edx >>> 0)); // 5d452c: push edx
        R.push((R.eax >>> 0)); // 5d452d: push eax
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 5d452e: call 0x544410
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d4533: add esp, 8
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 5d4536: cmp al, 0xf
        if (!R.cL) { pc = 0x5d4540; continue; } // 5d4538: jge 0x5d4540
        pc = 0x5d453a; continue;
      case 0x5d453a:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 5d453a: dec bl
        pc = 0x5d4540; continue; // 5d453c: jmp 0x5d4540
      case 0x5d453e:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 5d453e: mov bl, 5
        pc = 0x5d4540; continue;
      case 0x5d4540:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x3f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d4540: mov al, byte ptr [esp + 0x3f]
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 5d4544: cmp al, 0x14
        if (!R.cL) { pc = 0x5d4565; continue; } // 5d4546: jge 0x5d4565
        pc = 0x5d4548; continue;
      case 0x5d4548:
        R.eax = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 5d4548: mov eax, dword ptr [edi + 0x69]
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d454b: movsx edx, bl
        R.ecx = (((R.m.u8(((R.eax + 0x22) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d454e: movsx ecx, byte ptr [eax + 0x22]
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 5d4552: lea eax, [edx + ecx*2]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5d4555: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d4559: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.33; // 5d455d: fmul qword ptr [0x968f78]
        pc = 0x5d4591; continue; // 5d4563: jmp 0x5d4591
      case 0x5d4565:
        R.sub(((R.eax >>> 0) & 0xff), 0x17, 8); // 5d4565: cmp al, 0x17
        if (!R.cL) { pc = 0x5d4586; continue; } // 5d4567: jge 0x5d4586
        pc = 0x5d4569; continue;
      case 0x5d4569:
        R.ecx = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 5d4569: mov ecx, dword ptr [edi + 0x69]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d456c: movsx eax, bl
        R.edx = (((R.m.u8(((R.ecx + 0x22) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d456f: movsx edx, byte ptr [ecx + 0x22]
        R.ecx = (((R.edx + R.eax * 2) | 0)) | 0; // 5d4573: lea ecx, [edx + eax*2]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 5d4576: mov dword ptr [esp + 0x14], ecx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d457a: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.33; // 5d457e: fmul qword ptr [0x968f78]
        pc = 0x5d4591; continue; // 5d4584: jmp 0x5d4591
      case 0x5d4586:
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d4586: movsx edx, bl
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 5d4589: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d458d: fild dword ptr [esp + 0x14]
        pc = 0x5d4591; continue;
      case 0x5d4591:
        R.st[0] = R.st[0] * 0.018796992481203006; // 5d4591: fmul qword ptr [0x96af68]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d4597: mov cl, byte ptr [esp + 0x27]
        R.ebx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5d459b: mov ebx, dword ptr [esp + 0x30]
        R.st[0] = R.st[0] + 0.875; // 5d459f: fadd qword ptr [0x96a678]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x2c) | 0)); // 5d45a5: fmul dword ptr [esp + 0x2c]
        R.m.wf32(((R.esp + 0x2c) | 0) >>> 0, R.st[0]); R.fpop(); // 5d45a9: fstp dword ptr [esp + 0x2c]
        pc = 0x5d45ad; continue;
      case 0x5d45ad:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5d45ad: inc cl
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 5d45af: cmp cl, 5
        R.m.w8(((R.esp + 0x27) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5d45b2: mov byte ptr [esp + 0x27], cl
        if (R.cL) { pc = 0x5d4454; continue; } // 5d45b6: jl 0x5d4454
        pc = 0x5d45bc; continue;
      case 0x5d45bc:
        R.eax = (R.m.u32(((R.ebx + 0x57) | 0) >>> 0)) | 0; // 5d45bc: mov eax, dword ptr [ebx + 0x57]
        R.m.w32(((R.esp + 0x80) | 0) >>> 0, (R.edi >>> 0)); // 5d45bf: mov dword ptr [esp + 0x80], edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d45c6: test eax, eax
        if (R.zf) { pc = 0x5d45de; continue; } // 5d45c8: je 0x5d45de
        pc = 0x5d45ca; continue;
      case 0x5d45ca:
        R.eax = (((R.m.u16(((R.eax + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d45ca: movsx eax, word ptr [eax + 0x69]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5d45ce: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d45d2: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.03257328990228013; // 5d45d6: fmul qword ptr [0x96af60]
        pc = 0x5d45f3; continue; // 5d45dc: jmp 0x5d45f3
      case 0x5d45de:
        R.ecx = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d45de: movsx ecx, word ptr [ebx + 0x80]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 5d45e5: mov dword ptr [esp + 0x14], ecx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d45e9: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 6.514657980456026e-05; // 5d45ed: fmul qword ptr [0x96af58]
        pc = 0x5d45f3; continue;
      case 0x5d45f3:
        R.st[0] = R.st[0] + 0.5; // 5d45f3: fadd qword ptr [0x968968]
        R.fcom(R.st[0], 1.0); // 5d45f9: fcom qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d45ff: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 5d4601: test ah, 0x41
        if (!R.zf) { pc = 0x5d460e; continue; } // 5d4604: jne 0x5d460e
        pc = 0x5d4606; continue;
      case 0x5d4606:
        R.fpop(); // 5d4606: fstp st(0)
        R.fpush(1.0); // 5d4608: fld dword ptr [0x968e70]
        pc = 0x5d460e; continue;
      case 0x5d460e:
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x2c) | 0)); // 5d460e: fmul dword ptr [esp + 0x2c]
        R.push(0x5); // 5d4612: push 5
        R.m.wf32(((R.esp + 0x30) | 0) >>> 0, R.st[0]); R.fpop(); // 5d4614: fstp dword ptr [esp + 0x30]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d4618: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d461d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d4620: test eax, eax
        if (!R.zf) { pc = 0x5d462c; continue; } // 5d4622: jne 0x5d462c
        pc = 0x5d4624; continue;
      case 0x5d4624:
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x3f800000); // 5d4624: mov dword ptr [esp + 0x2c], 0x3f800000
        pc = 0x5d462c; continue;
      case 0x5d462c:
        R.fpush(R.f32(((R.esp + 0x2c) | 0))); // 5d462c: fld dword ptr [esp + 0x2c]
        R.fcom(R.st[0], 0.1); R.fpop(); // 5d4630: fcomp qword ptr [0x967880]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d4636: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d4638: test ah, 1
        if (R.zf) { pc = 0x5d4645; continue; } // 5d463b: je 0x5d4645
        pc = 0x5d463d; continue;
      case 0x5d463d:
        R.fpush(0.1); // 5d463d: fld qword ptr [0x967880]
        pc = 0x5d4662; continue; // 5d4643: jmp 0x5d4662
      case 0x5d4645:
        R.fpush(R.f32(((R.esp + 0x2c) | 0))); // 5d4645: fld dword ptr [esp + 0x2c]
        R.fcom(R.st[0], 3.0); R.fpop(); // 5d4649: fcomp qword ptr [0x968930]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d464f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 5d4651: test ah, 0x41
        if (!R.zf) { pc = 0x5d465e; continue; } // 5d4654: jne 0x5d465e
        pc = 0x5d4656; continue;
      case 0x5d4656:
        R.fpush(3.0); // 5d4656: fld qword ptr [0x968930]
        pc = 0x5d4662; continue; // 5d465c: jmp 0x5d4662
      case 0x5d465e:
        R.fpush(R.f32(((R.esp + 0x2c) | 0))); // 5d465e: fld dword ptr [esp + 0x2c]
        pc = 0x5d4662; continue;
      case 0x5d4662:
        R.edi = (((R.m.u16(((R.esp + 0x28) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d4662: movsx edi, word ptr [esp + 0x28]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edi >>> 0)); // 5d4667: mov dword ptr [esp + 0x2c], edi
        R.fpush(R.m.s32(((R.esp + 0x2c) | 0) >>> 0)); // 5d466b: fild dword ptr [esp + 0x2c]
        R.st[0] = R.st[0] * R.st[1]; // 5d466f: fmul st(1)
        R.ftol(); // 5d4671: call 0x945640
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d4676: movsx eax, ax
        R.fpop(); // 5d4679: fstp st(0)
        R.ecx = (((R.edi + -0x5) | 0)) | 0; // 5d467b: lea ecx, [edi - 5]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5d467e: cmp ecx, eax
        if (R.cLE) { pc = 0x5d4686; continue; } // 5d4680: jle 0x5d4686
        pc = 0x5d4682; continue;
      case 0x5d4682:
        R.eax = ((R.ecx >>> 0)) | 0; // 5d4682: mov eax, ecx
        pc = 0x5d468f; continue; // 5d4684: jmp 0x5d468f
      case 0x5d4686:
        R.edi = (R.add((R.edi >>> 0), 0x5, 32)) | 0; // 5d4686: add edi, 5
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 5d4689: cmp edi, eax
        if (!R.cL) { pc = 0x5d468f; continue; } // 5d468b: jge 0x5d468f
        pc = 0x5d468d; continue;
      case 0x5d468d:
        R.eax = ((R.edi >>> 0)) | 0; // 5d468d: mov eax, edi
        pc = 0x5d468f; continue;
      case 0x5d468f:
        R.sub(((R.eax >>> 0) & 0xffff), 0x2, 16); // 5d468f: cmp ax, 2
        if (!R.cL) { pc = 0x5d469f; continue; } // 5d4693: jge 0x5d469f
        pc = 0x5d4695; continue;
      case 0x5d4695:
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x2); // 5d4695: mov dword ptr [esp + 0x28], 2
        pc = 0x5d46b1; continue; // 5d469d: jmp 0x5d46b1
      case 0x5d469f:
        R.sub(((R.eax >>> 0) & 0xffff), 0x19, 16); // 5d469f: cmp ax, 0x19
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x19); // 5d46a3: mov dword ptr [esp + 0x28], 0x19
        if (!R.cLE) { pc = 0x5d46b1; continue; } // 5d46ab: jg 0x5d46b1
        pc = 0x5d46ad; continue;
      case 0x5d46ad:
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 5d46ad: mov dword ptr [esp + 0x28], eax
        pc = 0x5d46b1; continue;
      case 0x5d46b1:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5d46b1: mov edx, dword ptr [ebp]
        R.edx = (R.logic((R.edx >>> 0) & 0x80000003, 32)) | 0; // 5d46b4: and edx, 0x80000003
        if (!R.sf) { pc = 0x5d46c1; continue; } // 5d46ba: jns 0x5d46c1
        pc = 0x5d46bc; continue;
      case 0x5d46bc:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5d46bc: dec edx
        R.edx = (R.logic((R.edx >>> 0) | 0xfffffffc, 32)) | 0; // 5d46bd: or edx, 0xfffffffc
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5d46c0: inc edx
        pc = 0x5d46c1; continue;
      case 0x5d46c1:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5d46c1: mov eax, dword ptr [esp + 0x34]
        R.edx = (R.add((R.edx >>> 0), 0x18, 32)) | 0; // 5d46c5: add edx, 0x18
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5d46c8: cmp eax, edx
        if (!R.cL) { pc = 0x5d46fc; continue; } // 5d46ca: jge 0x5d46fc
        pc = 0x5d46cc; continue;
      case 0x5d46cc:
        R.sub(R.m.u16(((R.esp + 0x28) | 0) >>> 0), 0x0, 16); // 5d46cc: cmp word ptr [esp + 0x28], 0
        if (!R.cL) { pc = 0x5d46fc; continue; } // 5d46d2: jge 0x5d46fc
        pc = 0x5d46d4; continue;
      case 0x5d46d4:
        R.eax = (((R.m.u8(((R.ebp + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d46d4: movsx eax, byte ptr [ebp + 0x5b]
        R.push((R.eax >>> 0)); // 5d46d8: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d46d9: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d46de: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d46e1: test eax, eax
        if (R.zf) { pc = 0x5d46fc; continue; } // 5d46e3: je 0x5d46fc
        pc = 0x5d46e5; continue;
      case 0x5d46e5:
        R.ecx = (((R.m.u16(((R.esp + 0x28) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d46e5: movsx ecx, word ptr [esp + 0x28]
        R.push((R.ecx >>> 0)); // 5d46ea: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d46eb: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d46f0: add esp, 4
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 5d46f3: mov dword ptr [esp + 0x28], eax
        pc = 0x5d4800; continue; // 5d46f7: jmp 0x5d4800
      case 0x5d46fc:
        R.sub(R.m.u8(((R.esp + 0x3f) | 0) >>> 0), 0x1e, 8); // 5d46fc: cmp byte ptr [esp + 0x3f], 0x1e
        if (!R.cL) { pc = 0x5d4773; continue; } // 5d4701: jge 0x5d4773
        pc = 0x5d4703; continue;
      case 0x5d4703:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d4703: mov al, byte ptr [ebp + 0x5b]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 5d4706: cmp al, 0xa
        if (R.cLE) { pc = 0x5d4773; continue; } // 5d4708: jle 0x5d4773
        pc = 0x5d470a; continue;
      case 0x5d470a:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d470a: movsx edx, al
        R.push((R.edx >>> 0)); // 5d470d: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d470e: call 0x90cfc0
        R.push(0xc8); // 5d4713: push 0xc8
        R.edi = ((R.eax >>> 0)) | 0; // 5d4718: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d471a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d471f: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 5d4722: cmp edi, eax
        if (R.cLE) { pc = 0x5d4773; continue; } // 5d4724: jle 0x5d4773
        pc = 0x5d4726; continue;
      case 0x5d4726:
        R.push(0x14); // 5d4726: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d4728: call 0x90cfc0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d472d: mov dl, byte ptr [esp + 0x2c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d4731: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d4734: add al, dl
        R.edx = (0x19) | 0; // 5d4736: mov edx, 0x19
        R.sub(((R.eax >>> 0) & 0xff), 0x19, 8); // 5d473b: cmp al, 0x19
        if (!R.cLE) { pc = 0x5d4742; continue; } // 5d473d: jg 0x5d4742
        pc = 0x5d473f; continue;
      case 0x5d473f:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d473f: movsx edx, al
        pc = 0x5d4742; continue;
      case 0x5d4742:
        R.ecx = (((R.m.u16(((R.esp + 0x28) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d4742: movsx ecx, word ptr [esp + 0x28]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5d4747: cmp ecx, edx
        if (R.cLE) { pc = 0x5d4754; continue; } // 5d4749: jle 0x5d4754
        pc = 0x5d474b; continue;
      case 0x5d474b:
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 5d474b: mov dword ptr [esp + 0x28], ecx
        pc = 0x5d4800; continue; // 5d474f: jmp 0x5d4800
      case 0x5d4754:
        R.sub(((R.eax >>> 0) & 0xff), 0x19, 8); // 5d4754: cmp al, 0x19
        if (R.cLE) { pc = 0x5d4765; continue; } // 5d4756: jle 0x5d4765
        pc = 0x5d4758; continue;
      case 0x5d4758:
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x19); // 5d4758: mov dword ptr [esp + 0x28], 0x19
        pc = 0x5d4800; continue; // 5d4760: jmp 0x5d4800
      case 0x5d4765:
        R.eax = ((R.eax & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5d4765: movsx ax, al
        R.m.w16(((R.esp + 0x28) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5d4769: mov word ptr [esp + 0x28], ax
        pc = 0x5d4800; continue; // 5d476e: jmp 0x5d4800
      case 0x5d4773:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5d4773: mov ecx, dword ptr [ebp]
        R.ecx = (R.logic((R.ecx >>> 0) & 0x80000003, 32)) | 0; // 5d4776: and ecx, 0x80000003
        if (!R.sf) { pc = 0x5d4783; continue; } // 5d477c: jns 0x5d4783
        pc = 0x5d477e; continue;
      case 0x5d477e:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5d477e: dec ecx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xfffffffc, 32)) | 0; // 5d477f: or ecx, 0xfffffffc
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5d4782: inc ecx
        pc = 0x5d4783; continue;
      case 0x5d4783:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5d4783: mov eax, dword ptr [esp + 0x34]
        R.ecx = (R.add((R.ecx >>> 0), 0x1a, 32)) | 0; // 5d4787: add ecx, 0x1a
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5d478a: cmp eax, ecx
        if (R.cLE) { pc = 0x5d4800; continue; } // 5d478c: jle 0x5d4800
        pc = 0x5d478e; continue;
      case 0x5d478e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d478e: mov al, byte ptr [ebp + 0x5b]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 5d4791: cmp al, 6
        if (!R.cL) { pc = 0x5d4800; continue; } // 5d4793: jge 0x5d4800
        pc = 0x5d4795; continue;
      case 0x5d4795:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d4795: movsx edx, al
        R.edx = (R.add((R.edx >>> 0), 0x6, 32)) | 0; // 5d4798: add edx, 6
        R.push((R.edx >>> 0)); // 5d479b: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d479c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d47a1: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d47a4: test eax, eax
        if (!R.zf) { pc = 0x5d4800; continue; } // 5d47a6: jne 0x5d4800
        pc = 0x5d47a8; continue;
      case 0x5d47a8:
        R.eax = (((R.m.u8(((R.ebp + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d47a8: movsx eax, byte ptr [ebp + 0x5b]
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 5d47ac: add eax, 6
        R.push((R.eax >>> 0)); // 5d47af: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d47b0: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d47b5: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d47b8: test eax, eax
        if (!R.zf) { pc = 0x5d4800; continue; } // 5d47ba: jne 0x5d4800
        pc = 0x5d47bc; continue;
      case 0x5d47bc:
        R.push(0x14); // 5d47bc: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d47be: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d47c3: mov cl, byte ptr [esp + 0x2c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d47c7: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d47ca: sub cl, al
        R.edx = (0xffffffe7) | 0; // 5d47cc: mov edx, 0xffffffe7
        R.sub(((R.ecx >>> 0) & 0xff), 0xe7, 8); // 5d47d1: cmp cl, 0xe7
        if (R.cL) { pc = 0x5d47d9; continue; } // 5d47d4: jl 0x5d47d9
        pc = 0x5d47d6; continue;
      case 0x5d47d6:
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d47d6: movsx edx, cl
        pc = 0x5d47d9; continue;
      case 0x5d47d9:
        R.eax = (((R.m.u16(((R.esp + 0x28) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d47d9: movsx eax, word ptr [esp + 0x28]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5d47de: cmp eax, edx
        if (!R.cL) { pc = 0x5d47e8; continue; } // 5d47e0: jge 0x5d47e8
        pc = 0x5d47e2; continue;
      case 0x5d47e2:
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 5d47e2: mov dword ptr [esp + 0x28], eax
        pc = 0x5d4800; continue; // 5d47e6: jmp 0x5d4800
      case 0x5d47e8:
        R.sub(((R.ecx >>> 0) & 0xff), 0xe7, 8); // 5d47e8: cmp cl, 0xe7
        if (!R.cL) { pc = 0x5d47f7; continue; } // 5d47eb: jge 0x5d47f7
        pc = 0x5d47ed; continue;
      case 0x5d47ed:
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0xffffffe7); // 5d47ed: mov dword ptr [esp + 0x28], 0xffffffe7
        pc = 0x5d4800; continue; // 5d47f5: jmp 0x5d4800
      case 0x5d47f7:
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5d47f7: movsx cx, cl
        R.m.w16(((R.esp + 0x28) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5d47fb: mov word ptr [esp + 0x28], cx
        pc = 0x5d4800; continue;
      case 0x5d4800:
        R.sub(R.m.u8(((R.esp + 0x3f) | 0) >>> 0), 0x1e, 8); // 5d4800: cmp byte ptr [esp + 0x3f], 0x1e
        if (!R.cL) { pc = 0x5d488d; continue; } // 5d4805: jge 0x5d488d
        pc = 0x5d480b; continue;
      case 0x5d480b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x58) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d480b: mov al, byte ptr [esp + 0x58]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d480f: test al, al
        if (!R.zf) { pc = 0x5d488d; continue; } // 5d4811: jne 0x5d488d
        pc = 0x5d4813; continue;
      case 0x5d4813:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 5d4813: test ebx, ebx
        if (R.zf) { pc = 0x5d488d; continue; } // 5d4815: je 0x5d488d
        pc = 0x5d4817; continue;
      case 0x5d4817:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 5d4817: mov ecx, dword ptr [0xb63d28]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5d481d: test ecx, ecx
        if (R.zf) { pc = 0x5d488d; continue; } // 5d481f: je 0x5d488d
        pc = 0x5d4821; continue;
      case 0x5d4821:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5d4821: mov edx, dword ptr [ebp]
        R.push((R.edx >>> 0)); // 5d4824: push edx
        R.call(0x62c3d0, { n: 1, thisEcx: true, calleeClean: true }); // 5d4825: call 0x62c3d0
        R.sub(((R.eax >>> 0) & 0xffff), 0x41a, 16); // 5d482a: cmp ax, 0x41a
        if (R.cLE) { pc = 0x5d488d; continue; } // 5d482e: jle 0x5d488d
        pc = 0x5d4830; continue;
      case 0x5d4830:
        R.sub(R.m.u16(((R.esp + 0x28) | 0) >>> 0), 0x0, 16); // 5d4830: cmp word ptr [esp + 0x28], 0
        if (!R.cL) { pc = 0x5d488d; continue; } // 5d4836: jge 0x5d488d
        pc = 0x5d4838; continue;
      case 0x5d4838:
        R.eax = (((R.m.u16(((R.esp + 0x28) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d4838: movsx eax, word ptr [esp + 0x28]
        R.ecx = (((R.m.u16(((R.esi + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d483d: movsx ecx, word ptr [esi + 5]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5d4841: mov dword ptr [esp + 0x14], eax
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 5d4845: mov dword ptr [esp + 0x34], ecx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d4849: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * -1.0; // 5d484d: fmul qword ptr [0x968948]
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 5d4853: fild dword ptr [esp + 0x34]
        R.st[0] = R.st[0] * 0.05; // 5d4857: fmul qword ptr [0x967888]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 5d485d: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d485f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d4861: test ah, 1
        if (R.zf) { pc = 0x5d488d; continue; } // 5d4864: je 0x5d488d
        pc = 0x5d4866; continue;
      case 0x5d4866:
        R.ecx = (R.neg((R.ecx >>> 0), 32)) | 0; // 5d4866: neg ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 5d4868: mov dword ptr [esp + 0x14], ecx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d486c: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.05; // 5d4870: fmul qword ptr [0x967888]
        R.ftol(); // 5d4876: call 0x945640
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 5d487b: cmp ax, 0xffff
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 5d487f: mov dword ptr [esp + 0x28], eax
        if (R.cL) { pc = 0x5d488d; continue; } // 5d4883: jl 0x5d488d
        pc = 0x5d4885; continue;
      case 0x5d4885:
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0xffffffff); // 5d4885: mov dword ptr [esp + 0x28], 0xffffffff
        pc = 0x5d488d; continue;
      case 0x5d488d:
        R.eax = (((R.m.u16(((R.esp + 0x28) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d488d: movsx eax, word ptr [esp + 0x28]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esi + 0x5) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d4892: mov di, word ptr [esi + 5]
        R.push((R.eax >>> 0)); // 5d4896: push eax
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 5d4897: mov dword ptr [esp + 0x30], eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d489b: call 0x90cfc0
        R.m.w16(((R.esi + 0x5) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x5) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 5d48a0: add word ptr [esi + 5], ax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x5) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d48a4: mov cx, word ptr [esi + 5]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d48a8: add esp, 4
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 5d48ab: test ebx, ebx
        if (R.zf) { pc = 0x5d4996; continue; } // 5d48ad: je 0x5d4996
        pc = 0x5d48b3; continue;
      case 0x5d48b3:
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5d48b3: mov edx, dword ptr [esp + 0x30]
        R.eax = (R.m.u32(((R.edx + 0x57) | 0) >>> 0)) | 0; // 5d48b7: mov eax, dword ptr [edx + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d48ba: test eax, eax
        if (R.zf) { pc = 0x5d4996; continue; } // 5d48bc: je 0x5d4996
        pc = 0x5d48c2; continue;
      case 0x5d48c2:
        R.eax = (((R.m.u16(((R.eax + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d48c2: movsx eax, word ptr [eax + 0x69]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 5d48c6: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 5d48c9: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5d48cc: mov edx, dword ptr [esp + 0x30]
        R.edx = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d48d0: movsx edx, word ptr [edx + 0x80]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 5d48d7: lea eax, [eax + eax*4]
        R.eax = (((R.edx + R.eax * 4) | 0)) | 0; // 5d48da: lea eax, [edx + eax*4]
        R.sub((R.eax >>> 0), 0x2ee0, 32); // 5d48dd: cmp eax, 0x2ee0
        if (!R.cL) { pc = 0x5d4996; continue; } // 5d48e2: jge 0x5d4996
        pc = 0x5d48e8; continue;
      case 0x5d48e8:
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 5d48e8: cmp cx, di
        if (R.cLE) { pc = 0x5d4996; continue; } // 5d48eb: jle 0x5d4996
        pc = 0x5d48f1; continue;
      case 0x5d48f1:
        R.push(0x5); // 5d48f1: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d48f3: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d48f8: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d48fb: test eax, eax
        if (R.zf) { pc = 0x5d4996; continue; } // 5d48fd: je 0x5d4996
        pc = 0x5d4903; continue;
      case 0x5d4903:
        R.ebx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5d4903: mov ebx, dword ptr [esp + 0x30]
        R.ecx = (R.m.u32(((R.ebx + 0x57) | 0) >>> 0)) | 0; // 5d4907: mov ecx, dword ptr [ebx + 0x57]
        R.edx = (((R.m.u16(((R.ecx + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d490a: movsx edx, word ptr [ecx + 0x69]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 5d490e: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d4912: fild dword ptr [esp + 0x14]
        R.fpush(2.0); // 5d4916: fld qword ptr [0x968950]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false }); // 5d491c: call 0x945ff0
        R.eax = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d4921: movsx eax, word ptr [ebx + 0x80]
        R.st[0] = R.st[0] * 25.0; // 5d4928: fmul qword ptr [0x968890]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5d492e: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d4932: fild dword ptr [esp + 0x14]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 5d4936: faddp st(1)
        R.st[0] = R.st[0] * 0.01; // 5d4938: fmul qword ptr [0x967898]
        R.ftol(); // 5d493e: call 0x945640
        R.ebx = ((R.eax >>> 0)) | 0; // 5d4943: mov ebx, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x5) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d4945: mov ax, word ptr [esi + 5]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 5d4949: cmp ax, bx
        if (R.cLE) { pc = 0x5d4996; continue; } // 5d494c: jle 0x5d4996
        pc = 0x5d494e; continue;
      case 0x5d494e:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d494e: movsx ecx, ax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 5d4951: mov dword ptr [esp + 0x14], ecx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d4955: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * -0.9; // 5d4959: fmul qword ptr [0x96af50]
        R.ftol(); // 5d495f: call 0x945640
        R.edx = ((R.edx & 0xffff0000) | (((((R.eax >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 5d4964: mov dx, ax
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d4967: movsx eax, bx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5d496a: mov dword ptr [esp + 0x14], eax
        R.m.w16(((R.esp + 0x58) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5d496e: mov word ptr [esp + 0x58], dx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d4973: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.1; // 5d4977: fmul qword ptr [0x967880]
        R.ftol(); // 5d497d: call 0x945640
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x58) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d4982: mov cx, word ptr [esp + 0x58]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5d4987: sub eax, ecx
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 5d4989: cmp ax, di
        R.m.w16(((R.esi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5d498c: mov word ptr [esi + 5], ax
        if (!R.cL) { pc = 0x5d4996; continue; } // 5d4990: jge 0x5d4996
        pc = 0x5d4992; continue;
      case 0x5d4992:
        R.m.w16(((R.esi + 0x5) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 5d4992: mov word ptr [esi + 5], di
        pc = 0x5d4996; continue;
      case 0x5d4996:
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.esi + 0x5) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d4996: mov bx, word ptr [esi + 5]
        R.push(0x14); // 5d499a: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d499c: call 0x90cfc0
        R.edx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d49a1: movsx edx, bx
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d49a4: movsx ecx, di
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5d49a7: sub edx, ecx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d49a9: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5d49ac: cmp edx, eax
        if (R.cLE) { pc = 0x5d4ace; continue; } // 5d49ae: jle 0x5d4ace
        pc = 0x5d49b4; continue;
      case 0x5d49b4:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x50, 16); // 5d49b4: cmp bx, 0x50
        if (R.cLE) { pc = 0x5d4ace; continue; } // 5d49b8: jle 0x5d4ace
        pc = 0x5d49be; continue;
      case 0x5d49be:
        R.ebx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5d49be: mov ebx, dword ptr [esp + 0x30]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 5d49c2: test ebx, ebx
        if (R.zf) { pc = 0x5d4ad2; continue; } // 5d49c4: je 0x5d4ad2
        pc = 0x5d49ca; continue;
      case 0x5d49ca:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 5d49ca: mov ecx, dword ptr [0xb7431c]
        R.push((R.ebx >>> 0)); // 5d49d0: push ebx
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 5d49d1: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d49d6: test eax, eax
        if (R.zf) { pc = 0x5d4ad2; continue; } // 5d49d8: je 0x5d4ad2
        pc = 0x5d49de; continue;
      case 0x5d49de:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5d49de: mov eax, dword ptr [ebp]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 5d49e1: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 5d49e4: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d49e7: sub edx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5d49e9: mov eax, dword ptr [0xae2d0c]
        R.sub(R.m.u8(((R.edx + R.eax + 0xa) | 0) >>> 0), 0xa, 8); // 5d49ee: cmp byte ptr [edx + eax + 0xa], 0xa
        if (!R.cf) { pc = 0x5d4ad2; continue; } // 5d49f3: jae 0x5d4ad2
        pc = 0x5d49f9; continue;
      case 0x5d49f9:
        R.eax = (R.m.u32(((R.ebx + 0xd3) | 0) >>> 0)) | 0; // 5d49f9: mov eax, dword ptr [ebx + 0xd3]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d49ff: test eax, eax
        if (R.zf) { pc = 0x5d4ad2; continue; } // 5d4a01: je 0x5d4ad2
        pc = 0x5d4a07; continue;
      case 0x5d4a07:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 5d4a07: mov ecx, dword ptr [0xb63d28]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5d4a0d: test ecx, ecx
        if (R.zf) { pc = 0x5d4ad2; continue; } // 5d4a0f: je 0x5d4ad2
        pc = 0x5d4a15; continue;
      case 0x5d4a15:
        R.push((R.ebp >>> 0)); // 5d4a15: push ebp
        R.call(0x62ed70, { n: 1, thisEcx: true, calleeClean: true }); // 5d4a16: call 0x62ed70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d4a1b: test eax, eax
        if (!R.zf) { pc = 0x5d4ad2; continue; } // 5d4a1d: jne 0x5d4ad2
        pc = 0x5d4a23; continue;
      case 0x5d4a23:
        R.ecx = (R.m.u32(((0xad9c6c) | 0) >>> 0)) | 0; // 5d4a23: mov ecx, dword ptr [0xad9c6c]
        R.push((R.eax >>> 0)); // 5d4a29: push eax
        R.push((R.ebp >>> 0)); // 5d4a2a: push ebp
        R.call(0x418f60, { n: 2, thisEcx: true, calleeClean: true }); // 5d4a2b: call 0x418f60
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d4a30: test al, al
        if (!R.zf) { pc = 0x5d4ad2; continue; } // 5d4a32: jne 0x5d4ad2
        pc = 0x5d4a38; continue;
      case 0x5d4a38:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5d4a38: mov ecx, dword ptr [0xae1050]
        R.push((R.ebx >>> 0)); // 5d4a3e: push ebx
        R.push((R.ebp >>> 0)); // 5d4a3f: push ebp
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 5d4a40: call 0x4cf5f0
        R.edi = ((R.eax >>> 0)) | 0; // 5d4a45: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5d4a47: test edi, edi
        if (R.zf) { pc = 0x5d4ad2; continue; } // 5d4a49: je 0x5d4ad2
        pc = 0x5d4a4f; continue;
      case 0x5d4a4f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d4a4f: mov cl, byte ptr [edi + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 5d4a52: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 5d4a55: cmp cl, 2
        if (!R.zf) { pc = 0x5d4ad2; continue; } // 5d4a58: jne 0x5d4ad2
        pc = 0x5d4a5a; continue;
      case 0x5d4a5a:
        R.ecx = ((R.edi >>> 0)) | 0; // 5d4a5a: mov ecx, edi
        R.call(0x5d5a30, { n: 0, thisEcx: true, calleeClean: false }); // 5d4a5c: call 0x5d5a30
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d4a61: test al, al
        if (R.cL) { pc = 0x5d4a70; continue; } // 5d4a63: jl 0x5d4a70
        pc = 0x5d4a65; continue;
      case 0x5d4a65:
        R.ecx = ((R.edi >>> 0)) | 0; // 5d4a65: mov ecx, edi
        R.call(0x5d5a40, { n: 0, thisEcx: true, calleeClean: false }); // 5d4a67: call 0x5d5a40
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 5d4a6c: cmp al, 5
        if (R.cLE) { pc = 0x5d4ad2; continue; } // 5d4a6e: jle 0x5d4ad2
        pc = 0x5d4a70; continue;
      case 0x5d4a70:
        R.edx = (R.m.u32(((R.ebx + 0xd3) | 0) >>> 0)) | 0; // 5d4a70: mov edx, dword ptr [ebx + 0xd3]
        R.push((R.edx >>> 0)); // 5d4a76: push edx
        R.push(0xffffffff); // 5d4a77: push -1
        R.push((R.ebx >>> 0)); // 5d4a79: push ebx
        R.push(0x41e88); // 5d4a7a: push 0x41e88
        R.push(0xffffffff); // 5d4a7f: push -1
        R.push((R.ebp >>> 0)); // 5d4a81: push ebp
        R.call(0x6e6340, { n: 0, thisEcx: false, calleeClean: false }); // 5d4a82: call 0x6e6340
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 5d4a87: mov dword ptr [esp + 0x2c], eax
        R.push(0x0); // 5d4a8b: push 0
        R.fpush(R.m.s32(((R.esp + 0x30) | 0) >>> 0)); // 5d4a8d: fild dword ptr [esp + 0x30]
        R.push(0x0); // 5d4a91: push 0
        R.push((R.ebx >>> 0)); // 5d4a93: push ebx
        R.m.wf64(((R.esp + 0x70) | 0) >>> 0, R.st[0]); R.fpop(); // 5d4a94: fstp qword ptr [esp + 0x70]
        R.call(0x7bca90, { n: 9, thisEcx: false, calleeClean: false }); // 5d4a98: call 0x7bca90
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 5d4a9d: mov dword ptr [esp + 0x38], eax
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5d4aa1: add esp, 0x24
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d4aa4: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.85; // 5d4aa8: fmul qword ptr [0x969520]
        R.fcom(R.st[0], R.f64(((R.esp + 0x4c) | 0))); R.fpop(); // 5d4aae: fcomp qword ptr [esp + 0x4c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d4ab2: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d4ab4: test ah, 1
        if (R.zf) { pc = 0x5d4ad2; continue; } // 5d4ab7: je 0x5d4ad2
        pc = 0x5d4ab9; continue;
      case 0x5d4ab9:
        R.eax = (R.m.u32(((R.ebx + 0xd3) | 0) >>> 0)) | 0; // 5d4ab9: mov eax, dword ptr [ebx + 0xd3]
        R.push(0x1); // 5d4abf: push 1
        R.push((R.ebx >>> 0)); // 5d4ac1: push ebx
        R.push((R.eax >>> 0)); // 5d4ac2: push eax
        R.push((R.ebp >>> 0)); // 5d4ac3: push ebp
        R.call(0x588cd0, { n: 4, thisEcx: false, calleeClean: false }); // 5d4ac4: call 0x588cd0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5d4ac9: add esp, 0x10
        pc = 0x5d4ad2; continue; // 5d4acc: jmp 0x5d4ad2
      case 0x5d4ace:
        R.ebx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5d4ace: mov ebx, dword ptr [esp + 0x30]
        pc = 0x5d4ad2; continue;
      case 0x5d4ad2:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x7) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d4ad2: mov ax, word ptr [esi + 7]
        R.sub(R.m.u16(((R.esi + 0x5) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 5d4ad6: cmp word ptr [esi + 5], ax
        if (R.cLE) { pc = 0x5d4ae0; continue; } // 5d4ada: jle 0x5d4ae0
        pc = 0x5d4adc; continue;
      case 0x5d4adc:
        R.m.w16(((R.esi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5d4adc: mov word ptr [esi + 5], ax
        pc = 0x5d4ae0; continue;
      case 0x5d4ae0:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 5d4ae0: fld dword ptr [esp + 0x20]
        R.fcom(R.st[0], -3.0); R.fpop(); // 5d4ae4: fcomp dword ptr [0x96afc0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d4aea: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 5d4aec: test ah, 0x41
        if (!R.zf) { pc = 0x5d4b0f; continue; } // 5d4aef: jne 0x5d4b0f
        pc = 0x5d4af1; continue;
      case 0x5d4af1:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 5d4af1: fld dword ptr [esp + 0x20]
        R.ftol(); // 5d4af5: call 0x945640
        R.push((R.eax >>> 0)); // 5d4afa: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d4afb: call 0x90cfc0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 5d4b00: mov dword ptr [esp + 0x18], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d4b04: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d4b07: fild dword ptr [esp + 0x14]
        R.m.wf32(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 5d4b0b: fstp dword ptr [esp + 0x20]
        pc = 0x5d4b0f; continue;
      case 0x5d4b0f:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 5d4b0f: fld dword ptr [esp + 0x20]
        R.fcom(R.st[0], 0.0); R.fpop(); // 5d4b13: fcomp dword ptr [0x968970]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d4b19: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d4b1b: test ah, 1
        if (R.zf) { pc = 0x5d4db4; continue; } // 5d4b1e: je 0x5d4db4
        pc = 0x5d4b24; continue;
      case 0x5d4b24:
        R.ecx = (((R.m.u8(((R.esi + 0x34) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d4b24: movsx ecx, byte ptr [esi + 0x34]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 5d4b28: mov dword ptr [esp + 0x14], ecx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d4b2c: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.4; // 5d4b30: fmul qword ptr [0x968e00]
        R.st[0] = R.st[0] + 4.0; // 5d4b36: fadd qword ptr [0x968938]
        R.st[0] = R.st[0] * 50.0; // 5d4b3c: fmul qword ptr [0x968ff8]
        R.st[0] = R.st[0] * 0.01; // 5d4b42: fmul qword ptr [0x967898]
        R.m.wf32(((R.esp + 0x30) | 0) >>> 0, R.st[0]); // 5d4b48: fst dword ptr [esp + 0x30]
        R.fcom(R.st[0], 1.0); R.fpop(); // 5d4b4c: fcomp qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d4b52: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5d4b54: test ah, 1
        if (R.zf) { pc = 0x5d4b61; continue; } // 5d4b57: je 0x5d4b61
        pc = 0x5d4b59; continue;
      case 0x5d4b59:
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, 0x3f800000); // 5d4b59: mov dword ptr [esp + 0x30], 0x3f800000
        pc = 0x5d4b61; continue;
      case 0x5d4b61:
        R.edi = (((R.m.u16(((R.esp + 0x5c) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d4b61: movsx edi, word ptr [esp + 0x5c]
        R.push(0x14); // 5d4b66: push 0x14
        R.push(0x1); // 5d4b68: push 1
        R.push((R.edi >>> 0)); // 5d4b6a: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d4b6b: call 0x90cfc0
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 5d4b70: mov dword ptr [esp + 0x20], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d4b74: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 5d4b77: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] / R.f32(((R.esp + 0x38) | 0)); // 5d4b7b: fdiv dword ptr [esp + 0x38]
        R.ftol(); // 5d4b7f: call 0x945640
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d4b84: mov dl, byte ptr [esi + 0x1b]
        R.push((R.eax >>> 0)); // 5d4b87: push eax
        R.push((R.edx >>> 0)); // 5d4b88: push edx
        R.call(0x5d61d0, { n: 4, thisEcx: false, calleeClean: false }); // 5d4b89: call 0x5d61d0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5d4b8e: add esp, 0x10
        R.m.w8(((R.esi + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d4b91: mov byte ptr [esi + 0x1b], al
        R.push(0x14); // 5d4b94: push 0x14
        R.push(0x1); // 5d4b96: push 1
        R.push((R.edi >>> 0)); // 5d4b98: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d4b99: call 0x90cfc0
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 5d4b9e: mov dword ptr [esp + 0x20], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d4ba2: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 5d4ba5: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] / R.f32(((R.esp + 0x38) | 0)); // 5d4ba9: fdiv dword ptr [esp + 0x38]
        R.ftol(); // 5d4bad: call 0x945640
        R.push((R.eax >>> 0)); // 5d4bb2: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d4bb3: mov al, byte ptr [esi + 0x1d]
        R.push((R.eax >>> 0)); // 5d4bb6: push eax
        R.call(0x5d61d0, { n: 4, thisEcx: false, calleeClean: false }); // 5d4bb7: call 0x5d61d0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5d4bbc: add esp, 0x10
        R.m.w8(((R.esi + 0x1d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d4bbf: mov byte ptr [esi + 0x1d], al
        R.push(0x14); // 5d4bc2: push 0x14
        R.push(0x1); // 5d4bc4: push 1
        R.push((R.edi >>> 0)); // 5d4bc6: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d4bc7: call 0x90cfc0
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 5d4bcc: mov dword ptr [esp + 0x20], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d4bd0: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 5d4bd3: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] / R.f32(((R.esp + 0x38) | 0)); // 5d4bd7: fdiv dword ptr [esp + 0x38]
        R.ftol(); // 5d4bdb: call 0x945640
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d4be0: mov cl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 5d4be3: push eax
        R.push((R.ecx >>> 0)); // 5d4be4: push ecx
        R.call(0x5d61d0, { n: 4, thisEcx: false, calleeClean: false }); // 5d4be5: call 0x5d61d0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5d4bea: add esp, 0x10
        R.m.w8(((R.esi + 0x2e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d4bed: mov byte ptr [esi + 0x2e], al
        R.push(0x14); // 5d4bf0: push 0x14
        R.push(0x1); // 5d4bf2: push 1
        R.push((R.edi >>> 0)); // 5d4bf4: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d4bf5: call 0x90cfc0
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 5d4bfa: mov dword ptr [esp + 0x20], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d4bfe: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 5d4c01: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] / R.f32(((R.esp + 0x38) | 0)); // 5d4c05: fdiv dword ptr [esp + 0x38]
        R.ftol(); // 5d4c09: call 0x945640
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d4c0e: mov dl, byte ptr [esi + 0x34]
        R.push((R.eax >>> 0)); // 5d4c11: push eax
        R.push((R.edx >>> 0)); // 5d4c12: push edx
        R.call(0x5d61d0, { n: 4, thisEcx: false, calleeClean: false }); // 5d4c13: call 0x5d61d0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5d4c18: add esp, 0x10
        R.m.w8(((R.esi + 0x34) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d4c1b: mov byte ptr [esi + 0x34], al
        R.push(0x14); // 5d4c1e: push 0x14
        R.push(0x1); // 5d4c20: push 1
        R.push((R.edi >>> 0)); // 5d4c22: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d4c23: call 0x90cfc0
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 5d4c28: mov dword ptr [esp + 0x20], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d4c2c: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 5d4c2f: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] / R.f32(((R.esp + 0x38) | 0)); // 5d4c33: fdiv dword ptr [esp + 0x38]
        R.ftol(); // 5d4c37: call 0x945640
        R.push((R.eax >>> 0)); // 5d4c3c: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x36) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d4c3d: mov al, byte ptr [esi + 0x36]
        R.push((R.eax >>> 0)); // 5d4c40: push eax
        R.call(0x5d61d0, { n: 4, thisEcx: false, calleeClean: false }); // 5d4c41: call 0x5d61d0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5d4c46: add esp, 0x10
        R.m.w8(((R.esi + 0x36) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d4c49: mov byte ptr [esi + 0x36], al
        R.push(0x14); // 5d4c4c: push 0x14
        R.push(0x1); // 5d4c4e: push 1
        R.push((R.edi >>> 0)); // 5d4c50: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d4c51: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d4c56: add esp, 4
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 5d4c59: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 5d4c5d: fild dword ptr [esp + 0x1c]
        R.ecx = (((R.m.u8(((R.esp + 0x50) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d4c61: movsx ecx, byte ptr [esp + 0x50]
        R.st[0] = R.st[0] / R.f32(((R.esp + 0x38) | 0)); // 5d4c66: fdiv dword ptr [esp + 0x38]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 5d4c6a: mov dword ptr [esp + 0x1c], ecx
        R.st[0] = R.st[0] + R.m.s32(((R.esp + 0x1c) | 0) >>> 0); // 5d4c6e: fiadd dword ptr [esp + 0x1c]
        R.ftol(); // 5d4c72: call 0x945640
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d4c77: mov dl, byte ptr [esi + 0x3c]
        R.push((R.eax >>> 0)); // 5d4c7a: push eax
        R.push((R.edx >>> 0)); // 5d4c7b: push edx
        R.call(0x5d61d0, { n: 4, thisEcx: false, calleeClean: false }); // 5d4c7c: call 0x5d61d0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5d4c81: add esp, 0x10
        R.m.w8(((R.esi + 0x3c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d4c84: mov byte ptr [esi + 0x3c], al
        R.push(0x14); // 5d4c87: push 0x14
        R.push(0x1); // 5d4c89: push 1
        R.push((R.edi >>> 0)); // 5d4c8b: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d4c8c: call 0x90cfc0
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 5d4c91: mov dword ptr [esp + 0x20], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d4c95: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 5d4c98: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] / R.f32(((R.esp + 0x38) | 0)); // 5d4c9c: fdiv dword ptr [esp + 0x38]
        R.ftol(); // 5d4ca0: call 0x945640
        R.push((R.eax >>> 0)); // 5d4ca5: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d4ca6: mov al, byte ptr [esi + 0x3d]
        R.push((R.eax >>> 0)); // 5d4ca9: push eax
        R.call(0x5d61d0, { n: 4, thisEcx: false, calleeClean: false }); // 5d4caa: call 0x5d61d0
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5d4caf: mov ecx, dword ptr [esp + 0x3c]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5d4cb3: add esp, 0x10
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d4cb6: mov byte ptr [esi + 0x3d], al
        R.push(0x7d); // 5d4cb9: push 0x7d
        R.push(0xffffff83); // 5d4cbb: push -0x7d
        R.push((R.ecx >>> 0)); // 5d4cbd: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d4cbe: call 0x90cfc0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d4cc3: mov dl, byte ptr [esi + 0x3a]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d4cc6: add esp, 4
        R.push((R.eax >>> 0)); // 5d4cc9: push eax
        R.push((R.edx >>> 0)); // 5d4cca: push edx
        R.call(0x5d61d0, { n: 4, thisEcx: false, calleeClean: false }); // 5d4ccb: call 0x5d61d0
        R.m.w8(((R.esi + 0x3a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d4cd0: mov byte ptr [esi + 0x3a], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d4cd3: mov al, byte ptr [esi + 0x43]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5d4cd6: add esp, 0x10
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d4cd9: test al, al
        if (R.cLE) { pc = 0x5d4d1a; continue; } // 5d4cdb: jle 0x5d4d1a
        pc = 0x5d4cdd; continue;
      case 0x5d4cdd:
        R.sub(((R.eax >>> 0) & 0xff), 0x64, 8); // 5d4cdd: cmp al, 0x64
        if (!R.cL) { pc = 0x5d4d1a; continue; } // 5d4cdf: jge 0x5d4d1a
        pc = 0x5d4ce1; continue;
      case 0x5d4ce1:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d4ce1: movsx eax, al
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5d4ce4: mov dword ptr [esp + 0x14], eax
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 5d4ce8: add eax, 5
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d4ceb: fild dword ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5d4cef: mov dword ptr [esp + 0x14], eax
        R.st[0] = R.st[0] * 1.1; // 5d4cf3: fmul qword ptr [0x9689c0]
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d4cf9: fild dword ptr [esp + 0x14]
        R.m.wf64(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); R.fpop(); // 5d4cfd: fstp qword ptr [esp + 0x4c]
        R.fcom(R.st[0], R.f64(((R.esp + 0x4c) | 0))); // 5d4d01: fcom qword ptr [esp + 0x4c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d4d05: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 5d4d07: test ah, 0x41
        if (R.zf) { pc = 0x5d4d12; continue; } // 5d4d0a: je 0x5d4d12
        pc = 0x5d4d0c; continue;
      case 0x5d4d0c:
        R.fpop(); // 5d4d0c: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x4c) | 0))); // 5d4d0e: fld qword ptr [esp + 0x4c]
        pc = 0x5d4d12; continue;
      case 0x5d4d12:
        R.ftol(); // 5d4d12: call 0x945640
        R.m.w8(((R.esi + 0x43) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d4d17: mov byte ptr [esi + 0x43], al
        pc = 0x5d4d1a; continue;
      case 0x5d4d1a:
        R.eax = (((R.m.u8(((R.ebp + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d4d1a: movsx eax, byte ptr [ebp + 0x5b]
        R.push((R.eax >>> 0)); // 5d4d1e: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d4d1f: call 0x90cfc0
        R.push(0x32); // 5d4d24: push 0x32
        R.edi = ((R.eax >>> 0)) | 0; // 5d4d26: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d4d28: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d4d2d: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 5d4d30: cmp edi, eax
        if (R.cLE) { pc = 0x5d4d52; continue; } // 5d4d32: jle 0x5d4d52
        pc = 0x5d4d34; continue;
      case 0x5d4d34:
        R.push(0x14); // 5d4d34: push 0x14
        R.push(0x1); // 5d4d36: push 1
        R.push(0x2); // 5d4d38: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d4d3a: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x21) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d4d3f: mov cl, byte ptr [esi + 0x21]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d4d42: add esp, 4
        R.push((R.eax >>> 0)); // 5d4d45: push eax
        R.push((R.ecx >>> 0)); // 5d4d46: push ecx
        R.call(0x5d61d0, { n: 4, thisEcx: false, calleeClean: false }); // 5d4d47: call 0x5d61d0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5d4d4c: add esp, 0x10
        R.m.w8(((R.esi + 0x21) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d4d4f: mov byte ptr [esi + 0x21], al
        pc = 0x5d4d52; continue;
      case 0x5d4d52:
        R.push(0x5); // 5d4d52: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d4d54: call 0x90cfc0
        R.edx = (((R.m.u8(((R.esi + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d4d59: movsx edx, byte ptr [esi + 0x11]
        R.eax = (R.add((R.eax >>> 0), 0xf, 32)) | 0; // 5d4d5d: add eax, 0xf
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d4d60: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5d4d63: cmp edx, eax
        if (R.cLE) { pc = 0x5d5115; continue; } // 5d4d65: jle 0x5d5115
        pc = 0x5d4d6b; continue;
      case 0x5d4d6b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d4d6b: mov al, byte ptr [esi + 0x39]
        R.sub(((R.eax >>> 0) & 0xff), 0x64, 8); // 5d4d6e: cmp al, 0x64
        if (!R.cL) { pc = 0x5d5115; continue; } // 5d4d70: jge 0x5d5115
        pc = 0x5d4d76; continue;
      case 0x5d4d76:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d4d76: movsx eax, al
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5d4d79: mov dword ptr [esp + 0x14], eax
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 5d4d7d: add eax, 5
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d4d80: fild dword ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5d4d84: mov dword ptr [esp + 0x14], eax
        R.st[0] = R.st[0] * 1.1; // 5d4d88: fmul qword ptr [0x9689c0]
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d4d8e: fild dword ptr [esp + 0x14]
        R.m.wf64(((R.esp + 0x4c) | 0) >>> 0, R.st[0]); R.fpop(); // 5d4d92: fstp qword ptr [esp + 0x4c]
        R.fcom(R.st[0], R.f64(((R.esp + 0x4c) | 0))); // 5d4d96: fcom qword ptr [esp + 0x4c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d4d9a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 5d4d9c: test ah, 0x41
        if (R.zf) { pc = 0x5d4da7; continue; } // 5d4d9f: je 0x5d4da7
        pc = 0x5d4da1; continue;
      case 0x5d4da1:
        R.fpop(); // 5d4da1: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x4c) | 0))); // 5d4da3: fld qword ptr [esp + 0x4c]
        pc = 0x5d4da7; continue;
      case 0x5d4da7:
        R.ftol(); // 5d4da7: call 0x945640
        R.m.w8(((R.esi + 0x39) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d4dac: mov byte ptr [esi + 0x39], al
        pc = 0x5d5115; continue; // 5d4daf: jmp 0x5d5115
      case 0x5d4db4:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 5d4db4: fld dword ptr [esp + 0x20]
        R.fcom(R.st[0], 1.0); R.fpop(); // 5d4db8: fcomp qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5d4dbe: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 5d4dc0: test ah, 0x41
        if (!R.zf) { pc = 0x5d4f63; continue; } // 5d4dc3: jne 0x5d4f63
        pc = 0x5d4dc9; continue;
      case 0x5d4dc9:
        R.ebp = (((R.m.u16(((R.esp + 0x5c) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d4dc9: movsx ebp, word ptr [esp + 0x5c]
        R.push(0x14); // 5d4dce: push 0x14
        R.push(0x1); // 5d4dd0: push 1
        R.edi = (((R.ebp + R.ebp * 2) | 0)) | 0; // 5d4dd2: lea edi, [ebp + ebp*2]
        R.push((R.edi >>> 0)); // 5d4dd6: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d4dd7: call 0x90cfc0
        R.ecx = ((R.eax >>> 0)) | 0; // 5d4ddc: mov ecx, eax
        R.eax = (0x66666667) | 0; // 5d4dde: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5d4de3: imul ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x21) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d4de5: mov cl, byte ptr [esi + 0x21]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d4de8: add esp, 4
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 5d4deb: sar edx, 2
        R.eax = ((R.edx >>> 0)) | 0; // 5d4dee: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5d4df0: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d4df3: add edx, eax
        R.push((R.edx >>> 0)); // 5d4df5: push edx
        R.push((R.ecx >>> 0)); // 5d4df6: push ecx
        R.call(0x5d61d0, { n: 4, thisEcx: false, calleeClean: false }); // 5d4df7: call 0x5d61d0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5d4dfc: add esp, 0x10
        R.m.w8(((R.esi + 0x21) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d4dff: mov byte ptr [esi + 0x21], al
        R.push(0x14); // 5d4e02: push 0x14
        R.push(0x1); // 5d4e04: push 1
        R.push(0x2); // 5d4e06: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d4e08: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 5d4e0d: add eax, 2
        { const p = BigInt((((R.ebp >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 5d4e10: imul eax, ebp
        R.push((R.eax >>> 0)); // 5d4e13: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d4e14: call 0x90cfc0
        R.ecx = ((R.eax >>> 0)) | 0; // 5d4e19: mov ecx, eax
        R.eax = (0x66666667) | 0; // 5d4e1b: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5d4e20: imul ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d4e22: mov cl, byte ptr [esi + 0x2f]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d4e25: add esp, 8
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 5d4e28: sar edx, 2
        R.eax = ((R.edx >>> 0)) | 0; // 5d4e2b: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5d4e2d: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d4e30: add edx, eax
        R.push((R.edx >>> 0)); // 5d4e32: push edx
        R.push((R.ecx >>> 0)); // 5d4e33: push ecx
        R.call(0x5d61d0, { n: 4, thisEcx: false, calleeClean: false }); // 5d4e34: call 0x5d61d0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5d4e39: add esp, 0x10
        R.m.w8(((R.esi + 0x2f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d4e3c: mov byte ptr [esi + 0x2f], al
        R.push(0x14); // 5d4e3f: push 0x14
        R.push(0x1); // 5d4e41: push 1
        R.push((R.edi >>> 0)); // 5d4e43: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d4e44: call 0x90cfc0
        R.ecx = ((R.eax >>> 0)) | 0; // 5d4e49: mov ecx, eax
        R.eax = (0x66666667) | 0; // 5d4e4b: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5d4e50: imul ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x42) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d4e52: mov cl, byte ptr [esi + 0x42]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d4e55: add esp, 4
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 5d4e58: sar edx, 2
        R.eax = ((R.edx >>> 0)) | 0; // 5d4e5b: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5d4e5d: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d4e60: add edx, eax
        R.push((R.edx >>> 0)); // 5d4e62: push edx
        R.push((R.ecx >>> 0)); // 5d4e63: push ecx
        R.call(0x5d61d0, { n: 4, thisEcx: false, calleeClean: false }); // 5d4e64: call 0x5d61d0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5d4e69: add esp, 0x10
        R.m.w8(((R.esi + 0x42) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d4e6c: mov byte ptr [esi + 0x42], al
        R.push(0x14); // 5d4e6f: push 0x14
        R.push(0x1); // 5d4e71: push 1
        R.push((R.edi >>> 0)); // 5d4e73: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d4e74: call 0x90cfc0
        R.ecx = ((R.eax >>> 0)) | 0; // 5d4e79: mov ecx, eax
        R.eax = (0x66666667) | 0; // 5d4e7b: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5d4e80: imul ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d4e82: mov cl, byte ptr [esi + 0x2c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d4e85: add esp, 4
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 5d4e88: sar edx, 2
        R.eax = ((R.edx >>> 0)) | 0; // 5d4e8b: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5d4e8d: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d4e90: add edx, eax
        R.push((R.edx >>> 0)); // 5d4e92: push edx
        R.push((R.ecx >>> 0)); // 5d4e93: push ecx
        R.call(0x5d61d0, { n: 4, thisEcx: false, calleeClean: false }); // 5d4e94: call 0x5d61d0
        R.edx = (R.m.u32(((R.esp + 0x7c) | 0) >>> 0)) | 0; // 5d4e99: mov edx, dword ptr [esp + 0x7c]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5d4e9d: add esp, 0x10
        R.m.w8(((R.esi + 0x2c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d4ea0: mov byte ptr [esi + 0x2c], al
        R.ecx = (R.m.u32(((0xde1f44) | 0) >>> 0)) | 0; // 5d4ea3: mov ecx, dword ptr [0xde1f44]
        R.push((R.edx >>> 0)); // 5d4ea9: push edx
        R.call(0x5d5ac0, { n: 1, thisEcx: true, calleeClean: true }); // 5d4eaa: call 0x5d5ac0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d4eaf: mov al, byte ptr [eax + 3]
        R.push(0x4); // 5d4eb2: push 4
        R.eax = ((R.eax & 0xffffff00) | (((R.shl(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 5d4eb4: shl al, 4
        R.ebp = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d4eb7: movsx ebp, al
        R.ebp = (R.sar((R.ebp >>> 0), 0x4, 32)) | 0; // 5d4eba: sar ebp, 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d4ebd: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0x3, 32)) | 0; // 5d4ec2: add eax, 3
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d4ec5: add esp, 4
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 5d4ec8: cmp ebp, eax
        if (R.cLE) { pc = 0x5d4ed0; continue; } // 5d4eca: jle 0x5d4ed0
        pc = 0x5d4ecc; continue;
      case 0x5d4ecc:
        R.m.w8(((R.esp + 0x48) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x48) | 0) >>> 0), 1, 8)); // 5d4ecc: inc byte ptr [esp + 0x48]
        pc = 0x5d4ed0; continue;
      case 0x5d4ed0:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 5d4ed0: test ebx, ebx
        if (R.zf) { pc = 0x5d4ef3; continue; } // 5d4ed2: je 0x5d4ef3
        pc = 0x5d4ed4; continue;
      case 0x5d4ed4:
        R.push(0x1f); // 5d4ed4: push 0x1f
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d4ed6: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.ebx + 0x7f) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d4edb: movsx ecx, byte ptr [ebx + 0x7f]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d4edf: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5d4ee2: cmp ecx, eax
        if (R.cLE) { pc = 0x5d4ef3; continue; } // 5d4ee4: jle 0x5d4ef3
        pc = 0x5d4ee6; continue;
      case 0x5d4ee6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x48) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d4ee6: mov al, byte ptr [esp + 0x48]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d4eea: test al, al
        if (!R.cL) { pc = 0x5d4ef3; continue; } // 5d4eec: jge 0x5d4ef3
        pc = 0x5d4eee; continue;
      case 0x5d4eee:
        R.m.w8(((R.esp + 0x48) | 0) >>> 0, 0x0); // 5d4eee: mov byte ptr [esp + 0x48], 0
        pc = 0x5d4ef3; continue;
      case 0x5d4ef3:
        R.edx = (((R.m.u8(((R.esi + 0x34) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d4ef3: movsx edx, byte ptr [esi + 0x34]
        R.eax = (((R.m.u8(((R.esi + 0x3c) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d4ef7: movsx eax, byte ptr [esi + 0x3c]
        R.edx = (R.add((R.edx >>> 0), 0x5, 32)) | 0; // 5d4efb: add edx, 5
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5d4efe: cmp eax, edx
        if (!R.cL) { pc = 0x5d4f30; continue; } // 5d4f00: jge 0x5d4f30
        pc = 0x5d4f02; continue;
      case 0x5d4f02:
        R.push(0x14); // 5d4f02: push 0x14
        R.push(0x1); // 5d4f04: push 1
        R.push((R.edi >>> 0)); // 5d4f06: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d4f07: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.esp + 0x54) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d4f0c: movsx ecx, byte ptr [esp + 0x54]
        R.ebx = (0x5) | 0; // 5d4f11: mov ebx, 5
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d4f16: add esp, 4
        R.ebx = (R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5d4f19: sub ebx, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 5d4f1b: cdq 
        R.ebx = (R.shl((R.ebx >>> 0), 0x1, 32)) | 0; // 5d4f1c: shl ebx, 1
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ebx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5d4f1e: idiv ebx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d4f20: mov dl, byte ptr [esi + 0x3c]
        R.push((R.eax >>> 0)); // 5d4f23: push eax
        R.push((R.edx >>> 0)); // 5d4f24: push edx
        R.call(0x5d61d0, { n: 4, thisEcx: false, calleeClean: false }); // 5d4f25: call 0x5d61d0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5d4f2a: add esp, 0x10
        R.m.w8(((R.esi + 0x3c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d4f2d: mov byte ptr [esi + 0x3c], al
        pc = 0x5d4f30; continue;
      case 0x5d4f30:
        R.push(0x14); // 5d4f30: push 0x14
        R.push(0x1); // 5d4f32: push 1
        R.push((R.edi >>> 0)); // 5d4f34: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d4f35: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.esp + 0x54) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d4f3a: movsx ecx, byte ptr [esp + 0x54]
        R.edi = (0x5) | 0; // 5d4f3f: mov edi, 5
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d4f44: add esp, 4
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 5d4f47: sub edi, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 5d4f49: cdq 
        R.edi = (R.shl((R.edi >>> 0), 0x1, 32)) | 0; // 5d4f4a: shl edi, 1
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.edi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5d4f4c: idiv edi
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d4f4e: mov dl, byte ptr [esi + 0x3d]
        R.push((R.eax >>> 0)); // 5d4f51: push eax
        R.push((R.edx >>> 0)); // 5d4f52: push edx
        R.call(0x5d61d0, { n: 4, thisEcx: false, calleeClean: false }); // 5d4f53: call 0x5d61d0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5d4f58: add esp, 0x10
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d4f5b: mov byte ptr [esi + 0x3d], al
        pc = 0x5d50ab; continue; // 5d4f5e: jmp 0x5d50ab
      case 0x5d4f63:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x48) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d4f63: mov bl, byte ptr [esp + 0x48]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 5d4f67: test bl, bl
        if (!R.cL) { pc = 0x5d4fb3; continue; } // 5d4f69: jge 0x5d4fb3
        pc = 0x5d4f6b; continue;
      case 0x5d4f6b:
        R.ecx = (((R.m.u8(((R.esi + 0x3c) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d4f6b: movsx ecx, byte ptr [esi + 0x3c]
        R.eax = (((R.m.u8(((R.esi + 0x34) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d4f6f: movsx eax, byte ptr [esi + 0x34]
        R.ecx = (R.add((R.ecx >>> 0), 0x2, 32)) | 0; // 5d4f73: add ecx, 2
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5d4f76: cmp eax, ecx
        if (R.cLE) { pc = 0x5d4f81; continue; } // 5d4f78: jle 0x5d4f81
        pc = 0x5d4f7a; continue;
      case 0x5d4f7a:
        R.m.w8(((R.esp + 0x48) | 0) >>> 0, 0x0); // 5d4f7a: mov byte ptr [esp + 0x48], 0
        pc = 0x5d4fcb; continue; // 5d4f7f: jmp 0x5d4fcb
      case 0x5d4f81:
        R.push((R.eax >>> 0)); // 5d4f81: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d4f82: call 0x90cfc0
        R.push(0x14); // 5d4f87: push 0x14
        R.edi = ((R.eax >>> 0)) | 0; // 5d4f89: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d4f8b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d4f90: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 5d4f93: cmp edi, eax
        if (R.cLE) { pc = 0x5d4f9e; continue; } // 5d4f95: jle 0x5d4f9e
        pc = 0x5d4f97; continue;
      case 0x5d4f97:
        R.m.w8(((R.esp + 0x48) | 0) >>> 0, 0x0); // 5d4f97: mov byte ptr [esp + 0x48], 0
        pc = 0x5d4fcb; continue; // 5d4f9c: jmp 0x5d4fcb
      case 0x5d4f9e:
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d4f9e: movsx edx, bl
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5d4fa1: inc edx
        R.push((R.edx >>> 0)); // 5d4fa2: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d4fa3: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d4fa8: add bl, al
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d4faa: add esp, 4
        R.m.w8(((R.esp + 0x48) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5d4fad: mov byte ptr [esp + 0x48], bl
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 5d4fb1: test bl, bl
        pc = 0x5d4fb3; continue;
      case 0x5d4fb3:
        if (R.cLE) { pc = 0x5d4fcb; continue; } // 5d4fb3: jle 0x5d4fcb
        pc = 0x5d4fb5; continue;
      case 0x5d4fb5:
        R.sub(R.m.u8(((R.esi + 0x3c) | 0) >>> 0), 0xf, 8); // 5d4fb5: cmp byte ptr [esi + 0x3c], 0xf
        if (R.cLE) { pc = 0x5d4fcb; continue; } // 5d4fb9: jle 0x5d4fcb
        pc = 0x5d4fbb; continue;
      case 0x5d4fbb:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d4fbb: movsx eax, bl
        R.push((R.eax >>> 0)); // 5d4fbe: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d4fbf: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d4fc4: add esp, 4
        R.m.w8(((R.esp + 0x48) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d4fc7: mov byte ptr [esp + 0x48], al
        pc = 0x5d4fcb; continue;
      case 0x5d4fcb:
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 5d4fcb: mov ecx, dword ptr [esp + 0x48]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d4fcf: mov dl, byte ptr [esi + 0x3c]
        R.push(0x14); // 5d4fd2: push 0x14
        R.push(0x1); // 5d4fd4: push 1
        R.push((R.ecx >>> 0)); // 5d4fd6: push ecx
        R.push((R.edx >>> 0)); // 5d4fd7: push edx
        R.call(0x5d61d0, { n: 4, thisEcx: false, calleeClean: false }); // 5d4fd8: call 0x5d61d0
        R.m.w8(((R.esi + 0x3c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d4fdd: mov byte ptr [esi + 0x3c], al
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5d4fe0: add esp, 0x10
        R.ecx = (((R.m.u8(((R.esi + 0x34) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d4fe3: movsx ecx, byte ptr [esi + 0x34]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d4fe7: movsx edx, al
        R.ecx = (R.add((R.ecx >>> 0), 0x5, 32)) | 0; // 5d4fea: add ecx, 5
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 5d4fed: cmp edx, ecx
        if (R.cLE) { pc = 0x5d5014; continue; } // 5d4fef: jle 0x5d5014
        pc = 0x5d4ff1; continue;
      case 0x5d4ff1:
        R.eax = (((R.m.u8(((R.ebp + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d4ff1: movsx eax, byte ptr [ebp + 0x5b]
        R.push((R.eax >>> 0)); // 5d4ff5: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d4ff6: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d4ffb: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d4ffe: test eax, eax
        if (!R.zf) { pc = 0x5d5014; continue; } // 5d5000: jne 0x5d5014
        pc = 0x5d5002; continue;
      case 0x5d5002:
        R.push(0x2); // 5d5002: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d5004: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d5009: mov cl, byte ptr [esi + 0x3c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d500c: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d500f: sub cl, al
        R.m.w8(((R.esi + 0x3c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5d5011: mov byte ptr [esi + 0x3c], cl
        pc = 0x5d5014; continue;
      case 0x5d5014:
        R.edi = (((R.m.u16(((R.esp + 0x5c) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d5014: movsx edi, word ptr [esp + 0x5c]
        R.edi = (R.shl((R.edi >>> 0), 0x1, 32)) | 0; // 5d5019: shl edi, 1
        R.push(0x14); // 5d501b: push 0x14
        R.push(0x1); // 5d501d: push 1
        R.push((R.edi >>> 0)); // 5d501f: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d5020: call 0x90cfc0
        R.ecx = ((R.eax >>> 0)) | 0; // 5d5025: mov ecx, eax
        R.eax = (0x66666667) | 0; // 5d5027: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5d502c: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 5d502e: sar edx, 2
        R.ecx = ((R.edx >>> 0)) | 0; // 5d5031: mov ecx, edx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d5033: add esp, 4
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 5d5036: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5d5039: add edx, ecx
        R.push((R.edx >>> 0)); // 5d503b: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x21) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d503c: mov dl, byte ptr [esi + 0x21]
        R.push((R.edx >>> 0)); // 5d503f: push edx
        R.call(0x5d61d0, { n: 4, thisEcx: false, calleeClean: false }); // 5d5040: call 0x5d61d0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5d5045: add esp, 0x10
        R.m.w8(((R.esi + 0x21) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d5048: mov byte ptr [esi + 0x21], al
        R.push(0x14); // 5d504b: push 0x14
        R.push(0x1); // 5d504d: push 1
        R.push((R.edi >>> 0)); // 5d504f: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d5050: call 0x90cfc0
        R.push(0x6); // 5d5055: push 6
        R.ebx = ((R.eax >>> 0)) | 0; // 5d5057: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d5059: call 0x90cfc0
        R.ecx = ((R.eax >>> 0)) | 0; // 5d505e: mov ecx, eax
        R.eax = ((R.ebx >>> 0)) | 0; // 5d5060: mov eax, ebx
        R.edx = R.eax < 0 ? -1 : 0; // 5d5062: cdq 
        R.ecx = (R.add((R.ecx >>> 0), 0xa, 32)) | 0; // 5d5063: add ecx, 0xa
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d5066: add esp, 8
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5d5069: idiv ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d506b: mov dl, byte ptr [esi + 0x2f]
        R.push((R.eax >>> 0)); // 5d506e: push eax
        R.push((R.edx >>> 0)); // 5d506f: push edx
        R.call(0x5d61d0, { n: 4, thisEcx: false, calleeClean: false }); // 5d5070: call 0x5d61d0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5d5075: add esp, 0x10
        R.m.w8(((R.esi + 0x2f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d5078: mov byte ptr [esi + 0x2f], al
        R.push(0x14); // 5d507b: push 0x14
        R.push(0x1); // 5d507d: push 1
        R.push((R.edi >>> 0)); // 5d507f: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d5080: call 0x90cfc0
        R.ecx = ((R.eax >>> 0)) | 0; // 5d5085: mov ecx, eax
        R.eax = (0x66666667) | 0; // 5d5087: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5d508c: imul ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x42) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d508e: mov cl, byte ptr [esi + 0x42]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d5091: add esp, 4
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 5d5094: sar edx, 2
        R.eax = ((R.edx >>> 0)) | 0; // 5d5097: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5d5099: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d509c: add edx, eax
        R.push((R.edx >>> 0)); // 5d509e: push edx
        R.push((R.ecx >>> 0)); // 5d509f: push ecx
        R.call(0x5d61d0, { n: 4, thisEcx: false, calleeClean: false }); // 5d50a0: call 0x5d61d0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5d50a5: add esp, 0x10
        R.m.w8(((R.esi + 0x42) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d50a8: mov byte ptr [esi + 0x42], al
        pc = 0x5d50ab; continue;
      case 0x5d50ab:
        R.edi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5d50ab: mov edi, dword ptr [esp + 0x2c]
        R.push((R.edi >>> 0)); // 5d50af: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d50b0: call 0x90cfc0
        R.push(0x64); // 5d50b5: push 0x64
        R.ebx = ((R.eax >>> 0)) | 0; // 5d50b7: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d50b9: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d50be: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5d50c1: cmp ebx, eax
        if (R.cLE) { pc = 0x5d50e2; continue; } // 5d50c3: jle 0x5d50e2
        pc = 0x5d50c5; continue;
      case 0x5d50c5:
        R.push(0x7d); // 5d50c5: push 0x7d
        R.push(0xffffff83); // 5d50c7: push -0x7d
        R.push((R.edi >>> 0)); // 5d50c9: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d50ca: call 0x90cfc0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x1e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d50cf: mov dl, byte ptr [esi + 0x1e]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d50d2: add esp, 4
        R.push((R.eax >>> 0)); // 5d50d5: push eax
        R.push((R.edx >>> 0)); // 5d50d6: push edx
        R.call(0x5d61d0, { n: 4, thisEcx: false, calleeClean: false }); // 5d50d7: call 0x5d61d0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5d50dc: add esp, 0x10
        R.m.w8(((R.esi + 0x1e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d50df: mov byte ptr [esi + 0x1e], al
        pc = 0x5d50e2; continue;
      case 0x5d50e2:
        R.push((R.edi >>> 0)); // 5d50e2: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d50e3: call 0x90cfc0
        R.push(0x64); // 5d50e8: push 0x64
        R.ebx = ((R.eax >>> 0)) | 0; // 5d50ea: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d50ec: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d50f1: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5d50f4: cmp ebx, eax
        if (R.cLE) { pc = 0x5d5115; continue; } // 5d50f6: jle 0x5d5115
        pc = 0x5d50f8; continue;
      case 0x5d50f8:
        R.push(0x7d); // 5d50f8: push 0x7d
        R.push(0xffffff83); // 5d50fa: push -0x7d
        R.push((R.edi >>> 0)); // 5d50fc: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d50fd: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d5102: add esp, 4
        R.push((R.eax >>> 0)); // 5d5105: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d5106: mov al, byte ptr [esi + 0x24]
        R.push((R.eax >>> 0)); // 5d5109: push eax
        R.call(0x5d61d0, { n: 4, thisEcx: false, calleeClean: false }); // 5d510a: call 0x5d61d0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5d510f: add esp, 0x10
        R.m.w8(((R.esi + 0x24) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d5112: mov byte ptr [esi + 0x24], al
        pc = 0x5d5115; continue;
      case 0x5d5115:
        R.edi = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 5d5115: mov edi, dword ptr [esp + 0x6c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d5119: mov al, byte ptr [edi + 0x18]
        R.sub(((R.eax >>> 0) & 0xff), 0x1e, 8); // 5d511c: cmp al, 0x1e
        if (R.cL) { pc = 0x5d5771; continue; } // 5d511e: jl 0x5d5771
        pc = 0x5d5124; continue;
      case 0x5d5124:
        R.sub(((R.eax >>> 0) & 0xff), 0x25, 8); // 5d5124: cmp al, 0x25
        if (R.cLE) { pc = 0x5d52ce; continue; } // 5d5126: jle 0x5d52ce
        pc = 0x5d512c; continue;
      case 0x5d512c:
        R.sub(R.m.u8(((R.esi + 0x14) | 0) >>> 0), 0x14, 8); // 5d512c: cmp byte ptr [esi + 0x14], 0x14
        if (R.zf) { pc = 0x5d5178; continue; } // 5d5130: je 0x5d5178
        pc = 0x5d5132; continue;
      case 0x5d5132:
        R.sub(R.m.u8(((R.esi + 0x15) | 0) >>> 0), 0x14, 8); // 5d5132: cmp byte ptr [esi + 0x15], 0x14
        if (R.zf) { pc = 0x5d5178; continue; } // 5d5136: je 0x5d5178
        pc = 0x5d5138; continue;
      case 0x5d5138:
        R.sub(R.m.u8(((R.esi + 0x11) | 0) >>> 0), 0x14, 8); // 5d5138: cmp byte ptr [esi + 0x11], 0x14
        if (R.zf) { pc = 0x5d5150; continue; } // 5d513c: je 0x5d5150
        pc = 0x5d513e; continue;
      case 0x5d513e:
        R.sub(R.m.u8(((R.esi + 0x13) | 0) >>> 0), 0x14, 8); // 5d513e: cmp byte ptr [esi + 0x13], 0x14
        if (R.zf) { pc = 0x5d5150; continue; } // 5d5142: je 0x5d5150
        pc = 0x5d5144; continue;
      case 0x5d5144:
        R.sub(R.m.u8(((R.esi + 0x10) | 0) >>> 0), 0x14, 8); // 5d5144: cmp byte ptr [esi + 0x10], 0x14
        if (R.zf) { pc = 0x5d5150; continue; } // 5d5148: je 0x5d5150
        pc = 0x5d514a; continue;
      case 0x5d514a:
        R.sub(R.m.u8(((R.esi + 0x12) | 0) >>> 0), 0x14, 8); // 5d514a: cmp byte ptr [esi + 0x12], 0x14
        if (!R.zf) { pc = 0x5d51ac; continue; } // 5d514e: jne 0x5d51ac
        pc = 0x5d5150; continue;
      case 0x5d5150:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x5) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d5150: mov ax, word ptr [esi + 5]
        R.sub(((R.eax >>> 0) & 0xffff), 0x32, 16); // 5d5154: cmp ax, 0x32
        if (R.cLE) { pc = 0x5d51ac; continue; } // 5d5158: jle 0x5d51ac
        pc = 0x5d515a; continue;
      case 0x5d515a:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d515a: movsx ecx, ax
        R.push((R.ecx >>> 0)); // 5d515d: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d515e: call 0x90cfc0
        R.edx = (((R.m.u8(((R.edi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d5163: movsx edx, byte ptr [edi + 0x5b]
        R.ecx = (((R.m.u8(((R.esi + 0x3c) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d5167: movsx ecx, byte ptr [esi + 0x3c]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5d516b: add edx, ecx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d516d: add esp, 4
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5d5170: cmp eax, edx
        if (R.cLE) { pc = 0x5d51ac; continue; } // 5d5172: jle 0x5d51ac
        pc = 0x5d5174; continue;
      case 0x5d5174:
        R.push(0xa); // 5d5174: push 0xa
        pc = 0x5d51a0; continue; // 5d5176: jmp 0x5d51a0
      case 0x5d5178:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x5) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d5178: mov ax, word ptr [esi + 5]
        R.sub(((R.eax >>> 0) & 0xffff), 0x32, 16); // 5d517c: cmp ax, 0x32
        if (R.cLE) { pc = 0x5d51ac; continue; } // 5d5180: jle 0x5d51ac
        pc = 0x5d5182; continue;
      case 0x5d5182:
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d5182: movsx edx, ax
        R.push((R.edx >>> 0)); // 5d5185: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d5186: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.edi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d518b: movsx ecx, byte ptr [edi + 0x5b]
        R.edx = (((R.m.u8(((R.esi + 0x3c) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d518f: movsx edx, byte ptr [esi + 0x3c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d5193: add esp, 4
        R.ecx = (((R.ecx + R.edx + 0xa) | 0)) | 0; // 5d5196: lea ecx, [ecx + edx + 0xa]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5d519a: cmp eax, ecx
        if (R.cLE) { pc = 0x5d51ac; continue; } // 5d519c: jle 0x5d51ac
        pc = 0x5d519e; continue;
      case 0x5d519e:
        R.push(0x14); // 5d519e: push 0x14
        pc = 0x5d51a0; continue;
      case 0x5d51a0:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d51a0: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d51a5: add esp, 4
        R.m.w16(((R.esi + 0x5) | 0) >>> 0, R.sub(R.m.u16(((R.esi + 0x5) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 5d51a8: sub word ptr [esi + 5], ax
        pc = 0x5d51ac; continue;
      case 0x5d51ac:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d51ac: mov al, byte ptr [esi + 0x2e]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 5d51af: cmp al, 0xf
        if (R.cLE) { pc = 0x5d51b7; continue; } // 5d51b1: jle 0x5d51b7
        pc = 0x5d51b3; continue;
      case 0x5d51b3:
        R.push(0x3); // 5d51b3: push 3
        pc = 0x5d51cb; continue; // 5d51b5: jmp 0x5d51cb
      case 0x5d51b7:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 5d51b7: cmp al, 5
        if (R.cLE) { pc = 0x5d51db; continue; } // 5d51b9: jle 0x5d51db
        pc = 0x5d51bb; continue;
      case 0x5d51bb:
        R.push(0x3); // 5d51bb: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d51bd: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d51c2: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d51c5: test eax, eax
        if (!R.zf) { pc = 0x5d51db; continue; } // 5d51c7: jne 0x5d51db
        pc = 0x5d51c9; continue;
      case 0x5d51c9:
        R.push(0x2); // 5d51c9: push 2
        pc = 0x5d51cb; continue;
      case 0x5d51cb:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d51cb: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d51d0: mov cl, byte ptr [esi + 0x2e]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d51d3: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d51d6: sub cl, al
        R.m.w8(((R.esi + 0x2e) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5d51d8: mov byte ptr [esi + 0x2e], cl
        pc = 0x5d51db; continue;
      case 0x5d51db:
        R.sub(R.m.u8(((R.esi + 0x1b) | 0) >>> 0), 0x8, 8); // 5d51db: cmp byte ptr [esi + 0x1b], 8
        if (R.cLE) { pc = 0x5d51f8; continue; } // 5d51df: jle 0x5d51f8
        pc = 0x5d51e1; continue;
      case 0x5d51e1:
        R.push(0x3); // 5d51e1: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d51e3: call 0x90cfc0
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 5d51e8: or dl, 0xff
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d51eb: add esp, 4
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d51ee: sub dl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d51f0: mov al, byte ptr [esi + 0x1b]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d51f3: add al, dl
        R.m.w8(((R.esi + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d51f5: mov byte ptr [esi + 0x1b], al
        pc = 0x5d51f8; continue;
      case 0x5d51f8:
        R.sub(R.m.u8(((R.esi + 0x1b) | 0) >>> 0), 0x4, 8); // 5d51f8: cmp byte ptr [esi + 0x1b], 4
        if (R.cLE) { pc = 0x5d520f; continue; } // 5d51fc: jle 0x5d520f
        pc = 0x5d51fe; continue;
      case 0x5d51fe:
        R.push(0x3); // 5d51fe: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d5200: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d5205: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d5208: test eax, eax
        if (!R.zf) { pc = 0x5d520f; continue; } // 5d520a: jne 0x5d520f
        pc = 0x5d520c; continue;
      case 0x5d520c:
        R.m.w8(((R.esi + 0x1b) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0x1b) | 0) >>> 0), -1, 8)); // 5d520c: dec byte ptr [esi + 0x1b]
        pc = 0x5d520f; continue;
      case 0x5d520f:
        R.sub(R.m.u8(((R.esi + 0x36) | 0) >>> 0), 0x8, 8); // 5d520f: cmp byte ptr [esi + 0x36], 8
        if (R.cLE) { pc = 0x5d522c; continue; } // 5d5213: jle 0x5d522c
        pc = 0x5d5215; continue;
      case 0x5d5215:
        R.push(0x3); // 5d5215: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d5217: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 5d521c: or cl, 0xff
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d521f: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d5222: sub cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x36) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d5224: mov al, byte ptr [esi + 0x36]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d5227: add al, cl
        R.m.w8(((R.esi + 0x36) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d5229: mov byte ptr [esi + 0x36], al
        pc = 0x5d522c; continue;
      case 0x5d522c:
        R.sub(R.m.u8(((R.esi + 0x36) | 0) >>> 0), 0x4, 8); // 5d522c: cmp byte ptr [esi + 0x36], 4
        if (R.cLE) { pc = 0x5d5243; continue; } // 5d5230: jle 0x5d5243
        pc = 0x5d5232; continue;
      case 0x5d5232:
        R.push(0x3); // 5d5232: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d5234: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d5239: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d523c: test eax, eax
        if (!R.zf) { pc = 0x5d5243; continue; } // 5d523e: jne 0x5d5243
        pc = 0x5d5240; continue;
      case 0x5d5240:
        R.m.w8(((R.esi + 0x36) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0x36) | 0) >>> 0), -1, 8)); // 5d5240: dec byte ptr [esi + 0x36]
        pc = 0x5d5243; continue;
      case 0x5d5243:
        R.sub(R.m.u8(((R.esi + 0x1d) | 0) >>> 0), 0xa, 8); // 5d5243: cmp byte ptr [esi + 0x1d], 0xa
        if (R.cLE) { pc = 0x5d525a; continue; } // 5d5247: jle 0x5d525a
        pc = 0x5d5249; continue;
      case 0x5d5249:
        R.push(0x3); // 5d5249: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d524b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d5250: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d5253: test eax, eax
        if (!R.zf) { pc = 0x5d525a; continue; } // 5d5255: jne 0x5d525a
        pc = 0x5d5257; continue;
      case 0x5d5257:
        R.m.w8(((R.esi + 0x1d) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0x1d) | 0) >>> 0), -1, 8)); // 5d5257: dec byte ptr [esi + 0x1d]
        pc = 0x5d525a; continue;
      case 0x5d525a:
        R.sub(R.m.u8(((R.esi + 0x34) | 0) >>> 0), 0x4, 8); // 5d525a: cmp byte ptr [esi + 0x34], 4
        if (R.cLE) { pc = 0x5d5271; continue; } // 5d525e: jle 0x5d5271
        pc = 0x5d5260; continue;
      case 0x5d5260:
        R.push(0x3); // 5d5260: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d5262: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d5267: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d526a: test eax, eax
        if (!R.zf) { pc = 0x5d5271; continue; } // 5d526c: jne 0x5d5271
        pc = 0x5d526e; continue;
      case 0x5d526e:
        R.m.w8(((R.esi + 0x34) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0x34) | 0) >>> 0), -1, 8)); // 5d526e: dec byte ptr [esi + 0x34]
        pc = 0x5d5271; continue;
      case 0x5d5271:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d5271: mov al, byte ptr [esi + 0x3c]
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 5d5274: cmp al, 7
        if (R.cLE) { pc = 0x5d528c; continue; } // 5d5276: jle 0x5d528c
        pc = 0x5d5278; continue;
      case 0x5d5278:
        R.push(0x3); // 5d5278: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d527a: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d527f: mov cl, byte ptr [esi + 0x3c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d5282: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d5285: sub cl, al
        R.m.w8(((R.esi + 0x3c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5d5287: mov byte ptr [esi + 0x3c], cl
        pc = 0x5d52a1; continue; // 5d528a: jmp 0x5d52a1
      case 0x5d528c:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 5d528c: cmp al, 4
        if (R.cLE) { pc = 0x5d52a1; continue; } // 5d528e: jle 0x5d52a1
        pc = 0x5d5290; continue;
      case 0x5d5290:
        R.push(0x3); // 5d5290: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d5292: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d5297: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d529a: test eax, eax
        if (!R.zf) { pc = 0x5d52a1; continue; } // 5d529c: jne 0x5d52a1
        pc = 0x5d529e; continue;
      case 0x5d529e:
        R.m.w8(((R.esi + 0x3c) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0x3c) | 0) >>> 0), -1, 8)); // 5d529e: dec byte ptr [esi + 0x3c]
        pc = 0x5d52a1; continue;
      case 0x5d52a1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d52a1: mov al, byte ptr [esi + 0x3d]
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 5d52a4: cmp al, 7
        if (!R.cLE) { pc = 0x5d5405; continue; } // 5d52a6: jg 0x5d5405
        pc = 0x5d52ac; continue;
      case 0x5d52ac:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 5d52ac: cmp al, 4
        pc = 0x5d52ae; continue;
      case 0x5d52ae:
        if (R.cLE) { pc = 0x5d5771; continue; } // 5d52ae: jle 0x5d5771
        pc = 0x5d52b4; continue;
      case 0x5d52b4:
        R.push(0x3); // 5d52b4: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d52b6: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d52bb: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d52be: test eax, eax
        if (!R.zf) { pc = 0x5d5771; continue; } // 5d52c0: jne 0x5d5771
        pc = 0x5d52c6; continue;
      case 0x5d52c6:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0x3d) | 0) >>> 0), -1, 8)); // 5d52c6: dec byte ptr [esi + 0x3d]
        pc = 0x5d5771; continue; // 5d52c9: jmp 0x5d5771
      case 0x5d52ce:
        R.sub(((R.eax >>> 0) & 0xff), 0x22, 8); // 5d52ce: cmp al, 0x22
        if (R.cLE) { pc = 0x5d5423; continue; } // 5d52d0: jle 0x5d5423
        pc = 0x5d52d6; continue;
      case 0x5d52d6:
        R.sub(R.m.u8(((R.esi + 0x14) | 0) >>> 0), 0x14, 8); // 5d52d6: cmp byte ptr [esi + 0x14], 0x14
        if (R.zf) { pc = 0x5d52e2; continue; } // 5d52da: je 0x5d52e2
        pc = 0x5d52dc; continue;
      case 0x5d52dc:
        R.sub(R.m.u8(((R.esi + 0x15) | 0) >>> 0), 0x14, 8); // 5d52dc: cmp byte ptr [esi + 0x15], 0x14
        if (!R.zf) { pc = 0x5d5316; continue; } // 5d52e0: jne 0x5d5316
        pc = 0x5d52e2; continue;
      case 0x5d52e2:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x5) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d52e2: mov ax, word ptr [esi + 5]
        R.sub(((R.eax >>> 0) & 0xffff), 0x32, 16); // 5d52e6: cmp ax, 0x32
        if (R.cLE) { pc = 0x5d5316; continue; } // 5d52ea: jle 0x5d5316
        pc = 0x5d52ec; continue;
      case 0x5d52ec:
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d52ec: movsx edx, ax
        R.push((R.edx >>> 0)); // 5d52ef: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d52f0: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.edi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d52f5: movsx ecx, byte ptr [edi + 0x5b]
        R.edx = (((R.m.u8(((R.esi + 0x3c) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d52f9: movsx edx, byte ptr [esi + 0x3c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d52fd: add esp, 4
        R.ecx = (((R.ecx + R.edx + 0xa) | 0)) | 0; // 5d5300: lea ecx, [ecx + edx + 0xa]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5d5304: cmp eax, ecx
        if (R.cLE) { pc = 0x5d5316; continue; } // 5d5306: jle 0x5d5316
        pc = 0x5d5308; continue;
      case 0x5d5308:
        R.push(0xa); // 5d5308: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d530a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d530f: add esp, 4
        R.m.w16(((R.esi + 0x5) | 0) >>> 0, R.sub(R.m.u16(((R.esi + 0x5) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 5d5312: sub word ptr [esi + 5], ax
        pc = 0x5d5316; continue;
      case 0x5d5316:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d5316: mov al, byte ptr [esi + 0x2e]
        R.sub(((R.eax >>> 0) & 0xff), 0x11, 8); // 5d5319: cmp al, 0x11
        if (!R.cLE) { pc = 0x5d532f; continue; } // 5d531b: jg 0x5d532f
        pc = 0x5d531d; continue;
      case 0x5d531d:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 5d531d: cmp al, 0xa
        if (R.cLE) { pc = 0x5d5341; continue; } // 5d531f: jle 0x5d5341
        pc = 0x5d5321; continue;
      case 0x5d5321:
        R.push(0x3); // 5d5321: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d5323: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d5328: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d532b: test eax, eax
        if (!R.zf) { pc = 0x5d5341; continue; } // 5d532d: jne 0x5d5341
        pc = 0x5d532f; continue;
      case 0x5d532f:
        R.push(0x2); // 5d532f: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d5331: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d5336: mov cl, byte ptr [esi + 0x2e]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d5339: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d533c: sub cl, al
        R.m.w8(((R.esi + 0x2e) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5d533e: mov byte ptr [esi + 0x2e], cl
        pc = 0x5d5341; continue;
      case 0x5d5341:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d5341: mov al, byte ptr [esi + 0x1b]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 5d5344: cmp al, 0xf
        if (R.cLE) { pc = 0x5d535c; continue; } // 5d5346: jle 0x5d535c
        pc = 0x5d5348; continue;
      case 0x5d5348:
        R.push(0x3); // 5d5348: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d534a: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d534f: mov cl, byte ptr [esi + 0x1b]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d5352: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d5355: sub cl, al
        R.m.w8(((R.esi + 0x1b) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5d5357: mov byte ptr [esi + 0x1b], cl
        pc = 0x5d5371; continue; // 5d535a: jmp 0x5d5371
      case 0x5d535c:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 5d535c: cmp al, 5
        if (R.cLE) { pc = 0x5d5371; continue; } // 5d535e: jle 0x5d5371
        pc = 0x5d5360; continue;
      case 0x5d5360:
        R.push(0x3); // 5d5360: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d5362: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d5367: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d536a: test eax, eax
        if (!R.zf) { pc = 0x5d5371; continue; } // 5d536c: jne 0x5d5371
        pc = 0x5d536e; continue;
      case 0x5d536e:
        R.m.w8(((R.esi + 0x1b) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0x1b) | 0) >>> 0), -1, 8)); // 5d536e: dec byte ptr [esi + 0x1b]
        pc = 0x5d5371; continue;
      case 0x5d5371:
        R.sub(R.m.u8(((R.esi + 0x36) | 0) >>> 0), 0xf, 8); // 5d5371: cmp byte ptr [esi + 0x36], 0xf
        if (R.cLE) { pc = 0x5d5389; continue; } // 5d5375: jle 0x5d5389
        pc = 0x5d5377; continue;
      case 0x5d5377:
        R.push(0x3); // 5d5377: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d5379: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x36) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d537e: mov cl, byte ptr [esi + 0x36]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d5381: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d5384: sub cl, al
        R.m.w8(((R.esi + 0x36) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5d5386: mov byte ptr [esi + 0x36], cl
        pc = 0x5d5389; continue;
      case 0x5d5389:
        R.sub(R.m.u8(((R.esi + 0x36) | 0) >>> 0), 0x5, 8); // 5d5389: cmp byte ptr [esi + 0x36], 5
        if (R.cLE) { pc = 0x5d53a0; continue; } // 5d538d: jle 0x5d53a0
        pc = 0x5d538f; continue;
      case 0x5d538f:
        R.push(0x3); // 5d538f: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d5391: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d5396: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d5399: test eax, eax
        if (!R.zf) { pc = 0x5d53a0; continue; } // 5d539b: jne 0x5d53a0
        pc = 0x5d539d; continue;
      case 0x5d539d:
        R.m.w8(((R.esi + 0x36) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0x36) | 0) >>> 0), -1, 8)); // 5d539d: dec byte ptr [esi + 0x36]
        pc = 0x5d53a0; continue;
      case 0x5d53a0:
        R.sub(R.m.u8(((R.esi + 0x1d) | 0) >>> 0), 0xa, 8); // 5d53a0: cmp byte ptr [esi + 0x1d], 0xa
        if (R.cLE) { pc = 0x5d53b7; continue; } // 5d53a4: jle 0x5d53b7
        pc = 0x5d53a6; continue;
      case 0x5d53a6:
        R.push(0x3); // 5d53a6: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d53a8: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d53ad: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d53b0: test eax, eax
        if (!R.zf) { pc = 0x5d53b7; continue; } // 5d53b2: jne 0x5d53b7
        pc = 0x5d53b4; continue;
      case 0x5d53b4:
        R.m.w8(((R.esi + 0x1d) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0x1d) | 0) >>> 0), -1, 8)); // 5d53b4: dec byte ptr [esi + 0x1d]
        pc = 0x5d53b7; continue;
      case 0x5d53b7:
        R.sub(R.m.u8(((R.esi + 0x34) | 0) >>> 0), 0x8, 8); // 5d53b7: cmp byte ptr [esi + 0x34], 8
        if (R.cLE) { pc = 0x5d53ce; continue; } // 5d53bb: jle 0x5d53ce
        pc = 0x5d53bd; continue;
      case 0x5d53bd:
        R.push(0x3); // 5d53bd: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d53bf: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d53c4: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d53c7: test eax, eax
        if (!R.zf) { pc = 0x5d53ce; continue; } // 5d53c9: jne 0x5d53ce
        pc = 0x5d53cb; continue;
      case 0x5d53cb:
        R.m.w8(((R.esi + 0x34) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0x34) | 0) >>> 0), -1, 8)); // 5d53cb: dec byte ptr [esi + 0x34]
        pc = 0x5d53ce; continue;
      case 0x5d53ce:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d53ce: mov al, byte ptr [esi + 0x3c]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 5d53d1: cmp al, 0xf
        if (R.cLE) { pc = 0x5d53e9; continue; } // 5d53d3: jle 0x5d53e9
        pc = 0x5d53d5; continue;
      case 0x5d53d5:
        R.push(0x3); // 5d53d5: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d53d7: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d53dc: mov cl, byte ptr [esi + 0x3c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d53df: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d53e2: sub cl, al
        R.m.w8(((R.esi + 0x3c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5d53e4: mov byte ptr [esi + 0x3c], cl
        pc = 0x5d53fe; continue; // 5d53e7: jmp 0x5d53fe
      case 0x5d53e9:
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 5d53e9: cmp al, 8
        if (R.cLE) { pc = 0x5d53fe; continue; } // 5d53eb: jle 0x5d53fe
        pc = 0x5d53ed; continue;
      case 0x5d53ed:
        R.push(0x3); // 5d53ed: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d53ef: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d53f4: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d53f7: test eax, eax
        if (!R.zf) { pc = 0x5d53fe; continue; } // 5d53f9: jne 0x5d53fe
        pc = 0x5d53fb; continue;
      case 0x5d53fb:
        R.m.w8(((R.esi + 0x3c) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0x3c) | 0) >>> 0), -1, 8)); // 5d53fb: dec byte ptr [esi + 0x3c]
        pc = 0x5d53fe; continue;
      case 0x5d53fe:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d53fe: mov al, byte ptr [esi + 0x3d]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 5d5401: cmp al, 0xf
        if (R.cLE) { pc = 0x5d541c; continue; } // 5d5403: jle 0x5d541c
        pc = 0x5d5405; continue;
      case 0x5d5405:
        R.push(0x3); // 5d5405: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d5407: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d540c: mov cl, byte ptr [esi + 0x3d]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d540f: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d5412: sub cl, al
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5d5414: mov byte ptr [esi + 0x3d], cl
        pc = 0x5d5771; continue; // 5d5417: jmp 0x5d5771
      case 0x5d541c:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 5d541c: cmp al, 0xa
        pc = 0x5d52ae; continue; // 5d541e: jmp 0x5d52ae
      case 0x5d5423:
        R.sub(((R.eax >>> 0) & 0xff), 0x20, 8); // 5d5423: cmp al, 0x20
        if (R.cLE) { pc = 0x5d55da; continue; } // 5d5425: jle 0x5d55da
        pc = 0x5d542b; continue;
      case 0x5d542b:
        R.sub(R.m.u8(((R.esi + 0x11) | 0) >>> 0), 0x14, 8); // 5d542b: cmp byte ptr [esi + 0x11], 0x14
        if (R.zf) { pc = 0x5d5442; continue; } // 5d542f: je 0x5d5442
        pc = 0x5d5431; continue;
      case 0x5d5431:
        R.sub(R.m.u8(((R.esi + 0x12) | 0) >>> 0), 0x14, 8); // 5d5431: cmp byte ptr [esi + 0x12], 0x14
        if (R.zf) { pc = 0x5d5442; continue; } // 5d5435: je 0x5d5442
        pc = 0x5d5437; continue;
      case 0x5d5437:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d5437: mov al, byte ptr [esi + 0xf]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d543a: test al, al
        if (R.zf) { pc = 0x5d54d1; continue; } // 5d543c: je 0x5d54d1
        pc = 0x5d5442; continue;
      case 0x5d5442:
        R.push(0xb); // 5d5442: push 0xb
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d5444: call 0x90cfc0
        R.edx = (((R.m.u8(((R.edi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d5449: movsx edx, byte ptr [edi + 0x5b]
        R.eax = (R.add((R.eax >>> 0), 0xa, 32)) | 0; // 5d544d: add eax, 0xa
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d5450: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5d5453: cmp edx, eax
        if (R.cLE) { pc = 0x5d54d1; continue; } // 5d5455: jle 0x5d54d1
        pc = 0x5d5457; continue;
      case 0x5d5457:
        R.push(0xf); // 5d5457: push 0xf
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d5459: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d545e: movsx ecx, byte ptr [esi + 0x44]
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 5d5462: add eax, 6
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d5465: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5d5468: cmp ecx, eax
        if (R.cLE) { pc = 0x5d54d1; continue; } // 5d546a: jle 0x5d54d1
        pc = 0x5d546c; continue;
      case 0x5d546c:
        R.edx = (((R.m.u8(((R.edi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d546c: movsx edx, byte ptr [edi + 0x5b]
        R.push((R.edx >>> 0)); // 5d5470: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d5471: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d5476: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d5479: test eax, eax
        if (R.zf) { pc = 0x5d54d1; continue; } // 5d547b: je 0x5d54d1
        pc = 0x5d547d; continue;
      case 0x5d547d:
        R.push(0x2); // 5d547d: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d547f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d5484: add esp, 4
        R.m.w8(((R.esp + 0x78) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d5487: mov byte ptr [esp + 0x78], al
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d548b: test al, al
        if (R.zf) { pc = 0x5d54a7; continue; } // 5d548d: je 0x5d54a7
        pc = 0x5d548f; continue;
      case 0x5d548f:
        R.eax = (R.m.u32(((R.esp + 0x78) | 0) >>> 0)) | 0; // 5d548f: mov eax, dword ptr [esp + 0x78]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x1e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d5493: mov cl, byte ptr [esi + 0x1e]
        R.push(0x7d); // 5d5496: push 0x7d
        R.push(0xffffff83); // 5d5498: push -0x7d
        R.push((R.eax >>> 0)); // 5d549a: push eax
        R.push((R.ecx >>> 0)); // 5d549b: push ecx
        R.call(0x5d61d0, { n: 4, thisEcx: false, calleeClean: false }); // 5d549c: call 0x5d61d0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5d54a1: add esp, 0x10
        R.m.w8(((R.esi + 0x1e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d54a4: mov byte ptr [esi + 0x1e], al
        pc = 0x5d54a7; continue;
      case 0x5d54a7:
        R.push(0x2); // 5d54a7: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d54a9: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d54ae: add esp, 4
        R.m.w8(((R.esp + 0x78) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d54b1: mov byte ptr [esp + 0x78], al
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d54b5: test al, al
        if (R.zf) { pc = 0x5d54d1; continue; } // 5d54b7: je 0x5d54d1
        pc = 0x5d54b9; continue;
      case 0x5d54b9:
        R.edx = (R.m.u32(((R.esp + 0x78) | 0) >>> 0)) | 0; // 5d54b9: mov edx, dword ptr [esp + 0x78]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d54bd: mov al, byte ptr [esi + 0x39]
        R.push(0x7d); // 5d54c0: push 0x7d
        R.push(0xffffff83); // 5d54c2: push -0x7d
        R.push((R.edx >>> 0)); // 5d54c4: push edx
        R.push((R.eax >>> 0)); // 5d54c5: push eax
        R.call(0x5d61d0, { n: 4, thisEcx: false, calleeClean: false }); // 5d54c6: call 0x5d61d0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5d54cb: add esp, 0x10
        R.m.w8(((R.esi + 0x39) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d54ce: mov byte ptr [esi + 0x39], al
        pc = 0x5d54d1; continue;
      case 0x5d54d1:
        R.sub(R.m.u8(((R.esi + 0x14) | 0) >>> 0), 0x14, 8); // 5d54d1: cmp byte ptr [esi + 0x14], 0x14
        if (R.zf) { pc = 0x5d54dd; continue; } // 5d54d5: je 0x5d54dd
        pc = 0x5d54d7; continue;
      case 0x5d54d7:
        R.sub(R.m.u8(((R.esi + 0x15) | 0) >>> 0), 0x14, 8); // 5d54d7: cmp byte ptr [esi + 0x15], 0x14
        if (!R.zf) { pc = 0x5d5511; continue; } // 5d54db: jne 0x5d5511
        pc = 0x5d54dd; continue;
      case 0x5d54dd:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x5) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d54dd: mov ax, word ptr [esi + 5]
        R.sub(((R.eax >>> 0) & 0xffff), 0x64, 16); // 5d54e1: cmp ax, 0x64
        if (R.cLE) { pc = 0x5d5511; continue; } // 5d54e5: jle 0x5d5511
        pc = 0x5d54e7; continue;
      case 0x5d54e7:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d54e7: movsx ecx, ax
        R.push((R.ecx >>> 0)); // 5d54ea: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d54eb: call 0x90cfc0
        R.edx = (((R.m.u8(((R.edi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d54f0: movsx edx, byte ptr [edi + 0x5b]
        R.ecx = (((R.m.u8(((R.esi + 0x3c) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d54f4: movsx ecx, byte ptr [esi + 0x3c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d54f8: add esp, 4
        R.edx = (((R.edx + R.ecx + 0x32) | 0)) | 0; // 5d54fb: lea edx, [edx + ecx + 0x32]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5d54ff: cmp eax, edx
        if (R.cLE) { pc = 0x5d5511; continue; } // 5d5501: jle 0x5d5511
        pc = 0x5d5503; continue;
      case 0x5d5503:
        R.push(0x6); // 5d5503: push 6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d5505: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d550a: add esp, 4
        R.m.w16(((R.esi + 0x5) | 0) >>> 0, R.sub(R.m.u16(((R.esi + 0x5) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 5d550d: sub word ptr [esi + 5], ax
        pc = 0x5d5511; continue;
      case 0x5d5511:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d5511: mov al, byte ptr [esi + 0x1b]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 5d5514: cmp al, 0xf
        if (R.cLE) { pc = 0x5d552c; continue; } // 5d5516: jle 0x5d552c
        pc = 0x5d5518; continue;
      case 0x5d5518:
        R.push(0x2); // 5d5518: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d551a: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d551f: mov cl, byte ptr [esi + 0x1b]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d5522: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d5525: sub cl, al
        R.m.w8(((R.esi + 0x1b) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5d5527: mov byte ptr [esi + 0x1b], cl
        pc = 0x5d5541; continue; // 5d552a: jmp 0x5d5541
      case 0x5d552c:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 5d552c: cmp al, 0xa
        if (R.cLE) { pc = 0x5d5541; continue; } // 5d552e: jle 0x5d5541
        pc = 0x5d5530; continue;
      case 0x5d5530:
        R.push(0x3); // 5d5530: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d5532: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d5537: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d553a: test eax, eax
        if (!R.zf) { pc = 0x5d5541; continue; } // 5d553c: jne 0x5d5541
        pc = 0x5d553e; continue;
      case 0x5d553e:
        R.m.w8(((R.esi + 0x1b) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0x1b) | 0) >>> 0), -1, 8)); // 5d553e: dec byte ptr [esi + 0x1b]
        pc = 0x5d5541; continue;
      case 0x5d5541:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x36) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d5541: mov al, byte ptr [esi + 0x36]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 5d5544: cmp al, 0xf
        if (R.cLE) { pc = 0x5d555c; continue; } // 5d5546: jle 0x5d555c
        pc = 0x5d5548; continue;
      case 0x5d5548:
        R.push(0x2); // 5d5548: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d554a: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x36) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d554f: mov cl, byte ptr [esi + 0x36]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d5552: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5d5555: sub cl, al
        R.m.w8(((R.esi + 0x36) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5d5557: mov byte ptr [esi + 0x36], cl
        pc = 0x5d5571; continue; // 5d555a: jmp 0x5d5571
      case 0x5d555c:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 5d555c: cmp al, 0xa
        if (R.cLE) { pc = 0x5d5571; continue; } // 5d555e: jle 0x5d5571
        pc = 0x5d5560; continue;
      case 0x5d5560:
        R.push(0x3); // 5d5560: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d5562: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d5567: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d556a: test eax, eax
        if (!R.zf) { pc = 0x5d5571; continue; } // 5d556c: jne 0x5d5571
        pc = 0x5d556e; continue;
      case 0x5d556e:
        R.m.w8(((R.esi + 0x36) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0x36) | 0) >>> 0), -1, 8)); // 5d556e: dec byte ptr [esi + 0x36]
        pc = 0x5d5571; continue;
      case 0x5d5571:
        R.sub(R.m.u8(((R.esi + 0x1d) | 0) >>> 0), 0x14, 8); // 5d5571: cmp byte ptr [esi + 0x1d], 0x14
        if (!R.zf) { pc = 0x5d5588; continue; } // 5d5575: jne 0x5d5588
        pc = 0x5d5577; continue;
      case 0x5d5577:
        R.push(0x3); // 5d5577: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d5579: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d557e: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d5581: test eax, eax
        if (!R.zf) { pc = 0x5d5588; continue; } // 5d5583: jne 0x5d5588
        pc = 0x5d5585; continue;
      case 0x5d5585:
        R.m.w8(((R.esi + 0x1d) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0x1d) | 0) >>> 0), -1, 8)); // 5d5585: dec byte ptr [esi + 0x1d]
        pc = 0x5d5588; continue;
      case 0x5d5588:
        R.sub(R.m.u8(((R.esi + 0x34) | 0) >>> 0), 0xf, 8); // 5d5588: cmp byte ptr [esi + 0x34], 0xf
        if (R.cLE) { pc = 0x5d559f; continue; } // 5d558c: jle 0x5d559f
        pc = 0x5d558e; continue;
      case 0x5d558e:
        R.push(0x3); // 5d558e: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d5590: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d5595: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d5598: test eax, eax
        if (!R.zf) { pc = 0x5d559f; continue; } // 5d559a: jne 0x5d559f
        pc = 0x5d559c; continue;
      case 0x5d559c:
        R.m.w8(((R.esi + 0x34) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0x34) | 0) >>> 0), -1, 8)); // 5d559c: dec byte ptr [esi + 0x34]
        pc = 0x5d559f; continue;
      case 0x5d559f:
        R.sub(R.m.u8(((R.esi + 0x3c) | 0) >>> 0), 0x12, 8); // 5d559f: cmp byte ptr [esi + 0x3c], 0x12
        if (R.cLE) { pc = 0x5d55b6; continue; } // 5d55a3: jle 0x5d55b6
        pc = 0x5d55a5; continue;
      case 0x5d55a5:
        R.push(0x3); // 5d55a5: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d55a7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d55ac: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d55af: test eax, eax
        if (!R.zf) { pc = 0x5d55b6; continue; } // 5d55b1: jne 0x5d55b6
        pc = 0x5d55b3; continue;
      case 0x5d55b3:
        R.m.w8(((R.esi + 0x3c) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0x3c) | 0) >>> 0), -1, 8)); // 5d55b3: dec byte ptr [esi + 0x3c]
        pc = 0x5d55b6; continue;
      case 0x5d55b6:
        R.sub(R.m.u8(((R.esi + 0x3d) | 0) >>> 0), 0x14, 8); // 5d55b6: cmp byte ptr [esi + 0x3d], 0x14
        if (!R.zf) { pc = 0x5d5771; continue; } // 5d55ba: jne 0x5d5771
        pc = 0x5d55c0; continue;
      case 0x5d55c0:
        R.push(0x3); // 5d55c0: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d55c2: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d55c7: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d55ca: test eax, eax
        if (R.zf) { pc = 0x5d5771; continue; } // 5d55cc: je 0x5d5771
        pc = 0x5d55d2; continue;
      case 0x5d55d2:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0x3d) | 0) >>> 0), -1, 8)); // 5d55d2: dec byte ptr [esi + 0x3d]
        pc = 0x5d5771; continue; // 5d55d5: jmp 0x5d5771
      case 0x5d55da:
        R.sub(((R.eax >>> 0) & 0xff), 0x1d, 8); // 5d55da: cmp al, 0x1d
        if (R.cLE) { pc = 0x5d5771; continue; } // 5d55dc: jle 0x5d5771
        pc = 0x5d55e2; continue;
      case 0x5d55e2:
        R.sub(R.m.u8(((R.esi + 0x11) | 0) >>> 0), 0x14, 8); // 5d55e2: cmp byte ptr [esi + 0x11], 0x14
        if (R.zf) { pc = 0x5d56a4; continue; } // 5d55e6: je 0x5d56a4
        pc = 0x5d55ec; continue;
      case 0x5d55ec:
        R.sub(R.m.u8(((R.esi + 0x12) | 0) >>> 0), 0x14, 8); // 5d55ec: cmp byte ptr [esi + 0x12], 0x14
        if (R.zf) { pc = 0x5d56a4; continue; } // 5d55f0: je 0x5d56a4
        pc = 0x5d55f6; continue;
      case 0x5d55f6:
        R.sub(R.m.u8(((R.esi + 0xf) | 0) >>> 0), 0x14, 8); // 5d55f6: cmp byte ptr [esi + 0xf], 0x14
        if (R.zf) { pc = 0x5d56a4; continue; } // 5d55fa: je 0x5d56a4
        pc = 0x5d5600; continue;
      case 0x5d5600:
        R.sub(R.m.u8(((R.esi + 0x10) | 0) >>> 0), 0x14, 8); // 5d5600: cmp byte ptr [esi + 0x10], 0x14
        if (R.zf) { pc = 0x5d56a4; continue; } // 5d5604: je 0x5d56a4
        pc = 0x5d560a; continue;
      case 0x5d560a:
        R.sub(R.m.u8(((R.esi + 0x15) | 0) >>> 0), 0x14, 8); // 5d560a: cmp byte ptr [esi + 0x15], 0x14
        if (R.zf) { pc = 0x5d5620; continue; } // 5d560e: je 0x5d5620
        pc = 0x5d5610; continue;
      case 0x5d5610:
        R.sub(R.m.u8(((R.esi + 0x14) | 0) >>> 0), 0x14, 8); // 5d5610: cmp byte ptr [esi + 0x14], 0x14
        if (R.zf) { pc = 0x5d5620; continue; } // 5d5614: je 0x5d5620
        pc = 0x5d5616; continue;
      case 0x5d5616:
        R.sub(R.m.u8(((R.esi + 0x13) | 0) >>> 0), 0x14, 8); // 5d5616: cmp byte ptr [esi + 0x13], 0x14
        if (!R.zf) { pc = 0x5d5743; continue; } // 5d561a: jne 0x5d5743
        pc = 0x5d5620; continue;
      case 0x5d5620:
        R.push(0x6); // 5d5620: push 6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d5622: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.edi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d5627: movsx ecx, byte ptr [edi + 0x5b]
        R.eax = (R.add((R.eax >>> 0), 0xf, 32)) | 0; // 5d562b: add eax, 0xf
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d562e: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5d5631: cmp ecx, eax
        if (R.cLE) { pc = 0x5d5743; continue; } // 5d5633: jle 0x5d5743
        pc = 0x5d5639; continue;
      case 0x5d5639:
        R.push(0xb); // 5d5639: push 0xb
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d563b: call 0x90cfc0
        R.edx = (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d5640: movsx edx, byte ptr [esi + 0x44]
        R.eax = (R.add((R.eax >>> 0), 0xa, 32)) | 0; // 5d5644: add eax, 0xa
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d5647: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5d564a: cmp edx, eax
        if (R.cLE) { pc = 0x5d5743; continue; } // 5d564c: jle 0x5d5743
        pc = 0x5d5652; continue;
      case 0x5d5652:
        R.eax = (((R.m.u8(((R.edi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d5652: movsx eax, byte ptr [edi + 0x5b]
        R.push((R.eax >>> 0)); // 5d5656: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d5657: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d565c: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d565f: test eax, eax
        if (R.zf) { pc = 0x5d5743; continue; } // 5d5661: je 0x5d5743
        pc = 0x5d5667; continue;
      case 0x5d5667:
        R.sub(R.m.u8(((R.esi + 0x1e) | 0) >>> 0), 0xf, 8); // 5d5667: cmp byte ptr [esi + 0x1e], 0xf
        if (!R.cL) { pc = 0x5d5743; continue; } // 5d566b: jge 0x5d5743
        pc = 0x5d5671; continue;
      case 0x5d5671:
        R.push(0x2); // 5d5671: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d5673: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d5678: add esp, 4
        R.m.w8(((R.esp + 0x74) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d567b: mov byte ptr [esp + 0x74], al
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d567f: test al, al
        if (R.zf) { pc = 0x5d5743; continue; } // 5d5681: je 0x5d5743
        pc = 0x5d5687; continue;
      case 0x5d5687:
        R.ecx = (R.m.u32(((R.esp + 0x74) | 0) >>> 0)) | 0; // 5d5687: mov ecx, dword ptr [esp + 0x74]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x1e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d568b: mov dl, byte ptr [esi + 0x1e]
        R.push(0x7d); // 5d568e: push 0x7d
        R.push(0xffffff83); // 5d5690: push -0x7d
        R.push((R.ecx >>> 0)); // 5d5692: push ecx
        R.push((R.edx >>> 0)); // 5d5693: push edx
        R.call(0x5d61d0, { n: 4, thisEcx: false, calleeClean: false }); // 5d5694: call 0x5d61d0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5d5699: add esp, 0x10
        R.m.w8(((R.esi + 0x1e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d569c: mov byte ptr [esi + 0x1e], al
        pc = 0x5d5743; continue; // 5d569f: jmp 0x5d5743
      case 0x5d56a4:
        R.push(0xb); // 5d56a4: push 0xb
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d56a6: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.edi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d56ab: movsx ecx, byte ptr [edi + 0x5b]
        R.eax = (R.add((R.eax >>> 0), 0xa, 32)) | 0; // 5d56af: add eax, 0xa
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d56b2: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5d56b5: cmp ecx, eax
        if (R.cLE) { pc = 0x5d5743; continue; } // 5d56b7: jle 0x5d5743
        pc = 0x5d56bd; continue;
      case 0x5d56bd:
        R.push(0xa); // 5d56bd: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d56bf: call 0x90cfc0
        R.edx = (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d56c4: movsx edx, byte ptr [esi + 0x44]
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 5d56c8: add eax, 6
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d56cb: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5d56ce: cmp edx, eax
        if (R.cLE) { pc = 0x5d5743; continue; } // 5d56d0: jle 0x5d5743
        pc = 0x5d56d2; continue;
      case 0x5d56d2:
        R.eax = (((R.m.u8(((R.edi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d56d2: movsx eax, byte ptr [edi + 0x5b]
        R.push((R.eax >>> 0)); // 5d56d6: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d56d7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d56dc: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d56df: test eax, eax
        if (R.zf) { pc = 0x5d5743; continue; } // 5d56e1: je 0x5d5743
        pc = 0x5d56e3; continue;
      case 0x5d56e3:
        R.sub(R.m.u8(((R.esi + 0x1e) | 0) >>> 0), 0xf, 8); // 5d56e3: cmp byte ptr [esi + 0x1e], 0xf
        if (!R.cL) { pc = 0x5d5713; continue; } // 5d56e7: jge 0x5d5713
        pc = 0x5d56e9; continue;
      case 0x5d56e9:
        R.push(0x2); // 5d56e9: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d56eb: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d56f0: add esp, 4
        R.m.w8(((R.esp + 0x74) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d56f3: mov byte ptr [esp + 0x74], al
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d56f7: test al, al
        if (R.zf) { pc = 0x5d5713; continue; } // 5d56f9: je 0x5d5713
        pc = 0x5d56fb; continue;
      case 0x5d56fb:
        R.ecx = (R.m.u32(((R.esp + 0x74) | 0) >>> 0)) | 0; // 5d56fb: mov ecx, dword ptr [esp + 0x74]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x1e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d56ff: mov dl, byte ptr [esi + 0x1e]
        R.push(0x7d); // 5d5702: push 0x7d
        R.push(0xffffff83); // 5d5704: push -0x7d
        R.push((R.ecx >>> 0)); // 5d5706: push ecx
        R.push((R.edx >>> 0)); // 5d5707: push edx
        R.call(0x5d61d0, { n: 4, thisEcx: false, calleeClean: false }); // 5d5708: call 0x5d61d0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5d570d: add esp, 0x10
        R.m.w8(((R.esi + 0x1e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d5710: mov byte ptr [esi + 0x1e], al
        pc = 0x5d5713; continue;
      case 0x5d5713:
        R.sub(R.m.u8(((R.esi + 0x39) | 0) >>> 0), 0xf, 8); // 5d5713: cmp byte ptr [esi + 0x39], 0xf
        if (!R.cL) { pc = 0x5d5743; continue; } // 5d5717: jge 0x5d5743
        pc = 0x5d5719; continue;
      case 0x5d5719:
        R.push(0x2); // 5d5719: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d571b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d5720: add esp, 4
        R.m.w8(((R.esp + 0x74) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d5723: mov byte ptr [esp + 0x74], al
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d5727: test al, al
        if (R.zf) { pc = 0x5d5743; continue; } // 5d5729: je 0x5d5743
        pc = 0x5d572b; continue;
      case 0x5d572b:
        R.eax = (R.m.u32(((R.esp + 0x74) | 0) >>> 0)) | 0; // 5d572b: mov eax, dword ptr [esp + 0x74]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d572f: mov cl, byte ptr [esi + 0x39]
        R.push(0x7d); // 5d5732: push 0x7d
        R.push(0xffffff83); // 5d5734: push -0x7d
        R.push((R.eax >>> 0)); // 5d5736: push eax
        R.push((R.ecx >>> 0)); // 5d5737: push ecx
        R.call(0x5d61d0, { n: 4, thisEcx: false, calleeClean: false }); // 5d5738: call 0x5d61d0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5d573d: add esp, 0x10
        R.m.w8(((R.esi + 0x39) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5d5740: mov byte ptr [esi + 0x39], al
        pc = 0x5d5743; continue;
      case 0x5d5743:
        R.sub(R.m.u8(((R.esi + 0x1b) | 0) >>> 0), 0x12, 8); // 5d5743: cmp byte ptr [esi + 0x1b], 0x12
        if (R.cLE) { pc = 0x5d575a; continue; } // 5d5747: jle 0x5d575a
        pc = 0x5d5749; continue;
      case 0x5d5749:
        R.push(0x3); // 5d5749: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d574b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d5750: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d5753: test eax, eax
        if (!R.zf) { pc = 0x5d575a; continue; } // 5d5755: jne 0x5d575a
        pc = 0x5d5757; continue;
      case 0x5d5757:
        R.m.w8(((R.esi + 0x1b) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0x1b) | 0) >>> 0), -1, 8)); // 5d5757: dec byte ptr [esi + 0x1b]
        pc = 0x5d575a; continue;
      case 0x5d575a:
        R.sub(R.m.u8(((R.esi + 0x36) | 0) >>> 0), 0x12, 8); // 5d575a: cmp byte ptr [esi + 0x36], 0x12
        if (R.cLE) { pc = 0x5d5771; continue; } // 5d575e: jle 0x5d5771
        pc = 0x5d5760; continue;
      case 0x5d5760:
        R.push(0x3); // 5d5760: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d5762: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d5767: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d576a: test eax, eax
        if (!R.zf) { pc = 0x5d5771; continue; } // 5d576c: jne 0x5d5771
        pc = 0x5d576e; continue;
      case 0x5d576e:
        R.m.w8(((R.esi + 0x36) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0x36) | 0) >>> 0), -1, 8)); // 5d576e: dec byte ptr [esi + 0x36]
        pc = 0x5d5771; continue;
      case 0x5d5771:
        R.push((R.edi >>> 0)); // 5d5771: push edi
        R.call(0x538bc0, { n: 0, thisEcx: false, calleeClean: false }); // 5d5772: call 0x538bc0
        R.push((R.edi >>> 0)); // 5d5777: push edi
        R.call(0x547f90, { n: 2, thisEcx: false, calleeClean: false }); // 5d5778: call 0x547f90
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d577d: add esp, 8
        R.sub(R.m.u16(((R.esp + 0x28) | 0) >>> 0), 0x0, 16); // 5d5780: cmp word ptr [esp + 0x28], 0
        if (R.zf) { pc = 0x5d578d; continue; } // 5d5786: je 0x5d578d
        pc = 0x5d5788; continue;
      case 0x5d5788:
        R.m.w8(((R.esp + 0x67) | 0) >>> 0, 0x1); // 5d5788: mov byte ptr [esp + 0x67], 1
        pc = 0x5d578d; continue;
      case 0x5d578d:
        R.push(0xbb8); // 5d578d: push 0xbb8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d5792: call 0x90cfc0
        R.esi = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 5d5797: mov esi, dword ptr [esp + 0x44]
        R.eax = (R.add((R.eax >>> 0), 0x1388, 32)) | 0; // 5d579b: add eax, 0x1388
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d57a0: add esp, 4
        R.edx = (((R.m.u16(((R.esi + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d57a3: movsx edx, word ptr [esi + 0xb]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5d57a7: cmp edx, eax
        if (!R.cLE) { pc = 0x5d57cc; continue; } // 5d57a9: jg 0x5d57cc
        pc = 0x5d57ab; continue;
      case 0x5d57ab:
        R.push(0xa); // 5d57ab: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d57ad: call 0x90cfc0
        R.ebp = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 5d57b2: mov ebp, dword ptr [esp + 0x70]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5d57b6: xor ecx, ecx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d57b8: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d57bb: mov cl, byte ptr [ebp + 0x22]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5d57be: cmp ecx, eax
        if (R.cLE) { pc = 0x5d5815; continue; } // 5d57c0: jle 0x5d5815
        pc = 0x5d57c2; continue;
      case 0x5d57c2:
        R.sub(R.m.u16(((R.esi + 0xd) | 0) >>> 0), 0xbb8, 16); // 5d57c2: cmp word ptr [esi + 0xd], 0xbb8
        if (R.cLE) { pc = 0x5d5815; continue; } // 5d57c8: jle 0x5d5815
        pc = 0x5d57ca; continue;
      case 0x5d57ca:
        pc = 0x5d57d0; continue; // 5d57ca: jmp 0x5d57d0
      case 0x5d57cc:
        R.ebp = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 5d57cc: mov ebp, dword ptr [esp + 0x6c]
        pc = 0x5d57d0; continue;
      case 0x5d57d0:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5d57d0: mov eax, dword ptr [ebp]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 5d57d3: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 5d57d6: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d57d9: sub edx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5d57db: mov eax, dword ptr [0xae2d0c]
        R.logic(R.m.u8(((R.edx + R.eax + 0xb) | 0) >>> 0) & 0xf, 8); // 5d57e0: test byte ptr [edx + eax + 0xb], 0xf
        if (!R.zf) { pc = 0x5d5815; continue; } // 5d57e5: jne 0x5d5815
        pc = 0x5d57e7; continue;
      case 0x5d57e7:
        R.ecx = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 5d57e7: mov ecx, dword ptr [esp + 0x68]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5d57eb: test ecx, ecx
        if (R.zf) { pc = 0x5d57f8; continue; } // 5d57ed: je 0x5d57f8
        pc = 0x5d57ef; continue;
      case 0x5d57ef:
        R.call(0x5d5a50, { n: 0, thisEcx: true, calleeClean: false }); // 5d57ef: call 0x5d5a50
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d57f4: test eax, eax
        if (!R.zf) { pc = 0x5d5807; continue; } // 5d57f6: jne 0x5d5807
        pc = 0x5d57f8; continue;
      case 0x5d57f8:
        R.push(0x0); // 5d57f8: push 0
        R.push((R.ebp >>> 0)); // 5d57fa: push ebp
        R.call(0x544520, { n: 2, thisEcx: false, calleeClean: false }); // 5d57fb: call 0x544520
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d5800: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d5803: test eax, eax
        if (R.zf) { pc = 0x5d5815; continue; } // 5d5805: je 0x5d5815
        pc = 0x5d5807; continue;
      case 0x5d5807:
        R.push(0x11); // 5d5807: push 0x11
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d5809: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d580e: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d5811: test eax, eax
        if (R.zf) { pc = 0x5d584f; continue; } // 5d5813: je 0x5d584f
        pc = 0x5d5815; continue;
      case 0x5d5815:
        R.ecx = (((R.m.u16(((R.esi + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d5815: movsx ecx, word ptr [esi + 0xb]
        R.push((R.ecx >>> 0)); // 5d5819: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d581a: call 0x90cfc0
        R.push(0x1e8480); // 5d581f: push 0x1e8480
        R.esi = ((R.eax >>> 0)) | 0; // 5d5824: mov esi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d5826: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d582b: add esp, 8
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 5d582e: cmp esi, eax
        if (!R.cLE) { pc = 0x5d584f; continue; } // 5d5830: jg 0x5d584f
        pc = 0x5d5832; continue;
      case 0x5d5832:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5d5832: mov eax, dword ptr [esp + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d5836: test eax, eax
        if (R.zf) { pc = 0x5d5864; continue; } // 5d5838: je 0x5d5864
        pc = 0x5d583a; continue;
      case 0x5d583a:
        R.ecx = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 5d583a: mov ecx, dword ptr [eax + 0x57]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5d583d: test ecx, ecx
        if (!R.zf) { pc = 0x5d5864; continue; } // 5d583f: jne 0x5d5864
        pc = 0x5d5841; continue;
      case 0x5d5841:
        R.push(0x14); // 5d5841: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d5843: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d5848: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d584b: test eax, eax
        if (!R.zf) { pc = 0x5d5864; continue; } // 5d584d: jne 0x5d5864
        pc = 0x5d584f; continue;
      case 0x5d584f:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 5d584f: mov ecx, dword ptr [0xde1f54]
        R.push(0x1); // 5d5855: push 1
        R.push((R.ebp >>> 0)); // 5d5857: push ebp
        R.call(0x5d5ab0, { n: 0, thisEcx: true, calleeClean: false }); // 5d5858: call 0x5d5ab0
        R.ecx = ((R.eax >>> 0)) | 0; // 5d585d: mov ecx, eax
        R.call(0x842c00, { n: 2, thisEcx: true, calleeClean: true }); // 5d585f: call 0x842c00
        pc = 0x5d5864; continue;
      case 0x5d5864:
        R.eax = (R.m.u32(((R.esp + 0x8c) | 0) >>> 0)) | 0; // 5d5864: mov eax, dword ptr [esp + 0x8c]
        R.ebp = (R.add((R.ebp >>> 0), 0x6e, 32)) | 0; // 5d586b: add ebp, 0x6e
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 5d586e: cmp ebp, eax
        R.m.w32(((R.esp + 0x6c) | 0) >>> 0, (R.ebp >>> 0)); // 5d5870: mov dword ptr [esp + 0x6c], ebp
        if (R.cf) { pc = 0x5ce33c; continue; } // 5d5874: jb 0x5ce33c
        pc = 0x5d587a; continue;
      case 0x5d587a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x67) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d587a: mov al, byte ptr [esp + 0x67]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d587e: test al, al
        if (R.zf) { pc = 0x5d58e0; continue; } // 5d5880: je 0x5d58e0
        pc = 0x5d5882; continue;
      case 0x5d5882:
        R.ecx = (R.m.u32(((0xae236c) | 0) >>> 0)) | 0; // 5d5882: mov ecx, dword ptr [0xae236c]
        R.edx = (R.m.u32(((0xae2d24) | 0) >>> 0)) | 0; // 5d5888: mov edx, dword ptr [0xae2d24]
        R.push(0x5d6220); // 5d588e: push 0x5d6220
        R.push(0x4); // 5d5893: push 4
        R.push((R.ecx >>> 0)); // 5d5895: push ecx
        R.push((R.edx >>> 0)); // 5d5896: push edx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 5d5897: call 0x945333
        R.eax = (R.m.u32(((0xae236c) | 0) >>> 0)) | 0; // 5d589c: mov eax, dword ptr [0xae236c]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5d58a1: add esp, 0x10
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5d58a4: xor ecx, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d58a6: test eax, eax
        if (R.cLE) { pc = 0x5d58e0; continue; } // 5d58a8: jle 0x5d58e0
        pc = 0x5d58aa; continue;
      case 0x5d58aa:
        R.eax = (R.m.u32(((0xae2d24) | 0) >>> 0)) | 0; // 5d58aa: mov eax, dword ptr [0xae2d24]
        R.edx = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 5d58af: mov edx, dword ptr [eax + ecx*4]
        R.eax = (R.m.u32(((0xae2d20) | 0) >>> 0)) | 0; // 5d58b2: mov eax, dword ptr [0xae2d20]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.ecx * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d58b7: mov ax, word ptr [eax + ecx*2]
        R.m.w16(((R.edx + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5d58bb: mov word ptr [edx + 5], ax
        R.edx = (R.m.u32(((0xae2d24) | 0) >>> 0)) | 0; // 5d58bf: mov edx, dword ptr [0xae2d24]
        R.eax = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 5d58c5: mov eax, dword ptr [edx + ecx*4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0x7) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d58c8: mov dx, word ptr [eax + 7]
        R.sub(R.m.u16(((R.eax + 0x5) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16); // 5d58cc: cmp word ptr [eax + 5], dx
        if (R.cLE) { pc = 0x5d58d6; continue; } // 5d58d0: jle 0x5d58d6
        pc = 0x5d58d2; continue;
      case 0x5d58d2:
        R.m.w16(((R.eax + 0x5) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5d58d2: mov word ptr [eax + 5], dx
        pc = 0x5d58d6; continue;
      case 0x5d58d6:
        R.eax = (R.m.u32(((0xae236c) | 0) >>> 0)) | 0; // 5d58d6: mov eax, dword ptr [0xae236c]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5d58db: inc ecx
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5d58dc: cmp ecx, eax
        if (R.cL) { pc = 0x5d58aa; continue; } // 5d58de: jl 0x5d58aa
        pc = 0x5d58e0; continue;
      case 0x5d58e0:
        R.ecx = (((R.esp + 0xc0) | 0)) | 0; // 5d58e0: lea ecx, [esp + 0xc0]
        R.m.w32(((R.esp + 0x8a0) | 0) >>> 0, 0xffffffff); // 5d58e7: mov dword ptr [esp + 0x8a0], 0xffffffff
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5d58f2: call 0x68d040
        R.ecx = (R.m.u32(((R.esp + 0x898) | 0) >>> 0)) | 0; // 5d58f7: mov ecx, dword ptr [esp + 0x898]
        R.edi = (R.pop()) | 0; // 5d58fe: pop edi
        /* fs */ // 5d58ff: mov dword ptr fs:[0], ecx
        R.esi = (R.pop()) | 0; // 5d5906: pop esi
        R.ebp = (R.pop()) | 0; // 5d5907: pop ebp
        R.ebx = (R.pop()) | 0; // 5d5908: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 5d5909: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 5d590b: pop ebp
        return R.ret(0); // 5d590c: ret 
      case 0x5d590d:
        R.edx = (((R.esp + 0x298) | 0)) | 0; // 5d590d: lea edx, [esp + 0x298]
        R.eax = (((R.esp + 0x398) | 0)) | 0; // 5d5914: lea eax, [esp + 0x398]
        R.push((R.edx >>> 0)); // 5d591b: push edx
        R.push((R.eax >>> 0)); // 5d591c: push eax
        R.push(0x0); // 5d591d: push 0
        R.push(0x0); // 5d591f: push 0
        R.push(0x9cd2a4); // 5d5921: push 0x9cd2a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5d5926: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5d592b: add esp, 0x14
        R.ecx = (((R.esp + 0x298) | 0)) | 0; // 5d592e: lea ecx, [esp + 0x298]
        R.edx = (((R.esp + 0x398) | 0)) | 0; // 5d5935: lea edx, [esp + 0x398]
        R.push(0x18d7); // 5d593c: push 0x18d7
        R.push((R.ecx >>> 0)); // 5d5941: push ecx
        R.push((R.edx >>> 0)); // 5d5942: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5d5943: call 0x90d130
        R.push((R.eax >>> 0)); // 5d5948: push eax
        R.push(0x9870e8); // 5d5949: push 0x9870e8
        R.push(0xae24d0); // 5d594e: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5d5953: call 0x944c9f
        R.push(0x0); // 5d5958: push 0
        R.push(0xae24d0); // 5d595a: push 0xae24d0
        R.push(0x9870e0); // 5d595f: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5d5964: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5d5969: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5d596c: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 5d5976: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 5d597b: call 0x5a8f60
        R.push(0xffffffff); // 5d5980: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 5d5982: call 0x945934
        pc = 0x5d5987; continue;
      case 0x5d5987:
        R.eax = (((R.esp + 0x598) | 0)) | 0; // 5d5987: lea eax, [esp + 0x598]
        R.ecx = (((R.esp + 0x798) | 0)) | 0; // 5d598e: lea ecx, [esp + 0x798]
        R.push((R.eax >>> 0)); // 5d5995: push eax
        R.push((R.ecx >>> 0)); // 5d5996: push ecx
        R.push(0x0); // 5d5997: push 0
        R.push(0x0); // 5d5999: push 0
        R.push(0x9cd2a4); // 5d599b: push 0x9cd2a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5d59a0: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5d59a5: add esp, 0x14
        R.edx = (((R.esp + 0x598) | 0)) | 0; // 5d59a8: lea edx, [esp + 0x598]
        R.eax = (((R.esp + 0x798) | 0)) | 0; // 5d59af: lea eax, [esp + 0x798]
        R.push(0x18e6); // 5d59b6: push 0x18e6
        R.push((R.edx >>> 0)); // 5d59bb: push edx
        R.push((R.eax >>> 0)); // 5d59bc: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5d59bd: call 0x90d130
        R.push((R.eax >>> 0)); // 5d59c2: push eax
        R.push(0x9870e8); // 5d59c3: push 0x9870e8
        R.push(0xae24d0); // 5d59c8: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5d59cd: call 0x944c9f
        R.push(0x0); // 5d59d2: push 0
        R.push(0xae24d0); // 5d59d4: push 0xae24d0
        R.push(0x9870e0); // 5d59d9: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5d59de: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5d59e3: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5d59e6: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 5d59f0: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 5d59f5: call 0x5a8f60
        R.push(0xffffffff); // 5d59fa: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 5d59fc: call 0x945934
      default: throw new Error(`f_5ce2d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
