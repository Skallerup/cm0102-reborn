// 0x6177f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 545a60=2, 66f4d0=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6177f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6177f0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6177f0:
        R.push((R.ebp >>> 0)); // 6177f0: push ebp
        R.ebp = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 6177f1: mov ebp, dword ptr [esp + 0xc]
        R.push((R.esi >>> 0)); // 6177f5: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 6177f6: mov esi, dword ptr [esp + 0xc]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6177fa: test esi, esi
        R.m.w8(((R.ebp) | 0) >>> 0, 0x0); // 6177fc: mov byte ptr [ebp], 0
        if (R.zf) { pc = 0x6181c1; continue; } // 617800: je 0x6181c1
        pc = 0x617806; continue;
      case 0x617806:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 617806: test ebp, ebp
        if (R.zf) { pc = 0x6181c1; continue; } // 617808: je 0x6181c1
        pc = 0x61780e; continue;
      case 0x61780e:
        R.sub(R.m.u16(((R.esp + 0x14) | 0) >>> 0), 0x32, 16); // 61780e: cmp word ptr [esp + 0x14], 0x32
        if (R.cL) { pc = 0x6181c1; continue; } // 617814: jl 0x6181c1
        pc = 0x61781a; continue;
      case 0x61781a:
        R.push((R.ebx >>> 0)); // 61781a: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 61781b: mov ebx, dword ptr [esp + 0x1c]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 61781f: test bl, bl
        R.push((R.edi >>> 0)); // 617821: push edi
        if (!R.zf) { pc = 0x61782c; continue; } // 617822: jne 0x61782c
        pc = 0x617824; continue;
      case 0x617824:
        R.edi = (((R.esi + 0x23) | 0)) | 0; // 617824: lea edi, [esi + 0x23]
        pc = 0x617be2; continue; // 617827: jmp 0x617be2
      case 0x61782c:
        R.call(0x66f4d0, { n: 0, thisEcx: false, calleeClean: false }); // 61782c: call 0x66f4d0
        R.sub((R.eax >>> 0), 0x9, 32); // 617831: cmp eax, 9
        if (!R.zf) { pc = 0x617aa7; continue; } // 617834: jne 0x617aa7
        pc = 0x61783a; continue;
      case 0x61783a:
        R.push((R.eax >>> 0)); // 61783a: push eax
        R.push((R.ebx >>> 0)); // 61783b: push ebx
        R.call(0x545a60, { n: 2, thisEcx: false, calleeClean: false }); // 61783c: call 0x545a60
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 617841: mov esi, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9cfa08) | 0) >>> 0)) | 0; // 617843: mov ecx, dword ptr [0x9cfa08]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 617849: add esp, 8
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 61784c: cmp esi, ecx
        if (!R.zf) { pc = 0x617884; continue; } // 61784e: jne 0x617884
        pc = 0x617850; continue;
      case 0x617850:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 617850: test al, al
        if (!R.zf) { pc = 0x61785e; continue; } // 617852: jne 0x61785e
        pc = 0x617854; continue;
      case 0x617854:
        R.edi = (0x9d1064) | 0; // 617854: mov edi, 0x9d1064
        pc = 0x61819a; continue; // 617859: jmp 0x61819a
      case 0x61785e:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 61785e: cmp al, 1
        if (!R.zf) { pc = 0x61786c; continue; } // 617860: jne 0x61786c
        pc = 0x617862; continue;
      case 0x617862:
        R.edi = (0x9d104c) | 0; // 617862: mov edi, 0x9d104c
        pc = 0x617be2; continue; // 617867: jmp 0x617be2
      case 0x61786c:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 61786c: cmp al, 2
        if (!R.zf) { pc = 0x61787a; continue; } // 61786e: jne 0x61787a
        pc = 0x617870; continue;
      case 0x617870:
        R.edi = (0x9d0d44) | 0; // 617870: mov edi, 0x9d0d44
        pc = 0x61819a; continue; // 617875: jmp 0x61819a
      case 0x61787a:
        R.edi = (0x9d0d38) | 0; // 61787a: mov edi, 0x9d0d38
        pc = 0x617be2; continue; // 61787f: jmp 0x617be2
      case 0x617884:
        R.sub((R.esi >>> 0), R.m.u32(((0x9cfa0c) | 0) >>> 0), 32); // 617884: cmp esi, dword ptr [0x9cfa0c]
        if (!R.zf) { pc = 0x6178af; continue; } // 61788a: jne 0x6178af
        pc = 0x61788c; continue;
      case 0x61788c:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 61788c: test al, al
        if (!R.zf) { pc = 0x61789a; continue; } // 61788e: jne 0x61789a
        pc = 0x617890; continue;
      case 0x617890:
        R.edi = (0x9d0d2c) | 0; // 617890: mov edi, 0x9d0d2c
        pc = 0x61819a; continue; // 617895: jmp 0x61819a
      case 0x61789a:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 61789a: cmp al, 1
        if (!R.zf) { pc = 0x6178a8; continue; } // 61789c: jne 0x6178a8
        pc = 0x61789e; continue;
      case 0x61789e:
        R.edi = (0x9d0d20) | 0; // 61789e: mov edi, 0x9d0d20
        pc = 0x617be2; continue; // 6178a3: jmp 0x617be2
      case 0x6178a8:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6178a8: cmp al, 2
        pc = 0x617bd1; continue; // 6178aa: jmp 0x617bd1
      case 0x6178af:
        R.sub((R.esi >>> 0), R.m.u32(((0x9cfa10) | 0) >>> 0), 32); // 6178af: cmp esi, dword ptr [0x9cfa10]
        if (!R.zf) { pc = 0x61792f; continue; } // 6178b5: jne 0x61792f
        pc = 0x6178b7; continue;
      case 0x6178b7:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6178b7: test al, al
        if (!R.zf) { pc = 0x6178c5; continue; } // 6178b9: jne 0x6178c5
        pc = 0x6178bb; continue;
      case 0x6178bb:
        R.edi = (0x9e2120) | 0; // 6178bb: mov edi, 0x9e2120
        pc = 0x61819a; continue; // 6178c0: jmp 0x61819a
      case 0x6178c5:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6178c5: cmp al, 1
        if (!R.zf) { pc = 0x6178f5; continue; } // 6178c7: jne 0x6178f5
        pc = 0x6178c9; continue;
      case 0x6178c9:
        R.edi = (0x9e2114) | 0; // 6178c9: mov edi, 0x9e2114
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 6178ce: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6178d1: xor eax, eax
        R.str('repne scasb'); // 6178d3: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 6178d5: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 6178d7: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 6178d9: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 6178db: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 6178dd: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 6178df: shr ecx, 2
        R.str('rep movsd'); // 6178e2: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 6178e4: mov ecx, eax
        R.eax = (0x1) | 0; // 6178e6: mov eax, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 6178eb: and ecx, 3
        R.str('rep movsb'); // 6178ee: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 6178f0: pop edi
        R.ebx = (R.pop()) | 0; // 6178f1: pop ebx
        R.esi = (R.pop()) | 0; // 6178f2: pop esi
        R.ebp = (R.pop()) | 0; // 6178f3: pop ebp
        return R.ret(0); // 6178f4: ret 
      case 0x6178f5:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6178f5: cmp al, 2
        if (!R.zf) { pc = 0x617903; continue; } // 6178f7: jne 0x617903
        pc = 0x6178f9; continue;
      case 0x6178f9:
        R.edi = (0x9e2108) | 0; // 6178f9: mov edi, 0x9e2108
        pc = 0x61819a; continue; // 6178fe: jmp 0x61819a
      case 0x617903:
        R.edi = (0x9e20fc) | 0; // 617903: mov edi, 0x9e20fc
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 617908: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 61790b: xor eax, eax
        R.str('repne scasb'); // 61790d: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 61790f: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 617911: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 617913: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 617915: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 617917: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 617919: shr ecx, 2
        R.str('rep movsd'); // 61791c: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 61791e: mov ecx, eax
        R.eax = (0x1) | 0; // 617920: mov eax, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 617925: and ecx, 3
        R.str('rep movsb'); // 617928: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 61792a: pop edi
        R.ebx = (R.pop()) | 0; // 61792b: pop ebx
        R.esi = (R.pop()) | 0; // 61792c: pop esi
        R.ebp = (R.pop()) | 0; // 61792d: pop ebp
        return R.ret(0); // 61792e: ret 
      case 0x61792f:
        R.sub((R.esi >>> 0), R.m.u32(((0x9cfa14) | 0) >>> 0), 32); // 61792f: cmp esi, dword ptr [0x9cfa14]
        if (!R.zf) { pc = 0x6179af; continue; } // 617935: jne 0x6179af
        pc = 0x617937; continue;
      case 0x617937:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 617937: test al, al
        if (!R.zf) { pc = 0x617945; continue; } // 617939: jne 0x617945
        pc = 0x61793b; continue;
      case 0x61793b:
        R.edi = (0x9d0b94) | 0; // 61793b: mov edi, 0x9d0b94
        pc = 0x61819a; continue; // 617940: jmp 0x61819a
      case 0x617945:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 617945: cmp al, 1
        if (!R.zf) { pc = 0x617975; continue; } // 617947: jne 0x617975
        pc = 0x617949; continue;
      case 0x617949:
        R.edi = (0x9d0b84) | 0; // 617949: mov edi, 0x9d0b84
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 61794e: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 617951: xor eax, eax
        R.str('repne scasb'); // 617953: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 617955: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 617957: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 617959: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 61795b: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 61795d: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 61795f: shr ecx, 2
        R.str('rep movsd'); // 617962: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 617964: mov ecx, eax
        R.eax = (0x1) | 0; // 617966: mov eax, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 61796b: and ecx, 3
        R.str('rep movsb'); // 61796e: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 617970: pop edi
        R.ebx = (R.pop()) | 0; // 617971: pop ebx
        R.esi = (R.pop()) | 0; // 617972: pop esi
        R.ebp = (R.pop()) | 0; // 617973: pop ebp
        return R.ret(0); // 617974: ret 
      case 0x617975:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 617975: cmp al, 2
        if (!R.zf) { pc = 0x617983; continue; } // 617977: jne 0x617983
        pc = 0x617979; continue;
      case 0x617979:
        R.edi = (0x9d0b70) | 0; // 617979: mov edi, 0x9d0b70
        pc = 0x61819a; continue; // 61797e: jmp 0x61819a
      case 0x617983:
        R.edi = (0x9d0b5c) | 0; // 617983: mov edi, 0x9d0b5c
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 617988: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 61798b: xor eax, eax
        R.str('repne scasb'); // 61798d: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 61798f: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 617991: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 617993: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 617995: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 617997: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 617999: shr ecx, 2
        R.str('rep movsd'); // 61799c: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 61799e: mov ecx, eax
        R.eax = (0x1) | 0; // 6179a0: mov eax, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 6179a5: and ecx, 3
        R.str('rep movsb'); // 6179a8: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 6179aa: pop edi
        R.ebx = (R.pop()) | 0; // 6179ab: pop ebx
        R.esi = (R.pop()) | 0; // 6179ac: pop esi
        R.ebp = (R.pop()) | 0; // 6179ad: pop ebp
        return R.ret(0); // 6179ae: ret 
      case 0x6179af:
        R.sub((R.esi >>> 0), R.m.u32(((0x9cfa18) | 0) >>> 0), 32); // 6179af: cmp esi, dword ptr [0x9cfa18]
        if (!R.zf) { pc = 0x617a2f; continue; } // 6179b5: jne 0x617a2f
        pc = 0x6179b7; continue;
      case 0x6179b7:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6179b7: test al, al
        if (!R.zf) { pc = 0x6179c5; continue; } // 6179b9: jne 0x6179c5
        pc = 0x6179bb; continue;
      case 0x6179bb:
        R.edi = (0x9d0b50) | 0; // 6179bb: mov edi, 0x9d0b50
        pc = 0x61819a; continue; // 6179c0: jmp 0x61819a
      case 0x6179c5:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6179c5: cmp al, 1
        if (!R.zf) { pc = 0x6179f5; continue; } // 6179c7: jne 0x6179f5
        pc = 0x6179c9; continue;
      case 0x6179c9:
        R.edi = (0x9d0b44) | 0; // 6179c9: mov edi, 0x9d0b44
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 6179ce: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6179d1: xor eax, eax
        R.str('repne scasb'); // 6179d3: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 6179d5: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 6179d7: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 6179d9: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 6179db: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 6179dd: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 6179df: shr ecx, 2
        R.str('rep movsd'); // 6179e2: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 6179e4: mov ecx, eax
        R.eax = (0x1) | 0; // 6179e6: mov eax, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 6179eb: and ecx, 3
        R.str('rep movsb'); // 6179ee: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 6179f0: pop edi
        R.ebx = (R.pop()) | 0; // 6179f1: pop ebx
        R.esi = (R.pop()) | 0; // 6179f2: pop esi
        R.ebp = (R.pop()) | 0; // 6179f3: pop ebp
        return R.ret(0); // 6179f4: ret 
      case 0x6179f5:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6179f5: cmp al, 2
        if (!R.zf) { pc = 0x617a03; continue; } // 6179f7: jne 0x617a03
        pc = 0x6179f9; continue;
      case 0x6179f9:
        R.edi = (0x9d0b38) | 0; // 6179f9: mov edi, 0x9d0b38
        pc = 0x61819a; continue; // 6179fe: jmp 0x61819a
      case 0x617a03:
        R.edi = (0x9d0b2c) | 0; // 617a03: mov edi, 0x9d0b2c
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 617a08: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 617a0b: xor eax, eax
        R.str('repne scasb'); // 617a0d: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 617a0f: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 617a11: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 617a13: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 617a15: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 617a17: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 617a19: shr ecx, 2
        R.str('rep movsd'); // 617a1c: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 617a1e: mov ecx, eax
        R.eax = (0x1) | 0; // 617a20: mov eax, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 617a25: and ecx, 3
        R.str('rep movsb'); // 617a28: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 617a2a: pop edi
        R.ebx = (R.pop()) | 0; // 617a2b: pop ebx
        R.esi = (R.pop()) | 0; // 617a2c: pop esi
        R.ebp = (R.pop()) | 0; // 617a2d: pop ebp
        return R.ret(0); // 617a2e: ret 
      case 0x617a2f:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 617a2f: test al, al
        if (!R.zf) { pc = 0x617a3d; continue; } // 617a31: jne 0x617a3d
        pc = 0x617a33; continue;
      case 0x617a33:
        R.edi = (0x9d0ae4) | 0; // 617a33: mov edi, 0x9d0ae4
        pc = 0x61819a; continue; // 617a38: jmp 0x61819a
      case 0x617a3d:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 617a3d: cmp al, 1
        if (!R.zf) { pc = 0x617a6d; continue; } // 617a3f: jne 0x617a6d
        pc = 0x617a41; continue;
      case 0x617a41:
        R.edi = (0x9d0ad4) | 0; // 617a41: mov edi, 0x9d0ad4
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 617a46: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 617a49: xor eax, eax
        R.str('repne scasb'); // 617a4b: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 617a4d: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 617a4f: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 617a51: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 617a53: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 617a55: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 617a57: shr ecx, 2
        R.str('rep movsd'); // 617a5a: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 617a5c: mov ecx, eax
        R.eax = (0x1) | 0; // 617a5e: mov eax, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 617a63: and ecx, 3
        R.str('rep movsb'); // 617a66: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 617a68: pop edi
        R.ebx = (R.pop()) | 0; // 617a69: pop ebx
        R.esi = (R.pop()) | 0; // 617a6a: pop esi
        R.ebp = (R.pop()) | 0; // 617a6b: pop ebp
        return R.ret(0); // 617a6c: ret 
      case 0x617a6d:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 617a6d: cmp al, 2
        if (!R.zf) { pc = 0x617a7b; continue; } // 617a6f: jne 0x617a7b
        pc = 0x617a71; continue;
      case 0x617a71:
        R.edi = (0x9d0ac4) | 0; // 617a71: mov edi, 0x9d0ac4
        pc = 0x61819a; continue; // 617a76: jmp 0x61819a
      case 0x617a7b:
        R.edi = (0x9d0ab4) | 0; // 617a7b: mov edi, 0x9d0ab4
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 617a80: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 617a83: xor eax, eax
        R.str('repne scasb'); // 617a85: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 617a87: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 617a89: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 617a8b: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 617a8d: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 617a8f: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 617a91: shr ecx, 2
        R.str('rep movsd'); // 617a94: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 617a96: mov ecx, eax
        R.eax = (0x1) | 0; // 617a98: mov eax, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 617a9d: and ecx, 3
        R.str('rep movsb'); // 617aa0: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 617aa2: pop edi
        R.ebx = (R.pop()) | 0; // 617aa3: pop ebx
        R.esi = (R.pop()) | 0; // 617aa4: pop esi
        R.ebp = (R.pop()) | 0; // 617aa5: pop ebp
        return R.ret(0); // 617aa6: ret 
      case 0x617aa7:
        R.call(0x66f4d0, { n: 0, thisEcx: false, calleeClean: false }); // 617aa7: call 0x66f4d0
        R.sub((R.eax >>> 0), 0x5, 32); // 617aac: cmp eax, 5
        if (!R.zf) { pc = 0x617e89; continue; } // 617aaf: jne 0x617e89
        pc = 0x617ab5; continue;
      case 0x617ab5:
        R.push((R.eax >>> 0)); // 617ab5: push eax
        R.push((R.ebx >>> 0)); // 617ab6: push ebx
        R.call(0x545a60, { n: 2, thisEcx: false, calleeClean: false }); // 617ab7: call 0x545a60
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 617abc: mov esi, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9cfa08) | 0) >>> 0)) | 0; // 617abe: mov ecx, dword ptr [0x9cfa08]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 617ac4: add esp, 8
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 617ac7: cmp esi, ecx
        if (!R.zf) { pc = 0x617b55; continue; } // 617ac9: jne 0x617b55
        pc = 0x617acf; continue;
      case 0x617acf:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 617acf: test al, al
        if (!R.zf) { pc = 0x617add; continue; } // 617ad1: jne 0x617add
        pc = 0x617ad3; continue;
      case 0x617ad3:
        R.edi = (0x9d1064) | 0; // 617ad3: mov edi, 0x9d1064
        pc = 0x61819a; continue; // 617ad8: jmp 0x61819a
      case 0x617add:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 617add: cmp al, 1
        if (!R.zf) { pc = 0x617b0d; continue; } // 617adf: jne 0x617b0d
        pc = 0x617ae1; continue;
      case 0x617ae1:
        R.edi = (0x9d1064) | 0; // 617ae1: mov edi, 0x9d1064
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 617ae6: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 617ae9: xor eax, eax
        R.str('repne scasb'); // 617aeb: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 617aed: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 617aef: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 617af1: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 617af3: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 617af5: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 617af7: shr ecx, 2
        R.str('rep movsd'); // 617afa: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 617afc: mov ecx, eax
        R.eax = (0x1) | 0; // 617afe: mov eax, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 617b03: and ecx, 3
        R.str('rep movsb'); // 617b06: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 617b08: pop edi
        R.ebx = (R.pop()) | 0; // 617b09: pop ebx
        R.esi = (R.pop()) | 0; // 617b0a: pop esi
        R.ebp = (R.pop()) | 0; // 617b0b: pop ebp
        return R.ret(0); // 617b0c: ret 
      case 0x617b0d:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 617b0d: cmp al, 2
        if (!R.zf) { pc = 0x617b1b; continue; } // 617b0f: jne 0x617b1b
        pc = 0x617b11; continue;
      case 0x617b11:
        R.edi = (0x9d104c) | 0; // 617b11: mov edi, 0x9d104c
        pc = 0x61819a; continue; // 617b16: jmp 0x61819a
      case 0x617b1b:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 617b1b: cmp al, 3
        if (!R.zf) { pc = 0x617b4b; continue; } // 617b1d: jne 0x617b4b
        pc = 0x617b1f; continue;
      case 0x617b1f:
        R.edi = (0x9d0d44) | 0; // 617b1f: mov edi, 0x9d0d44
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 617b24: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 617b27: xor eax, eax
        R.str('repne scasb'); // 617b29: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 617b2b: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 617b2d: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 617b2f: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 617b31: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 617b33: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 617b35: shr ecx, 2
        R.str('rep movsd'); // 617b38: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 617b3a: mov ecx, eax
        R.eax = (0x1) | 0; // 617b3c: mov eax, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 617b41: and ecx, 3
        R.str('rep movsb'); // 617b44: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 617b46: pop edi
        R.ebx = (R.pop()) | 0; // 617b47: pop ebx
        R.esi = (R.pop()) | 0; // 617b48: pop esi
        R.ebp = (R.pop()) | 0; // 617b49: pop ebp
        return R.ret(0); // 617b4a: ret 
      case 0x617b4b:
        R.edi = (0x9d0d38) | 0; // 617b4b: mov edi, 0x9d0d38
        pc = 0x61819a; continue; // 617b50: jmp 0x61819a
      case 0x617b55:
        R.sub((R.esi >>> 0), R.m.u32(((0x9cfa0c) | 0) >>> 0), 32); // 617b55: cmp esi, dword ptr [0x9cfa0c]
        if (!R.zf) { pc = 0x617c09; continue; } // 617b5b: jne 0x617c09
        pc = 0x617b61; continue;
      case 0x617b61:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 617b61: test al, al
        if (!R.zf) { pc = 0x617b91; continue; } // 617b63: jne 0x617b91
        pc = 0x617b65; continue;
      case 0x617b65:
        R.edi = (0x9d0d2c) | 0; // 617b65: mov edi, 0x9d0d2c
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 617b6a: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 617b6d: xor eax, eax
        R.str('repne scasb'); // 617b6f: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 617b71: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 617b73: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 617b75: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 617b77: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 617b79: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 617b7b: shr ecx, 2
        R.str('rep movsd'); // 617b7e: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 617b80: mov ecx, eax
        R.eax = (0x1) | 0; // 617b82: mov eax, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 617b87: and ecx, 3
        R.str('rep movsb'); // 617b8a: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 617b8c: pop edi
        R.ebx = (R.pop()) | 0; // 617b8d: pop ebx
        R.esi = (R.pop()) | 0; // 617b8e: pop esi
        R.ebp = (R.pop()) | 0; // 617b8f: pop ebp
        return R.ret(0); // 617b90: ret 
      case 0x617b91:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 617b91: cmp al, 1
        if (!R.zf) { pc = 0x617b9f; continue; } // 617b93: jne 0x617b9f
        pc = 0x617b95; continue;
      case 0x617b95:
        R.edi = (0x9d0d2c) | 0; // 617b95: mov edi, 0x9d0d2c
        pc = 0x61819a; continue; // 617b9a: jmp 0x61819a
      case 0x617b9f:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 617b9f: cmp al, 2
        if (!R.zf) { pc = 0x617bcf; continue; } // 617ba1: jne 0x617bcf
        pc = 0x617ba3; continue;
      case 0x617ba3:
        R.edi = (0x9d0d20) | 0; // 617ba3: mov edi, 0x9d0d20
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 617ba8: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 617bab: xor eax, eax
        R.str('repne scasb'); // 617bad: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 617baf: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 617bb1: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 617bb3: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 617bb5: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 617bb7: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 617bb9: shr ecx, 2
        R.str('rep movsd'); // 617bbc: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 617bbe: mov ecx, eax
        R.eax = (0x1) | 0; // 617bc0: mov eax, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 617bc5: and ecx, 3
        R.str('rep movsb'); // 617bc8: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 617bca: pop edi
        R.ebx = (R.pop()) | 0; // 617bcb: pop ebx
        R.esi = (R.pop()) | 0; // 617bcc: pop esi
        R.ebp = (R.pop()) | 0; // 617bcd: pop ebp
        return R.ret(0); // 617bce: ret 
      case 0x617bcf:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 617bcf: cmp al, 3
        pc = 0x617bd1; continue;
      case 0x617bd1:
        if (!R.zf) { pc = 0x617bdd; continue; } // 617bd1: jne 0x617bdd
        pc = 0x617bd3; continue;
      case 0x617bd3:
        R.edi = (0x9d0d14) | 0; // 617bd3: mov edi, 0x9d0d14
        pc = 0x61819a; continue; // 617bd8: jmp 0x61819a
      case 0x617bdd:
        R.edi = (0x9d0d08) | 0; // 617bdd: mov edi, 0x9d0d08
        pc = 0x617be2; continue;
      case 0x617be2:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 617be2: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 617be5: xor eax, eax
        R.str('repne scasb'); // 617be7: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 617be9: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 617beb: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 617bed: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 617bef: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 617bf1: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 617bf3: shr ecx, 2
        R.str('rep movsd'); // 617bf6: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 617bf8: mov ecx, eax
        R.eax = (0x1) | 0; // 617bfa: mov eax, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 617bff: and ecx, 3
        R.str('rep movsb'); // 617c02: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 617c04: pop edi
        R.ebx = (R.pop()) | 0; // 617c05: pop ebx
        R.esi = (R.pop()) | 0; // 617c06: pop esi
        R.ebp = (R.pop()) | 0; // 617c07: pop ebp
        return R.ret(0); // 617c08: ret 
      case 0x617c09:
        R.sub((R.esi >>> 0), R.m.u32(((0x9cfa10) | 0) >>> 0), 32); // 617c09: cmp esi, dword ptr [0x9cfa10]
        if (!R.zf) { pc = 0x617c9b; continue; } // 617c0f: jne 0x617c9b
        pc = 0x617c15; continue;
      case 0x617c15:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 617c15: test al, al
        if (!R.zf) { pc = 0x617c23; continue; } // 617c17: jne 0x617c23
        pc = 0x617c19; continue;
      case 0x617c19:
        R.edi = (0x9e20f4) | 0; // 617c19: mov edi, 0x9e20f4
        pc = 0x61819a; continue; // 617c1e: jmp 0x61819a
      case 0x617c23:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 617c23: cmp al, 1
        if (!R.zf) { pc = 0x617c53; continue; } // 617c25: jne 0x617c53
        pc = 0x617c27; continue;
      case 0x617c27:
        R.edi = (0x9e20f4) | 0; // 617c27: mov edi, 0x9e20f4
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 617c2c: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 617c2f: xor eax, eax
        R.str('repne scasb'); // 617c31: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 617c33: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 617c35: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 617c37: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 617c39: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 617c3b: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 617c3d: shr ecx, 2
        R.str('rep movsd'); // 617c40: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 617c42: mov ecx, eax
        R.eax = (0x1) | 0; // 617c44: mov eax, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 617c49: and ecx, 3
        R.str('rep movsb'); // 617c4c: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 617c4e: pop edi
        R.ebx = (R.pop()) | 0; // 617c4f: pop ebx
        R.esi = (R.pop()) | 0; // 617c50: pop esi
        R.ebp = (R.pop()) | 0; // 617c51: pop ebp
        return R.ret(0); // 617c52: ret 
      case 0x617c53:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 617c53: cmp al, 2
        if (!R.zf) { pc = 0x617c61; continue; } // 617c55: jne 0x617c61
        pc = 0x617c57; continue;
      case 0x617c57:
        R.edi = (0x9e20ec) | 0; // 617c57: mov edi, 0x9e20ec
        pc = 0x61819a; continue; // 617c5c: jmp 0x61819a
      case 0x617c61:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 617c61: cmp al, 3
        if (!R.zf) { pc = 0x617c91; continue; } // 617c63: jne 0x617c91
        pc = 0x617c65; continue;
      case 0x617c65:
        R.edi = (0x9e20e0) | 0; // 617c65: mov edi, 0x9e20e0
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 617c6a: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 617c6d: xor eax, eax
        R.str('repne scasb'); // 617c6f: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 617c71: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 617c73: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 617c75: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 617c77: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 617c79: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 617c7b: shr ecx, 2
        R.str('rep movsd'); // 617c7e: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 617c80: mov ecx, eax
        R.eax = (0x1) | 0; // 617c82: mov eax, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 617c87: and ecx, 3
        R.str('rep movsb'); // 617c8a: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 617c8c: pop edi
        R.ebx = (R.pop()) | 0; // 617c8d: pop ebx
        R.esi = (R.pop()) | 0; // 617c8e: pop esi
        R.ebp = (R.pop()) | 0; // 617c8f: pop ebp
        return R.ret(0); // 617c90: ret 
      case 0x617c91:
        R.edi = (0x9e20d4) | 0; // 617c91: mov edi, 0x9e20d4
        pc = 0x61819a; continue; // 617c96: jmp 0x61819a
      case 0x617c9b:
        R.sub((R.esi >>> 0), R.m.u32(((0x9cfa14) | 0) >>> 0), 32); // 617c9b: cmp esi, dword ptr [0x9cfa14]
        if (!R.zf) { pc = 0x617d4f; continue; } // 617ca1: jne 0x617d4f
        pc = 0x617ca7; continue;
      case 0x617ca7:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 617ca7: test al, al
        if (!R.zf) { pc = 0x617cd7; continue; } // 617ca9: jne 0x617cd7
        pc = 0x617cab; continue;
      case 0x617cab:
        R.edi = (0x9d08cc) | 0; // 617cab: mov edi, 0x9d08cc
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 617cb0: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 617cb3: xor eax, eax
        R.str('repne scasb'); // 617cb5: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 617cb7: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 617cb9: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 617cbb: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 617cbd: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 617cbf: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 617cc1: shr ecx, 2
        R.str('rep movsd'); // 617cc4: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 617cc6: mov ecx, eax
        R.eax = (0x1) | 0; // 617cc8: mov eax, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 617ccd: and ecx, 3
        R.str('rep movsb'); // 617cd0: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 617cd2: pop edi
        R.ebx = (R.pop()) | 0; // 617cd3: pop ebx
        R.esi = (R.pop()) | 0; // 617cd4: pop esi
        R.ebp = (R.pop()) | 0; // 617cd5: pop ebp
        return R.ret(0); // 617cd6: ret 
      case 0x617cd7:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 617cd7: cmp al, 1
        if (!R.zf) { pc = 0x617ce5; continue; } // 617cd9: jne 0x617ce5
        pc = 0x617cdb; continue;
      case 0x617cdb:
        R.edi = (0x9d08cc) | 0; // 617cdb: mov edi, 0x9d08cc
        pc = 0x61819a; continue; // 617ce0: jmp 0x61819a
      case 0x617ce5:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 617ce5: cmp al, 2
        if (!R.zf) { pc = 0x617d15; continue; } // 617ce7: jne 0x617d15
        pc = 0x617ce9; continue;
      case 0x617ce9:
        R.edi = (0x9d08bc) | 0; // 617ce9: mov edi, 0x9d08bc
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 617cee: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 617cf1: xor eax, eax
        R.str('repne scasb'); // 617cf3: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 617cf5: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 617cf7: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 617cf9: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 617cfb: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 617cfd: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 617cff: shr ecx, 2
        R.str('rep movsd'); // 617d02: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 617d04: mov ecx, eax
        R.eax = (0x1) | 0; // 617d06: mov eax, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 617d0b: and ecx, 3
        R.str('rep movsb'); // 617d0e: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 617d10: pop edi
        R.ebx = (R.pop()) | 0; // 617d11: pop ebx
        R.esi = (R.pop()) | 0; // 617d12: pop esi
        R.ebp = (R.pop()) | 0; // 617d13: pop ebp
        return R.ret(0); // 617d14: ret 
      case 0x617d15:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 617d15: cmp al, 3
        if (!R.zf) { pc = 0x617d23; continue; } // 617d17: jne 0x617d23
        pc = 0x617d19; continue;
      case 0x617d19:
        R.edi = (0x9d08ac) | 0; // 617d19: mov edi, 0x9d08ac
        pc = 0x61819a; continue; // 617d1e: jmp 0x61819a
      case 0x617d23:
        R.edi = (0x9d089c) | 0; // 617d23: mov edi, 0x9d089c
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 617d28: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 617d2b: xor eax, eax
        R.str('repne scasb'); // 617d2d: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 617d2f: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 617d31: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 617d33: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 617d35: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 617d37: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 617d39: shr ecx, 2
        R.str('rep movsd'); // 617d3c: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 617d3e: mov ecx, eax
        R.eax = (0x1) | 0; // 617d40: mov eax, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 617d45: and ecx, 3
        R.str('rep movsb'); // 617d48: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 617d4a: pop edi
        R.ebx = (R.pop()) | 0; // 617d4b: pop ebx
        R.esi = (R.pop()) | 0; // 617d4c: pop esi
        R.ebp = (R.pop()) | 0; // 617d4d: pop ebp
        return R.ret(0); // 617d4e: ret 
      case 0x617d4f:
        R.sub((R.esi >>> 0), R.m.u32(((0x9cfa18) | 0) >>> 0), 32); // 617d4f: cmp esi, dword ptr [0x9cfa18]
        if (!R.zf) { pc = 0x617de1; continue; } // 617d55: jne 0x617de1
        pc = 0x617d5b; continue;
      case 0x617d5b:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 617d5b: test al, al
        if (!R.zf) { pc = 0x617d69; continue; } // 617d5d: jne 0x617d69
        pc = 0x617d5f; continue;
      case 0x617d5f:
        R.edi = (0x9d0890) | 0; // 617d5f: mov edi, 0x9d0890
        pc = 0x61819a; continue; // 617d64: jmp 0x61819a
      case 0x617d69:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 617d69: cmp al, 1
        if (!R.zf) { pc = 0x617d99; continue; } // 617d6b: jne 0x617d99
        pc = 0x617d6d; continue;
      case 0x617d6d:
        R.edi = (0x9d0890) | 0; // 617d6d: mov edi, 0x9d0890
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 617d72: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 617d75: xor eax, eax
        R.str('repne scasb'); // 617d77: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 617d79: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 617d7b: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 617d7d: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 617d7f: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 617d81: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 617d83: shr ecx, 2
        R.str('rep movsd'); // 617d86: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 617d88: mov ecx, eax
        R.eax = (0x1) | 0; // 617d8a: mov eax, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 617d8f: and ecx, 3
        R.str('rep movsb'); // 617d92: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 617d94: pop edi
        R.ebx = (R.pop()) | 0; // 617d95: pop ebx
        R.esi = (R.pop()) | 0; // 617d96: pop esi
        R.ebp = (R.pop()) | 0; // 617d97: pop ebp
        return R.ret(0); // 617d98: ret 
      case 0x617d99:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 617d99: cmp al, 2
        if (!R.zf) { pc = 0x617da7; continue; } // 617d9b: jne 0x617da7
        pc = 0x617d9d; continue;
      case 0x617d9d:
        R.edi = (0x9d0884) | 0; // 617d9d: mov edi, 0x9d0884
        pc = 0x61819a; continue; // 617da2: jmp 0x61819a
      case 0x617da7:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 617da7: cmp al, 3
        if (!R.zf) { pc = 0x617dd7; continue; } // 617da9: jne 0x617dd7
        pc = 0x617dab; continue;
      case 0x617dab:
        R.edi = (0x9d0878) | 0; // 617dab: mov edi, 0x9d0878
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 617db0: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 617db3: xor eax, eax
        R.str('repne scasb'); // 617db5: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 617db7: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 617db9: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 617dbb: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 617dbd: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 617dbf: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 617dc1: shr ecx, 2
        R.str('rep movsd'); // 617dc4: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 617dc6: mov ecx, eax
        R.eax = (0x1) | 0; // 617dc8: mov eax, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 617dcd: and ecx, 3
        R.str('rep movsb'); // 617dd0: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 617dd2: pop edi
        R.ebx = (R.pop()) | 0; // 617dd3: pop ebx
        R.esi = (R.pop()) | 0; // 617dd4: pop esi
        R.ebp = (R.pop()) | 0; // 617dd5: pop ebp
        return R.ret(0); // 617dd6: ret 
      case 0x617dd7:
        R.edi = (0x9d086c) | 0; // 617dd7: mov edi, 0x9d086c
        pc = 0x61819a; continue; // 617ddc: jmp 0x61819a
      case 0x617de1:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 617de1: test al, al
        if (!R.zf) { pc = 0x617e11; continue; } // 617de3: jne 0x617e11
        pc = 0x617de5; continue;
      case 0x617de5:
        R.edi = (0x9d085c) | 0; // 617de5: mov edi, 0x9d085c
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 617dea: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 617ded: xor eax, eax
        R.str('repne scasb'); // 617def: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 617df1: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 617df3: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 617df5: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 617df7: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 617df9: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 617dfb: shr ecx, 2
        R.str('rep movsd'); // 617dfe: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 617e00: mov ecx, eax
        R.eax = (0x1) | 0; // 617e02: mov eax, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 617e07: and ecx, 3
        R.str('rep movsb'); // 617e0a: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 617e0c: pop edi
        R.ebx = (R.pop()) | 0; // 617e0d: pop ebx
        R.esi = (R.pop()) | 0; // 617e0e: pop esi
        R.ebp = (R.pop()) | 0; // 617e0f: pop ebp
        return R.ret(0); // 617e10: ret 
      case 0x617e11:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 617e11: cmp al, 1
        if (!R.zf) { pc = 0x617e1f; continue; } // 617e13: jne 0x617e1f
        pc = 0x617e15; continue;
      case 0x617e15:
        R.edi = (0x9d085c) | 0; // 617e15: mov edi, 0x9d085c
        pc = 0x61819a; continue; // 617e1a: jmp 0x61819a
      case 0x617e1f:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 617e1f: cmp al, 2
        if (!R.zf) { pc = 0x617e4f; continue; } // 617e21: jne 0x617e4f
        pc = 0x617e23; continue;
      case 0x617e23:
        R.edi = (0x9d084c) | 0; // 617e23: mov edi, 0x9d084c
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 617e28: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 617e2b: xor eax, eax
        R.str('repne scasb'); // 617e2d: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 617e2f: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 617e31: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 617e33: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 617e35: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 617e37: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 617e39: shr ecx, 2
        R.str('rep movsd'); // 617e3c: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 617e3e: mov ecx, eax
        R.eax = (0x1) | 0; // 617e40: mov eax, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 617e45: and ecx, 3
        R.str('rep movsb'); // 617e48: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 617e4a: pop edi
        R.ebx = (R.pop()) | 0; // 617e4b: pop ebx
        R.esi = (R.pop()) | 0; // 617e4c: pop esi
        R.ebp = (R.pop()) | 0; // 617e4d: pop ebp
        return R.ret(0); // 617e4e: ret 
      case 0x617e4f:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 617e4f: cmp al, 3
        if (!R.zf) { pc = 0x617e5d; continue; } // 617e51: jne 0x617e5d
        pc = 0x617e53; continue;
      case 0x617e53:
        R.edi = (0x9d083c) | 0; // 617e53: mov edi, 0x9d083c
        pc = 0x61819a; continue; // 617e58: jmp 0x61819a
      case 0x617e5d:
        R.edi = (0x9d082c) | 0; // 617e5d: mov edi, 0x9d082c
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 617e62: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 617e65: xor eax, eax
        R.str('repne scasb'); // 617e67: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 617e69: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 617e6b: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 617e6d: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 617e6f: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 617e71: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 617e73: shr ecx, 2
        R.str('rep movsd'); // 617e76: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 617e78: mov ecx, eax
        R.eax = (0x1) | 0; // 617e7a: mov eax, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 617e7f: and ecx, 3
        R.str('rep movsb'); // 617e82: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 617e84: pop edi
        R.ebx = (R.pop()) | 0; // 617e85: pop ebx
        R.esi = (R.pop()) | 0; // 617e86: pop esi
        R.ebp = (R.pop()) | 0; // 617e87: pop ebp
        return R.ret(0); // 617e88: ret 
      case 0x617e89:
        R.call(0x66f4d0, { n: 0, thisEcx: false, calleeClean: false }); // 617e89: call 0x66f4d0
        R.sub((R.eax >>> 0), 0x4, 32); // 617e8e: cmp eax, 4
        if (!R.zf) { pc = 0x618197; continue; } // 617e91: jne 0x618197
        pc = 0x617e97; continue;
      case 0x617e97:
        R.push((R.eax >>> 0)); // 617e97: push eax
        R.push((R.ebx >>> 0)); // 617e98: push ebx
        R.call(0x545a60, { n: 2, thisEcx: false, calleeClean: false }); // 617e99: call 0x545a60
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 617e9e: mov esi, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9cfa08) | 0) >>> 0)) | 0; // 617ea0: mov ecx, dword ptr [0x9cfa08]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 617ea6: add esp, 8
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 617ea9: cmp esi, ecx
        if (!R.zf) { pc = 0x617f25; continue; } // 617eab: jne 0x617f25
        pc = 0x617ead; continue;
      case 0x617ead:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 617ead: test al, al
        if (!R.zf) { pc = 0x617ebb; continue; } // 617eaf: jne 0x617ebb
        pc = 0x617eb1; continue;
      case 0x617eb1:
        R.edi = (0x9d1064) | 0; // 617eb1: mov edi, 0x9d1064
        pc = 0x61819a; continue; // 617eb6: jmp 0x61819a
      case 0x617ebb:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 617ebb: cmp al, 1
        if (!R.zf) { pc = 0x617eeb; continue; } // 617ebd: jne 0x617eeb
        pc = 0x617ebf; continue;
      case 0x617ebf:
        R.edi = (0x9d1058) | 0; // 617ebf: mov edi, 0x9d1058
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 617ec4: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 617ec7: xor eax, eax
        R.str('repne scasb'); // 617ec9: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 617ecb: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 617ecd: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 617ecf: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 617ed1: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 617ed3: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 617ed5: shr ecx, 2
        R.str('rep movsd'); // 617ed8: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 617eda: mov ecx, eax
        R.eax = (0x1) | 0; // 617edc: mov eax, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 617ee1: and ecx, 3
        R.str('rep movsb'); // 617ee4: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 617ee6: pop edi
        R.ebx = (R.pop()) | 0; // 617ee7: pop ebx
        R.esi = (R.pop()) | 0; // 617ee8: pop esi
        R.ebp = (R.pop()) | 0; // 617ee9: pop ebp
        return R.ret(0); // 617eea: ret 
      case 0x617eeb:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 617eeb: cmp al, 2
        if (!R.zf) { pc = 0x617ef9; continue; } // 617eed: jne 0x617ef9
        pc = 0x617eef; continue;
      case 0x617eef:
        R.edi = (0x9d104c) | 0; // 617eef: mov edi, 0x9d104c
        pc = 0x61819a; continue; // 617ef4: jmp 0x61819a
      case 0x617ef9:
        R.edi = (0x9d1040) | 0; // 617ef9: mov edi, 0x9d1040
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 617efe: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 617f01: xor eax, eax
        R.str('repne scasb'); // 617f03: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 617f05: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 617f07: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 617f09: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 617f0b: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 617f0d: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 617f0f: shr ecx, 2
        R.str('rep movsd'); // 617f12: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 617f14: mov ecx, eax
        R.eax = (0x1) | 0; // 617f16: mov eax, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 617f1b: and ecx, 3
        R.str('rep movsb'); // 617f1e: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 617f20: pop edi
        R.ebx = (R.pop()) | 0; // 617f21: pop ebx
        R.esi = (R.pop()) | 0; // 617f22: pop esi
        R.ebp = (R.pop()) | 0; // 617f23: pop ebp
        return R.ret(0); // 617f24: ret 
      case 0x617f25:
        R.sub((R.esi >>> 0), R.m.u32(((0x9cfa0c) | 0) >>> 0), 32); // 617f25: cmp esi, dword ptr [0x9cfa0c]
        if (!R.zf) { pc = 0x617fa5; continue; } // 617f2b: jne 0x617fa5
        pc = 0x617f2d; continue;
      case 0x617f2d:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 617f2d: test al, al
        if (!R.zf) { pc = 0x617f3b; continue; } // 617f2f: jne 0x617f3b
        pc = 0x617f31; continue;
      case 0x617f31:
        R.edi = (0x9d1034) | 0; // 617f31: mov edi, 0x9d1034
        pc = 0x61819a; continue; // 617f36: jmp 0x61819a
      case 0x617f3b:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 617f3b: cmp al, 1
        if (!R.zf) { pc = 0x617f6b; continue; } // 617f3d: jne 0x617f6b
        pc = 0x617f3f; continue;
      case 0x617f3f:
        R.edi = (0x9d1028) | 0; // 617f3f: mov edi, 0x9d1028
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 617f44: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 617f47: xor eax, eax
        R.str('repne scasb'); // 617f49: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 617f4b: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 617f4d: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 617f4f: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 617f51: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 617f53: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 617f55: shr ecx, 2
        R.str('rep movsd'); // 617f58: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 617f5a: mov ecx, eax
        R.eax = (0x1) | 0; // 617f5c: mov eax, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 617f61: and ecx, 3
        R.str('rep movsb'); // 617f64: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 617f66: pop edi
        R.ebx = (R.pop()) | 0; // 617f67: pop ebx
        R.esi = (R.pop()) | 0; // 617f68: pop esi
        R.ebp = (R.pop()) | 0; // 617f69: pop ebp
        return R.ret(0); // 617f6a: ret 
      case 0x617f6b:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 617f6b: cmp al, 2
        if (!R.zf) { pc = 0x617f79; continue; } // 617f6d: jne 0x617f79
        pc = 0x617f6f; continue;
      case 0x617f6f:
        R.edi = (0x9d101c) | 0; // 617f6f: mov edi, 0x9d101c
        pc = 0x61819a; continue; // 617f74: jmp 0x61819a
      case 0x617f79:
        R.edi = (0x9d1010) | 0; // 617f79: mov edi, 0x9d1010
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 617f7e: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 617f81: xor eax, eax
        R.str('repne scasb'); // 617f83: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 617f85: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 617f87: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 617f89: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 617f8b: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 617f8d: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 617f8f: shr ecx, 2
        R.str('rep movsd'); // 617f92: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 617f94: mov ecx, eax
        R.eax = (0x1) | 0; // 617f96: mov eax, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 617f9b: and ecx, 3
        R.str('rep movsb'); // 617f9e: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 617fa0: pop edi
        R.ebx = (R.pop()) | 0; // 617fa1: pop ebx
        R.esi = (R.pop()) | 0; // 617fa2: pop esi
        R.ebp = (R.pop()) | 0; // 617fa3: pop ebp
        return R.ret(0); // 617fa4: ret 
      case 0x617fa5:
        R.sub((R.esi >>> 0), R.m.u32(((0x9cfa10) | 0) >>> 0), 32); // 617fa5: cmp esi, dword ptr [0x9cfa10]
        if (!R.zf) { pc = 0x618025; continue; } // 617fab: jne 0x618025
        pc = 0x617fad; continue;
      case 0x617fad:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 617fad: test al, al
        if (!R.zf) { pc = 0x617fbb; continue; } // 617faf: jne 0x617fbb
        pc = 0x617fb1; continue;
      case 0x617fb1:
        R.edi = (0x9e20f4) | 0; // 617fb1: mov edi, 0x9e20f4
        pc = 0x61819a; continue; // 617fb6: jmp 0x61819a
      case 0x617fbb:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 617fbb: cmp al, 1
        if (!R.zf) { pc = 0x617feb; continue; } // 617fbd: jne 0x617feb
        pc = 0x617fbf; continue;
      case 0x617fbf:
        R.edi = (0x9e20cc) | 0; // 617fbf: mov edi, 0x9e20cc
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 617fc4: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 617fc7: xor eax, eax
        R.str('repne scasb'); // 617fc9: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 617fcb: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 617fcd: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 617fcf: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 617fd1: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 617fd3: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 617fd5: shr ecx, 2
        R.str('rep movsd'); // 617fd8: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 617fda: mov ecx, eax
        R.eax = (0x1) | 0; // 617fdc: mov eax, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 617fe1: and ecx, 3
        R.str('rep movsb'); // 617fe4: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 617fe6: pop edi
        R.ebx = (R.pop()) | 0; // 617fe7: pop ebx
        R.esi = (R.pop()) | 0; // 617fe8: pop esi
        R.ebp = (R.pop()) | 0; // 617fe9: pop ebp
        return R.ret(0); // 617fea: ret 
      case 0x617feb:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 617feb: cmp al, 2
        if (!R.zf) { pc = 0x617ff9; continue; } // 617fed: jne 0x617ff9
        pc = 0x617fef; continue;
      case 0x617fef:
        R.edi = (0x9e20ec) | 0; // 617fef: mov edi, 0x9e20ec
        pc = 0x61819a; continue; // 617ff4: jmp 0x61819a
      case 0x617ff9:
        R.edi = (0x9e20c4) | 0; // 617ff9: mov edi, 0x9e20c4
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 617ffe: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 618001: xor eax, eax
        R.str('repne scasb'); // 618003: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 618005: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 618007: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 618009: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 61800b: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 61800d: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 61800f: shr ecx, 2
        R.str('rep movsd'); // 618012: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 618014: mov ecx, eax
        R.eax = (0x1) | 0; // 618016: mov eax, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 61801b: and ecx, 3
        R.str('rep movsb'); // 61801e: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 618020: pop edi
        R.ebx = (R.pop()) | 0; // 618021: pop ebx
        R.esi = (R.pop()) | 0; // 618022: pop esi
        R.ebp = (R.pop()) | 0; // 618023: pop ebp
        return R.ret(0); // 618024: ret 
      case 0x618025:
        R.sub((R.esi >>> 0), R.m.u32(((0x9cfa14) | 0) >>> 0), 32); // 618025: cmp esi, dword ptr [0x9cfa14]
        if (!R.zf) { pc = 0x6180a5; continue; } // 61802b: jne 0x6180a5
        pc = 0x61802d; continue;
      case 0x61802d:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 61802d: test al, al
        if (!R.zf) { pc = 0x61803b; continue; } // 61802f: jne 0x61803b
        pc = 0x618031; continue;
      case 0x618031:
        R.edi = (0x9d0eb0) | 0; // 618031: mov edi, 0x9d0eb0
        pc = 0x61819a; continue; // 618036: jmp 0x61819a
      case 0x61803b:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 61803b: cmp al, 1
        if (!R.zf) { pc = 0x61806b; continue; } // 61803d: jne 0x61806b
        pc = 0x61803f; continue;
      case 0x61803f:
        R.edi = (0x9d0ea0) | 0; // 61803f: mov edi, 0x9d0ea0
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 618044: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 618047: xor eax, eax
        R.str('repne scasb'); // 618049: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 61804b: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 61804d: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 61804f: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 618051: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 618053: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 618055: shr ecx, 2
        R.str('rep movsd'); // 618058: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 61805a: mov ecx, eax
        R.eax = (0x1) | 0; // 61805c: mov eax, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 618061: and ecx, 3
        R.str('rep movsb'); // 618064: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 618066: pop edi
        R.ebx = (R.pop()) | 0; // 618067: pop ebx
        R.esi = (R.pop()) | 0; // 618068: pop esi
        R.ebp = (R.pop()) | 0; // 618069: pop ebp
        return R.ret(0); // 61806a: ret 
      case 0x61806b:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 61806b: cmp al, 2
        if (!R.zf) { pc = 0x618079; continue; } // 61806d: jne 0x618079
        pc = 0x61806f; continue;
      case 0x61806f:
        R.edi = (0x9d0e90) | 0; // 61806f: mov edi, 0x9d0e90
        pc = 0x61819a; continue; // 618074: jmp 0x61819a
      case 0x618079:
        R.edi = (0x9d0e80) | 0; // 618079: mov edi, 0x9d0e80
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 61807e: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 618081: xor eax, eax
        R.str('repne scasb'); // 618083: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 618085: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 618087: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 618089: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 61808b: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 61808d: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 61808f: shr ecx, 2
        R.str('rep movsd'); // 618092: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 618094: mov ecx, eax
        R.eax = (0x1) | 0; // 618096: mov eax, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 61809b: and ecx, 3
        R.str('rep movsb'); // 61809e: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 6180a0: pop edi
        R.ebx = (R.pop()) | 0; // 6180a1: pop ebx
        R.esi = (R.pop()) | 0; // 6180a2: pop esi
        R.ebp = (R.pop()) | 0; // 6180a3: pop ebp
        return R.ret(0); // 6180a4: ret 
      case 0x6180a5:
        R.sub((R.esi >>> 0), R.m.u32(((0x9cfa18) | 0) >>> 0), 32); // 6180a5: cmp esi, dword ptr [0x9cfa18]
        if (!R.zf) { pc = 0x618125; continue; } // 6180ab: jne 0x618125
        pc = 0x6180ad; continue;
      case 0x6180ad:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6180ad: test al, al
        if (!R.zf) { pc = 0x6180bb; continue; } // 6180af: jne 0x6180bb
        pc = 0x6180b1; continue;
      case 0x6180b1:
        R.edi = (0x9d0e74) | 0; // 6180b1: mov edi, 0x9d0e74
        pc = 0x61819a; continue; // 6180b6: jmp 0x61819a
      case 0x6180bb:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6180bb: cmp al, 1
        if (!R.zf) { pc = 0x6180eb; continue; } // 6180bd: jne 0x6180eb
        pc = 0x6180bf; continue;
      case 0x6180bf:
        R.edi = (0x9d0e68) | 0; // 6180bf: mov edi, 0x9d0e68
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 6180c4: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6180c7: xor eax, eax
        R.str('repne scasb'); // 6180c9: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 6180cb: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 6180cd: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 6180cf: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 6180d1: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 6180d3: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 6180d5: shr ecx, 2
        R.str('rep movsd'); // 6180d8: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 6180da: mov ecx, eax
        R.eax = (0x1) | 0; // 6180dc: mov eax, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 6180e1: and ecx, 3
        R.str('rep movsb'); // 6180e4: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 6180e6: pop edi
        R.ebx = (R.pop()) | 0; // 6180e7: pop ebx
        R.esi = (R.pop()) | 0; // 6180e8: pop esi
        R.ebp = (R.pop()) | 0; // 6180e9: pop ebp
        return R.ret(0); // 6180ea: ret 
      case 0x6180eb:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6180eb: cmp al, 2
        if (!R.zf) { pc = 0x6180f9; continue; } // 6180ed: jne 0x6180f9
        pc = 0x6180ef; continue;
      case 0x6180ef:
        R.edi = (0x9d0e5c) | 0; // 6180ef: mov edi, 0x9d0e5c
        pc = 0x61819a; continue; // 6180f4: jmp 0x61819a
      case 0x6180f9:
        R.edi = (0x9d0e50) | 0; // 6180f9: mov edi, 0x9d0e50
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 6180fe: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 618101: xor eax, eax
        R.str('repne scasb'); // 618103: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 618105: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 618107: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 618109: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 61810b: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 61810d: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 61810f: shr ecx, 2
        R.str('rep movsd'); // 618112: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 618114: mov ecx, eax
        R.eax = (0x1) | 0; // 618116: mov eax, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 61811b: and ecx, 3
        R.str('rep movsb'); // 61811e: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 618120: pop edi
        R.ebx = (R.pop()) | 0; // 618121: pop ebx
        R.esi = (R.pop()) | 0; // 618122: pop esi
        R.ebp = (R.pop()) | 0; // 618123: pop ebp
        return R.ret(0); // 618124: ret 
      case 0x618125:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 618125: test al, al
        if (!R.zf) { pc = 0x618130; continue; } // 618127: jne 0x618130
        pc = 0x618129; continue;
      case 0x618129:
        R.edi = (0x9d0e10) | 0; // 618129: mov edi, 0x9d0e10
        pc = 0x61819a; continue; // 61812e: jmp 0x61819a
      case 0x618130:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 618130: cmp al, 1
        if (!R.zf) { pc = 0x618160; continue; } // 618132: jne 0x618160
        pc = 0x618134; continue;
      case 0x618134:
        R.edi = (0x9d0e00) | 0; // 618134: mov edi, 0x9d0e00
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 618139: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 61813c: xor eax, eax
        R.str('repne scasb'); // 61813e: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 618140: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 618142: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 618144: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 618146: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 618148: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 61814a: shr ecx, 2
        R.str('rep movsd'); // 61814d: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 61814f: mov ecx, eax
        R.eax = (0x1) | 0; // 618151: mov eax, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 618156: and ecx, 3
        R.str('rep movsb'); // 618159: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 61815b: pop edi
        R.ebx = (R.pop()) | 0; // 61815c: pop ebx
        R.esi = (R.pop()) | 0; // 61815d: pop esi
        R.ebp = (R.pop()) | 0; // 61815e: pop ebp
        return R.ret(0); // 61815f: ret 
      case 0x618160:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 618160: cmp al, 2
        if (!R.zf) { pc = 0x61816b; continue; } // 618162: jne 0x61816b
        pc = 0x618164; continue;
      case 0x618164:
        R.edi = (0x9d0df0) | 0; // 618164: mov edi, 0x9d0df0
        pc = 0x61819a; continue; // 618169: jmp 0x61819a
      case 0x61816b:
        R.edi = (0x9d0de0) | 0; // 61816b: mov edi, 0x9d0de0
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 618170: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 618173: xor eax, eax
        R.str('repne scasb'); // 618175: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 618177: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 618179: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 61817b: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 61817d: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 61817f: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 618181: shr ecx, 2
        R.str('rep movsd'); // 618184: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 618186: mov ecx, eax
        R.eax = (0x1) | 0; // 618188: mov eax, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 61818d: and ecx, 3
        R.str('rep movsb'); // 618190: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 618192: pop edi
        R.ebx = (R.pop()) | 0; // 618193: pop ebx
        R.esi = (R.pop()) | 0; // 618194: pop esi
        R.ebp = (R.pop()) | 0; // 618195: pop ebp
        return R.ret(0); // 618196: ret 
      case 0x618197:
        R.edi = (((R.esi + 0x23) | 0)) | 0; // 618197: lea edi, [esi + 0x23]
        pc = 0x61819a; continue;
      case 0x61819a:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 61819a: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 61819d: xor eax, eax
        R.str('repne scasb'); // 61819f: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 6181a1: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 6181a3: sub edi, ecx
        R.eax = (0x1) | 0; // 6181a5: mov eax, 1
        R.edx = ((R.ecx >>> 0)) | 0; // 6181aa: mov edx, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 6181ac: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 6181ae: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 6181b0: shr ecx, 2
        R.str('rep movsd'); // 6181b3: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 6181b5: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 6181b7: and ecx, 3
        R.str('rep movsb'); // 6181ba: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 6181bc: pop edi
        R.ebx = (R.pop()) | 0; // 6181bd: pop ebx
        R.esi = (R.pop()) | 0; // 6181be: pop esi
        R.ebp = (R.pop()) | 0; // 6181bf: pop ebp
        return R.ret(0); // 6181c0: ret 
      case 0x6181c1:
        R.esi = (R.pop()) | 0; // 6181c1: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6181c2: xor eax, eax
        R.ebp = (R.pop()) | 0; // 6181c4: pop ebp
        return R.ret(0); // 6181c5: ret 
      default: throw new Error(`f_6177f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
