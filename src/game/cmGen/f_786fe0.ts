// 0x786fe0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 785670=0t, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_786fe0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x786fe0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x786fe0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 786fe0: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 786fe4: sub esp, 0x204
        R.push((R.ebx >>> 0)); // 786fea: push ebx
        R.push((R.ebp >>> 0)); // 786feb: push ebp
        R.push((R.edi >>> 0)); // 786fec: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 786fed: xor edi, edi
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 786fef: cmp eax, edi
        R.ebx = ((R.ecx >>> 0)) | 0; // 786ff1: mov ebx, ecx
        if (!R.zf) { pc = 0x787025; continue; } // 786ff3: jne 0x787025
        pc = 0x786ff5; continue;
      case 0x786ff5:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 786ff5: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 786ff9: lea ecx, [esp + 0x110]
        R.push((R.eax >>> 0)); // 787000: push eax
        R.push((R.ecx >>> 0)); // 787001: push ecx
        R.push((R.edi >>> 0)); // 787002: push edi
        R.push((R.edi >>> 0)); // 787003: push edi
        R.push(0xa693ec); // 787004: push 0xa693ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 787009: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 78700e: add esp, 0x14
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 787011: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 787015: lea eax, [esp + 0x110]
        R.push(0x230e); // 78701c: push 0x230e
        R.push((R.edx >>> 0)); // 787021: push edx
        R.push((R.eax >>> 0)); // 787022: push eax
        pc = 0x787062; continue; // 787023: jmp 0x787062
      case 0x787025:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 787025: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 787027: mov edx, dword ptr [0xae2364]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 78702d: sub eax, edx
        R.eax = (R.add((R.eax >>> 0), 0x10, 32)) | 0; // 78702f: add eax, 0x10
        if (!R.sf) { pc = 0x78709e; continue; } // 787032: jns 0x78709e
        pc = 0x787034; continue;
      case 0x787034:
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 787034: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 78703b: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 78703f: push ecx
        R.push((R.edx >>> 0)); // 787040: push edx
        R.push((R.edi >>> 0)); // 787041: push edi
        R.push((R.edi >>> 0)); // 787042: push edi
        R.push(0xa693ec); // 787043: push 0xa693ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 787048: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 78704d: add esp, 0x14
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 787050: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 787057: lea ecx, [esp + 0x10]
        R.push(0x2319); // 78705b: push 0x2319
        R.push((R.eax >>> 0)); // 787060: push eax
        R.push((R.ecx >>> 0)); // 787061: push ecx
        pc = 0x787062; continue;
      case 0x787062:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 787062: call 0x90d130
        R.push((R.eax >>> 0)); // 787067: push eax
        R.push(0x9870e8); // 787068: push 0x9870e8
        R.push(0xae24d0); // 78706d: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 787072: call 0x944c9f
        R.push((R.edi >>> 0)); // 787077: push edi
        R.push(0xae24d0); // 787078: push 0xae24d0
        R.push(0x9870e0); // 78707d: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 787082: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 787087: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 78708a: mov dword ptr [0xb67a34], edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 787090: xor eax, eax
        R.edi = (R.pop()) | 0; // 787092: pop edi
        R.ebp = (R.pop()) | 0; // 787093: pop ebp
        R.ebx = (R.pop()) | 0; // 787094: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 787095: add esp, 0x204
        return R.ret(2); // 78709b: ret 8
      case 0x78709e:
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 78709e: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 7870a1: mov eax, dword ptr [ebx + 8]
        R.ebp = (((R.eax + R.edx * 4) | 0)) | 0; // 7870a4: lea ebp, [eax + edx*4]
        R.eax = (R.m.u32(((R.eax + R.edx * 4 + 0x8) | 0) >>> 0)) | 0; // 7870a7: mov eax, dword ptr [eax + edx*4 + 8]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 7870ab: cmp eax, edi
        if (!R.cL) { pc = 0x7870b2; continue; } // 7870ad: jge 0x7870b2
        pc = 0x7870af; continue;
      case 0x7870af:
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.edi >>> 0)); // 7870af: mov dword ptr [ebp + 8], edi
        pc = 0x7870b2; continue;
      case 0x7870b2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x218) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7870b2: mov al, byte ptr [esp + 0x218]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7870b9: test al, al
        if (!R.zf) { pc = 0x7870cc; continue; } // 7870bb: jne 0x7870cc
        pc = 0x7870bd; continue;
      case 0x7870bd:
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 7870bd: mov eax, dword ptr [ebp + 8]
        R.edi = (R.pop()) | 0; // 7870c0: pop edi
        R.ebp = (R.pop()) | 0; // 7870c1: pop ebp
        R.ebx = (R.pop()) | 0; // 7870c2: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 7870c3: add esp, 0x204
        return R.ret(2); // 7870c9: ret 8
      case 0x7870cc:
        R.sub(R.m.u32(((R.ebp) | 0) >>> 0), 0xffffffff, 32); // 7870cc: cmp dword ptr [ebp], -1
        if (!R.zf) { pc = 0x7870e0; continue; } // 7870d0: jne 0x7870e0
        pc = 0x7870d2; continue;
      case 0x7870d2:
        R.edi = (R.pop()) | 0; // 7870d2: pop edi
        R.ebp = (R.pop()) | 0; // 7870d3: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7870d4: xor eax, eax
        R.ebx = (R.pop()) | 0; // 7870d6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 7870d7: add esp, 0x204
        return R.ret(2); // 7870dd: ret 8
      case 0x7870e0:
        R.push((R.esi >>> 0)); // 7870e0: push esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 7870e1: mov dword ptr [esp + 0x10], edi
        pc = 0x7870e5; continue;
      case 0x7870e5:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 7870e5: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 7870e8: mov ecx, dword ptr [ebx]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 7870ea: add eax, edi
        R.esi = (((R.eax * 8) | 0)) | 0; // 7870ec: lea esi, [eax*8]
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 7870f3: sub esi, eax
        R.esi = (R.shl((R.esi >>> 0), 0x5, 32)) | 0; // 7870f5: shl esi, 5
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 7870f8: sub esi, eax
        R.eax = (R.m.u32(((R.esi + R.ecx + 0xd6) | 0) >>> 0)) | 0; // 7870fa: mov eax, dword ptr [esi + ecx + 0xd6]
        R.esi = (R.add((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 787101: add esi, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 787103: test eax, eax
        if (R.zf) { pc = 0x787125; continue; } // 787105: je 0x787125
        pc = 0x787107; continue;
      case 0x787107:
        R.ecx = ((R.esi >>> 0)) | 0; // 787107: mov ecx, esi
        R.call(0x785670, { n: 0, thisEcx: true, calleeClean: false }); // 787109: call 0x785670
        R.sub(((R.eax >>> 0) & 0xff), R.m.u8(((R.esp + 0x21c) | 0) >>> 0), 8); // 78710e: cmp al, byte ptr [esp + 0x21c]
        if (!R.zf) { pc = 0x787125; continue; } // 787115: jne 0x787125
        pc = 0x787117; continue;
      case 0x787117:
        R.eax = (R.m.u32(((R.esi + 0xda) | 0) >>> 0)) | 0; // 787117: mov eax, dword ptr [esi + 0xda]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 78711d: test eax, eax
        if (!R.zf) { pc = 0x787125; continue; } // 78711f: jne 0x787125
        pc = 0x787121; continue;
      case 0x787121:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, R.incdec(R.m.u32(((R.esp + 0x10) | 0) >>> 0), 1, 32)); // 787121: inc dword ptr [esp + 0x10]
        pc = 0x787125; continue;
      case 0x787125:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 787125: inc edi
        R.sub((R.edi >>> 0), 0x64, 32); // 787126: cmp edi, 0x64
        if (R.cL) { pc = 0x7870e5; continue; } // 787129: jl 0x7870e5
        pc = 0x78712b; continue;
      case 0x78712b:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 78712b: mov eax, dword ptr [esp + 0x10]
        R.esi = (R.pop()) | 0; // 78712f: pop esi
        R.edi = (R.pop()) | 0; // 787130: pop edi
        R.ebp = (R.pop()) | 0; // 787131: pop ebp
        R.ebx = (R.pop()) | 0; // 787132: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 787133: add esp, 0x204
        return R.ret(2); // 787139: ret 8
      default: throw new Error(`f_786fe0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
