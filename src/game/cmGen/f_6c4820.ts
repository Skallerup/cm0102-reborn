// 0x6c4820 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5a8f60=0, 5cc7d0=0, 5e8290=9, 6c3aa0=0t, 6ceb90=3tc, 6f0630=0t, 6f0970=0t, 6f46b0=2tc, 6f4920=4tc, 6f5b80=1tc, 714d30=0t, 7160e0=1tc, 716270=0t, 716310=0t, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6c4820(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6c4820;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6c4820:
        R.esp = (R.sub((R.esp >>> 0), 0x21c, 32)) | 0; // 6c4820: sub esp, 0x21c
        R.push((R.ebx >>> 0)); // 6c4826: push ebx
        R.push((R.ebp >>> 0)); // 6c4827: push ebp
        R.push((R.esi >>> 0)); // 6c4828: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6c4829: mov esi, ecx
        R.push((R.edi >>> 0)); // 6c482b: push edi
        R.eax = (((R.m.u8(((R.esi + 0x8eae) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c482c: movsx eax, byte ptr [esi + 0x8eae]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6c4833: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6c4836: lea eax, [eax + eax*8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.eax * 2 + 0xf5c6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4839: mov cl, byte ptr [esi + eax*2 + 0xf5c6]
        R.eax = (((R.esi + R.eax * 2 + 0xf5c6) | 0)) | 0; // 6c4840: lea eax, [esi + eax*2 + 0xf5c6]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6c4847: inc cl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6c4849: mov byte ptr [eax], cl
        R.ecx = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c484b: mov ecx, dword ptr [esi + 0xf582]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4851: mov bl, byte ptr [esi + 0x8eae]
        R.m.w8(((R.esi + 0x8eae) | 0) >>> 0, 0xff); // 6c4857: mov byte ptr [esi + 0x8eae], 0xff
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6c485e: test ecx, ecx
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6c4860: mov byte ptr [esp + 0x1c], bl
        if (R.zf) { pc = 0x6c486b; continue; } // 6c4864: je 0x6c486b
        pc = 0x6c4866; continue;
      case 0x6c4866:
        R.call(0x6f0970, { n: 0, thisEcx: true, calleeClean: false }); // 6c4866: call 0x6f0970
        pc = 0x6c486b; continue;
      case 0x6c486b:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6c486b: test bl, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((0x8) & 0xff) << 0)) | 0; // 6c486d: mov cl, 8
        if (!R.zf) { pc = 0x6c4894; continue; } // 6c486f: jne 0x6c4894
        pc = 0x6c4871; continue;
      case 0x6c4871:
        R.sub(R.m.u8(((R.esi + 0x8ea8) | 0) >>> 0), 0x3, 8); // 6c4871: cmp byte ptr [esi + 0x8ea8], 3
        if (R.cL) { pc = 0x6c48a1; continue; } // 6c4878: jl 0x6c48a1
        pc = 0x6c487a; continue;
      case 0x6c487a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c487a: mov al, byte ptr [esi + 0x8ea8]
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 6c4880: cmp al, 0xc
        if (R.cL) { pc = 0x6c4a3f; continue; } // 6c4882: jl 0x6c4a3f
        pc = 0x6c4888; continue;
      case 0x6c4888:
        R.m.w8(((R.esi + 0x8ea8) | 0) >>> 0, 0xb); // 6c4888: mov byte ptr [esi + 0x8ea8], 0xb
        pc = 0x6c4a4a; continue; // 6c488f: jmp 0x6c4a4a
      case 0x6c4894:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 6c4894: cmp bl, 1
        if (!R.zf) { pc = 0x6c487a; continue; } // 6c4897: jne 0x6c487a
        pc = 0x6c4899; continue;
      case 0x6c4899:
        R.sub(R.m.u8(((R.esi + 0x8ea8) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 6c4899: cmp byte ptr [esi + 0x8ea8], cl
        if (R.cLE) { pc = 0x6c487a; continue; } // 6c489f: jle 0x6c487a
        pc = 0x6c48a1; continue;
      case 0x6c48a1:
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c48a1: movsx ecx, bl
        R.edx = (((R.esi + 0x4796) | 0)) | 0; // 6c48a4: lea edx, [esi + 0x4796]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6c48aa: xor ebp, ebp
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 6c48ac: mov dword ptr [esp + 0x28], ecx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 6c48b0: mov dword ptr [esp + 0x24], edx
        pc = 0x6c48b4; continue;
      case 0x6c48b4:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6c48b4: mov eax, dword ptr [esp + 0x28]
        R.edi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6c48b8: mov edi, dword ptr [esp + 0x24]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 6c48bc: cmp eax, ebp
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x14); // 6c48be: mov dword ptr [esp + 0x20], 0x14
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, R.zf ? 1 : 0); // 6c48c6: sete byte ptr [esp + 0x13]
        pc = 0x6c48cb; continue;
      case 0x6c48cb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c48cb: mov al, byte ptr [edi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c48ce: test al, al
        if (R.cL) { pc = 0x6c49a2; continue; } // 6c48d0: jl 0x6c49a2
        pc = 0x6c48d6; continue;
      case 0x6c48d6:
        R.sub(R.m.u8(((R.edi + 0x27) | 0) >>> 0), 0x1, 8); // 6c48d6: cmp byte ptr [edi + 0x27], 1
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c48da: movsx eax, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6c48dd: sete cl
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c48e0: movsx edx, cl
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6c48e3: lea eax, [eax + eax*2]
        R.ecx = (R.m.u32(((R.esi + R.edx * 4 + 0xf56e) | 0) >>> 0)) | 0; // 6c48e6: mov ecx, dword ptr [esi + edx*4 + 0xf56e]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c48ed: mov dl, byte ptr [esi + 0x8ea7]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6c48f3: lea eax, [eax + eax*8]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax * 8 + 0xa2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c48f6: mov al, byte ptr [ecx + eax*8 + 0xa2]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c48fd: mov cl, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 6c48ff: and cl, 0xf
        R.eax = ((R.eax & 0xffffff00) | (((R.shr(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 6c4902: shr al, 4
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6c4905: cmp cl, dl
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6c4907: mov byte ptr [esp + 0x18], cl
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c490b: mov byte ptr [esp + 0x14], al
        if (!R.zf) { pc = 0x6c493b; continue; } // 6c490f: jne 0x6c493b
        pc = 0x6c4911; continue;
      case 0x6c4911:
        R.sub(((R.eax >>> 0) & 0xff), R.m.u8(((R.esi + 0x8ea8) | 0) >>> 0), 8); // 6c4911: cmp al, byte ptr [esi + 0x8ea8]
        if (!R.zf) { pc = 0x6c493b; continue; } // 6c4917: jne 0x6c493b
        pc = 0x6c4919; continue;
      case 0x6c4919:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4919: mov cl, byte ptr [esp + 0x13]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6c491d: test cl, cl
        if (!R.zf) { pc = 0x6c493b; continue; } // 6c491f: jne 0x6c493b
        pc = 0x6c4921; continue;
      case 0x6c4921:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6c4921: test bl, bl
        if (!R.zf) { pc = 0x6c492d; continue; } // 6c4923: jne 0x6c492d
        pc = 0x6c4925; continue;
      case 0x6c4925:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6c4925: cmp al, 0xb
        if (R.cL) { pc = 0x6c4935; continue; } // 6c4927: jl 0x6c4935
        pc = 0x6c4929; continue;
      case 0x6c4929:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6c4929: dec al
        pc = 0x6c4937; continue; // 6c492b: jmp 0x6c4937
      case 0x6c492d:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c492d: test al, al
        if (R.cLE) { pc = 0x6c4935; continue; } // 6c492f: jle 0x6c4935
        pc = 0x6c4931; continue;
      case 0x6c4931:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6c4931: dec al
        pc = 0x6c4937; continue; // 6c4933: jmp 0x6c4937
      case 0x6c4935:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6c4935: inc al
        pc = 0x6c4937; continue;
      case 0x6c4937:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c4937: mov byte ptr [esp + 0x14], al
        pc = 0x6c493b; continue;
      case 0x6c493b:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6c493b: mov edx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6c493f: mov eax, dword ptr [esp + 0x18]
        R.push((R.edx >>> 0)); // 6c4943: push edx
        R.push((R.eax >>> 0)); // 6c4944: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 6c4945: mov ecx, edi
        R.call(0x6f46b0, { n: 2, thisEcx: true, calleeClean: true }); // 6c4947: call 0x6f46b0
        R.ecx = ((R.esi >>> 0)) | 0; // 6c494c: mov ecx, esi
        R.call(0x6c3aa0, { n: 0, thisEcx: true, calleeClean: false }); // 6c494e: call 0x6c3aa0
        R.eax = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c4953: mov eax, dword ptr [esi + 0xf582]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4959: mov bl, byte ptr [edi + 0x103]
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 6c495f: cmp edi, eax
        if (R.zf) { pc = 0x6c4984; continue; } // 6c4961: je 0x6c4984
        pc = 0x6c4963; continue;
      case 0x6c4963:
        R.ecx = ((R.edi >>> 0)) | 0; // 6c4963: mov ecx, edi
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6c4965: call 0x714d30
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6c496a: cmp al, 1
        if (!R.zf) { pc = 0x6c4978; continue; } // 6c496c: jne 0x6c4978
        pc = 0x6c496e; continue;
      case 0x6c496e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eb0) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c496e: mov al, byte ptr [esi + 0x8eb0]
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c4974: sub al, bl
        pc = 0x6c4980; continue; // 6c4976: jmp 0x6c4980
      case 0x6c4978:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esi + 0x8eaf) | 0) >>> 0), 8)) & 0xff) << 0)) | 0; // 6c4978: sub bl, byte ptr [esi + 0x8eaf]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c497e: mov al, bl
        pc = 0x6c4980; continue;
      case 0x6c4980:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c4980: test al, al
        if (R.cL) { pc = 0x6c4995; continue; } // 6c4982: jl 0x6c4995
        pc = 0x6c4984; continue;
      case 0x6c4984:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4984: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c4988: test al, al
        if (R.zf) { pc = 0x6c4995; continue; } // 6c498a: je 0x6c4995
        pc = 0x6c498c; continue;
      case 0x6c498c:
        R.push(0x1); // 6c498c: push 1
        R.ecx = ((R.edi >>> 0)) | 0; // 6c498e: mov ecx, edi
        R.call(0x6f5b80, { n: 1, thisEcx: true, calleeClean: true }); // 6c4990: call 0x6f5b80
        pc = 0x6c4995; continue;
      case 0x6c4995:
        R.push(0x0); // 6c4995: push 0
        R.ecx = ((R.edi >>> 0)) | 0; // 6c4997: mov ecx, edi
        R.call(0x7160e0, { n: 1, thisEcx: true, calleeClean: true }); // 6c4999: call 0x7160e0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c499e: mov bl, byte ptr [esp + 0x1c]
        pc = 0x6c49a2; continue;
      case 0x6c49a2:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6c49a2: mov eax, dword ptr [esp + 0x20]
        R.edi = (R.add((R.edi >>> 0), 0x1be, 32)) | 0; // 6c49a6: add edi, 0x1be
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6c49ac: dec eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 6c49ad: mov dword ptr [esp + 0x20], eax
        if (!R.zf) { pc = 0x6c48cb; continue; } // 6c49b1: jne 0x6c48cb
        pc = 0x6c49b7; continue;
      case 0x6c49b7:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6c49b7: mov ecx, dword ptr [esp + 0x24]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 6c49bb: inc ebp
        R.ecx = (R.add((R.ecx >>> 0), 0x22d8, 32)) | 0; // 6c49bc: add ecx, 0x22d8
        R.sub((R.ebp >>> 0), 0x2, 32); // 6c49c2: cmp ebp, 2
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 6c49c5: mov dword ptr [esp + 0x24], ecx
        if (R.cL) { pc = 0x6c48b4; continue; } // 6c49c9: jl 0x6c48b4
        pc = 0x6c49cf; continue;
      case 0x6c49cf:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eb2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c49cf: mov al, byte ptr [esi + 0x8eb2]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6c49d5: mov ecx, dword ptr [esp + 0x1c]
        R.push(0x0); // 6c49d9: push 0
        R.push((R.eax >>> 0)); // 6c49db: push eax
        R.push((R.ecx >>> 0)); // 6c49dc: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 6c49dd: mov ecx, esi
        R.call(0x6ceb90, { n: 3, thisEcx: true, calleeClean: true }); // 6c49df: call 0x6ceb90
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c49e4: mov dl, byte ptr [esi + 0x8ea8]
        R.edi = ((R.eax >>> 0)) | 0; // 6c49ea: mov edi, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c49ec: mov al, byte ptr [esi + 0x8ea7]
        R.push((R.edx >>> 0)); // 6c49f2: push edx
        R.push((R.eax >>> 0)); // 6c49f3: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 6c49f4: mov ecx, edi
        R.m.w8(((R.esi + 0x8ea9) | 0) >>> 0, 0x0); // 6c49f6: mov byte ptr [esi + 0x8ea9], 0
        R.call(0x6f46b0, { n: 2, thisEcx: true, calleeClean: true }); // 6c49fd: call 0x6f46b0
        R.ecx = ((R.edi >>> 0)) | 0; // 6c4a02: mov ecx, edi
        R.call(0x6f0630, { n: 0, thisEcx: true, calleeClean: false }); // 6c4a04: call 0x6f0630
        R.ebx = ((R.ebx & 0xffffff00) | (((R.neg(((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c4a09: neg bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4a0b: mov cl, byte ptr [esi + 0x8ea8]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4a11: mov dl, byte ptr [esi + 0x8ea7]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 6c4a17: sbb bl, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) & 0xf7, 8)) & 0xff) << 0)) | 0; // 6c4a19: and bl, 0xf7
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0xa, 8)) & 0xff) << 0)) | 0; // 6c4a1c: add bl, 0xa
        R.push((R.ebx >>> 0)); // 6c4a1f: push ebx
        R.push(0x4); // 6c4a20: push 4
        R.push((R.ecx >>> 0)); // 6c4a22: push ecx
        R.push((R.edx >>> 0)); // 6c4a23: push edx
        R.ecx = ((R.edi >>> 0)) | 0; // 6c4a24: mov ecx, edi
        R.call(0x6f4920, { n: 4, thisEcx: true, calleeClean: true }); // 6c4a26: call 0x6f4920
        R.m.w16(((R.edi + 0x19c) | 0) >>> 0, 0xc8); // 6c4a2b: mov word ptr [edi + 0x19c], 0xc8
        R.edi = (R.pop()) | 0; // 6c4a34: pop edi
        R.esi = (R.pop()) | 0; // 6c4a35: pop esi
        R.ebp = (R.pop()) | 0; // 6c4a36: pop ebp
        R.ebx = (R.pop()) | 0; // 6c4a37: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x21c, 32)) | 0; // 6c4a38: add esp, 0x21c
        return R.ret(0); // 6c4a3e: ret 
      case 0x6c4a3f:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c4a3f: test al, al
        if (!R.cL) { pc = 0x6c4a4a; continue; } // 6c4a41: jge 0x6c4a4a
        pc = 0x6c4a43; continue;
      case 0x6c4a43:
        R.m.w8(((R.esi + 0x8ea8) | 0) >>> 0, 0x0); // 6c4a43: mov byte ptr [esi + 0x8ea8], 0
        pc = 0x6c4a4a; continue;
      case 0x6c4a4a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4a4a: mov al, byte ptr [esi + 0x8ea7]
        R.sub(((R.eax >>> 0) & 0xff), 0x9, 8); // 6c4a50: cmp al, 9
        if (R.cL) { pc = 0x6c4a5c; continue; } // 6c4a52: jl 0x6c4a5c
        pc = 0x6c4a54; continue;
      case 0x6c4a54:
        R.m.w8(((R.esi + 0x8ea7) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6c4a54: mov byte ptr [esi + 0x8ea7], cl
        pc = 0x6c4a67; continue; // 6c4a5a: jmp 0x6c4a67
      case 0x6c4a5c:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c4a5c: test al, al
        if (!R.cL) { pc = 0x6c4a67; continue; } // 6c4a5e: jge 0x6c4a67
        pc = 0x6c4a60; continue;
      case 0x6c4a60:
        R.m.w8(((R.esi + 0x8ea7) | 0) >>> 0, 0x0); // 6c4a60: mov byte ptr [esi + 0x8ea7], 0
        pc = 0x6c4a67; continue;
      case 0x6c4a67:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4a67: mov al, byte ptr [esi + 0x8ea8]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6c4a6d: test bl, bl
        if (!R.zf) { pc = 0x6c4ad0; continue; } // 6c4a6f: jne 0x6c4ad0
        pc = 0x6c4a71; continue;
      case 0x6c4a71:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6c4a71: cmp al, 6
        if (R.cLE) { pc = 0x6c4aa4; continue; } // 6c4a73: jle 0x6c4aa4
        pc = 0x6c4a75; continue;
      case 0x6c4a75:
        R.push(0x2); // 6c4a75: push 2
        R.m.w8(((R.esi + 0x8eb1) | 0) >>> 0, 0x7); // 6c4a77: mov byte ptr [esi + 0x8eb1], 7
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c4a7e: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 6c4a83: mov bl, 4
        R.push(0x2); // 6c4a85: push 2
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c4a87: sub bl, al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c4a89: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c4a8e: add bl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4a90: mov al, byte ptr [esi + 0x8ea8]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6c4a96: add esp, 8
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6c4a99: mov byte ptr [esp + 0x11], bl
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 6c4a9d: add al, 4
        pc = 0x6c4b2a; continue; // 6c4a9f: jmp 0x6c4b2a
      case 0x6c4aa4:
        R.push(0x2); // 6c4aa4: push 2
        R.m.w8(((R.esi + 0x8eb1) | 0) >>> 0, 0xff); // 6c4aa6: mov byte ptr [esi + 0x8eb1], 0xff
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c4aad: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 6c4ab2: mov bl, 4
        R.push(0x2); // 6c4ab4: push 2
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c4ab6: sub bl, al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c4ab8: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c4abd: add bl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4abf: mov al, byte ptr [esi + 0x8ea8]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6c4ac5: add esp, 8
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6c4ac8: mov byte ptr [esp + 0x11], bl
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 6c4acc: add al, 3
        pc = 0x6c4b2a; continue; // 6c4ace: jmp 0x6c4b2a
      case 0x6c4ad0:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6c4ad0: cmp al, 5
        if (!R.cL) { pc = 0x6c4b00; continue; } // 6c4ad2: jge 0x6c4b00
        pc = 0x6c4ad4; continue;
      case 0x6c4ad4:
        R.push(0x2); // 6c4ad4: push 2
        R.m.w8(((R.esi + 0x8eb1) | 0) >>> 0, 0x7); // 6c4ad6: mov byte ptr [esi + 0x8eb1], 7
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c4add: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 6c4ae2: mov bl, 4
        R.push(0x2); // 6c4ae4: push 2
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c4ae6: sub bl, al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c4ae8: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c4aed: add bl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4aef: mov al, byte ptr [esi + 0x8ea8]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6c4af5: add esp, 8
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6c4af8: mov byte ptr [esp + 0x11], bl
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 6c4afc: sub al, 4
        pc = 0x6c4b2a; continue; // 6c4afe: jmp 0x6c4b2a
      case 0x6c4b00:
        R.push(0x2); // 6c4b00: push 2
        R.m.w8(((R.esi + 0x8eb1) | 0) >>> 0, 0xff); // 6c4b02: mov byte ptr [esi + 0x8eb1], 0xff
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c4b09: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 6c4b0e: mov bl, 4
        R.push(0x2); // 6c4b10: push 2
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c4b12: sub bl, al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c4b14: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c4b19: add bl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4b1b: mov al, byte ptr [esi + 0x8ea8]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6c4b21: add esp, 8
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6c4b24: mov byte ptr [esp + 0x11], bl
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 6c4b28: sub al, 3
        pc = 0x6c4b2a; continue;
      case 0x6c4b2a:
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 6c4b2a: cmp al, 0xc
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c4b2c: mov byte ptr [esp + 0x12], al
        if (R.cL) { pc = 0x6c4b39; continue; } // 6c4b30: jl 0x6c4b39
        pc = 0x6c4b32; continue;
      case 0x6c4b32:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0xb); // 6c4b32: mov byte ptr [esp + 0x12], 0xb
        pc = 0x6c4b42; continue; // 6c4b37: jmp 0x6c4b42
      case 0x6c4b39:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c4b39: test al, al
        if (!R.cL) { pc = 0x6c4b42; continue; } // 6c4b3b: jge 0x6c4b42
        pc = 0x6c4b3d; continue;
      case 0x6c4b3d:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x0); // 6c4b3d: mov byte ptr [esp + 0x12], 0
        pc = 0x6c4b42; continue;
      case 0x6c4b42:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6c4b42: xor ebp, ebp
        pc = 0x6c4b44; continue;
      case 0x6c4b44:
        R.eax = (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c4b44: movsx eax, byte ptr [esp + 0x1c]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 6c4b49: cmp eax, ebp
        R.eax = (((R.ebp * 8) | 0)) | 0; // 6c4b4b: lea eax, [ebp*8]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, R.zf ? 1 : 0); // 6c4b52: sete byte ptr [esp + 0x13]
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 6c4b57: sub eax, ebp
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 6c4b59: mov dword ptr [esp + 0x20], 0
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6c4b61: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 6c4b64: sub eax, ebp
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6c4b66: lea ecx, [eax + eax*4]
        R.edi = (((R.esi + R.ecx * 8 + 0x4796) | 0)) | 0; // 6c4b69: lea edi, [esi + ecx*8 + 0x4796]
        pc = 0x6c4b70; continue;
      case 0x6c4b70:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4b70: mov bl, byte ptr [edi + 0x19]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6c4b73: test bl, bl
        if (R.cL) { pc = 0x6c4e21; continue; } // 6c4b75: jl 0x6c4e21
        pc = 0x6c4b7b; continue;
      case 0x6c4b7b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eb1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4b7b: mov al, byte ptr [esi + 0x8eb1]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c4b81: test al, al
        if (!R.cLE) { pc = 0x6c4bc0; continue; } // 6c4b83: jg 0x6c4bc0
        pc = 0x6c4b85; continue;
      case 0x6c4b85:
        R.eax = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c4b85: movsx eax, byte ptr [esp + 0x13]
        R.ecx = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c4b8a: movsx ecx, byte ptr [esp + 0x11]
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c4b8f: movsx edx, bl
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 6c4b92: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6c4b95: lea eax, [eax + eax*8]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c4b98: add eax, ecx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 6c4b9a: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((R.esi + R.ebp * 4 + 0xf56e) | 0) >>> 0)) | 0; // 6c4b9d: mov eax, dword ptr [esi + ebp*4 + 0xf56e]
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 6c4ba4: lea ecx, [eax + edx*4]
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c4ba7: movsx edx, byte ptr [esp + 0x12]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4bac: mov cl, byte ptr [ecx + edx]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c4baf: mov bl, cl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 6c4bb1: and bl, 0xf
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6c4bb4: mov byte ptr [esp + 0x18], bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shr(((R.ecx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 6c4bb8: shr cl, 4
        pc = 0x6c4da0; continue; // 6c4bbb: jmp 0x6c4da0
      case 0x6c4bc0:
        R.eax = (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c4bc0: movsx eax, byte ptr [esp + 0x1c]
        R.sub((R.ebp >>> 0), 0x1, 32); // 6c4bc5: cmp ebp, 1
        if (!R.zf) { pc = 0x6c4c95; continue; } // 6c4bc8: jne 0x6c4c95
        pc = 0x6c4bce; continue;
      case 0x6c4bce:
        R.sub((R.eax >>> 0), 0x1, 32); // 6c4bce: cmp eax, 1
        R.ecx = ((R.edi >>> 0)) | 0; // 6c4bd1: mov ecx, edi
        if (!R.zf) { pc = 0x6c4c25; continue; } // 6c4bd3: jne 0x6c4c25
        pc = 0x6c4bd5; continue;
      case 0x6c4bd5:
        R.call(0x716270, { n: 0, thisEcx: true, calleeClean: false }); // 6c4bd5: call 0x716270
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c4bda: movsx eax, al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6c4bdd: dec eax
        if (R.zf) { pc = 0x6c4d5b; continue; } // 6c4bde: je 0x6c4d5b
        pc = 0x6c4be4; continue;
      case 0x6c4be4:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6c4be4: dec eax
        if (R.zf) { pc = 0x6c4c73; continue; } // 6c4be5: je 0x6c4c73
        pc = 0x6c4beb; continue;
      case 0x6c4beb:
        R.ecx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c4beb: movsx ecx, byte ptr [esp + 0x13]
        R.edx = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c4bf0: movsx edx, byte ptr [esp + 0x11]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c4bf5: movsx eax, bl
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 6c4bf8: lea eax, [ecx + eax*2]
        R.ecx = (R.m.u32(((R.esi + 0xf572) | 0) >>> 0)) | 0; // 6c4bfb: mov ecx, dword ptr [esi + 0xf572]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6c4c01: lea eax, [eax + eax*8]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c4c04: add eax, edx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6c4c06: lea eax, [eax + eax*2]
        R.edx = (((R.ecx + R.eax * 4) | 0)) | 0; // 6c4c09: lea edx, [ecx + eax*4]
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c4c0c: movsx eax, byte ptr [esp + 0x12]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4c11: mov cl, byte ptr [edx + eax]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c4c14: mov bl, cl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 6c4c16: and bl, 0xf
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6c4c19: mov byte ptr [esp + 0x18], bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shr(((R.ecx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 6c4c1d: shr cl, 4
        pc = 0x6c4da0; continue; // 6c4c20: jmp 0x6c4da0
      case 0x6c4c25:
        R.call(0x716310, { n: 0, thisEcx: true, calleeClean: false }); // 6c4c25: call 0x716310
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c4c2a: movsx eax, al
        R.eax = (R.sub((R.eax >>> 0), 0x3, 32)) | 0; // 6c4c2d: sub eax, 3
        if (R.zf) { pc = 0x6c4c73; continue; } // 6c4c30: je 0x6c4c73
        pc = 0x6c4c32; continue;
      case 0x6c4c32:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6c4c32: dec eax
        if (R.zf) { pc = 0x6c4ce7; continue; } // 6c4c33: je 0x6c4ce7
        pc = 0x6c4c39; continue;
      case 0x6c4c39:
        R.edx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c4c39: movsx edx, byte ptr [esp + 0x13]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c4c3e: movsx ecx, bl
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 6c4c41: lea eax, [edx + ecx*2]
        R.ecx = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c4c44: movsx ecx, byte ptr [esp + 0x11]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6c4c49: lea eax, [eax + eax*8]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c4c4c: add eax, ecx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 6c4c4e: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((R.esi + 0xf572) | 0) >>> 0)) | 0; // 6c4c51: mov eax, dword ptr [esi + 0xf572]
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 6c4c57: lea ecx, [eax + edx*4]
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c4c5a: movsx edx, byte ptr [esp + 0x12]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4c5f: mov cl, byte ptr [ecx + edx]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c4c62: mov bl, cl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 6c4c64: and bl, 0xf
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6c4c67: mov byte ptr [esp + 0x18], bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shr(((R.ecx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 6c4c6b: shr cl, 4
        pc = 0x6c4da0; continue; // 6c4c6e: jmp 0x6c4da0
      case 0x6c4c73:
        R.push(0x2); // 6c4c73: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c4c75: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 6c4c7a: mov bl, 4
        R.push(0x2); // 6c4c7c: push 2
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c4c7e: sub bl, al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c4c80: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6c4c85: add esp, 8
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c4c88: add bl, al
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6c4c8a: mov byte ptr [esp + 0x18], bl
        R.ecx = ((R.ecx & 0xffffff00) | (((0x6) & 0xff) << 0)) | 0; // 6c4c8e: mov cl, 6
        pc = 0x6c4da0; continue; // 6c4c90: jmp 0x6c4da0
      case 0x6c4c95:
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 6c4c95: cmp ebp, eax
        R.ecx = ((R.edi >>> 0)) | 0; // 6c4c97: mov ecx, edi
        if (!R.zf) { pc = 0x6c4d14; continue; } // 6c4c99: jne 0x6c4d14
        pc = 0x6c4c9b; continue;
      case 0x6c4c9b:
        R.call(0x716270, { n: 0, thisEcx: true, calleeClean: false }); // 6c4c9b: call 0x716270
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c4ca0: movsx eax, al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6c4ca3: dec eax
        if (R.zf) { pc = 0x6c4ce7; continue; } // 6c4ca4: je 0x6c4ce7
        pc = 0x6c4ca6; continue;
      case 0x6c4ca6:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6c4ca6: dec eax
        if (R.zf) { pc = 0x6c4d83; continue; } // 6c4ca7: je 0x6c4d83
        pc = 0x6c4cad; continue;
      case 0x6c4cad:
        R.ecx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c4cad: movsx ecx, byte ptr [esp + 0x13]
        R.edx = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c4cb2: movsx edx, byte ptr [esp + 0x11]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c4cb7: movsx eax, bl
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 6c4cba: lea eax, [ecx + eax*2]
        R.ecx = (R.m.u32(((R.esi + 0xf56e) | 0) >>> 0)) | 0; // 6c4cbd: mov ecx, dword ptr [esi + 0xf56e]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6c4cc3: lea eax, [eax + eax*8]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c4cc6: add eax, edx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6c4cc8: lea eax, [eax + eax*2]
        R.edx = (((R.ecx + R.eax * 4) | 0)) | 0; // 6c4ccb: lea edx, [ecx + eax*4]
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c4cce: movsx eax, byte ptr [esp + 0x12]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4cd3: mov cl, byte ptr [edx + eax]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c4cd6: mov bl, cl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 6c4cd8: and bl, 0xf
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6c4cdb: mov byte ptr [esp + 0x18], bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shr(((R.ecx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 6c4cdf: shr cl, 4
        pc = 0x6c4da0; continue; // 6c4ce2: jmp 0x6c4da0
      case 0x6c4ce7:
        R.push(0x2); // 6c4ce7: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c4ce9: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4cee: mov bl, byte ptr [esp + 0x15]
        R.push(0x2); // 6c4cf2: push 2
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c4cf4: sub bl, al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c4cf6: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c4cfb: add bl, al
        R.push(0x2); // 6c4cfd: push 2
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6c4cff: mov byte ptr [esp + 0x24], bl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c4d03: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((0xb) & 0xff) << 0)) | 0; // 6c4d08: mov cl, 0xb
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6c4d0a: add esp, 0xc
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c4d0d: sub cl, al
        pc = 0x6c4da0; continue; // 6c4d0f: jmp 0x6c4da0
      case 0x6c4d14:
        R.call(0x716310, { n: 0, thisEcx: true, calleeClean: false }); // 6c4d14: call 0x716310
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c4d19: movsx eax, al
        R.eax = (R.sub((R.eax >>> 0), 0x3, 32)) | 0; // 6c4d1c: sub eax, 3
        if (R.zf) { pc = 0x6c4d83; continue; } // 6c4d1f: je 0x6c4d83
        pc = 0x6c4d21; continue;
      case 0x6c4d21:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6c4d21: dec eax
        if (R.zf) { pc = 0x6c4d5b; continue; } // 6c4d22: je 0x6c4d5b
        pc = 0x6c4d24; continue;
      case 0x6c4d24:
        R.edx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c4d24: movsx edx, byte ptr [esp + 0x13]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c4d29: movsx ecx, bl
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 6c4d2c: lea eax, [edx + ecx*2]
        R.ecx = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c4d2f: movsx ecx, byte ptr [esp + 0x11]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6c4d34: lea eax, [eax + eax*8]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c4d37: add eax, ecx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 6c4d39: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((R.esi + 0xf56e) | 0) >>> 0)) | 0; // 6c4d3c: mov eax, dword ptr [esi + 0xf56e]
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 6c4d42: lea ecx, [eax + edx*4]
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c4d45: movsx edx, byte ptr [esp + 0x12]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4d4a: mov cl, byte ptr [ecx + edx]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c4d4d: mov bl, cl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 6c4d4f: and bl, 0xf
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6c4d52: mov byte ptr [esp + 0x18], bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shr(((R.ecx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 6c4d56: shr cl, 4
        pc = 0x6c4da0; continue; // 6c4d59: jmp 0x6c4da0
      case 0x6c4d5b:
        R.push(0x2); // 6c4d5b: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c4d5d: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4d62: mov bl, byte ptr [esp + 0x15]
        R.push(0x2); // 6c4d66: push 2
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c4d68: sub bl, al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c4d6a: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c4d6f: add bl, al
        R.push(0x2); // 6c4d71: push 2
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6c4d73: mov byte ptr [esp + 0x24], bl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c4d77: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6c4d7c: add esp, 0xc
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c4d7f: mov cl, al
        pc = 0x6c4da0; continue; // 6c4d81: jmp 0x6c4da0
      case 0x6c4d83:
        R.push(0x2); // 6c4d83: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c4d85: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 6c4d8a: mov bl, 4
        R.push(0x2); // 6c4d8c: push 2
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c4d8e: sub bl, al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c4d90: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6c4d95: add esp, 8
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c4d98: add bl, al
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6c4d9a: mov byte ptr [esp + 0x18], bl
        R.ecx = ((R.ecx & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 6c4d9e: mov cl, 5
        pc = 0x6c4da0; continue;
      case 0x6c4da0:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6c4da0: test bl, bl
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6c4da2: mov byte ptr [esp + 0x14], cl
        if (R.cL) { pc = 0x6c4e4c; continue; } // 6c4da6: jl 0x6c4e4c
        pc = 0x6c4dac; continue;
      case 0x6c4dac:
        R.sub(((R.ebx >>> 0) & 0xff), 0x9, 8); // 6c4dac: cmp bl, 9
        if (!R.cL) { pc = 0x6c4e4c; continue; } // 6c4daf: jge 0x6c4e4c
        pc = 0x6c4db5; continue;
      case 0x6c4db5:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6c4db5: test cl, cl
        if (R.cL) { pc = 0x6c4e4c; continue; } // 6c4db7: jl 0x6c4e4c
        pc = 0x6c4dbd; continue;
      case 0x6c4dbd:
        R.sub(((R.ecx >>> 0) & 0xff), 0xc, 8); // 6c4dbd: cmp cl, 0xc
        if (!R.cL) { pc = 0x6c4e4c; continue; } // 6c4dc0: jge 0x6c4e4c
        pc = 0x6c4dc6; continue;
      case 0x6c4dc6:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6c4dc6: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6c4dca: mov ecx, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 6c4dce: push eax
        R.push((R.ecx >>> 0)); // 6c4dcf: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 6c4dd0: mov ecx, edi
        R.call(0x6f46b0, { n: 2, thisEcx: true, calleeClean: true }); // 6c4dd2: call 0x6f46b0
        R.ecx = ((R.esi >>> 0)) | 0; // 6c4dd7: mov ecx, esi
        R.call(0x6c3aa0, { n: 0, thisEcx: true, calleeClean: false }); // 6c4dd9: call 0x6c3aa0
        R.eax = (R.m.u32(((R.esi + 0xf582) | 0) >>> 0)) | 0; // 6c4dde: mov eax, dword ptr [esi + 0xf582]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4de4: mov bl, byte ptr [edi + 0x103]
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 6c4dea: cmp edi, eax
        if (R.zf) { pc = 0x6c4e0f; continue; } // 6c4dec: je 0x6c4e0f
        pc = 0x6c4dee; continue;
      case 0x6c4dee:
        R.ecx = ((R.edi >>> 0)) | 0; // 6c4dee: mov ecx, edi
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6c4df0: call 0x714d30
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6c4df5: cmp al, 1
        if (!R.zf) { pc = 0x6c4e03; continue; } // 6c4df7: jne 0x6c4e03
        pc = 0x6c4df9; continue;
      case 0x6c4df9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8eb0) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4df9: mov al, byte ptr [esi + 0x8eb0]
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c4dff: sub al, bl
        pc = 0x6c4e0b; continue; // 6c4e01: jmp 0x6c4e0b
      case 0x6c4e03:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esi + 0x8eaf) | 0) >>> 0), 8)) & 0xff) << 0)) | 0; // 6c4e03: sub bl, byte ptr [esi + 0x8eaf]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c4e09: mov al, bl
        pc = 0x6c4e0b; continue;
      case 0x6c4e0b:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c4e0b: test al, al
        if (R.cL) { pc = 0x6c4e18; continue; } // 6c4e0d: jl 0x6c4e18
        pc = 0x6c4e0f; continue;
      case 0x6c4e0f:
        R.push(0x1); // 6c4e0f: push 1
        R.ecx = ((R.edi >>> 0)) | 0; // 6c4e11: mov ecx, edi
        R.call(0x6f5b80, { n: 1, thisEcx: true, calleeClean: true }); // 6c4e13: call 0x6f5b80
        pc = 0x6c4e18; continue;
      case 0x6c4e18:
        R.push(0x0); // 6c4e18: push 0
        R.ecx = ((R.edi >>> 0)) | 0; // 6c4e1a: mov ecx, edi
        R.call(0x7160e0, { n: 1, thisEcx: true, calleeClean: true }); // 6c4e1c: call 0x7160e0
        pc = 0x6c4e21; continue;
      case 0x6c4e21:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6c4e21: mov eax, dword ptr [esp + 0x20]
        R.edi = (R.add((R.edi >>> 0), 0x1be, 32)) | 0; // 6c4e25: add edi, 0x1be
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6c4e2b: inc eax
        R.sub((R.eax >>> 0), 0x14, 32); // 6c4e2c: cmp eax, 0x14
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 6c4e2f: mov dword ptr [esp + 0x20], eax
        if (R.cL) { pc = 0x6c4b70; continue; } // 6c4e33: jl 0x6c4b70
        pc = 0x6c4e39; continue;
      case 0x6c4e39:
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 6c4e39: inc ebp
        R.sub((R.ebp >>> 0), 0x2, 32); // 6c4e3a: cmp ebp, 2
        if (R.cL) { pc = 0x6c4b44; continue; } // 6c4e3d: jl 0x6c4b44
        pc = 0x6c4e43; continue;
      case 0x6c4e43:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4e43: mov bl, byte ptr [esp + 0x1c]
        pc = 0x6c49cf; continue; // 6c4e47: jmp 0x6c49cf
      case 0x6c4e4c:
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 6c4e4c: lea edx, [esp + 0x2c]
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 6c4e50: lea eax, [esp + 0x12c]
        R.push((R.edx >>> 0)); // 6c4e57: push edx
        R.push((R.eax >>> 0)); // 6c4e58: push eax
        R.push(0x0); // 6c4e59: push 0
        R.push(0x0); // 6c4e5b: push 0
        R.push(0xa15884); // 6c4e5d: push 0xa15884
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6c4e62: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6c4e67: add esp, 0x14
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 6c4e6a: lea ecx, [esp + 0x2c]
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 6c4e6e: lea edx, [esp + 0x12c]
        R.push(0x258f); // 6c4e75: push 0x258f
        R.push((R.ecx >>> 0)); // 6c4e7a: push ecx
        R.push((R.edx >>> 0)); // 6c4e7b: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6c4e7c: call 0x90d130
        R.push((R.eax >>> 0)); // 6c4e81: push eax
        R.push(0x9870e8); // 6c4e82: push 0x9870e8
        R.push(0xae24d0); // 6c4e87: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6c4e8c: call 0x944c9f
        R.push(0x0); // 6c4e91: push 0
        R.push(0xae24d0); // 6c4e93: push 0xae24d0
        R.push(0x9870e0); // 6c4e98: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6c4e9d: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6c4ea2: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 6c4ea5: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 6c4eaf: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 6c4eb4: call 0x5a8f60
        R.push(0xffffffff); // 6c4eb9: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 6c4ebb: call 0x945934
      default: throw new Error(`f_6c4820: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
