// 0x9191e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549f70=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9191e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9191e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x9191e0:
        R.push(0xffffffff); // 9191e0: push -1
        R.push(0x965998); // 9191e2: push 0x965998
        R.eax = (0) | 0; // 9191e7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 9191ed: push eax
        /* fs */ // 9191ee: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 9191f5: sub esp, 8
        R.push((R.ebx >>> 0)); // 9191f8: push ebx
        R.push((R.esi >>> 0)); // 9191f9: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 9191fa: mov esi, ecx
        R.eax = (0x2) | 0; // 9191fc: mov eax, 2
        R.ecx = ((R.ecx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 919201: mov cl, 3
        R.push(0x5); // 919203: push 5
        R.m.w8(((R.esi + 0xc2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 919205: mov byte ptr [esi + 0xc2], cl
        R.m.w8(((R.esi + 0x4a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 91920b: mov byte ptr [esi + 0x4a], cl
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 91920e: mov cx, word ptr [esi + 0x40]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 919212: xor ebx, ebx
        R.push((R.ecx >>> 0)); // 919214: push ecx
        R.push((R.eax >>> 0)); // 919215: push eax
        R.push(0x19); // 919216: push 0x19
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 919218: lea ecx, [esp + 0x18]
        R.m.w16(((R.esi + 0x3c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 91921c: mov word ptr [esi + 0x3c], ax
        R.m.w8(((R.esi + 0xc3) | 0) >>> 0, 0x1); // 919220: mov byte ptr [esi + 0xc3], 1
        R.m.w8(((R.esi + 0xc4) | 0) >>> 0, 0xa); // 919227: mov byte ptr [esi + 0xc4], 0xa
        R.m.w8(((R.esi + 0x43) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 91922e: mov byte ptr [esi + 0x43], al
        R.m.w8(((R.esi + 0xc5) | 0) >>> 0, 0x1); // 919231: mov byte ptr [esi + 0xc5], 1
        R.m.w8(((R.esi + 0xc6) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 919238: mov byte ptr [esi + 0xc6], al
        R.m.w8(((R.esi + 0xc7) | 0) >>> 0, 0x4); // 91923e: mov byte ptr [esi + 0xc7], 4
        R.m.w8(((R.esi + 0xc8) | 0) >>> 0, 0x5); // 919245: mov byte ptr [esi + 0xc8], 5
        R.m.w8(((R.esi + 0xbe) | 0) >>> 0, 0x1); // 91924c: mov byte ptr [esi + 0xbe], 1
        R.m.w8(((R.esi + 0xbf) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 919253: mov byte ptr [esi + 0xbf], bl
        R.m.w8(((R.esi + 0xc0) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 919259: mov byte ptr [esi + 0xc0], bl
        R.m.w8(((R.esi + 0xc1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 91925f: mov byte ptr [esi + 0xc1], bl
        R.m.w8(((R.esi + 0x49) | 0) >>> 0, 0x7); // 919265: mov byte ptr [esi + 0x49], 7
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 919269: call 0x549f70
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 91926e: mov dx, word ptr [esp + 8]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 919273: mov eax, dword ptr [esi]
        R.m.w16(((R.esi + 0xb6) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 919275: mov word ptr [esi + 0xb6], dx
        R.ecx = (((R.esi + 0x3a) | 0)) | 0; // 91927c: lea ecx, [esi + 0x3a]
        R.push((R.ebx >>> 0)); // 91927f: push ebx
        R.edx = (((R.esi + 0xa9) | 0)) | 0; // 919280: lea edx, [esi + 0xa9]
        R.push((R.ecx >>> 0)); // 919286: push ecx
        R.push((R.edx >>> 0)); // 919287: push edx
        R.push(0xffffffff); // 919288: push -1
        R.ecx = ((R.esi >>> 0)) | 0; // 91928a: mov ecx, esi
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ebx >>> 0)); // 91928c: mov dword ptr [esp + 0x28], ebx
        R.m.w16(((R.esi + 0xb8) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 919290: mov word ptr [esi + 0xb8], bx
        R.callInd(R.m.u32(((R.eax + 0x3c) | 0) >>> 0)); // 919297: call dword ptr [eax + 0x3c]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 91929a: mov ecx, dword ptr [esp + 0x10]
        R.m.w32(((R.esi + 0xba) | 0) >>> 0, (R.eax >>> 0)); // 91929e: mov dword ptr [esi + 0xba], eax
        R.esi = (R.pop()) | 0; // 9192a4: pop esi
        R.eax = (0x1) | 0; // 9192a5: mov eax, 1
        R.ebx = (R.pop()) | 0; // 9192aa: pop ebx
        /* fs */ // 9192ab: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 9192b2: add esp, 0x14
        return R.ret(0); // 9192b5: ret 
      default: throw new Error(`f_9191e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
