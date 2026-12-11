// 0x917110 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 51c800=1tc, 522e00=15tc, 5e8290=9, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1, 9452ca=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_917110(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x917110;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x917110:
        R.eax = (0) | 0; // 917110: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 917116: push -1
        R.push(0x9658be); // 917118: push 0x9658be
        R.push((R.eax >>> 0)); // 91711d: push eax
        /* fs */ // 91711e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x40c, 32)) | 0; // 917125: sub esp, 0x40c
        R.push((R.ebx >>> 0)); // 91712b: push ebx
        R.push((R.ebp >>> 0)); // 91712c: push ebp
        R.push((R.esi >>> 0)); // 91712d: push esi
        R.push((R.edi >>> 0)); // 91712e: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 91712f: mov esi, ecx
        R.push(0x18); // 917131: push 0x18
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 917133: xor ebx, ebx
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 917135: xor ebp, ebp
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 917137: call 0x944e46
        R.edi = ((R.eax >>> 0)) | 0; // 91713c: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 91713e: add esp, 4
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 917141: cmp edi, ebx
        if (!R.zf) { pc = 0x917178; continue; } // 917143: jne 0x917178
        pc = 0x917145; continue;
      case 0x917145:
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 917145: lea eax, [esp + 0x1c]
        R.ecx = (((R.esp + 0x21c) | 0)) | 0; // 917149: lea ecx, [esp + 0x21c]
        R.push((R.eax >>> 0)); // 917150: push eax
        R.push((R.ecx >>> 0)); // 917151: push ecx
        R.push((R.ebx >>> 0)); // 917152: push ebx
        R.push((R.ebx >>> 0)); // 917153: push ebx
        R.push(0xad4850); // 917154: push 0xad4850
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 917159: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 91715e: add esp, 0x14
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 917161: lea edx, [esp + 0x1c]
        R.eax = (((R.esp + 0x21c) | 0)) | 0; // 917165: lea eax, [esp + 0x21c]
        R.push(0x5ff); // 91716c: push 0x5ff
        R.push((R.edx >>> 0)); // 917171: push edx
        R.push((R.eax >>> 0)); // 917172: push eax
        pc = 0x9172be; continue; // 917173: jmp 0x9172be
      case 0x917178:
        R.edx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 917178: mov edx, dword ptr [esi + 0xb2]
        R.eax = (0x19) | 0; // 91717e: mov eax, 0x19
        R.ecx = (((R.edx + 0x64) | 0)) | 0; // 917183: lea ecx, [edx + 0x64]
        pc = 0x917186; continue;
      case 0x917186:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), (R.ebx >>> 0), 32); // 917186: cmp dword ptr [ecx], ebx
        if (!R.zf) { pc = 0x917195; continue; } // 917188: jne 0x917195
        pc = 0x91718a; continue;
      case 0x91718a:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 91718a: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 91718b: add ecx, 4
        R.sub((R.eax >>> 0), 0x23, 32); // 91718e: cmp eax, 0x23
        if (R.cL) { pc = 0x917186; continue; } // 917191: jl 0x917186
        pc = 0x917193; continue;
      case 0x917193:
        pc = 0x9171a8; continue; // 917193: jmp 0x9171a8
      case 0x917195:
        R.ecx = (R.m.u32(((R.edx + R.eax * 4) | 0) >>> 0)) | 0; // 917195: mov ecx, dword ptr [edx + eax*4]
        R.ebp = (0x1) | 0; // 917198: mov ebp, 1
        R.m.w32(((R.edi) | 0) >>> 0, (R.ecx >>> 0)); // 91719d: mov dword ptr [edi], ecx
        R.edx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 91719f: mov edx, dword ptr [esi + 0xb2]
        R.m.w32(((R.edx + R.eax * 4) | 0) >>> 0, (R.ebx >>> 0)); // 9171a5: mov dword ptr [edx + eax*4], ebx
        pc = 0x9171a8; continue;
      case 0x9171a8:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 9171a8: xor edx, edx
        R.sub(R.m.u16(((R.esi + 0x3e) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 9171aa: cmp word ptr [esi + 0x3e], bx
        if (R.cLE) { pc = 0x9171d7; continue; } // 9171ae: jle 0x9171d7
        pc = 0x9171b0; continue;
      case 0x9171b0:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 9171b0: xor ecx, ecx
        pc = 0x9171b2; continue;
      case 0x9171b2:
        R.eax = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 9171b2: mov eax, dword ptr [esi + 0xa7]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 9171b8: add eax, ecx
        R.sub(R.m.u8(((R.eax + 0x5) | 0) >>> 0), 0x2, 8); // 9171ba: cmp byte ptr [eax + 5], 2
        if (!R.zf) { pc = 0x9171c9; continue; } // 9171be: jne 0x9171c9
        pc = 0x9171c0; continue;
      case 0x9171c0:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 9171c0: mov eax, dword ptr [eax]
        R.ebx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 9171c2: movsx ebx, bp
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 9171c5: inc ebp
        R.m.w32(((R.edi + R.ebx * 4) | 0) >>> 0, (R.eax >>> 0)); // 9171c6: mov dword ptr [edi + ebx*4], eax
        pc = 0x9171c9; continue;
      case 0x9171c9:
        R.eax = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 9171c9: movsx eax, word ptr [esi + 0x3e]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 9171cd: inc edx
        R.ecx = (R.add((R.ecx >>> 0), 0x6, 32)) | 0; // 9171ce: add ecx, 6
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 9171d1: cmp edx, eax
        if (R.cL) { pc = 0x9171b2; continue; } // 9171d3: jl 0x9171b2
        pc = 0x9171d5; continue;
      case 0x9171d5:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 9171d5: xor ebx, ebx
        pc = 0x9171d7; continue;
      case 0x9171d7:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 9171d7: mov ecx, dword ptr [esi + 0xc]
        R.push((R.ebx >>> 0)); // 9171da: push ebx
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 9171db: mov edx, dword ptr [ecx]
        R.ecx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 9171dd: movsx ecx, bp
        R.eax = (R.m.u32(((R.edx + 0xb1) | 0) >>> 0)) | 0; // 9171e0: mov eax, dword ptr [edx + 0xb1]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 9171e6: inc ebp
        R.edx = (R.m.u32(((R.eax + 0x3b) | 0) >>> 0)) | 0; // 9171e7: mov edx, dword ptr [eax + 0x3b]
        R.m.w32(((R.edi + R.ecx * 4) | 0) >>> 0, (R.edx >>> 0)); // 9171ea: mov dword ptr [edi + ecx*4], edx
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 9171ed: mov eax, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 9171f0: mov ecx, dword ptr [eax + 4]
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 9171f3: movsx eax, bp
        R.edx = (R.m.u32(((R.ecx + 0xb1) | 0) >>> 0)) | 0; // 9171f6: mov edx, dword ptr [ecx + 0xb1]
        R.ecx = (R.m.u32(((R.edx + 0x3b) | 0) >>> 0)) | 0; // 9171fc: mov ecx, dword ptr [edx + 0x3b]
        R.m.w32(((R.edi + R.eax * 4) | 0) >>> 0, (R.ecx >>> 0)); // 9171ff: mov dword ptr [edi + eax*4], ecx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 917202: mov edx, dword ptr [esi]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 917204: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 917208: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 91720c: push eax
        R.push((R.ecx >>> 0)); // 91720d: push ecx
        R.push(0x2); // 91720e: push 2
        R.ecx = ((R.esi >>> 0)) | 0; // 917210: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x3c) | 0) >>> 0)); // 917212: call dword ptr [edx + 0x3c]
        R.push(0xb2); // 917215: push 0xb2
        R.ebp = ((R.eax >>> 0)) | 0; // 91721a: mov ebp, eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 91721c: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 917221: add esp, 4
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 917224: mov dword ptr [esp + 0x18], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 917228: cmp eax, ebx
        R.m.w32(((R.esp + 0x424) | 0) >>> 0, (R.ebx >>> 0)); // 91722a: mov dword ptr [esp + 0x424], ebx
        if (R.zf) { pc = 0x917260; continue; } // 917231: je 0x917260
        pc = 0x917233; continue;
      case 0x917233:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x51) | 0) >>> 0)) & 0xff) << 0)) | 0; // 917233: mov dl, byte ptr [esi + 0x51]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 917236: mov ecx, dword ptr [esp + 0x14]
        R.push((R.ebx >>> 0)); // 91723a: push ebx
        R.push((R.ebx >>> 0)); // 91723b: push ebx
        R.push((R.ebx >>> 0)); // 91723c: push ebx
        R.push((R.ebx >>> 0)); // 91723d: push ebx
        R.push((R.edx >>> 0)); // 91723e: push edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 91723f: mov dx, word ptr [esi + 0x40]
        R.push((R.ecx >>> 0)); // 917243: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 917244: mov ecx, dword ptr [esi + 4]
        R.push(0x4); // 917247: push 4
        R.push(0x2); // 917249: push 2
        R.push((R.edx >>> 0)); // 91724b: push edx
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 91724c: mov edx, dword ptr [esp + 0x34]
        R.push((R.ebp >>> 0)); // 917250: push ebp
        R.push((R.ecx >>> 0)); // 917251: push ecx
        R.push((R.edx >>> 0)); // 917252: push edx
        R.push((R.edi >>> 0)); // 917253: push edi
        R.push(0x6); // 917254: push 6
        R.push((R.esi >>> 0)); // 917256: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 917257: mov ecx, eax
        R.call(0x522e00, { n: 15, thisEcx: true, calleeClean: true }); // 917259: call 0x522e00
        pc = 0x917262; continue; // 91725e: jmp 0x917262
      case 0x917260:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 917260: xor eax, eax
        pc = 0x917262; continue;
      case 0x917262:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 917262: mov ecx, dword ptr [esi + 0xc]
        R.push((R.edi >>> 0)); // 917265: push edi
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, 0xffffffff); // 917266: mov dword ptr [esp + 0x428], 0xffffffff
        R.m.w32(((R.ecx + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 917271: mov dword ptr [ecx + 8], eax
        R.call(0x9452ca, { n: 0, thisEcx: true, calleeClean: false }); // 917274: call 0x9452ca
        R.push((R.ebp >>> 0)); // 917279: push ebp
        R.call(0x9452ca, { n: 2, thisEcx: true, calleeClean: false }); // 91727a: call 0x9452ca
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 91727f: mov eax, dword ptr [esi + 0xc]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 917282: add esp, 8
        R.sub(R.m.u32(((R.eax + 0x8) | 0) >>> 0), (R.ebx >>> 0), 32); // 917285: cmp dword ptr [eax + 8], ebx
        if (!R.zf) { pc = 0x9172ee; continue; } // 917288: jne 0x9172ee
        pc = 0x91728a; continue;
      case 0x91728a:
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 91728a: lea edx, [esp + 0x11c]
        R.eax = (((R.esp + 0x31c) | 0)) | 0; // 917291: lea eax, [esp + 0x31c]
        R.push((R.edx >>> 0)); // 917298: push edx
        R.push((R.eax >>> 0)); // 917299: push eax
        R.push((R.ebx >>> 0)); // 91729a: push ebx
        R.push((R.ebx >>> 0)); // 91729b: push ebx
        R.push(0xad4850); // 91729c: push 0xad4850
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 9172a1: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 9172a6: add esp, 0x14
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 9172a9: lea ecx, [esp + 0x11c]
        R.edx = (((R.esp + 0x31c) | 0)) | 0; // 9172b0: lea edx, [esp + 0x31c]
        R.push(0x629); // 9172b7: push 0x629
        R.push((R.ecx >>> 0)); // 9172bc: push ecx
        R.push((R.edx >>> 0)); // 9172bd: push edx
        pc = 0x9172be; continue;
      case 0x9172be:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 9172be: call 0x90d130
        R.push((R.eax >>> 0)); // 9172c3: push eax
        R.push(0x9870e8); // 9172c4: push 0x9870e8
        R.push(0xae24d0); // 9172c9: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 9172ce: call 0x944c9f
        R.push((R.ebx >>> 0)); // 9172d3: push ebx
        R.push(0xae24d0); // 9172d4: push 0xae24d0
        R.push(0x9870e0); // 9172d9: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 9172de: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 9172e3: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 9172e6: mov dword ptr [0xb67a34], ebx
        pc = 0x9172fe; continue; // 9172ec: jmp 0x9172fe
      case 0x9172ee:
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, 0x2); // 9172ee: mov dword ptr [esi + 0x30], 2
        R.ecx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 9172f5: mov ecx, dword ptr [eax + 8]
        R.push((R.ebx >>> 0)); // 9172f8: push ebx
        R.call(0x51c800, { n: 1, thisEcx: true, calleeClean: true }); // 9172f9: call 0x51c800
        pc = 0x9172fe; continue;
      case 0x9172fe:
        R.ecx = (R.m.u32(((R.esp + 0x41c) | 0) >>> 0)) | 0; // 9172fe: mov ecx, dword ptr [esp + 0x41c]
        R.edi = (R.pop()) | 0; // 917305: pop edi
        R.esi = (R.pop()) | 0; // 917306: pop esi
        R.ebp = (R.pop()) | 0; // 917307: pop ebp
        R.ebx = (R.pop()) | 0; // 917308: pop ebx
        /* fs */ // 917309: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x418, 32)) | 0; // 917310: add esp, 0x418
        return R.ret(0); // 917316: ret 
      default: throw new Error(`f_917110: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
