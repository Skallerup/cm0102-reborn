// 0x9347a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9446e0=2, 944840=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9347a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9347a0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x9347a0:
        R.esp = (R.sub((R.esp >>> 0), 0x18, 32)) | 0; // 9347a0: sub esp, 0x18
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 9347a3: mov eax, dword ptr [esp + 0x1c]
        R.push((R.ebx >>> 0)); // 9347a7: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 9347a8: mov ebx, dword ptr [esp + 0x24]
        R.push((R.ebp >>> 0)); // 9347ac: push ebp
        R.ebp = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 9347ad: mov ebp, dword ptr [eax + 0x1c]
        R.ecx = (R.m.u32(((R.eax + 0x28) | 0) >>> 0)) | 0; // 9347b0: mov ecx, dword ptr [eax + 0x28]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 9347b3: xor edx, edx
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.ebp >>> 0)); // 9347b5: mov dword ptr [esp + 8], ebp
        R.sub(R.m.u16(((R.ebx) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16); // 9347b9: cmp word ptr [ebx], dx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 9347bc: mov dword ptr [esp + 0x14], ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 9347c0: mov dword ptr [esp + 0x18], edx
        if (R.cLE) { pc = 0x93494f; continue; } // 9347c4: jle 0x93494f
        pc = 0x9347ca; continue;
      case 0x9347ca:
        R.push((R.esi >>> 0)); // 9347ca: push esi
        R.push((R.edi >>> 0)); // 9347cb: push edi
        pc = 0x9347cc; continue;
      case 0x9347cc:
        R.eax = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 9347cc: mov eax, dword ptr [ebx + 8]
        R.edi = (((R.m.u16(((R.eax + R.edx * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 9347cf: movsx edi, word ptr [eax + edx*2]
        R.eax = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 9347d3: mov eax, dword ptr [ebx + 4]
        R.esi = (((R.m.u16(((R.eax + R.edx * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 9347d6: movsx esi, word ptr [eax + edx*2]
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 9347da: cmp edi, esi
        if (R.cLE) { pc = 0x93493d; continue; } // 9347dc: jle 0x93493d
        pc = 0x9347e2; continue;
      case 0x9347e2:
        R.logic(R.m.u8(((R.ecx + R.esi * 2) | 0) >>> 0) & 0x20, 8); // 9347e2: test byte ptr [ecx + esi*2], 0x20
        R.eax = (((R.ecx + R.esi * 2) | 0)) | 0; // 9347e6: lea eax, [ecx + esi*2]
        if (!R.zf) { pc = 0x9347fc; continue; } // 9347e9: jne 0x9347fc
        pc = 0x9347eb; continue;
      case 0x9347eb:
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 9347eb: cmp esi, edi
        if (!R.cLE) { pc = 0x93493d; continue; } // 9347ed: jg 0x93493d
        pc = 0x9347f3; continue;
      case 0x9347f3:
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 9347f3: add eax, 2
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 9347f6: inc esi
        R.logic(R.m.u8(((R.eax) | 0) >>> 0) & 0x20, 8); // 9347f7: test byte ptr [eax], 0x20
        if (R.zf) { pc = 0x9347eb; continue; } // 9347fa: je 0x9347eb
        pc = 0x9347fc; continue;
      case 0x9347fc:
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 9347fc: cmp esi, edi
        if (!R.cLE) { pc = 0x93493d; continue; } // 9347fe: jg 0x93493d
        pc = 0x934804; continue;
      case 0x934804:
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.esi >>> 0)); // 934804: mov dword ptr [esp + 0x24], esi
        pc = 0x934808; continue;
      case 0x934808:
        R.edx = (((R.ebp + R.esi * 2) | 0)) | 0; // 934808: lea edx, [ebp + esi*2]
        R.edi = ((R.esi >>> 0)) | 0; // 93480c: mov edi, esi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 93480e: mov dword ptr [esp + 0x18], edx
        R.esi = (((R.m.u16(((R.edx) | 0) >>> 0)) << 16 >> 16)) | 0; // 934812: movsx esi, word ptr [edx]
        R.eax = (((R.esi + R.esi) | 0)) | 0; // 934815: lea eax, [esi + esi]
        R.logic(R.m.u8(((R.eax + R.ecx) | 0) >>> 0) & 0x20, 8); // 934818: test byte ptr [eax + ecx], 0x20
        if (!R.zf) { pc = 0x93482b; continue; } // 93481c: jne 0x93482b
        pc = 0x93481e; continue;
      case 0x93481e:
        R.esi = (((R.m.u16(((R.eax + R.ebp) | 0) >>> 0)) << 16 >> 16)) | 0; // 93481e: movsx esi, word ptr [eax + ebp]
        R.eax = (((R.esi + R.esi) | 0)) | 0; // 934822: lea eax, [esi + esi]
        R.logic(R.m.u8(((R.eax + R.ecx) | 0) >>> 0) & 0x20, 8); // 934825: test byte ptr [eax + ecx], 0x20
        if (R.zf) { pc = 0x93481e; continue; } // 934829: je 0x93481e
        pc = 0x93482b; continue;
      case 0x93482b:
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 93482b: mov ecx, dword ptr [esp + 0x2c]
        R.eax = (R.m.u32(((R.ecx + 0x3cc) | 0) >>> 0)) | 0; // 93482f: mov eax, dword ptr [ecx + 0x3cc]
        R.ecx = (R.m.u32(((R.ebx + 0x1c) | 0) >>> 0)) | 0; // 934835: mov ecx, dword ptr [ebx + 0x1c]
        R.ebp = (R.m.u32(((R.eax + R.edi * 4) | 0) >>> 0)) | 0; // 934838: mov ebp, dword ptr [eax + edi*4]
        R.ebx = (R.m.u32(((R.ecx + R.edi * 4) | 0) >>> 0)) | 0; // 93483b: mov ebx, dword ptr [ecx + edi*4]
        R.edi = ((R.ebp >>> 0)) | 0; // 93483e: mov edi, ebp
        R.edi = (R.sub((R.edi >>> 0), R.m.u32(((R.eax + R.esi * 4) | 0) >>> 0), 32)) | 0; // 934840: sub edi, dword ptr [eax + esi*4]
        if (!R.zf) { pc = 0x934874; continue; } // 934843: jne 0x934874
        pc = 0x934845; continue;
      case 0x934845:
        R.eax = (((R.m.u16(((R.edx) | 0) >>> 0)) << 16 >> 16)) | 0; // 934845: movsx eax, word ptr [edx]
        R.ebx = (R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32)) | 0; // 934848: sub ebx, ebp
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 93484a: cmp eax, esi
        if (R.zf) { pc = 0x934921; continue; } // 93484c: je 0x934921
        pc = 0x934852; continue;
      case 0x934852:
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 934852: mov edx, dword ptr [esp + 0x30]
        R.ecx = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 934856: mov ecx, dword ptr [edx + 0x1c]
        R.edx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 934859: mov edx, dword ptr [ecx + eax*4]
        R.edx = (R.add((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 93485c: add edx, ebx
        R.ecx = (((R.ecx + R.eax * 4) | 0)) | 0; // 93485e: lea ecx, [ecx + eax*4]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edx >>> 0)); // 934861: mov dword ptr [ecx], edx
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 934863: mov edx, dword ptr [esp + 0x10]
        R.eax = (((R.m.u16(((R.edx + R.eax * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 934867: movsx eax, word ptr [edx + eax*2]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 93486b: cmp eax, esi
        if (!R.zf) { pc = 0x934852; continue; } // 93486d: jne 0x934852
        pc = 0x93486f; continue;
      case 0x93486f:
        pc = 0x934921; continue; // 93486f: jmp 0x934921
      case 0x934874:
        R.eax = (R.m.u32(((R.ecx + R.esi * 4) | 0) >>> 0)) | 0; // 934874: mov eax, dword ptr [ecx + esi*4]
        R.edx = ((R.ebx >>> 0)) | 0; // 934877: mov edx, ebx
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 934879: sub edx, eax
        R.sub((R.edx >>> 0), 0x2000, 32); // 93487b: cmp edx, 0x2000
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 934881: mov dword ptr [esp + 0x14], edx
        if (!R.cLE) { pc = 0x9348d3; continue; } // 934885: jg 0x9348d3
        pc = 0x934887; continue;
      case 0x934887:
        R.sub((R.edx >>> 0), 0xffffe000, 32); // 934887: cmp edx, 0xffffe000
        if (R.cL) { pc = 0x9348d3; continue; } // 93488d: jl 0x9348d3
        pc = 0x93488f; continue;
      case 0x93488f:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 93488f: mov eax, dword ptr [esp + 0x18]
        R.ecx = (((R.m.u16(((R.eax) | 0) >>> 0)) << 16 >> 16)) | 0; // 934893: movsx ecx, word ptr [eax]
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 934896: cmp ecx, esi
        if (R.zf) { pc = 0x934921; continue; } // 934898: je 0x934921
        pc = 0x93489e; continue;
      case 0x93489e:
        pc = 0x9348a4; continue; // 93489e: jmp 0x9348a4
      case 0x9348a0:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 9348a0: mov edx, dword ptr [esp + 0x14]
        pc = 0x9348a4; continue;
      case 0x9348a4:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 9348a4: mov eax, dword ptr [esp + 0x2c]
        R.eax = (R.m.u32(((R.eax + 0x3cc) | 0) >>> 0)) | 0; // 9348a8: mov eax, dword ptr [eax + 0x3cc]
        R.eax = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 9348ae: mov eax, dword ptr [eax + ecx*4]
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 9348b1: sub eax, ebp
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 9348b3: imul eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 9348b6: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.edi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 9348b7: idiv edi
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 9348b9: mov edx, dword ptr [esp + 0x30]
        R.edx = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 9348bd: mov edx, dword ptr [edx + 0x1c]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 9348c0: add eax, ebx
        R.m.w32(((R.edx + R.ecx * 4) | 0) >>> 0, (R.eax >>> 0)); // 9348c2: mov dword ptr [edx + ecx*4], eax
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 9348c5: mov eax, dword ptr [esp + 0x10]
        R.ecx = (((R.m.u16(((R.eax + R.ecx * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 9348c9: movsx ecx, word ptr [eax + ecx*2]
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 9348cd: cmp ecx, esi
        if (!R.zf) { pc = 0x9348a0; continue; } // 9348cf: jne 0x9348a0
        pc = 0x9348d1; continue;
      case 0x9348d1:
        pc = 0x934921; continue; // 9348d1: jmp 0x934921
      case 0x9348d3:
        R.push((R.edi >>> 0)); // 9348d3: push edi
        R.push((R.edx >>> 0)); // 9348d4: push edx
        R.call(0x944840, { n: 2, thisEcx: false, calleeClean: false }); // 9348d5: call 0x944840
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 9348da: mov ecx, dword ptr [esp + 0x20]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 9348de: add esp, 8
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 9348e1: mov dword ptr [esp + 0x14], eax
        R.edi = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 9348e5: movsx edi, word ptr [ecx]
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 9348e8: cmp edi, esi
        if (R.zf) { pc = 0x934921; continue; } // 9348ea: je 0x934921
        pc = 0x9348ec; continue;
      case 0x9348ec:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 9348ec: mov eax, dword ptr [esp + 0x2c]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 9348f0: mov edx, dword ptr [esp + 0x14]
        R.push((R.edx >>> 0)); // 9348f4: push edx
        R.ecx = (R.m.u32(((R.eax + 0x3cc) | 0) >>> 0)) | 0; // 9348f5: mov ecx, dword ptr [eax + 0x3cc]
        R.edx = (R.m.u32(((R.ecx + R.edi * 4) | 0) >>> 0)) | 0; // 9348fb: mov edx, dword ptr [ecx + edi*4]
        R.edx = (R.sub((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 9348fe: sub edx, ebp
        R.push((R.edx >>> 0)); // 934900: push edx
        R.call(0x9446e0, { n: 2, thisEcx: false, calleeClean: false }); // 934901: call 0x9446e0
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 934906: mov ecx, dword ptr [esp + 0x38]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 93490a: add eax, ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93490c: add esp, 8
        R.edx = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 93490f: mov edx, dword ptr [ecx + 0x1c]
        R.m.w32(((R.edx + R.edi * 4) | 0) >>> 0, (R.eax >>> 0)); // 934912: mov dword ptr [edx + edi*4], eax
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 934915: mov eax, dword ptr [esp + 0x10]
        R.edi = (((R.m.u16(((R.eax + R.edi * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 934919: movsx edi, word ptr [eax + edi*2]
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 93491d: cmp edi, esi
        if (!R.zf) { pc = 0x9348ec; continue; } // 93491f: jne 0x9348ec
        pc = 0x934921; continue;
      case 0x934921:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 934921: mov eax, dword ptr [esp + 0x24]
        R.ebx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 934925: mov ebx, dword ptr [esp + 0x30]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 934929: mov ecx, dword ptr [esp + 0x1c]
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 93492d: mov ebp, dword ptr [esp + 0x10]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 934931: cmp esi, eax
        if (!R.zf) { pc = 0x934808; continue; } // 934933: jne 0x934808
        pc = 0x934939; continue;
      case 0x934939:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 934939: mov edx, dword ptr [esp + 0x20]
        pc = 0x93493d; continue;
      case 0x93493d:
        R.eax = (((R.m.u16(((R.ebx) | 0) >>> 0)) << 16 >> 16)) | 0; // 93493d: movsx eax, word ptr [ebx]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 934940: inc edx
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 934941: cmp edx, eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 934943: mov dword ptr [esp + 0x20], edx
        if (R.cL) { pc = 0x9347cc; continue; } // 934947: jl 0x9347cc
        pc = 0x93494d; continue;
      case 0x93494d:
        R.edi = (R.pop()) | 0; // 93494d: pop edi
        R.esi = (R.pop()) | 0; // 93494e: pop esi
        pc = 0x93494f; continue;
      case 0x93494f:
        R.ebp = (R.pop()) | 0; // 93494f: pop ebp
        R.ebx = (R.pop()) | 0; // 934950: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 934951: add esp, 0x18
        return R.ret(0); // 934954: ret 
      default: throw new Error(`f_9347a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
