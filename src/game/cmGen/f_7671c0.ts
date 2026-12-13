// 0x7671c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 412f00=5, 767330=1tc, 86c8c0=5tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7671c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7671c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7671c0:
        R.push((R.ecx >>> 0)); // 7671c0: push ecx
        R.push((R.ebx >>> 0)); // 7671c1: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7671c2: mov ebx, dword ptr [esp + 0x14]
        R.push((R.esi >>> 0)); // 7671c6: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7671c7: mov esi, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7671c9: xor cl, cl
        R.push((R.edi >>> 0)); // 7671cb: push edi
        R.m.w8(((R.esp + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7671cc: mov byte ptr [esp + 0xc], cl
        pc = 0x7671d0; continue;
      case 0x7671d0:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7671d0: movsx eax, cl
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7671d3: lea edx, [eax + eax*4]
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 7671d6: add eax, esi
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 7671d8: lea eax, [eax + edx*2]
        R.sub(R.m.u8(((R.eax + 0x25) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 7671db: cmp byte ptr [eax + 0x25], bl
        if (!R.zf) { pc = 0x7671eb; continue; } // 7671de: jne 0x7671eb
        pc = 0x7671e0; continue;
      case 0x7671e0:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x20) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7671e0: mov dx, word ptr [esp + 0x20]
        R.sub(R.m.u16(((R.eax + 0x26) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16); // 7671e5: cmp word ptr [eax + 0x26], dx
        if (R.zf) { pc = 0x7671fd; continue; } // 7671e9: je 0x7671fd
        pc = 0x7671eb; continue;
      case 0x7671eb:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7671eb: inc cl
        R.sub(((R.ecx >>> 0) & 0xff), 0xc, 8); // 7671ed: cmp cl, 0xc
        if (R.cL) { pc = 0x7671d0; continue; } // 7671f0: jl 0x7671d0
        pc = 0x7671f2; continue;
      case 0x7671f2:
        R.edi = (R.pop()) | 0; // 7671f2: pop edi
        R.esi = (R.pop()) | 0; // 7671f3: pop esi
        R.m.w8(((R.esp + 0x4) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7671f4: mov byte ptr [esp + 4], cl
        R.ebx = (R.pop()) | 0; // 7671f8: pop ebx
        R.ecx = (R.pop()) | 0; // 7671f9: pop ecx
        return R.ret(4); // 7671fa: ret 0x10
      case 0x7671fd:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7671fd: movsx eax, cl
        R.m.w8(((R.esp + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 767200: mov byte ptr [esp + 0xc], cl
        R.push((R.ebp >>> 0)); // 767204: push ebp
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 767205: lea ecx, [eax + eax*4]
        R.edx = (((R.esi + R.eax) | 0)) | 0; // 767208: lea edx, [esi + eax]
        R.edi = (((R.edx + R.ecx * 2 + 0x1d) | 0)) | 0; // 76720b: lea edi, [edx + ecx*2 + 0x1d]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 76720f: mov ecx, dword ptr [esp + 0x18]
        R.edx = (((R.eax + R.eax * 4 + 0xf) | 0)) | 0; // 767213: lea edx, [eax + eax*4 + 0xf]
        R.eax = (((R.esi + R.eax + 0x3) | 0)) | 0; // 767217: lea eax, [esi + eax + 3]
        R.m.w32(((R.edi) | 0) >>> 0, (R.ecx >>> 0)); // 76721b: mov dword ptr [edi], ecx
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 76721d: cmp ecx, -1
        R.ebp = (((R.eax + R.edx * 2) | 0)) | 0; // 767220: lea ebp, [eax + edx*2]
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 767223: mov eax, dword ptr [esp + 0x1c]
        R.m.w32(((R.ebp) | 0) >>> 0, (R.eax >>> 0)); // 767227: mov dword ptr [ebp], eax
        if (R.cLE) { pc = 0x767276; continue; } // 76722a: jle 0x767276
        pc = 0x76722c; continue;
      case 0x76722c:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 76722c: cmp eax, -1
        if (R.cLE) { pc = 0x76724a; continue; } // 76722f: jle 0x76724a
        pc = 0x767231; continue;
      case 0x767231:
        R.ebx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 767231: mov ebx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 767237: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 76723a: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 76723d: add edx, eax
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 76723f: add ebx, eax
        R.eax = (((R.ebx + R.edx * 4) | 0)) | 0; // 767241: lea eax, [ebx + edx*4]
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 767244: mov ebx, dword ptr [esp + 0x20]
        pc = 0x76724c; continue; // 767248: jmp 0x76724c
      case 0x76724a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 76724a: xor eax, eax
        pc = 0x76724c; continue;
      case 0x76724c:
        R.edx = (R.m.u32(((R.esi + 0x19) | 0) >>> 0)) | 0; // 76724c: mov edx, dword ptr [esi + 0x19]
        R.push((R.edx >>> 0)); // 76724f: push edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x17) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 767250: mov dx, word ptr [esi + 0x17]
        R.push((R.edx >>> 0)); // 767254: push edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x15) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 767255: mov dx, word ptr [esi + 0x15]
        R.push((R.edx >>> 0)); // 767259: push edx
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 76725a: mov edx, dword ptr [0xae23bc]
        R.push((R.eax >>> 0)); // 767260: push eax
        R.eax = (((R.ecx + R.ecx * 4) | 0)) | 0; // 767261: lea eax, [ecx + ecx*4]
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 767264: lea eax, [ecx + eax*2]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 767267: lea ecx, [eax + eax*4]
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 76726a: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 76726d: push eax
        R.call(0x412f00, { n: 5, thisEcx: false, calleeClean: false }); // 76726e: call 0x412f00
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 767273: add esp, 0x14
        pc = 0x767276; continue;
      case 0x767276:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 767276: mov ecx, dword ptr [esp + 0x10]
        R.push((R.ecx >>> 0)); // 76727a: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 76727b: mov ecx, esi
        R.call(0x767330, { n: 1, thisEcx: true, calleeClean: true }); // 76727d: call 0x767330
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 767282: mov eax, dword ptr [ebp]
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 767285: mov edx, dword ptr [esp + 0x24]
        R.ebp = (R.pop()) | 0; // 767289: pop ebp
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 76728a: cmp eax, -1
        R.push((R.edx >>> 0)); // 76728d: push edx
        R.push((R.ebx >>> 0)); // 76728e: push ebx
        if (R.zf) { pc = 0x7672ab; continue; } // 76728f: je 0x7672ab
        pc = 0x767291; continue;
      case 0x767291:
        R.ecx = (R.m.u32(((R.esi + 0x5) | 0) >>> 0)) | 0; // 767291: mov ecx, dword ptr [esi + 5]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 767294: lea edx, [eax + eax*8]
        R.push((R.ecx >>> 0)); // 767297: push ecx
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 767298: mov ecx, dword ptr [0xae23b4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 76729e: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7672a1: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7672a3: add ecx, eax
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 7672a5: lea edx, [ecx + edx*4]
        R.push((R.edx >>> 0)); // 7672a8: push edx
        pc = 0x7672b1; continue; // 7672a9: jmp 0x7672b1
      case 0x7672ab:
        R.eax = (R.m.u32(((R.esi + 0x5) | 0) >>> 0)) | 0; // 7672ab: mov eax, dword ptr [esi + 5]
        R.push((R.eax >>> 0)); // 7672ae: push eax
        R.push(0x0); // 7672af: push 0
        pc = 0x7672b1; continue;
      case 0x7672b1:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7672b1: mov eax, dword ptr [edi]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7672b3: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 7672b6: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7672b9: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 7672bc: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 7672c1: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 7672c4: push ecx
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 7672c5: mov ecx, dword ptr [0xdd7f00]
        R.call(0x86c8c0, { n: 5, thisEcx: true, calleeClean: true }); // 7672cb: call 0x86c8c0
        R.edi = (R.pop()) | 0; // 7672d0: pop edi
        R.esi = (R.pop()) | 0; // 7672d1: pop esi
        R.ebx = (R.pop()) | 0; // 7672d2: pop ebx
        R.ecx = (R.pop()) | 0; // 7672d3: pop ecx
        return R.ret(4); // 7672d4: ret 0x10
      default: throw new Error(`f_7671c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
