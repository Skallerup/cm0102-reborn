// 0x940820 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 940290=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_940820(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x940820;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x940820:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 940820: mov eax, dword ptr [esp + 0x10]
        R.esp = (R.sub((R.esp >>> 0), 0x1c4, 32)) | 0; // 940824: sub esp, 0x1c4
        R.push((R.ebx >>> 0)); // 94082a: push ebx
        R.push((R.ebp >>> 0)); // 94082b: push ebp
        R.ecx = (((R.eax + R.eax) | 0)) | 0; // 94082c: lea ecx, [eax + eax]
        R.eax = (R.m.u32(((R.esp + 0x1d4) | 0) >>> 0)) | 0; // 94082f: mov eax, dword ptr [esp + 0x1d4]
        R.push((R.esi >>> 0)); // 940836: push esi
        R.push((R.edi >>> 0)); // 940837: push edi
        R.edi = (R.m.u32(((R.esp + 0x1ec) | 0) >>> 0)) | 0; // 940838: mov edi, dword ptr [esp + 0x1ec]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 94083f: sub eax, ecx
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 940841: add eax, edi
        R.esi = (((R.esp + 0x14) | 0)) | 0; // 940843: lea esi, [esp + 0x14]
        R.eax = (R.sar((R.eax >>> 0), 0x2, 32)) | 0; // 940847: sar eax, 2
        if (!R.sf) { pc = 0x94084e; continue; } // 94084a: jns 0x94084e
        pc = 0x94084c; continue;
      case 0x94084c:
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 94084c: neg eax
        pc = 0x94084e; continue;
      case 0x94084e:
        R.ebx = (R.m.u32(((R.esp + 0x1e8) | 0) >>> 0)) | 0; // 94084e: mov ebx, dword ptr [esp + 0x1e8]
        R.ecx = ((R.eax >>> 0)) | 0; // 940855: mov ecx, eax
        R.eax = (R.m.u32(((R.esp + 0x1e0) | 0) >>> 0)) | 0; // 940857: mov eax, dword ptr [esp + 0x1e0]
        R.edx = (((R.ebx + R.ebx) | 0)) | 0; // 94085e: lea edx, [ebx + ebx]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 940861: sub eax, edx
        R.edx = (R.m.u32(((R.esp + 0x1f0) | 0) >>> 0)) | 0; // 940863: mov edx, dword ptr [esp + 0x1f0]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 94086a: add eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x2, 32)) | 0; // 94086c: sar eax, 2
        if (!R.sf) { pc = 0x940873; continue; } // 94086f: jns 0x940873
        pc = 0x940871; continue;
      case 0x940871:
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 940871: neg eax
        pc = 0x940873; continue;
      case 0x940873:
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 940873: cmp eax, ecx
        if (R.cLE) { pc = 0x940879; continue; } // 940875: jle 0x940879
        pc = 0x940877; continue;
      case 0x940877:
        R.ecx = ((R.eax >>> 0)) | 0; // 940877: mov ecx, eax
        pc = 0x940879; continue;
      case 0x940879:
        R.eax = (R.m.u32(((R.esp + 0x1d8) | 0) >>> 0)) | 0; // 940879: mov eax, dword ptr [esp + 0x1d8]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 940880: xor ebp, ebp
        R.eax = (R.m.u32(((R.eax + 0x21fc) | 0) >>> 0)) | 0; // 940882: mov eax, dword ptr [eax + 0x21fc]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 940888: cmp ecx, eax
        if (R.cLE) { pc = 0x940894; continue; } // 94088a: jle 0x940894
        pc = 0x94088c; continue;
      case 0x94088c:
        R.ecx = (R.sar((R.ecx >>> 0), 0x2, 32)) | 0; // 94088c: sar ecx, 2
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 94088f: inc ebp
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 940890: cmp ecx, eax
        if (!R.cLE) { pc = 0x94088c; continue; } // 940892: jg 0x94088c
        pc = 0x940894; continue;
      case 0x940894:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 940894: test ebp, ebp
        if (R.cLE) { pc = 0x940939; continue; } // 940896: jle 0x940939
        pc = 0x94089c; continue;
      case 0x94089c:
        R.ecx = (R.m.u32(((R.esp + 0x1dc) | 0) >>> 0)) | 0; // 94089c: mov ecx, dword ptr [esp + 0x1dc]
        R.eax = (R.m.u32(((R.esp + 0x1e4) | 0) >>> 0)) | 0; // 9408a3: mov eax, dword ptr [esp + 0x1e4]
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 9408aa: add esi, 4
        R.eax = (((R.ecx + R.eax * 2 + 0x2) | 0)) | 0; // 9408ad: lea eax, [ecx + eax*2 + 2]
        R.ecx = (R.m.u32(((R.esp + 0x1e0) | 0) >>> 0)) | 0; // 9408b1: mov ecx, dword ptr [esp + 0x1e0]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 9408b8: add eax, edi
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 9408ba: add esi, 4
        R.ecx = (((R.ecx + R.ebx * 2 + 0x2) | 0)) | 0; // 9408bd: lea ecx, [ecx + ebx*2 + 2]
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 9408c1: add esi, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 9408c4: add ecx, edx
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 9408c6: add esi, 4
        R.eax = (R.sar((R.eax >>> 0), 0x2, 32)) | 0; // 9408c9: sar eax, 2
        R.ecx = (R.sar((R.ecx >>> 0), 0x2, 32)) | 0; // 9408cc: sar ecx, 2
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 9408cf: dec ebp
        R.m.w32(((R.esi + -0x10) | 0) >>> 0, (R.eax >>> 0)); // 9408d0: mov dword ptr [esi - 0x10], eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 9408d3: mov dword ptr [esp + 0x10], ebp
        R.ebp = (R.m.u32(((R.esp + 0x1e4) | 0) >>> 0)) | 0; // 9408d7: mov ebp, dword ptr [esp + 0x1e4]
        R.m.w32(((R.esi + -0xc) | 0) >>> 0, (R.ecx >>> 0)); // 9408de: mov dword ptr [esi - 0xc], ecx
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 9408e1: add esi, 4
        R.ebp = (((R.edi + R.ebp + 0x1) | 0)) | 0; // 9408e4: lea ebp, [edi + ebp + 1]
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 9408e8: add esi, 4
        R.ebp = (R.sar((R.ebp >>> 0), 0x1, 32)) | 0; // 9408eb: sar ebp, 1
        R.m.w32(((R.esi + -0x10) | 0) >>> 0, (R.ebp >>> 0)); // 9408ed: mov dword ptr [esi - 0x10], ebp
        R.ebp = (((R.ebx + R.edx + 0x1) | 0)) | 0; // 9408f0: lea ebp, [ebx + edx + 1]
        R.ebp = (R.sar((R.ebp >>> 0), 0x1, 32)) | 0; // 9408f4: sar ebp, 1
        R.m.w32(((R.esi + -0xc) | 0) >>> 0, (R.ebp >>> 0)); // 9408f6: mov dword ptr [esi - 0xc], ebp
        R.m.w32(((R.esi + -0x8) | 0) >>> 0, (R.edi >>> 0)); // 9408f9: mov dword ptr [esi - 8], edi
        R.edi = (R.m.u32(((R.esp + 0x1dc) | 0) >>> 0)) | 0; // 9408fc: mov edi, dword ptr [esp + 0x1dc]
        R.m.w32(((R.esi + -0x4) | 0) >>> 0, (R.edx >>> 0)); // 940903: mov dword ptr [esi - 4], edx
        R.edx = (R.m.u32(((R.esp + 0x1e4) | 0) >>> 0)) | 0; // 940906: mov edx, dword ptr [esp + 0x1e4]
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 94090d: mov ebp, dword ptr [esp + 0x10]
        R.m.w32(((R.esi) | 0) >>> 0, (R.ebp >>> 0)); // 940911: mov dword ptr [esi], ebp
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 940913: add esi, 4
        R.edx = (((R.edi + R.edx + 0x1) | 0)) | 0; // 940916: lea edx, [edi + edx + 1]
        R.edi = ((R.eax >>> 0)) | 0; // 94091a: mov edi, eax
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 94091c: sar edx, 1
        R.m.w32(((R.esp + 0x1e4) | 0) >>> 0, (R.edx >>> 0)); // 94091e: mov dword ptr [esp + 0x1e4], edx
        R.edx = (R.m.u32(((R.esp + 0x1e0) | 0) >>> 0)) | 0; // 940925: mov edx, dword ptr [esp + 0x1e0]
        R.ebx = (((R.edx + R.ebx + 0x1) | 0)) | 0; // 94092c: lea ebx, [edx + ebx + 1]
        R.edx = ((R.ecx >>> 0)) | 0; // 940930: mov edx, ecx
        R.ebx = (R.sar((R.ebx >>> 0), 0x1, 32)) | 0; // 940932: sar ebx, 1
        pc = 0x940894; continue; // 940934: jmp 0x940894
      case 0x940939:
        R.eax = (R.m.u32(((R.esp + 0x1e0) | 0) >>> 0)) | 0; // 940939: mov eax, dword ptr [esp + 0x1e0]
        R.ecx = (R.m.u32(((R.esp + 0x1dc) | 0) >>> 0)) | 0; // 940940: mov ecx, dword ptr [esp + 0x1dc]
        R.push((R.edx >>> 0)); // 940947: push edx
        R.edx = (R.m.u32(((R.esp + 0x1dc) | 0) >>> 0)) | 0; // 940948: mov edx, dword ptr [esp + 0x1dc]
        R.push((R.edi >>> 0)); // 94094f: push edi
        R.push((R.eax >>> 0)); // 940950: push eax
        R.push((R.ecx >>> 0)); // 940951: push ecx
        R.push((R.edx >>> 0)); // 940952: push edx
        R.call(0x940290, { n: 5, thisEcx: false, calleeClean: false }); // 940953: call 0x940290
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 940958: lea eax, [esp + 0x28]
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 94095c: add esp, 0x14
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 94095f: cmp esi, eax
        if (R.cBE) { pc = 0x9409a4; continue; } // 940961: jbe 0x9409a4
        pc = 0x940963; continue;
      case 0x940963:
        R.ebp = (R.m.u32(((R.esi + -0x4) | 0) >>> 0)) | 0; // 940963: mov ebp, dword ptr [esi - 4]
        R.esi = (R.sub((R.esi >>> 0), 0x4, 32)) | 0; // 940966: sub esi, 4
        R.esi = (R.sub((R.esi >>> 0), 0x4, 32)) | 0; // 940969: sub esi, 4
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 94096c: mov edx, dword ptr [esi]
        R.edi = (R.m.u32(((R.esi + -0x4) | 0) >>> 0)) | 0; // 94096e: mov edi, dword ptr [esi - 4]
        R.esi = (R.sub((R.esi >>> 0), 0x4, 32)) | 0; // 940971: sub esi, 4
        R.esi = (R.sub((R.esi >>> 0), 0x4, 32)) | 0; // 940974: sub esi, 4
        R.ebx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 940977: mov ebx, dword ptr [esi]
        R.ecx = (R.m.u32(((R.esi + -0x4) | 0) >>> 0)) | 0; // 940979: mov ecx, dword ptr [esi - 4]
        R.esi = (R.sub((R.esi >>> 0), 0x4, 32)) | 0; // 94097c: sub esi, 4
        R.m.w32(((R.esp + 0x1e4) | 0) >>> 0, (R.ecx >>> 0)); // 94097f: mov dword ptr [esp + 0x1e4], ecx
        R.esi = (R.sub((R.esi >>> 0), 0x4, 32)) | 0; // 940986: sub esi, 4
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 940989: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.esi + -0x4) | 0) >>> 0)) | 0; // 94098b: mov ecx, dword ptr [esi - 4]
        R.esi = (R.sub((R.esi >>> 0), 0x4, 32)) | 0; // 94098e: sub esi, 4
        R.m.w32(((R.esp + 0x1e0) | 0) >>> 0, (R.eax >>> 0)); // 940991: mov dword ptr [esp + 0x1e0], eax
        R.m.w32(((R.esp + 0x1dc) | 0) >>> 0, (R.ecx >>> 0)); // 940998: mov dword ptr [esp + 0x1dc], ecx
        pc = 0x940894; continue; // 94099f: jmp 0x940894
      case 0x9409a4:
        R.edi = (R.pop()) | 0; // 9409a4: pop edi
        R.esi = (R.pop()) | 0; // 9409a5: pop esi
        R.ebp = (R.pop()) | 0; // 9409a6: pop ebp
        R.ebx = (R.pop()) | 0; // 9409a7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x1c4, 32)) | 0; // 9409a8: add esp, 0x1c4
        return R.ret(0); // 9409ae: ret 
      default: throw new Error(`f_940820: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
