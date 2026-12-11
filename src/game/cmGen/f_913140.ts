// 0x913140 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549ef0=2tc, 5e8290=9, 6827d0=1tc, 6835c0=0t, 6847c0=2tc, 90d130=0, 912ad0=0t, 912bd0=0t, 913540=1tc, 944c9f=0, 944cff=5t, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_913140(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x913140;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x913140:
        R.push(0xffffffff); // 913140: push -1
        R.push(0x965776); // 913142: push 0x965776
        R.eax = (0) | 0; // 913147: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 91314d: push eax
        /* fs */ // 91314e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x218, 32)) | 0; // 913155: sub esp, 0x218
        R.push((R.ebx >>> 0)); // 91315b: push ebx
        R.push((R.ebp >>> 0)); // 91315c: push ebp
        R.push((R.esi >>> 0)); // 91315d: push esi
        R.push((R.edi >>> 0)); // 91315e: push edi
        R.edi = (R.m.u32(((R.esp + 0x238) | 0) >>> 0)) | 0; // 91315f: mov edi, dword ptr [esp + 0x238]
        R.esi = ((R.ecx >>> 0)) | 0; // 913166: mov esi, ecx
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 913168: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 91316a: mov ecx, dword ptr [edi + 4]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 91316d: mov dword ptr [esp + 0x20], eax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 913171: mov dword ptr [esp + 0x24], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0xb8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 913175: mov dx, word ptr [esi + 0xb8]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0xb6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 91317c: mov ax, word ptr [esi + 0xb6]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x40) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 913183: add dx, word ptr [esi + 0x40]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 913187: xor ebx, ebx
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 913189: lea ecx, [esp + 0x18]
        R.m.w32(((R.esp + 0x230) | 0) >>> 0, (R.ebx >>> 0)); // 91318d: mov dword ptr [esp + 0x230], ebx
        R.push((R.edx >>> 0)); // 913194: push edx
        R.push((R.eax >>> 0)); // 913195: push eax
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 913196: call 0x549ef0
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 91319b: mov edx, dword ptr [edi]
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 91319d: mov ecx, dword ptr [edi + 4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9131a0: mov ax, word ptr [esp + 0x1a]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 9131a5: mov dword ptr [esp + 0x10], edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 9131a9: mov dword ptr [esp + 0x14], ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9131ad: mov cx, word ptr [esp + 0x12]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 9131b2: cmp cx, ax
        R.m.w8(((R.esp + 0x230) | 0) >>> 0, 0x1); // 9131b5: mov byte ptr [esp + 0x230], 1
        if (R.cf) { pc = 0x9132f5; continue; } // 9131bd: jb 0x9132f5
        pc = 0x9131c3; continue;
      case 0x9131c3:
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 9131c3: mov ebp, dword ptr [esp + 0x18]
        if (!R.cBE) { pc = 0x9131d9; continue; } // 9131c7: ja 0x9131d9
        pc = 0x9131c9; continue;
      case 0x9131c9:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 9131c9: xor ecx, ecx
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 9131cb: cmp dx, bp
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 9131ce: setl cl
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 9131d1: cmp ecx, ebx
        if (!R.zf) { pc = 0x9132f5; continue; } // 9131d3: jne 0x9132f5
        pc = 0x9131d9; continue;
      case 0x9131d9:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 9131d9: mov ecx, dword ptr [edi]
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 9131db: mov edx, dword ptr [edi + 4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 9131de: mov dword ptr [esp + 0x10], ecx
        R.sub(R.m.u16(((R.esp + 0x12) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 9131e2: cmp word ptr [esp + 0x12], ax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 9131e7: mov dword ptr [esp + 0x14], edx
        if (!R.zf) { pc = 0x91332c; continue; } // 9131eb: jne 0x91332c
        pc = 0x9131f1; continue;
      case 0x9131f1:
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 9131f1: cmp cx, bp
        if (!R.zf) { pc = 0x91332c; continue; } // 9131f4: jne 0x91332c
        pc = 0x9131fa; continue;
      case 0x9131fa:
        R.sub(R.m.u32(((R.esi + 0x45) | 0) >>> 0), (R.ebx >>> 0), 32); // 9131fa: cmp dword ptr [esi + 0x45], ebx
        if (!R.zf) { pc = 0x91332c; continue; } // 9131fd: jne 0x91332c
        pc = 0x913203; continue;
      case 0x913203:
        R.sub(R.m.u32(((R.esp + 0x23c) | 0) >>> 0), (R.ebx >>> 0), 32); // 913203: cmp dword ptr [esp + 0x23c], ebx
        if (R.zf) { pc = 0x91332c; continue; } // 91320a: je 0x91332c
        pc = 0x913210; continue;
      case 0x913210:
        R.ecx = ((R.esi >>> 0)) | 0; // 913210: mov ecx, esi
        R.call(0x912bd0, { n: 0, thisEcx: true, calleeClean: false }); // 913212: call 0x912bd0
        R.ecx = ((R.esi >>> 0)) | 0; // 913217: mov ecx, esi
        R.call(0x912ad0, { n: 0, thisEcx: true, calleeClean: false }); // 913219: call 0x912ad0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 91321e: test eax, eax
        if (!R.zf) { pc = 0x913252; continue; } // 913220: jne 0x913252
        pc = 0x913222; continue;
      case 0x913222:
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 913222: lea eax, [esp + 0x28]
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 913226: lea ecx, [esp + 0x128]
        R.push((R.eax >>> 0)); // 91322d: push eax
        R.push((R.ecx >>> 0)); // 91322e: push ecx
        R.push((R.ebx >>> 0)); // 91322f: push ebx
        R.push((R.ebx >>> 0)); // 913230: push ebx
        R.push(0xad4680); // 913231: push 0xad4680
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 913236: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 91323b: add esp, 0x14
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 91323e: lea edx, [esp + 0x28]
        R.eax = (((R.esp + 0x128) | 0)) | 0; // 913242: lea eax, [esp + 0x128]
        R.push(0x40c); // 913249: push 0x40c
        R.push((R.edx >>> 0)); // 91324e: push edx
        R.push((R.eax >>> 0)); // 91324f: push eax
        pc = 0x9132c7; continue; // 913250: jmp 0x9132c7
      case 0x913252:
        R.ecx = ((R.esi >>> 0)) | 0; // 913252: mov ecx, esi
        R.call(0x6835c0, { n: 0, thisEcx: true, calleeClean: false }); // 913254: call 0x6835c0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 913259: test eax, eax
        if (!R.zf) { pc = 0x91328d; continue; } // 91325b: jne 0x91328d
        pc = 0x91325d; continue;
      case 0x91325d:
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 91325d: lea ecx, [esp + 0x128]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 913264: lea edx, [esp + 0x28]
        R.push((R.ecx >>> 0)); // 913268: push ecx
        R.push((R.edx >>> 0)); // 913269: push edx
        R.push((R.ebx >>> 0)); // 91326a: push ebx
        R.push((R.ebx >>> 0)); // 91326b: push ebx
        R.push(0xad4680); // 91326c: push 0xad4680
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 913271: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 913276: add esp, 0x14
        R.eax = (((R.esp + 0x128) | 0)) | 0; // 913279: lea eax, [esp + 0x128]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 913280: lea ecx, [esp + 0x28]
        R.push(0x412); // 913284: push 0x412
        R.push((R.eax >>> 0)); // 913289: push eax
        R.push((R.ecx >>> 0)); // 91328a: push ecx
        pc = 0x9132c7; continue; // 91328b: jmp 0x9132c7
      case 0x91328d:
        R.push((R.ebx >>> 0)); // 91328d: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 91328e: mov ecx, esi
        R.call(0x6827d0, { n: 1, thisEcx: true, calleeClean: true }); // 913290: call 0x6827d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 913295: test eax, eax
        if (!R.zf) { pc = 0x9132f9; continue; } // 913297: jne 0x9132f9
        pc = 0x913299; continue;
      case 0x913299:
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 913299: lea edx, [esp + 0x128]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 9132a0: lea eax, [esp + 0x28]
        R.push((R.edx >>> 0)); // 9132a4: push edx
        R.push((R.eax >>> 0)); // 9132a5: push eax
        R.push((R.ebx >>> 0)); // 9132a6: push ebx
        R.push((R.ebx >>> 0)); // 9132a7: push ebx
        R.push(0xad4680); // 9132a8: push 0xad4680
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 9132ad: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 9132b2: add esp, 0x14
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 9132b5: lea ecx, [esp + 0x128]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 9132bc: lea edx, [esp + 0x28]
        R.push(0x419); // 9132c0: push 0x419
        R.push((R.ecx >>> 0)); // 9132c5: push ecx
        R.push((R.edx >>> 0)); // 9132c6: push edx
        pc = 0x9132c7; continue;
      case 0x9132c7:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 9132c7: call 0x90d130
        R.push((R.eax >>> 0)); // 9132cc: push eax
        R.push(0x9870e8); // 9132cd: push 0x9870e8
        R.push(0xae24d0); // 9132d2: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 9132d7: call 0x944c9f
        R.push((R.ebx >>> 0)); // 9132dc: push ebx
        R.push(0xae24d0); // 9132dd: push 0xae24d0
        R.push(0x9870e0); // 9132e2: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 9132e7: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 9132ec: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 9132ef: mov dword ptr [0xb67a34], ebx
        pc = 0x9132f5; continue;
      case 0x9132f5:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 9132f5: xor al, al
        pc = 0x91333c; continue; // 9132f7: jmp 0x91333c
      case 0x9132f9:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 9132f9: xor ebp, ebp
        pc = 0x9132fb; continue;
      case 0x9132fb:
        R.push((R.ebp >>> 0)); // 9132fb: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 9132fc: mov ecx, esi
        R.call(0x913540, { n: 1, thisEcx: true, calleeClean: true }); // 9132fe: call 0x913540
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 913303: inc ebp
        R.sub((R.ebp >>> 0), 0x9, 32); // 913304: cmp ebp, 9
        if (R.cL) { pc = 0x9132fb; continue; } // 913307: jl 0x9132fb
        pc = 0x913309; continue;
      case 0x913309:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 913309: mov eax, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 91330b: mov ecx, esi
        R.callInd(R.m.u32(((R.eax + 0x5c) | 0) >>> 0)); // 91330d: call dword ptr [eax + 0x5c]
        R.ecx = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 913310: mov ecx, dword ptr [esi + 0xf7]
        R.push((R.ecx >>> 0)); // 913316: push ecx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 913317: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 91331c: add esp, 4
        R.m.w32(((R.esi + 0xf7) | 0) >>> 0, (R.ebx >>> 0)); // 91331f: mov dword ptr [esi + 0xf7], ebx
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, 0x1); // 913325: mov dword ptr [esi + 0x45], 1
        pc = 0x91332c; continue;
      case 0x91332c:
        R.edx = (R.m.u32(((R.esp + 0x23c) | 0) >>> 0)) | 0; // 91332c: mov edx, dword ptr [esp + 0x23c]
        R.ecx = ((R.esi >>> 0)) | 0; // 913333: mov ecx, esi
        R.push((R.edx >>> 0)); // 913335: push edx
        R.push((R.edi >>> 0)); // 913336: push edi
        R.call(0x6847c0, { n: 2, thisEcx: true, calleeClean: true }); // 913337: call 0x6847c0
        pc = 0x91333c; continue;
      case 0x91333c:
        R.ecx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 91333c: mov ecx, dword ptr [esp + 0x228]
        R.edi = (R.pop()) | 0; // 913343: pop edi
        R.esi = (R.pop()) | 0; // 913344: pop esi
        R.ebp = (R.pop()) | 0; // 913345: pop ebp
        R.ebx = (R.pop()) | 0; // 913346: pop ebx
        /* fs */ // 913347: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x224, 32)) | 0; // 91334e: add esp, 0x224
        return R.ret(2); // 913354: ret 8
      default: throw new Error(`f_913140: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
