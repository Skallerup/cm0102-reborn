// 0x5b5290 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5b5290(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5b5290;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5b5290:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 5b5290: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 5b5296: push ebx
        R.push((R.esi >>> 0)); // 5b5297: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 5b5298: mov esi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5b529a: xor ebx, ebx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x20c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b529c: mov cl, byte ptr [esp + 0x20c]
        R.push((R.edi >>> 0)); // 5b52a3: push edi
        R.sub(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 5b52a4: cmp cl, bl
        if (R.cL) { pc = 0x5b5753; continue; } // 5b52a6: jl 0x5b5753
        pc = 0x5b52ac; continue;
      case 0x5b52ac:
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 5b52ac: cmp cl, 0xa
        if (!R.cLE) { pc = 0x5b5753; continue; } // 5b52af: jg 0x5b5753
        pc = 0x5b52b5; continue;
      case 0x5b52b5:
        R.eax = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 5b52b5: mov eax, dword ptr [esp + 0x218]
        R.edx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 5b52bc: mov edx, dword ptr [esp + 0x214]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5b52c3: cmp eax, ebx
        if (!R.cLE) { pc = 0x5b54e4; continue; } // 5b52c5: jg 0x5b54e4
        pc = 0x5b52cb; continue;
      case 0x5b52cb:
        if (R.cL) { pc = 0x5b52d9; continue; } // 5b52cb: jl 0x5b52d9
        pc = 0x5b52cd; continue;
      case 0x5b52cd:
        R.sub((R.edx >>> 0), 0x40000, 32); // 5b52cd: cmp edx, 0x40000
        if (!R.cBE) { pc = 0x5b54e4; continue; } // 5b52d3: ja 0x5b54e4
        pc = 0x5b52d9; continue;
      case 0x5b52d9:
        R.sub((R.edx >>> 0), 0x40000, 32); // 5b52d9: cmp edx, 0x40000
        if (!R.zf) { pc = 0x5b52e9; continue; } // 5b52df: jne 0x5b52e9
        pc = 0x5b52e1; continue;
      case 0x5b52e1:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5b52e1: cmp eax, ebx
        if (R.zf) { pc = 0x5b56b1; continue; } // 5b52e3: je 0x5b56b1
        pc = 0x5b52e9; continue;
      case 0x5b52e9:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5b52e9: cmp eax, ebx
        if (!R.cLE) { pc = 0x5b5493; continue; } // 5b52eb: jg 0x5b5493
        pc = 0x5b52f1; continue;
      case 0x5b52f1:
        if (R.cL) { pc = 0x5b52ff; continue; } // 5b52f1: jl 0x5b52ff
        pc = 0x5b52f3; continue;
      case 0x5b52f3:
        R.sub((R.edx >>> 0), 0x200, 32); // 5b52f3: cmp edx, 0x200
        if (!R.cBE) { pc = 0x5b5406; continue; } // 5b52f9: ja 0x5b5406
        pc = 0x5b52ff; continue;
      case 0x5b52ff:
        R.sub((R.edx >>> 0), 0x200, 32); // 5b52ff: cmp edx, 0x200
        if (!R.zf) { pc = 0x5b530f; continue; } // 5b5305: jne 0x5b530f
        pc = 0x5b5307; continue;
      case 0x5b5307:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5b5307: cmp eax, ebx
        if (R.zf) { pc = 0x5b5462; continue; } // 5b5309: je 0x5b5462
        pc = 0x5b530f; continue;
      case 0x5b530f:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5b530f: cmp eax, ebx
        if (!R.cLE) { pc = 0x5b53c4; continue; } // 5b5311: jg 0x5b53c4
        pc = 0x5b5317; continue;
      case 0x5b5317:
        if (R.cL) { pc = 0x5b5322; continue; } // 5b5317: jl 0x5b5322
        pc = 0x5b5319; continue;
      case 0x5b5319:
        R.sub((R.edx >>> 0), 0x20, 32); // 5b5319: cmp edx, 0x20
        if (!R.cBE) { pc = 0x5b53c4; continue; } // 5b531c: ja 0x5b53c4
        pc = 0x5b5322; continue;
      case 0x5b5322:
        R.sub((R.edx >>> 0), 0x20, 32); // 5b5322: cmp edx, 0x20
        if (!R.zf) { pc = 0x5b532f; continue; } // 5b5325: jne 0x5b532f
        pc = 0x5b5327; continue;
      case 0x5b5327:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5b5327: cmp eax, ebx
        if (R.zf) { pc = 0x5b53ed; continue; } // 5b5329: je 0x5b53ed
        pc = 0x5b532f; continue;
      case 0x5b532f:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5b532f: cmp eax, ebx
        if (!R.cLE) { pc = 0x5b5372; continue; } // 5b5331: jg 0x5b5372
        pc = 0x5b5333; continue;
      case 0x5b5333:
        if (R.cL) { pc = 0x5b533a; continue; } // 5b5333: jl 0x5b533a
        pc = 0x5b5335; continue;
      case 0x5b5335:
        R.sub((R.edx >>> 0), 0x8, 32); // 5b5335: cmp edx, 8
        if (!R.cBE) { pc = 0x5b5372; continue; } // 5b5338: ja 0x5b5372
        pc = 0x5b533a; continue;
      case 0x5b533a:
        R.sub((R.edx >>> 0), 0x8, 32); // 5b533a: cmp edx, 8
        if (!R.zf) { pc = 0x5b5343; continue; } // 5b533d: jne 0x5b5343
        pc = 0x5b533f; continue;
      case 0x5b533f:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5b533f: cmp eax, ebx
        if (R.zf) { pc = 0x5b5383; continue; } // 5b5341: je 0x5b5383
        pc = 0x5b5343; continue;
      case 0x5b5343:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5b5343: cmp eax, ebx
        if (R.cL) { pc = 0x5b56e8; continue; } // 5b5345: jl 0x5b56e8
        pc = 0x5b534b; continue;
      case 0x5b534b:
        if (!R.cLE) { pc = 0x5b5355; continue; } // 5b534b: jg 0x5b5355
        pc = 0x5b534d; continue;
      case 0x5b534d:
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 5b534d: cmp edx, ebx
        if (R.cBE) { pc = 0x5b56e8; continue; } // 5b534f: jbe 0x5b56e8
        pc = 0x5b5355; continue;
      case 0x5b5355:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5b5355: cmp eax, ebx
        if (R.cL) { pc = 0x5b5383; continue; } // 5b5357: jl 0x5b5383
        pc = 0x5b5359; continue;
      case 0x5b5359:
        if (!R.cLE) { pc = 0x5b5360; continue; } // 5b5359: jg 0x5b5360
        pc = 0x5b535b; continue;
      case 0x5b535b:
        R.sub((R.edx >>> 0), 0x2, 32); // 5b535b: cmp edx, 2
        if (R.cBE) { pc = 0x5b5383; continue; } // 5b535e: jbe 0x5b5383
        pc = 0x5b5360; continue;
      case 0x5b5360:
        R.sub((R.edx >>> 0), 0x4, 32); // 5b5360: cmp edx, 4
        if (!R.zf) { pc = 0x5b56e8; continue; } // 5b5363: jne 0x5b56e8
        pc = 0x5b5369; continue;
      case 0x5b5369:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5b5369: cmp eax, ebx
        if (R.zf) { pc = 0x5b5383; continue; } // 5b536b: je 0x5b5383
        pc = 0x5b536d; continue;
      case 0x5b536d:
        pc = 0x5b56e8; continue; // 5b536d: jmp 0x5b56e8
      case 0x5b5372:
        R.sub((R.edx >>> 0), 0x10, 32); // 5b5372: cmp edx, 0x10
        if (!R.zf) { pc = 0x5b56e8; continue; } // 5b5375: jne 0x5b56e8
        pc = 0x5b537b; continue;
      case 0x5b537b:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5b537b: cmp eax, ebx
        if (!R.zf) { pc = 0x5b56e8; continue; } // 5b537d: jne 0x5b56e8
        pc = 0x5b5383; continue;
      case 0x5b5383:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b5383: movsx ecx, cl
        R.edi = (R.m.u32(((R.esi + R.ecx * 8 + 0x188b) | 0) >>> 0)) | 0; // 5b5386: mov edi, dword ptr [esi + ecx*8 + 0x188b]
        R.ecx = (((R.esi + R.ecx * 8 + 0x188b) | 0)) | 0; // 5b538d: lea ecx, [esi + ecx*8 + 0x188b]
        R.edi = (R.logic((R.edi >>> 0) & 0xffffffe0, 32)) | 0; // 5b5394: and edi, 0xffffffe0
        pc = 0x5b5397; continue;
      case 0x5b5397:
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edi >>> 0)); // 5b5397: mov dword ptr [ecx], edi
        R.edi = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 5b5399: mov edi, dword ptr [ecx + 4]
        pc = 0x5b539c; continue;
      case 0x5b539c:
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.edi >>> 0)); // 5b539c: mov dword ptr [ecx + 4], edi
        R.edi = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5b539f: mov edi, dword ptr [ecx]
        R.edi = (R.logic((R.edi >>> 0) | (R.edx >>> 0), 32)) | 0; // 5b53a1: or edi, edx
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edi >>> 0)); // 5b53a3: mov dword ptr [ecx], edi
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 5b53a5: mov edx, dword ptr [ecx + 4]
        R.edx = (R.logic((R.edx >>> 0) | (R.eax >>> 0), 32)) | 0; // 5b53a8: or edx, eax
        R.edi = (R.pop()) | 0; // 5b53aa: pop edi
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 5b53ab: mov dword ptr [ecx + 4], edx
        R.m.w32(((R.esi + 0x187f) | 0) >>> 0, (R.ebx >>> 0)); // 5b53ae: mov dword ptr [esi + 0x187f], ebx
        R.esi = (R.pop()) | 0; // 5b53b4: pop esi
        R.eax = (0x1) | 0; // 5b53b5: mov eax, 1
        R.ebx = (R.pop()) | 0; // 5b53ba: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5b53bb: add esp, 0x200
        return R.ret(3); // 5b53c1: ret 0xc
      case 0x5b53c4:
        R.sub((R.edx >>> 0), 0x40, 32); // 5b53c4: cmp edx, 0x40
        if (!R.zf) { pc = 0x5b53cd; continue; } // 5b53c7: jne 0x5b53cd
        pc = 0x5b53c9; continue;
      case 0x5b53c9:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5b53c9: cmp eax, ebx
        if (R.zf) { pc = 0x5b53ed; continue; } // 5b53cb: je 0x5b53ed
        pc = 0x5b53cd; continue;
      case 0x5b53cd:
        R.sub((R.edx >>> 0), 0x80, 32); // 5b53cd: cmp edx, 0x80
        if (!R.zf) { pc = 0x5b53d9; continue; } // 5b53d3: jne 0x5b53d9
        pc = 0x5b53d5; continue;
      case 0x5b53d5:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5b53d5: cmp eax, ebx
        if (R.zf) { pc = 0x5b53ed; continue; } // 5b53d7: je 0x5b53ed
        pc = 0x5b53d9; continue;
      case 0x5b53d9:
        R.sub((R.edx >>> 0), 0x100, 32); // 5b53d9: cmp edx, 0x100
        if (!R.zf) { pc = 0x5b56e8; continue; } // 5b53df: jne 0x5b56e8
        pc = 0x5b53e5; continue;
      case 0x5b53e5:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5b53e5: cmp eax, ebx
        if (!R.zf) { pc = 0x5b56e8; continue; } // 5b53e7: jne 0x5b56e8
        pc = 0x5b53ed; continue;
      case 0x5b53ed:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b53ed: movsx ecx, cl
        R.edi = (R.m.u32(((R.esi + R.ecx * 8 + 0x188b) | 0) >>> 0)) | 0; // 5b53f0: mov edi, dword ptr [esi + ecx*8 + 0x188b]
        R.ecx = (((R.esi + R.ecx * 8 + 0x188b) | 0)) | 0; // 5b53f7: lea ecx, [esi + ecx*8 + 0x188b]
        R.edi = (R.logic((R.edi >>> 0) & 0xfffffe1f, 32)) | 0; // 5b53fe: and edi, 0xfffffe1f
        pc = 0x5b5397; continue; // 5b5404: jmp 0x5b5397
      case 0x5b5406:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5b5406: cmp eax, ebx
        if (!R.cLE) { pc = 0x5b5493; continue; } // 5b5408: jg 0x5b5493
        pc = 0x5b540e; continue;
      case 0x5b540e:
        if (R.cL) { pc = 0x5b5418; continue; } // 5b540e: jl 0x5b5418
        pc = 0x5b5410; continue;
      case 0x5b5410:
        R.sub((R.edx >>> 0), 0x4000, 32); // 5b5410: cmp edx, 0x4000
        if (!R.cBE) { pc = 0x5b5493; continue; } // 5b5416: ja 0x5b5493
        pc = 0x5b5418; continue;
      case 0x5b5418:
        R.sub((R.edx >>> 0), 0x4000, 32); // 5b5418: cmp edx, 0x4000
        if (!R.zf) { pc = 0x5b5428; continue; } // 5b541e: jne 0x5b5428
        pc = 0x5b5420; continue;
      case 0x5b5420:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5b5420: cmp eax, ebx
        if (R.zf) { pc = 0x5b54c8; continue; } // 5b5422: je 0x5b54c8
        pc = 0x5b5428; continue;
      case 0x5b5428:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5b5428: cmp eax, ebx
        if (!R.cLE) { pc = 0x5b547e; continue; } // 5b542a: jg 0x5b547e
        pc = 0x5b542c; continue;
      case 0x5b542c:
        if (R.cL) { pc = 0x5b5436; continue; } // 5b542c: jl 0x5b5436
        pc = 0x5b542e; continue;
      case 0x5b542e:
        R.sub((R.edx >>> 0), 0x1000, 32); // 5b542e: cmp edx, 0x1000
        if (!R.cBE) { pc = 0x5b547e; continue; } // 5b5434: ja 0x5b547e
        pc = 0x5b5436; continue;
      case 0x5b5436:
        R.sub((R.edx >>> 0), 0x1000, 32); // 5b5436: cmp edx, 0x1000
        if (!R.zf) { pc = 0x5b5442; continue; } // 5b543c: jne 0x5b5442
        pc = 0x5b543e; continue;
      case 0x5b543e:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5b543e: cmp eax, ebx
        if (R.zf) { pc = 0x5b5462; continue; } // 5b5440: je 0x5b5462
        pc = 0x5b5442; continue;
      case 0x5b5442:
        R.sub((R.edx >>> 0), 0x400, 32); // 5b5442: cmp edx, 0x400
        if (!R.zf) { pc = 0x5b544e; continue; } // 5b5448: jne 0x5b544e
        pc = 0x5b544a; continue;
      case 0x5b544a:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5b544a: cmp eax, ebx
        if (R.zf) { pc = 0x5b5462; continue; } // 5b544c: je 0x5b5462
        pc = 0x5b544e; continue;
      case 0x5b544e:
        R.sub((R.edx >>> 0), 0x800, 32); // 5b544e: cmp edx, 0x800
        if (!R.zf) { pc = 0x5b56e8; continue; } // 5b5454: jne 0x5b56e8
        pc = 0x5b545a; continue;
      case 0x5b545a:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5b545a: cmp eax, ebx
        if (!R.zf) { pc = 0x5b56e8; continue; } // 5b545c: jne 0x5b56e8
        pc = 0x5b5462; continue;
      case 0x5b5462:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b5462: movsx ecx, cl
        R.edi = (R.m.u32(((R.esi + R.ecx * 8 + 0x188b) | 0) >>> 0)) | 0; // 5b5465: mov edi, dword ptr [esi + ecx*8 + 0x188b]
        R.ecx = (((R.esi + R.ecx * 8 + 0x188b) | 0)) | 0; // 5b546c: lea ecx, [esi + ecx*8 + 0x188b]
        R.edi = (R.logic((R.edi >>> 0) & 0xffffe1ff, 32)) | 0; // 5b5473: and edi, 0xffffe1ff
        pc = 0x5b5397; continue; // 5b5479: jmp 0x5b5397
      case 0x5b547e:
        R.sub((R.edx >>> 0), 0x2000, 32); // 5b547e: cmp edx, 0x2000
        if (!R.zf) { pc = 0x5b56e8; continue; } // 5b5484: jne 0x5b56e8
        pc = 0x5b548a; continue;
      case 0x5b548a:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5b548a: cmp eax, ebx
        if (R.zf) { pc = 0x5b54c8; continue; } // 5b548c: je 0x5b54c8
        pc = 0x5b548e; continue;
      case 0x5b548e:
        pc = 0x5b56e8; continue; // 5b548e: jmp 0x5b56e8
      case 0x5b5493:
        R.sub((R.edx >>> 0), 0x8000, 32); // 5b5493: cmp edx, 0x8000
        if (!R.zf) { pc = 0x5b549f; continue; } // 5b5499: jne 0x5b549f
        pc = 0x5b549b; continue;
      case 0x5b549b:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5b549b: cmp eax, ebx
        if (R.zf) { pc = 0x5b54c8; continue; } // 5b549d: je 0x5b54c8
        pc = 0x5b549f; continue;
      case 0x5b549f:
        R.sub((R.edx >>> 0), 0x10000, 32); // 5b549f: cmp edx, 0x10000
        if (!R.zf) { pc = 0x5b54af; continue; } // 5b54a5: jne 0x5b54af
        pc = 0x5b54a7; continue;
      case 0x5b54a7:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5b54a7: cmp eax, ebx
        if (R.zf) { pc = 0x5b5689; continue; } // 5b54a9: je 0x5b5689
        pc = 0x5b54af; continue;
      case 0x5b54af:
        R.sub((R.edx >>> 0), 0x20000, 32); // 5b54af: cmp edx, 0x20000
        if (!R.zf) { pc = 0x5b56e8; continue; } // 5b54b5: jne 0x5b56e8
        pc = 0x5b54bb; continue;
      case 0x5b54bb:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5b54bb: cmp eax, ebx
        if (R.zf) { pc = 0x5b5689; continue; } // 5b54bd: je 0x5b5689
        pc = 0x5b54c3; continue;
      case 0x5b54c3:
        pc = 0x5b56e8; continue; // 5b54c3: jmp 0x5b56e8
      case 0x5b54c8:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b54c8: movsx ecx, cl
        R.edi = (R.m.u32(((R.esi + R.ecx * 8 + 0x188b) | 0) >>> 0)) | 0; // 5b54cb: mov edi, dword ptr [esi + ecx*8 + 0x188b]
        R.ecx = (((R.esi + R.ecx * 8 + 0x188b) | 0)) | 0; // 5b54d2: lea ecx, [esi + ecx*8 + 0x188b]
        R.edi = (R.logic((R.edi >>> 0) & 0xffff1fff, 32)) | 0; // 5b54d9: and edi, 0xffff1fff
        pc = 0x5b5397; continue; // 5b54df: jmp 0x5b5397
      case 0x5b54e4:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5b54e4: cmp eax, ebx
        if (!R.cLE) { pc = 0x5b561b; continue; } // 5b54e6: jg 0x5b561b
        pc = 0x5b54ec; continue;
      case 0x5b54ec:
        if (R.cL) { pc = 0x5b54fa; continue; } // 5b54ec: jl 0x5b54fa
        pc = 0x5b54ee; continue;
      case 0x5b54ee:
        R.sub((R.edx >>> 0), 0x8000000, 32); // 5b54ee: cmp edx, 0x8000000
        if (!R.cBE) { pc = 0x5b561b; continue; } // 5b54f4: ja 0x5b561b
        pc = 0x5b54fa; continue;
      case 0x5b54fa:
        R.sub((R.edx >>> 0), 0x8000000, 32); // 5b54fa: cmp edx, 0x8000000
        if (!R.zf) { pc = 0x5b550a; continue; } // 5b5500: jne 0x5b550a
        pc = 0x5b5502; continue;
      case 0x5b5502:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5b5502: cmp eax, ebx
        if (R.zf) { pc = 0x5b55ff; continue; } // 5b5504: je 0x5b55ff
        pc = 0x5b550a; continue;
      case 0x5b550a:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5b550a: cmp eax, ebx
        if (!R.cLE) { pc = 0x5b55b6; continue; } // 5b550c: jg 0x5b55b6
        pc = 0x5b5512; continue;
      case 0x5b5512:
        if (R.cL) { pc = 0x5b5520; continue; } // 5b5512: jl 0x5b5520
        pc = 0x5b5514; continue;
      case 0x5b5514:
        R.sub((R.edx >>> 0), 0x800000, 32); // 5b5514: cmp edx, 0x800000
        if (!R.cBE) { pc = 0x5b55b6; continue; } // 5b551a: ja 0x5b55b6
        pc = 0x5b5520; continue;
      case 0x5b5520:
        R.sub((R.edx >>> 0), 0x800000, 32); // 5b5520: cmp edx, 0x800000
        if (!R.zf) { pc = 0x5b552c; continue; } // 5b5526: jne 0x5b552c
        pc = 0x5b5528; continue;
      case 0x5b5528:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5b5528: cmp eax, ebx
        if (R.zf) { pc = 0x5b559a; continue; } // 5b552a: je 0x5b559a
        pc = 0x5b552c; continue;
      case 0x5b552c:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5b552c: cmp eax, ebx
        if (!R.cLE) { pc = 0x5b5586; continue; } // 5b552e: jg 0x5b5586
        pc = 0x5b5530; continue;
      case 0x5b5530:
        if (R.cL) { pc = 0x5b553a; continue; } // 5b5530: jl 0x5b553a
        pc = 0x5b5532; continue;
      case 0x5b5532:
        R.sub((R.edx >>> 0), 0x200000, 32); // 5b5532: cmp edx, 0x200000
        if (!R.cBE) { pc = 0x5b5586; continue; } // 5b5538: ja 0x5b5586
        pc = 0x5b553a; continue;
      case 0x5b553a:
        R.sub((R.edx >>> 0), 0x200000, 32); // 5b553a: cmp edx, 0x200000
        if (!R.zf) { pc = 0x5b5546; continue; } // 5b5540: jne 0x5b5546
        pc = 0x5b5542; continue;
      case 0x5b5542:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5b5542: cmp eax, ebx
        if (R.zf) { pc = 0x5b556a; continue; } // 5b5544: je 0x5b556a
        pc = 0x5b5546; continue;
      case 0x5b5546:
        R.sub((R.edx >>> 0), 0x80000, 32); // 5b5546: cmp edx, 0x80000
        if (!R.zf) { pc = 0x5b5556; continue; } // 5b554c: jne 0x5b5556
        pc = 0x5b554e; continue;
      case 0x5b554e:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5b554e: cmp eax, ebx
        if (R.zf) { pc = 0x5b56b1; continue; } // 5b5550: je 0x5b56b1
        pc = 0x5b5556; continue;
      case 0x5b5556:
        R.sub((R.edx >>> 0), 0x100000, 32); // 5b5556: cmp edx, 0x100000
        if (!R.zf) { pc = 0x5b56e8; continue; } // 5b555c: jne 0x5b56e8
        pc = 0x5b5562; continue;
      case 0x5b5562:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5b5562: cmp eax, ebx
        if (!R.zf) { pc = 0x5b56e8; continue; } // 5b5564: jne 0x5b56e8
        pc = 0x5b556a; continue;
      case 0x5b556a:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b556a: movsx ecx, cl
        R.edi = (R.m.u32(((R.esi + R.ecx * 8 + 0x188b) | 0) >>> 0)) | 0; // 5b556d: mov edi, dword ptr [esi + ecx*8 + 0x188b]
        R.ecx = (((R.esi + R.ecx * 8 + 0x188b) | 0)) | 0; // 5b5574: lea ecx, [esi + ecx*8 + 0x188b]
        R.edi = (R.logic((R.edi >>> 0) & 0xffcfffff, 32)) | 0; // 5b557b: and edi, 0xffcfffff
        pc = 0x5b5397; continue; // 5b5581: jmp 0x5b5397
      case 0x5b5586:
        R.sub((R.edx >>> 0), 0x400000, 32); // 5b5586: cmp edx, 0x400000
        if (!R.zf) { pc = 0x5b56e8; continue; } // 5b558c: jne 0x5b56e8
        pc = 0x5b5592; continue;
      case 0x5b5592:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5b5592: cmp eax, ebx
        if (!R.zf) { pc = 0x5b56e8; continue; } // 5b5594: jne 0x5b56e8
        pc = 0x5b559a; continue;
      case 0x5b559a:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b559a: movsx ecx, cl
        R.edi = (R.m.u32(((R.esi + R.ecx * 8 + 0x188b) | 0) >>> 0)) | 0; // 5b559d: mov edi, dword ptr [esi + ecx*8 + 0x188b]
        R.ecx = (((R.esi + R.ecx * 8 + 0x188b) | 0)) | 0; // 5b55a4: lea ecx, [esi + ecx*8 + 0x188b]
        R.edi = (R.logic((R.edi >>> 0) & 0xff3fffff, 32)) | 0; // 5b55ab: and edi, 0xff3fffff
        pc = 0x5b5397; continue; // 5b55b1: jmp 0x5b5397
      case 0x5b55b6:
        R.sub((R.edx >>> 0), 0x1000000, 32); // 5b55b6: cmp edx, 0x1000000
        if (!R.zf) { pc = 0x5b55c2; continue; } // 5b55bc: jne 0x5b55c2
        pc = 0x5b55be; continue;
      case 0x5b55be:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5b55be: cmp eax, ebx
        if (R.zf) { pc = 0x5b55e3; continue; } // 5b55c0: je 0x5b55e3
        pc = 0x5b55c2; continue;
      case 0x5b55c2:
        R.sub((R.edx >>> 0), 0x2000000, 32); // 5b55c2: cmp edx, 0x2000000
        if (!R.zf) { pc = 0x5b55ce; continue; } // 5b55c8: jne 0x5b55ce
        pc = 0x5b55ca; continue;
      case 0x5b55ca:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5b55ca: cmp eax, ebx
        if (R.zf) { pc = 0x5b55e3; continue; } // 5b55cc: je 0x5b55e3
        pc = 0x5b55ce; continue;
      case 0x5b55ce:
        R.sub((R.edx >>> 0), 0x4000000, 32); // 5b55ce: cmp edx, 0x4000000
        if (!R.zf) { pc = 0x5b56e8; continue; } // 5b55d4: jne 0x5b56e8
        pc = 0x5b55da; continue;
      case 0x5b55da:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5b55da: cmp eax, ebx
        if (R.zf) { pc = 0x5b55ff; continue; } // 5b55dc: je 0x5b55ff
        pc = 0x5b55de; continue;
      case 0x5b55de:
        pc = 0x5b56e8; continue; // 5b55de: jmp 0x5b56e8
      case 0x5b55e3:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b55e3: movsx ecx, cl
        R.edi = (R.m.u32(((R.esi + R.ecx * 8 + 0x188b) | 0) >>> 0)) | 0; // 5b55e6: mov edi, dword ptr [esi + ecx*8 + 0x188b]
        R.ecx = (((R.esi + R.ecx * 8 + 0x188b) | 0)) | 0; // 5b55ed: lea ecx, [esi + ecx*8 + 0x188b]
        R.edi = (R.logic((R.edi >>> 0) & 0xfcffffff, 32)) | 0; // 5b55f4: and edi, 0xfcffffff
        pc = 0x5b5397; continue; // 5b55fa: jmp 0x5b5397
      case 0x5b55ff:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b55ff: movsx ecx, cl
        R.edi = (R.m.u32(((R.esi + R.ecx * 8 + 0x188b) | 0) >>> 0)) | 0; // 5b5602: mov edi, dword ptr [esi + ecx*8 + 0x188b]
        R.ecx = (((R.esi + R.ecx * 8 + 0x188b) | 0)) | 0; // 5b5609: lea ecx, [esi + ecx*8 + 0x188b]
        R.edi = (R.logic((R.edi >>> 0) & 0xf3ffffff, 32)) | 0; // 5b5610: and edi, 0xf3ffffff
        pc = 0x5b5397; continue; // 5b5616: jmp 0x5b5397
      case 0x5b561b:
        R.sub((R.eax >>> 0), 0x1, 32); // 5b561b: cmp eax, 1
        if (!R.cLE) { pc = 0x5b56cd; continue; } // 5b561e: jg 0x5b56cd
        pc = 0x5b5624; continue;
      case 0x5b5624:
        if (R.cL) { pc = 0x5b562e; continue; } // 5b5624: jl 0x5b562e
        pc = 0x5b5626; continue;
      case 0x5b5626:
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 5b5626: cmp edx, ebx
        if (!R.cBE) { pc = 0x5b56e8; continue; } // 5b5628: ja 0x5b56e8
        pc = 0x5b562e; continue;
      case 0x5b562e:
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 5b562e: cmp edx, ebx
        if (!R.zf) { pc = 0x5b563b; continue; } // 5b5630: jne 0x5b563b
        pc = 0x5b5632; continue;
      case 0x5b5632:
        R.sub((R.eax >>> 0), 0x1, 32); // 5b5632: cmp eax, 1
        if (R.zf) { pc = 0x5b5735; continue; } // 5b5635: je 0x5b5735
        pc = 0x5b563b; continue;
      case 0x5b563b:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5b563b: cmp eax, ebx
        if (!R.cLE) { pc = 0x5b56a5; continue; } // 5b563d: jg 0x5b56a5
        pc = 0x5b563f; continue;
      case 0x5b563f:
        if (R.cL) { pc = 0x5b5649; continue; } // 5b563f: jl 0x5b5649
        pc = 0x5b5641; continue;
      case 0x5b5641:
        R.sub((R.edx >>> 0), 0x40000000, 32); // 5b5641: cmp edx, 0x40000000
        if (!R.cBE) { pc = 0x5b56a5; continue; } // 5b5647: ja 0x5b56a5
        pc = 0x5b5649; continue;
      case 0x5b5649:
        R.sub((R.edx >>> 0), 0x40000000, 32); // 5b5649: cmp edx, 0x40000000
        if (!R.zf) { pc = 0x5b5655; continue; } // 5b564f: jne 0x5b5655
        pc = 0x5b5651; continue;
      case 0x5b5651:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5b5651: cmp eax, ebx
        if (R.zf) { pc = 0x5b5689; continue; } // 5b5653: je 0x5b5689
        pc = 0x5b5655; continue;
      case 0x5b5655:
        R.sub((R.edx >>> 0), 0x10000000, 32); // 5b5655: cmp edx, 0x10000000
        if (!R.zf) { pc = 0x5b5661; continue; } // 5b565b: jne 0x5b5661
        pc = 0x5b565d; continue;
      case 0x5b565d:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5b565d: cmp eax, ebx
        if (R.zf) { pc = 0x5b566d; continue; } // 5b565f: je 0x5b566d
        pc = 0x5b5661; continue;
      case 0x5b5661:
        R.sub((R.edx >>> 0), 0x20000000, 32); // 5b5661: cmp edx, 0x20000000
        if (!R.zf) { pc = 0x5b56e8; continue; } // 5b5667: jne 0x5b56e8
        pc = 0x5b5669; continue;
      case 0x5b5669:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5b5669: cmp eax, ebx
        if (!R.zf) { pc = 0x5b56e8; continue; } // 5b566b: jne 0x5b56e8
        pc = 0x5b566d; continue;
      case 0x5b566d:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b566d: movsx ecx, cl
        R.edi = (R.m.u32(((R.esi + R.ecx * 8 + 0x188b) | 0) >>> 0)) | 0; // 5b5670: mov edi, dword ptr [esi + ecx*8 + 0x188b]
        R.ecx = (((R.esi + R.ecx * 8 + 0x188b) | 0)) | 0; // 5b5677: lea ecx, [esi + ecx*8 + 0x188b]
        R.edi = (R.logic((R.edi >>> 0) & 0xcfffffff, 32)) | 0; // 5b567e: and edi, 0xcfffffff
        pc = 0x5b5397; continue; // 5b5684: jmp 0x5b5397
      case 0x5b5689:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b5689: movsx ecx, cl
        R.edi = (R.m.u32(((R.esi + R.ecx * 8 + 0x188b) | 0) >>> 0)) | 0; // 5b568c: mov edi, dword ptr [esi + ecx*8 + 0x188b]
        R.ecx = (((R.esi + R.ecx * 8 + 0x188b) | 0)) | 0; // 5b5693: lea ecx, [esi + ecx*8 + 0x188b]
        R.edi = (R.logic((R.edi >>> 0) & 0xbffcffff, 32)) | 0; // 5b569a: and edi, 0xbffcffff
        pc = 0x5b5397; continue; // 5b56a0: jmp 0x5b5397
      case 0x5b56a5:
        R.sub((R.edx >>> 0), 0x80000000, 32); // 5b56a5: cmp edx, 0x80000000
        if (!R.zf) { pc = 0x5b56e8; continue; } // 5b56ab: jne 0x5b56e8
        pc = 0x5b56ad; continue;
      case 0x5b56ad:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5b56ad: cmp eax, ebx
        if (!R.zf) { pc = 0x5b56e8; continue; } // 5b56af: jne 0x5b56e8
        pc = 0x5b56b1; continue;
      case 0x5b56b1:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b56b1: movsx ecx, cl
        R.edi = (R.m.u32(((R.esi + R.ecx * 8 + 0x188b) | 0) >>> 0)) | 0; // 5b56b4: mov edi, dword ptr [esi + ecx*8 + 0x188b]
        R.ecx = (((R.esi + R.ecx * 8 + 0x188b) | 0)) | 0; // 5b56bb: lea ecx, [esi + ecx*8 + 0x188b]
        R.edi = (R.logic((R.edi >>> 0) & 0x7ff3ffff, 32)) | 0; // 5b56c2: and edi, 0x7ff3ffff
        pc = 0x5b5397; continue; // 5b56c8: jmp 0x5b5397
      case 0x5b56cd:
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 5b56cd: cmp edx, ebx
        if (!R.zf) { pc = 0x5b56e8; continue; } // 5b56cf: jne 0x5b56e8
        pc = 0x5b56d1; continue;
      case 0x5b56d1:
        R.sub((R.eax >>> 0), 0x2, 32); // 5b56d1: cmp eax, 2
        if (R.zf) { pc = 0x5b5735; continue; } // 5b56d4: je 0x5b5735
        pc = 0x5b56d6; continue;
      case 0x5b56d6:
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 5b56d6: cmp edx, ebx
        if (!R.zf) { pc = 0x5b56e8; continue; } // 5b56d8: jne 0x5b56e8
        pc = 0x5b56da; continue;
      case 0x5b56da:
        R.sub((R.eax >>> 0), 0x4, 32); // 5b56da: cmp eax, 4
        if (R.zf) { pc = 0x5b5717; continue; } // 5b56dd: je 0x5b5717
        pc = 0x5b56df; continue;
      case 0x5b56df:
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 5b56df: cmp edx, ebx
        if (!R.zf) { pc = 0x5b56e8; continue; } // 5b56e1: jne 0x5b56e8
        pc = 0x5b56e3; continue;
      case 0x5b56e3:
        R.sub((R.eax >>> 0), 0x8, 32); // 5b56e3: cmp eax, 8
        if (R.zf) { pc = 0x5b5717; continue; } // 5b56e6: je 0x5b5717
        pc = 0x5b56e8; continue;
      case 0x5b56e8:
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 5b56e8: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 5b56ec: lea eax, [esp + 0x10c]
        R.push((R.edx >>> 0)); // 5b56f3: push edx
        R.push((R.eax >>> 0)); // 5b56f4: push eax
        R.push((R.ebx >>> 0)); // 5b56f5: push ebx
        R.push((R.ebx >>> 0)); // 5b56f6: push ebx
        R.push(0x9cc3dc); // 5b56f7: push 0x9cc3dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5b56fc: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5b5701: add esp, 0x14
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 5b5704: lea ecx, [esp + 0xc]
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 5b5708: lea edx, [esp + 0x10c]
        R.push(0x711); // 5b570f: push 0x711
        R.push((R.ecx >>> 0)); // 5b5714: push ecx
        pc = 0x5b5780; continue; // 5b5715: jmp 0x5b5780
      case 0x5b5717:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b5717: movsx ecx, cl
        R.edi = (R.m.u32(((R.esi + R.ecx * 8 + 0x188b) | 0) >>> 0)) | 0; // 5b571a: mov edi, dword ptr [esi + ecx*8 + 0x188b]
        R.ecx = (((R.esi + R.ecx * 8 + 0x188b) | 0)) | 0; // 5b5721: lea ecx, [esi + ecx*8 + 0x188b]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edi >>> 0)); // 5b5728: mov dword ptr [ecx], edi
        R.edi = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 5b572a: mov edi, dword ptr [ecx + 4]
        R.edi = (R.logic((R.edi >>> 0) & 0xfffffff3, 32)) | 0; // 5b572d: and edi, 0xfffffff3
        pc = 0x5b539c; continue; // 5b5730: jmp 0x5b539c
      case 0x5b5735:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b5735: movsx ecx, cl
        R.edi = (R.m.u32(((R.esi + R.ecx * 8 + 0x188b) | 0) >>> 0)) | 0; // 5b5738: mov edi, dword ptr [esi + ecx*8 + 0x188b]
        R.ecx = (((R.esi + R.ecx * 8 + 0x188b) | 0)) | 0; // 5b573f: lea ecx, [esi + ecx*8 + 0x188b]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edi >>> 0)); // 5b5746: mov dword ptr [ecx], edi
        R.edi = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 5b5748: mov edi, dword ptr [ecx + 4]
        R.edi = (R.logic((R.edi >>> 0) & 0xfffffffc, 32)) | 0; // 5b574b: and edi, 0xfffffffc
        pc = 0x5b539c; continue; // 5b574e: jmp 0x5b539c
      case 0x5b5753:
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 5b5753: lea edx, [esp + 0x10c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 5b575a: lea eax, [esp + 0xc]
        R.push((R.edx >>> 0)); // 5b575e: push edx
        R.push((R.eax >>> 0)); // 5b575f: push eax
        R.push((R.ebx >>> 0)); // 5b5760: push ebx
        R.push((R.ebx >>> 0)); // 5b5761: push ebx
        R.push(0x9cc3dc); // 5b5762: push 0x9cc3dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5b5767: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5b576c: add esp, 0x14
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 5b576f: lea ecx, [esp + 0x10c]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 5b5776: lea edx, [esp + 0xc]
        R.push(0x6a4); // 5b577a: push 0x6a4
        R.push((R.ecx >>> 0)); // 5b577f: push ecx
        pc = 0x5b5780; continue;
      case 0x5b5780:
        R.push((R.edx >>> 0)); // 5b5780: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5b5781: call 0x90d130
        R.push((R.eax >>> 0)); // 5b5786: push eax
        R.push(0x9870e8); // 5b5787: push 0x9870e8
        R.push(0xae24d0); // 5b578c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5b5791: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5b5796: push ebx
        R.push(0xae24d0); // 5b5797: push 0xae24d0
        R.push(0x9870e0); // 5b579c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5b57a1: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5b57a6: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5b57a9: mov dword ptr [0xb67a34], ebx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5b57af: xor eax, eax
        R.edi = (R.pop()) | 0; // 5b57b1: pop edi
        R.esi = (R.pop()) | 0; // 5b57b2: pop esi
        R.ebx = (R.pop()) | 0; // 5b57b3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5b57b4: add esp, 0x200
        return R.ret(3); // 5b57ba: ret 0xc
      default: throw new Error(`f_5b5290: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
