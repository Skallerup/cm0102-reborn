// 0x7da6e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d0d0=2tc, 7daa70=1c, 7dab30=2c, 90cba0=2, 9466d0=3, 946fa0=3, 946fd8=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7da6e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7da6e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7da6e0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 7da6e0: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x2cc, 32)) | 0; // 7da6e4: sub esp, 0x2cc
        R.push((R.ebx >>> 0)); // 7da6ea: push ebx
        R.push((R.ebp >>> 0)); // 7da6eb: push ebp
        R.push((R.esi >>> 0)); // 7da6ec: push esi
        R.esi = (R.m.u32(((R.esp + 0x2e0) | 0) >>> 0)) | 0; // 7da6ed: mov esi, dword ptr [esp + 0x2e0]
        R.push((R.edi >>> 0)); // 7da6f4: push edi
        R.push((R.esi >>> 0)); // 7da6f5: push esi
        R.ebx = ((R.ecx >>> 0)) | 0; // 7da6f6: mov ebx, ecx
        R.push((R.eax >>> 0)); // 7da6f8: push eax
        R.call(0x90cba0, { n: 2, thisEcx: false, calleeClean: false }); // 7da6f9: call 0x90cba0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7da6fe: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7da701: test eax, eax
        if (!R.zf) { pc = 0x7da714; continue; } // 7da703: jne 0x7da714
        pc = 0x7da705; continue;
      case 0x7da705:
        R.edi = (R.pop()) | 0; // 7da705: pop edi
        R.esi = (R.pop()) | 0; // 7da706: pop esi
        R.ebp = (R.pop()) | 0; // 7da707: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7da708: xor al, al
        R.ebx = (R.pop()) | 0; // 7da70a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2cc, 32)) | 0; // 7da70b: add esp, 0x2cc
        return R.ret(2); // 7da711: ret 8
      case 0x7da714:
        R.ecx = (((R.esp + 0x78) | 0)) | 0; // 7da714: lea ecx, [esp + 0x78]
        R.push((R.ecx >>> 0)); // 7da718: push ecx
        R.push((R.esi >>> 0)); // 7da719: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 7da71a: mov ecx, ebx
        R.call(0x7dab30, { n: 2, thisEcx: false, calleeClean: true }); // 7da71c: call 0x7dab30
        R.edx = (((R.esp + 0x78) | 0)) | 0; // 7da721: lea edx, [esp + 0x78]
        R.esi = ((R.eax >>> 0)) | 0; // 7da725: mov esi, eax
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 7da727: test edx, edx
        if (!R.zf) { pc = 0x7da73a; continue; } // 7da729: jne 0x7da73a
        pc = 0x7da72b; continue;
      case 0x7da72b:
        R.edi = (R.pop()) | 0; // 7da72b: pop edi
        R.esi = (R.pop()) | 0; // 7da72c: pop esi
        R.ebp = (R.pop()) | 0; // 7da72d: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7da72e: xor al, al
        R.ebx = (R.pop()) | 0; // 7da730: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2cc, 32)) | 0; // 7da731: add esp, 0x2cc
        return R.ret(2); // 7da737: ret 8
      case 0x7da73a:
        R.eax = (((R.esp + 0x12) | 0)) | 0; // 7da73a: lea eax, [esp + 0x12]
        R.ecx = (((R.esp + 0x78) | 0)) | 0; // 7da73e: lea ecx, [esp + 0x78]
        R.push((R.eax >>> 0)); // 7da742: push eax
        R.push(0xa6bc70); // 7da743: push 0xa6bc70
        R.push((R.ecx >>> 0)); // 7da748: push ecx
        R.call(0x946fd8, { n: 3, thisEcx: false, calleeClean: false }); // 7da749: call 0x946fd8
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7da74e: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7da751: test eax, eax
        if (!R.zf) { pc = 0x7da764; continue; } // 7da753: jne 0x7da764
        pc = 0x7da755; continue;
      case 0x7da755:
        R.edi = (R.pop()) | 0; // 7da755: pop edi
        R.esi = (R.pop()) | 0; // 7da756: pop esi
        R.ebp = (R.pop()) | 0; // 7da757: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7da758: xor al, al
        R.ebx = (R.pop()) | 0; // 7da75a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2cc, 32)) | 0; // 7da75b: add esp, 0x2cc
        return R.ret(2); // 7da761: ret 8
      case 0x7da764:
        R.edx = (((R.esp + 0x78) | 0)) | 0; // 7da764: lea edx, [esp + 0x78]
        R.ecx = ((R.ebx >>> 0)) | 0; // 7da768: mov ecx, ebx
        R.push((R.edx >>> 0)); // 7da76a: push edx
        R.push((R.esi >>> 0)); // 7da76b: push esi
        R.call(0x7dab30, { n: 2, thisEcx: false, calleeClean: true }); // 7da76c: call 0x7dab30
        R.esi = ((R.eax >>> 0)) | 0; // 7da771: mov esi, eax
        R.eax = (((R.esp + 0x78) | 0)) | 0; // 7da773: lea eax, [esp + 0x78]
        R.push(0x64); // 7da777: push 0x64
        R.ecx = (((R.esp + 0x27c) | 0)) | 0; // 7da779: lea ecx, [esp + 0x27c]
        R.push((R.eax >>> 0)); // 7da780: push eax
        R.push((R.ecx >>> 0)); // 7da781: push ecx
        R.call(0x9466d0, { n: 3, thisEcx: false, calleeClean: false }); // 7da782: call 0x9466d0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7da787: add esp, 0xc
        R.edx = (((R.esp + 0x214) | 0)) | 0; // 7da78a: lea edx, [esp + 0x214]
        R.ecx = ((R.ebx >>> 0)) | 0; // 7da791: mov ecx, ebx
        R.m.w8(((R.esp + 0x2db) | 0) >>> 0, 0x0); // 7da793: mov byte ptr [esp + 0x2db], 0
        R.push((R.edx >>> 0)); // 7da79b: push edx
        R.push((R.esi >>> 0)); // 7da79c: push esi
        R.call(0x7dab30, { n: 2, thisEcx: false, calleeClean: true }); // 7da79d: call 0x7dab30
        R.esi = ((R.eax >>> 0)) | 0; // 7da7a2: mov esi, eax
        R.eax = (((R.esp + 0x214) | 0)) | 0; // 7da7a4: lea eax, [esp + 0x214]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7da7ab: test eax, eax
        if (!R.zf) { pc = 0x7da7be; continue; } // 7da7ad: jne 0x7da7be
        pc = 0x7da7af; continue;
      case 0x7da7af:
        R.edi = (R.pop()) | 0; // 7da7af: pop edi
        R.esi = (R.pop()) | 0; // 7da7b0: pop esi
        R.ebp = (R.pop()) | 0; // 7da7b1: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7da7b2: xor al, al
        R.ebx = (R.pop()) | 0; // 7da7b4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2cc, 32)) | 0; // 7da7b5: add esp, 0x2cc
        return R.ret(2); // 7da7bb: ret 8
      case 0x7da7be:
        R.ecx = (((R.esp + 0x214) | 0)) | 0; // 7da7be: lea ecx, [esp + 0x214]
        R.push((R.ecx >>> 0)); // 7da7c5: push ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 7da7c6: mov ecx, ebx
        R.call(0x7daa70, { n: 1, thisEcx: false, calleeClean: true }); // 7da7c8: call 0x7daa70
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7da7cd: mov byte ptr [esp + 0x11], al
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7da7d1: movsx eax, al
        R.eax = (R.sub((R.eax >>> 0), 0x2, 32)) | 0; // 7da7d4: sub eax, 2
        if (R.zf) { pc = 0x7da7eb; continue; } // 7da7d7: je 0x7da7eb
        pc = 0x7da7d9; continue;
      case 0x7da7d9:
        R.eax = (R.sub((R.eax >>> 0), 0x2, 32)) | 0; // 7da7d9: sub eax, 2
        if (R.zf) { pc = 0x7da7eb; continue; } // 7da7dc: je 0x7da7eb
        pc = 0x7da7de; continue;
      case 0x7da7de:
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x0); // 7da7de: mov byte ptr [esp + 0x10], 0
        R.ebp = (R.logic((R.ebp >>> 0) | 0xffffffff, 32)) | 0; // 7da7e3: or ebp, 0xffffffff
        pc = 0x7da922; continue; // 7da7e6: jmp 0x7da922
      case 0x7da7eb:
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 7da7eb: lea edx, [esp + 0x14]
        R.ecx = ((R.ebx >>> 0)) | 0; // 7da7ef: mov ecx, ebx
        R.push((R.edx >>> 0)); // 7da7f1: push edx
        R.push((R.esi >>> 0)); // 7da7f2: push esi
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x1); // 7da7f3: mov byte ptr [esp + 0x18], 1
        R.call(0x7dab30, { n: 2, thisEcx: false, calleeClean: true }); // 7da7f8: call 0x7dab30
        R.m.w32(((R.esp + 0x2e4) | 0) >>> 0, (R.eax >>> 0)); // 7da7fd: mov dword ptr [esp + 0x2e4], eax
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 7da804: lea eax, [esp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7da808: test eax, eax
        if (R.zf) { pc = 0x7daa59; continue; } // 7da80a: je 0x7daa59
        pc = 0x7da810; continue;
      case 0x7da810:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7da810: mov al, byte ptr [esp + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7da814: test al, al
        if (R.zf) { pc = 0x7daa59; continue; } // 7da816: je 0x7daa59
        pc = 0x7da81c; continue;
      case 0x7da81c:
        R.ecx = (R.m.u32(((0xae2354) | 0) >>> 0)) | 0; // 7da81c: mov ecx, dword ptr [0xae2354]
        R.eax = (R.m.u32(((0xae23ac) | 0) >>> 0)) | 0; // 7da822: mov eax, dword ptr [0xae23ac]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7da827: xor edi, edi
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7da829: test ecx, ecx
        if (R.cLE) { pc = 0x7da867; continue; } // 7da82b: jle 0x7da867
        pc = 0x7da82d; continue;
      case 0x7da82d:
        R.esi = (((R.eax + 0x4) | 0)) | 0; // 7da82d: lea esi, [eax + 4]
        pc = 0x7da830; continue;
      case 0x7da830:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7da830: test esi, esi
        if (R.zf) { pc = 0x7da84d; continue; } // 7da832: je 0x7da84d
        pc = 0x7da834; continue;
      case 0x7da834:
        R.sub(R.m.u8(((R.esi) | 0) >>> 0), 0x0, 8); // 7da834: cmp byte ptr [esi], 0
        if (R.zf) { pc = 0x7da84d; continue; } // 7da837: je 0x7da84d
        pc = 0x7da839; continue;
      case 0x7da839:
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 7da839: lea ecx, [esp + 0x14]
        R.push(0x1a); // 7da83d: push 0x1a
        R.push((R.ecx >>> 0)); // 7da83f: push ecx
        R.push((R.esi >>> 0)); // 7da840: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7da841: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7da846: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7da849: test eax, eax
        if (R.zf) { pc = 0x7da85c; continue; } // 7da84b: je 0x7da85c
        pc = 0x7da84d; continue;
      case 0x7da84d:
        R.eax = (R.m.u32(((0xae2354) | 0) >>> 0)) | 0; // 7da84d: mov eax, dword ptr [0xae2354]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 7da852: inc edi
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 7da853: add esi, 0x38
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 7da856: cmp edi, eax
        if (R.cL) { pc = 0x7da830; continue; } // 7da858: jl 0x7da830
        pc = 0x7da85a; continue;
      case 0x7da85a:
        pc = 0x7da867; continue; // 7da85a: jmp 0x7da867
      case 0x7da85c:
        R.sub((R.edi >>> 0), 0xffffffff, 32); // 7da85c: cmp edi, -1
        R.ebp = ((R.edi >>> 0)) | 0; // 7da85f: mov ebp, edi
        if (!R.zf) { pc = 0x7da91b; continue; } // 7da861: jne 0x7da91b
        pc = 0x7da867; continue;
      case 0x7da867:
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 7da867: mov ecx, dword ptr [0xae235c]
        R.eax = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 7da86d: mov eax, dword ptr [0xae23b4]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7da872: xor edi, edi
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7da874: test ecx, ecx
        if (R.cLE) { pc = 0x7daa59; continue; } // 7da876: jle 0x7daa59
        pc = 0x7da87c; continue;
      case 0x7da87c:
        R.esi = (((R.eax + 0x38) | 0)) | 0; // 7da87c: lea esi, [eax + 0x38]
        pc = 0x7da87f; continue;
      case 0x7da87f:
        R.edx = (((R.esi + -0x34) | 0)) | 0; // 7da87f: lea edx, [esi - 0x34]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 7da882: test edx, edx
        if (R.zf) { pc = 0x7da8a4; continue; } // 7da884: je 0x7da8a4
        pc = 0x7da886; continue;
      case 0x7da886:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + -0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7da886: mov cl, byte ptr [esi - 0x34]
        R.eax = (((R.esi + -0x34) | 0)) | 0; // 7da889: lea eax, [esi - 0x34]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7da88c: test cl, cl
        if (R.zf) { pc = 0x7da8a4; continue; } // 7da88e: je 0x7da8a4
        pc = 0x7da890; continue;
      case 0x7da890:
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 7da890: lea ecx, [esp + 0x14]
        R.push(0x1a); // 7da894: push 0x1a
        R.push((R.ecx >>> 0)); // 7da896: push ecx
        R.push((R.eax >>> 0)); // 7da897: push eax
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7da898: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7da89d: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7da8a0: test eax, eax
        if (R.zf) { pc = 0x7da8e0; continue; } // 7da8a2: je 0x7da8e0
        pc = 0x7da8a4; continue;
      case 0x7da8a4:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7da8a4: test esi, esi
        if (R.zf) { pc = 0x7da8c1; continue; } // 7da8a6: je 0x7da8c1
        pc = 0x7da8a8; continue;
      case 0x7da8a8:
        R.sub(R.m.u8(((R.esi) | 0) >>> 0), 0x0, 8); // 7da8a8: cmp byte ptr [esi], 0
        if (R.zf) { pc = 0x7da8c1; continue; } // 7da8ab: je 0x7da8c1
        pc = 0x7da8ad; continue;
      case 0x7da8ad:
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 7da8ad: lea edx, [esp + 0x14]
        R.push(0x1a); // 7da8b1: push 0x1a
        R.push((R.edx >>> 0)); // 7da8b3: push edx
        R.push((R.esi >>> 0)); // 7da8b4: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7da8b5: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7da8ba: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7da8bd: test eax, eax
        if (R.zf) { pc = 0x7da8e0; continue; } // 7da8bf: je 0x7da8e0
        pc = 0x7da8c1; continue;
      case 0x7da8c1:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 7da8c1: mov eax, dword ptr [0xae235c]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 7da8c6: inc edi
        R.esi = (R.add((R.esi >>> 0), 0x245, 32)) | 0; // 7da8c7: add esi, 0x245
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 7da8cd: cmp edi, eax
        if (R.cL) { pc = 0x7da87f; continue; } // 7da8cf: jl 0x7da87f
        pc = 0x7da8d1; continue;
      case 0x7da8d1:
        R.edi = (R.pop()) | 0; // 7da8d1: pop edi
        R.esi = (R.pop()) | 0; // 7da8d2: pop esi
        R.ebp = (R.pop()) | 0; // 7da8d3: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7da8d4: mov al, 1
        R.ebx = (R.pop()) | 0; // 7da8d6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2cc, 32)) | 0; // 7da8d7: add esp, 0x2cc
        return R.ret(2); // 7da8dd: ret 8
      case 0x7da8e0:
        R.sub((R.edi >>> 0), 0xffffffff, 32); // 7da8e0: cmp edi, -1
        if (R.zf) { pc = 0x7daa59; continue; } // 7da8e3: je 0x7daa59
        pc = 0x7da8e9; continue;
      case 0x7da8e9:
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 7da8e9: mov ecx, dword ptr [0xae23b4]
        R.eax = (((R.edi + R.edi * 8) | 0)) | 0; // 7da8ef: lea eax, [edi + edi*8]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 7da8f2: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 7da8f5: add eax, edi
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 7da8f7: add ecx, edi
        R.eax = (R.m.u32(((R.ecx + R.eax * 4 + 0x69) | 0) >>> 0)) | 0; // 7da8f9: mov eax, dword ptr [ecx + eax*4 + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7da8fd: test eax, eax
        if (R.zf) { pc = 0x7daa59; continue; } // 7da8ff: je 0x7daa59
        pc = 0x7da905; continue;
      case 0x7da905:
        R.eax = (R.m.u32(((R.eax + 0x38) | 0) >>> 0)) | 0; // 7da905: mov eax, dword ptr [eax + 0x38]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7da908: test eax, eax
        if (R.zf) { pc = 0x7daa59; continue; } // 7da90a: je 0x7daa59
        pc = 0x7da910; continue;
      case 0x7da910:
        R.ebp = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7da910: mov ebp, dword ptr [eax]
        R.sub((R.ebp >>> 0), 0xffffffff, 32); // 7da912: cmp ebp, -1
        if (R.zf) { pc = 0x7daa59; continue; } // 7da915: je 0x7daa59
        pc = 0x7da91b; continue;
      case 0x7da91b:
        R.esi = (R.m.u32(((R.esp + 0x2e4) | 0) >>> 0)) | 0; // 7da91b: mov esi, dword ptr [esp + 0x2e4]
        pc = 0x7da922; continue;
      case 0x7da922:
        R.edx = (((R.esp + 0xdc) | 0)) | 0; // 7da922: lea edx, [esp + 0xdc]
        R.ecx = ((R.ebx >>> 0)) | 0; // 7da929: mov ecx, ebx
        R.push((R.edx >>> 0)); // 7da92b: push edx
        R.push((R.esi >>> 0)); // 7da92c: push esi
        R.call(0x7dab30, { n: 2, thisEcx: false, calleeClean: true }); // 7da92d: call 0x7dab30
        R.eax = (((R.esp + 0xdc) | 0)) | 0; // 7da932: lea eax, [esp + 0xdc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7da939: test eax, eax
        if (R.zf) { pc = 0x7da9c1; continue; } // 7da93b: je 0x7da9c1
        pc = 0x7da941; continue;
      case 0x7da941:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xdc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7da941: mov al, byte ptr [esp + 0xdc]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7da948: test al, al
        if (R.zf) { pc = 0x7da9c1; continue; } // 7da94a: je 0x7da9c1
        pc = 0x7da94c; continue;
      case 0x7da94c:
        R.ecx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 7da94c: mov ecx, dword ptr [0xae2350]
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 7da952: mov eax, dword ptr [0xae23a8]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7da957: xor edi, edi
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7da959: test ecx, ecx
        if (R.cLE) { pc = 0x7da9c1; continue; } // 7da95b: jle 0x7da9c1
        pc = 0x7da95d; continue;
      case 0x7da95d:
        R.esi = (((R.eax + 0x38) | 0)) | 0; // 7da95d: lea esi, [eax + 0x38]
        pc = 0x7da960; continue;
      case 0x7da960:
        R.ecx = (((R.esi + -0x34) | 0)) | 0; // 7da960: lea ecx, [esi - 0x34]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7da963: test ecx, ecx
        if (R.zf) { pc = 0x7da988; continue; } // 7da965: je 0x7da988
        pc = 0x7da967; continue;
      case 0x7da967:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + -0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7da967: mov cl, byte ptr [esi - 0x34]
        R.eax = (((R.esi + -0x34) | 0)) | 0; // 7da96a: lea eax, [esi - 0x34]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7da96d: test cl, cl
        if (R.zf) { pc = 0x7da988; continue; } // 7da96f: je 0x7da988
        pc = 0x7da971; continue;
      case 0x7da971:
        R.edx = (((R.esp + 0xdc) | 0)) | 0; // 7da971: lea edx, [esp + 0xdc]
        R.push(0x1a); // 7da978: push 0x1a
        R.push((R.edx >>> 0)); // 7da97a: push edx
        R.push((R.eax >>> 0)); // 7da97b: push eax
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7da97c: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7da981: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7da984: test eax, eax
        if (R.zf) { pc = 0x7da9ba; continue; } // 7da986: je 0x7da9ba
        pc = 0x7da988; continue;
      case 0x7da988:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7da988: test esi, esi
        if (R.zf) { pc = 0x7da9a8; continue; } // 7da98a: je 0x7da9a8
        pc = 0x7da98c; continue;
      case 0x7da98c:
        R.sub(R.m.u8(((R.esi) | 0) >>> 0), 0x0, 8); // 7da98c: cmp byte ptr [esi], 0
        if (R.zf) { pc = 0x7da9a8; continue; } // 7da98f: je 0x7da9a8
        pc = 0x7da991; continue;
      case 0x7da991:
        R.eax = (((R.esp + 0xdc) | 0)) | 0; // 7da991: lea eax, [esp + 0xdc]
        R.push(0x1a); // 7da998: push 0x1a
        R.push((R.eax >>> 0)); // 7da99a: push eax
        R.push((R.esi >>> 0)); // 7da99b: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7da99c: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7da9a1: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7da9a4: test eax, eax
        if (R.zf) { pc = 0x7da9ba; continue; } // 7da9a6: je 0x7da9ba
        pc = 0x7da9a8; continue;
      case 0x7da9a8:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 7da9a8: mov eax, dword ptr [0xae2350]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 7da9ad: inc edi
        R.esi = (R.add((R.esi >>> 0), 0x122, 32)) | 0; // 7da9ae: add esi, 0x122
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 7da9b4: cmp edi, eax
        if (R.cL) { pc = 0x7da960; continue; } // 7da9b6: jl 0x7da960
        pc = 0x7da9b8; continue;
      case 0x7da9b8:
        pc = 0x7da9c1; continue; // 7da9b8: jmp 0x7da9c1
      case 0x7da9ba:
        R.sub((R.edi >>> 0), 0xffffffff, 32); // 7da9ba: cmp edi, -1
        R.esi = ((R.edi >>> 0)) | 0; // 7da9bd: mov esi, edi
        if (!R.zf) { pc = 0x7da9c7; continue; } // 7da9bf: jne 0x7da9c7
        pc = 0x7da9c1; continue;
      case 0x7da9c1:
        R.esi = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 7da9c1: mov esi, dword ptr [0x9cf2e4]
        pc = 0x7da9c7; continue;
      case 0x7da9c7:
        R.ecx = (((R.esp + 0x278) | 0)) | 0; // 7da9c7: lea ecx, [esp + 0x278]
        R.push(0x64); // 7da9ce: push 0x64
        R.edx = (((R.esp + 0x146) | 0)) | 0; // 7da9d0: lea edx, [esp + 0x146]
        R.push((R.ecx >>> 0)); // 7da9d7: push ecx
        R.push((R.edx >>> 0)); // 7da9d8: push edx
        R.call(0x9466d0, { n: 3, thisEcx: false, calleeClean: false }); // 7da9d9: call 0x9466d0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7da9de: mov al, byte ptr [esp + 0x1d]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7da9e2: mov cl, byte ptr [esp + 0x1e]
        R.m.w8(((R.esp + 0x216) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7da9e6: mov byte ptr [esp + 0x216], al
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7da9ed: mov ax, word ptr [ebx + 8]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7da9f1: add esp, 0xc
        R.m.w16(((R.esp + 0x140) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7da9f4: mov word ptr [esp + 0x140], ax
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7da9fc: inc eax
        R.m.w8(((R.esp + 0x1a5) | 0) >>> 0, 0x0); // 7da9fd: mov byte ptr [esp + 0x1a5], 0
        R.m.w16(((R.ebx + 0x8) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7daa05: mov word ptr [ebx + 8], ax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7daa09: mov al, byte ptr [esp + 0x10]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7daa0d: test al, al
        R.m.w32(((R.esp + 0x20b) | 0) >>> 0, (R.ebp >>> 0)); // 7daa0f: mov dword ptr [esp + 0x20b], ebp
        R.m.w32(((R.esp + 0x20f) | 0) >>> 0, (R.esi >>> 0)); // 7daa16: mov dword ptr [esp + 0x20f], esi
        R.m.w8(((R.esp + 0x213) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7daa1d: mov byte ptr [esp + 0x213], cl
        R.push(0xd4); // 7daa24: push 0xd4
        if (R.zf) { pc = 0x7daa4a; continue; } // 7daa29: je 0x7daa4a
        pc = 0x7daa2b; continue;
      case 0x7daa2b:
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 7daa2b: mov ecx, dword ptr [ebx + 4]
        R.edx = (((R.esp + 0x144) | 0)) | 0; // 7daa2e: lea edx, [esp + 0x144]
        R.push((R.edx >>> 0)); // 7daa35: push edx
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 7daa36: call 0x68d0d0
        R.edi = (R.pop()) | 0; // 7daa3b: pop edi
        R.esi = (R.pop()) | 0; // 7daa3c: pop esi
        R.ebp = (R.pop()) | 0; // 7daa3d: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7daa3e: mov al, 1
        R.ebx = (R.pop()) | 0; // 7daa40: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2cc, 32)) | 0; // 7daa41: add esp, 0x2cc
        return R.ret(2); // 7daa47: ret 8
      case 0x7daa4a:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 7daa4a: mov ecx, dword ptr [ebx]
        R.eax = (((R.esp + 0x144) | 0)) | 0; // 7daa4c: lea eax, [esp + 0x144]
        R.push((R.eax >>> 0)); // 7daa53: push eax
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 7daa54: call 0x68d0d0
        pc = 0x7daa59; continue;
      case 0x7daa59:
        R.edi = (R.pop()) | 0; // 7daa59: pop edi
        R.esi = (R.pop()) | 0; // 7daa5a: pop esi
        R.ebp = (R.pop()) | 0; // 7daa5b: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7daa5c: mov al, 1
        R.ebx = (R.pop()) | 0; // 7daa5e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2cc, 32)) | 0; // 7daa5f: add esp, 0x2cc
        return R.ret(2); // 7daa65: ret 8
      default: throw new Error(`f_7da6e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
