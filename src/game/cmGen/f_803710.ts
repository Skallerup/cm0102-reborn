// 0x803710 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 564080=3c, 5e8290=9, 77ac30=3tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_803710(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x803710;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x803710:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 803710: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 803716: push ebx
        R.push((R.ebp >>> 0)); // 803717: push ebp
        R.push((R.esi >>> 0)); // 803718: push esi
        R.esi = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 803719: mov esi, dword ptr [esp + 0x210]
        R.push((R.edi >>> 0)); // 803720: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 803721: xor edi, edi
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 803723: cmp esi, edi
        R.ebp = ((R.ecx >>> 0)) | 0; // 803725: mov ebp, ecx
        if (!R.zf) { pc = 0x80372e; continue; } // 803727: jne 0x80372e
        pc = 0x803729; continue;
      case 0x803729:
        R.esi = (0xad9c64) | 0; // 803729: mov esi, 0xad9c64
        pc = 0x80372e; continue;
      case 0x80372e:
        R.ebx = (((R.ebp + 0x37fe) | 0)) | 0; // 80372e: lea ebx, [ebp + 0x37fe]
        R.m.w32(((R.ebp + 0x3802) | 0) >>> 0, (R.edi >>> 0)); // 803734: mov dword ptr [ebp + 0x3802], edi
        R.eax = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 80373a: mov eax, dword ptr [ebx + 4]
        R.edx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 80373d: mov edx, dword ptr [ebx + 8]
        R.ecx = (((R.eax + 0x1) | 0)) | 0; // 803740: lea ecx, [eax + 1]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 803743: cmp ecx, edx
        if (R.cBE) { pc = 0x8037a5; continue; } // 803745: jbe 0x8037a5
        pc = 0x803747; continue;
      case 0x803747:
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 803747: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 80374b: lea eax, [esp + 0x110]
        R.push((R.edx >>> 0)); // 803752: push edx
        R.push((R.eax >>> 0)); // 803753: push eax
        R.push((R.edi >>> 0)); // 803754: push edi
        R.push((R.edi >>> 0)); // 803755: push edi
        R.push(0x9c3734); // 803756: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 80375b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 803760: add esp, 0x14
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 803763: lea ecx, [esp + 0x10]
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 803767: lea edx, [esp + 0x110]
        R.push(0x85); // 80376e: push 0x85
        R.push((R.ecx >>> 0)); // 803773: push ecx
        R.push((R.edx >>> 0)); // 803774: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 803775: call 0x90d130
        R.push((R.eax >>> 0)); // 80377a: push eax
        R.push(0x9870e8); // 80377b: push 0x9870e8
        R.push(0xae24d0); // 803780: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 803785: call 0x944c9f
        R.push((R.edi >>> 0)); // 80378a: push edi
        R.push(0xae24d0); // 80378b: push 0xae24d0
        R.push(0x9870e0); // 803790: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 803795: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 80379a: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 80379d: mov dword ptr [0xb67a34], edi
        pc = 0x8037b2; continue; // 8037a3: jmp 0x8037b2
      case 0x8037a5:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8037a5: mov ecx, dword ptr [ebx]
        R.m.w8(((R.ecx + R.eax) | 0) >>> 0, 0x19); // 8037a7: mov byte ptr [ecx + eax], 0x19
        R.eax = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 8037ab: mov eax, dword ptr [ebx + 4]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 8037ae: inc eax
        R.m.w32(((R.ebx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 8037af: mov dword ptr [ebx + 4], eax
        pc = 0x8037b2; continue;
      case 0x8037b2:
        R.edi = ((R.esi >>> 0)) | 0; // 8037b2: mov edi, esi
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 8037b4: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8037b7: xor eax, eax
        R.str('repne scasb'); // 8037b9: repne scasb al, byte ptr es:[edi]
        R.eax = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 8037bb: mov eax, dword ptr [ebx + 4]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 8037be: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 8037c0: dec ecx
        R.edx = (((R.eax + 0x2) | 0)) | 0; // 8037c1: lea edx, [eax + 2]
        R.edi = ((R.ecx >>> 0)) | 0; // 8037c4: mov edi, ecx
        R.ecx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 8037c6: mov ecx, dword ptr [ebx + 8]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 8037c9: inc edi
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 8037ca: cmp edx, ecx
        if (R.cBE) { pc = 0x803833; continue; } // 8037cc: jbe 0x803833
        pc = 0x8037ce; continue;
      case 0x8037ce:
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 8037ce: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8037d5: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 8037d9: push eax
        R.push((R.ecx >>> 0)); // 8037da: push ecx
        R.push(0x0); // 8037db: push 0
        R.push(0x0); // 8037dd: push 0
        R.push(0x9c3734); // 8037df: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8037e4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8037e9: add esp, 0x14
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 8037ec: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 8037f3: lea eax, [esp + 0x10]
        R.push(0x86); // 8037f7: push 0x86
        R.push((R.edx >>> 0)); // 8037fc: push edx
        R.push((R.eax >>> 0)); // 8037fd: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8037fe: call 0x90d130
        R.push((R.eax >>> 0)); // 803803: push eax
        R.push(0x9870e8); // 803804: push 0x9870e8
        R.push(0xae24d0); // 803809: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 80380e: call 0x944c9f
        R.push(0x0); // 803813: push 0
        R.push(0xae24d0); // 803815: push 0xae24d0
        R.push(0x9870e0); // 80381a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 80381f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 803824: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 803827: mov dword ptr [0xb67a34], 0
        pc = 0x803842; continue; // 803831: jmp 0x803842
      case 0x803833:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 803833: mov ecx, dword ptr [ebx]
        R.m.w16(((R.ecx + R.eax) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 803835: mov word ptr [ecx + eax], di
        R.eax = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 803839: mov eax, dword ptr [ebx + 4]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 80383c: add eax, 2
        R.m.w32(((R.ebx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 80383f: mov dword ptr [ebx + 4], eax
        pc = 0x803842; continue;
      case 0x803842:
        R.edx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 803842: mov edx, dword ptr [ebx + 4]
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 803845: movsx eax, di
        R.edi = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 803848: mov edi, dword ptr [ebx]
        R.ecx = ((R.eax >>> 0)) | 0; // 80384a: mov ecx, eax
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 80384c: add edi, edx
        R.edx = ((R.ecx >>> 0)) | 0; // 80384e: mov edx, ecx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 803850: shr ecx, 2
        R.str('rep movsd'); // 803853: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 803855: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 803857: and ecx, 3
        R.str('rep movsb'); // 80385a: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.m.w32(((R.ebx + 0x4) | 0) >>> 0, R.add(R.m.u32(((R.ebx + 0x4) | 0) >>> 0), (R.eax >>> 0), 32)); // 80385c: add dword ptr [ebx + 4], eax
        R.eax = (((R.m.u16(((R.ebp + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 80385f: movsx eax, word ptr [ebp + 0x382a]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 803866: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 803869: shl eax, 8
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.ebp + 0x7d4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 80386c: mov ax, word ptr [eax + ebp + 0x7d4]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 803874: test ax, ax
        if (!R.zf) { pc = 0x80389b; continue; } // 803877: jne 0x80389b
        pc = 0x803879; continue;
      case 0x803879:
        R.ecx = (R.m.u32(((R.ebp + 0x3840) | 0) >>> 0)) | 0; // 803879: mov ecx, dword ptr [ebp + 0x3840]
        R.push((R.ebx >>> 0)); // 80387f: push ebx
        R.push(0x0); // 803880: push 0
        R.push((R.ecx >>> 0)); // 803882: push ecx
        R.ecx = (((R.ebp + 0x3844) | 0)) | 0; // 803883: lea ecx, [ebp + 0x3844]
        R.call(0x564080, { n: 3, thisEcx: false, calleeClean: true }); // 803889: call 0x564080
        R.edi = (R.pop()) | 0; // 80388e: pop edi
        R.esi = (R.pop()) | 0; // 80388f: pop esi
        R.ebp = (R.pop()) | 0; // 803890: pop ebp
        R.ebx = (R.pop()) | 0; // 803891: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 803892: add esp, 0x200
        return R.ret(1); // 803898: ret 4
      case 0x80389b:
        R.ecx = (R.m.u32(((R.ebp + 0x3802) | 0) >>> 0)) | 0; // 80389b: mov ecx, dword ptr [ebp + 0x3802]
        R.ebx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8038a1: mov ebx, dword ptr [ebx]
        R.push((R.eax >>> 0)); // 8038a3: push eax
        R.push((R.ecx >>> 0)); // 8038a4: push ecx
        R.ecx = (R.m.u32(((R.ebp + 0x3840) | 0) >>> 0)) | 0; // 8038a5: mov ecx, dword ptr [ebp + 0x3840]
        R.push((R.ebx >>> 0)); // 8038ab: push ebx
        R.call(0x77ac30, { n: 3, thisEcx: true, calleeClean: true }); // 8038ac: call 0x77ac30
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8038b1: test eax, eax
        if (!R.zf) { pc = 0x803918; continue; } // 8038b3: jne 0x803918
        pc = 0x8038b5; continue;
      case 0x8038b5:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 8038b5: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 8038bc: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 8038c0: push edx
        R.push((R.eax >>> 0)); // 8038c1: push eax
        R.push(0x0); // 8038c2: push 0
        R.push(0x0); // 8038c4: push 0
        R.push(0xa7ddbc); // 8038c6: push 0xa7ddbc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8038cb: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8038d0: add esp, 0x14
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 8038d3: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 8038da: lea edx, [esp + 0x10]
        R.push(0xd02); // 8038de: push 0xd02
        R.push((R.ecx >>> 0)); // 8038e3: push ecx
        R.push((R.edx >>> 0)); // 8038e4: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8038e5: call 0x90d130
        R.push((R.eax >>> 0)); // 8038ea: push eax
        R.push(0x9870e8); // 8038eb: push 0x9870e8
        R.push(0xae24d0); // 8038f0: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8038f5: call 0x944c9f
        R.push(0x0); // 8038fa: push 0
        R.push(0xae24d0); // 8038fc: push 0xae24d0
        R.push(0x9870e0); // 803901: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 803906: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 80390b: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 80390e: mov dword ptr [0xb67a34], 0
        pc = 0x803918; continue;
      case 0x803918:
        R.edi = (R.pop()) | 0; // 803918: pop edi
        R.esi = (R.pop()) | 0; // 803919: pop esi
        R.ebp = (R.pop()) | 0; // 80391a: pop ebp
        R.ebx = (R.pop()) | 0; // 80391b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 80391c: add esp, 0x200
        return R.ret(1); // 803922: ret 4
      default: throw new Error(`f_803710: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
