// 0x8ae8d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 944c3a=0, 944c4c=0, 944c52=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8ae8d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8ae8d0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8ae8d0:
        R.push((R.ecx >>> 0)); // 8ae8d0: push ecx
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8ae8d1: mov eax, dword ptr [ecx]
        R.push((R.ebx >>> 0)); // 8ae8d3: push ebx
        R.push((R.ebp >>> 0)); // 8ae8d4: push ebp
        R.push((R.esi >>> 0)); // 8ae8d5: push esi
        R.push((R.edi >>> 0)); // 8ae8d6: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 8ae8d7: xor edi, edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8ae8d9: test eax, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 8ae8db: mov dword ptr [esp + 0x10], ecx
        if (!R.zf) { pc = 0x8ae8ee; continue; } // 8ae8df: jne 0x8ae8ee
        pc = 0x8ae8e1; continue;
      case 0x8ae8e1:
        R.edi = (R.pop()) | 0; // 8ae8e1: pop edi
        R.esi = (R.pop()) | 0; // 8ae8e2: pop esi
        R.ebp = (R.pop()) | 0; // 8ae8e3: pop ebp
        R.eax = (0xfffffffe) | 0; // 8ae8e4: mov eax, 0xfffffffe
        R.ebx = (R.pop()) | 0; // 8ae8e9: pop ebx
        R.ecx = (R.pop()) | 0; // 8ae8ea: pop ecx
        return R.ret(3); // 8ae8eb: ret 0xc
      case 0x8ae8ee:
        R.ebp = (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) << 16 >> 16)) | 0; // 8ae8ee: movsx ebp, word ptr [esp + 0x18]
        R.ebp = (R.shl((R.ebp >>> 0), 0x2, 32)) | 0; // 8ae8f3: shl ebp, 2
        R.eax = (R.m.u32(((R.eax + R.ebp) | 0) >>> 0)) | 0; // 8ae8f6: mov eax, dword ptr [eax + ebp]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 8ae8f9: cmp eax, -1
        if (R.zf) { pc = 0x8ae9a8; continue; } // 8ae8fc: je 0x8ae9a8
        pc = 0x8ae902; continue;
      case 0x8ae902:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8ae902: mov ecx, dword ptr [esp + 0x1c]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8ae906: test ecx, ecx
        if (R.zf) { pc = 0x8ae9a8; continue; } // 8ae908: je 0x8ae9a8
        pc = 0x8ae90e; continue;
      case 0x8ae90e:
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8ae90e: mov ebx, dword ptr [esp + 0x20]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 8ae912: test ebx, ebx
        if (R.cLE) { pc = 0x8ae9a8; continue; } // 8ae914: jle 0x8ae9a8
        pc = 0x8ae91a; continue;
      case 0x8ae91a:
        R.push(0x0); // 8ae91a: push 0
        R.push((R.ebx >>> 0)); // 8ae91c: push ebx
        R.push((R.ecx >>> 0)); // 8ae91d: push ecx
        R.push((R.eax >>> 0)); // 8ae91e: push eax
        R.call(0x944c52, { n: 0, thisEcx: false, calleeClean: false }); // 8ae91f: call 0x944c52
        R.esi = ((R.eax >>> 0)) | 0; // 8ae924: mov esi, eax
        R.sub((R.esi >>> 0), 0xffffffff, 32); // 8ae926: cmp esi, -1
        if (!R.zf) { pc = 0x8ae966; continue; } // 8ae929: jne 0x8ae966
        pc = 0x8ae92b; continue;
      case 0x8ae92b:
        R.call(0x944c4c, { n: 0, thisEcx: false, calleeClean: false }); // 8ae92b: call 0x944c4c
        R.sub((R.eax >>> 0), 0x2733, 32); // 8ae930: cmp eax, 0x2733
        if (!R.zf) { pc = 0x8ae97a; continue; } // 8ae935: jne 0x8ae97a
        pc = 0x8ae937; continue;
      case 0x8ae937:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8ae937: test esi, esi
        if (R.cL) { pc = 0x8ae941; continue; } // 8ae939: jl 0x8ae941
        pc = 0x8ae93b; continue;
      case 0x8ae93b:
        R.edi = (R.add((R.edi >>> 0), (R.esi >>> 0), 32)) | 0; // 8ae93b: add edi, esi
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 8ae93d: cmp edi, ebx
        if (!R.cL) { pc = 0x8ae970; continue; } // 8ae93f: jge 0x8ae970
        pc = 0x8ae941; continue;
      case 0x8ae941:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8ae941: mov ecx, dword ptr [esp + 0x1c]
        R.eax = ((R.ebx >>> 0)) | 0; // 8ae945: mov eax, ebx
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 8ae947: sub eax, edi
        R.push(0x0); // 8ae949: push 0
        R.push((R.eax >>> 0)); // 8ae94b: push eax
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8ae94c: mov eax, dword ptr [esp + 0x18]
        R.edx = (((R.edi + R.ecx) | 0)) | 0; // 8ae950: lea edx, [edi + ecx]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8ae953: mov ecx, dword ptr [eax]
        R.push((R.edx >>> 0)); // 8ae955: push edx
        R.edx = (R.m.u32(((R.ecx + R.ebp) | 0) >>> 0)) | 0; // 8ae956: mov edx, dword ptr [ecx + ebp]
        R.push((R.edx >>> 0)); // 8ae959: push edx
        R.call(0x944c52, { n: 0, thisEcx: false, calleeClean: false }); // 8ae95a: call 0x944c52
        R.esi = ((R.eax >>> 0)) | 0; // 8ae95f: mov esi, eax
        R.sub((R.esi >>> 0), 0xffffffff, 32); // 8ae961: cmp esi, -1
        if (R.zf) { pc = 0x8ae92b; continue; } // 8ae964: je 0x8ae92b
        pc = 0x8ae966; continue;
      case 0x8ae966:
        R.eax = ((R.esi >>> 0)) | 0; // 8ae966: mov eax, esi
        R.edi = (R.pop()) | 0; // 8ae968: pop edi
        R.esi = (R.pop()) | 0; // 8ae969: pop esi
        R.ebp = (R.pop()) | 0; // 8ae96a: pop ebp
        R.ebx = (R.pop()) | 0; // 8ae96b: pop ebx
        R.ecx = (R.pop()) | 0; // 8ae96c: pop ecx
        return R.ret(3); // 8ae96d: ret 0xc
      case 0x8ae970:
        R.edi = (R.pop()) | 0; // 8ae970: pop edi
        R.esi = (R.pop()) | 0; // 8ae971: pop esi
        R.eax = ((R.ebx >>> 0)) | 0; // 8ae972: mov eax, ebx
        R.ebp = (R.pop()) | 0; // 8ae974: pop ebp
        R.ebx = (R.pop()) | 0; // 8ae975: pop ebx
        R.ecx = (R.pop()) | 0; // 8ae976: pop ecx
        return R.ret(3); // 8ae977: ret 0xc
      case 0x8ae97a:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8ae97a: mov esi, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8ae97e: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8ae980: test eax, eax
        if (R.zf) { pc = 0x8ae99b; continue; } // 8ae982: je 0x8ae99b
        pc = 0x8ae984; continue;
      case 0x8ae984:
        R.eax = (R.m.u32(((R.eax + R.ebp) | 0) >>> 0)) | 0; // 8ae984: mov eax, dword ptr [eax + ebp]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 8ae987: cmp eax, -1
        if (R.zf) { pc = 0x8ae99b; continue; } // 8ae98a: je 0x8ae99b
        pc = 0x8ae98c; continue;
      case 0x8ae98c:
        R.push((R.eax >>> 0)); // 8ae98c: push eax
        R.call(0x944c3a, { n: 0, thisEcx: false, calleeClean: false }); // 8ae98d: call 0x944c3a
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8ae992: mov eax, dword ptr [esi]
        R.m.w32(((R.eax + R.ebp) | 0) >>> 0, 0xffffffff); // 8ae994: mov dword ptr [eax + ebp], 0xffffffff
        pc = 0x8ae99b; continue;
      case 0x8ae99b:
        R.edi = (R.pop()) | 0; // 8ae99b: pop edi
        R.esi = (R.pop()) | 0; // 8ae99c: pop esi
        R.ebp = (R.pop()) | 0; // 8ae99d: pop ebp
        R.eax = (0xfffffffe) | 0; // 8ae99e: mov eax, 0xfffffffe
        R.ebx = (R.pop()) | 0; // 8ae9a3: pop ebx
        R.ecx = (R.pop()) | 0; // 8ae9a4: pop ecx
        return R.ret(3); // 8ae9a5: ret 0xc
      case 0x8ae9a8:
        R.edi = (R.pop()) | 0; // 8ae9a8: pop edi
        R.esi = (R.pop()) | 0; // 8ae9a9: pop esi
        R.ebp = (R.pop()) | 0; // 8ae9aa: pop ebp
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 8ae9ab: or eax, 0xffffffff
        R.ebx = (R.pop()) | 0; // 8ae9ae: pop ebx
        R.ecx = (R.pop()) | 0; // 8ae9af: pop ecx
        return R.ret(3); // 8ae9b0: ret 0xc
      default: throw new Error(`f_8ae8d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
