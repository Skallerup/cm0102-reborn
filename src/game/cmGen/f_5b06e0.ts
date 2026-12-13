// 0x5b06e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 540a50=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5b06e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5b06e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5b06e0:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 5b06e0: sub esp, 8
        R.push((R.ebx >>> 0)); // 5b06e3: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5b06e4: mov ebx, dword ptr [esp + 0x10]
        R.push((R.ebp >>> 0)); // 5b06e8: push ebp
        R.push((R.esi >>> 0)); // 5b06e9: push esi
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5b06ea: mov esi, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.ebx + 0x1a) | 0) >>> 0)) | 0; // 5b06ee: mov eax, dword ptr [ebx + 0x1a]
        R.push((R.edi >>> 0)); // 5b06f1: push edi
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, 0x0); // 5b06f2: mov byte ptr [esp + 0x15], 0
        R.ecx = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 5b06f7: mov ecx, dword ptr [esi + 0x1a]
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x0); // 5b06fa: mov byte ptr [esp + 0x14], 0
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5b06ff: cmp eax, ecx
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 5b0701: mov byte ptr [esp + 0x13], 0
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, 0x0); // 5b0706: mov byte ptr [esp + 0x16], 0
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, 0x0); // 5b070b: mov byte ptr [esp + 0x17], 0
        if (!R.zf) { pc = 0x5b0717; continue; } // 5b0710: jne 0x5b0717
        pc = 0x5b0712; continue;
      case 0x5b0712:
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, 0x1); // 5b0712: mov byte ptr [esp + 0x15], 1
        pc = 0x5b0717; continue;
      case 0x5b0717:
        R.ebp = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 5b0717: mov ebp, dword ptr [ebx + 0x39]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5b071a: test ebp, ebp
        if (R.zf) { pc = 0x5b0740; continue; } // 5b071c: je 0x5b0740
        pc = 0x5b071e; continue;
      case 0x5b071e:
        R.edx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 5b071e: mov edx, dword ptr [esi + 0x39]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5b0721: test edx, edx
        if (R.zf) { pc = 0x5b0732; continue; } // 5b0723: je 0x5b0732
        pc = 0x5b0725; continue;
      case 0x5b0725:
        R.edi = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 5b0725: mov edi, dword ptr [ebp + 0x53]
        R.sub((R.edi >>> 0), R.m.u32(((R.edx + 0x53) | 0) >>> 0), 32); // 5b0728: cmp edi, dword ptr [edx + 0x53]
        if (!R.zf) { pc = 0x5b0732; continue; } // 5b072b: jne 0x5b0732
        pc = 0x5b072d; continue;
      case 0x5b072d:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x1); // 5b072d: mov byte ptr [esp + 0x14], 1
        pc = 0x5b0732; continue;
      case 0x5b0732:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5b0732: test ebp, ebp
        if (R.zf) { pc = 0x5b0740; continue; } // 5b0734: je 0x5b0740
        pc = 0x5b0736; continue;
      case 0x5b0736:
        R.sub(R.m.u32(((R.ebp + 0x53) | 0) >>> 0), (R.ecx >>> 0), 32); // 5b0736: cmp dword ptr [ebp + 0x53], ecx
        if (!R.zf) { pc = 0x5b0740; continue; } // 5b0739: jne 0x5b0740
        pc = 0x5b073b; continue;
      case 0x5b073b:
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, 0x1); // 5b073b: mov byte ptr [esp + 0x16], 1
        pc = 0x5b0740; continue;
      case 0x5b0740:
        R.edi = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 5b0740: mov edi, dword ptr [esi + 0x39]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5b0743: test edi, edi
        if (R.zf) { pc = 0x5b0751; continue; } // 5b0745: je 0x5b0751
        pc = 0x5b0747; continue;
      case 0x5b0747:
        R.sub(R.m.u32(((R.edi + 0x53) | 0) >>> 0), (R.eax >>> 0), 32); // 5b0747: cmp dword ptr [edi + 0x53], eax
        if (!R.zf) { pc = 0x5b0751; continue; } // 5b074a: jne 0x5b0751
        pc = 0x5b074c; continue;
      case 0x5b074c:
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, 0x1); // 5b074c: mov byte ptr [esp + 0x17], 1
        pc = 0x5b0751; continue;
      case 0x5b0751:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5b0751: test ebp, ebp
        if (R.zf) { pc = 0x5b0768; continue; } // 5b0753: je 0x5b0768
        pc = 0x5b0755; continue;
      case 0x5b0755:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5b0755: test edi, edi
        if (R.zf) { pc = 0x5b0768; continue; } // 5b0757: je 0x5b0768
        pc = 0x5b0759; continue;
      case 0x5b0759:
        R.eax = (R.m.u32(((R.ebp + 0x57) | 0) >>> 0)) | 0; // 5b0759: mov eax, dword ptr [ebp + 0x57]
        R.edx = (R.m.u32(((R.edi + 0x57) | 0) >>> 0)) | 0; // 5b075c: mov edx, dword ptr [edi + 0x57]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5b075f: cmp eax, edx
        if (!R.zf) { pc = 0x5b0768; continue; } // 5b0761: jne 0x5b0768
        pc = 0x5b0763; continue;
      case 0x5b0763:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1); // 5b0763: mov byte ptr [esp + 0x13], 1
        pc = 0x5b0768; continue;
      case 0x5b0768:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5b0768: test esi, esi
        if (R.zf) { pc = 0x5b07b9; continue; } // 5b076a: je 0x5b07b9
        pc = 0x5b076c; continue;
      case 0x5b076c:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5b076c: test ecx, ecx
        if (R.zf) { pc = 0x5b07b9; continue; } // 5b076e: je 0x5b07b9
        pc = 0x5b0770; continue;
      case 0x5b0770:
        R.ecx = (((R.m.u16(((R.ecx + 0x8e) | 0) >>> 0)) << 16 >> 16)) | 0; // 5b0770: movsx ecx, word ptr [ecx + 0x8e]
        R.eax = (0x66666667) | 0; // 5b0777: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5b077c: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 5b077e: sar edx, 2
        R.ecx = ((R.edx >>> 0)) | 0; // 5b0781: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 5b0783: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5b0786: add edx, ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 5b0788: mov dword ptr [esp + 0x1c], edx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5b078c: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b078e: mov dl, byte ptr [esi + 0x22]
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 5b0791: fild dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 5b0795: mov dword ptr [esp + 0x1c], edx
        R.st[0] = R.st[0] * R.m.s32(((R.esp + 0x1c) | 0) >>> 0); // 5b0799: fimul dword ptr [esp + 0x1c]
        R.fcom(R.st[0], 8.5); R.fpop(); // 5b079d: fcomp qword ptr [0x96a790]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5b07a3: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 5b07a5: test ah, 0x41
        if (R.zf) { pc = 0x5b07dc; continue; } // 5b07a8: je 0x5b07dc
        pc = 0x5b07aa; continue;
      case 0x5b07aa:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 5b07aa: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5b07ad: test eax, eax
        if (R.zf) { pc = 0x5b07cd; continue; } // 5b07af: je 0x5b07cd
        pc = 0x5b07b1; continue;
      case 0x5b07b1:
        R.sub(R.m.u16(((R.eax + 0xd) | 0) >>> 0), 0x1482, 16); // 5b07b1: cmp word ptr [eax + 0xd], 0x1482
        if (!R.cLE) { pc = 0x5b07dc; continue; } // 5b07b7: jg 0x5b07dc
        pc = 0x5b07b9; continue;
      case 0x5b07b9:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5b07b9: test edi, edi
        if (R.zf) { pc = 0x5b07e8; continue; } // 5b07bb: je 0x5b07e8
        pc = 0x5b07bd; continue;
      case 0x5b07bd:
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 5b07bd: cmp edi, ebp
        if (!R.zf) { pc = 0x5b07e8; continue; } // 5b07bf: jne 0x5b07e8
        pc = 0x5b07c1; continue;
      case 0x5b07c1:
        R.edi = (R.pop()) | 0; // 5b07c1: pop edi
        R.esi = (R.pop()) | 0; // 5b07c2: pop esi
        R.ebp = (R.pop()) | 0; // 5b07c3: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 5b07c4: mov al, 3
        R.ebx = (R.pop()) | 0; // 5b07c6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5b07c7: add esp, 8
        return R.ret(2); // 5b07ca: ret 8
      case 0x5b07cd:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 5b07cd: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5b07d0: test eax, eax
        if (R.zf) { pc = 0x5b07b9; continue; } // 5b07d2: je 0x5b07b9
        pc = 0x5b07d4; continue;
      case 0x5b07d4:
        R.sub(R.m.u16(((R.eax + 0xc) | 0) >>> 0), 0x1482, 16); // 5b07d4: cmp word ptr [eax + 0xc], 0x1482
        if (R.cLE) { pc = 0x5b07b9; continue; } // 5b07da: jle 0x5b07b9
        pc = 0x5b07dc; continue;
      case 0x5b07dc:
        R.edi = (R.pop()) | 0; // 5b07dc: pop edi
        R.esi = (R.pop()) | 0; // 5b07dd: pop esi
        R.ebp = (R.pop()) | 0; // 5b07de: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 5b07df: mov al, 3
        R.ebx = (R.pop()) | 0; // 5b07e1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5b07e2: add esp, 8
        return R.ret(2); // 5b07e5: ret 8
      case 0x5b07e8:
        R.eax = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 5b07e8: mov eax, dword ptr [esi + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5b07eb: test eax, eax
        if (R.zf) { pc = 0x5b0800; continue; } // 5b07ed: je 0x5b0800
        pc = 0x5b07ef; continue;
      case 0x5b07ef:
        R.sub((R.eax >>> 0), R.m.u32(((R.ebx + 0x24) | 0) >>> 0), 32); // 5b07ef: cmp eax, dword ptr [ebx + 0x24]
        if (!R.zf) { pc = 0x5b0800; continue; } // 5b07f2: jne 0x5b0800
        pc = 0x5b07f4; continue;
      case 0x5b07f4:
        R.edi = (R.pop()) | 0; // 5b07f4: pop edi
        R.esi = (R.pop()) | 0; // 5b07f5: pop esi
        R.ebp = (R.pop()) | 0; // 5b07f6: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 5b07f7: mov al, 3
        R.ebx = (R.pop()) | 0; // 5b07f9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5b07fa: add esp, 8
        return R.ret(2); // 5b07fd: ret 8
      case 0x5b0800:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5b0800: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 5b0806: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 5b0807: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5b080c: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 5b080e: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x5b082d; continue; } // 5b0813: je 0x5b082d
        pc = 0x5b0815; continue;
      case 0x5b0815:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5b0815: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5b0818: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5b081e: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5b0821: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5b0824: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5b0826: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 5b0828: lea eax, [edx + ecx*4]
        pc = 0x5b082f; continue; // 5b082b: jmp 0x5b082f
      case 0x5b082d:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5b082d: xor eax, eax
        pc = 0x5b082f; continue;
      case 0x5b082f:
        R.sub((R.eax >>> 0), R.m.u32(((R.ebx + 0x39) | 0) >>> 0), 32); // 5b082f: cmp eax, dword ptr [ebx + 0x39]
        if (!R.zf) { pc = 0x5b0840; continue; } // 5b0832: jne 0x5b0840
        pc = 0x5b0834; continue;
      case 0x5b0834:
        R.edi = (R.pop()) | 0; // 5b0834: pop edi
        R.esi = (R.pop()) | 0; // 5b0835: pop esi
        R.ebp = (R.pop()) | 0; // 5b0836: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 5b0837: mov al, 3
        R.ebx = (R.pop()) | 0; // 5b0839: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5b083a: add esp, 8
        return R.ret(2); // 5b083d: ret 8
      case 0x5b0840:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 5b0840: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5b0843: test eax, eax
        if (R.zf) { pc = 0x5b086a; continue; } // 5b0845: je 0x5b086a
        pc = 0x5b0847; continue;
      case 0x5b0847:
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 5b0847: lea ecx, [esp + 0x1c]
        R.push(0x1); // 5b084b: push 1
        R.push((R.ecx >>> 0)); // 5b084d: push ecx
        R.push((R.eax >>> 0)); // 5b084e: push eax
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 5b084f: call 0x540a50
        R.ecx = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 5b0854: mov ecx, dword ptr [ebx + 0x39]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5b0857: add esp, 0xc
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5b085a: cmp eax, ecx
        if (!R.zf) { pc = 0x5b086a; continue; } // 5b085c: jne 0x5b086a
        pc = 0x5b085e; continue;
      case 0x5b085e:
        R.edi = (R.pop()) | 0; // 5b085e: pop edi
        R.esi = (R.pop()) | 0; // 5b085f: pop esi
        R.ebp = (R.pop()) | 0; // 5b0860: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 5b0861: mov al, 3
        R.ebx = (R.pop()) | 0; // 5b0863: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5b0864: add esp, 8
        return R.ret(2); // 5b0867: ret 8
      case 0x5b086a:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5b086a: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 5b0870: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 5b0871: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5b0876: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 5b0878: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x5b08eb; continue; } // 5b087d: je 0x5b08eb
        pc = 0x5b087f; continue;
      case 0x5b087f:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5b087f: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5b0882: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5b0888: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 5b088a: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 5b088d: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5b0890: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 5b0892: lea eax, [ecx + edx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5b0895: test eax, eax
        if (R.zf) { pc = 0x5b08eb; continue; } // 5b0897: je 0x5b08eb
        pc = 0x5b0899; continue;
      case 0x5b0899:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5b0899: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 5b089f: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 5b08a0: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5b08a5: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 5b08a7: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x5b08c6; continue; } // 5b08ac: je 0x5b08c6
        pc = 0x5b08ae; continue;
      case 0x5b08ae:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5b08ae: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5b08b1: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 5b08b7: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 5b08ba: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5b08bd: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5b08bf: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 5b08c1: lea eax, [ecx + edx*4]
        pc = 0x5b08c8; continue; // 5b08c4: jmp 0x5b08c8
      case 0x5b08c6:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5b08c6: xor eax, eax
        pc = 0x5b08c8; continue;
      case 0x5b08c8:
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 5b08c8: lea edx, [esp + 0x1c]
        R.push(0x1); // 5b08cc: push 1
        R.push((R.edx >>> 0)); // 5b08ce: push edx
        R.push((R.eax >>> 0)); // 5b08cf: push eax
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 5b08d0: call 0x540a50
        R.ecx = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 5b08d5: mov ecx, dword ptr [ebx + 0x39]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5b08d8: add esp, 0xc
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5b08db: cmp eax, ecx
        if (!R.zf) { pc = 0x5b08eb; continue; } // 5b08dd: jne 0x5b08eb
        pc = 0x5b08df; continue;
      case 0x5b08df:
        R.edi = (R.pop()) | 0; // 5b08df: pop edi
        R.esi = (R.pop()) | 0; // 5b08e0: pop esi
        R.ebp = (R.pop()) | 0; // 5b08e1: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 5b08e2: mov al, 3
        R.ebx = (R.pop()) | 0; // 5b08e4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5b08e5: add esp, 8
        return R.ret(2); // 5b08e8: ret 8
      case 0x5b08eb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b08eb: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5b08ef: test al, al
        if (R.zf) { pc = 0x5b08ff; continue; } // 5b08f1: je 0x5b08ff
        pc = 0x5b08f3; continue;
      case 0x5b08f3:
        R.edi = (R.pop()) | 0; // 5b08f3: pop edi
        R.esi = (R.pop()) | 0; // 5b08f4: pop esi
        R.ebp = (R.pop()) | 0; // 5b08f5: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 5b08f6: mov al, 2
        R.ebx = (R.pop()) | 0; // 5b08f8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5b08f9: add esp, 8
        return R.ret(2); // 5b08fc: ret 8
      case 0x5b08ff:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b08ff: mov al, byte ptr [esp + 0x14]
        R.ecx = (0x109a) | 0; // 5b0903: mov ecx, 0x109a
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5b0908: test al, al
        R.edx = ((R.edx & 0xffffff00) | (((0x15) & 0xff) << 0)) | 0; // 5b090a: mov dl, 0x15
        if (R.zf) { pc = 0x5b0945; continue; } // 5b090c: je 0x5b0945
        pc = 0x5b090e; continue;
      case 0x5b090e:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 5b090e: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5b0911: test eax, eax
        if (R.zf) { pc = 0x5b092c; continue; } // 5b0913: je 0x5b092c
        pc = 0x5b0915; continue;
      case 0x5b0915:
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 5b0915: cmp word ptr [eax + 0xb], cx
        if (!R.cLE) { pc = 0x5b0939; continue; } // 5b0919: jg 0x5b0939
        pc = 0x5b091b; continue;
      case 0x5b091b:
        R.sub(R.m.u8(((R.esi + 0x18) | 0) >>> 0), ((R.edx >>> 0) & 0xff), 8); // 5b091b: cmp byte ptr [esi + 0x18], dl
        if (R.cLE) { pc = 0x5b0945; continue; } // 5b091e: jle 0x5b0945
        pc = 0x5b0920; continue;
      case 0x5b0920:
        R.edi = (R.pop()) | 0; // 5b0920: pop edi
        R.esi = (R.pop()) | 0; // 5b0921: pop esi
        R.ebp = (R.pop()) | 0; // 5b0922: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5b0923: mov al, 1
        R.ebx = (R.pop()) | 0; // 5b0925: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5b0926: add esp, 8
        return R.ret(2); // 5b0929: ret 8
      case 0x5b092c:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 5b092c: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5b092f: test eax, eax
        if (R.zf) { pc = 0x5b091b; continue; } // 5b0931: je 0x5b091b
        pc = 0x5b0933; continue;
      case 0x5b0933:
        R.sub(R.m.u16(((R.eax + 0xa) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 5b0933: cmp word ptr [eax + 0xa], cx
        if (R.cLE) { pc = 0x5b091b; continue; } // 5b0937: jle 0x5b091b
        pc = 0x5b0939; continue;
      case 0x5b0939:
        R.edi = (R.pop()) | 0; // 5b0939: pop edi
        R.esi = (R.pop()) | 0; // 5b093a: pop esi
        R.ebp = (R.pop()) | 0; // 5b093b: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 5b093c: mov al, 2
        R.ebx = (R.pop()) | 0; // 5b093e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5b093f: add esp, 8
        return R.ret(2); // 5b0942: ret 8
      case 0x5b0945:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b0945: mov al, byte ptr [esp + 0x15]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5b0949: test al, al
        if (!R.zf) { pc = 0x5b0955; continue; } // 5b094b: jne 0x5b0955
        pc = 0x5b094d; continue;
      case 0x5b094d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b094d: mov al, byte ptr [esp + 0x16]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5b0951: test al, al
        if (R.zf) { pc = 0x5b098c; continue; } // 5b0953: je 0x5b098c
        pc = 0x5b0955; continue;
      case 0x5b0955:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 5b0955: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5b0958: test eax, eax
        if (R.zf) { pc = 0x5b0973; continue; } // 5b095a: je 0x5b0973
        pc = 0x5b095c; continue;
      case 0x5b095c:
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 5b095c: cmp word ptr [eax + 0xb], cx
        if (!R.cLE) { pc = 0x5b0980; continue; } // 5b0960: jg 0x5b0980
        pc = 0x5b0962; continue;
      case 0x5b0962:
        R.sub(R.m.u8(((R.esi + 0x18) | 0) >>> 0), ((R.edx >>> 0) & 0xff), 8); // 5b0962: cmp byte ptr [esi + 0x18], dl
        if (R.cLE) { pc = 0x5b098c; continue; } // 5b0965: jle 0x5b098c
        pc = 0x5b0967; continue;
      case 0x5b0967:
        R.edi = (R.pop()) | 0; // 5b0967: pop edi
        R.esi = (R.pop()) | 0; // 5b0968: pop esi
        R.ebp = (R.pop()) | 0; // 5b0969: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5b096a: mov al, 1
        R.ebx = (R.pop()) | 0; // 5b096c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5b096d: add esp, 8
        return R.ret(2); // 5b0970: ret 8
      case 0x5b0973:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 5b0973: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5b0976: test eax, eax
        if (R.zf) { pc = 0x5b0962; continue; } // 5b0978: je 0x5b0962
        pc = 0x5b097a; continue;
      case 0x5b097a:
        R.sub(R.m.u16(((R.eax + 0xa) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 5b097a: cmp word ptr [eax + 0xa], cx
        if (R.cLE) { pc = 0x5b0962; continue; } // 5b097e: jle 0x5b0962
        pc = 0x5b0980; continue;
      case 0x5b0980:
        R.edi = (R.pop()) | 0; // 5b0980: pop edi
        R.esi = (R.pop()) | 0; // 5b0981: pop esi
        R.ebp = (R.pop()) | 0; // 5b0982: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 5b0983: mov al, 2
        R.ebx = (R.pop()) | 0; // 5b0985: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5b0986: add esp, 8
        return R.ret(2); // 5b0989: ret 8
      case 0x5b098c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b098c: mov al, byte ptr [esp + 0x17]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5b0990: test al, al
        if (R.zf) { pc = 0x5b09a1; continue; } // 5b0992: je 0x5b09a1
        pc = 0x5b0994; continue;
      case 0x5b0994:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 5b0994: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5b0997: test eax, eax
        if (R.zf) { pc = 0x5b09ad; continue; } // 5b0999: je 0x5b09ad
        pc = 0x5b099b; continue;
      case 0x5b099b:
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 5b099b: cmp word ptr [eax + 0xb], cx
        if (!R.cLE) { pc = 0x5b09ba; continue; } // 5b099f: jg 0x5b09ba
        pc = 0x5b09a1; continue;
      case 0x5b09a1:
        R.edi = (R.pop()) | 0; // 5b09a1: pop edi
        R.esi = (R.pop()) | 0; // 5b09a2: pop esi
        R.ebp = (R.pop()) | 0; // 5b09a3: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5b09a4: xor al, al
        R.ebx = (R.pop()) | 0; // 5b09a6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5b09a7: add esp, 8
        return R.ret(2); // 5b09aa: ret 8
      case 0x5b09ad:
        R.esi = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 5b09ad: mov esi, dword ptr [esi + 0x69]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5b09b0: test esi, esi
        if (R.zf) { pc = 0x5b09a1; continue; } // 5b09b2: je 0x5b09a1
        pc = 0x5b09b4; continue;
      case 0x5b09b4:
        R.sub(R.m.u16(((R.esi + 0xa) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 5b09b4: cmp word ptr [esi + 0xa], cx
        if (R.cLE) { pc = 0x5b09a1; continue; } // 5b09b8: jle 0x5b09a1
        pc = 0x5b09ba; continue;
      case 0x5b09ba:
        R.edi = (R.pop()) | 0; // 5b09ba: pop edi
        R.esi = (R.pop()) | 0; // 5b09bb: pop esi
        R.ebp = (R.pop()) | 0; // 5b09bc: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5b09bd: mov al, 1
        R.ebx = (R.pop()) | 0; // 5b09bf: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5b09c0: add esp, 8
        return R.ret(2); // 5b09c3: ret 8
      default: throw new Error(`f_5b06e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
