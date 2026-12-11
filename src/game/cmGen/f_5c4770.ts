// 0x5c4770 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54cab0=2tc, 5c4380=3tc, 5c4cb0=5tc, 5e8290=9, 600a50=5, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 9452ca=1t, 945333=4, 946464=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5c4770(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5c4770;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5c4770:
        R.esp = (R.sub((R.esp >>> 0), 0x250, 32)) | 0; // 5c4770: sub esp, 0x250
        R.push((R.esi >>> 0)); // 5c4776: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 5c4777: mov esi, ecx
        R.push((R.edi >>> 0)); // 5c4779: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5c477a: xor edi, edi
        R.eax = (R.m.u32(((R.esi + 0x34d8) | 0) >>> 0)) | 0; // 5c477c: mov eax, dword ptr [esi + 0x34d8]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 5c4782: mov dword ptr [esp + 0x18], esi
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5c4786: cmp eax, edi
        if (R.zf) { pc = 0x5c4793; continue; } // 5c4788: je 0x5c4793
        pc = 0x5c478a; continue;
      case 0x5c478a:
        R.push((R.eax >>> 0)); // 5c478a: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5c478b: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c4790: add esp, 4
        pc = 0x5c4793; continue;
      case 0x5c4793:
        R.push(0x7d0); // 5c4793: push 0x7d0
        R.m.w32(((R.esi + 0x34e4) | 0) >>> 0, 0x64); // 5c4798: mov dword ptr [esi + 0x34e4], 0x64
        R.m.w32(((R.esi + 0x34e0) | 0) >>> 0, (R.edi >>> 0)); // 5c47a2: mov dword ptr [esi + 0x34e0], edi
        R.m.w32(((R.esi + 0x34dc) | 0) >>> 0, (R.edi >>> 0)); // 5c47a8: mov dword ptr [esi + 0x34dc], edi
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 5c47ae: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c47b3: add esp, 4
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5c47b6: cmp eax, edi
        R.m.w32(((R.esi + 0x34d8) | 0) >>> 0, (R.eax >>> 0)); // 5c47b8: mov dword ptr [esi + 0x34d8], eax
        if (!R.zf) { pc = 0x5c4827; continue; } // 5c47be: jne 0x5c4827
        pc = 0x5c47c0; continue;
      case 0x5c47c0:
        R.eax = (((R.esp + 0x58) | 0)) | 0; // 5c47c0: lea eax, [esp + 0x58]
        R.ecx = (((R.esp + 0x158) | 0)) | 0; // 5c47c4: lea ecx, [esp + 0x158]
        R.push((R.eax >>> 0)); // 5c47cb: push eax
        R.push((R.ecx >>> 0)); // 5c47cc: push ecx
        R.push((R.edi >>> 0)); // 5c47cd: push edi
        R.push((R.edi >>> 0)); // 5c47ce: push edi
        R.push(0x9cd0a0); // 5c47cf: push 0x9cd0a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5c47d4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5c47d9: add esp, 0x14
        R.edx = (((R.esp + 0x58) | 0)) | 0; // 5c47dc: lea edx, [esp + 0x58]
        R.eax = (((R.esp + 0x158) | 0)) | 0; // 5c47e0: lea eax, [esp + 0x158]
        R.push(0x6f1); // 5c47e7: push 0x6f1
        R.push((R.edx >>> 0)); // 5c47ec: push edx
        R.push((R.eax >>> 0)); // 5c47ed: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5c47ee: call 0x90d130
        R.push((R.eax >>> 0)); // 5c47f3: push eax
        R.push(0x9870e8); // 5c47f4: push 0x9870e8
        R.push(0xae24d0); // 5c47f9: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5c47fe: call 0x944c9f
        R.push((R.edi >>> 0)); // 5c4803: push edi
        R.push(0xae24d0); // 5c4804: push 0xae24d0
        R.push(0x9870e0); // 5c4809: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5c480e: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5c4813: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 5c4816: mov dword ptr [0xb67a34], edi
        R.edi = (R.pop()) | 0; // 5c481c: pop edi
        R.esi = (R.pop()) | 0; // 5c481d: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x250, 32)) | 0; // 5c481e: add esp, 0x250
        return R.ret(3); // 5c4824: ret 0xc
      case 0x5c4827:
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c4827: mov si, word ptr [0xae2c92]
        R.push((R.ebx >>> 0)); // 5c482e: push ebx
        R.ebx = (0xb63d60) | 0; // 5c482f: mov ebx, 0xb63d60
        R.push((R.ebp >>> 0)); // 5c4834: push ebp
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 5c4835: mov dword ptr [esp + 0x14], ebx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x23); // 5c4839: mov dword ptr [esp + 0x1c], 0x23
        pc = 0x5c4841; continue;
      case 0x5c4841:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5c4841: mov eax, dword ptr [ebx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c4843: test eax, eax
        if (R.zf) { pc = 0x5c4b08; continue; } // 5c4845: je 0x5c4b08
        pc = 0x5c484b; continue;
      case 0x5c484b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c484b: mov cl, byte ptr [eax + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5c4851: test cl, cl
        if (R.zf) { pc = 0x5c4b08; continue; } // 5c4853: je 0x5c4b08
        pc = 0x5c4859; continue;
      case 0x5c4859:
        R.eax = (R.m.u32(((R.ebx + 0x2a) | 0) >>> 0)) | 0; // 5c4859: mov eax, dword ptr [ebx + 0x2a]
        R.edx = (R.m.u32(((R.ebx + 0x2e) | 0) >>> 0)) | 0; // 5c485c: mov edx, dword ptr [ebx + 0x2e]
        R.ecx = (((R.ebx + 0x39) | 0)) | 0; // 5c485f: lea ecx, [ebx + 0x39]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 5c4862: mov dword ptr [esp + 0x38], eax
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edx >>> 0)); // 5c4866: mov dword ptr [esp + 0x3c], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x3a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c486a: mov dx, word ptr [esp + 0x3a]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.esi >>> 0) & 0xffff), 16); // 5c486f: cmp dx, si
        if (R.cf) { pc = 0x5c4b08; continue; } // 5c4872: jb 0x5c4b08
        pc = 0x5c4878; continue;
      case 0x5c4878:
        if (!R.cBE) { pc = 0x5c4890; continue; } // 5c4878: ja 0x5c4890
        pc = 0x5c487a; continue;
      case 0x5c487a:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5c487a: xor edx, edx
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((0xae2c90) | 0) >>> 0), 16); // 5c487c: cmp ax, word ptr [0xae2c90]
        R.edx = ((R.edx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 5c4883: setl dl
        R.eax = ((R.edx >>> 0)) | 0; // 5c4886: mov eax, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c4888: test eax, eax
        if (!R.zf) { pc = 0x5c4b08; continue; } // 5c488a: jne 0x5c4b08
        pc = 0x5c4890; continue;
      case 0x5c4890:
        R.eax = (((R.esp + 0x58) | 0)) | 0; // 5c4890: lea eax, [esp + 0x58]
        R.push(0x34); // 5c4894: push 0x34
        R.push((R.eax >>> 0)); // 5c4896: push eax
        R.call(0x54cab0, { n: 2, thisEcx: true, calleeClean: true }); // 5c4897: call 0x54cab0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5c489c: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5c489e: mov edx, dword ptr [eax + 4]
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c48a1: mov si, word ptr [0xae2c92]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ecx >>> 0)); // 5c48a8: mov dword ptr [esp + 0x30], ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x32) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c48ac: mov ax, word ptr [esp + 0x32]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 5c48b1: mov dword ptr [esp + 0x34], edx
        R.sub(((R.eax >>> 0) & 0xffff), ((R.esi >>> 0) & 0xffff), 16); // 5c48b5: cmp ax, si
        if (!R.cBE) { pc = 0x5c4b08; continue; } // 5c48b8: ja 0x5c4b08
        pc = 0x5c48be; continue;
      case 0x5c48be:
        if (R.cf) { pc = 0x5c48d4; continue; } // 5c48be: jb 0x5c48d4
        pc = 0x5c48c0; continue;
      case 0x5c48c0:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c48c0: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((0xae2c90) | 0) >>> 0), 16); // 5c48c2: cmp cx, word ptr [0xae2c90]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 5c48c9: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c48cc: test eax, eax
        if (!R.zf) { pc = 0x5c4b08; continue; } // 5c48ce: jne 0x5c4b08
        pc = 0x5c48d4; continue;
      case 0x5c48d4:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5c48d4: mov eax, dword ptr [ebx]
        R.edi = (R.m.u32(((R.esp + 0x26c) | 0) >>> 0)) | 0; // 5c48d6: mov edi, dword ptr [esp + 0x26c]
        R.esi = (R.m.u32(((R.esp + 0x268) | 0) >>> 0)) | 0; // 5c48dd: mov esi, dword ptr [esp + 0x268]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, 0x0); // 5c48e4: mov dword ptr [esp + 0x40], 0
        R.m.w8(((R.esp + 0x44) | 0) >>> 0, 0x0); // 5c48ec: mov byte ptr [esp + 0x44], 0
        R.m.w8(((R.esp + 0x45) | 0) >>> 0, 0xff); // 5c48f1: mov byte ptr [esp + 0x45], 0xff
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5c48f6: mov ecx, dword ptr [eax]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5c48f8: xor edx, edx
        R.push(0x5c5290); // 5c48fa: push 0x5c5290
        R.m.w32(((R.esp + 0x4a) | 0) >>> 0, (R.ecx >>> 0)); // 5c48ff: mov dword ptr [esp + 0x4a], ecx
        R.m.w32(((R.esp + 0x4e) | 0) >>> 0, (R.edx >>> 0)); // 5c4903: mov dword ptr [esp + 0x4e], edx
        R.push(0x4); // 5c4907: push 4
        R.push((R.edi >>> 0)); // 5c4909: push edi
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 5c490a: lea ecx, [esp + 0x34]
        R.m.w32(((R.esp + 0x5a) | 0) >>> 0, (R.edx >>> 0)); // 5c490e: mov dword ptr [esp + 0x5a], edx
        R.eax = (((R.esp + 0x4c) | 0)) | 0; // 5c4912: lea eax, [esp + 0x4c]
        R.push((R.esi >>> 0)); // 5c4916: push esi
        R.push((R.ecx >>> 0)); // 5c4917: push ecx
        R.m.w32(((R.esp + 0x66) | 0) >>> 0, (R.edx >>> 0)); // 5c4918: mov dword ptr [esp + 0x66], edx
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 5c491c: mov dword ptr [esp + 0x3c], eax
        R.call(0x946464, { n: 5, thisEcx: false, calleeClean: false }); // 5c4920: call 0x946464
        R.ebp = ((R.eax >>> 0)) | 0; // 5c4925: mov ebp, eax
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5c4927: add esp, 0x14
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5c492a: test ebp, ebp
        if (R.zf) { pc = 0x5c4b50; continue; } // 5c492c: je 0x5c4b50
        pc = 0x5c4932; continue;
      case 0x5c4932:
        R.sub((R.ebp >>> 0), (R.esi >>> 0), 32); // 5c4932: cmp ebp, esi
        if (R.cBE) { pc = 0x5c494e; continue; } // 5c4934: jbe 0x5c494e
        pc = 0x5c4936; continue;
      case 0x5c4936:
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5c4936: mov edx, dword ptr [ebx]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5c4938: mov eax, dword ptr [edx]
        pc = 0x5c493a; continue;
      case 0x5c493a:
        R.ecx = (R.m.u32(((R.ebp + -0x4) | 0) >>> 0)) | 0; // 5c493a: mov ecx, dword ptr [ebp - 4]
        R.ebp = (R.sub((R.ebp >>> 0), 0x4, 32)) | 0; // 5c493d: sub ebp, 4
        R.sub(R.m.u32(((R.ecx + 0x6) | 0) >>> 0), (R.eax >>> 0), 32); // 5c4940: cmp dword ptr [ecx + 6], eax
        if (!R.zf) { pc = 0x5c494b; continue; } // 5c4943: jne 0x5c494b
        pc = 0x5c4945; continue;
      case 0x5c4945:
        R.sub((R.ebp >>> 0), (R.esi >>> 0), 32); // 5c4945: cmp ebp, esi
        if (!R.cBE) { pc = 0x5c493a; continue; } // 5c4947: ja 0x5c493a
        pc = 0x5c4949; continue;
      case 0x5c4949:
        pc = 0x5c494e; continue; // 5c4949: jmp 0x5c494e
      case 0x5c494b:
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 5c494b: add ebp, 4
        pc = 0x5c494e; continue;
      case 0x5c494e:
        R.ebx = (((R.esi + R.edi * 4 + -0x4) | 0)) | 0; // 5c494e: lea ebx, [esi + edi*4 - 4]
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 5c4952: cmp ebp, ebx
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ebx >>> 0)); // 5c4954: mov dword ptr [esp + 0x2c], ebx
        if (!R.cf) { pc = 0x5c4b4c; continue; } // 5c4958: jae 0x5c4b4c
        pc = 0x5c495e; continue;
      case 0x5c495e:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5c495e: mov edx, dword ptr [ebp]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5c4961: mov eax, dword ptr [edx]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5c4963: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c4969: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5c496b: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5c496e: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c4971: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 5c4973: lea eax, [edx + ecx*4]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5c4976: mov edx, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 5c497a: mov ecx, dword ptr [eax + 0x53]
        R.esi = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5c497d: mov esi, dword ptr [edx]
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 5c497f: cmp ecx, esi
        if (!R.zf) { pc = 0x5c4b4c; continue; } // 5c4981: jne 0x5c4b4c
        pc = 0x5c4987; continue;
      case 0x5c4987:
        R.push(0x0); // 5c4987: push 0
        R.push(0x0); // 5c4989: push 0
        R.push(0x1); // 5c498b: push 1
        R.push(0x1); // 5c498d: push 1
        R.push((R.eax >>> 0)); // 5c498f: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 5c4990: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5c4995: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c4998: test eax, eax
        if (!R.zf) { pc = 0x5c4af2; continue; } // 5c499a: jne 0x5c4af2
        pc = 0x5c49a0; continue;
      case 0x5c49a0:
        R.esi = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5c49a0: mov esi, dword ptr [ebp]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5c49a3: mov ecx, dword ptr [0xae23b4]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5c49a9: mov eax, dword ptr [esi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 5c49ab: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 5c49ae: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c49b1: add edx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5c49b3: add eax, ecx
        R.edx = (R.m.u32(((R.eax + R.edx * 4 + 0x1db) | 0) >>> 0)) | 0; // 5c49b5: mov edx, dword ptr [eax + edx*4 + 0x1db]
        R.eax = (R.m.u32(((0x9cf6f8) | 0) >>> 0)) | 0; // 5c49bc: mov eax, dword ptr [0x9cf6f8]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5c49c1: cmp edx, eax
        if (R.zf) { pc = 0x5c4af2; continue; } // 5c49c3: je 0x5c4af2
        pc = 0x5c49c9; continue;
      case 0x5c49c9:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5c49c9: mov eax, dword ptr [esi]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c49cb: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 5c49cd: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 5c49d0: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c49d3: add edx, eax
        R.eax = (R.m.u32(((R.ecx + R.edx * 4 + 0x57) | 0) >>> 0)) | 0; // 5c49d5: mov eax, dword ptr [ecx + edx*4 + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c49d9: test eax, eax
        R.edi = (((R.ecx + R.edx * 4) | 0)) | 0; // 5c49db: lea edi, [ecx + edx*4]
        if (R.zf) { pc = 0x5c4af2; continue; } // 5c49de: je 0x5c4af2
        pc = 0x5c49e4; continue;
      case 0x5c49e4:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5c49e4: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 5c49e6: mov ecx, dword ptr [0xadadfc]
        R.sub(R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0), 0x0, 32); // 5c49ec: cmp dword ptr [ecx + eax*4], 0
        if (R.zf) { pc = 0x5c4af2; continue; } // 5c49f0: je 0x5c4af2
        pc = 0x5c49f6; continue;
      case 0x5c49f6:
        R.push(0x3); // 5c49f6: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5c49f8: call 0x90cfc0
        R.ebx = ((R.eax >>> 0)) | 0; // 5c49fd: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c49ff: add esp, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5c4a02: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 5c4a04: cmp bl, 3
        if (!R.zf) { pc = 0x5c4a19; continue; } // 5c4a07: jne 0x5c4a19
        pc = 0x5c4a09; continue;
      case 0x5c4a09:
        R.push(0x4); // 5c4a09: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5c4a0b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c4a10: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c4a13: test eax, eax
        if (!R.zf) { pc = 0x5c4a19; continue; } // 5c4a15: jne 0x5c4a19
        pc = 0x5c4a17; continue;
      case 0x5c4a17:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 5c4a17: mov bl, 2
        pc = 0x5c4a19; continue;
      case 0x5c4a19:
        R.ecx = (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 5c4a19: movsx ecx, word ptr [edi + 0x80]
        R.eax = (0x10624dd3) | 0; // 5c4a20: mov eax, 0x10624dd3
        R.push(0x3); // 5c4a25: push 3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5c4a27: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 5c4a29: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 5c4a2c: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5c4a2e: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c4a31: add edx, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5c4a33: add dl, bl
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5c4a35: mov byte ptr [esp + 0x1c], dl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5c4a39: call 0x90cfc0
        R.ebx = ((R.eax >>> 0)) | 0; // 5c4a3e: mov ebx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c4a40: mov al, byte ptr [esi + 4]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 5c4a43: add bl, 4
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c4a46: add esp, 4
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 5c4a49: cmp al, bl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 5c4a4b: mov byte ptr [esp + 0x13], 0
        if (!R.cL) { pc = 0x5c4ae9; continue; } // 5c4a50: jge 0x5c4ae9
        pc = 0x5c4a56; continue;
      case 0x5c4a56:
        R.sub(R.m.u8(((R.esp + 0x13) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 5c4a56: cmp byte ptr [esp + 0x13], bl
        if (!R.cL) { pc = 0x5c4ae9; continue; } // 5c4a5a: jge 0x5c4ae9
        pc = 0x5c4a60; continue;
      case 0x5c4a60:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5c4a60: mov ecx, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esp + 0x26c) | 0) >>> 0)) | 0; // 5c4a64: mov edx, dword ptr [esp + 0x26c]
        R.eax = (R.m.u32(((R.esp + 0x264) | 0) >>> 0)) | 0; // 5c4a6b: mov eax, dword ptr [esp + 0x264]
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5c4a72: mov edi, dword ptr [esp + 0x20]
        R.push(0x0); // 5c4a76: push 0
        R.push((R.ecx >>> 0)); // 5c4a78: push ecx
        R.push((R.edx >>> 0)); // 5c4a79: push edx
        R.push((R.eax >>> 0)); // 5c4a7a: push eax
        R.push((R.esi >>> 0)); // 5c4a7b: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 5c4a7c: mov ecx, edi
        R.call(0x5c4cb0, { n: 5, thisEcx: true, calleeClean: true }); // 5c4a7e: call 0x5c4cb0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c4a83: test eax, eax
        if (R.zf) { pc = 0x5c4aaf; continue; } // 5c4a85: je 0x5c4aaf
        pc = 0x5c4a87; continue;
      case 0x5c4a87:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c4a87: mov cl, byte ptr [esi + 5]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c4a8a: mov dl, byte ptr [eax + 5]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 5c4a8d: cmp cl, dl
        if (R.cLE) { pc = 0x5c4aa1; continue; } // 5c4a8f: jle 0x5c4aa1
        pc = 0x5c4a91; continue;
      case 0x5c4a91:
        R.push((R.esi >>> 0)); // 5c4a91: push esi
        R.push((R.eax >>> 0)); // 5c4a92: push eax
        R.push((R.esi >>> 0)); // 5c4a93: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 5c4a94: mov ecx, edi
        R.call(0x5c4380, { n: 3, thisEcx: true, calleeClean: true }); // 5c4a96: call 0x5c4380
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c4a9b: test eax, eax
        if (R.zf) { pc = 0x5c4ad4; continue; } // 5c4a9d: je 0x5c4ad4
        pc = 0x5c4a9f; continue;
      case 0x5c4a9f:
        pc = 0x5c4aaf; continue; // 5c4a9f: jmp 0x5c4aaf
      case 0x5c4aa1:
        R.push((R.eax >>> 0)); // 5c4aa1: push eax
        R.push((R.esi >>> 0)); // 5c4aa2: push esi
        R.push((R.esi >>> 0)); // 5c4aa3: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 5c4aa4: mov ecx, edi
        R.call(0x5c4380, { n: 3, thisEcx: true, calleeClean: true }); // 5c4aa6: call 0x5c4380
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c4aab: test eax, eax
        if (R.zf) { pc = 0x5c4ad4; continue; } // 5c4aad: je 0x5c4ad4
        pc = 0x5c4aaf; continue;
      case 0x5c4aaf:
        R.edx = (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 5c4aaf: movsx edx, byte ptr [esp + 0x18]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 5c4ab4: mov dword ptr [esp + 0x24], edx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 5c4ab8: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.8; // 5c4abc: fmul qword ptr [0x9689b0]
        R.ftol(); // 5c4ac2: call 0x945640
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5c4ac7: cmp al, 1
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5c4ac9: mov byte ptr [esp + 0x18], al
        if (!R.cL) { pc = 0x5c4ad4; continue; } // 5c4acd: jge 0x5c4ad4
        pc = 0x5c4acf; continue;
      case 0x5c4acf:
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x1); // 5c4acf: mov byte ptr [esp + 0x18], 1
        pc = 0x5c4ad4; continue;
      case 0x5c4ad4:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c4ad4: mov cl, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c4ad8: mov al, byte ptr [esi + 4]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5c4adb: inc cl
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 5c4add: cmp al, bl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5c4adf: mov byte ptr [esp + 0x13], cl
        if (R.cL) { pc = 0x5c4a56; continue; } // 5c4ae3: jl 0x5c4a56
        pc = 0x5c4ae9; continue;
      case 0x5c4ae9:
        R.ebx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5c4ae9: mov ebx, dword ptr [esp + 0x2c]
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 5c4aed: add ebp, 4
        pc = 0x5c4af5; continue; // 5c4af0: jmp 0x5c4af5
      case 0x5c4af2:
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 5c4af2: add ebp, 4
        pc = 0x5c4af5; continue;
      case 0x5c4af5:
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 5c4af5: cmp ebp, ebx
        if (R.cf) { pc = 0x5c495e; continue; } // 5c4af7: jb 0x5c495e
        pc = 0x5c4afd; continue;
      case 0x5c4afd:
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c4afd: mov si, word ptr [0xae2c92]
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5c4b04: mov ebx, dword ptr [esp + 0x14]
        pc = 0x5c4b08; continue;
      case 0x5c4b08:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5c4b08: mov eax, dword ptr [esp + 0x1c]
        R.ebx = (R.add((R.ebx >>> 0), 0x48, 32)) | 0; // 5c4b0c: add ebx, 0x48
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5c4b0f: dec eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 5c4b10: mov dword ptr [esp + 0x14], ebx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 5c4b14: mov dword ptr [esp + 0x1c], eax
        if (!R.zf) { pc = 0x5c4841; continue; } // 5c4b18: jne 0x5c4841
        pc = 0x5c4b1e; continue;
      case 0x5c4b1e:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5c4b1e: mov eax, dword ptr [esp + 0x20]
        R.push(0x778e90); // 5c4b22: push 0x778e90
        R.push(0x14); // 5c4b27: push 0x14
        R.ecx = (R.m.u32(((R.eax + 0x34e0) | 0) >>> 0)) | 0; // 5c4b29: mov ecx, dword ptr [eax + 0x34e0]
        R.edx = (R.m.u32(((R.eax + 0x34d8) | 0) >>> 0)) | 0; // 5c4b2f: mov edx, dword ptr [eax + 0x34d8]
        R.push((R.ecx >>> 0)); // 5c4b35: push ecx
        R.push((R.edx >>> 0)); // 5c4b36: push edx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 5c4b37: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5c4b3c: add esp, 0x10
        R.ebp = (R.pop()) | 0; // 5c4b3f: pop ebp
        R.ebx = (R.pop()) | 0; // 5c4b40: pop ebx
        R.edi = (R.pop()) | 0; // 5c4b41: pop edi
        R.esi = (R.pop()) | 0; // 5c4b42: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x250, 32)) | 0; // 5c4b43: add esp, 0x250
        return R.ret(3); // 5c4b49: ret 0xc
      case 0x5c4b4c:
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5c4b4c: mov ebx, dword ptr [esp + 0x14]
        pc = 0x5c4b50; continue;
      case 0x5c4b50:
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c4b50: mov si, word ptr [0xae2c92]
        pc = 0x5c4b08; continue; // 5c4b57: jmp 0x5c4b08
      default: throw new Error(`f_5c4770: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
