// 0x4b0890 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4b0890(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4b0890;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4b0890:
        R.push((R.ebx >>> 0)); // 4b0890: push ebx
        R.push((R.esi >>> 0)); // 4b0891: push esi
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4b0892: mov esi, dword ptr [esp + 0x10]
        R.push((R.edi >>> 0)); // 4b0896: push edi
        R.eax = (0x10624dd3) | 0; // 4b0897: mov eax, 0x10624dd3
        R.edi = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 4b089c: mov edi, dword ptr [esi + 0x1c]
        R.ecx = (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 4b089f: movsx ecx, word ptr [edi + 0x80]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 4b08a6: imul ecx
        R.ecx = ((R.edx >>> 0)) | 0; // 4b08a8: mov ecx, edx
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 4b08aa: mov edx, dword ptr [esi + 0x20]
        R.ecx = (R.sar((R.ecx >>> 0), 0x5, 32)) | 0; // 4b08ad: sar ecx, 5
        R.edx = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 4b08b0: movsx edx, word ptr [edx + 0x80]
        R.eax = ((R.ecx >>> 0)) | 0; // 4b08b7: mov eax, ecx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 4b08b9: shr eax, 0x1f
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4b08bc: add ecx, eax
        R.eax = (0x10624dd3) | 0; // 4b08be: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 4b08c3: imul edx
        R.eax = ((R.edx >>> 0)) | 0; // 4b08c5: mov eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x5, 32)) | 0; // 4b08c7: sar eax, 5
        R.edx = ((R.eax >>> 0)) | 0; // 4b08ca: mov edx, eax
        R.edx = (R.shr((R.edx >>> 0), 0x1f, 32)) | 0; // 4b08cc: shr edx, 0x1f
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 4b08cf: add eax, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4b08d1: mov dl, byte ptr [esi + 0x4b]
        R.sub(((R.edx >>> 0) & 0xff), 0xff, 8); // 4b08d4: cmp dl, 0xff
        if (R.zf) { pc = 0x4b08de; continue; } // 4b08d7: je 0x4b08de
        pc = 0x4b08d9; continue;
      case 0x4b08d9:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4b08d9: mov bl, byte ptr [esi + 0x4c]
        pc = 0x4b08f1; continue; // 4b08dc: jmp 0x4b08f1
      case 0x4b08de:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x47) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4b08de: mov dl, byte ptr [esi + 0x47]
        R.sub(((R.edx >>> 0) & 0xff), 0xff, 8); // 4b08e1: cmp dl, 0xff
        if (R.zf) { pc = 0x4b08eb; continue; } // 4b08e4: je 0x4b08eb
        pc = 0x4b08e6; continue;
      case 0x4b08e6:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x48) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4b08e6: mov bl, byte ptr [esi + 0x48]
        pc = 0x4b08f1; continue; // 4b08e9: jmp 0x4b08f1
      case 0x4b08eb:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4b08eb: mov dl, byte ptr [esi + 0x43]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4b08ee: mov bl, byte ptr [esi + 0x44]
        pc = 0x4b08f1; continue;
      case 0x4b08f1:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4b08f1: mov esi, dword ptr [esp + 0x10]
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4b08f5: sub dl, bl
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 4b08f7: cmp esi, edi
        if (!R.zf) { pc = 0x4b0a3e; continue; } // 4b08f9: jne 0x4b0a3e
        pc = 0x4b08ff; continue;
      case 0x4b08ff:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 4b08ff: test dl, dl
        if (R.cLE) { pc = 0x4b0970; continue; } // 4b0901: jle 0x4b0970
        pc = 0x4b0903; continue;
      case 0x4b0903:
        R.sub(((R.edx >>> 0) & 0xff), 0x3, 8); // 4b0903: cmp dl, 3
        if (!R.cL) { pc = 0x4b0915; continue; } // 4b0906: jge 0x4b0915
        pc = 0x4b0908; continue;
      case 0x4b0908:
        R.esi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4b0908: movsx esi, al
        R.edi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4b090b: movsx edi, cl
        R.esi = (R.sub((R.esi >>> 0), 0x8, 32)) | 0; // 4b090e: sub esi, 8
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 4b0911: cmp edi, esi
        if (R.cL) { pc = 0x4b0927; continue; } // 4b0913: jl 0x4b0927
        pc = 0x4b0915; continue;
      case 0x4b0915:
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 4b0915: cmp dl, 2
        if (R.cLE) { pc = 0x4b092d; continue; } // 4b0918: jle 0x4b092d
        pc = 0x4b091a; continue;
      case 0x4b091a:
        R.esi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4b091a: movsx esi, al
        R.edi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4b091d: movsx edi, cl
        R.esi = (R.sub((R.esi >>> 0), 0x2, 32)) | 0; // 4b0920: sub esi, 2
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 4b0923: cmp edi, esi
        if (!R.cL) { pc = 0x4b092d; continue; } // 4b0925: jge 0x4b092d
        pc = 0x4b0927; continue;
      case 0x4b0927:
        R.edi = (R.pop()) | 0; // 4b0927: pop edi
        R.esi = (R.pop()) | 0; // 4b0928: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x6) & 0xff) << 0)) | 0; // 4b0929: mov al, 6
        R.ebx = (R.pop()) | 0; // 4b092b: pop ebx
        return R.ret(0); // 4b092c: ret 
      case 0x4b092d:
        R.sub(((R.edx >>> 0) & 0xff), 0x4, 8); // 4b092d: cmp dl, 4
        if (R.cLE) { pc = 0x4b0938; continue; } // 4b0930: jle 0x4b0938
        pc = 0x4b0932; continue;
      case 0x4b0932:
        R.edi = (R.pop()) | 0; // 4b0932: pop edi
        R.esi = (R.pop()) | 0; // 4b0933: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 4b0934: mov al, 1
        R.ebx = (R.pop()) | 0; // 4b0936: pop ebx
        return R.ret(0); // 4b0937: ret 
      case 0x4b0938:
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 4b0938: cmp dl, 2
        if (!R.cL) { pc = 0x4b094d; continue; } // 4b093b: jge 0x4b094d
        pc = 0x4b093d; continue;
      case 0x4b093d:
        R.esi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4b093d: movsx esi, al
        R.edi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4b0940: movsx edi, cl
        R.esi = (R.sub((R.esi >>> 0), 0x3, 32)) | 0; // 4b0943: sub esi, 3
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 4b0946: cmp edi, esi
        if (R.cL) { pc = 0x4b0953; continue; } // 4b0948: jl 0x4b0953
        pc = 0x4b094a; continue;
      case 0x4b094a:
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 4b094a: cmp dl, 2
        pc = 0x4b094d; continue;
      case 0x4b094d:
        if (R.cLE) { pc = 0x4b095c; continue; } // 4b094d: jle 0x4b095c
        pc = 0x4b094f; continue;
      case 0x4b094f:
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 4b094f: cmp cl, al
        if (!R.cL) { pc = 0x4b0959; continue; } // 4b0951: jge 0x4b0959
        pc = 0x4b0953; continue;
      case 0x4b0953:
        R.edi = (R.pop()) | 0; // 4b0953: pop edi
        R.esi = (R.pop()) | 0; // 4b0954: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 4b0955: mov al, 2
        R.ebx = (R.pop()) | 0; // 4b0957: pop ebx
        return R.ret(0); // 4b0958: ret 
      case 0x4b0959:
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 4b0959: cmp dl, 2
        pc = 0x4b095c; continue;
      case 0x4b095c:
        if (!R.cL) { pc = 0x4b0b6d; continue; } // 4b095c: jge 0x4b0b6d
        pc = 0x4b0962; continue;
      case 0x4b0962:
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 4b0962: cmp cl, al
        if (!R.cL) { pc = 0x4b0b6d; continue; } // 4b0964: jge 0x4b0b6d
        pc = 0x4b096a; continue;
      case 0x4b096a:
        R.edi = (R.pop()) | 0; // 4b096a: pop edi
        R.esi = (R.pop()) | 0; // 4b096b: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 4b096c: mov al, 3
        R.ebx = (R.pop()) | 0; // 4b096e: pop ebx
        return R.ret(0); // 4b096f: ret 
      case 0x4b0970:
        if (!R.zf) { pc = 0x4b09c8; continue; } // 4b0970: jne 0x4b09c8
        pc = 0x4b0972; continue;
      case 0x4b0972:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4b0972: movsx eax, al
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4b0975: movsx ecx, cl
        R.edx = (((R.eax + -0x10) | 0)) | 0; // 4b0978: lea edx, [eax - 0x10]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 4b097b: cmp ecx, edx
        if (R.cL) { pc = 0x4b0a68; continue; } // 4b097d: jl 0x4b0a68
        pc = 0x4b0983; continue;
      case 0x4b0983:
        R.edx = (((R.ecx + -0xf) | 0)) | 0; // 4b0983: lea edx, [ecx - 0xf]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 4b0986: cmp edx, eax
        if (!R.cLE) { pc = 0x4b0a68; continue; } // 4b0988: jg 0x4b0a68
        pc = 0x4b098e; continue;
      case 0x4b098e:
        R.edx = (((R.eax + -0xb) | 0)) | 0; // 4b098e: lea edx, [eax - 0xb]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 4b0991: cmp ecx, edx
        if (!R.cL) { pc = 0x4b099b; continue; } // 4b0993: jge 0x4b099b
        pc = 0x4b0995; continue;
      case 0x4b0995:
        R.edi = (R.pop()) | 0; // 4b0995: pop edi
        R.esi = (R.pop()) | 0; // 4b0996: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 4b0997: mov al, 2
        R.ebx = (R.pop()) | 0; // 4b0999: pop ebx
        return R.ret(0); // 4b099a: ret 
      case 0x4b099b:
        R.edx = (((R.eax + -0x3) | 0)) | 0; // 4b099b: lea edx, [eax - 3]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 4b099e: cmp ecx, edx
        if (!R.cL) { pc = 0x4b09a8; continue; } // 4b09a0: jge 0x4b09a8
        pc = 0x4b09a2; continue;
      case 0x4b09a2:
        R.edi = (R.pop()) | 0; // 4b09a2: pop edi
        R.esi = (R.pop()) | 0; // 4b09a3: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 4b09a4: mov al, 3
        R.ebx = (R.pop()) | 0; // 4b09a6: pop ebx
        return R.ret(0); // 4b09a7: ret 
      case 0x4b09a8:
        R.edx = (((R.ecx + -0x5) | 0)) | 0; // 4b09a8: lea edx, [ecx - 5]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 4b09ab: cmp edx, eax
        if (R.cLE) { pc = 0x4b09b5; continue; } // 4b09ad: jle 0x4b09b5
        pc = 0x4b09af; continue;
      case 0x4b09af:
        R.edi = (R.pop()) | 0; // 4b09af: pop edi
        R.esi = (R.pop()) | 0; // 4b09b0: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 4b09b1: mov al, 5
        R.ebx = (R.pop()) | 0; // 4b09b3: pop ebx
        return R.ret(0); // 4b09b4: ret 
      case 0x4b09b5:
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffff5, 32)) | 0; // 4b09b5: add ecx, -0xb
        R.edi = (R.pop()) | 0; // 4b09b8: pop edi
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 4b09b9: cmp ecx, eax
        R.esi = (R.pop()) | 0; // 4b09bb: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 4b09bc: setle al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 4b09bf: dec eax
        R.ebx = (R.pop()) | 0; // 4b09c0: pop ebx
        R.eax = (R.logic((R.eax >>> 0) & 0x3, 32)) | 0; // 4b09c1: and eax, 3
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 4b09c4: add eax, 4
        return R.ret(0); // 4b09c7: ret 
      case 0x4b09c8:
        R.edx = ((R.edx & 0xffffff00) | (((R.neg(((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4b09c8: neg dl
        R.sub(((R.edx >>> 0) & 0xff), 0x3, 8); // 4b09ca: cmp dl, 3
        if (!R.cL) { pc = 0x4b09dc; continue; } // 4b09cd: jge 0x4b09dc
        pc = 0x4b09cf; continue;
      case 0x4b09cf:
        R.esi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4b09cf: movsx esi, cl
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4b09d2: movsx edi, al
        R.esi = (R.sub((R.esi >>> 0), 0x7, 32)) | 0; // 4b09d5: sub esi, 7
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 4b09d8: cmp edi, esi
        if (R.cL) { pc = 0x4b09ee; continue; } // 4b09da: jl 0x4b09ee
        pc = 0x4b09dc; continue;
      case 0x4b09dc:
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 4b09dc: cmp dl, 2
        if (R.cLE) { pc = 0x4b09f7; continue; } // 4b09df: jle 0x4b09f7
        pc = 0x4b09e1; continue;
      case 0x4b09e1:
        R.esi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4b09e1: movsx esi, cl
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4b09e4: movsx edi, al
        R.esi = (R.sub((R.esi >>> 0), 0x2, 32)) | 0; // 4b09e7: sub esi, 2
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 4b09ea: cmp edi, esi
        if (!R.cL) { pc = 0x4b09f4; continue; } // 4b09ec: jge 0x4b09f4
        pc = 0x4b09ee; continue;
      case 0x4b09ee:
        R.edi = (R.pop()) | 0; // 4b09ee: pop edi
        R.esi = (R.pop()) | 0; // 4b09ef: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x6) & 0xff) << 0)) | 0; // 4b09f0: mov al, 6
        R.ebx = (R.pop()) | 0; // 4b09f2: pop ebx
        return R.ret(0); // 4b09f3: ret 
      case 0x4b09f4:
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 4b09f4: cmp dl, 2
        pc = 0x4b09f7; continue;
      case 0x4b09f7:
        if (!R.cL) { pc = 0x4b0a09; continue; } // 4b09f7: jge 0x4b0a09
        pc = 0x4b09f9; continue;
      case 0x4b09f9:
        R.esi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4b09f9: movsx esi, cl
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4b09fc: movsx edi, al
        R.esi = (R.sub((R.esi >>> 0), 0x6, 32)) | 0; // 4b09ff: sub esi, 6
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 4b0a02: cmp esi, edi
        if (!R.cLE) { pc = 0x4b0a18; continue; } // 4b0a04: jg 0x4b0a18
        pc = 0x4b0a06; continue;
      case 0x4b0a06:
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 4b0a06: cmp dl, 2
        pc = 0x4b0a09; continue;
      case 0x4b0a09:
        if (R.cLE) { pc = 0x4b0a21; continue; } // 4b0a09: jle 0x4b0a21
        pc = 0x4b0a0b; continue;
      case 0x4b0a0b:
        R.esi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4b0a0b: movsx esi, cl
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4b0a0e: movsx edi, al
        R.esi = (R.sub((R.esi >>> 0), 0x2, 32)) | 0; // 4b0a11: sub esi, 2
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 4b0a14: cmp esi, edi
        if (R.cLE) { pc = 0x4b0a1e; continue; } // 4b0a16: jle 0x4b0a1e
        pc = 0x4b0a18; continue;
      case 0x4b0a18:
        R.edi = (R.pop()) | 0; // 4b0a18: pop edi
        R.esi = (R.pop()) | 0; // 4b0a19: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x7) & 0xff) << 0)) | 0; // 4b0a1a: mov al, 7
        R.ebx = (R.pop()) | 0; // 4b0a1c: pop ebx
        return R.ret(0); // 4b0a1d: ret 
      case 0x4b0a1e:
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 4b0a1e: cmp dl, 2
        pc = 0x4b0a21; continue;
      case 0x4b0a21:
        if (!R.cL) { pc = 0x4b0b6d; continue; } // 4b0a21: jge 0x4b0b6d
        pc = 0x4b0a27; continue;
      case 0x4b0a27:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4b0a27: movsx ecx, cl
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4b0a2a: movsx edx, al
        R.ecx = (R.sub((R.ecx >>> 0), 0x2, 32)) | 0; // 4b0a2d: sub ecx, 2
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 4b0a30: cmp ecx, edx
        if (R.cLE) { pc = 0x4b0b6d; continue; } // 4b0a32: jle 0x4b0b6d
        pc = 0x4b0a38; continue;
      case 0x4b0a38:
        R.edi = (R.pop()) | 0; // 4b0a38: pop edi
        R.esi = (R.pop()) | 0; // 4b0a39: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 4b0a3a: mov al, 5
        R.ebx = (R.pop()) | 0; // 4b0a3c: pop ebx
        return R.ret(0); // 4b0a3d: ret 
      case 0x4b0a3e:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 4b0a3e: test dl, dl
        if (!R.cL) { pc = 0x4b0ab1; continue; } // 4b0a40: jge 0x4b0ab1
        pc = 0x4b0a42; continue;
      case 0x4b0a42:
        R.edx = ((R.edx & 0xffffff00) | (((R.neg(((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4b0a42: neg dl
        R.sub(((R.edx >>> 0) & 0xff), 0x3, 8); // 4b0a44: cmp dl, 3
        if (!R.cL) { pc = 0x4b0a56; continue; } // 4b0a47: jge 0x4b0a56
        pc = 0x4b0a49; continue;
      case 0x4b0a49:
        R.esi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4b0a49: movsx esi, cl
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4b0a4c: movsx edi, al
        R.esi = (R.sub((R.esi >>> 0), 0xd, 32)) | 0; // 4b0a4f: sub esi, 0xd
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 4b0a52: cmp edi, esi
        if (R.cL) { pc = 0x4b0a68; continue; } // 4b0a54: jl 0x4b0a68
        pc = 0x4b0a56; continue;
      case 0x4b0a56:
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 4b0a56: cmp dl, 2
        if (R.cLE) { pc = 0x4b0a6e; continue; } // 4b0a59: jle 0x4b0a6e
        pc = 0x4b0a5b; continue;
      case 0x4b0a5b:
        R.esi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4b0a5b: movsx esi, cl
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4b0a5e: movsx edi, al
        R.esi = (R.sub((R.esi >>> 0), 0x7, 32)) | 0; // 4b0a61: sub esi, 7
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 4b0a64: cmp edi, esi
        if (!R.cL) { pc = 0x4b0a6e; continue; } // 4b0a66: jge 0x4b0a6e
        pc = 0x4b0a68; continue;
      case 0x4b0a68:
        R.edi = (R.pop()) | 0; // 4b0a68: pop edi
        R.esi = (R.pop()) | 0; // 4b0a69: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x6) & 0xff) << 0)) | 0; // 4b0a6a: mov al, 6
        R.ebx = (R.pop()) | 0; // 4b0a6c: pop ebx
        return R.ret(0); // 4b0a6d: ret 
      case 0x4b0a6e:
        R.sub(((R.edx >>> 0) & 0xff), 0x4, 8); // 4b0a6e: cmp dl, 4
        if (R.cLE) { pc = 0x4b0a79; continue; } // 4b0a71: jle 0x4b0a79
        pc = 0x4b0a73; continue;
      case 0x4b0a73:
        R.edi = (R.pop()) | 0; // 4b0a73: pop edi
        R.esi = (R.pop()) | 0; // 4b0a74: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 4b0a75: mov al, 1
        R.ebx = (R.pop()) | 0; // 4b0a77: pop ebx
        return R.ret(0); // 4b0a78: ret 
      case 0x4b0a79:
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 4b0a79: cmp dl, 2
        if (!R.cL) { pc = 0x4b0a8e; continue; } // 4b0a7c: jge 0x4b0a8e
        pc = 0x4b0a7e; continue;
      case 0x4b0a7e:
        R.esi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4b0a7e: movsx esi, cl
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4b0a81: movsx edi, al
        R.esi = (R.sub((R.esi >>> 0), 0x3, 32)) | 0; // 4b0a84: sub esi, 3
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 4b0a87: cmp edi, esi
        if (R.cL) { pc = 0x4b0a94; continue; } // 4b0a89: jl 0x4b0a94
        pc = 0x4b0a8b; continue;
      case 0x4b0a8b:
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 4b0a8b: cmp dl, 2
        pc = 0x4b0a8e; continue;
      case 0x4b0a8e:
        if (R.cLE) { pc = 0x4b0a9d; continue; } // 4b0a8e: jle 0x4b0a9d
        pc = 0x4b0a90; continue;
      case 0x4b0a90:
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 4b0a90: cmp cl, al
        if (R.cLE) { pc = 0x4b0a9a; continue; } // 4b0a92: jle 0x4b0a9a
        pc = 0x4b0a94; continue;
      case 0x4b0a94:
        R.edi = (R.pop()) | 0; // 4b0a94: pop edi
        R.esi = (R.pop()) | 0; // 4b0a95: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 4b0a96: mov al, 2
        R.ebx = (R.pop()) | 0; // 4b0a98: pop ebx
        return R.ret(0); // 4b0a99: ret 
      case 0x4b0a9a:
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 4b0a9a: cmp dl, 2
        pc = 0x4b0a9d; continue;
      case 0x4b0a9d:
        if (!R.cL) { pc = 0x4b0b6d; continue; } // 4b0a9d: jge 0x4b0b6d
        pc = 0x4b0aa3; continue;
      case 0x4b0aa3:
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 4b0aa3: cmp cl, al
        if (R.cLE) { pc = 0x4b0b6d; continue; } // 4b0aa5: jle 0x4b0b6d
        pc = 0x4b0aab; continue;
      case 0x4b0aab:
        R.edi = (R.pop()) | 0; // 4b0aab: pop edi
        R.esi = (R.pop()) | 0; // 4b0aac: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 4b0aad: mov al, 3
        R.ebx = (R.pop()) | 0; // 4b0aaf: pop ebx
        return R.ret(0); // 4b0ab0: ret 
      case 0x4b0ab1:
        if (!R.zf) { pc = 0x4b0b01; continue; } // 4b0ab1: jne 0x4b0b01
        pc = 0x4b0ab3; continue;
      case 0x4b0ab3:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4b0ab3: movsx ecx, cl
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4b0ab6: movsx eax, al
        R.edx = (((R.ecx + -0x10) | 0)) | 0; // 4b0ab9: lea edx, [ecx - 0x10]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 4b0abc: cmp eax, edx
        if (R.cL) { pc = 0x4b0a68; continue; } // 4b0abe: jl 0x4b0a68
        pc = 0x4b0ac0; continue;
      case 0x4b0ac0:
        R.edx = (((R.eax + -0xf) | 0)) | 0; // 4b0ac0: lea edx, [eax - 0xf]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 4b0ac3: cmp edx, ecx
        if (!R.cLE) { pc = 0x4b0a68; continue; } // 4b0ac5: jg 0x4b0a68
        pc = 0x4b0ac7; continue;
      case 0x4b0ac7:
        R.edx = (((R.ecx + -0xb) | 0)) | 0; // 4b0ac7: lea edx, [ecx - 0xb]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 4b0aca: cmp eax, edx
        if (!R.cL) { pc = 0x4b0ad4; continue; } // 4b0acc: jge 0x4b0ad4
        pc = 0x4b0ace; continue;
      case 0x4b0ace:
        R.edi = (R.pop()) | 0; // 4b0ace: pop edi
        R.esi = (R.pop()) | 0; // 4b0acf: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 4b0ad0: mov al, 2
        R.ebx = (R.pop()) | 0; // 4b0ad2: pop ebx
        return R.ret(0); // 4b0ad3: ret 
      case 0x4b0ad4:
        R.edx = (((R.ecx + -0x3) | 0)) | 0; // 4b0ad4: lea edx, [ecx - 3]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 4b0ad7: cmp eax, edx
        if (!R.cL) { pc = 0x4b0ae1; continue; } // 4b0ad9: jge 0x4b0ae1
        pc = 0x4b0adb; continue;
      case 0x4b0adb:
        R.edi = (R.pop()) | 0; // 4b0adb: pop edi
        R.esi = (R.pop()) | 0; // 4b0adc: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 4b0add: mov al, 3
        R.ebx = (R.pop()) | 0; // 4b0adf: pop ebx
        return R.ret(0); // 4b0ae0: ret 
      case 0x4b0ae1:
        R.edx = (((R.eax + -0x5) | 0)) | 0; // 4b0ae1: lea edx, [eax - 5]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 4b0ae4: cmp edx, ecx
        if (R.cLE) { pc = 0x4b0aee; continue; } // 4b0ae6: jle 0x4b0aee
        pc = 0x4b0ae8; continue;
      case 0x4b0ae8:
        R.edi = (R.pop()) | 0; // 4b0ae8: pop edi
        R.esi = (R.pop()) | 0; // 4b0ae9: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 4b0aea: mov al, 5
        R.ebx = (R.pop()) | 0; // 4b0aec: pop ebx
        return R.ret(0); // 4b0aed: ret 
      case 0x4b0aee:
        R.eax = (R.add((R.eax >>> 0), 0xfffffff5, 32)) | 0; // 4b0aee: add eax, -0xb
        R.edi = (R.pop()) | 0; // 4b0af1: pop edi
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4b0af2: cmp eax, ecx
        R.esi = (R.pop()) | 0; // 4b0af4: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 4b0af5: setle al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 4b0af8: dec eax
        R.ebx = (R.pop()) | 0; // 4b0af9: pop ebx
        R.eax = (R.logic((R.eax >>> 0) & 0x3, 32)) | 0; // 4b0afa: and eax, 3
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 4b0afd: add eax, 4
        return R.ret(0); // 4b0b00: ret 
      case 0x4b0b01:
        R.sub(((R.edx >>> 0) & 0xff), 0x3, 8); // 4b0b01: cmp dl, 3
        if (!R.cL) { pc = 0x4b0b13; continue; } // 4b0b04: jge 0x4b0b13
        pc = 0x4b0b06; continue;
      case 0x4b0b06:
        R.esi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4b0b06: movsx esi, al
        R.edi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4b0b09: movsx edi, cl
        R.esi = (R.sub((R.esi >>> 0), 0x7, 32)) | 0; // 4b0b0c: sub esi, 7
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 4b0b0f: cmp edi, esi
        if (R.cL) { pc = 0x4b0b25; continue; } // 4b0b11: jl 0x4b0b25
        pc = 0x4b0b13; continue;
      case 0x4b0b13:
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 4b0b13: cmp dl, 2
        if (R.cLE) { pc = 0x4b0b2e; continue; } // 4b0b16: jle 0x4b0b2e
        pc = 0x4b0b18; continue;
      case 0x4b0b18:
        R.esi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4b0b18: movsx esi, al
        R.edi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4b0b1b: movsx edi, cl
        R.esi = (R.sub((R.esi >>> 0), 0x2, 32)) | 0; // 4b0b1e: sub esi, 2
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 4b0b21: cmp edi, esi
        if (!R.cL) { pc = 0x4b0b2b; continue; } // 4b0b23: jge 0x4b0b2b
        pc = 0x4b0b25; continue;
      case 0x4b0b25:
        R.edi = (R.pop()) | 0; // 4b0b25: pop edi
        R.esi = (R.pop()) | 0; // 4b0b26: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x6) & 0xff) << 0)) | 0; // 4b0b27: mov al, 6
        R.ebx = (R.pop()) | 0; // 4b0b29: pop ebx
        return R.ret(0); // 4b0b2a: ret 
      case 0x4b0b2b:
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 4b0b2b: cmp dl, 2
        pc = 0x4b0b2e; continue;
      case 0x4b0b2e:
        if (!R.cL) { pc = 0x4b0b40; continue; } // 4b0b2e: jge 0x4b0b40
        pc = 0x4b0b30; continue;
      case 0x4b0b30:
        R.esi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4b0b30: movsx esi, al
        R.edi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4b0b33: movsx edi, cl
        R.esi = (R.sub((R.esi >>> 0), 0x6, 32)) | 0; // 4b0b36: sub esi, 6
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 4b0b39: cmp esi, edi
        if (!R.cLE) { pc = 0x4b0b4f; continue; } // 4b0b3b: jg 0x4b0b4f
        pc = 0x4b0b3d; continue;
      case 0x4b0b3d:
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 4b0b3d: cmp dl, 2
        pc = 0x4b0b40; continue;
      case 0x4b0b40:
        if (R.cLE) { pc = 0x4b0b58; continue; } // 4b0b40: jle 0x4b0b58
        pc = 0x4b0b42; continue;
      case 0x4b0b42:
        R.esi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4b0b42: movsx esi, al
        R.edi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4b0b45: movsx edi, cl
        R.esi = (R.sub((R.esi >>> 0), 0x2, 32)) | 0; // 4b0b48: sub esi, 2
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 4b0b4b: cmp esi, edi
        if (R.cLE) { pc = 0x4b0b55; continue; } // 4b0b4d: jle 0x4b0b55
        pc = 0x4b0b4f; continue;
      case 0x4b0b4f:
        R.edi = (R.pop()) | 0; // 4b0b4f: pop edi
        R.esi = (R.pop()) | 0; // 4b0b50: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x7) & 0xff) << 0)) | 0; // 4b0b51: mov al, 7
        R.ebx = (R.pop()) | 0; // 4b0b53: pop ebx
        return R.ret(0); // 4b0b54: ret 
      case 0x4b0b55:
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 4b0b55: cmp dl, 2
        pc = 0x4b0b58; continue;
      case 0x4b0b58:
        if (!R.cL) { pc = 0x4b0b6d; continue; } // 4b0b58: jge 0x4b0b6d
        pc = 0x4b0b5a; continue;
      case 0x4b0b5a:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4b0b5a: movsx eax, al
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4b0b5d: movsx ecx, cl
        R.eax = (R.sub((R.eax >>> 0), 0x2, 32)) | 0; // 4b0b60: sub eax, 2
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4b0b63: cmp eax, ecx
        if (R.cLE) { pc = 0x4b0b6d; continue; } // 4b0b65: jle 0x4b0b6d
        pc = 0x4b0b67; continue;
      case 0x4b0b67:
        R.edi = (R.pop()) | 0; // 4b0b67: pop edi
        R.esi = (R.pop()) | 0; // 4b0b68: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 4b0b69: mov al, 5
        R.ebx = (R.pop()) | 0; // 4b0b6b: pop ebx
        return R.ret(0); // 4b0b6c: ret 
      case 0x4b0b6d:
        R.edi = (R.pop()) | 0; // 4b0b6d: pop edi
        R.esi = (R.pop()) | 0; // 4b0b6e: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 4b0b6f: mov al, 4
        R.ebx = (R.pop()) | 0; // 4b0b71: pop ebx
        return R.ret(0); // 4b0b72: ret 
      default: throw new Error(`f_4b0890: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
