// 0x8de790 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 8d1130=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8de790(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8de790;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8de790:
        R.eax = (0) | 0; // 8de790: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 8de796: push -1
        R.push(0x96461b); // 8de798: push 0x96461b
        R.push((R.eax >>> 0)); // 8de79d: push eax
        /* fs */ // 8de79e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x160, 32)) | 0; // 8de7a5: sub esp, 0x160
        R.push((R.ebx >>> 0)); // 8de7ab: push ebx
        R.push((R.ebp >>> 0)); // 8de7ac: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x178) | 0) >>> 0)) | 0; // 8de7ad: mov ebp, dword ptr [esp + 0x178]
        R.push((R.esi >>> 0)); // 8de7b4: push esi
        R.push((R.edi >>> 0)); // 8de7b5: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 8de7b6: mov edi, ecx
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 8de7b8: mov eax, dword ptr [ebp + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8de7bb: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8de7be: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8de7c1: mov ecx, dword ptr [0xae1050]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8de7c7: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8de7ca: mov eax, dword ptr [0xae23bc]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 8de7cf: lea esi, [eax + edx*2]
        R.push((R.esi >>> 0)); // 8de7d2: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8de7d3: call 0x4cf5a0
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8de7d8: mov ecx, dword ptr [0xae23b4]
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8de7de: mov dword ptr [0xae1080], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8de7e3: test eax, eax
        if (R.zf) { pc = 0x8de804; continue; } // 8de7e5: je 0x8de804
        pc = 0x8de7e7; continue;
      case 0x8de7e7:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8de7e7: mov dl, byte ptr [eax + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8de7ea: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 8de7ed: cmp dl, 5
        if (R.zf) { pc = 0x8de804; continue; } // 8de7f0: je 0x8de804
        pc = 0x8de7f2; continue;
      case 0x8de7f2:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8de7f2: mov eax, dword ptr [eax + 4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8de7f5: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8de7f8: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8de7fb: add edx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8de7fd: add eax, ecx
        R.ebx = (((R.eax + R.edx * 4) | 0)) | 0; // 8de7ff: lea ebx, [eax + edx*4]
        pc = 0x8de806; continue; // 8de802: jmp 0x8de806
      case 0x8de804:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 8de804: xor ebx, ebx
        pc = 0x8de806; continue;
      case 0x8de806:
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 8de806: mov eax, dword ptr [ebp + 8]
        R.push(0x1e); // 8de809: push 0x1e
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8de80b: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8de80d: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8de810: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8de813: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8de815: lea eax, [ecx + edx*4]
        R.ecx = (((R.esp + 0xfc) | 0)) | 0; // 8de818: lea ecx, [esp + 0xfc]
        R.push((R.ecx >>> 0)); // 8de81f: push ecx
        R.push(0x2f); // 8de820: push 0x2f
        R.push((R.ebp >>> 0)); // 8de822: push ebp
        R.ecx = ((R.edi >>> 0)) | 0; // 8de823: mov ecx, edi
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 8de825: mov dword ptr [esp + 0x24], eax
        R.call(0x8d1130, { n: 4, thisEcx: true, calleeClean: true }); // 8de829: call 0x8d1130
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8de82e: test al, al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8de830: mov byte ptr [esp + 0x13], al
        if (R.zf) { pc = 0x8de959; continue; } // 8de834: je 0x8de959
        pc = 0x8de83a; continue;
      case 0x8de83a:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 8de83a: test ebx, ebx
        if (R.zf) { pc = 0x8de857; continue; } // 8de83c: je 0x8de857
        pc = 0x8de83e; continue;
      case 0x8de83e:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8de83e: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8de844: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8de845: call 0x4cf5a0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8de84a: mov dl, byte ptr [eax + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8de84d: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 8de850: cmp dl, 5
        if (!R.zf) { pc = 0x8de857; continue; } // 8de853: jne 0x8de857
        pc = 0x8de855; continue;
      case 0x8de855:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 8de855: xor ebx, ebx
        pc = 0x8de857; continue;
      case 0x8de857:
        R.push(0x0); // 8de857: push 0
        R.push(0xfb0); // 8de859: push 0xfb0
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 8de85e: lea ecx, [esp + 0x20]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 8de862: call 0x77bbe0
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 8de867: test ebx, ebx
        R.m.w32(((R.esp + 0x178) | 0) >>> 0, 0x0); // 8de869: mov dword ptr [esp + 0x178], 0
        if (R.zf) { pc = 0x8de87a; continue; } // 8de874: je 0x8de87a
        pc = 0x8de876; continue;
      case 0x8de876:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8de876: mov eax, dword ptr [ebx]
        pc = 0x8de87d; continue; // 8de878: jmp 0x8de87d
      case 0x8de87a:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 8de87a: or eax, 0xffffffff
        pc = 0x8de87d; continue;
      case 0x8de87d:
        R.push((R.eax >>> 0)); // 8de87d: push eax
        R.push(0x0); // 8de87e: push 0
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 8de880: lea ecx, [esp + 0x20]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8de884: call 0x785790
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8de889: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8de88d: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 8de88f: push ecx
        R.push(0x1); // 8de890: push 1
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 8de892: lea ecx, [esp + 0x20]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8de896: call 0x785790
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8de89b: mov edx, dword ptr [esi]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8de89d: lea ecx, [esp + 0x18]
        R.push((R.edx >>> 0)); // 8de8a1: push edx
        R.push(0x2); // 8de8a2: push 2
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8de8a4: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8de8a9: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 8de8ac: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 8de8af: push ecx
        R.push(0x3); // 8de8b0: push 3
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 8de8b2: lea ecx, [esp + 0x20]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8de8b6: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8de8bb: mov edx, dword ptr [esi + 8]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8de8be: lea ecx, [esp + 0x18]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 8de8c2: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 8de8c5: push eax
        R.push(0x4); // 8de8c6: push 4
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8de8c8: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8de8cd: mov ecx, dword ptr [esi + 0xc]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8de8d0: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8de8d3: lea ecx, [esp + 0x18]
        R.push((R.edx >>> 0)); // 8de8d7: push edx
        R.push(0x5); // 8de8d8: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8de8da: call 0x785790
        R.edi = (R.m.u32(((R.esp + 0x184) | 0) >>> 0)) | 0; // 8de8df: mov edi, dword ptr [esp + 0x184]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8de8e6: test edi, edi
        if (R.zf) { pc = 0x8de8ee; continue; } // 8de8e8: je 0x8de8ee
        pc = 0x8de8ea; continue;
      case 0x8de8ea:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8de8ea: mov eax, dword ptr [edi]
        pc = 0x8de8f1; continue; // 8de8ec: jmp 0x8de8f1
      case 0x8de8ee:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 8de8ee: or eax, 0xffffffff
        pc = 0x8de8f1; continue;
      case 0x8de8f1:
        R.push((R.eax >>> 0)); // 8de8f1: push eax
        R.push(0x6); // 8de8f2: push 6
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 8de8f4: lea ecx, [esp + 0x20]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8de8f8: call 0x785790
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.esp + 0x188) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8de8fd: mov bx, word ptr [esp + 0x188]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8de905: lea ecx, [esp + 0x18]
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 8de909: movsx eax, bx
        R.push((R.eax >>> 0)); // 8de90c: push eax
        R.push(0x7); // 8de90d: push 7
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8de90f: call 0x785790
        R.ecx = (((R.m.u8(((R.ebp + 0x1f) | 0) >>> 0)) << 24 >> 24)) | 0; // 8de914: movsx ecx, byte ptr [ebp + 0x1f]
        R.push((R.ecx >>> 0)); // 8de918: push ecx
        R.push(0x8); // 8de919: push 8
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 8de91b: lea ecx, [esp + 0x20]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8de91f: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8de924: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8de928: test al, al
        if (R.cLE) { pc = 0x8de959; continue; } // 8de92a: jle 0x8de959
        pc = 0x8de92c; continue;
      case 0x8de92c:
        R.esi = (((R.esp + 0xf8) | 0)) | 0; // 8de92c: lea esi, [esp + 0xf8]
        R.ebp = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8de933: movsx ebp, al
        pc = 0x8de936; continue;
      case 0x8de936:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8de936: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 8de938: cmp eax, edi
        if (!R.zf) { pc = 0x8de942; continue; } // 8de93a: jne 0x8de942
        pc = 0x8de93c; continue;
      case 0x8de93c:
        R.sub(((R.ebx >>> 0) & 0xffff), 0xb, 16); // 8de93c: cmp bx, 0xb
        if (R.zf) { pc = 0x8de953; continue; } // 8de940: je 0x8de953
        pc = 0x8de942; continue;
      case 0x8de942:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8de942: mov ecx, dword ptr [0xb7431c]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 8de948: lea edx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 8de94c: push eax
        R.push((R.edx >>> 0)); // 8de94d: push edx
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 8de94e: call 0x7861e0
        pc = 0x8de953; continue;
      case 0x8de953:
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 8de953: add esi, 4
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 8de956: dec ebp
        if (!R.zf) { pc = 0x8de936; continue; } // 8de957: jne 0x8de936
        pc = 0x8de959; continue;
      case 0x8de959:
        R.ecx = (R.m.u32(((R.esp + 0x170) | 0) >>> 0)) | 0; // 8de959: mov ecx, dword ptr [esp + 0x170]
        R.edi = (R.pop()) | 0; // 8de960: pop edi
        R.esi = (R.pop()) | 0; // 8de961: pop esi
        R.ebp = (R.pop()) | 0; // 8de962: pop ebp
        R.ebx = (R.pop()) | 0; // 8de963: pop ebx
        /* fs */ // 8de964: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x16c, 32)) | 0; // 8de96b: add esp, 0x16c
        return R.ret(3); // 8de971: ret 0xc
      default: throw new Error(`f_8de790: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
