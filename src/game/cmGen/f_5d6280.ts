// 0x5d6280 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a4b20=3tc, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5d6280(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5d6280;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5d6280:
        R.push((R.ebp >>> 0)); // 5d6280: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 5d6281: mov ebp, esp
        R.esp = (R.logic((R.esp >>> 0) & 0xfffffff8, 32)) | 0; // 5d6283: and esp, 0xfffffff8
        R.esp = (R.sub((R.esp >>> 0), 0x24, 32)) | 0; // 5d6286: sub esp, 0x24
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 5d6289: mov ecx, dword ptr [0xadadfc]
        R.push((R.ebx >>> 0)); // 5d628f: push ebx
        R.ebx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 5d6290: mov ebx, dword ptr [ebp + 8]
        R.push((R.esi >>> 0)); // 5d6293: push esi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5d6294: xor esi, esi
        R.push((R.edi >>> 0)); // 5d6296: push edi
        R.eax = (R.m.u32(((R.ebx + 0x1c) | 0) >>> 0)) | 0; // 5d6297: mov eax, dword ptr [ebx + 0x1c]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 5d629a: cmp eax, -1
        if (R.zf) { pc = 0x5d62a8; continue; } // 5d629d: je 0x5d62a8
        pc = 0x5d629f; continue;
      case 0x5d629f:
        R.eax = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 5d629f: mov eax, dword ptr [ecx + eax*4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5d62a2: mov dword ptr [esp + 0x10], eax
        pc = 0x5d62ac; continue; // 5d62a6: jmp 0x5d62ac
      case 0x5d62a8:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 5d62a8: mov dword ptr [esp + 0x10], esi
        pc = 0x5d62ac; continue;
      case 0x5d62ac:
        R.eax = (R.m.u32(((R.ebx + 0x20) | 0) >>> 0)) | 0; // 5d62ac: mov eax, dword ptr [ebx + 0x20]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 5d62af: cmp eax, -1
        if (R.zf) { pc = 0x5d62bd; continue; } // 5d62b2: je 0x5d62bd
        pc = 0x5d62b4; continue;
      case 0x5d62b4:
        R.ecx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 5d62b4: mov ecx, dword ptr [ecx + eax*4]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 5d62b7: mov dword ptr [esp + 0xc], ecx
        pc = 0x5d62c1; continue; // 5d62bb: jmp 0x5d62c1
      case 0x5d62bd:
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 5d62bd: mov dword ptr [esp + 0xc], esi
        pc = 0x5d62c1; continue;
      case 0x5d62c1:
        R.eax = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 5d62c1: mov eax, dword ptr [ebx + 4]
        R.ecx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 5d62c4: mov ecx, dword ptr [ebx + 8]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 5d62c7: cmp eax, esi
        if (R.zf) { pc = 0x5d6366; continue; } // 5d62c9: je 0x5d6366
        pc = 0x5d62cf; continue;
      case 0x5d62cf:
        R.eax = (R.m.u32(((R.eax + 0x5d) | 0) >>> 0)) | 0; // 5d62cf: mov eax, dword ptr [eax + 0x5d]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 5d62d2: cmp eax, esi
        if (R.zf) { pc = 0x5d6366; continue; } // 5d62d4: je 0x5d6366
        pc = 0x5d62da; continue;
      case 0x5d62da:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5d62da: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((0x9cf510) | 0) >>> 0)) | 0; // 5d62dc: mov edx, dword ptr [0x9cf510]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5d62e2: cmp eax, edx
        if (R.zf) { pc = 0x5d6354; continue; } // 5d62e4: je 0x5d6354
        pc = 0x5d62e6; continue;
      case 0x5d62e6:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2dc) | 0) >>> 0), 32); // 5d62e6: cmp eax, dword ptr [0x9cf2dc]
        if (R.zf) { pc = 0x5d6354; continue; } // 5d62ec: je 0x5d6354
        pc = 0x5d62ee; continue;
      case 0x5d62ee:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf3e4) | 0) >>> 0), 32); // 5d62ee: cmp eax, dword ptr [0x9cf3e4]
        if (R.zf) { pc = 0x5d6354; continue; } // 5d62f4: je 0x5d6354
        pc = 0x5d62f6; continue;
      case 0x5d62f6:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf224) | 0) >>> 0), 32); // 5d62f6: cmp eax, dword ptr [0x9cf224]
        if (R.zf) { pc = 0x5d6354; continue; } // 5d62fc: je 0x5d6354
        pc = 0x5d62fe; continue;
      case 0x5d62fe:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2c0) | 0) >>> 0), 32); // 5d62fe: cmp eax, dword ptr [0x9cf2c0]
        if (R.zf) { pc = 0x5d6342; continue; } // 5d6304: je 0x5d6342
        pc = 0x5d6306; continue;
      case 0x5d6306:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2fc) | 0) >>> 0), 32); // 5d6306: cmp eax, dword ptr [0x9cf2fc]
        if (R.zf) { pc = 0x5d6342; continue; } // 5d630c: je 0x5d6342
        pc = 0x5d630e; continue;
      case 0x5d630e:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf408) | 0) >>> 0), 32); // 5d630e: cmp eax, dword ptr [0x9cf408]
        if (R.zf) { pc = 0x5d6342; continue; } // 5d6314: je 0x5d6342
        pc = 0x5d6316; continue;
      case 0x5d6316:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf4a8) | 0) >>> 0), 32); // 5d6316: cmp eax, dword ptr [0x9cf4a8]
        if (R.zf) { pc = 0x5d6342; continue; } // 5d631c: je 0x5d6342
        pc = 0x5d631e; continue;
      case 0x5d631e:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf4f8) | 0) >>> 0), 32); // 5d631e: cmp eax, dword ptr [0x9cf4f8]
        if (R.zf) { pc = 0x5d6342; continue; } // 5d6324: je 0x5d6342
        pc = 0x5d6326; continue;
      case 0x5d6326:
        R.edx = (R.m.u32(((0x9cf45c) | 0) >>> 0)) | 0; // 5d6326: mov edx, dword ptr [0x9cf45c]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x0); // 5d632c: mov dword ptr [esp + 0x28], 0
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5d6334: cmp eax, edx
        if (!R.zf) { pc = 0x5d636e; continue; } // 5d6336: jne 0x5d636e
        pc = 0x5d6338; continue;
      case 0x5d6338:
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x3fe00000); // 5d6338: mov dword ptr [esp + 0x2c], 0x3fe00000
        pc = 0x5d6376; continue; // 5d6340: jmp 0x5d6376
      case 0x5d6342:
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x0); // 5d6342: mov dword ptr [esp + 0x28], 0
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x3fd00000); // 5d634a: mov dword ptr [esp + 0x2c], 0x3fd00000
        pc = 0x5d6376; continue; // 5d6352: jmp 0x5d6376
      case 0x5d6354:
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x9999999a); // 5d6354: mov dword ptr [esp + 0x28], 0x9999999a
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x3fb99999); // 5d635c: mov dword ptr [esp + 0x2c], 0x3fb99999
        pc = 0x5d6376; continue; // 5d6364: jmp 0x5d6376
      case 0x5d6366:
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x0); // 5d6366: mov dword ptr [esp + 0x28], 0
        pc = 0x5d636e; continue;
      case 0x5d636e:
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x3ff00000); // 5d636e: mov dword ptr [esp + 0x2c], 0x3ff00000
        pc = 0x5d6376; continue;
      case 0x5d6376:
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 5d6376: lea edx, [esp + 0x1c]
        R.push(0x3e8); // 5d637a: push 0x3e8
        R.push((R.edx >>> 0)); // 5d637f: push edx
        R.push(0x1); // 5d6380: push 1
        R.call(0x4a4b20, { n: 3, thisEcx: true, calleeClean: true }); // 5d6382: call 0x4a4b20
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 5d6387: cmp eax, esi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 5d6389: mov dword ptr [esp + 0x20], eax
        if (R.zf) { pc = 0x5d6a95; continue; } // 5d638d: je 0x5d6a95
        pc = 0x5d6393; continue;
      case 0x5d6393:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5d6393: mov ecx, dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 5d6397: mov dword ptr [esp + 0x18], esi
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 5d639b: cmp ecx, esi
        if (R.cLE) { pc = 0x5d6a8c; continue; } // 5d639d: jle 0x5d6a8c
        pc = 0x5d63a3; continue;
      case 0x5d63a3:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5d63a3: mov eax, dword ptr [esp + 0x18]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 5d63a7: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d63ae: sub ecx, eax
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 5d63b0: lea edx, [eax + ecx*4]
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5d63b3: mov ecx, dword ptr [esp + 0x20]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 5d63b7: lea eax, [eax + edx*2]
        R.edi = (((R.ecx + R.eax * 2) | 0)) | 0; // 5d63ba: lea edi, [ecx + eax*2]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5d63bd: mov ecx, dword ptr [0xae23b4]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5d63c3: mov eax, dword ptr [edi]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d63c5: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 5d63c7: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 5d63ca: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d63cd: add edx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x73) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d63cf: mov al, byte ptr [edi + 0x73]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5d63d2: cmp al, 1
        R.esi = (((R.ecx + R.edx * 4) | 0)) | 0; // 5d63d4: lea esi, [ecx + edx*4]
        if (!R.zf) { pc = 0x5d6436; continue; } // 5d63d7: jne 0x5d6436
        pc = 0x5d63d9; continue;
      case 0x5d63d9:
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5d63d9: mov edx, dword ptr [ebx]
        R.ecx = ((R.ebx >>> 0)) | 0; // 5d63db: mov ecx, ebx
        R.callInd(R.m.u32(((R.edx + 0x98) | 0) >>> 0)); // 5d63dd: call dword ptr [edx + 0x98]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d63e3: test eax, eax
        if (!R.zf) { pc = 0x5d6436; continue; } // 5d63e5: jne 0x5d6436
        pc = 0x5d63e7; continue;
      case 0x5d63e7:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u8(((R.edi + 0x72) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d63e7: movzx cx, byte ptr [edi + 0x72]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u8(((R.edi + 0x73) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d63ec: movzx ax, byte ptr [edi + 0x73]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d63f1: sub ecx, eax
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5d63f3: inc ecx
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 5d63f4: test cx, cx
        if (!R.cL) { pc = 0x5d63fb; continue; } // 5d63f7: jge 0x5d63fb
        pc = 0x5d63f9; continue;
      case 0x5d63f9:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5d63f9: xor ecx, ecx
        pc = 0x5d63fb; continue;
      case 0x5d63fb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x6d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d63fb: mov al, byte ptr [esi + 0x6d]
        R.edx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 5d63fe: mov edx, dword ptr [ebx + 4]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d6401: test al, al
        R.eax = (((R.m.u16(((R.edx + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d6403: movsx eax, word ptr [edx + 0x69]
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d6407: movsx ecx, cx
        if (R.zf) { pc = 0x5d6421; continue; } // 5d640a: je 0x5d6421
        pc = 0x5d640c; continue;
      case 0x5d640c:
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5d640c: add eax, ecx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 5d640e: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 5d6411: lea eax, [eax + edx*8]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 5d6414: shl eax, 3
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5d6417: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d641b: fild dword ptr [esp + 0x14]
        pc = 0x5d6482; continue; // 5d641f: jmp 0x5d6482
      case 0x5d6421:
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5d6421: add eax, ecx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 5d6423: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 5d6426: lea eax, [eax + edx*8]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 5d6429: shl eax, 2
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5d642c: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d6430: fild dword ptr [esp + 0x14]
        pc = 0x5d6482; continue; // 5d6434: jmp 0x5d6482
      case 0x5d6436:
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5d6436: mov edx, dword ptr [ebx]
        R.ecx = ((R.ebx >>> 0)) | 0; // 5d6438: mov ecx, ebx
        R.callInd(R.m.u32(((R.edx + 0x98) | 0) >>> 0)); // 5d643a: call dword ptr [edx + 0x98]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d6440: test eax, eax
        if (!R.zf) { pc = 0x5d64a6; continue; } // 5d6442: jne 0x5d64a6
        pc = 0x5d6444; continue;
      case 0x5d6444:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x73) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d6444: mov al, byte ptr [edi + 0x73]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 5d6447: cmp al, 3
        if (!R.cf) { pc = 0x5d64a6; continue; } // 5d6449: jae 0x5d64a6
        pc = 0x5d644b; continue;
      case 0x5d644b:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u8(((R.edi + 0x72) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d644b: movzx cx, byte ptr [edi + 0x72]
        R.eax = ((R.eax & 0xffff0000) | (((((R.eax >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5d6450: movzx ax, al
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d6454: sub ecx, eax
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5d6456: inc ecx
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 5d6457: test cx, cx
        if (!R.cL) { pc = 0x5d645e; continue; } // 5d645a: jge 0x5d645e
        pc = 0x5d645c; continue;
      case 0x5d645c:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5d645c: xor ecx, ecx
        pc = 0x5d645e; continue;
      case 0x5d645e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x6d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d645e: mov al, byte ptr [esi + 0x6d]
        R.edx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 5d6461: mov edx, dword ptr [ebx + 4]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d6464: test al, al
        R.eax = (((R.m.u16(((R.edx + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d6466: movsx eax, word ptr [edx + 0x69]
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d646a: movsx ecx, cx
        if (R.zf) { pc = 0x5d6493; continue; } // 5d646d: je 0x5d6493
        pc = 0x5d646f; continue;
      case 0x5d646f:
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5d646f: add eax, ecx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 5d6471: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 5d6474: lea eax, [eax + edx*8]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 5d6477: lea eax, [eax + eax*4]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5d647a: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d647e: fild dword ptr [esp + 0x14]
        pc = 0x5d6482; continue;
      case 0x5d6482:
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 5d6482: fmul qword ptr [esp + 0x28]
        R.ftol(); // 5d6486: call 0x945640
        R.m.w32(((R.esi + 0x73) | 0) >>> 0, R.add(R.m.u32(((R.esi + 0x73) | 0) >>> 0), (R.eax >>> 0), 32)); // 5d648b: add dword ptr [esi + 0x73], eax
        pc = 0x5d6a50; continue; // 5d648e: jmp 0x5d6a50
      case 0x5d6493:
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5d6493: add eax, ecx
        R.edx = ((R.eax >>> 0)) | 0; // 5d6495: mov edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x6, 32)) | 0; // 5d6497: shl edx, 6
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d649a: add edx, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 5d649c: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d64a0: fild dword ptr [esp + 0x14]
        pc = 0x5d6482; continue; // 5d64a4: jmp 0x5d6482
      case 0x5d64a6:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5d64a6: mov eax, dword ptr [ebx]
        R.ecx = ((R.ebx >>> 0)) | 0; // 5d64a8: mov ecx, ebx
        R.callInd(R.m.u32(((R.eax + 0x98) | 0) >>> 0)); // 5d64aa: call dword ptr [eax + 0x98]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d64b0: test eax, eax
        if (R.zf) { pc = 0x5d65d9; continue; } // 5d64b2: je 0x5d65d9
        pc = 0x5d64b8; continue;
      case 0x5d64b8:
        R.ecx = (((R.m.u8(((R.ebx + 0xbe) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d64b8: movsx ecx, byte ptr [ebx + 0xbe]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5d64bf: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x73) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d64c1: mov dl, byte ptr [edi + 0x73]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 5d64c4: cmp edx, ecx
        if (!R.cLE) { pc = 0x5d65d9; continue; } // 5d64c6: jg 0x5d65d9
        pc = 0x5d64cc; continue;
      case 0x5d64cc:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5d64cc: mov eax, dword ptr [esp + 0x10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d64d0: test eax, eax
        if (R.zf) { pc = 0x5d6a50; continue; } // 5d64d2: je 0x5d6a50
        pc = 0x5d64d8; continue;
      case 0x5d64d8:
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 5d64d8: mov ecx, dword ptr [ebx + 4]
        R.edx = ((R.eax >>> 0)) | 0; // 5d64db: mov edx, eax
        R.eax = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 5d64dd: mov eax, dword ptr [edx + 4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d64e0: mov ax, word ptr [eax + 0x69]
        R.eax = ((R.eax & 0xffff0000) | (((R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.ecx + 0x69) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 5d64e4: sub ax, word ptr [ecx + 0x69]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 5d64e8: cmp ax, 1
        if (!R.cL) { pc = 0x5d64f3; continue; } // 5d64ec: jge 0x5d64f3
        pc = 0x5d64ee; continue;
      case 0x5d64ee:
        R.eax = (0x1) | 0; // 5d64ee: mov eax, 1
        pc = 0x5d64f3; continue;
      case 0x5d64f3:
        R.ecx = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d64f3: movsx ecx, word ptr [esi + 0x80]
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d64fa: movsx edx, ax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 5d64fd: mov dword ptr [esp + 0x14], ecx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d6501: fild dword ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 5d6505: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d6509: fild dword ptr [esp + 0x14]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 5d650d: fmulp st(1)
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 5d650f: fmul qword ptr [esp + 0x28]
        R.st[0] = R.st[0] * 0.1; // 5d6513: fmul qword ptr [0x967880]
        R.ftol(); // 5d6519: call 0x945640
        R.edi = ((R.eax >>> 0)) | 0; // 5d651e: mov edi, eax
        R.sub((R.edi >>> 0), 0x64, 32); // 5d6520: cmp edi, 0x64
        if (!R.cL) { pc = 0x5d652a; continue; } // 5d6523: jge 0x5d652a
        pc = 0x5d6525; continue;
      case 0x5d6525:
        R.edi = (0x64) | 0; // 5d6525: mov edi, 0x64
        pc = 0x5d652a; continue;
      case 0x5d652a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x6d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d652a: mov al, byte ptr [esi + 0x6d]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d652d: test al, al
        if (R.zf) { pc = 0x5d6546; continue; } // 5d652f: je 0x5d6546
        pc = 0x5d6531; continue;
      case 0x5d6531:
        R.push((R.edi >>> 0)); // 5d6531: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d6532: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi + 0x73) | 0) >>> 0)) | 0; // 5d6537: mov ecx, dword ptr [esi + 0x73]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 5d653a: add eax, edi
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d653c: add esp, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d653f: add ecx, eax
        R.m.w32(((R.esi + 0x73) | 0) >>> 0, (R.ecx >>> 0)); // 5d6541: mov dword ptr [esi + 0x73], ecx
        pc = 0x5d6549; continue; // 5d6544: jmp 0x5d6549
      case 0x5d6546:
        R.m.w32(((R.esi + 0x73) | 0) >>> 0, R.add(R.m.u32(((R.esi + 0x73) | 0) >>> 0), (R.edi >>> 0), 32)); // 5d6546: add dword ptr [esi + 0x73], edi
        pc = 0x5d6549; continue;
      case 0x5d6549:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5d6549: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5d654d: mov ecx, dword ptr [eax + 4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d6550: mov ax, word ptr [ecx + 0x69]
        R.sub(((R.eax >>> 0) & 0xffff), 0x5, 16); // 5d6554: cmp ax, 5
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d6558: movsx eax, ax
        if (!R.cL) { pc = 0x5d6598; continue; } // 5d655b: jge 0x5d6598
        pc = 0x5d655d; continue;
      case 0x5d655d:
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 5d655d: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 5d6560: lea eax, [eax + edx*8]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 5d6563: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 5d6566: shl eax, 1
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5d6568: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d656c: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 5d6570: fmul qword ptr [esp + 0x28]
        R.ftol(); // 5d6574: call 0x945640
        R.sub(R.m.u32(((R.esi + 0x73) | 0) >>> 0), (R.eax >>> 0), 32); // 5d6579: cmp dword ptr [esi + 0x73], eax
        if (!R.cL) { pc = 0x5d6a50; continue; } // 5d657c: jge 0x5d6a50
        pc = 0x5d6582; continue;
      case 0x5d6582:
        R.ecx = (R.m.u32(((R.esi + 0x7b) | 0) >>> 0)) | 0; // 5d6582: mov ecx, dword ptr [esi + 0x7b]
        R.m.w32(((R.esi + 0x73) | 0) >>> 0, (R.eax >>> 0)); // 5d6585: mov dword ptr [esi + 0x73], eax
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5d6588: cmp eax, ecx
        if (R.cLE) { pc = 0x5d6a50; continue; } // 5d658a: jle 0x5d6a50
        pc = 0x5d6590; continue;
      case 0x5d6590:
        R.m.w32(((R.esi + 0x7b) | 0) >>> 0, (R.eax >>> 0)); // 5d6590: mov dword ptr [esi + 0x7b], eax
        pc = 0x5d6a50; continue; // 5d6593: jmp 0x5d6a50
      case 0x5d6598:
        R.eax = (R.sub((R.eax >>> 0), 0x4, 32)) | 0; // 5d6598: sub eax, 4
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 5d659b: lea ecx, [eax + eax*2]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 5d659e: lea eax, [eax + ecx*8]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5d65a1: lea eax, [eax + eax*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 5d65a4: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 5d65a7: shl edx, 1
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 5d65a9: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 5d65ad: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 5d65b1: fmul qword ptr [esp + 0x28]
        R.fpush(R.st[0]); // 5d65b5: fld st(0)
        R.ftol(); // 5d65b7: call 0x945640
        R.ecx = (R.m.u32(((R.esi + 0x73) | 0) >>> 0)) | 0; // 5d65bc: mov ecx, dword ptr [esi + 0x73]
        R.eax = (R.add((R.eax >>> 0), 0x3e8, 32)) | 0; // 5d65bf: add eax, 0x3e8
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5d65c4: cmp ecx, eax
        if (!R.cL) { pc = 0x5d6a4e; continue; } // 5d65c6: jge 0x5d6a4e
        pc = 0x5d65cc; continue;
      case 0x5d65cc:
        R.st[0] = R.st[0] + 1000.0; // 5d65cc: fadd qword ptr [0x968908]
        R.ftol(); // 5d65d2: call 0x945640
        pc = 0x5d6582; continue; // 5d65d7: jmp 0x5d6582
      case 0x5d65d9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0xbf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d65d9: mov al, byte ptr [ebx + 0xbf]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d65df: test al, al
        if (R.zf) { pc = 0x5d676a; continue; } // 5d65e1: je 0x5d676a
        pc = 0x5d65e7; continue;
      case 0x5d65e7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x73) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d65e7: mov cl, byte ptr [edi + 0x73]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5d65ea: movsx eax, al
        R.edx = ((R.ecx >>> 0)) | 0; // 5d65ed: mov edx, ecx
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 5d65ef: and edx, 0xff
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5d65f5: cmp edx, eax
        if (!R.cLE) { pc = 0x5d676a; continue; } // 5d65f7: jg 0x5d676a
        pc = 0x5d65fd; continue;
      case 0x5d65fd:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u8(((R.edi + 0x72) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d65fd: movzx ax, byte ptr [edi + 0x72]
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.ecx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5d6602: movzx cx, cl
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5d6606: sub eax, ecx
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 5d6608: test ax, ax
        if (R.cLE) { pc = 0x5d66ec; continue; } // 5d660b: jle 0x5d66ec
        pc = 0x5d6611; continue;
      case 0x5d6611:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x6d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d6611: mov cl, byte ptr [esi + 0x6d]
        R.edx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 5d6614: mov edx, dword ptr [ebx + 4]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5d6617: test cl, cl
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d6619: movsx ecx, ax
        R.eax = (((R.m.u16(((R.edx + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d661c: movsx eax, word ptr [edx + 0x69]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 5d6620: mov dword ptr [esp + 0x14], ecx
        if (R.zf) { pc = 0x5d668e; continue; } // 5d6624: je 0x5d668e
        pc = 0x5d6626; continue;
      case 0x5d6626:
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 5d6626: imul eax, ecx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 5d6629: lea ecx, [eax + eax*2]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 5d662c: lea eax, [eax + ecx*8]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 5d662f: lea edx, [eax + eax*2]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 5d6632: mov dword ptr [esp + 0x24], edx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 5d6636: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 5d663a: fmul qword ptr [esp + 0x28]
        R.ftol(); // 5d663e: call 0x945640
        R.push((R.eax >>> 0)); // 5d6643: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d6644: call 0x90cfc0
        R.edx = ((R.eax >>> 0)) | 0; // 5d6649: mov edx, eax
        R.eax = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 5d664b: mov eax, dword ptr [ebx + 4]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d664e: add esp, 4
        R.eax = (((R.m.u16(((R.eax + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d6651: movsx eax, word ptr [eax + 0x69]
        { const p = BigInt(((R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 5d6655: imul eax, dword ptr [esp + 0x14]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 5d665a: lea ecx, [eax + eax*2]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 5d665d: lea eax, [eax + ecx*8]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5d6660: lea eax, [eax + eax*2]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 5d6663: mov dword ptr [esp + 0x24], eax
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 5d6667: fild dword ptr [esp + 0x24]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 5d666b: mov dword ptr [esp + 0x24], edx
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 5d666f: fmul qword ptr [esp + 0x28]
        R.ftol(); // 5d6673: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5d6678: mov ecx, dword ptr [esp + 0x24]
        R.ebx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 5d667c: mov ebx, dword ptr [ebp + 8]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d667f: add ecx, eax
        R.eax = (R.m.u32(((R.esi + 0x73) | 0) >>> 0)) | 0; // 5d6681: mov eax, dword ptr [esi + 0x73]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5d6684: add eax, ecx
        R.m.w32(((R.esi + 0x73) | 0) >>> 0, (R.eax >>> 0)); // 5d6686: mov dword ptr [esi + 0x73], eax
        pc = 0x5d672e; continue; // 5d6689: jmp 0x5d672e
      case 0x5d668e:
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 5d668e: imul eax, ecx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 5d6691: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 5d6694: lea edx, [eax + ecx*8]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 5d6697: mov dword ptr [esp + 0x24], edx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 5d669b: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 5d669f: fmul qword ptr [esp + 0x28]
        R.ftol(); // 5d66a3: call 0x945640
        R.push((R.eax >>> 0)); // 5d66a8: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d66a9: call 0x90cfc0
        R.edx = ((R.eax >>> 0)) | 0; // 5d66ae: mov edx, eax
        R.eax = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 5d66b0: mov eax, dword ptr [ebx + 4]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d66b3: add esp, 4
        R.eax = (((R.m.u16(((R.eax + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d66b6: movsx eax, word ptr [eax + 0x69]
        { const p = BigInt(((R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 5d66ba: imul eax, dword ptr [esp + 0x14]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 5d66bf: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 5d66c2: shl ecx, 1
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 5d66c4: mov dword ptr [esp + 0x24], ecx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 5d66c8: fild dword ptr [esp + 0x24]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 5d66cc: mov dword ptr [esp + 0x24], edx
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 5d66d0: fmul qword ptr [esp + 0x28]
        R.ftol(); // 5d66d4: call 0x945640
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5d66d9: mov edx, dword ptr [esp + 0x24]
        R.ebx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 5d66dd: mov ebx, dword ptr [ebp + 8]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d66e0: add edx, eax
        R.eax = (R.m.u32(((R.esi + 0x73) | 0) >>> 0)) | 0; // 5d66e2: mov eax, dword ptr [esi + 0x73]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5d66e5: add eax, edx
        R.m.w32(((R.esi + 0x73) | 0) >>> 0, (R.eax >>> 0)); // 5d66e7: mov dword ptr [esi + 0x73], eax
        pc = 0x5d672e; continue; // 5d66ea: jmp 0x5d672e
      case 0x5d66ec:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x6d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d66ec: mov al, byte ptr [esi + 0x6d]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d66ef: test al, al
        R.eax = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 5d66f1: mov eax, dword ptr [ebx + 4]
        R.eax = (((R.m.u16(((R.eax + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d66f4: movsx eax, word ptr [eax + 0x69]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 5d66f8: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 5d66fb: lea edx, [eax + ecx*8]
        if (R.zf) { pc = 0x5d670c; continue; } // 5d66fe: je 0x5d670c
        pc = 0x5d6700; continue;
      case 0x5d6700:
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 5d6700: shl edx, 1
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 5d6702: mov dword ptr [esp + 0x24], edx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 5d6706: fild dword ptr [esp + 0x24]
        pc = 0x5d6714; continue; // 5d670a: jmp 0x5d6714
      case 0x5d670c:
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 5d670c: mov dword ptr [esp + 0x24], edx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 5d6710: fild dword ptr [esp + 0x24]
        pc = 0x5d6714; continue;
      case 0x5d6714:
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 5d6714: fmul qword ptr [esp + 0x28]
        R.ftol(); // 5d6718: call 0x945640
        R.push((R.eax >>> 0)); // 5d671d: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d671e: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi + 0x73) | 0) >>> 0)) | 0; // 5d6723: mov ecx, dword ptr [esi + 0x73]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d6726: add esp, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d6729: add ecx, eax
        R.m.w32(((R.esi + 0x73) | 0) >>> 0, (R.ecx >>> 0)); // 5d672b: mov dword ptr [esi + 0x73], ecx
        pc = 0x5d672e; continue;
      case 0x5d672e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d672e: mov cl, byte ptr [edi + 5]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5d6731: test cl, cl
        if (R.zf) { pc = 0x5d6a50; continue; } // 5d6733: je 0x5d6a50
        pc = 0x5d6739; continue;
      case 0x5d6739:
        R.eax = (R.m.u32(((R.edi + 0x6) | 0) >>> 0)) | 0; // 5d6739: mov eax, dword ptr [edi + 6]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 5d673c: and ecx, 0xff
        R.edx = R.eax < 0 ? -1 : 0; // 5d6742: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5d6743: idiv ecx
        R.ecx = (R.m.u32(((R.esi + 0x73) | 0) >>> 0)) | 0; // 5d6745: mov ecx, dword ptr [esi + 0x73]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 5d6748: lea edx, [eax + ecx*4]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 5d674b: mov dword ptr [esp + 0x24], edx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 5d674f: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 5d6753: fmul qword ptr [esp + 0x28]
        R.st[0] = R.st[0] * 0.2; // 5d6757: fmul qword ptr [0x968918]
        R.ftol(); // 5d675d: call 0x945640
        R.m.w32(((R.esi + 0x73) | 0) >>> 0, (R.eax >>> 0)); // 5d6762: mov dword ptr [esi + 0x73], eax
        pc = 0x5d6a50; continue; // 5d6765: jmp 0x5d6a50
      case 0x5d676a:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5d676a: mov eax, dword ptr [ebx]
        R.ecx = ((R.ebx >>> 0)) | 0; // 5d676c: mov ecx, ebx
        R.callInd(R.m.u32(((R.eax + 0x9c) | 0) >>> 0)); // 5d676e: call dword ptr [eax + 0x9c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d6774: test eax, eax
        if (R.zf) { pc = 0x5d68b6; continue; } // 5d6776: je 0x5d68b6
        pc = 0x5d677c; continue;
      case 0x5d677c:
        R.ecx = (((R.m.u8(((R.ebx + 0xc1) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d677c: movsx ecx, byte ptr [ebx + 0xc1]
        R.edx = (((R.m.u16(((R.ebx + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d6783: movsx edx, word ptr [ebx + 0x3e]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5d6787: xor eax, eax
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5d6789: sub edx, ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x73) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d678b: mov al, byte ptr [edi + 0x73]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5d678e: cmp eax, edx
        if (R.cLE) { pc = 0x5d68b6; continue; } // 5d6790: jle 0x5d68b6
        pc = 0x5d6796; continue;
      case 0x5d6796:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 5d6796: mov eax, dword ptr [esp + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d679a: test eax, eax
        if (R.zf) { pc = 0x5d6a50; continue; } // 5d679c: je 0x5d6a50
        pc = 0x5d67a2; continue;
      case 0x5d67a2:
        R.ecx = ((R.eax >>> 0)) | 0; // 5d67a2: mov ecx, eax
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 5d67a4: mov edx, dword ptr [ecx + 4]
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 5d67a7: mov ecx, dword ptr [ebx + 4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d67aa: mov ax, word ptr [edx + 0x69]
        R.eax = ((R.eax & 0xffff0000) | (((R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.ecx + 0x69) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 5d67ae: sub ax, word ptr [ecx + 0x69]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 5d67b2: cmp ax, 0xffff
        if (R.cLE) { pc = 0x5d67bb; continue; } // 5d67b6: jle 0x5d67bb
        pc = 0x5d67b8; continue;
      case 0x5d67b8:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 5d67b8: or eax, 0xffffffff
        pc = 0x5d67bb; continue;
      case 0x5d67bb:
        R.edx = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d67bb: movsx edx, word ptr [esi + 0x80]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d67c2: movsx eax, ax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 5d67c5: mov dword ptr [esp + 0x24], edx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 5d67c9: fild dword ptr [esp + 0x24]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 5d67cd: mov dword ptr [esp + 0x24], eax
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 5d67d1: fild dword ptr [esp + 0x24]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 5d67d5: fmulp st(1)
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 5d67d7: fmul qword ptr [esp + 0x28]
        R.st[0] = R.st[0] * 0.2; // 5d67db: fmul qword ptr [0x968918]
        R.ftol(); // 5d67e1: call 0x945640
        R.edi = ((R.eax >>> 0)) | 0; // 5d67e6: mov edi, eax
        R.sub((R.edi >>> 0), 0xffffff9c, 32); // 5d67e8: cmp edi, -0x64
        if (R.cLE) { pc = 0x5d67f2; continue; } // 5d67eb: jle 0x5d67f2
        pc = 0x5d67ed; continue;
      case 0x5d67ed:
        R.edi = (0xffffff9c) | 0; // 5d67ed: mov edi, 0xffffff9c
        pc = 0x5d67f2; continue;
      case 0x5d67f2:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 5d67f2: mov ecx, dword ptr [esp + 0xc]
        R.sub(R.m.u32(((R.ecx + 0x20) | 0) >>> 0), 0xffffffff, 32); // 5d67f6: cmp dword ptr [ecx + 0x20], -1
        if (!R.zf) { pc = 0x5d6814; continue; } // 5d67fa: jne 0x5d6814
        pc = 0x5d67fc; continue;
      case 0x5d67fc:
        R.push(0x2ee); // 5d67fc: push 0x2ee
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d6801: call 0x90cfc0
        R.edx = (((R.edi + R.edi + -0xfa) | 0)) | 0; // 5d6806: lea edx, [edi + edi - 0xfa]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d680d: add esp, 4
        R.edi = ((R.edx >>> 0)) | 0; // 5d6810: mov edi, edx
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 5d6812: sub edi, eax
        pc = 0x5d6814; continue;
      case 0x5d6814:
        R.push((R.edi >>> 0)); // 5d6814: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d6815: call 0x90cfc0
        R.edx = (R.m.u32(((R.esi + 0x73) | 0) >>> 0)) | 0; // 5d681a: mov edx, dword ptr [esi + 0x73]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 5d681d: add eax, edi
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d681f: add edx, eax
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5d6821: mov eax, dword ptr [esp + 0x10]
        R.m.w32(((R.esi + 0x73) | 0) >>> 0, (R.edx >>> 0)); // 5d6825: mov dword ptr [esi + 0x73], edx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d6828: add esp, 4
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5d682b: mov ecx, dword ptr [eax + 4]
        R.edi = ((R.edx >>> 0)) | 0; // 5d682e: mov edi, edx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d6830: mov ax, word ptr [ecx + 0x69]
        R.sub(((R.eax >>> 0) & 0xffff), 0x7, 16); // 5d6834: cmp ax, 7
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d6838: movsx eax, ax
        if (R.cLE) { pc = 0x5d687b; continue; } // 5d683b: jle 0x5d687b
        pc = 0x5d683d; continue;
      case 0x5d683d:
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 5d683d: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 5d6840: lea eax, [eax + edx*8]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5d6843: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 5d6846: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 5d6849: shl eax, 3
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 5d684c: mov dword ptr [esp + 0x24], eax
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 5d6850: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 5d6854: fmul qword ptr [esp + 0x28]
        R.ftol(); // 5d6858: call 0x945640
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 5d685d: cmp edi, eax
        if (R.cLE) { pc = 0x5d6a50; continue; } // 5d685f: jle 0x5d6a50
        pc = 0x5d6865; continue;
      case 0x5d6865:
        R.ecx = (R.m.u32(((R.esi + 0x77) | 0) >>> 0)) | 0; // 5d6865: mov ecx, dword ptr [esi + 0x77]
        R.m.w32(((R.esi + 0x73) | 0) >>> 0, (R.eax >>> 0)); // 5d6868: mov dword ptr [esi + 0x73], eax
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5d686b: cmp eax, ecx
        if (!R.cL) { pc = 0x5d6a50; continue; } // 5d686d: jge 0x5d6a50
        pc = 0x5d6873; continue;
      case 0x5d6873:
        R.m.w32(((R.esi + 0x77) | 0) >>> 0, (R.eax >>> 0)); // 5d6873: mov dword ptr [esi + 0x77], eax
        pc = 0x5d6a50; continue; // 5d6876: jmp 0x5d6a50
      case 0x5d687b:
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 5d687b: lea ecx, [eax + eax*2]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 5d687e: lea eax, [eax + ecx*8]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 5d6881: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 5d6884: shl edx, 4
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 5d6887: mov dword ptr [esp + 0x24], edx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 5d688b: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 5d688f: fmul qword ptr [esp + 0x28]
        R.ftol(); // 5d6893: call 0x945640
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 5d6898: cmp edi, eax
        if (R.cLE) { pc = 0x5d6a50; continue; } // 5d689a: jle 0x5d6a50
        pc = 0x5d68a0; continue;
      case 0x5d68a0:
        R.ecx = (R.m.u32(((R.esi + 0x77) | 0) >>> 0)) | 0; // 5d68a0: mov ecx, dword ptr [esi + 0x77]
        R.m.w32(((R.esi + 0x73) | 0) >>> 0, (R.eax >>> 0)); // 5d68a3: mov dword ptr [esi + 0x73], eax
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5d68a6: cmp eax, ecx
        if (!R.cL) { pc = 0x5d6a50; continue; } // 5d68a8: jge 0x5d6a50
        pc = 0x5d68ae; continue;
      case 0x5d68ae:
        R.m.w32(((R.esi + 0x77) | 0) >>> 0, (R.eax >>> 0)); // 5d68ae: mov dword ptr [esi + 0x77], eax
        pc = 0x5d6a50; continue; // 5d68b1: jmp 0x5d6a50
      case 0x5d68b6:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u8(((R.edi + 0x72) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d68b6: movzx ax, byte ptr [edi + 0x72]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u8(((R.edi + 0x73) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d68bb: movzx cx, byte ptr [edi + 0x73]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5d68c0: sub eax, ecx
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5d68c2: inc eax
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 5d68c3: test ax, ax
        if (!R.cLE) { pc = 0x5d68fa; continue; } // 5d68c6: jg 0x5d68fa
        pc = 0x5d68c8; continue;
      case 0x5d68c8:
        R.edx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 5d68c8: mov edx, dword ptr [ebx + 4]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edx + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d68cb: mov cx, word ptr [edx + 0x69]
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 5d68cf: lea edx, [ecx + ecx*2]
        R.edx = (((R.ecx + R.edx * 8) | 0)) | 0; // 5d68d2: lea edx, [ecx + edx*8]
        R.edx = (((R.edx + R.edx * 4) | 0)) | 0; // 5d68d5: lea edx, [edx + edx*4]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 5d68d8: shl edx, 2
        R.sub(R.m.u16(((R.esi + 0x80) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16); // 5d68db: cmp word ptr [esi + 0x80], dx
        if (!R.cLE) { pc = 0x5d68fa; continue; } // 5d68e2: jg 0x5d68fa
        pc = 0x5d68e4; continue;
      case 0x5d68e4:
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d68e4: movsx ecx, cx
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d68e7: movsx eax, ax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 5d68ea: imul ecx, eax
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 5d68ed: lea ecx, [ecx + ecx*4]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 5d68f0: mov dword ptr [esp + 0x24], ecx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 5d68f4: fild dword ptr [esp + 0x24]
        pc = 0x5d692b; continue; // 5d68f8: jmp 0x5d692b
      case 0x5d68fa:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x6d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d68fa: mov cl, byte ptr [esi + 0x6d]
        R.edx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 5d68fd: mov edx, dword ptr [ebx + 4]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5d6900: test cl, cl
        R.ecx = (((R.m.u16(((R.edx + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d6902: movsx ecx, word ptr [edx + 0x69]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d6906: movsx eax, ax
        if (R.zf) { pc = 0x5d691d; continue; } // 5d6909: je 0x5d691d
        pc = 0x5d690b; continue;
      case 0x5d690b:
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 5d690b: imul ecx, eax
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 5d690e: lea ecx, [ecx + ecx*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 5d6911: shl ecx, 1
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 5d6913: mov dword ptr [esp + 0x24], ecx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 5d6917: fild dword ptr [esp + 0x24]
        pc = 0x5d692b; continue; // 5d691b: jmp 0x5d692b
      case 0x5d691d:
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 5d691d: imul ecx, eax
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 5d6920: lea ecx, [ecx + ecx*4]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 5d6923: mov dword ptr [esp + 0x24], ecx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 5d6927: fild dword ptr [esp + 0x24]
        pc = 0x5d692b; continue;
      case 0x5d692b:
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 5d692b: fmul qword ptr [esp + 0x28]
        R.ftol(); // 5d692f: call 0x945640
        R.push((R.eax >>> 0)); // 5d6934: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d6935: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi + 0x73) | 0) >>> 0)) | 0; // 5d693a: mov ecx, dword ptr [esi + 0x73]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d693d: add esp, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d6940: add ecx, eax
        R.m.w32(((R.esi + 0x73) | 0) >>> 0, (R.ecx >>> 0)); // 5d6942: mov dword ptr [esi + 0x73], ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d6945: mov cl, byte ptr [edi + 5]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5d6948: test cl, cl
        if (R.zf) { pc = 0x5d6974; continue; } // 5d694a: je 0x5d6974
        pc = 0x5d694c; continue;
      case 0x5d694c:
        R.eax = (R.m.u32(((R.edi + 0x6) | 0) >>> 0)) | 0; // 5d694c: mov eax, dword ptr [edi + 6]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 5d694f: and ecx, 0xff
        R.edx = R.eax < 0 ? -1 : 0; // 5d6955: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5d6956: idiv ecx
        R.edx = (R.m.u32(((R.esi + 0x73) | 0) >>> 0)) | 0; // 5d6958: mov edx, dword ptr [esi + 0x73]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 5d695b: lea eax, [eax + edx*4]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 5d695e: mov dword ptr [esp + 0x24], eax
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 5d6962: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.2; // 5d6966: fmul qword ptr [0x968918]
        R.ftol(); // 5d696c: call 0x945640
        R.m.w32(((R.esi + 0x73) | 0) >>> 0, (R.eax >>> 0)); // 5d6971: mov dword ptr [esi + 0x73], eax
        pc = 0x5d6974; continue;
      case 0x5d6974:
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 5d6974: mov ecx, dword ptr [ebx + 4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d6977: mov ax, word ptr [ecx + 0x69]
        R.sub(((R.eax >>> 0) & 0xffff), 0x5, 16); // 5d697b: cmp ax, 5
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d697f: movsx eax, ax
        if (!R.cL) { pc = 0x5d69a7; continue; } // 5d6982: jge 0x5d69a7
        pc = 0x5d6984; continue;
      case 0x5d6984:
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 5d6984: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 5d6987: lea eax, [eax + edx*8]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 5d698a: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 5d698d: shl eax, 1
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 5d698f: mov dword ptr [esp + 0x24], eax
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 5d6993: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 5d6997: fmul qword ptr [esp + 0x28]
        R.ftol(); // 5d699b: call 0x945640
        R.sub(R.m.u32(((R.esi + 0x73) | 0) >>> 0), (R.eax >>> 0), 32); // 5d69a0: cmp dword ptr [esi + 0x73], eax
        if (!R.cL) { pc = 0x5d69f3; continue; } // 5d69a3: jge 0x5d69f3
        pc = 0x5d69a5; continue;
      case 0x5d69a5:
        pc = 0x5d69e2; continue; // 5d69a5: jmp 0x5d69e2
      case 0x5d69a7:
        R.eax = (R.sub((R.eax >>> 0), 0x4, 32)) | 0; // 5d69a7: sub eax, 4
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 5d69aa: lea ecx, [eax + eax*2]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 5d69ad: lea eax, [eax + ecx*8]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5d69b0: lea eax, [eax + eax*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 5d69b3: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 5d69b6: shl edx, 1
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 5d69b8: mov dword ptr [esp + 0x24], edx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 5d69bc: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 5d69c0: fmul qword ptr [esp + 0x28]
        R.fpush(R.st[0]); // 5d69c4: fld st(0)
        R.ftol(); // 5d69c6: call 0x945640
        R.ecx = (R.m.u32(((R.esi + 0x73) | 0) >>> 0)) | 0; // 5d69cb: mov ecx, dword ptr [esi + 0x73]
        R.eax = (R.add((R.eax >>> 0), 0x3e8, 32)) | 0; // 5d69ce: add eax, 0x3e8
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5d69d3: cmp ecx, eax
        if (!R.cL) { pc = 0x5d69f1; continue; } // 5d69d5: jge 0x5d69f1
        pc = 0x5d69d7; continue;
      case 0x5d69d7:
        R.st[0] = R.st[0] + 1000.0; // 5d69d7: fadd qword ptr [0x968908]
        R.ftol(); // 5d69dd: call 0x945640
        pc = 0x5d69e2; continue;
      case 0x5d69e2:
        R.ecx = (R.m.u32(((R.esi + 0x7b) | 0) >>> 0)) | 0; // 5d69e2: mov ecx, dword ptr [esi + 0x7b]
        R.m.w32(((R.esi + 0x73) | 0) >>> 0, (R.eax >>> 0)); // 5d69e5: mov dword ptr [esi + 0x73], eax
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5d69e8: cmp eax, ecx
        if (R.cLE) { pc = 0x5d69f3; continue; } // 5d69ea: jle 0x5d69f3
        pc = 0x5d69ec; continue;
      case 0x5d69ec:
        R.m.w32(((R.esi + 0x7b) | 0) >>> 0, (R.eax >>> 0)); // 5d69ec: mov dword ptr [esi + 0x7b], eax
        pc = 0x5d69f3; continue; // 5d69ef: jmp 0x5d69f3
      case 0x5d69f1:
        R.fpop(); // 5d69f1: fstp st(0)
        pc = 0x5d69f3; continue;
      case 0x5d69f3:
        R.eax = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 5d69f3: mov eax, dword ptr [ebx + 4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d69f6: mov ax, word ptr [eax + 0x69]
        R.sub(((R.eax >>> 0) & 0xffff), 0xc, 16); // 5d69fa: cmp ax, 0xc
        if (R.cLE) { pc = 0x5d6a14; continue; } // 5d69fe: jle 0x5d6a14
        pc = 0x5d6a00; continue;
      case 0x5d6a00:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d6a00: movsx eax, ax
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 5d6a03: lea ecx, [eax + eax*2]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 5d6a06: lea eax, [eax + ecx*8]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 5d6a09: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 5d6a0c: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 5d6a0f: shl eax, 3
        pc = 0x5d6a3a; continue; // 5d6a12: jmp 0x5d6a3a
      case 0x5d6a14:
        R.sub(((R.eax >>> 0) & 0xffff), 0x7, 16); // 5d6a14: cmp ax, 7
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d6a18: movsx eax, ax
        if (R.cLE) { pc = 0x5d6a2e; continue; } // 5d6a1b: jle 0x5d6a2e
        pc = 0x5d6a1d; continue;
      case 0x5d6a1d:
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 5d6a1d: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 5d6a20: lea eax, [eax + edx*8]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5d6a23: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 5d6a26: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 5d6a29: shl eax, 3
        pc = 0x5d6a3a; continue; // 5d6a2c: jmp 0x5d6a3a
      case 0x5d6a2e:
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 5d6a2e: lea ecx, [eax + eax*2]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 5d6a31: lea eax, [eax + ecx*8]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 5d6a34: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 5d6a37: shl eax, 4
        pc = 0x5d6a3a; continue;
      case 0x5d6a3a:
        R.sub(R.m.u32(((R.esi + 0x73) | 0) >>> 0), (R.eax >>> 0), 32); // 5d6a3a: cmp dword ptr [esi + 0x73], eax
        if (R.cLE) { pc = 0x5d6a50; continue; } // 5d6a3d: jle 0x5d6a50
        pc = 0x5d6a3f; continue;
      case 0x5d6a3f:
        R.ecx = (R.m.u32(((R.esi + 0x77) | 0) >>> 0)) | 0; // 5d6a3f: mov ecx, dword ptr [esi + 0x77]
        R.m.w32(((R.esi + 0x73) | 0) >>> 0, (R.eax >>> 0)); // 5d6a42: mov dword ptr [esi + 0x73], eax
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5d6a45: cmp eax, ecx
        if (!R.cL) { pc = 0x5d6a50; continue; } // 5d6a47: jge 0x5d6a50
        pc = 0x5d6a49; continue;
      case 0x5d6a49:
        R.m.w32(((R.esi + 0x77) | 0) >>> 0, (R.eax >>> 0)); // 5d6a49: mov dword ptr [esi + 0x77], eax
        pc = 0x5d6a50; continue; // 5d6a4c: jmp 0x5d6a50
      case 0x5d6a4e:
        R.fpop(); // 5d6a4e: fstp st(0)
        pc = 0x5d6a50; continue;
      case 0x5d6a50:
        R.ecx = (R.m.u32(((R.esi + 0x73) | 0) >>> 0)) | 0; // 5d6a50: mov ecx, dword ptr [esi + 0x73]
        R.eax = (0x1f4) | 0; // 5d6a53: mov eax, 0x1f4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5d6a58: cmp ecx, eax
        if (!R.cL) { pc = 0x5d6a5f; continue; } // 5d6a5a: jge 0x5d6a5f
        pc = 0x5d6a5c; continue;
      case 0x5d6a5c:
        R.m.w32(((R.esi + 0x73) | 0) >>> 0, (R.eax >>> 0)); // 5d6a5c: mov dword ptr [esi + 0x73], eax
        pc = 0x5d6a5f; continue;
      case 0x5d6a5f:
        R.eax = (R.m.u32(((R.esi + 0x73) | 0) >>> 0)) | 0; // 5d6a5f: mov eax, dword ptr [esi + 0x73]
        R.ecx = (R.m.u32(((R.esi + 0x77) | 0) >>> 0)) | 0; // 5d6a62: mov ecx, dword ptr [esi + 0x77]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5d6a65: cmp eax, ecx
        if (R.cL) { pc = 0x5d6a70; continue; } // 5d6a67: jl 0x5d6a70
        pc = 0x5d6a69; continue;
      case 0x5d6a69:
        R.ecx = (R.m.u32(((R.esi + 0x7b) | 0) >>> 0)) | 0; // 5d6a69: mov ecx, dword ptr [esi + 0x7b]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5d6a6c: cmp eax, ecx
        if (R.cLE) { pc = 0x5d6a73; continue; } // 5d6a6e: jle 0x5d6a73
        pc = 0x5d6a70; continue;
      case 0x5d6a70:
        R.m.w32(((R.esi + 0x73) | 0) >>> 0, (R.ecx >>> 0)); // 5d6a70: mov dword ptr [esi + 0x73], ecx
        pc = 0x5d6a73; continue;
      case 0x5d6a73:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5d6a73: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5d6a77: mov ecx, dword ptr [esp + 0x1c]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5d6a7b: inc eax
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5d6a7c: cmp eax, ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 5d6a7e: mov dword ptr [esp + 0x18], eax
        if (R.cL) { pc = 0x5d63a3; continue; } // 5d6a82: jl 0x5d63a3
        pc = 0x5d6a88; continue;
      case 0x5d6a88:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5d6a88: mov eax, dword ptr [esp + 0x20]
        pc = 0x5d6a8c; continue;
      case 0x5d6a8c:
        R.push((R.eax >>> 0)); // 5d6a8c: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5d6a8d: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d6a92: add esp, 4
        pc = 0x5d6a95; continue;
      case 0x5d6a95:
        R.edi = (R.pop()) | 0; // 5d6a95: pop edi
        R.esi = (R.pop()) | 0; // 5d6a96: pop esi
        R.ebx = (R.pop()) | 0; // 5d6a97: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 5d6a98: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 5d6a9a: pop ebp
        return R.ret(0); // 5d6a9b: ret 
      default: throw new Error(`f_5d6280: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
