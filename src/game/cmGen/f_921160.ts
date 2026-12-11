// 0x921160 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549ef0=2tc, 5e8290=9, 6827d0=1tc, 6835c0=0t, 6847c0=2tc, 775070=2tc, 775220=2tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_921160(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x921160;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x921160:
        R.push(0xffffffff); // 921160: push -1
        R.push(0x965c16); // 921162: push 0x965c16
        R.eax = (0) | 0; // 921167: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 92116d: push eax
        /* fs */ // 92116e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x218, 32)) | 0; // 921175: sub esp, 0x218
        R.push((R.ebp >>> 0)); // 92117b: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 92117c: mov ebp, dword ptr [esp + 0x22c]
        R.push((R.esi >>> 0)); // 921183: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 921184: mov esi, ecx
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 921186: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 921189: mov ecx, dword ptr [ebp + 4]
        R.push((R.edi >>> 0)); // 92118c: push edi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 92118d: mov dword ptr [esp + 0x1c], eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 921191: mov dword ptr [esp + 0x20], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0xb8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 921195: mov dx, word ptr [esi + 0xb8]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0xb6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92119c: mov ax, word ptr [esi + 0xb6]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x40) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 9211a3: add dx, word ptr [esi + 0x40]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 9211a7: lea ecx, [esp + 0x14]
        R.m.w32(((R.esp + 0x22c) | 0) >>> 0, 0x0); // 9211ab: mov dword ptr [esp + 0x22c], 0
        R.push((R.edx >>> 0)); // 9211b6: push edx
        R.push((R.eax >>> 0)); // 9211b7: push eax
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 9211b8: call 0x549ef0
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 9211bd: mov edx, dword ptr [ebp]
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 9211c0: mov ecx, dword ptr [ebp + 4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x16) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9211c3: mov ax, word ptr [esp + 0x16]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 9211c8: mov dword ptr [esp + 0xc], edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 9211cc: mov dword ptr [esp + 0x10], ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9211d0: mov cx, word ptr [esp + 0xe]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 9211d5: cmp cx, ax
        R.m.w8(((R.esp + 0x22c) | 0) >>> 0, 0x1); // 9211d8: mov byte ptr [esp + 0x22c], 1
        if (R.cf) { pc = 0x9212e3; continue; } // 9211e0: jb 0x9212e3
        pc = 0x9211e6; continue;
      case 0x9211e6:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 9211e6: mov edi, dword ptr [esp + 0x14]
        if (!R.cBE) { pc = 0x9211fc; continue; } // 9211ea: ja 0x9211fc
        pc = 0x9211ec; continue;
      case 0x9211ec:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 9211ec: xor ecx, ecx
        R.sub(((R.edx >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 9211ee: cmp dx, di
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 9211f1: setl cl
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 9211f4: test ecx, ecx
        if (!R.zf) { pc = 0x9212e3; continue; } // 9211f6: jne 0x9212e3
        pc = 0x9211fc; continue;
      case 0x9211fc:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 9211fc: mov ecx, dword ptr [ebp]
        R.edx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 9211ff: mov edx, dword ptr [ebp + 4]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 921202: mov dword ptr [esp + 0xc], ecx
        R.sub(R.m.u16(((R.esp + 0xe) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 921206: cmp word ptr [esp + 0xe], ax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 92120b: mov dword ptr [esp + 0x10], edx
        if (!R.zf) { pc = 0x92135c; continue; } // 92120f: jne 0x92135c
        pc = 0x921215; continue;
      case 0x921215:
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 921215: cmp cx, di
        if (!R.zf) { pc = 0x92135c; continue; } // 921218: jne 0x92135c
        pc = 0x92121e; continue;
      case 0x92121e:
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 92121e: mov eax, dword ptr [esi + 0x45]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 921221: test eax, eax
        if (!R.zf) { pc = 0x92135c; continue; } // 921223: jne 0x92135c
        pc = 0x921229; continue;
      case 0x921229:
        R.eax = (R.m.u32(((R.esp + 0x238) | 0) >>> 0)) | 0; // 921229: mov eax, dword ptr [esp + 0x238]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 921230: test eax, eax
        if (R.zf) { pc = 0x92135c; continue; } // 921232: je 0x92135c
        pc = 0x921238; continue;
      case 0x921238:
        R.ecx = ((R.esi >>> 0)) | 0; // 921238: mov ecx, esi
        R.call(0x6835c0, { n: 0, thisEcx: true, calleeClean: false }); // 92123a: call 0x6835c0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92123f: test eax, eax
        if (!R.zf) { pc = 0x921275; continue; } // 921241: jne 0x921275
        pc = 0x921243; continue;
      case 0x921243:
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 921243: lea eax, [esp + 0x24]
        R.ecx = (((R.esp + 0x124) | 0)) | 0; // 921247: lea ecx, [esp + 0x124]
        R.push((R.eax >>> 0)); // 92124e: push eax
        R.push((R.ecx >>> 0)); // 92124f: push ecx
        R.push(0x0); // 921250: push 0
        R.push(0x0); // 921252: push 0
        R.push(0xad4ce0); // 921254: push 0xad4ce0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 921259: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92125e: add esp, 0x14
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 921261: lea edx, [esp + 0x24]
        R.eax = (((R.esp + 0x124) | 0)) | 0; // 921265: lea eax, [esp + 0x124]
        R.push(0x27b); // 92126c: push 0x27b
        R.push((R.edx >>> 0)); // 921271: push edx
        R.push((R.eax >>> 0)); // 921272: push eax
        pc = 0x9212b0; continue; // 921273: jmp 0x9212b0
      case 0x921275:
        R.push(0x0); // 921275: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 921277: mov ecx, esi
        R.call(0x6827d0, { n: 1, thisEcx: true, calleeClean: true }); // 921279: call 0x6827d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92127e: test eax, eax
        if (!R.zf) { pc = 0x9212ea; continue; } // 921280: jne 0x9212ea
        pc = 0x921282; continue;
      case 0x921282:
        R.ecx = (((R.esp + 0x124) | 0)) | 0; // 921282: lea ecx, [esp + 0x124]
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 921289: lea edx, [esp + 0x24]
        R.push((R.ecx >>> 0)); // 92128d: push ecx
        R.push((R.edx >>> 0)); // 92128e: push edx
        R.push((R.eax >>> 0)); // 92128f: push eax
        R.push((R.eax >>> 0)); // 921290: push eax
        R.push(0xad4ce0); // 921291: push 0xad4ce0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 921296: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92129b: add esp, 0x14
        R.eax = (((R.esp + 0x124) | 0)) | 0; // 92129e: lea eax, [esp + 0x124]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 9212a5: lea ecx, [esp + 0x24]
        R.push(0x282); // 9212a9: push 0x282
        R.push((R.eax >>> 0)); // 9212ae: push eax
        R.push((R.ecx >>> 0)); // 9212af: push ecx
        pc = 0x9212b0; continue;
      case 0x9212b0:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 9212b0: call 0x90d130
        R.push((R.eax >>> 0)); // 9212b5: push eax
        R.push(0x9870e8); // 9212b6: push 0x9870e8
        R.push(0xae24d0); // 9212bb: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 9212c0: call 0x944c9f
        R.push(0x0); // 9212c5: push 0
        R.push(0xae24d0); // 9212c7: push 0xae24d0
        R.push(0x9870e0); // 9212cc: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 9212d1: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 9212d6: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 9212d9: mov dword ptr [0xb67a34], 0
        pc = 0x9212e3; continue;
      case 0x9212e3:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 9212e3: xor al, al
        pc = 0x92136c; continue; // 9212e5: jmp 0x92136c
      case 0x9212ea:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 9212ea: mov edx, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 9212ec: mov ecx, esi
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, 0x1); // 9212ee: mov dword ptr [esi + 0x45], 1
        R.callInd(R.m.u32(((R.edx + 0x5c) | 0) >>> 0)); // 9212f5: call dword ptr [edx + 0x5c]
        R.ecx = (R.m.u32(((0x9cfa1c) | 0) >>> 0)) | 0; // 9212f8: mov ecx, dword ptr [0x9cfa1c]
        R.push(0x0); // 9212fe: push 0
        R.eax = ((R.ecx >>> 0)) | 0; // 921300: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 921302: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 921305: add eax, ecx
        R.ecx = (R.m.u32(((0xae23a4) | 0) >>> 0)) | 0; // 921307: mov ecx, dword ptr [0xae23a4]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 92130d: lea eax, [eax + eax*2]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 921310: lea edx, [ecx + eax*2]
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 921313: mov ecx, dword ptr [0xb74318]
        R.push((R.edx >>> 0)); // 921319: push edx
        R.call(0x775070, { n: 2, thisEcx: true, calleeClean: true }); // 92131a: call 0x775070
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 92131f: xor edi, edi
        R.sub(R.m.u16(((R.esi + 0x3e) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 921321: cmp word ptr [esi + 0x3e], di
        if (R.cLE) { pc = 0x92135c; continue; } // 921325: jle 0x92135c
        pc = 0x921327; continue;
      case 0x921327:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 921327: mov eax, dword ptr [esi + 4]
        R.push((R.eax >>> 0)); // 92132a: push eax
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 92132b: movsx eax, di
        R.ecx = (((R.eax * 8) | 0)) | 0; // 92132e: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 921335: sub ecx, eax
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 921337: lea edx, [eax + ecx*4]
        R.ecx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 92133a: mov ecx, dword ptr [esi + 0xb1]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 921340: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((R.eax + R.ecx) | 0) >>> 0)) | 0; // 921343: mov edx, dword ptr [eax + ecx]
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 921346: mov ecx, dword ptr [0xb74318]
        R.eax = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 92134c: mov eax, dword ptr [edx + 0x53]
        R.push((R.eax >>> 0)); // 92134f: push eax
        R.call(0x775220, { n: 2, thisEcx: true, calleeClean: true }); // 921350: call 0x775220
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 921355: inc edi
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 16); // 921356: cmp di, word ptr [esi + 0x3e]
        if (R.cL) { pc = 0x921327; continue; } // 92135a: jl 0x921327
        pc = 0x92135c; continue;
      case 0x92135c:
        R.ecx = (R.m.u32(((R.esp + 0x238) | 0) >>> 0)) | 0; // 92135c: mov ecx, dword ptr [esp + 0x238]
        R.push((R.ecx >>> 0)); // 921363: push ecx
        R.push((R.ebp >>> 0)); // 921364: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 921365: mov ecx, esi
        R.call(0x6847c0, { n: 2, thisEcx: true, calleeClean: true }); // 921367: call 0x6847c0
        pc = 0x92136c; continue;
      case 0x92136c:
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 92136c: mov ecx, dword ptr [esp + 0x224]
        R.edi = (R.pop()) | 0; // 921373: pop edi
        R.esi = (R.pop()) | 0; // 921374: pop esi
        R.ebp = (R.pop()) | 0; // 921375: pop ebp
        /* fs */ // 921376: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x224, 32)) | 0; // 92137d: add esp, 0x224
        return R.ret(2); // 921383: ret 8
      default: throw new Error(`f_921160: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
