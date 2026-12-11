// 0x7b7490 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53d980=3, 53e990=5, 7aefd0=6tc, 7f9190=2c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7b7490(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7b7490;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7b7490:
        R.esp = (R.sub((R.esp >>> 0), 0xc, 32)) | 0; // 7b7490: sub esp, 0xc
        R.push((R.ebx >>> 0)); // 7b7493: push ebx
        R.push((R.ebp >>> 0)); // 7b7494: push ebp
        R.push((R.esi >>> 0)); // 7b7495: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7b7496: mov esi, ecx
        R.push((R.edi >>> 0)); // 7b7498: push edi
        R.eax = (R.m.u32(((R.esi + 0x180) | 0) >>> 0)) | 0; // 7b7499: mov eax, dword ptr [esi + 0x180]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 7b749f: cmp eax, -1
        if (R.cLE) { pc = 0x7b74fc; continue; } // 7b74a2: jle 0x7b74fc
        pc = 0x7b74a4; continue;
      case 0x7b74a4:
        R.edx = (R.m.u32(((R.esi + 0x17c) | 0) >>> 0)) | 0; // 7b74a4: mov edx, dword ptr [esi + 0x17c]
        R.ecx = (((R.esi + 0x184) | 0)) | 0; // 7b74aa: lea ecx, [esi + 0x184]
        R.push((R.ecx >>> 0)); // 7b74b0: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x178) | 0) >>> 0)) | 0; // 7b74b1: mov ecx, dword ptr [esi + 0x178]
        R.push((R.edx >>> 0)); // 7b74b7: push edx
        R.edx = (R.m.u32(((R.esi + 0x174) | 0) >>> 0)) | 0; // 7b74b8: mov edx, dword ptr [esi + 0x174]
        R.push((R.ecx >>> 0)); // 7b74be: push ecx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7b74bf: lea ecx, [eax + eax*4]
        R.push((R.edx >>> 0)); // 7b74c2: push edx
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 7b74c3: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7b74c6: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 7b74c9: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 7b74ce: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 7b74d1: push ecx
        R.call(0x53e990, { n: 5, thisEcx: false, calleeClean: false }); // 7b74d2: call 0x53e990
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7b74d7: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7b74da: test eax, eax
        if (R.zf) { pc = 0x7b74fc; continue; } // 7b74dc: je 0x7b74fc
        pc = 0x7b74de; continue;
      case 0x7b74de:
        R.eax = (R.m.u32(((R.esi + 0x180) | 0) >>> 0)) | 0; // 7b74de: mov eax, dword ptr [esi + 0x180]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 7b74e4: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7b74ea: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 7b74ed: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 7b74f0: lea eax, [eax + eax*4]
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 7b74f3: lea eax, [ecx + eax*2]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7b74f6: mov dword ptr [esp + 0x10], eax
        pc = 0x7b7508; continue; // 7b74fa: jmp 0x7b7508
      case 0x7b74fc:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 7b74fc: mov dword ptr [esp + 0x10], 0
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7b7504: mov eax, dword ptr [esp + 0x10]
        pc = 0x7b7508; continue;
      case 0x7b7508:
        R.sub(R.m.u8(((R.esi + 0xa) | 0) >>> 0), 0x4, 8); // 7b7508: cmp byte ptr [esi + 0xa], 4
        if (!R.zf) { pc = 0x7b767e; continue; } // 7b750c: jne 0x7b767e
        pc = 0x7b7512; continue;
      case 0x7b7512:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7b7512: test eax, eax
        if (R.zf) { pc = 0x7b767e; continue; } // 7b7514: je 0x7b767e
        pc = 0x7b751a; continue;
      case 0x7b751a:
        R.ebp = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7b751a: mov ebp, dword ptr [esp + 0x20]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7b751e: test ebp, ebp
        if (R.zf) { pc = 0x7b767e; continue; } // 7b7520: je 0x7b767e
        pc = 0x7b7526; continue;
      case 0x7b7526:
        R.eax = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 7b7526: mov eax, dword ptr [eax + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7b7529: test eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 7b752b: mov dword ptr [esp + 0x18], eax
        if (R.zf) { pc = 0x7b767e; continue; } // 7b752f: je 0x7b767e
        pc = 0x7b7535; continue;
      case 0x7b7535:
        R.edx = (((R.esi + 0x19d) | 0)) | 0; // 7b7535: lea edx, [esi + 0x19d]
        R.eax = (((R.esi + 0x199) | 0)) | 0; // 7b753b: lea eax, [esi + 0x199]
        R.push((R.edx >>> 0)); // 7b7541: push edx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 7b7542: mov dword ptr [esp + 0x18], eax
        R.push((R.eax >>> 0)); // 7b7546: push eax
        R.eax = (((R.esi + 0x195) | 0)) | 0; // 7b7547: lea eax, [esi + 0x195]
        R.ecx = (((R.esi + 0x194) | 0)) | 0; // 7b754d: lea ecx, [esi + 0x194]
        R.ebx = (((R.esi + 0x18c) | 0)) | 0; // 7b7553: lea ebx, [esi + 0x18c]
        R.push((R.eax >>> 0)); // 7b7559: push eax
        R.edi = (((R.esi + 0x190) | 0)) | 0; // 7b755a: lea edi, [esi + 0x190]
        R.push((R.ecx >>> 0)); // 7b7560: push ecx
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ecx >>> 0)); // 7b7561: mov dword ptr [esp + 0x30], ecx
        R.push((R.ebx >>> 0)); // 7b7565: push ebx
        R.push((R.edi >>> 0)); // 7b7566: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 7b7567: mov ecx, esi
        R.call(0x7aefd0, { n: 6, thisEcx: true, calleeClean: true }); // 7b7569: call 0x7aefd0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7b756e: test eax, eax
        if (R.zf) { pc = 0x7b7600; continue; } // 7b7570: je 0x7b7600
        pc = 0x7b7576; continue;
      case 0x7b7576:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7b7576: mov eax, dword ptr [edi]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 7b7578: cmp eax, -1
        if (R.cLE) { pc = 0x7b75a2; continue; } // 7b757b: jle 0x7b75a2
        pc = 0x7b757d; continue;
      case 0x7b757d:
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 7b757d: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 7b7583: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 7b7586: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7b7589: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7b758b: add edx, eax
        R.sub(R.m.u32(((R.edx + R.ecx * 4 + 0x53) | 0) >>> 0), (R.ebp >>> 0), 32); // 7b758d: cmp dword ptr [edx + ecx*4 + 0x53], ebp
        if (!R.zf) { pc = 0x7b75a2; continue; } // 7b7591: jne 0x7b75a2
        pc = 0x7b7593; continue;
      case 0x7b7593:
        R.edi = (R.pop()) | 0; // 7b7593: pop edi
        R.esi = (R.pop()) | 0; // 7b7594: pop esi
        R.ebp = (R.pop()) | 0; // 7b7595: pop ebp
        R.eax = (0x1) | 0; // 7b7596: mov eax, 1
        R.ebx = (R.pop()) | 0; // 7b759b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7b759c: add esp, 0xc
        return R.ret(1); // 7b759f: ret 4
      case 0x7b75a2:
        R.ebx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 7b75a2: mov ebx, dword ptr [ebx]
        R.sub((R.ebx >>> 0), 0xffffffff, 32); // 7b75a4: cmp ebx, -1
        if (R.cLE) { pc = 0x7b75bd; continue; } // 7b75a7: jle 0x7b75bd
        pc = 0x7b75a9; continue;
      case 0x7b75a9:
        R.sub(R.m.u32(((R.ebp) | 0) >>> 0), (R.ebx >>> 0), 32); // 7b75a9: cmp dword ptr [ebp], ebx
        if (!R.zf) { pc = 0x7b75bd; continue; } // 7b75ac: jne 0x7b75bd
        pc = 0x7b75ae; continue;
      case 0x7b75ae:
        R.edi = (R.pop()) | 0; // 7b75ae: pop edi
        R.esi = (R.pop()) | 0; // 7b75af: pop esi
        R.ebp = (R.pop()) | 0; // 7b75b0: pop ebp
        R.eax = (0x1) | 0; // 7b75b1: mov eax, 1
        R.ebx = (R.pop()) | 0; // 7b75b6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7b75b7: add esp, 0xc
        return R.ret(1); // 7b75ba: ret 4
      case 0x7b75bd:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7b75bd: mov eax, dword ptr [esp + 0x20]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b75c1: mov al, byte ptr [eax]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 7b75c3: cmp al, 0xff
        if (R.cLE) { pc = 0x7b75db; continue; } // 7b75c5: jle 0x7b75db
        pc = 0x7b75c7; continue;
      case 0x7b75c7:
        R.sub(R.m.u8(((R.ebp + 0x76) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 7b75c7: cmp byte ptr [ebp + 0x76], al
        if (!R.zf) { pc = 0x7b75db; continue; } // 7b75ca: jne 0x7b75db
        pc = 0x7b75cc; continue;
      case 0x7b75cc:
        R.edi = (R.pop()) | 0; // 7b75cc: pop edi
        R.esi = (R.pop()) | 0; // 7b75cd: pop esi
        R.ebp = (R.pop()) | 0; // 7b75ce: pop ebp
        R.eax = (0x1) | 0; // 7b75cf: mov eax, 1
        R.ebx = (R.pop()) | 0; // 7b75d4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7b75d5: add esp, 0xc
        return R.ret(1); // 7b75d8: ret 4
      case 0x7b75db:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7b75db: mov ecx, dword ptr [esp + 0x14]
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), 0x0, 32); // 7b75df: cmp dword ptr [ecx], 0
        if (R.zf) { pc = 0x7b767e; continue; } // 7b75e2: je 0x7b767e
        pc = 0x7b75e8; continue;
      case 0x7b75e8:
        R.sub(R.m.u8(((R.ebp + 0x76) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 7b75e8: cmp byte ptr [ebp + 0x76], al
        if (!R.zf) { pc = 0x7b767e; continue; } // 7b75eb: jne 0x7b767e
        pc = 0x7b75f1; continue;
      case 0x7b75f1:
        R.edi = (R.pop()) | 0; // 7b75f1: pop edi
        R.esi = (R.pop()) | 0; // 7b75f2: pop esi
        R.ebp = (R.pop()) | 0; // 7b75f3: pop ebp
        R.eax = (0x1) | 0; // 7b75f4: mov eax, 1
        R.ebx = (R.pop()) | 0; // 7b75f9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7b75fa: add esp, 0xc
        return R.ret(1); // 7b75fd: ret 4
      case 0x7b7600:
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7b7600: mov esi, dword ptr [esp + 0x18]
        R.ecx = ((R.ecx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 7b7604: mov cl, 2
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 7b7606: mov eax, dword ptr [esi + 0x53]
        R.sub(R.m.u8(((R.eax + 0x7f) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 7b7609: cmp byte ptr [eax + 0x7f], cl
        if (!R.zf) { pc = 0x7b7622; continue; } // 7b760c: jne 0x7b7622
        pc = 0x7b760e; continue;
      case 0x7b760e:
        R.sub(R.m.u8(((R.ebp + 0x7f) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 7b760e: cmp byte ptr [ebp + 0x7f], cl
        if (!R.zf) { pc = 0x7b7622; continue; } // 7b7611: jne 0x7b7622
        pc = 0x7b7613; continue;
      case 0x7b7613:
        R.edi = (R.pop()) | 0; // 7b7613: pop edi
        R.esi = (R.pop()) | 0; // 7b7614: pop esi
        R.ebp = (R.pop()) | 0; // 7b7615: pop ebp
        R.eax = (0x1) | 0; // 7b7616: mov eax, 1
        R.ebx = (R.pop()) | 0; // 7b761b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7b761c: add esp, 0xc
        return R.ret(1); // 7b761f: ret 4
      case 0x7b7622:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x76) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b7622: mov dl, byte ptr [eax + 0x76]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x76) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7b7625: mov al, byte ptr [ebp + 0x76]
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 7b7628: cmp dl, al
        if (!R.zf) { pc = 0x7b763b; continue; } // 7b762a: jne 0x7b763b
        pc = 0x7b762c; continue;
      case 0x7b762c:
        R.edi = (R.pop()) | 0; // 7b762c: pop edi
        R.esi = (R.pop()) | 0; // 7b762d: pop esi
        R.ebp = (R.pop()) | 0; // 7b762e: pop ebp
        R.eax = (0x1) | 0; // 7b762f: mov eax, 1
        R.ebx = (R.pop()) | 0; // 7b7634: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7b7635: add esp, 0xc
        return R.ret(1); // 7b7638: ret 4
      case 0x7b763b:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7b763b: mov eax, dword ptr [esp + 0x10]
        R.push(0x1); // 7b763f: push 1
        R.push((R.ebp >>> 0)); // 7b7641: push ebp
        R.push((R.eax >>> 0)); // 7b7642: push eax
        R.call(0x53d980, { n: 3, thisEcx: false, calleeClean: false }); // 7b7643: call 0x53d980
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7b7648: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7b764b: test eax, eax
        if (!R.zf) { pc = 0x7b765e; continue; } // 7b764d: jne 0x7b765e
        pc = 0x7b764f; continue;
      case 0x7b764f:
        R.edi = (R.pop()) | 0; // 7b764f: pop edi
        R.esi = (R.pop()) | 0; // 7b7650: pop esi
        R.ebp = (R.pop()) | 0; // 7b7651: pop ebp
        R.eax = (0x1) | 0; // 7b7652: mov eax, 1
        R.ebx = (R.pop()) | 0; // 7b7657: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7b7658: add esp, 0xc
        return R.ret(1); // 7b765b: ret 4
      case 0x7b765e:
        R.ecx = (R.m.u32(((0xb74448) | 0) >>> 0)) | 0; // 7b765e: mov ecx, dword ptr [0xb74448]
        R.push((R.esi >>> 0)); // 7b7664: push esi
        R.push((R.ebp >>> 0)); // 7b7665: push ebp
        R.call(0x7f9190, { n: 2, thisEcx: false, calleeClean: true }); // 7b7666: call 0x7f9190
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7b766b: test eax, eax
        if (R.zf) { pc = 0x7b767e; continue; } // 7b766d: je 0x7b767e
        pc = 0x7b766f; continue;
      case 0x7b766f:
        R.edi = (R.pop()) | 0; // 7b766f: pop edi
        R.esi = (R.pop()) | 0; // 7b7670: pop esi
        R.ebp = (R.pop()) | 0; // 7b7671: pop ebp
        R.eax = (0x1) | 0; // 7b7672: mov eax, 1
        R.ebx = (R.pop()) | 0; // 7b7677: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7b7678: add esp, 0xc
        return R.ret(1); // 7b767b: ret 4
      case 0x7b767e:
        R.edi = (R.pop()) | 0; // 7b767e: pop edi
        R.esi = (R.pop()) | 0; // 7b767f: pop esi
        R.ebp = (R.pop()) | 0; // 7b7680: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7b7681: xor eax, eax
        R.ebx = (R.pop()) | 0; // 7b7683: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7b7684: add esp, 0xc
        return R.ret(1); // 7b7687: ret 4
      default: throw new Error(`f_7b7490: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
