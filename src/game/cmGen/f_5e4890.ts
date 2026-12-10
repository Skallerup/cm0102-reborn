// 0x5e4890 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5e4890(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5e4890;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5e4890:
        R.push((R.ecx >>> 0)); // 5e4890: push ecx
        R.eax = (R.m.u32(((0xaebe0c) | 0) >>> 0)) | 0; // 5e4891: mov eax, dword ptr [0xaebe0c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e4896: test eax, eax
        if (R.zf) { pc = 0x5e489f; continue; } // 5e4898: je 0x5e489f
        pc = 0x5e489a; continue;
      case 0x5e489a:
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) ^ ((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 5e489a: xor ax, ax
        R.ecx = (R.pop()) | 0; // 5e489d: pop ecx
        return R.ret(0); // 5e489e: ret 
      case 0x5e489f:
        R.push((R.ebx >>> 0)); // 5e489f: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e48a0: mov ebx, dword ptr [esp + 0x14]
        R.push((R.esi >>> 0)); // 5e48a4: push esi
        R.push((R.edi >>> 0)); // 5e48a5: push edi
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 5e48a6: test ebx, ebx
        R.esi = ((R.ebx >>> 0)) | 0; // 5e48a8: mov esi, ebx
        if (!R.zf) { pc = 0x5e48b1; continue; } // 5e48aa: jne 0x5e48b1
        pc = 0x5e48ac; continue;
      case 0x5e48ac:
        R.esi = (0xae3158) | 0; // 5e48ac: mov esi, 0xae3158
        pc = 0x5e48b1; continue;
      case 0x5e48b1:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e48b1: mov ecx, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 5e48b5: mov edx, dword ptr [esi + 0x10]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 5e48b8: and ecx, 0xffff
        R.eax = ((R.edx >>> 0)) | 0; // 5e48be: mov eax, edx
        R.eax = (R.logic((R.eax >>> 0) & (R.ecx >>> 0), 32)) | 0; // 5e48c0: and eax, ecx
        R.edi = (((R.edx + 0x1) | 0)) | 0; // 5e48c2: lea edi, [edx + 1]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e48c5: shl eax, 8
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e48c8: xor edx, edx
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.edi >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e48ca: div edi
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 5e48cc: mov edx, dword ptr [esi + 0x14]
        R.esi = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 5e48cf: mov esi, dword ptr [esi + 0x18]
        R.edi = (((R.edx + 0x1) | 0)) | 0; // 5e48d2: lea edi, [edx + 1]
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e48d5: mov byte ptr [esp + 0x1c], al
        R.eax = ((R.edx >>> 0)) | 0; // 5e48d9: mov eax, edx
        R.eax = (R.logic((R.eax >>> 0) & (R.ecx >>> 0), 32)) | 0; // 5e48db: and eax, ecx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e48dd: xor edx, edx
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e48df: shl eax, 8
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.edi >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e48e2: div edi
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e48e4: xor edx, edx
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e48e6: mov byte ptr [esp + 0x14], al
        R.eax = ((R.esi >>> 0)) | 0; // 5e48ea: mov eax, esi
        R.eax = (R.logic((R.eax >>> 0) & (R.ecx >>> 0), 32)) | 0; // 5e48ec: and eax, ecx
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5e48ee: mov ecx, dword ptr [esp + 0x18]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e48f2: shl eax, 8
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5e48f5: inc esi
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 5e48f6: and ecx, 0xff
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.esi >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e48fc: div esi
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5e48fe: mov edx, dword ptr [esp + 0x1c]
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 5e4902: and edx, 0xff
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 5e4908: imul edx, ecx
        R.m.w8(((R.esp + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e490b: mov byte ptr [esp + 0xc], al
        R.eax = (0x51eb851f) | 0; // 5e490f: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5e4914: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 5e4916: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 5e4919: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5e491b: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e491e: add edx, eax
        R.eax = (0x51eb851f) | 0; // 5e4920: mov eax, 0x51eb851f
        R.edi = ((R.edx >>> 0)) | 0; // 5e4925: mov edi, edx
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e4927: mov edx, dword ptr [esp + 0x14]
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 5e492b: and edx, 0xff
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 5e4931: imul edx, ecx
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5e4934: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 5e4936: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 5e4939: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5e493b: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e493e: add edx, eax
        R.eax = (0x51eb851f) | 0; // 5e4940: mov eax, 0x51eb851f
        R.esi = ((R.edx >>> 0)) | 0; // 5e4945: mov esi, edx
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 5e4947: mov edx, dword ptr [esp + 0xc]
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 5e494b: and edx, 0xff
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 5e4951: imul edx, ecx
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5e4954: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 5e4956: sar edx, 5
        R.ecx = ((R.edx >>> 0)) | 0; // 5e4959: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 5e495b: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5e495e: add edx, ecx
        R.sub((R.edx >>> 0), 0xff, 32); // 5e4960: cmp edx, 0xff
        if (R.cL) { pc = 0x5e496d; continue; } // 5e4966: jl 0x5e496d
        pc = 0x5e4968; continue;
      case 0x5e4968:
        R.edx = (0xff) | 0; // 5e4968: mov edx, 0xff
        pc = 0x5e496d; continue;
      case 0x5e496d:
        R.sub((R.esi >>> 0), 0xff, 32); // 5e496d: cmp esi, 0xff
        R.ecx = ((R.esi >>> 0)) | 0; // 5e4973: mov ecx, esi
        if (R.cL) { pc = 0x5e497c; continue; } // 5e4975: jl 0x5e497c
        pc = 0x5e4977; continue;
      case 0x5e4977:
        R.ecx = (0xff) | 0; // 5e4977: mov ecx, 0xff
        pc = 0x5e497c; continue;
      case 0x5e497c:
        R.sub((R.edi >>> 0), 0xff, 32); // 5e497c: cmp edi, 0xff
        R.eax = ((R.edi >>> 0)) | 0; // 5e4982: mov eax, edi
        if (R.cL) { pc = 0x5e498b; continue; } // 5e4984: jl 0x5e498b
        pc = 0x5e4986; continue;
      case 0x5e4986:
        R.eax = (0xff) | 0; // 5e4986: mov eax, 0xff
        pc = 0x5e498b; continue;
      case 0x5e498b:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 5e498b: test ebx, ebx
        R.esi = ((R.ebx >>> 0)) | 0; // 5e498d: mov esi, ebx
        if (!R.zf) { pc = 0x5e4996; continue; } // 5e498f: jne 0x5e4996
        pc = 0x5e4991; continue;
      case 0x5e4991:
        R.esi = (0xae3158) | 0; // 5e4991: mov esi, 0xae3158
        pc = 0x5e4996; continue;
      case 0x5e4996:
        R.edi = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 5e4996: mov edi, dword ptr [esi + 0x14]
        R.sub((R.edi >>> 0), 0x7e0, 32); // 5e4999: cmp edi, 0x7e0
        R.edi = (R.pop()) | 0; // 5e499f: pop edi
        R.esi = (R.pop()) | 0; // 5e49a0: pop esi
        R.ebx = (R.pop()) | 0; // 5e49a1: pop ebx
        if (!R.zf) { pc = 0x5e49c7; continue; } // 5e49a2: jne 0x5e49c7
        pc = 0x5e49a4; continue;
      case 0x5e49a4:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 5e49a4: and al, 0xf8
        R.eax = ((R.eax & 0xffff0000) | (((((R.eax >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e49a6: movzx ax, al
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.ecx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e49aa: movzx cx, cl
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5e49ae: shl eax, 5
        R.ecx = (R.logic((R.ecx >>> 0) & 0xfffc, 32)) | 0; // 5e49b1: and ecx, 0xfffc
        R.edx = ((R.edx & 0xffffff00) | (((R.shr(((R.edx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 5e49b7: shr dl, 3
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 5e49ba: or eax, ecx
        R.edx = ((R.edx & 0xffff0000) | (((((R.edx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e49bc: movzx dx, dl
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 5e49c0: shl eax, 3
        R.eax = (R.logic((R.eax >>> 0) | (R.edx >>> 0), 32)) | 0; // 5e49c3: or eax, edx
        R.ecx = (R.pop()) | 0; // 5e49c5: pop ecx
        return R.ret(0); // 5e49c6: ret 
      case 0x5e49c7:
        R.eax = ((R.eax & 0xffff0000) | (((((R.eax >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e49c7: movzx ax, al
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.ecx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e49cb: movzx cx, cl
        R.eax = (R.logic((R.eax >>> 0) & 0xfff8, 32)) | 0; // 5e49cf: and eax, 0xfff8
        R.ecx = (R.logic((R.ecx >>> 0) & 0xfff8, 32)) | 0; // 5e49d4: and ecx, 0xfff8
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5e49da: shl eax, 5
        R.edx = ((R.edx & 0xffffff00) | (((R.shr(((R.edx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 5e49dd: shr dl, 3
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 5e49e0: or eax, ecx
        R.edx = ((R.edx & 0xffff0000) | (((((R.edx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e49e2: movzx dx, dl
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 5e49e6: shl eax, 2
        R.eax = (R.logic((R.eax >>> 0) | (R.edx >>> 0), 32)) | 0; // 5e49e9: or eax, edx
        R.ecx = (R.pop()) | 0; // 5e49eb: pop ecx
        return R.ret(0); // 5e49ec: ret 
      default: throw new Error(`f_5e4890: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
