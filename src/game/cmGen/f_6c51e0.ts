// 0x6c51e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6f0630=0t, 6f09b0=2tc, 6f46b0=2tc, 6f4920=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6c51e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6c51e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6c51e0:
        R.esp = (R.sub((R.esp >>> 0), 0x24, 32)) | 0; // 6c51e0: sub esp, 0x24
        R.push((R.ebx >>> 0)); // 6c51e3: push ebx
        R.push((R.ebp >>> 0)); // 6c51e4: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 6c51e5: mov ebp, ecx
        R.push((R.esi >>> 0)); // 6c51e7: push esi
        R.push((R.edi >>> 0)); // 6c51e8: push edi
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x461c4000); // 6c51e9: mov dword ptr [esp + 0x2c], 0x461c4000
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c51f1: mov al, byte ptr [ebp + 0x8eae]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c51f7: test al, al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c51f9: mov byte ptr [esp + 0x13], al
        if (R.cL) { pc = 0x6c5203; continue; } // 6c51fd: jl 0x6c5203
        pc = 0x6c51ff; continue;
      case 0x6c51ff:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6c51ff: cmp al, 1
        if (R.cLE) { pc = 0x6c5208; continue; } // 6c5201: jle 0x6c5208
        pc = 0x6c5203; continue;
      case 0x6c5203:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 6c5203: mov byte ptr [esp + 0x13], 0
        pc = 0x6c5208; continue;
      case 0x6c5208:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c5208: mov al, byte ptr [esp + 0x13]
        R.m.w8(((R.ebp + 0x8eae) | 0) >>> 0, 0xff); // 6c520c: mov byte ptr [ebp + 0x8eae], 0xff
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c5213: test al, al
        R.m.w8(((R.ebp + 0x8ea7) | 0) >>> 0, 0x4); // 6c5215: mov byte ptr [ebp + 0x8ea7], 4
        if (!R.zf) { pc = 0x6c5227; continue; } // 6c521c: jne 0x6c5227
        pc = 0x6c521e; continue;
      case 0x6c521e:
        R.m.w8(((R.ebp + 0x8ea8) | 0) >>> 0, 0x5); // 6c521e: mov byte ptr [ebp + 0x8ea8], 5
        pc = 0x6c522e; continue; // 6c5225: jmp 0x6c522e
      case 0x6c5227:
        R.m.w8(((R.ebp + 0x8ea8) | 0) >>> 0, 0x6); // 6c5227: mov byte ptr [ebp + 0x8ea8], 6
        pc = 0x6c522e; continue;
      case 0x6c522e:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c522e: mov bl, byte ptr [esp + 0x14]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6c5232: xor ecx, ecx
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ecx >>> 0)); // 6c5234: mov dword ptr [esp + 0x30], ecx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 6c5238: mov dword ptr [esp + 0x24], ecx
        pc = 0x6c523c; continue;
      case 0x6c523c:
        R.eax = (((R.ebp + 0x4796) | 0)) | 0; // 6c523c: lea eax, [ebp + 0x4796]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x14); // 6c5242: mov dword ptr [esp + 0x28], 0x14
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 6c524a: mov dword ptr [esp + 0x20], eax
        R.eax = (((R.ecx * 8) | 0)) | 0; // 6c524e: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c5255: sub eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6c5257: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c525a: sub eax, ecx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6c525c: lea ecx, [eax + eax*4]
        R.edx = (((R.ebp + R.ecx * 8 + 0x4796) | 0)) | 0; // 6c525f: lea edx, [ebp + ecx*8 + 0x4796]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 6c5266: mov dword ptr [esp + 0x18], edx
        pc = 0x6c526a; continue;
      case 0x6c526a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c526a: mov al, byte ptr [edx + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c526d: test al, al
        if (R.cL) { pc = 0x6c5338; continue; } // 6c526f: jl 0x6c5338
        pc = 0x6c5275; continue;
      case 0x6c5275:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c5275: mov cl, byte ptr [edx + 0x27]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c5278: movsx eax, al
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6c527b: cmp cl, 1
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6c527e: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6c5281: lea eax, [eax + eax*8]
        if (!R.zf) { pc = 0x6c52ae; continue; } // 6c5284: jne 0x6c52ae
        pc = 0x6c5286; continue;
      case 0x6c5286:
        R.ecx = (R.m.u32(((R.ebp + 0xf572) | 0) >>> 0)) | 0; // 6c5286: mov ecx, dword ptr [ebp + 0xf572]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax * 8 + 0xa6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c528c: mov al, byte ptr [ecx + eax*8 + 0xa6]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c5293: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.shr(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 6c5295: shr al, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c5298: mov bl, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 6c529a: and cl, 0xf
        R.sub(((R.ebx >>> 0) & 0xff), 0x6, 8); // 6c529d: cmp bl, 6
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6c52a0: mov byte ptr [esp + 0x1c], cl
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6c52a4: mov byte ptr [esp + 0x14], bl
        if (!R.cL) { pc = 0x6c52d8; continue; } // 6c52a8: jge 0x6c52d8
        pc = 0x6c52aa; continue;
      case 0x6c52aa:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x6) & 0xff) << 0)) | 0; // 6c52aa: mov bl, 6
        pc = 0x6c52d4; continue; // 6c52ac: jmp 0x6c52d4
      case 0x6c52ae:
        R.ecx = (R.m.u32(((R.ebp + 0xf56e) | 0) >>> 0)) | 0; // 6c52ae: mov ecx, dword ptr [ebp + 0xf56e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax * 8 + 0x9e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c52b4: mov al, byte ptr [ecx + eax*8 + 0x9e]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c52bb: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.shr(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 6c52bd: shr al, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c52c0: mov bl, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 6c52c2: and cl, 0xf
        R.sub(((R.ebx >>> 0) & 0xff), 0x6, 8); // 6c52c5: cmp bl, 6
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6c52c8: mov byte ptr [esp + 0x1c], cl
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6c52cc: mov byte ptr [esp + 0x14], bl
        if (R.cL) { pc = 0x6c52d8; continue; } // 6c52d0: jl 0x6c52d8
        pc = 0x6c52d2; continue;
      case 0x6c52d2:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 6c52d2: mov bl, 5
        pc = 0x6c52d4; continue;
      case 0x6c52d4:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6c52d4: mov byte ptr [esp + 0x14], bl
        pc = 0x6c52d8; continue;
      case 0x6c52d8:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6c52d8: mov esi, dword ptr [esp + 0x14]
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6c52dc: mov edi, dword ptr [esp + 0x1c]
        R.push((R.esi >>> 0)); // 6c52e0: push esi
        R.push((R.edi >>> 0)); // 6c52e1: push edi
        R.ecx = ((R.edx >>> 0)) | 0; // 6c52e2: mov ecx, edx
        R.call(0x6f46b0, { n: 2, thisEcx: true, calleeClean: true }); // 6c52e4: call 0x6f46b0
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6c52e9: mov eax, dword ptr [esp + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c52ed: test eax, eax
        if (!R.zf) { pc = 0x6c5317; continue; } // 6c52ef: jne 0x6c5317
        pc = 0x6c52f1; continue;
      case 0x6c52f1:
        R.sub(((R.ebx >>> 0) & 0xff), 0x9, 8); // 6c52f1: cmp bl, 9
        if (!R.cL) { pc = 0x6c5307; continue; } // 6c52f4: jge 0x6c5307
        pc = 0x6c52f6; continue;
      case 0x6c52f6:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c52f6: movsx eax, bl
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6c52f9: mov ecx, dword ptr [esp + 0x20]
        R.eax = (R.add((R.eax >>> 0), 0x3, 32)) | 0; // 6c52fd: add eax, 3
        R.push((R.eax >>> 0)); // 6c5300: push eax
        R.push(0x4); // 6c5301: push 4
        R.push((R.esi >>> 0)); // 6c5303: push esi
        R.push((R.edi >>> 0)); // 6c5304: push edi
        pc = 0x6c532f; continue; // 6c5305: jmp 0x6c532f
      case 0x6c5307:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6c5307: mov ecx, dword ptr [esp + 0x20]
        R.eax = (0xb) | 0; // 6c530b: mov eax, 0xb
        R.push((R.eax >>> 0)); // 6c5310: push eax
        R.push(0x4); // 6c5311: push 4
        R.push((R.esi >>> 0)); // 6c5313: push esi
        R.push((R.edi >>> 0)); // 6c5314: push edi
        pc = 0x6c532f; continue; // 6c5315: jmp 0x6c532f
      case 0x6c5317:
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 6c5317: cmp bl, 3
        if (R.cLE) { pc = 0x6c5324; continue; } // 6c531a: jle 0x6c5324
        pc = 0x6c531c; continue;
      case 0x6c531c:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c531c: movsx eax, bl
        R.eax = (R.sub((R.eax >>> 0), 0x3, 32)) | 0; // 6c531f: sub eax, 3
        pc = 0x6c5326; continue; // 6c5322: jmp 0x6c5326
      case 0x6c5324:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6c5324: xor eax, eax
        pc = 0x6c5326; continue;
      case 0x6c5326:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6c5326: mov ecx, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 6c532a: push eax
        R.push(0x4); // 6c532b: push 4
        R.push((R.esi >>> 0)); // 6c532d: push esi
        R.push((R.edi >>> 0)); // 6c532e: push edi
        pc = 0x6c532f; continue;
      case 0x6c532f:
        R.call(0x6f4920, { n: 4, thisEcx: true, calleeClean: true }); // 6c532f: call 0x6f4920
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6c5334: mov edx, dword ptr [esp + 0x18]
        pc = 0x6c5338; continue;
      case 0x6c5338:
        R.esi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6c5338: mov esi, dword ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6c533c: mov eax, dword ptr [esp + 0x28]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c5340: add esi, 0x1be
        R.edx = (R.add((R.edx >>> 0), 0x1be, 32)) | 0; // 6c5346: add edx, 0x1be
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6c534c: dec eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 6c534d: mov dword ptr [esp + 0x20], esi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 6c5351: mov dword ptr [esp + 0x18], edx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 6c5355: mov dword ptr [esp + 0x28], eax
        if (!R.zf) { pc = 0x6c526a; continue; } // 6c5359: jne 0x6c526a
        pc = 0x6c535f; continue;
      case 0x6c535f:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6c535f: mov ecx, dword ptr [esp + 0x24]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 6c5363: inc ecx
        R.sub((R.ecx >>> 0), 0x2, 32); // 6c5364: cmp ecx, 2
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 6c5367: mov dword ptr [esp + 0x24], ecx
        if (R.cL) { pc = 0x6c523c; continue; } // 6c536b: jl 0x6c523c
        pc = 0x6c5371; continue;
      case 0x6c5371:
        R.ecx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c5371: movsx ecx, byte ptr [esp + 0x13]
        R.edi = (0x14) | 0; // 6c5376: mov edi, 0x14
        R.eax = (((R.ecx * 8) | 0)) | 0; // 6c537b: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c5382: sub eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6c5384: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c5387: sub eax, ecx
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6c5389: lea edx, [eax + eax*4]
        R.esi = (((R.ebp + R.edx * 8 + 0x4796) | 0)) | 0; // 6c538c: lea esi, [ebp + edx*8 + 0x4796]
        pc = 0x6c5393; continue;
      case 0x6c5393:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c5393: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c5396: test al, al
        if (R.cL) { pc = 0x6c53dc; continue; } // 6c5398: jl 0x6c53dc
        pc = 0x6c539a; continue;
      case 0x6c539a:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6c539a: cmp al, 0xa
        if (R.cLE) { pc = 0x6c53a4; continue; } // 6c539c: jle 0x6c53a4
        pc = 0x6c539e; continue;
      case 0x6c539e:
        R.m.w8(((R.esi + 0x19) | 0) >>> 0, 0xff); // 6c539e: mov byte ptr [esi + 0x19], 0xff
        pc = 0x6c53dc; continue; // 6c53a2: jmp 0x6c53dc
      case 0x6c53a4:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6c53a4: mov eax, dword ptr [esi + 0x19e]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6c53aa: test eax, eax
        if (R.zf) { pc = 0x6c53dc; continue; } // 6c53ac: je 0x6c53dc
        pc = 0x6c53ae; continue;
      case 0x6c53ae:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c53ae: mov al, byte ptr [ebp + 0x8ea8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c53b4: mov cl, byte ptr [ebp + 0x8ea7]
        R.push((R.eax >>> 0)); // 6c53ba: push eax
        R.push((R.ecx >>> 0)); // 6c53bb: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 6c53bc: mov ecx, esi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true }); // 6c53be: call 0x6f09b0
        R.fpush(R.st[0]); // 6c53c3: fld st(0)
        R.fcom(R.st[0], R.f32(((R.esp + 0x2c) | 0))); R.fpop(); // 6c53c5: fcomp dword ptr [esp + 0x2c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c53c9: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c53cb: test ah, 1
        if (R.zf) { pc = 0x6c53da; continue; } // 6c53ce: je 0x6c53da
        pc = 0x6c53d0; continue;
      case 0x6c53d0:
        R.m.wf32(((R.esp + 0x2c) | 0) >>> 0, R.st[0]); R.fpop(); // 6c53d0: fstp dword ptr [esp + 0x2c]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.esi >>> 0)); // 6c53d4: mov dword ptr [esp + 0x30], esi
        pc = 0x6c53dc; continue; // 6c53d8: jmp 0x6c53dc
      case 0x6c53da:
        R.fpop(); // 6c53da: fstp st(0)
        pc = 0x6c53dc; continue;
      case 0x6c53dc:
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c53dc: add esi, 0x1be
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 6c53e2: dec edi
        if (!R.zf) { pc = 0x6c5393; continue; } // 6c53e3: jne 0x6c5393
        pc = 0x6c53e5; continue;
      case 0x6c53e5:
        R.esi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6c53e5: mov esi, dword ptr [esp + 0x30]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6c53e9: test esi, esi
        if (R.zf) { pc = 0x6c5486; continue; } // 6c53eb: je 0x6c5486
        pc = 0x6c53f1; continue;
      case 0x6c53f1:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c53f1: mov ecx, esi
        R.call(0x6f0630, { n: 0, thisEcx: true, calleeClean: false }); // 6c53f3: call 0x6f0630
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c53f8: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c53fc: mov cl, byte ptr [esp + 0x1c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c5400: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 6c5402: mov al, 4
        if (!R.zf) { pc = 0x6c5439; continue; } // 6c5404: jne 0x6c5439
        pc = 0x6c5406; continue;
      case 0x6c5406:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c5406: sub al, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((0xb) & 0xff) << 0)) | 0; // 6c5408: mov cl, 0xb
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c540a: sub cl, bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c540c: test al, al
        if (!R.zf) { pc = 0x6c542e; continue; } // 6c540e: jne 0x6c542e
        pc = 0x6c5410; continue;
      case 0x6c5410:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6c5410: test cl, cl
        if (!R.zf) { pc = 0x6c542e; continue; } // 6c5412: jne 0x6c542e
        pc = 0x6c5414; continue;
      case 0x6c5414:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x8ed8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6c5414: mov ax, word ptr [ebp + 0x8ed8]
        R.edi = (R.pop()) | 0; // 6c541b: pop edi
        R.edx = ((R.edx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6c541c: movsx dx, al
        R.m.w16(((R.esi + 0x19a) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6c5420: mov word ptr [esi + 0x19a], dx
        R.esi = (R.pop()) | 0; // 6c5427: pop esi
        R.ebp = (R.pop()) | 0; // 6c5428: pop ebp
        R.ebx = (R.pop()) | 0; // 6c5429: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6c542a: add esp, 0x24
        return R.ret(0); // 6c542d: ret 
      case 0x6c542e:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c542e: movsx eax, al
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 6c5431: lea edx, [eax + eax*2]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c5434: movsx eax, cl
        pc = 0x6c5468; continue; // 6c5437: jmp 0x6c5468
      case 0x6c5439:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c5439: sub al, cl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.neg(((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c543b: neg bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c543d: test al, al
        if (!R.zf) { pc = 0x6c545f; continue; } // 6c543f: jne 0x6c545f
        pc = 0x6c5441; continue;
      case 0x6c5441:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6c5441: test bl, bl
        if (!R.zf) { pc = 0x6c545f; continue; } // 6c5443: jne 0x6c545f
        pc = 0x6c5445; continue;
      case 0x6c5445:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x8ed8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6c5445: mov ax, word ptr [ebp + 0x8ed8]
        R.edi = (R.pop()) | 0; // 6c544c: pop edi
        R.edx = ((R.edx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6c544d: movsx dx, al
        R.m.w16(((R.esi + 0x19a) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6c5451: mov word ptr [esi + 0x19a], dx
        R.esi = (R.pop()) | 0; // 6c5458: pop esi
        R.ebp = (R.pop()) | 0; // 6c5459: pop ebp
        R.ebx = (R.pop()) | 0; // 6c545a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6c545b: add esp, 0x24
        return R.ret(0); // 6c545e: ret 
      case 0x6c545f:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c545f: movsx eax, al
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 6c5462: lea edx, [eax + eax*2]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c5465: movsx eax, bl
        pc = 0x6c5468; continue;
      case 0x6c5468:
        R.ecx = (((R.eax + R.edx * 8) | 0)) | 0; // 6c5468: lea ecx, [eax + edx*8]
        R.edi = (R.pop()) | 0; // 6c546b: pop edi
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx * 2 + 0xb67c30) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6c546c: mov ax, word ptr [ecx*2 + 0xb67c30]
        R.edx = ((R.edx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6c5474: movsx dx, al
        R.m.w16(((R.esi + 0x19a) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6c5478: mov word ptr [esi + 0x19a], dx
        R.esi = (R.pop()) | 0; // 6c547f: pop esi
        R.ebp = (R.pop()) | 0; // 6c5480: pop ebp
        R.ebx = (R.pop()) | 0; // 6c5481: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6c5482: add esp, 0x24
        return R.ret(0); // 6c5485: ret 
      case 0x6c5486:
        R.edi = (R.pop()) | 0; // 6c5486: pop edi
        R.m.w8(((R.ebp) | 0) >>> 0, 0x1); // 6c5487: mov byte ptr [ebp], 1
        R.esi = (R.pop()) | 0; // 6c548b: pop esi
        R.ebp = (R.pop()) | 0; // 6c548c: pop ebp
        R.ebx = (R.pop()) | 0; // 6c548d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6c548e: add esp, 0x24
        return R.ret(0); // 6c5491: ret 
      default: throw new Error(`f_6c51e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
