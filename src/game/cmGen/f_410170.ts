// 0x410170 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 40f3d0=0t, 40f8a0=1tc, 40fdf0=0t, 549ef0=2tc, 5e8290=9, 6827d0=1tc, 6835c0=0t, 6847c0=2tc, 90d130=0, 944c9f=0, 944cff=5t, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_410170(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x410170;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x410170:
        R.push(0xffffffff); // 410170: push -1
        R.push(0x953966); // 410172: push 0x953966
        R.eax = (0) | 0; // 410177: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 41017d: push eax
        /* fs */ // 41017e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x218, 32)) | 0; // 410185: sub esp, 0x218
        R.push((R.ebx >>> 0)); // 41018b: push ebx
        R.push((R.ebp >>> 0)); // 41018c: push ebp
        R.push((R.esi >>> 0)); // 41018d: push esi
        R.push((R.edi >>> 0)); // 41018e: push edi
        R.edi = (R.m.u32(((R.esp + 0x238) | 0) >>> 0)) | 0; // 41018f: mov edi, dword ptr [esp + 0x238]
        R.esi = ((R.ecx >>> 0)) | 0; // 410196: mov esi, ecx
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 410198: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 41019a: mov ecx, dword ptr [edi + 4]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 41019d: mov dword ptr [esp + 0x20], eax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 4101a1: mov dword ptr [esp + 0x24], ecx
        R.eax = (R.m.u32(((R.esp + 0x23c) | 0) >>> 0)) | 0; // 4101a5: mov eax, dword ptr [esp + 0x23c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 4101ac: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 4101ae: cmp eax, ebx
        R.m.w32(((R.esp + 0x230) | 0) >>> 0, (R.ebx >>> 0)); // 4101b0: mov dword ptr [esp + 0x230], ebx
        if (!R.zf) { pc = 0x4101bf; continue; } // 4101b7: jne 0x4101bf
        pc = 0x4101b9; continue;
      case 0x4101b9:
        R.push((R.ebx >>> 0)); // 4101b9: push ebx
        pc = 0x410370; continue; // 4101ba: jmp 0x410370
      case 0x4101bf:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0xb8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4101bf: mov dx, word ptr [esi + 0xb8]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0xb6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4101c6: mov ax, word ptr [esi + 0xb6]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x40) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 4101cd: add dx, word ptr [esi + 0x40]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 4101d1: lea ecx, [esp + 0x18]
        R.push((R.edx >>> 0)); // 4101d5: push edx
        R.push((R.eax >>> 0)); // 4101d6: push eax
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 4101d7: call 0x549ef0
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 4101dc: mov edx, dword ptr [edi]
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 4101de: mov ecx, dword ptr [edi + 4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4101e1: mov ax, word ptr [esp + 0x1a]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 4101e6: mov dword ptr [esp + 0x10], edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 4101ea: mov dword ptr [esp + 0x14], ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4101ee: mov cx, word ptr [esp + 0x12]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 4101f3: cmp cx, ax
        R.m.w8(((R.esp + 0x230) | 0) >>> 0, 0x1); // 4101f6: mov byte ptr [esp + 0x230], 1
        if (R.cf) { pc = 0x410330; continue; } // 4101fe: jb 0x410330
        pc = 0x410204; continue;
      case 0x410204:
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 410204: mov ebp, dword ptr [esp + 0x18]
        if (!R.cBE) { pc = 0x41021a; continue; } // 410208: ja 0x41021a
        pc = 0x41020a; continue;
      case 0x41020a:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 41020a: xor ecx, ecx
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 41020c: cmp dx, bp
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 41020f: setl cl
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 410212: cmp ecx, ebx
        if (!R.zf) { pc = 0x410330; continue; } // 410214: jne 0x410330
        pc = 0x41021a; continue;
      case 0x41021a:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 41021a: mov ecx, dword ptr [edi]
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 41021c: mov edx, dword ptr [edi + 4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 41021f: mov dword ptr [esp + 0x10], ecx
        R.sub(R.m.u16(((R.esp + 0x12) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 410223: cmp word ptr [esp + 0x12], ax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 410228: mov dword ptr [esp + 0x14], edx
        if (!R.zf) { pc = 0x410368; continue; } // 41022c: jne 0x410368
        pc = 0x410232; continue;
      case 0x410232:
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 410232: cmp cx, bp
        if (!R.zf) { pc = 0x410368; continue; } // 410235: jne 0x410368
        pc = 0x41023b; continue;
      case 0x41023b:
        R.sub(R.m.u32(((R.esi + 0x45) | 0) >>> 0), (R.ebx >>> 0), 32); // 41023b: cmp dword ptr [esi + 0x45], ebx
        if (!R.zf) { pc = 0x410368; continue; } // 41023e: jne 0x410368
        pc = 0x410244; continue;
      case 0x410244:
        R.ecx = ((R.esi >>> 0)) | 0; // 410244: mov ecx, esi
        R.call(0x40fdf0, { n: 0, thisEcx: true, calleeClean: false }); // 410246: call 0x40fdf0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 41024b: mov eax, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 41024d: mov ecx, esi
        R.callInd(R.m.u32(((R.eax + 0x5c) | 0) >>> 0)); // 41024f: call dword ptr [eax + 0x5c]
        R.ecx = ((R.esi >>> 0)) | 0; // 410252: mov ecx, esi
        R.call(0x40f3d0, { n: 0, thisEcx: true, calleeClean: false }); // 410254: call 0x40f3d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 410259: test eax, eax
        if (!R.zf) { pc = 0x41028d; continue; } // 41025b: jne 0x41028d
        pc = 0x41025d; continue;
      case 0x41025d:
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 41025d: lea ecx, [esp + 0x28]
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 410261: lea edx, [esp + 0x128]
        R.push((R.ecx >>> 0)); // 410268: push ecx
        R.push((R.edx >>> 0)); // 410269: push edx
        R.push((R.ebx >>> 0)); // 41026a: push ebx
        R.push((R.ebx >>> 0)); // 41026b: push ebx
        R.push(0x987ba0); // 41026c: push 0x987ba0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 410271: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 410276: add esp, 0x14
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 410279: lea eax, [esp + 0x28]
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 41027d: lea ecx, [esp + 0x128]
        R.push(0x3dd); // 410284: push 0x3dd
        R.push((R.eax >>> 0)); // 410289: push eax
        R.push((R.ecx >>> 0)); // 41028a: push ecx
        pc = 0x410302; continue; // 41028b: jmp 0x410302
      case 0x41028d:
        R.ecx = ((R.esi >>> 0)) | 0; // 41028d: mov ecx, esi
        R.call(0x6835c0, { n: 0, thisEcx: true, calleeClean: false }); // 41028f: call 0x6835c0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 410294: test eax, eax
        if (!R.zf) { pc = 0x4102c8; continue; } // 410296: jne 0x4102c8
        pc = 0x410298; continue;
      case 0x410298:
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 410298: lea edx, [esp + 0x128]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 41029f: lea eax, [esp + 0x28]
        R.push((R.edx >>> 0)); // 4102a3: push edx
        R.push((R.eax >>> 0)); // 4102a4: push eax
        R.push((R.ebx >>> 0)); // 4102a5: push ebx
        R.push((R.ebx >>> 0)); // 4102a6: push ebx
        R.push(0x987ba0); // 4102a7: push 0x987ba0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4102ac: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4102b1: add esp, 0x14
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 4102b4: lea ecx, [esp + 0x128]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 4102bb: lea edx, [esp + 0x28]
        R.push(0x3e3); // 4102bf: push 0x3e3
        R.push((R.ecx >>> 0)); // 4102c4: push ecx
        R.push((R.edx >>> 0)); // 4102c5: push edx
        pc = 0x410302; continue; // 4102c6: jmp 0x410302
      case 0x4102c8:
        R.push((R.ebx >>> 0)); // 4102c8: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 4102c9: mov ecx, esi
        R.call(0x6827d0, { n: 1, thisEcx: true, calleeClean: true }); // 4102cb: call 0x6827d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4102d0: test eax, eax
        if (!R.zf) { pc = 0x410334; continue; } // 4102d2: jne 0x410334
        pc = 0x4102d4; continue;
      case 0x4102d4:
        R.eax = (((R.esp + 0x128) | 0)) | 0; // 4102d4: lea eax, [esp + 0x128]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 4102db: lea ecx, [esp + 0x28]
        R.push((R.eax >>> 0)); // 4102df: push eax
        R.push((R.ecx >>> 0)); // 4102e0: push ecx
        R.push((R.ebx >>> 0)); // 4102e1: push ebx
        R.push((R.ebx >>> 0)); // 4102e2: push ebx
        R.push(0x987ba0); // 4102e3: push 0x987ba0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4102e8: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4102ed: add esp, 0x14
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 4102f0: lea edx, [esp + 0x128]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 4102f7: lea eax, [esp + 0x28]
        R.push(0x3ea); // 4102fb: push 0x3ea
        R.push((R.edx >>> 0)); // 410300: push edx
        R.push((R.eax >>> 0)); // 410301: push eax
        pc = 0x410302; continue;
      case 0x410302:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 410302: call 0x90d130
        R.push((R.eax >>> 0)); // 410307: push eax
        R.push(0x9870e8); // 410308: push 0x9870e8
        R.push(0xae24d0); // 41030d: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 410312: call 0x944c9f
        R.push((R.ebx >>> 0)); // 410317: push ebx
        R.push(0xae24d0); // 410318: push 0xae24d0
        R.push(0x9870e0); // 41031d: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 410322: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 410327: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 41032a: mov dword ptr [0xb67a34], ebx
        pc = 0x410330; continue;
      case 0x410330:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 410330: xor al, al
        pc = 0x410378; continue; // 410332: jmp 0x410378
      case 0x410334:
        R.push((R.ebx >>> 0)); // 410334: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 410335: mov ecx, esi
        R.call(0x40f8a0, { n: 1, thisEcx: true, calleeClean: true }); // 410337: call 0x40f8a0
        R.push(0x1); // 41033c: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 41033e: mov ecx, esi
        R.call(0x40f8a0, { n: 1, thisEcx: true, calleeClean: true }); // 410340: call 0x40f8a0
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 410345: mov ecx, dword ptr [esi + 0xee]
        R.push((R.ecx >>> 0)); // 41034b: push ecx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 41034c: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 410351: add esp, 4
        R.m.w32(((R.esi + 0xee) | 0) >>> 0, (R.ebx >>> 0)); // 410354: mov dword ptr [esi + 0xee], ebx
        R.m.w16(((R.esi + 0xf2) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 41035a: mov word ptr [esi + 0xf2], bx
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, 0x1); // 410361: mov dword ptr [esi + 0x45], 1
        pc = 0x410368; continue;
      case 0x410368:
        R.edx = (R.m.u32(((R.esp + 0x23c) | 0) >>> 0)) | 0; // 410368: mov edx, dword ptr [esp + 0x23c]
        R.push((R.edx >>> 0)); // 41036f: push edx
        pc = 0x410370; continue;
      case 0x410370:
        R.push((R.edi >>> 0)); // 410370: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 410371: mov ecx, esi
        R.call(0x6847c0, { n: 2, thisEcx: true, calleeClean: true }); // 410373: call 0x6847c0
        pc = 0x410378; continue;
      case 0x410378:
        R.ecx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 410378: mov ecx, dword ptr [esp + 0x228]
        R.edi = (R.pop()) | 0; // 41037f: pop edi
        R.esi = (R.pop()) | 0; // 410380: pop esi
        R.ebp = (R.pop()) | 0; // 410381: pop ebp
        R.ebx = (R.pop()) | 0; // 410382: pop ebx
        /* fs */ // 410383: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x224, 32)) | 0; // 41038a: add esp, 0x224
        return R.ret(2); // 410390: ret 8
      default: throw new Error(`f_410170: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
