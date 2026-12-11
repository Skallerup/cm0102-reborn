// 0x7a05d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 684230=262t, 68b100=22tc, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1, 9452ca=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7a05d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7a05d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7a05d0:
        R.eax = (0) | 0; // 7a05d0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 7a05d6: push -1
        R.push(0x95f01e); // 7a05d8: push 0x95f01e
        R.push((R.eax >>> 0)); // 7a05dd: push eax
        /* fs */ // 7a05de: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x40c, 32)) | 0; // 7a05e5: sub esp, 0x40c
        R.push((R.ebp >>> 0)); // 7a05eb: push ebp
        R.push((R.esi >>> 0)); // 7a05ec: push esi
        R.push((R.edi >>> 0)); // 7a05ed: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 7a05ee: mov esi, ecx
        R.push(0x10); // 7a05f0: push 0x10
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 7a05f2: call 0x944e46
        R.ebp = ((R.eax >>> 0)) | 0; // 7a05f7: mov ebp, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a05f9: add esp, 4
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7a05fc: test ebp, ebp
        if (!R.zf) { pc = 0x7a0632; continue; } // 7a05fe: jne 0x7a0632
        pc = 0x7a0600; continue;
      case 0x7a0600:
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 7a0600: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x218) | 0)) | 0; // 7a0604: lea ecx, [esp + 0x218]
        R.push((R.eax >>> 0)); // 7a060b: push eax
        R.push((R.ecx >>> 0)); // 7a060c: push ecx
        R.push((R.ebp >>> 0)); // 7a060d: push ebp
        R.push((R.ebp >>> 0)); // 7a060e: push ebp
        R.push(0xa6a360); // 7a060f: push 0xa6a360
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7a0614: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a0619: add esp, 0x14
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 7a061c: lea edx, [esp + 0x18]
        R.eax = (((R.esp + 0x218) | 0)) | 0; // 7a0620: lea eax, [esp + 0x218]
        R.push(0x2c5); // 7a0627: push 0x2c5
        R.push((R.edx >>> 0)); // 7a062c: push edx
        pc = 0x7a0755; continue; // 7a062d: jmp 0x7a0755
      case 0x7a0632:
        R.edi = (R.m.u32(((R.esp + 0x428) | 0) >>> 0)) | 0; // 7a0632: mov edi, dword ptr [esp + 0x428]
        R.push((R.ebx >>> 0)); // 7a0639: push ebx
        R.ecx = ((R.ebp >>> 0)) | 0; // 7a063a: mov ecx, ebp
        R.edx = (0x4) | 0; // 7a063c: mov edx, 4
        R.eax = (((R.edi + 0x1) | 0)) | 0; // 7a0641: lea eax, [edi + 1]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 7a0644: shl eax, 4
        pc = 0x7a0647; continue;
      case 0x7a0647:
        R.ebx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 7a0647: mov ebx, dword ptr [esi + 0xee]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 7a064d: add eax, 4
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 7a0650: add ecx, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 7a0653: dec edx
        R.ebx = (R.m.u32(((R.eax + R.ebx + -0x4) | 0) >>> 0)) | 0; // 7a0654: mov ebx, dword ptr [eax + ebx - 4]
        R.m.w32(((R.ecx + -0x4) | 0) >>> 0, (R.ebx >>> 0)); // 7a0658: mov dword ptr [ecx - 4], ebx
        if (!R.zf) { pc = 0x7a0647; continue; } // 7a065b: jne 0x7a0647
        pc = 0x7a065d; continue;
      case 0x7a065d:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7a065d: mov edx, dword ptr [esi]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 7a065f: lea eax, [esp + 0x14]
        R.push(0x0); // 7a0663: push 0
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 7a0665: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 7a0669: push eax
        R.push((R.ecx >>> 0)); // 7a066a: push ecx
        R.push((R.edi >>> 0)); // 7a066b: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 7a066c: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x3c) | 0) >>> 0)); // 7a066e: call dword ptr [edx + 0x3c]
        R.push(0xee); // 7a0671: push 0xee
        R.ebx = ((R.eax >>> 0)) | 0; // 7a0676: mov ebx, eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 7a0678: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a067d: add esp, 4
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 7a0680: mov dword ptr [esp + 0x18], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a0684: test eax, eax
        R.m.w32(((R.esp + 0x424) | 0) >>> 0, 0x0); // 7a0686: mov dword ptr [esp + 0x424], 0
        if (R.zf) { pc = 0x7a06f0; continue; } // 7a0691: je 0x7a06f0
        pc = 0x7a0693; continue;
      case 0x7a0693:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0xd9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7a0693: mov dx, word ptr [esi + 0xd9]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x51) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a069a: mov cl, byte ptr [esi + 0x51]
        R.push(0x2); // 7a069d: push 2
        R.push(0x0); // 7a069f: push 0
        R.push(0xffffffff); // 7a06a1: push -1
        R.push((R.edx >>> 0)); // 7a06a3: push edx
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7a06a4: mov edx, dword ptr [esp + 0x24]
        R.push(0x0); // 7a06a8: push 0
        R.push(0x4); // 7a06aa: push 4
        R.push((R.ecx >>> 0)); // 7a06ac: push ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7a06ad: mov cx, word ptr [esi + 0x40]
        R.push((R.edx >>> 0)); // 7a06b1: push edx
        R.push((R.edi >>> 0)); // 7a06b2: push edi
        R.push((R.ecx >>> 0)); // 7a06b3: push ecx
        R.edx = (((R.esi + 0xbe) | 0)) | 0; // 7a06b4: lea edx, [esi + 0xbe]
        R.ecx = (((R.esi + 0xc5) | 0)) | 0; // 7a06ba: lea ecx, [esi + 0xc5]
        R.push((R.edx >>> 0)); // 7a06c0: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a06c1: mov dl, byte ptr [esi + 0xc4]
        R.push((R.ecx >>> 0)); // 7a06c7: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a06c8: mov cl, byte ptr [esi + 0xc3]
        R.push((R.edx >>> 0)); // 7a06ce: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a06cf: mov dl, byte ptr [esi + 0xc2]
        R.push((R.ecx >>> 0)); // 7a06d5: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 7a06d6: mov ecx, dword ptr [esp + 0x48]
        R.push((R.edx >>> 0)); // 7a06da: push edx
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7a06db: mov edx, dword ptr [esi + 4]
        R.push((R.ecx >>> 0)); // 7a06de: push ecx
        R.push((R.ebx >>> 0)); // 7a06df: push ebx
        R.push((R.edx >>> 0)); // 7a06e0: push edx
        R.push(0x1); // 7a06e1: push 1
        R.push((R.ebp >>> 0)); // 7a06e3: push ebp
        R.push(0x4); // 7a06e4: push 4
        R.push((R.esi >>> 0)); // 7a06e6: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 7a06e7: mov ecx, eax
        R.call(0x68b100, { n: 22, thisEcx: true, calleeClean: true }); // 7a06e9: call 0x68b100
        pc = 0x7a06f2; continue; // 7a06ee: jmp 0x7a06f2
      case 0x7a06f0:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7a06f0: xor eax, eax
        pc = 0x7a06f2; continue;
      case 0x7a06f2:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 7a06f2: mov ecx, dword ptr [esi + 0xc]
        R.push((R.ebp >>> 0)); // 7a06f5: push ebp
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, 0xffffffff); // 7a06f6: mov dword ptr [esp + 0x428], 0xffffffff
        R.m.w32(((R.ecx + R.edi * 4) | 0) >>> 0, (R.eax >>> 0)); // 7a0701: mov dword ptr [ecx + edi*4], eax
        R.call(0x9452ca, { n: 0, thisEcx: true, calleeClean: false }); // 7a0704: call 0x9452ca
        R.push((R.ebx >>> 0)); // 7a0709: push ebx
        R.call(0x9452ca, { n: 2, thisEcx: true, calleeClean: false }); // 7a070a: call 0x9452ca
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 7a070f: mov edx, dword ptr [esi + 0xc]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7a0712: add esp, 8
        R.ecx = (R.m.u32(((R.edx + R.edi * 4) | 0) >>> 0)) | 0; // 7a0715: mov ecx, dword ptr [edx + edi*4]
        R.eax = (((R.edx + R.edi * 4) | 0)) | 0; // 7a0718: lea eax, [edx + edi*4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7a071b: test ecx, ecx
        R.ebx = (R.pop()) | 0; // 7a071d: pop ebx
        if (!R.zf) { pc = 0x7a078d; continue; } // 7a071e: jne 0x7a078d
        pc = 0x7a0720; continue;
      case 0x7a0720:
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 7a0720: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x318) | 0)) | 0; // 7a0727: lea ecx, [esp + 0x318]
        R.push((R.eax >>> 0)); // 7a072e: push eax
        R.push((R.ecx >>> 0)); // 7a072f: push ecx
        R.push(0x0); // 7a0730: push 0
        R.push(0x0); // 7a0732: push 0
        R.push(0xa6a360); // 7a0734: push 0xa6a360
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7a0739: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a073e: add esp, 0x14
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 7a0741: lea edx, [esp + 0x118]
        R.eax = (((R.esp + 0x318) | 0)) | 0; // 7a0748: lea eax, [esp + 0x318]
        R.push(0x2dc); // 7a074f: push 0x2dc
        R.push((R.edx >>> 0)); // 7a0754: push edx
        pc = 0x7a0755; continue;
      case 0x7a0755:
        R.push((R.eax >>> 0)); // 7a0755: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7a0756: call 0x90d130
        R.push((R.eax >>> 0)); // 7a075b: push eax
        R.push(0x9870e8); // 7a075c: push 0x9870e8
        R.push(0xae24d0); // 7a0761: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7a0766: call 0x944c9f
        R.push(0x0); // 7a076b: push 0
        R.push(0xae24d0); // 7a076d: push 0xae24d0
        R.push(0x9870e0); // 7a0772: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7a0777: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7a077c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 7a077f: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7a0789: xor eax, eax
        pc = 0x7a079c; continue; // 7a078b: jmp 0x7a079c
      case 0x7a078d:
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, (R.edi >>> 0)); // 7a078d: mov dword ptr [esi + 0x30], edi
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7a0790: mov ecx, dword ptr [eax]
        R.call(0x684230, { n: 262, thisEcx: true, calleeClean: false }); // 7a0792: call 0x684230
        R.eax = (0x1) | 0; // 7a0797: mov eax, 1
        pc = 0x7a079c; continue;
      case 0x7a079c:
        R.ecx = (R.m.u32(((R.esp + 0x418) | 0) >>> 0)) | 0; // 7a079c: mov ecx, dword ptr [esp + 0x418]
        R.edi = (R.pop()) | 0; // 7a07a3: pop edi
        R.esi = (R.pop()) | 0; // 7a07a4: pop esi
        R.ebp = (R.pop()) | 0; // 7a07a5: pop ebp
        /* fs */ // 7a07a6: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x418, 32)) | 0; // 7a07ad: add esp, 0x418
        return R.ret(1); // 7a07b3: ret 4
      default: throw new Error(`f_7a05d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
