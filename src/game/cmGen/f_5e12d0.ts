// 0x5e12d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549f70=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5e12d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5e12d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5e12d0:
        R.push(0xffffffff); // 5e12d0: push -1
        R.push(0x95a868); // 5e12d2: push 0x95a868
        R.eax = (0) | 0; // 5e12d7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5e12dd: push eax
        /* fs */ // 5e12de: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 5e12e5: sub esp, 8
        R.push((R.ebx >>> 0)); // 5e12e8: push ebx
        R.push((R.esi >>> 0)); // 5e12e9: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 5e12ea: mov esi, ecx
        R.eax = (0x2) | 0; // 5e12ec: mov eax, 2
        R.ecx = ((R.ecx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 5e12f1: mov cl, 3
        R.push(0x5); // 5e12f3: push 5
        R.m.w8(((R.esi + 0xc2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5e12f5: mov byte ptr [esi + 0xc2], cl
        R.m.w8(((R.esi + 0xc7) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5e12fb: mov byte ptr [esi + 0xc7], cl
        R.m.w8(((R.esi + 0x4a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5e1301: mov byte ptr [esi + 0x4a], cl
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e1304: mov cx, word ptr [esi + 0x40]
        R.push((R.ecx >>> 0)); // 5e1308: push ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5e1309: xor ebx, ebx
        R.push((R.eax >>> 0)); // 5e130b: push eax
        R.push(0x14); // 5e130c: push 0x14
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5e130e: lea ecx, [esp + 0x18]
        R.m.w16(((R.esi + 0x3c) | 0) >>> 0, 0x1); // 5e1312: mov word ptr [esi + 0x3c], 1
        R.m.w8(((R.esi + 0xc3) | 0) >>> 0, 0x1); // 5e1318: mov byte ptr [esi + 0xc3], 1
        R.m.w8(((R.esi + 0xc4) | 0) >>> 0, 0xa); // 5e131f: mov byte ptr [esi + 0xc4], 0xa
        R.m.w8(((R.esi + 0x43) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e1326: mov byte ptr [esi + 0x43], al
        R.m.w8(((R.esi + 0xc5) | 0) >>> 0, 0x1); // 5e1329: mov byte ptr [esi + 0xc5], 1
        R.m.w8(((R.esi + 0xc6) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e1330: mov byte ptr [esi + 0xc6], al
        R.m.w8(((R.esi + 0xc8) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5e1336: mov byte ptr [esi + 0xc8], bl
        R.m.w8(((R.esi + 0xbe) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e133c: mov byte ptr [esi + 0xbe], al
        R.m.w8(((R.esi + 0xbf) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5e1342: mov byte ptr [esi + 0xbf], bl
        R.m.w8(((R.esi + 0xc0) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5e1348: mov byte ptr [esi + 0xc0], bl
        R.m.w8(((R.esi + 0xc1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5e134e: mov byte ptr [esi + 0xc1], bl
        R.m.w8(((R.esi + 0x49) | 0) >>> 0, 0x7); // 5e1354: mov byte ptr [esi + 0x49], 7
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 5e1358: call 0x549f70
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e135d: mov dx, word ptr [esp + 8]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5e1362: mov eax, dword ptr [esi]
        R.m.w16(((R.esi + 0xb6) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5e1364: mov word ptr [esi + 0xb6], dx
        R.ecx = (((R.esi + 0x3a) | 0)) | 0; // 5e136b: lea ecx, [esi + 0x3a]
        R.push((R.ebx >>> 0)); // 5e136e: push ebx
        R.edx = (((R.esi + 0xa9) | 0)) | 0; // 5e136f: lea edx, [esi + 0xa9]
        R.push((R.ecx >>> 0)); // 5e1375: push ecx
        R.push((R.edx >>> 0)); // 5e1376: push edx
        R.push(0xffffffff); // 5e1377: push -1
        R.ecx = ((R.esi >>> 0)) | 0; // 5e1379: mov ecx, esi
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ebx >>> 0)); // 5e137b: mov dword ptr [esp + 0x28], ebx
        R.m.w16(((R.esi + 0xb8) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 5e137f: mov word ptr [esi + 0xb8], bx
        R.callInd(R.m.u32(((R.eax + 0x3c) | 0) >>> 0)); // 5e1386: call dword ptr [eax + 0x3c]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e1389: mov ecx, dword ptr [esp + 0x10]
        R.m.w32(((R.esi + 0xba) | 0) >>> 0, (R.eax >>> 0)); // 5e138d: mov dword ptr [esi + 0xba], eax
        R.esi = (R.pop()) | 0; // 5e1393: pop esi
        R.eax = (0x1) | 0; // 5e1394: mov eax, 1
        R.ebx = (R.pop()) | 0; // 5e1399: pop ebx
        /* fs */ // 5e139a: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5e13a1: add esp, 0x14
        return R.ret(0); // 5e13a4: ret 
      default: throw new Error(`f_5e12d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
