// 0x5752e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 48ece0=4tc, 599e00=4tc, 5a0590=1tc, 6826d0=1tc, 689c80=6tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5752e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5752e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5752e0:
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 5752e0: mov eax, dword ptr [0xadadfc]
        R.edx = (R.m.u32(((0x9cf69c) | 0) >>> 0)) | 0; // 5752e5: mov edx, dword ptr [0x9cf69c]
        R.push((R.ebx >>> 0)); // 5752eb: push ebx
        R.push((R.ebp >>> 0)); // 5752ec: push ebp
        R.ebp = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 5752ed: mov ebp, dword ptr [eax + edx*4]
        R.push((R.esi >>> 0)); // 5752f0: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 5752f1: mov esi, ecx
        R.push((R.edi >>> 0)); // 5752f3: push edi
        R.ecx = (R.m.u32(((0x9cf5c8) | 0) >>> 0)) | 0; // 5752f4: mov ecx, dword ptr [0x9cf5c8]
        R.edi = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 5752fa: mov edi, dword ptr [eax + ecx*4]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5752fd: mov eax, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 5752ff: mov ecx, esi
        R.callInd(R.m.u32(((R.eax + 0xa4) | 0) >>> 0)); // 575301: call dword ptr [eax + 0xa4]
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 575307: mov ecx, dword ptr [0xadadfc]
        R.edx = (R.m.u32(((0x9cf5c0) | 0) >>> 0)) | 0; // 57530d: mov edx, dword ptr [0x9cf5c0]
        R.ecx = (R.m.u32(((R.ecx + R.edx * 4) | 0) >>> 0)) | 0; // 575313: mov ecx, dword ptr [ecx + edx*4]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 575316: mov eax, dword ptr [ecx]
        R.callInd(R.m.u32(((R.eax + 0xa4) | 0) >>> 0)); // 575318: call dword ptr [eax + 0xa4]
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 57531e: mov ecx, dword ptr [0xadadfc]
        R.edx = (R.m.u32(((0x9cf5c4) | 0) >>> 0)) | 0; // 575324: mov edx, dword ptr [0x9cf5c4]
        R.ecx = (R.m.u32(((R.ecx + R.edx * 4) | 0) >>> 0)) | 0; // 57532a: mov ecx, dword ptr [ecx + edx*4]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 57532d: mov eax, dword ptr [ecx]
        R.callInd(R.m.u32(((R.eax + 0xa4) | 0) >>> 0)); // 57532f: call dword ptr [eax + 0xa4]
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 575335: mov ecx, dword ptr [0xadadfc]
        R.edx = (R.m.u32(((0x9cf5c8) | 0) >>> 0)) | 0; // 57533b: mov edx, dword ptr [0x9cf5c8]
        R.ecx = (R.m.u32(((R.ecx + R.edx * 4) | 0) >>> 0)) | 0; // 575341: mov ecx, dword ptr [ecx + edx*4]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 575344: mov eax, dword ptr [ecx]
        R.callInd(R.m.u32(((R.eax + 0xa4) | 0) >>> 0)); // 575346: call dword ptr [eax + 0xa4]
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 57534c: mov eax, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((0x9cf5c0) | 0) >>> 0)) | 0; // 575351: mov ecx, dword ptr [0x9cf5c0]
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 575357: mov ebx, dword ptr [esp + 0x14]
        R.push(0xffffffff); // 57535b: push -1
        R.edx = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 57535d: mov edx, dword ptr [eax + ecx*4]
        R.ecx = (R.m.u32(((0x9cf5bc) | 0) >>> 0)) | 0; // 575360: mov ecx, dword ptr [0x9cf5bc]
        R.push(0xffffffff); // 575366: push -1
        R.push((R.ebx >>> 0)); // 575368: push ebx
        R.push(0x1); // 575369: push 1
        R.push((R.edx >>> 0)); // 57536b: push edx
        R.edx = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 57536c: mov edx, dword ptr [eax + ecx*4]
        R.ecx = ((R.esi >>> 0)) | 0; // 57536f: mov ecx, esi
        R.push((R.edx >>> 0)); // 575371: push edx
        R.call(0x689c80, { n: 6, thisEcx: true, calleeClean: true }); // 575372: call 0x689c80
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 575377: mov eax, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((0x9cf5c4) | 0) >>> 0)) | 0; // 57537c: mov ecx, dword ptr [0x9cf5c4]
        R.push(0xffffffff); // 575382: push -1
        R.push(0xffffffff); // 575384: push -1
        R.edx = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 575386: mov edx, dword ptr [eax + ecx*4]
        R.ecx = (R.m.u32(((0x9cf5c0) | 0) >>> 0)) | 0; // 575389: mov ecx, dword ptr [0x9cf5c0]
        R.push((R.ebx >>> 0)); // 57538f: push ebx
        R.push(0x1); // 575390: push 1
        R.push((R.edx >>> 0)); // 575392: push edx
        R.edx = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 575393: mov edx, dword ptr [eax + ecx*4]
        R.push((R.edx >>> 0)); // 575396: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 575397: mov ecx, esi
        R.call(0x689c80, { n: 6, thisEcx: true, calleeClean: true }); // 575399: call 0x689c80
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 57539e: mov eax, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((0x9cf5c8) | 0) >>> 0)) | 0; // 5753a3: mov ecx, dword ptr [0x9cf5c8]
        R.push(0xffffffff); // 5753a9: push -1
        R.push(0xffffffff); // 5753ab: push -1
        R.edx = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 5753ad: mov edx, dword ptr [eax + ecx*4]
        R.ecx = (R.m.u32(((0x9cf5c4) | 0) >>> 0)) | 0; // 5753b0: mov ecx, dword ptr [0x9cf5c4]
        R.push((R.ebx >>> 0)); // 5753b6: push ebx
        R.push(0x1); // 5753b7: push 1
        R.push((R.edx >>> 0)); // 5753b9: push edx
        R.edx = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 5753ba: mov edx, dword ptr [eax + ecx*4]
        R.push((R.edx >>> 0)); // 5753bd: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 5753be: mov ecx, esi
        R.call(0x689c80, { n: 6, thisEcx: true, calleeClean: true }); // 5753c0: call 0x689c80
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5753c5: test ebp, ebp
        if (R.zf) { pc = 0x575492; continue; } // 5753c7: je 0x575492
        pc = 0x5753cd; continue;
      case 0x5753cd:
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 5753cd: mov eax, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((0x9cf69c) | 0) >>> 0)) | 0; // 5753d2: mov ecx, dword ptr [0x9cf69c]
        R.ecx = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 5753d8: mov ecx, dword ptr [eax + ecx*4]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5753db: mov edx, dword ptr [ecx]
        R.callInd(R.m.u32(((R.edx + 0xa4) | 0) >>> 0)); // 5753dd: call dword ptr [edx + 0xa4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0xe2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5753e3: mov ax, word ptr [edi + 0xe2]
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 5753ea: mov edx, dword ptr [edi + 4]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0xe4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5753ed: mov cx, word ptr [edi + 0xe4]
        R.push(0x1); // 5753f4: push 1
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5753f6: mov edx, dword ptr [edx]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5753f8: movsx eax, ax
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5753fb: movsx ecx, cx
        R.push((R.edx >>> 0)); // 5753fe: push edx
        R.push((R.eax >>> 0)); // 5753ff: push eax
        R.push((R.ecx >>> 0)); // 575400: push ecx
        R.push(0x0); // 575401: push 0
        R.ecx = ((R.ebp >>> 0)) | 0; // 575403: mov ecx, ebp
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 575405: call 0x6826d0
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 57540a: mov edx, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 57540c: mov ecx, dword ptr [0xae2a38]
        R.push((R.edx >>> 0)); // 575412: push edx
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 575413: call 0x5a0590
        R.ecx = ((R.eax >>> 0)) | 0; // 575418: mov ecx, eax
        R.call(0x599e00, { n: 4, thisEcx: true, calleeClean: true }); // 57541a: call 0x599e00
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 57541f: test al, al
        if (!R.zf) { pc = 0x57546b; continue; } // 575421: jne 0x57546b
        pc = 0x575423; continue;
      case 0x575423:
        R.eax = (((R.m.u16(((R.edi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 575423: movsx eax, word ptr [edi + 0x3e]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 575427: dec eax
        R.ecx = ((R.edi >>> 0)) | 0; // 575428: mov ecx, edi
        R.push((R.eax >>> 0)); // 57542a: push eax
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 57542b: call 0x6826d0
        R.push(0x2); // 575430: push 2
        R.push(0x0); // 575432: push 0
        R.push(0x0); // 575434: push 0
        R.ecx = ((R.ebp >>> 0)) | 0; // 575436: mov ecx, ebp
        R.m.w8(((R.eax + 0x37) | 0) >>> 0, 0xfe); // 575438: mov byte ptr [eax + 0x37], 0xfe
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 57543c: call 0x6826d0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 575441: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cf69c) | 0) >>> 0)) | 0; // 575443: mov eax, dword ptr [0x9cf69c]
        R.push((R.ecx >>> 0)); // 575448: push ecx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 575449: lea ecx, [eax + eax*2]
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 57544c: lea edx, [ecx + ecx*8]
        R.ecx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 57544f: mov ecx, dword ptr [0xae23d0]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 575455: shl edx, 2
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 575458: sub edx, eax
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 57545a: add edx, ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 57545c: mov ecx, edi
        R.push((R.edx >>> 0)); // 57545e: push edx
        R.call(0x48ece0, { n: 4, thisEcx: true, calleeClean: true }); // 57545f: call 0x48ece0
        R.edi = (R.pop()) | 0; // 575464: pop edi
        R.esi = (R.pop()) | 0; // 575465: pop esi
        R.ebp = (R.pop()) | 0; // 575466: pop ebp
        R.ebx = (R.pop()) | 0; // 575467: pop ebx
        return R.ret(1); // 575468: ret 4
      case 0x57546b:
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 57546b: mov eax, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((0x9cf69c) | 0) >>> 0)) | 0; // 575470: mov ecx, dword ptr [0x9cf69c]
        R.push(0xffffffff); // 575476: push -1
        R.push(0xffffffff); // 575478: push -1
        R.edx = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 57547a: mov edx, dword ptr [eax + ecx*4]
        R.ecx = (R.m.u32(((0x9cf5c8) | 0) >>> 0)) | 0; // 57547d: mov ecx, dword ptr [0x9cf5c8]
        R.push((R.ebx >>> 0)); // 575483: push ebx
        R.push(0x1); // 575484: push 1
        R.push((R.edx >>> 0)); // 575486: push edx
        R.edx = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 575487: mov edx, dword ptr [eax + ecx*4]
        R.push((R.edx >>> 0)); // 57548a: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 57548b: mov ecx, esi
        R.call(0x689c80, { n: 6, thisEcx: true, calleeClean: true }); // 57548d: call 0x689c80
        pc = 0x575492; continue;
      case 0x575492:
        R.edi = (R.pop()) | 0; // 575492: pop edi
        R.esi = (R.pop()) | 0; // 575493: pop esi
        R.ebp = (R.pop()) | 0; // 575494: pop ebp
        R.ebx = (R.pop()) | 0; // 575495: pop ebx
        return R.ret(1); // 575496: ret 4
      default: throw new Error(`f_5752e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
