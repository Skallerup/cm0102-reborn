// 0x921040 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549f70=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_921040(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x921040;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x921040:
        R.eax = (0) | 0; // 921040: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 921046: push -1
        R.push(0x965be8); // 921048: push 0x965be8
        R.push((R.eax >>> 0)); // 92104d: push eax
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 92104e: mov eax, dword ptr [0xadadfc]
        /* fs */ // 921053: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 92105a: sub esp, 8
        R.push((R.ebx >>> 0)); // 92105d: push ebx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 92105e: xor ebx, ebx
        R.push((R.esi >>> 0)); // 921060: push esi
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 921061: cmp eax, ebx
        R.esi = ((R.ecx >>> 0)) | 0; // 921063: mov esi, ecx
        if (R.zf) { pc = 0x921080; continue; } // 921065: je 0x921080
        pc = 0x921067; continue;
      case 0x921067:
        R.ecx = (R.m.u32(((0x9cf76c) | 0) >>> 0)) | 0; // 921067: mov ecx, dword ptr [0x9cf76c]
        R.eax = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 92106d: mov eax, dword ptr [eax + ecx*4]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 921070: cmp eax, ebx
        if (R.zf) { pc = 0x921080; continue; } // 921072: je 0x921080
        pc = 0x921074; continue;
      case 0x921074:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0xee) | 0) >>> 0)) & 0xff) << 0)) | 0; // 921074: mov dl, byte ptr [eax + 0xee]
        R.m.w8(((R.esi + 0xef) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 92107a: mov byte ptr [esi + 0xef], dl
        pc = 0x921080; continue;
      case 0x921080:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xef) | 0) >>> 0)) & 0xff) << 0)) | 0; // 921080: mov dl, byte ptr [esi + 0xef]
        R.ecx = (0x2) | 0; // 921086: mov ecx, 2
        R.m.w16(((R.esi + 0x3c) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 92108b: mov word ptr [esi + 0x3c], cx
        R.m.w8(((R.esi + 0x43) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 92108f: mov byte ptr [esi + 0x43], cl
        R.m.w8(((R.esi + 0xc6) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 921092: mov byte ptr [esi + 0xc6], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 921098: mov cl, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 92109a: sub cl, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xee) | 0) >>> 0)) & 0xff) << 0)) | 0; // 92109c: mov dl, byte ptr [esi + 0xee]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 9210a2: sub cl, dl
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9210a4: mov dx, word ptr [esi + 0x40]
        R.push(0x5); // 9210a8: push 5
        R.push((R.edx >>> 0)); // 9210aa: push edx
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 9210ab: mov al, 3
        R.m.w8(((R.esi + 0xbe) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 9210ad: mov byte ptr [esi + 0xbe], cl
        R.push((R.ebx >>> 0)); // 9210b3: push ebx
        R.push(0x19); // 9210b4: push 0x19
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 9210b6: lea ecx, [esp + 0x18]
        R.m.w8(((R.esi + 0xc2) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 9210ba: mov byte ptr [esi + 0xc2], al
        R.m.w8(((R.esi + 0xc3) | 0) >>> 0, 0x1); // 9210c0: mov byte ptr [esi + 0xc3], 1
        R.m.w8(((R.esi + 0xc4) | 0) >>> 0, 0xa); // 9210c7: mov byte ptr [esi + 0xc4], 0xa
        R.m.w16(((R.esi + 0xab) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 9210ce: mov word ptr [esi + 0xab], bx
        R.m.w16(((R.esi + 0xdb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 9210d5: mov word ptr [esi + 0xdb], bx
        R.m.w8(((R.esi + 0xc5) | 0) >>> 0, 0x1); // 9210dc: mov byte ptr [esi + 0xc5], 1
        R.m.w8(((R.esi + 0xc7) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 9210e3: mov byte ptr [esi + 0xc7], al
        R.m.w8(((R.esi + 0xbf) | 0) >>> 0, 0x1); // 9210e9: mov byte ptr [esi + 0xbf], 1
        R.m.w8(((R.esi + 0xc0) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 9210f0: mov byte ptr [esi + 0xc0], bl
        R.m.w8(((R.esi + 0xc1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 9210f6: mov byte ptr [esi + 0xc1], bl
        R.m.w8(((R.esi + 0x49) | 0) >>> 0, 0x7); // 9210fc: mov byte ptr [esi + 0x49], 7
        R.m.w8(((R.esi + 0x4a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 921100: mov byte ptr [esi + 0x4a], al
        R.m.w16(((R.esi + 0xa7) | 0) >>> 0, 0xffff); // 921103: mov word ptr [esi + 0xa7], 0xffff
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 92110c: call 0x549f70
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 921111: mov ax, word ptr [esp + 8]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 921116: mov edx, dword ptr [esi]
        R.m.w16(((R.esi + 0xb6) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 921118: mov word ptr [esi + 0xb6], ax
        R.eax = (((R.esi + 0x3a) | 0)) | 0; // 92111f: lea eax, [esi + 0x3a]
        R.push((R.ebx >>> 0)); // 921122: push ebx
        R.ecx = (((R.esi + 0xa9) | 0)) | 0; // 921123: lea ecx, [esi + 0xa9]
        R.push((R.eax >>> 0)); // 921129: push eax
        R.push((R.ecx >>> 0)); // 92112a: push ecx
        R.push(0xffffffff); // 92112b: push -1
        R.ecx = ((R.esi >>> 0)) | 0; // 92112d: mov ecx, esi
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ebx >>> 0)); // 92112f: mov dword ptr [esp + 0x28], ebx
        R.m.w16(((R.esi + 0xb8) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 921133: mov word ptr [esi + 0xb8], bx
        R.callInd(R.m.u32(((R.edx + 0x3c) | 0) >>> 0)); // 92113a: call dword ptr [edx + 0x3c]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 92113d: mov ecx, dword ptr [esp + 0x10]
        R.m.w32(((R.esi + 0xba) | 0) >>> 0, (R.eax >>> 0)); // 921141: mov dword ptr [esi + 0xba], eax
        R.esi = (R.pop()) | 0; // 921147: pop esi
        R.eax = (0x1) | 0; // 921148: mov eax, 1
        R.ebx = (R.pop()) | 0; // 92114d: pop ebx
        /* fs */ // 92114e: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 921155: add esp, 0x14
        return R.ret(0); // 921158: ret 
      default: throw new Error(`f_921040: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
