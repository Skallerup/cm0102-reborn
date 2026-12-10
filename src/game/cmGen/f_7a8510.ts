// 0x7a8510 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5a8f60=0, 5cc7d0=0, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 945667=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7a8510(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7a8510;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7a8510:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 7a8510: sub esp, 0x200
        R.push((R.esi >>> 0)); // 7a8516: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7a8517: mov esi, ecx
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 7a8519: mov eax, dword ptr [esi + 0xc]
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 7a851c: mov edx, dword ptr [esi + 8]
        R.ecx = (((R.eax + -0x1) | 0)) | 0; // 7a851f: lea ecx, [eax - 1]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 7a8522: cmp edx, ecx
        if (!R.zf) { pc = 0x7a85ce; continue; } // 7a8524: jne 0x7a85ce
        pc = 0x7a852a; continue;
      case 0x7a852a:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7a852a: mov ecx, dword ptr [esi + 4]
        R.edx = (((R.eax + R.eax * 2 + 0x2ee) | 0)) | 0; // 7a852d: lea edx, [eax + eax*2 + 0x2ee]
        R.eax = (((R.eax + R.edx * 4 + 0xfa) | 0)) | 0; // 7a8534: lea eax, [eax + edx*4 + 0xfa]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 7a853b: shl eax, 1
        R.push((R.eax >>> 0)); // 7a853d: push eax
        R.push((R.ecx >>> 0)); // 7a853e: push ecx
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 7a853f: call 0x945667
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 7a8544: mov edx, dword ptr [esi + 0xc]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7a8547: add esp, 8
        R.edx = (R.add((R.edx >>> 0), 0xfa, 32)) | 0; // 7a854a: add edx, 0xfa
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 7a8550: mov dword ptr [esi + 4], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a8553: test eax, eax
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 7a8555: mov dword ptr [esi + 0xc], edx
        if (!R.zf) { pc = 0x7a85ce; continue; } // 7a8558: jne 0x7a85ce
        pc = 0x7a855a; continue;
      case 0x7a855a:
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 7a855a: lea edx, [esp + 4]
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 7a855e: lea eax, [esp + 0x104]
        R.push((R.edx >>> 0)); // 7a8565: push edx
        R.push((R.eax >>> 0)); // 7a8566: push eax
        R.push(0x0); // 7a8567: push 0
        R.push(0x0); // 7a8569: push 0
        R.push(0xa6bf9c); // 7a856b: push 0xa6bf9c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7a8570: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a8575: add esp, 0x14
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 7a8578: lea ecx, [esp + 4]
        R.edx = (((R.esp + 0x104) | 0)) | 0; // 7a857c: lea edx, [esp + 0x104]
        R.push(0xa53); // 7a8583: push 0xa53
        R.push((R.ecx >>> 0)); // 7a8588: push ecx
        R.push((R.edx >>> 0)); // 7a8589: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7a858a: call 0x90d130
        R.push((R.eax >>> 0)); // 7a858f: push eax
        R.push(0x9870e8); // 7a8590: push 0x9870e8
        R.push(0xae24d0); // 7a8595: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7a859a: call 0x944c9f
        R.push(0x0); // 7a859f: push 0
        R.push(0xae24d0); // 7a85a1: push 0xae24d0
        R.push(0x9870e0); // 7a85a6: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7a85ab: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7a85b0: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 7a85b3: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 7a85bd: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 7a85c2: call 0x5a8f60
        R.push(0xffffffff); // 7a85c7: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 7a85c9: call 0x945934
        pc = 0x7a85ce; continue;
      case 0x7a85ce:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 7a85ce: mov eax, dword ptr [esi + 8]
        R.push((R.ebx >>> 0)); // 7a85d1: push ebx
        R.push((R.edi >>> 0)); // 7a85d2: push edi
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7a85d3: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 7a85d6: lea edx, [eax + ecx*4]
        R.eax = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 7a85d9: mov eax, dword ptr [esp + 0x210]
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7a85e0: mov ecx, dword ptr [esi + 4]
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7a85e3: mov edi, dword ptr [eax]
        R.m.w32(((R.ecx + R.edx * 2) | 0) >>> 0, (R.edi >>> 0)); // 7a85e5: mov dword ptr [ecx + edx*2], edi
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 7a85e8: mov ecx, dword ptr [esi + 8]
        R.edi = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 7a85eb: mov edi, dword ptr [eax + 4]
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 7a85ee: lea edx, [ecx + ecx*2]
        R.ecx = (((R.ecx + R.edx * 4) | 0)) | 0; // 7a85f1: lea ecx, [ecx + edx*4]
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7a85f4: mov edx, dword ptr [esi + 4]
        R.m.w32(((R.edx + R.ecx * 2 + 0x4) | 0) >>> 0, (R.edi >>> 0)); // 7a85f7: mov dword ptr [edx + ecx*2 + 4], edi
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 7a85fb: mov ecx, dword ptr [esi + 8]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a85fe: mov bl, byte ptr [eax + 0x18]
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 7a8601: lea edx, [ecx + ecx*2]
        R.ecx = (((R.ecx + R.edx * 4) | 0)) | 0; // 7a8604: lea ecx, [ecx + edx*4]
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7a8607: mov edx, dword ptr [esi + 4]
        R.m.w8(((R.edx + R.ecx * 2 + 0x18) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7a860a: mov byte ptr [edx + ecx*2 + 0x18], bl
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 7a860e: mov ecx, dword ptr [esi + 8]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.eax + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7a8611: mov di, word ptr [eax + 8]
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 7a8615: lea edx, [ecx + ecx*2]
        R.ecx = (((R.ecx + R.edx * 4) | 0)) | 0; // 7a8618: lea ecx, [ecx + edx*4]
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7a861b: mov edx, dword ptr [esi + 4]
        R.m.w16(((R.edx + R.ecx * 2 + 0x8) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 7a861e: mov word ptr [edx + ecx*2 + 8], di
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 7a8623: mov ecx, dword ptr [esi + 8]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.eax + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7a8626: mov di, word ptr [eax + 0xa]
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 7a862a: lea edx, [ecx + ecx*2]
        R.ecx = (((R.ecx + R.edx * 4) | 0)) | 0; // 7a862d: lea ecx, [ecx + edx*4]
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7a8630: mov edx, dword ptr [esi + 4]
        R.m.w16(((R.edx + R.ecx * 2 + 0xa) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 7a8633: mov word ptr [edx + ecx*2 + 0xa], di
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 7a8638: mov ecx, dword ptr [esi + 8]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.eax + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7a863b: mov di, word ptr [eax + 0x10]
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 7a863f: lea edx, [ecx + ecx*2]
        R.ecx = (((R.ecx + R.edx * 4) | 0)) | 0; // 7a8642: lea ecx, [ecx + edx*4]
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7a8645: mov edx, dword ptr [esi + 4]
        R.m.w16(((R.edx + R.ecx * 2 + 0x10) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 7a8648: mov word ptr [edx + ecx*2 + 0x10], di
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 7a864d: mov ecx, dword ptr [esi + 8]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.eax + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7a8650: mov di, word ptr [eax + 0x12]
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 7a8654: lea edx, [ecx + ecx*2]
        R.ecx = (((R.ecx + R.edx * 4) | 0)) | 0; // 7a8657: lea ecx, [ecx + edx*4]
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7a865a: mov edx, dword ptr [esi + 4]
        R.m.w16(((R.edx + R.ecx * 2 + 0x12) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 7a865d: mov word ptr [edx + ecx*2 + 0x12], di
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 7a8662: mov ecx, dword ptr [esi + 8]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a8665: mov al, byte ptr [eax + 0x19]
        R.edi = (R.pop()) | 0; // 7a8668: pop edi
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 7a8669: lea edx, [ecx + ecx*2]
        R.ebx = (R.pop()) | 0; // 7a866c: pop ebx
        R.ecx = (((R.ecx + R.edx * 4) | 0)) | 0; // 7a866d: lea ecx, [ecx + edx*4]
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7a8670: mov edx, dword ptr [esi + 4]
        R.m.w8(((R.edx + R.ecx * 2 + 0x19) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7a8673: mov byte ptr [edx + ecx*2 + 0x19], al
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 7a8677: mov eax, dword ptr [esi + 8]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7a867a: inc eax
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 7a867b: mov dword ptr [esi + 8], eax
        R.esi = (R.pop()) | 0; // 7a867e: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7a867f: add esp, 0x200
        return R.ret(1); // 7a8685: ret 4
      default: throw new Error(`f_7a8510: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
