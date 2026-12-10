// 0x8c44e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cca70=2tc, 4ccb30=2tc, 4cf5a0=1tc, 68d1b0=0t, 843e10=4tc, 849ce0=4tc, 84aeb0=2tc, 8c6220=3tc, 8c6db0=1c, 8cbf70=1tc, 8de790=3tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8c44e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8c44e0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8c44e0:
        R.push((R.esi >>> 0)); // 8c44e0: push esi
        R.esi = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 8c44e1: mov esi, dword ptr [esp + 8]
        R.push((R.edi >>> 0)); // 8c44e5: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 8c44e6: mov edi, ecx
        R.sub(R.m.u8(((R.esi + 0x2c) | 0) >>> 0), 0x13, 8); // 8c44e8: cmp byte ptr [esi + 0x2c], 0x13
        if (!R.zf) { pc = 0x8c454a; continue; } // 8c44ec: jne 0x8c454a
        pc = 0x8c44ee; continue;
      case 0x8c44ee:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c44ee: mov eax, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.edi + 0x86e) | 0) >>> 0)) | 0; // 8c44f1: mov ecx, dword ptr [edi + 0x86e]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax * 8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c44f7: mov dl, byte ptr [ecx + eax*8]
        R.eax = (((R.ecx + R.eax * 8) | 0)) | 0; // 8c44fa: lea eax, [ecx + eax*8]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xef, 8)) & 0xff) << 0)) | 0; // 8c44fd: and dl, 0xef
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8c4500: mov byte ptr [eax], dl
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c4502: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c4505: test eax, eax
        if (R.zf) { pc = 0x8c453a; continue; } // 8c4507: je 0x8c453a
        pc = 0x8c4509; continue;
      case 0x8c4509:
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8c4509: mov edx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 8c450c: mov dword ptr [eax + 0xa], edx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c450f: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c4512: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c4517: test eax, eax
        if (R.zf) { pc = 0x8c453a; continue; } // 8c4519: je 0x8c453a
        pc = 0x8c451b; continue;
      case 0x8c451b:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c451b: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.edi + 0x86e) | 0) >>> 0)) | 0; // 8c451d: mov ecx, dword ptr [edi + 0x86e]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax * 8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c4523: mov dl, byte ptr [ecx + eax*8]
        R.eax = (((R.ecx + R.eax * 8) | 0)) | 0; // 8c4526: lea eax, [ecx + eax*8]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xef, 8)) & 0xff) << 0)) | 0; // 8c4529: and dl, 0xef
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8c452c: mov byte ptr [eax], dl
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c452e: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c4531: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c4536: test eax, eax
        if (!R.zf) { pc = 0x8c451b; continue; } // 8c4538: jne 0x8c451b
        pc = 0x8c453a; continue;
      case 0x8c453a:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8c453a: mov eax, dword ptr [esp + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c453e: test eax, eax
        if (R.zf) { pc = 0x8c454a; continue; } // 8c4540: je 0x8c454a
        pc = 0x8c4542; continue;
      case 0x8c4542:
        R.push((R.esi >>> 0)); // 8c4542: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8c4543: mov ecx, edi
        R.call(0x8cbf70, { n: 1, thisEcx: true, calleeClean: true }); // 8c4545: call 0x8cbf70
        pc = 0x8c454a; continue;
      case 0x8c454a:
        R.push((R.ebx >>> 0)); // 8c454a: push ebx
        R.push((R.ebp >>> 0)); // 8c454b: push ebp
        R.push((R.esi >>> 0)); // 8c454c: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8c454d: mov ecx, edi
        R.m.w8(((R.esi + 0x2c) | 0) >>> 0, 0x10); // 8c454f: mov byte ptr [esi + 0x2c], 0x10
        R.call(0x8c6db0, { n: 1, thisEcx: false, calleeClean: true }); // 8c4553: call 0x8c6db0
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c4558: mov eax, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c455b: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c4561: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8c4564: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c4567: lea eax, [eax + eax*4]
        R.ebp = (((R.ecx + R.eax * 2) | 0)) | 0; // 8c456a: lea ebp, [ecx + eax*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c456d: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 8c4573: push ebp
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c4574: call 0x4cf5a0
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c4579: mov ecx, dword ptr [0xae23b4]
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c457f: mov dword ptr [0xae1080], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c4584: test eax, eax
        if (R.zf) { pc = 0x8c459a; continue; } // 8c4586: je 0x8c459a
        pc = 0x8c4588; continue;
      case 0x8c4588:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c4588: mov eax, dword ptr [eax + 4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c458b: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c458e: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c4591: add edx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8c4593: add eax, ecx
        R.ebx = (((R.eax + R.edx * 4) | 0)) | 0; // 8c4595: lea ebx, [eax + edx*4]
        pc = 0x8c459c; continue; // 8c4598: jmp 0x8c459c
      case 0x8c459a:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 8c459a: xor ebx, ebx
        pc = 0x8c459c; continue;
      case 0x8c459c:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8c459c: mov eax, dword ptr [esi + 8]
        R.push((R.ebp >>> 0)); // 8c459f: push ebp
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c45a0: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c45a2: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c45a5: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c45a8: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8c45aa: lea eax, [ecx + edx*4]
        R.ecx = (R.m.u32(((R.edi + 0x856) | 0) >>> 0)) | 0; // 8c45ad: mov ecx, dword ptr [edi + 0x856]
        R.push((R.eax >>> 0)); // 8c45b3: push eax
        R.call(0x84aeb0, { n: 2, thisEcx: true, calleeClean: true }); // 8c45b4: call 0x84aeb0
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c45b9: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c45bc: test eax, eax
        if (R.zf) { pc = 0x8c45ff; continue; } // 8c45be: je 0x8c45ff
        pc = 0x8c45c0; continue;
      case 0x8c45c0:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8c45c0: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8c45c3: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c45c6: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c45c9: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c45ce: test eax, eax
        if (R.zf) { pc = 0x8c45ff; continue; } // 8c45d0: je 0x8c45ff
        pc = 0x8c45d2; continue;
      case 0x8c45d2:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c45d2: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c45d4: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c45da: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8c45dd: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c45e0: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8c45e3: lea edx, [ecx + eax*2]
        R.ecx = (R.m.u32(((R.edi + 0x856) | 0) >>> 0)) | 0; // 8c45e6: mov ecx, dword ptr [edi + 0x856]
        R.push((R.edx >>> 0)); // 8c45ec: push edx
        R.push((R.ebx >>> 0)); // 8c45ed: push ebx
        R.call(0x84aeb0, { n: 2, thisEcx: true, calleeClean: true }); // 8c45ee: call 0x84aeb0
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c45f3: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c45f6: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c45fb: test eax, eax
        if (!R.zf) { pc = 0x8c45d2; continue; } // 8c45fd: jne 0x8c45d2
        pc = 0x8c45ff; continue;
      case 0x8c45ff:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8c45ff: mov eax, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8c4603: mov ecx, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 8c4607: push eax
        R.push((R.ecx >>> 0)); // 8c4608: push ecx
        R.push((R.esi >>> 0)); // 8c4609: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8c460a: mov ecx, edi
        R.call(0x8de790, { n: 3, thisEcx: true, calleeClean: true }); // 8c460c: call 0x8de790
        R.push(0x0); // 8c4611: push 0
        R.push(0x14); // 8c4613: push 0x14
        R.push((R.esi >>> 0)); // 8c4615: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8c4616: mov ecx, edi
        R.call(0x8c6220, { n: 3, thisEcx: true, calleeClean: true }); // 8c4618: call 0x8c6220
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c461d: mov al, byte ptr [esi + 0x2c]
        R.ebx = ((R.ebx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 8c4620: mov bl, 3
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 8c4622: cmp al, 2
        if (R.zf) { pc = 0x8c463a; continue; } // 8c4624: je 0x8c463a
        pc = 0x8c4626; continue;
      case 0x8c4626:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 8c4626: cmp al, bl
        if (R.zf) { pc = 0x8c463a; continue; } // 8c4628: je 0x8c463a
        pc = 0x8c462a; continue;
      case 0x8c462a:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 8c462a: cmp al, 0x14
        if (R.zf) { pc = 0x8c463a; continue; } // 8c462c: je 0x8c463a
        pc = 0x8c462e; continue;
      case 0x8c462e:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8c462e: cmp al, 0xf
        if (R.zf) { pc = 0x8c463e; continue; } // 8c4630: je 0x8c463e
        pc = 0x8c4632; continue;
      case 0x8c4632:
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 8c4632: cmp al, 0x10
        if (R.zf) { pc = 0x8c463a; continue; } // 8c4634: je 0x8c463a
        pc = 0x8c4636; continue;
      case 0x8c4636:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 8c4636: cmp al, 4
        if (!R.zf) { pc = 0x8c46a7; continue; } // 8c4638: jne 0x8c46a7
        pc = 0x8c463a; continue;
      case 0x8c463a:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8c463a: cmp al, 0xf
        if (!R.zf) { pc = 0x8c4643; continue; } // 8c463c: jne 0x8c4643
        pc = 0x8c463e; continue;
      case 0x8c463e:
        R.sub(R.m.u8(((R.esi + 0x2e) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 8c463e: cmp byte ptr [esi + 0x2e], bl
        if (R.cf) { pc = 0x8c46a7; continue; } // 8c4641: jb 0x8c46a7
        pc = 0x8c4643; continue;
      case 0x8c4643:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c4643: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c4645: test eax, eax
        if (R.zf) { pc = 0x8c4690; continue; } // 8c4647: je 0x8c4690
        pc = 0x8c4649; continue;
      case 0x8c4649:
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8c4649: mov edx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 8c464c: mov dword ptr [eax + 0xa], edx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c464f: mov ecx, dword ptr [esi]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c4651: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c4656: test eax, eax
        if (R.zf) { pc = 0x8c4690; continue; } // 8c4658: je 0x8c4690
        pc = 0x8c465a; continue;
      case 0x8c465a:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c465a: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8c465c: mov ecx, dword ptr [edi]
        R.ecx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 8c465e: mov ecx, dword ptr [ecx + eax*4]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c4661: mov al, byte ptr [ecx + 0x2c]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 8c4664: cmp al, 2
        if (R.zf) { pc = 0x8c467c; continue; } // 8c4666: je 0x8c467c
        pc = 0x8c4668; continue;
      case 0x8c4668:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 8c4668: cmp al, bl
        if (R.zf) { pc = 0x8c467c; continue; } // 8c466a: je 0x8c467c
        pc = 0x8c466c; continue;
      case 0x8c466c:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 8c466c: cmp al, 0x14
        if (R.zf) { pc = 0x8c467c; continue; } // 8c466e: je 0x8c467c
        pc = 0x8c4670; continue;
      case 0x8c4670:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8c4670: cmp al, 0xf
        if (R.zf) { pc = 0x8c4680; continue; } // 8c4672: je 0x8c4680
        pc = 0x8c4674; continue;
      case 0x8c4674:
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 8c4674: cmp al, 0x10
        if (R.zf) { pc = 0x8c467c; continue; } // 8c4676: je 0x8c467c
        pc = 0x8c4678; continue;
      case 0x8c4678:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 8c4678: cmp al, 4
        if (!R.zf) { pc = 0x8c46a7; continue; } // 8c467a: jne 0x8c46a7
        pc = 0x8c467c; continue;
      case 0x8c467c:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8c467c: cmp al, 0xf
        if (!R.zf) { pc = 0x8c4685; continue; } // 8c467e: jne 0x8c4685
        pc = 0x8c4680; continue;
      case 0x8c4680:
        R.sub(R.m.u8(((R.ecx + 0x2e) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 8c4680: cmp byte ptr [ecx + 0x2e], bl
        if (R.cf) { pc = 0x8c46a7; continue; } // 8c4683: jb 0x8c46a7
        pc = 0x8c4685; continue;
      case 0x8c4685:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c4685: mov ecx, dword ptr [esi]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c4687: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c468c: test eax, eax
        if (!R.zf) { pc = 0x8c465a; continue; } // 8c468e: jne 0x8c465a
        pc = 0x8c4690; continue;
      case 0x8c4690:
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c4690: mov edx, dword ptr [esi + 0xc]
        R.eax = (R.m.u32(((R.edi + 0x86e) | 0) >>> 0)) | 0; // 8c4693: mov eax, dword ptr [edi + 0x86e]
        R.ecx = (((R.eax + R.edx * 8) | 0)) | 0; // 8c4699: lea ecx, [eax + edx*8]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c469c: mov al, byte ptr [eax + edx*8]
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 8c469f: test al, 1
        if (R.zf) { pc = 0x8c46a7; continue; } // 8c46a1: je 0x8c46a7
        pc = 0x8c46a3; continue;
      case 0x8c46a3:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 8c46a3: and al, 0xfe
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8c46a5: mov byte ptr [ecx], al
        pc = 0x8c46a7; continue;
      case 0x8c46a7:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c46a7: mov eax, dword ptr [esi + 0xc]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c46aa: mov bl, byte ptr [esi + 0x11]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 8c46ad: xor ecx, ecx
        R.sub(((R.ebx >>> 0) & 0xff), 0xb, 8); // 8c46af: cmp bl, 0xb
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c46b2: lea edx, [eax + eax*4]
        R.push(0x0); // 8c46b5: push 0
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 8c46b7: setne cl
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8c46ba: lea eax, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8c46bd: push ecx
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c46be: mov ecx, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c46c4: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8c46c7: lea edx, [ecx + eax*2]
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8c46ca: mov eax, dword ptr [esi + 8]
        R.push((R.edx >>> 0)); // 8c46cd: push edx
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c46ce: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c46d4: lea ecx, [eax + eax*8]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c46d7: add edx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8c46d9: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c46dc: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8c46de: lea eax, [edx + ecx*4]
        R.ecx = (R.m.u32(((R.edi + 0x856) | 0) >>> 0)) | 0; // 8c46e1: mov ecx, dword ptr [edi + 0x856]
        R.push((R.eax >>> 0)); // 8c46e7: push eax
        R.call(0x849ce0, { n: 4, thisEcx: true, calleeClean: true }); // 8c46e8: call 0x849ce0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c46ed: test eax, eax
        if (R.zf) { pc = 0x8c4733; continue; } // 8c46ef: je 0x8c4733
        pc = 0x8c46f1; continue;
      case 0x8c46f1:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c46f1: mov bl, byte ptr [eax]
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8c46f3: mov eax, dword ptr [esi + 8]
        R.sub(((R.ebx >>> 0) & 0xff), 0xb, 8); // 8c46f6: cmp bl, 0xb
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 8c46f9: setne cl
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c46fc: lea edx, [eax + eax*8]
        R.push((R.ecx >>> 0)); // 8c46ff: push ecx
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c4700: mov ecx, dword ptr [0xae23b4]
        R.push(0x1); // 8c4706: push 1
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c4708: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c470b: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c470d: add ecx, eax
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c470f: mov eax, dword ptr [esi + 0xc]
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 8c4712: lea edx, [ecx + edx*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c4715: lea ecx, [eax + eax*4]
        R.push((R.edx >>> 0)); // 8c4718: push edx
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c4719: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c471c: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c471f: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8c4724: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8c4727: push ecx
        R.ecx = (R.m.u32(((R.edi + 0x856) | 0) >>> 0)) | 0; // 8c4728: mov ecx, dword ptr [edi + 0x856]
        R.call(0x843e10, { n: 4, thisEcx: true, calleeClean: true }); // 8c472e: call 0x843e10
        pc = 0x8c4733; continue;
      case 0x8c4733:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8c4733: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c4736: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c473c: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c473e: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c4741: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c4744: add edx, eax
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c4746: mov eax, dword ptr [esi + 0xc]
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 8c4749: lea edx, [ecx + edx*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c474c: lea ecx, [eax + eax*4]
        R.push((R.edx >>> 0)); // 8c474f: push edx
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c4750: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c4753: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c4756: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8c475b: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8c475e: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c475f: mov ecx, dword ptr [0xae1050]
        R.call(0x4cca70, { n: 2, thisEcx: true, calleeClean: true }); // 8c4765: call 0x4cca70
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c476a: mov eax, dword ptr [esi + 4]
        R.ebp = (R.pop()) | 0; // 8c476d: pop ebp
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c476e: test eax, eax
        R.m.w8(((R.esi + 0x10) | 0) >>> 0, 0x0); // 8c4770: mov byte ptr [esi + 0x10], 0
        R.ebx = (R.pop()) | 0; // 8c4774: pop ebx
        if (R.zf) { pc = 0x8c47c0; continue; } // 8c4775: je 0x8c47c0
        pc = 0x8c4777; continue;
      case 0x8c4777:
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8c4777: mov edx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 8c477a: mov dword ptr [eax + 0xa], edx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c477d: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c4780: call 0x68d1b0
        R.edi = ((R.eax >>> 0)) | 0; // 8c4785: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8c4787: test edi, edi
        if (R.zf) { pc = 0x8c47c0; continue; } // 8c4789: je 0x8c47c0
        pc = 0x8c478b; continue;
      case 0x8c478b:
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 8c478b: mov eax, dword ptr [esi + 0x20]
        R.push((R.eax >>> 0)); // 8c478e: push eax
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8c478f: mov eax, dword ptr [edi]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c4791: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c4794: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c4797: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c479a: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8c479f: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8c47a2: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c47a3: mov ecx, dword ptr [0xae1050]
        R.call(0x4ccb30, { n: 2, thisEcx: true, calleeClean: true }); // 8c47a9: call 0x4ccb30
        R.m.w8(((R.edi + 0x4) | 0) >>> 0, 0x0); // 8c47ae: mov byte ptr [edi + 4], 0
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c47b2: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c47b5: call 0x68d1b0
        R.edi = ((R.eax >>> 0)) | 0; // 8c47ba: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8c47bc: test edi, edi
        if (!R.zf) { pc = 0x8c478b; continue; } // 8c47be: jne 0x8c478b
        pc = 0x8c47c0; continue;
      case 0x8c47c0:
        R.edi = (R.pop()) | 0; // 8c47c0: pop edi
        R.esi = (R.pop()) | 0; // 8c47c1: pop esi
        return R.ret(4); // 8c47c2: ret 0x10
      default: throw new Error(`f_8c44e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
