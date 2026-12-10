// 0x93bd70 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 944250=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_93bd70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x93bd70;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x93bd70:
        R.push((R.ebx >>> 0)); // 93bd70: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 93bd71: mov ebx, dword ptr [esp + 8]
        R.push((R.esi >>> 0)); // 93bd75: push esi
        R.push((R.edi >>> 0)); // 93bd76: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 93bd77: xor edi, edi
        R.push((R.edi >>> 0)); // 93bd79: push edi
        R.push(0x73); // 93bd7a: push 0x73
        R.push((R.ebx >>> 0)); // 93bd7c: push ebx
        R.call(0x944250, { n: 0, thisEcx: false, calleeClean: false }); // 93bd7d: call 0x944250
        R.esi = ((R.eax >>> 0)) | 0; // 93bd82: mov esi, eax
        R.push(0x1); // 93bd84: push 1
        R.push(0x34); // 93bd86: push 0x34
        R.push((R.ebx >>> 0)); // 93bd88: push ebx
        R.m.w32(((R.esi) | 0) >>> 0, (R.ebx >>> 0)); // 93bd89: mov dword ptr [esi], ebx
        R.m.w32(((R.esi + 0x3c) | 0) >>> 0, (R.edi >>> 0)); // 93bd8b: mov dword ptr [esi + 0x3c], edi
        R.m.w32(((R.esi + 0x38) | 0) >>> 0, (R.edi >>> 0)); // 93bd8e: mov dword ptr [esi + 0x38], edi
        R.m.w32(((R.esi + 0x54) | 0) >>> 0, (R.edi >>> 0)); // 93bd91: mov dword ptr [esi + 0x54], edi
        R.m.w32(((R.esi + 0x50) | 0) >>> 0, (R.edi >>> 0)); // 93bd94: mov dword ptr [esi + 0x50], edi
        R.m.w32(((R.esi + 0x4c) | 0) >>> 0, (R.edi >>> 0)); // 93bd97: mov dword ptr [esi + 0x4c], edi
        R.m.w32(((R.esi + 0xa) | 0) >>> 0, (R.edi >>> 0)); // 93bd9a: mov dword ptr [esi + 0xa], edi
        R.m.w32(((R.esi + 0xe) | 0) >>> 0, (R.edi >>> 0)); // 93bd9d: mov dword ptr [esi + 0xe], edi
        R.m.w16(((R.esi + 0x32) | 0) >>> 0, 0x2); // 93bda0: mov word ptr [esi + 0x32], 2
        R.m.w16(((R.esi + 0x4) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 93bda6: mov word ptr [esi + 4], di
        R.m.w32(((R.esi + 0x6) | 0) >>> 0, (R.edi >>> 0)); // 93bdaa: mov dword ptr [esi + 6], edi
        R.m.w32(((R.esi + 0x5c) | 0) >>> 0, (R.edi >>> 0)); // 93bdad: mov dword ptr [esi + 0x5c], edi
        R.m.w16(((R.esi + 0x34) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 93bdb0: mov word ptr [esi + 0x34], di
        R.m.w16(((R.esi + 0x68) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 93bdb4: mov word ptr [esi + 0x68], di
        R.m.w16(((R.esi + 0x6a) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 93bdb8: mov word ptr [esi + 0x6a], di
        R.m.w16(((R.esi + 0x6c) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 93bdbc: mov word ptr [esi + 0x6c], di
        R.m.w16(((R.esi + 0x6e) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 93bdc0: mov word ptr [esi + 0x6e], di
        R.m.w32(((R.esi + 0x58) | 0) >>> 0, (R.edi >>> 0)); // 93bdc4: mov dword ptr [esi + 0x58], edi
        R.m.w32(((R.esi + 0x64) | 0) >>> 0, (R.edi >>> 0)); // 93bdc7: mov dword ptr [esi + 0x64], edi
        R.m.w32(((R.esi + 0x60) | 0) >>> 0, (R.edi >>> 0)); // 93bdca: mov dword ptr [esi + 0x60], edi
        R.call(0x944250, { n: 0, thisEcx: false, calleeClean: false }); // 93bdcd: call 0x944250
        R.m.w32(((R.esi + 0x4c) | 0) >>> 0, (R.eax >>> 0)); // 93bdd2: mov dword ptr [esi + 0x4c], eax
        R.eax = (R.add((R.eax >>> 0), 0x10, 32)) | 0; // 93bdd5: add eax, 0x10
        R.m.w32(((R.esi + 0x50) | 0) >>> 0, (R.eax >>> 0)); // 93bdd8: mov dword ptr [esi + 0x50], eax
        R.eax = (R.add((R.eax >>> 0), 0x10, 32)) | 0; // 93bddb: add eax, 0x10
        R.m.w32(((R.esi + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 93bdde: mov dword ptr [esi + 0x40], eax
        R.m.w32(((R.esi + 0x6) | 0) >>> 0, (R.edi >>> 0)); // 93bde1: mov dword ptr [esi + 6], edi
        R.ecx = (((R.eax + 0x8) | 0)) | 0; // 93bde4: lea ecx, [eax + 8]
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 93bde7: add esp, 0x18
        R.m.w32(((R.esi + 0x44) | 0) >>> 0, (R.ecx >>> 0)); // 93bdea: mov dword ptr [esi + 0x44], ecx
        R.edx = (((R.ecx + 0x8) | 0)) | 0; // 93bded: lea edx, [ecx + 8]
        R.m.w32(((R.esi + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 93bdf0: mov dword ptr [esi + 0x48], edx
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 93bdf3: mov word ptr [ecx], di
        R.m.w16(((R.eax) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 93bdf6: mov word ptr [eax], di
        R.m.w16(((R.ecx + 0x2) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 93bdf9: mov word ptr [ecx + 2], di
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93bdfd: mov dx, word ptr [eax]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x18) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 93be00: add dx, word ptr [esp + 0x18]
        R.m.w16(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 93be05: mov word ptr [eax + 2], dx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x6e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93be09: mov dx, word ptr [esi + 0x6e]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x1c) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 93be0d: add dx, word ptr [esp + 0x1c]
        R.m.w16(((R.ecx + 0x4) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 93be12: mov word ptr [ecx + 4], dx
        R.m.w16(((R.eax + 0x4) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 93be16: mov word ptr [eax + 4], di
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93be1a: mov dx, word ptr [ecx + 4]
        R.edx = ((R.edx & 0xffff0000) | (((R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x20) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 93be1e: sub dx, word ptr [esp + 0x20]
        R.m.w16(((R.ecx + 0x6) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 93be23: mov word ptr [ecx + 6], dx
        R.m.w16(((R.eax + 0x6) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 93be27: mov word ptr [eax + 6], di
        R.m.w16(((R.esi + 0x36) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 93be2b: mov word ptr [esi + 0x36], di
        R.eax = ((R.esi >>> 0)) | 0; // 93be2f: mov eax, esi
        R.edi = (R.pop()) | 0; // 93be31: pop edi
        R.esi = (R.pop()) | 0; // 93be32: pop esi
        R.ebx = (R.pop()) | 0; // 93be33: pop ebx
        return R.ret(0); // 93be34: ret 
      default: throw new Error(`f_93bd70: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
